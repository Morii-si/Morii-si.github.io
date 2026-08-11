import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/", host = "localhost") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://${host}${path}`, { headers: { accept: "text/html", host } }),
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
  assert.match(html, /Welcome to The Morii Edition/);
  assert.match(html, /THE MORII EDITION \/ PERSONAL COPY/);
  assert.match(html, /data-line-one="I&#x27;m Morii\."/);
  assert.match(html, /data-line-two="Open the edition —"/);
  assert.match(html, /data-line-three="there&#x27;s more between the lines\."/);
  assert.match(html, /data-stamp-asset="open-round-stamp-v1"/);
  assert.match(html, /data-opening-stamp="open"/);
  assert.match(html, /data-cibao-walk="true"/);
  assert.match(html, /data-cibao-interactive="greet"/);
  assert.match(html, /data-cibao-track="viewport-inner"/);
  assert.match(html, /data-walk-duration="14"/);
  assert.match(html, /data-typewriter-sound="mechanical-soft"/);
  assert.match(html, /data-sound-toggle="explicit"/);
  assert.match(html, /cibao-walk-cycle\.webp/);
  assert.match(html, /THE MORII EDITION/);
  assert.match(html, /MORII’S/);
  assert.match(html, /AI-NATIVE PRODUCT BUILDER/);
  assert.match(html, /A FINANCE MIND/);
  assert.match(html, /A COLLECTOR OF LIFE/);
  assert.match(html, /FOUR PAGES/);
  assert.match(html, /data-native-chapter="cover"/);
  assert.match(html, /data-native-chapter="work"/);
  assert.match(html, /data-native-chapter="life"/);
  assert.match(html, /data-native-chapter="photo"/);
  assert.doesNotMatch(html, /<iframe\b/);
  assert.match(html, /rel="preload"[^>]+ChillHuoKai-Condensed-Regular-subset\.woff2/);
  assert.match(html, /og\.png/);
  assert.doesNotMatch(html, /CLICK TO SKIP|Morii Studio|codex-preview|Building your site/);
});

test("keeps the edition cover visible while the opening settles", async () => {
  const source = await readFile(new URL("../app/long-exp/long-exp-experience.tsx", import.meta.url), "utf8");
  const loadingSource = await readFile(new URL("../app/chapter-loading.tsx", import.meta.url), "utf8");
  assert.match(source, /clearProps: "transform,opacity,willChange"/);
  assert.doesNotMatch(source, /clearProps: "transform,opacity,visibility,willChange"/);
  assert.match(source, /setLoadedChapters/);
  assert.match(source, /PHOTO_THUMBNAILS_15_TO_20/);
  assert.match(source, /rootMargin: "140% 0px"/);
  assert.match(loadingSource, /gsap\.timeline\(\{ paused: true, repeat: -1/);
  assert.match(loadingSource, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(source, /chapterFontReady|document\.fonts\.load/);
});

test("renders the isolated long-form experiment", async () => {
  const response = await render("/long-exp");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>The Morii Edition · Long Experiment<\/title>/i);
  assert.match(html, /aria-label="长页章节目录"/);
  assert.match(html, /THE MORII EDITION/);
  assert.match(html, /MORII’S/);
  assert.match(html, /FROM MODEL CAPABILITIES TO EXPERIENCES PEOPLE CAN FEEL/);
  assert.match(html, /AI-NATIVE PRODUCT BUILDER/);
  assert.match(html, /A FINANCE MIND/);
  assert.match(html, /A COLLECTOR OF LIFE/);
  assert.match(html, /BUSINESS × LIFE/);
  assert.match(html, /FOUR PAGES/);
  assert.match(html, />AI<\/i>/);
  assert.match(html, /M 155 -12 C 155 78,155 148,155 210/);
  assert.doesNotMatch(html, /M 155 -12 C 155 34,155 72,155 106/);
  assert.doesNotMatch(html, /THE MORII EDITION \/ FIELD PASS/);
  assert.doesNotMatch(html, /FOUR COMPLETE PAGES|ONE UNBROKEN ISSUE/);
  assert.match(html, /id="cover"/);
  assert.match(html, /id="work"/);
  assert.match(html, /id="life"/);
  assert.match(html, /id="photo"/);
  assert.match(html, /Ambition,/);
  assert.match(html, /Life, in the margins\./);
  assert.match(html, /Proof that we were here\./);
  assert.match(html, /PAGE 02/);
  assert.match(html, /PAGE 03/);
  assert.match(html, /PAGE 04/);
  assert.doesNotMatch(html, /SECOND EDITION|SUNDAY INSERT|WEEKEND PICTURE PAPER|CAREER SUPPLEMENT/);
  assert.match(html, /END OF/);
  assert.match(html, /Some things are built\./);
  assert.match(html, /THANK YOU FOR READING/);
  assert.equal((html.match(/data-text-type="chapter-transition"/g) ?? []).length, 3);
  assert.equal((html.match(/NEXT CHAPTER/g) ?? []).length, 0);
  assert.doesNotMatch(html, /data-falling-text/);
  assert.equal((html.match(/data-native-chapter=/g) ?? []).length, 4);
  assert.match(html, /data-native-chapter="cover"/);
  assert.doesNotMatch(html, /<iframe\b/);
  assert.doesNotMatch(html, /ENTER TO INTERACT|BACK TO LONG SCROLL|COMPLETE ORIGINAL PAGE|OPEN STANDALONE/);
  assert.doesNotMatch(html, /冲洗成自己的底片|把喜欢的东西，留在身边|值得慢一点忘记/);
});

test("serves the long experiment directly from the public root", async () => {
  const response = await render("/", "morii-edition-long-exp.finches-breads4z.chatgpt.site");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /aria-label="长页章节目录"/);
  assert.match(html, /THE MORII EDITION/);
});

test("renders the Photo Diary contact sheet", async () => {
  const response = await render("/photo-diary");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>Photo Diary · The Morii Edition<\/title>/i);
  assert.match(html, /id="photo-diary-title"/);
  assert.match(html, /<span>PHOTO<\/span>/);
  assert.match(html, /<em>DIARY<\/em>/);
  assert.match(html, /THE MORII EDITION · PAGE 04/);
  assert.doesNotMatch(html, /SECOND EDITION|WEEKEND PICTURE PAPER/);
  assert.doesNotMatch(html, /UPLOAD PAIR|ARCHIVE PAIRS|上传口令/);
  assert.match(html, /\/photo-diary\/archive\/[^"']+-illustration\.webp/);
  assert.match(html, /\/photo-diary\/archive\/[^"']+-photo\.jpg/);
  assert.doesNotMatch(html, /morii-edition-live\.finches-breads4z\.chatgpt\.site/);
  assert.match(html, /diary-feature__photo/);
  assert.doesNotMatch(html, /ORIGINAL PHOTO/);
});

test("renders Life Notes as an interactive object collection", async () => {
  const response = await render("/life-notes");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>Life, Off the Clock · The Morii Edition<\/title>/i);
  assert.match(html, /id="life-remix-title"/);
  assert.match(html, /<span>LIFE,<\/span>/);
  assert.match(html, /<em>OFF THE CLOCK<\/em>/);
  assert.match(html, /THE MORII EDITION · PAGE 03/);
  assert.doesNotMatch(html, /SECOND EDITION|SUNDAY INSERT/);
  assert.match(html, /四件私藏物件的互动舞台/);
  assert.match(html, /life-object--football/);
  assert.match(html, /life-object--record/);
  assert.match(html, /life-object--ticket/);
  assert.match(html, /life-object--cibao/);
  assert.match(html, /aria-pressed="false"/);
  assert.match(html, /life-object__trigger/);
  assert.match(html, /aria-label="Hover it"/);
  assert.match(html, /aria-label="02 \/ LIFE 正在加载"/);
  assert.doesNotMatch(html, /移到任意一件私藏上/);
  assert.doesNotMatch(html, /HOVER TO READ · CLICK TO KEEP/);
  assert.doesNotMatch(html, /01—04/);
  assert.doesNotMatch(html, /life-note-card/);
  assert.doesNotMatch(html, /life-index/);
  assert.doesNotMatch(html, /life-object__label/);
  assert.match(html, /og-life-notes\.png/);
});
