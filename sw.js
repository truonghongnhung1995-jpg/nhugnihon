/* Service worker: tải sẵn toàn bộ app để dùng offline (offline-first).
   - Lần đầu mở: tải và lưu mọi tệp trong APP_FILES.
   - Khi mở lại: trả tệp từ bộ nhớ đệm ngay (nhanh, chạy offline), đồng thời kiểm tra bản mới khi có mạng.
   - Phiên bản mới: tăng CACHE_VERSION. App hiện thanh "Cập nhật ngay"; dữ liệu học tập (IndexedDB) không bị ảnh hưởng. */
const CACHE_VERSION = "v1.9.0";
const CACHE = "nihongo-" + CACHE_VERSION;
const APP_FILES = [
  "./", "index.html", "manifest.webmanifest", "css/app.css",
  "js/core.js", "js/content.js", "js/store.js", "js/sync-config.js", "js/sync.js", "js/exercises.js", "js/writing.js", "js/validate.js", "js/mascot.js", "js/ui.js",
  "js/views-learn.js", "js/views-tools.js", "js/views-vocab.js", "js/vocab-learn.js", "data/vocab-baseline.js", "js/views-profile.js", "js/games-core.js", "js/games.js", "js/games-extra.js", "js/games-more.js", "data/pairs.js", "data/dialogs.js", "data/n5-kanji.js", "data/strokes-n5.js", "data/n5-base.js", "data/n5-c1.js", "data/n5-c2.js", "data/n5-c3.js", "data/n5-c4.js", "css/games.css", "js/app.js",
  "data/kana.js", "data/vocab-kana.js", "data/curriculum.js", "data/strokes-kana.js", "data/tutor-prompts.js", "data/packs.js", "data/audio-index.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP_FILES.map(f => new Request(f, {cache: "reload"})))));
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("nihongo-") && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("message", async e => {
  const d = e.data || {};
  if (d.type === "skip-waiting") self.skipWaiting();
  if (d.type === "cache-files" && Array.isArray(d.files)) {
    const c = await caches.open(CACHE); let ok = 0, failed = 0;
    for (const f of d.files) {
      try { const r = await fetch(new Request(f, {cache: "reload"})); if (r.ok) { await c.put(f, r); ok++; } else failed++; } catch (err) { failed++; }
    }
    if (e.source) e.source.postMessage({type: "cached", ok, failed});
  }
});

/* Tệp thu âm: lưu ở bộ nhớ riêng, giữ qua các lần cập nhật. Safari xin từng đoạn (Range) nên phải cắt từ bản đầy đủ. */
const AUDIO_CACHE = "nhg-audio-v1";
async function audio(req) {
  const c = await caches.open(AUDIO_CACHE);
  let res = await c.match(req.url, {ignoreVary: true});
  if (!res) {
    try { res = await fetch(req.url); } catch (err) { return Response.error(); }
    if (res.status !== 200) return res;
    await c.put(req.url, res.clone()).catch(() => {});
  }
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") || "");
  if (!m || (!m[1] && !m[2])) return res;
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  const start = m[1] ? +m[1] : Math.max(0, size - +m[2]), end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (start > end) return new Response(null, {status: 416, headers: {"Content-Range": "bytes */" + size}});
  return new Response(buf.slice(start, end + 1), {status: 206, headers: {"Content-Type": res.headers.get("Content-Type") || "audio/mpeg",
    "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes"}});
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return; /* Không can thiệp liên kết ngoài */
  if (new URL(req.url).pathname.startsWith(new URL("audio/", self.registration.scope).pathname)) { e.respondWith(audio(req)); return; }
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, {ignoreSearch: true});
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok && res.type === "basic") c.put(req, res.clone());  /* Lưu thêm tệp mới (ví dụ audio) để lần sau dùng offline */
      return res;
    } catch (err) {
      if (req.mode === "navigate") return (await c.match("index.html")) || Response.error();
      return Response.error();
    }
  })());
});
