type Bindings = {
  DB?: D1Database;
  PHOTO_DIARY?: R2Bucket;
  PHOTO_DIARY_UPLOAD_TOKEN?: string;
};

const maxFileSize = 12 * 1024 * 1024;
const maxTransferFileSize = 750 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const seedPhotoSources = [
  { title: "Autumn Walk", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85" },
  { title: "Match Night", image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=85" },
  { title: "Green Pause", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=85" },
  { title: "Scenic Route", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85" },
  { title: "Cibao", image: "https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?auto=format&fit=crop&w=900&q=85" },
];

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

function isImageFile(file: unknown): file is File {
  return file instanceof File && allowedTypes.has(file.type) && file.size > 0;
}

function stagedKey(kind: "illustration" | "photo", file: File) {
  return `photo-diary/staged/${crypto.randomUUID()}/${kind}.${extension(file)}`;
}

function isStagedKey(key: unknown, kind: "illustration" | "photo"): key is string {
  return typeof key === "string" && new RegExp(`^photo-diary/staged/[0-9a-f-]+/${kind}\\.(jpg|png|webp|avif)$`).test(key);
}

async function ensureSeedArchive(bindings: Required<Pick<Bindings, "DB" | "PHOTO_DIARY">>) {
  const count = await bindings.DB.prepare("SELECT COUNT(*) AS count FROM photo_diary_entries").first<{ count: number }>();
  if ((count?.count ?? 0) > 0) return;
  const fetchedSources = await Promise.all(seedPhotoSources.map(async (source) => {
    const response = await fetch(source.image);
    if (!response.ok) throw new Error("无法初始化照片档案示例内容。");
    return { ...source, bytes: await response.arrayBuffer(), contentType: response.headers.get("content-type")?.split(";")[0] || "image/jpeg" };
  }));
  for (let index = 0; index < 18; index += 1) {
    const source = fetchedSources[index % fetchedSources.length];
    const id = `archive-${String(index + 3).padStart(3, "0")}`;
    const illustrationKey = `photo-diary/archive/${id}/illustration.jpg`;
    const photoKey = `photo-diary/archive/${id}/photo.jpg`;
    await Promise.all([
      bindings.PHOTO_DIARY.put(illustrationKey, source.bytes, { httpMetadata: { contentType: source.contentType } }),
      bindings.PHOTO_DIARY.put(photoKey, source.bytes, { httpMetadata: { contentType: source.contentType } }),
    ]);
    await bindings.DB.prepare("INSERT OR IGNORE INTO photo_diary_entries (id, title, illustration_key, photo_key, position, created_at) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(id, source.title, illustrationKey, photoKey, index + 3, new Date().toISOString()).run();
  }
}

async function stageImage(request: Request, bindings: Required<Pick<Bindings, "PHOTO_DIARY">>) {
  const form = await request.formData();
  const kind = form.get("kind");
  const file = form.get("file");
  if (kind !== "illustration" && kind !== "photo") return Response.json({ error: "图片类型无效。" }, { status: 400 });
  if (!isImageFile(file) || file.size > maxTransferFileSize) return Response.json({ error: "单次图片上传超过限制，请重新选择图片。" }, { status: 413 });
  const key = stagedKey(kind, file);
  await bindings.PHOTO_DIARY.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });
  return Response.json({ key });
}

async function commitStagedPair(request: Request, bindings: Required<Pick<Bindings, "DB" | "PHOTO_DIARY">>) {
  const body = await request.json() as { illustrationKey?: unknown; photoKey?: unknown; title?: unknown };
  if (!isStagedKey(body.illustrationKey, "illustration") || !isStagedKey(body.photoKey, "photo")) return Response.json({ error: "待归档图片无效，请重新上传。" }, { status: 400 });
  const [illustration, photo] = await Promise.all([bindings.PHOTO_DIARY.head(body.illustrationKey), bindings.PHOTO_DIARY.head(body.photoKey)]);
  if (!illustration || !photo) return Response.json({ error: "待归档图片已过期，请重新上传。" }, { status: 400 });
  const count = await bindings.DB.prepare("SELECT COUNT(*) AS count FROM photo_diary_entries").first<{ count: number }>();
  if ((count?.count ?? 0) >= 20) return Response.json({ error: "目录最多保留 20 组照片。请先删除一组再上传。" }, { status: 409 });
  const id = crypto.randomUUID();
  const title = String(body.title ?? "Untitled moment").trim().slice(0, 120) || "Untitled moment";
  const position = (count?.count ?? 0) + 1;
  await bindings.DB.prepare("INSERT INTO photo_diary_entries (id, title, illustration_key, photo_key, position, created_at) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(id, title, body.illustrationKey, body.photoKey, position, new Date().toISOString()).run();
  return Response.json({ entry: publicEntry({ id, title, position }) }, { status: 201 });
}

export async function GET() {
  const bindings = await getBindings();
  if (!bindings.DB || !bindings.PHOTO_DIARY) return Response.json({ entries: [] });
  try {
    await ensureSeedArchive({ DB: bindings.DB, PHOTO_DIARY: bindings.PHOTO_DIARY });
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
    const uploadMode = new URL(request.url).searchParams.get("upload");
    if (uploadMode === "stage") return stageImage(request, { PHOTO_DIARY: bindings.PHOTO_DIARY });
    if (uploadMode === "commit") return commitStagedPair(request, { DB: bindings.DB, PHOTO_DIARY: bindings.PHOTO_DIARY });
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
