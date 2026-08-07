import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders The Morii Edition homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>The Morii Edition — Morii Tang<\/title>/i);
  assert.match(html, /THE MORII EDITION/);
  assert.match(html, /AI-NATIVE PRODUCT BUILDER/);
  assert.match(html, /BUSINESS &amp; PRODUCT SENSE/);
  assert.match(html, /LIFE OUTSIDE THE DECK/);
  assert.doesNotMatch(html, /✎ 批注/);
  assert.match(html, /og\.png/);
  assert.doesNotMatch(html, /intro-stage|CLICK TO SKIP|Morii Studio|codex-preview|Building your site/);
});
