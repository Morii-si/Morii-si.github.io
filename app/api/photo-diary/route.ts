type Bindings = {
  DB?: D1Database;
  PHOTO_DIARY?: R2Bucket;
  PHOTO_DIARY_UPLOAD_TOKEN?: string;
};

const maxFileSize = 12 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

async function getBindings() {
  return (await import("cloudflare:workers")).env as unknown as Bindings;
}

function storageError() {
  return Response.json({ error: "照片档案存储尚未连接。请完成部署后再试。" }, { status: 503 });
}

function canManage(request: Request, bindings: Bindings) {
  return Boolean(bindings.PHOTO_DIARY_UPLOAD_TOKEN) && request.headers.get("x-photo-diary-token") === bindings.PHOTO_DIARY_UPLOAD_TOKEN;
}

function extension(file: File) {
  return ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" } as Record<string, string>)[file.type] ?? "jpg";
}

function publicEntry(row: { id: string; title: string; position: number }) {
  return { ...row, persistent: true, illustrationUrl: `/api/photo-diary/media/${row.id}/illustration`, photoUrl: `/api/photo-diary/media/${row.id}/photo` };
}

export async function GET() {
  const bindings = await getBindings();
  if (!bindings.DB || !bindings.PHOTO_DIARY) return Response.json({ entries: [] });
  try {
    const rows = await bindings.DB.prepare("SELECT id, title, position FROM photo_diary_entries ORDER BY position ASC, created_at ASC").all<{ id: string; title: string; position: number }>();
    return Response.json({ entries: rows.results.map(publicEntry) });
  } catch (error) {
    const message = error instanceof Error && error.message.includes("no such table") ? "档案目录正在初始化，请稍后刷新。" : "读取照片档案失败。";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const bindings = await getBindings();
  if (!bindings.DB || !bindings.PHOTO_DIARY) return storageError();
  if (!canManage(request, bindings)) return Response.json({ error: "需要有效的上传口令。" }, { status: 401 });
  try {
    const form = await request.formData();
    const illustration = form.get("illustration");
    const photo = form.get("photo");
    const title = String(form.get("title") ?? "Untitled moment").trim().slice(0, 120) || "Untitled moment";
    if (!(illustration instanceof File) || !(photo instanceof File)) return Response.json({ error: "请同时上传手绘插画和对应原片。" }, { status: 400 });
    if (![illustration, photo].every((file) => allowedTypes.has(file.type) && file.size > 0 && file.size <= maxFileSize)) return Response.json({ error: "仅支持 JPG、PNG、WebP、AVIF，且单张不超过 12MB。" }, { status: 400 });
    const count = await bindings.DB.prepare("SELECT COUNT(*) AS count FROM photo_diary_entries").first<{ count: number }>();
    if ((count?.count ?? 0) >= 20) return Response.json({ error: "目录最多保留 20 组照片。请先删除一组再上传。" }, { status: 409 });
    const id = crypto.randomUUID();
    const illustrationKey = `photo-diary/${id}/illustration.${extension(illustration)}`;
    const photoKey = `photo-diary/${id}/photo.${extension(photo)}`;
    const position = (count?.count ?? 0) + 1;
    await Promise.all([
      bindings.PHOTO_DIARY.put(illustrationKey, await illustration.arrayBuffer(), { httpMetadata: { contentType: illustration.type } }),
      bindings.PHOTO_DIARY.put(photoKey, await photo.arrayBuffer(), { httpMetadata: { contentType: photo.type } }),
    ]);
    try {
      await bindings.DB.prepare("INSERT INTO photo_diary_entries (id, title, illustration_key, photo_key, position, created_at) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(id, title, illustrationKey, photoKey, position, new Date().toISOString()).run();
    } catch (error) {
      await Promise.all([bindings.PHOTO_DIARY.delete(illustrationKey), bindings.PHOTO_DIARY.delete(photoKey)]);
      throw error;
    }
    return Response.json({ entry: publicEntry({ id, title, position }) }, { status: 201 });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "上传未完成，请稍后再试。" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const bindings = await getBindings();
  if (!bindings.DB || !bindings.PHOTO_DIARY) return storageError();
  if (!canManage(request, bindings)) return Response.json({ error: "需要有效的上传口令。" }, { status: 401 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "缺少照片编号。" }, { status: 400 });
  const row = await bindings.DB.prepare("SELECT illustration_key, photo_key FROM photo_diary_entries WHERE id = ?").bind(id).first<{ illustration_key: string; photo_key: string }>();
  if (!row) return Response.json({ error: "找不到这组照片。" }, { status: 404 });
  const positionRow = await bindings.DB.prepare("SELECT position FROM photo_diary_entries WHERE id = ?").bind(id).first<{ position: number }>();
  await bindings.DB.batch([
    bindings.DB.prepare("DELETE FROM photo_diary_entries WHERE id = ?").bind(id),
    bindings.DB.prepare("UPDATE photo_diary_entries SET position = position - 1 WHERE position > ?").bind(positionRow?.position ?? 0),
  ]);
  await Promise.all([bindings.PHOTO_DIARY.delete(row.illustration_key), bindings.PHOTO_DIARY.delete(row.photo_key)]);
  return new Response(null, { status: 204 });
}
