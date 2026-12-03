/* Lõi ứng dụng: không gian tên, tiện ích, mạng, giọng nói. Không phụ thuộc thư viện ngoài. */
window.JP = window.JP || {};
JP.data = JP.data || {};
JP.VERSION = "1.4.1";

/* ---------- Tiện ích ---------- */
JP.u = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  /* Định dạng tối giản: thoát HTML rồi chuyển **đậm** */
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(RB, "<ruby>$1<rt>$2</rt></ruby>");
  const pad = n => String(n).padStart(2, "0");
  const dayKey = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const DAY = 864e5;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const uniq = a => [...new Set(a)];
  /* Katakana → Hiragana (giữ dấu ー) */
  const toHira = s => [...String(s)].map(ch => { const c = ch.charCodeAt(0); return c >= 0x30A1 && c <= 0x30F6 ? String.fromCharCode(c - 0x60) : ch; }).join("");
  const toKata = s => [...String(s)].map(ch => { const c = ch.charCodeAt(0); return c >= 0x3041 && c <= 0x3096 ? String.fromCharCode(c + 0x60) : ch; }).join("");
  const isKata = s => /^[゠-ヿ・]+$/.test(s);
  /* Chuẩn hóa để so sánh câu trả lời tiếng Nhật: bỏ dấu câu, khoảng trắng, quy về Hiragana.
     Giữ dấu trường âm ー vì nó đổi từ (カレー khác カレ). */
  const normJa = s => toHira(String(s).normalize("NFKC")).replace(/[\s。、，．,.!?！？・「」『』（）()〜~-]/g, "").toLowerCase();
  const normRo = s => String(s).trim().toLowerCase().replace(/[\s'’-]/g, "");
  function toast(msg, ms = 2800) {
    let t = $("#toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, ms);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast("Đã sao chép."); return true; }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e2) {}
      ta.remove(); toast(ok ? "Đã sao chép." : "Không sao chép được. Hãy chọn văn bản và sao chép thủ công."); return ok;
    }
  }
  function download(filename, text, type = "application/json") {
    const blob = new Blob([text], {type}); const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = filename; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
  }
  /* Furigana: dữ liệu ghi {漢字:かんじ}. plain = chữ hiển thị, yomi = cách đọc (để phát âm), ruby = HTML có furigana */
  const RB = /\{([^:{}]+):([^{}]+)\}/g;
  const plain = s => String(s == null ? "" : s).replace(RB, "$1");
  const yomi = s => String(s == null ? "" : s).replace(RB, "$2");
  const ruby = s => esc(s).replace(RB, "<ruby>$1<rt>$2</rt></ruby>");
  const fmtMin = sec => { const m = Math.round(sec / 60); return m < 60 ? m + " phút" : Math.floor(m / 60) + " giờ " + (m % 60) + " phút"; };
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  return {$, $$, esc, fmt, pad, dayKey, startOfDay, DAY, shuffle, sample, uniq, toHira, toKata, isKata, normJa, normRo, toast, copy, download, fmtMin, pct, plain, yomi, ruby};
})();

/* ---------- Trạng thái mạng ---------- */
JP.net = {
  online: navigator.onLine,
  listeners: [],
  on(fn) { this.listeners.push(fn); },
  set(v) { this.online = v; document.documentElement.classList.toggle("is-offline", !v); this.listeners.forEach(f => f(v)); }
};
window.addEventListener("online", () => JP.net.set(true));
window.addEventListener("offline", () => JP.net.set(false));

/* ---------- Giọng nói ---------- */
JP.speech = (() => {
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  let voices = [];
  function load() { if (!synth) return; voices = synth.getVoices().filter(v => /^ja([-_]|$)/i.test(v.lang)); }
  if (synth) { load(); synth.addEventListener ? synth.addEventListener("voiceschanged", load) : (synth.onvoiceschanged = load); }
  /* Xếp hạng giọng: ưu tiên giọng tự nhiên chất lượng cao (tổng hợp từ giọng người Nhật bản ngữ). */
  function score(v) {
    const n = v.name;
    let s = 0;
    if (/Natural|Neural|Online/i.test(n)) s += 6;
    if (/Nanami|Keita|Aoi|Daichi|Mayu|Naoki|Shiori/i.test(n)) s += 5;   /* Microsoft neural */
    if (/Google/i.test(n)) s += 4;
    if (/Kyoko|Otoya|O-ren|Hattori|Enhanced|Premium/i.test(n)) s += 4;  /* Apple */
    if (/Haruka|Ayumi|Ichiro|Sayaka/i.test(n)) s += 1;                  /* Microsoft cũ */
    if (/ja[-_]JP/i.test(v.lang)) s += 1;
    return s;
  }
  function ranked() {
    let list = voices.slice();
    if (!JP.net.online) list = list.filter(v => v.localService); /* Offline: chỉ dùng giọng có sẵn trên máy */
    return list.sort((a, b) => score(b) - score(a));
  }
  function pick() {
    const want = JP.S && JP.S.settings.voice; const list = ranked();
    return list.find(v => v.voiceURI === want) || list[0] || null;
  }
  function status() {
    if (!synth) return {ok: false, reason: "Trình duyệt không hỗ trợ đọc văn bản."};
    if (!voices.length) return {ok: false, reason: "Thiết bị chưa có giọng đọc tiếng Nhật."};
    if (!pick()) return {ok: false, reason: "Đang offline và thiết bị chỉ có giọng đọc trực tuyến."};
    return {ok: true, voice: pick()};
  }
  /* Ưu tiên 1: file thu âm của người bản ngữ (gói audio, data/audio-index.js). Ưu tiên 2: giọng máy tốt nhất. */
  let current = null;
  function recorded(text) { const idx = JP.data.audio || {}; return idx[text] || null; }
  function speak(text, rate) {
    text = JP.u.yomi(text); /* Đọc theo furigana để giọng máy không đọc sai Kanji */
    const rec = recorded(text);
    if (rec) {
      try {
        if (current) current.pause();
        current = new Audio(rec.file); current.playbackRate = rate || (JP.S ? JP.S.settings.rate : 1);
        current.play().then(() => JP.speech.lastSource = "rec").catch(() => tts(text, rate));
        return true;
      } catch (e) { /* rơi xuống giọng máy */ }
    }
    return tts(text, rate);
  }
  function tts(text, rate) {
    const st = status();
    if (!st.ok) { JP.u.toast(st.reason + " Xem Hồ sơ → Âm thanh để cài giọng đọc."); return false; }
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = st.voice; u.lang = st.voice.lang;
      u.rate = rate || (JP.S ? JP.S.settings.rate : 0.9);
      synth.speak(u); JP.speech.lastSource = "tts"; return true;
    } catch (e) { JP.u.toast("Không phát được âm thanh."); return false; }
  }
  /* Nhãn nguồn âm thanh, hiển thị trung thực cho người học */
  function sourceLabel(text) {
    if (recorded(JP.u.yomi(text))) return "Giọng thu âm người bản ngữ";
    const st = status(); return st.ok ? "Giọng máy: " + st.voice.name : "Chưa có giọng đọc";
  }
  /* Nhận diện giọng nói (Web Speech API). Trên Chrome/Edge, âm thanh được gửi lên máy chủ của trình duyệt nên cần Internet. */
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  function recStatus() {
    if (!Rec) return {ok: false, reason: "Trình duyệt này không hỗ trợ nhận diện giọng nói. Hãy dùng Chrome hoặc Edge."};
    if (!JP.net.online) return {ok: false, reason: "Nhận diện giọng nói cần Internet. Bạn đang offline."};
    return {ok: true};
  }
  function listen() {
    return new Promise((resolve, reject) => {
      const st = recStatus(); if (!st.ok) return reject(new Error(st.reason));
      const r = new Rec(); r.lang = "ja-JP"; r.interimResults = false; r.maxAlternatives = 5;
      let done = false;
      r.onresult = e => { done = true; const alts = []; for (const res of e.results) for (const a of res) alts.push(a.transcript); resolve(alts); };
      r.onerror = e => { done = true; reject(new Error(e.error === "not-allowed" ? "Bạn chưa cho phép dùng micro." : e.error === "no-speech" ? "Không nghe thấy tiếng nói. Hãy thử lại gần micro hơn." : e.error === "network" ? "Lỗi mạng khi nhận diện giọng nói." : "Không nhận diện được (" + e.error + ").")); };
      r.onend = () => { if (!done) resolve([]); };
      try { r.start(); } catch (e) { reject(new Error("Không khởi động được micro.")); }
    });
  }
  return {speak, status, voices: () => voices, ranked, score, sourceLabel, recorded, recStatus, listen, reload: load, lastSource: null};
})();
