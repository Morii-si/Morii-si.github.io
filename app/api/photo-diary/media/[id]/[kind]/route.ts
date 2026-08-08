type Bindings = { DB?: D1Database; PHOTO_DIARY?: R2Bucket };

async function getBindings() {
  return (await import("cloudflare:workers")).env as unknown as Bindings;
}

export async function GET(_: Request, { params }: { params: Promise<{ id: string; kind: string }> }) {
  const bindings = await getBindings();
  if (!bindings.DB || !bindings.PHOTO_DIARY) return new Response("Storage unavailable", { status: 503 });
  const { id, kind } = await params;
  if (kind !== "illustration" && kind !== "photo") return new Response("Not found", { status: 404 });
  const column = kind === "illustration" ? "illustration_key" : "photo_key";
  const row = await bindings.DB.prepare(`SELECT ${column} AS object_key FROM photo_diary_entries WHERE id = ?`).bind(id).first<{ object_key: string }>();
  if (!row) return new Response("Not found", { status: 404 });
  const object = await bindings.PHOTO_DIARY.get(row.object_key);
  if (!object) return new Response("Not found", { status: 404 });
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("cache-control", "public, max-age=31536000, immutable");
  headers.set("etag", object.httpEtag);
  return new Response(object.body, { headers });
}
