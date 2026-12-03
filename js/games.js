/* Trò chơi: màn chọn, khung một lượt chơi, Mưa chữ (tự gõ đáp án), Xếp chữ thành từ. */
(() => {
  const u = JP.u, C = JP.C, S = JP.S, G = JP.GC;
  const GAMES = {
    rain: {name: "Mưa chữ", glyph: "雨", desc: "Chữ rơi xuống, bạn tự gõ cách đọc hoặc nghĩa. Không có sẵn đáp án.",
      howto: "Ví dụ: thấy chữ か thì gõ ka. Thấy nghĩa “mưa” thì gõ ame, app tự đổi thành あめ."},
    build: {name: "Xếp chữ thành từ", glyph: "積", desc: "Xem nghĩa hoặc nghe, rồi xếp các ô kana thành từ đúng.",
      howto: "Ví dụ: nghĩa “mưa” thì bấm あ rồi め. Bí thì bấm Gợi ý để được chỉ ô tiếp theo."}
  };
  const SCOPES = [["hira", "Hiragana"], ["kata", "Katakana"], ["weak", "Mục hay sai"]];
  const LENS = [[3, "Nhanh · 3 phút"], [5, "Chuẩn · 5 phút"], [10, "Sâu · 10 phút"], [0, "Tự do"]];
  const COUNT = {3: 10, 5: 18, 10: 35, 0: Infinity}; /* chế độ người mới: tính theo số câu, không bấm giờ */
  const pref = {scope: "hira", len: 3, mode: "new"};
  let live = null; /* lượt đang chơi */

  function stop() { if (live) { clearTimeout(live.fallT); clearInterval(live.clockT); live = null; } }
  JP.games = {stop, GAMES};

  /* ================= MÀN CHỌN ================= */
  JP.views.games = (root, id) => {
    stop(); JP.timer.set(null);
    if (GAMES[id]) return setup(root, id);
    root.innerHTML = `<nav class="crumb"><a href="#practice">Luyện tập</a> › Trò chơi</nav>
      <header class="page-head"><h1>Trò chơi</h1></header>
      <p class="muted">Trò chơi lấy trước những mục đến hạn ôn và mục bạn hay sai. Đây là phần bổ sung cho bài học và ôn tập.</p>
      <div class="game-list">${Object.entries(GAMES).map(([k, g]) => { const b = G.best(k); return `<a class="card game-card" href="#games/${k}"><span class="sc-g jp" aria-hidden="true">${g.glyph}</span><span><b>${g.name}</b><span class="muted small">${g.desc}</span>${b.score ? `<span class="small">Kỷ lục thử thách: ${b.score} điểm · chuỗi ${b.streak}</span>` : ""}</span></a>`; }).join("")}</div>
      <section class="card"><h2>Sắp có</h2><p class="muted small">Nghe nhanh, Lật thẻ ghi nhớ, Điền từ vào câu, Nghe và nhắc lại, Thử thách Kanji.</p></section>`;
  };

  function setup(root, id) {
    const g = GAMES[id];
    if (!G.unlocked(pref.scope) && G.unlocked("kata")) pref.scope = "kata";
    const open = G.unlocked(pref.scope);
    const n = open ? (id === "build" ? G.wordPool(pref.scope) : G.pool(pref.scope)).length : 0;
    const first = G.firstLesson(pref.scope);
    const seg = (key, list) => `<div class="row wrap" role="group">${list.map(([v, l]) => `<button class="pchip g-opt" data-k="${key}" data-v="${v}" aria-pressed="${String(pref[key]) === String(v)}">${l}</button>`).join("")}</div>`;
    root.innerHTML = `<nav class="crumb"><a href="#practice">Luyện tập</a> › <a href="#games">Trò chơi</a> › ${g.name}</nav>
      <header class="page-head"><h1>${g.name}</h1></header>
      <section class="card"><p>${g.desc}</p><p class="muted small">${g.howto}</p></section>
      <section class="card"><h2>Chế độ</h2>${seg("mode", [["new", "Người mới"], ["challenge", "Thử thách"]])}
        <p class="muted small">${pref.mode === "new" ? "Không bấm giờ, có gợi ý, sai không bị trừ điểm. Độ khó tự điều chỉnh." : "Có đồng hồ, tốc độ tăng dần, tính điểm và chuỗi đúng, không có gợi ý."}</p>
        <h2>Phạm vi</h2>${seg("scope", SCOPES)}
        <h2>Thời lượng</h2>${seg("len", LENS)}
        ${S.settings.mode === "free" ? `<div class="callout warn"><p>Bạn đang ở chế độ Học tự do: trò chơi dùng cả chữ chưa học.</p></div>` : ""}
        ${!open ? `<div class="callout tip"><b>Chưa mở</b><p>Hãy bắt đầu bài ${pref.scope === "kata" ? "Katakana" : "Hiragana"} đầu tiên, trò chơi sẽ mở với đúng những chữ bạn đang học.</p>${first ? `<a class="btn primary small" href="#lesson/${first.id}">Đến bài ${u.esc(first.title)}</a>` : ""}</div>`
          : n ? `<p class="small muted">${n} mục trong phạm vi này.</p><button class="btn primary" id="gStart">Bắt đầu chơi</button>`
          : `<div class="empty">${pref.scope === "weak" ? "Chưa có mục hay sai phù hợp. Hãy chơi hoặc làm bài tập thêm." : "Chưa có mục phù hợp."}</div>`}
      </section>`;
    u.$$(".g-opt", root).forEach(b => b.onclick = () => { pref[b.dataset.k] = b.dataset.k === "len" ? +b.dataset.v : b.dataset.v; setup(root, id); });
    const go = u.$("#gStart", root); if (go) go.onclick = () => play(root, id);
  }

  /* ================= MỘT LƯỢT CHƠI ================= */
  function play(root, game) {
    stop(); JP.timer.set("practice");
    const idx = G.skillIndex();
    const st = live = {game, idx, items: game === "build" ? G.wordPool(pref.scope) : G.pool(pref.scope), queue: [], later: [], asked: 0, score: 0, right: 0, streak: 0, bestStreak: 0,
      level: 1, run: 0, miss: 0, wrong: new Map(), mode: pref.mode, len: pref.len, end: pref.mode === "challenge" && pref.len ? Date.now() + pref.len * 60000 : 0, q: null, done: false, last: ""};
    root.innerHTML = `<div class="quiz game"><div class="q-head"><span class="pill" id="gCount"></span><span class="muted small" id="gClock"></span><span class="muted small num" id="gScore"></span></div>
      <div class="q-card" id="gCard"></div>
      <div class="row center q-nav"><button class="btn ghost" id="gStop">Kết thúc</button><button class="btn ghost" id="gMode"></button><button class="btn primary" id="gNext" hidden>Câu tiếp</button></div></div>`;
    st.root = root;
    u.$("#gStop", root).onclick = () => result();
    u.$("#gNext", root).onclick = () => next();
    u.$("#gMode", root).onclick = () => {
      st.mode = pref.mode = st.mode === "new" ? "challenge" : "new";
      st.end = st.mode === "challenge" && st.len ? Date.now() + st.len * 60000 : 0;
      u.toast(st.mode === "new" ? "Chuyển sang chế độ Người mới." : "Chuyển sang chế độ Thử thách.");
      if (u.$("#gNext", root).hidden) { st.asked--; ask(st.q); } else header();
    };
    st.clockT = setInterval(() => {
      if (live !== st || !document.body.contains(root.firstElementChild)) return stop();
      header(); if (st.end && Date.now() >= st.end && !st.done) { u.toast("Hết giờ."); result(); }
    }, 1000);
    next();
  }
  function header() {
    const st = live; if (!st) return; const r = st.root;
    u.$("#gCount", r).textContent = st.mode === "new" && st.len ? `Câu ${st.asked}/${COUNT[st.len]}` : `Câu ${st.asked}`;
    const left = st.end ? Math.max(0, Math.round((st.end - Date.now()) / 1000)) : 0;
    u.$("#gClock", r).textContent = st.end ? `Còn ${Math.floor(left / 60)}:${u.pad(left % 60)}` : st.mode === "new" ? "Không bấm giờ" : "Tự do";
    u.$("#gScore", r).textContent = st.mode === "challenge" ? `${st.score} điểm · chuỗi ${st.streak}` : `Đúng ${st.right}`;
    u.$("#gMode", r).textContent = st.mode === "new" ? "Sang Thử thách" : "Sang Người mới";
  }
  function next() {
    const st = live; if (!st) return;
    if (st.mode === "new" && st.asked >= COUNT[st.len]) return result();
    /* Câu từng sai quay lại sau 3–5 câu khác */
    const due = st.later.findIndex(x => x.at <= st.asked);
    let item = due >= 0 ? st.later.splice(due, 1)[0].item : null;
    if (!item) {
      if (!st.queue.length) st.queue = G.pick(st.items, Math.min(st.items.length, 20), st.idx);
      const i = st.queue.findIndex(x => x.id !== st.last && !st.later.some(l => l.item.id === x.id));
      item = i >= 0 ? st.queue.splice(i, 1)[0] : st.later.length ? st.later.shift().item : st.queue.shift();
    }
    if (!item) return result();
    st.last = item.id;
    ask(st.game === "build" ? buildQ(item) : rainQ(item));
  }

  /* ----- Tạo câu ----- */
  const canHear = () => JP.speech.status().ok;
  function rainQ(it) {
    const st = live;
    if (it.type !== "word") {
      const skill = G.pickSkill(st.idx, it.id, canHear() ? ["read", "listen"] : ["read"]);
      return {item: it, skill, type: "ro", ask: skill === "listen" ? "Nghe rồi gõ romaji" : "Gõ romaji của chữ này", show: skill === "listen" ? "" : it.ch, say: it.ch, answer: `${it.ch} = ${it.ro}`, hint: `Bắt đầu bằng “${it.ro[0]}”`};
    }
    const skills = ["read", "meaning", "write"].concat(canHear() ? ["listen"] : []);
    /* Từ chưa gặp: tập đọc trước khi bắt nhớ nghĩa */
    const skill = !JP.srs.card(it.id) && st.mode === "new" ? "read" : G.pickSkill(st.idx, it.id, skills);
    const full = `${it.reading} (${it.ro}) – ${it.vi}`;
    if (skill === "meaning") return {item: it, skill, type: "vi", ask: "Từ này nghĩa là gì? Gõ tiếng Việt", show: it.reading, say: it.reading, answer: full, hint: `Nghĩa bắt đầu bằng “${it.vi[0]}”`};
    if (skill === "write") return {item: it, skill, type: "ja", ask: "Viết bằng tiếng Nhật (gõ romaji hoặc kana)", vi: it.vi, say: it.reading, quiet: true, answer: full, hint: `Bắt đầu bằng “${it.reading[0]}”`};
    if (skill === "listen") return {item: it, skill, type: "ja", ask: "Nghe rồi gõ lại từ bạn nghe được", show: "", say: it.reading, answer: full, hint: `Nghĩa là “${it.vi}”`};
    return {item: it, skill, type: "ja", ask: "Từ này đọc thế nào? Gõ romaji", show: it.reading, say: it.reading, noKana: true, answer: full, hint: `Nghĩa là “${it.vi}”`};
  }
  function buildQ(w) {
    const st = live;
    const skill = canHear() && JP.srs.card(w.id) ? G.pickSkill(st.idx, w.id, ["write", "listen"]) : "write";
    const parts = JP.gen.morae(w.reading);
    const sc = G.scriptOfWord(w);
    const extra = st.mode === "challenge" ? 3 + (st.level > 1 ? 1 : 0) : st.level; /* ô nhiễu */
    const others = u.sample(C.kanaList.filter(k => k.script === sc && k.group === "seion" && !w.reading.includes(k.ch)).map(k => k.ch), extra);
    return {item: w, skill, type: "tiles", ask: skill === "listen" ? "Nghe rồi xếp lại từ" : "Xếp thành từ có nghĩa", vi: skill === "listen" ? "" : w.vi, show: skill === "listen" ? "" : undefined,
      say: w.reading, quiet: skill === "write", parts, tiles: u.shuffle(parts.concat(others)), answer: `${w.reading} (${w.ro}) – ${w.vi}`};
  }

  /* ----- Hiện câu ----- */
  function ask(q) {
    const st = live; if (!st) return;
    clearTimeout(st.fallT);
    st.q = q; st.asked++; st.done = false; st.hinted = false;
    const r = st.root, card = u.$("#gCard", r), listen = q.skill === "listen", challenge = st.mode === "challenge";
    u.$("#gNext", r).hidden = true;
    const prompt = listen ? `<button class="speak big" id="gSay" aria-label="Nghe lại">${JP.ICON_SPK}</button>` : q.vi && !q.show ? `<span class="q-vi">${u.esc(q.vi)}</span>` : `<span class="q-big jp" lang="ja">${u.esc(q.show)}</span>`;
    const secs = Math.max(5, 14 - st.level * 2 - Math.floor(st.streak / 3)) + (q.type === "ro" ? 0 : 5);
    const falling = challenge && st.game === "rain";
    card.innerHTML = `<p class="q-ask">${u.esc(q.ask)}</p>
      <div class="sky${falling ? " falling" : ""}${st.game === "rain" ? "" : " flat"}"><div class="drop"${falling ? ` style="animation-duration:${secs}s"` : ""}>${prompt}</div></div>
      ${q.type === "tiles" ? `<div class="tiles-answer jp" id="gAns" aria-label="Câu trả lời của bạn"></div><div class="tiles">${q.tiles.map((t, j) => `<button class="tile jp" data-t="${j}">${u.esc(t)}</button>`).join("")}</div>
          <div class="row center wrap"><button class="btn ghost" id="gBack">Xóa ô cuối</button>${challenge ? "" : `<button class="btn ghost" id="gHint">Gợi ý</button>`}<button class="btn primary" id="gCheck">Kiểm tra</button></div>`
        : `<form class="typein" id="gForm"><input id="gIn" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Đáp án của bạn" placeholder="${q.type === "vi" ? "Gõ tiếng Việt" : q.type === "ro" || q.noKana ? "Gõ romaji" : "Gõ romaji hoặc kana"}"><button class="btn primary">Trả lời</button></form>
          ${q.type === "ja" && !q.noKana ? `<div class="jp kana-live" id="gLive" aria-live="polite"></div><div class="row center"><button class="btn ghost small" id="gKb">Bàn phím kana</button></div><div class="kana-kb jp" id="gKana" hidden></div>` : ""}
          <div class="row center">${challenge ? "" : `<button class="btn ghost small" id="gHint">Gợi ý</button>`}<button class="btn ghost small" id="gSkip">Chưa biết</button></div>`}
      <p class="muted small center" id="gHintTxt"></p><p class="feedback" id="gFb" aria-live="polite"></p><div class="row center wrap" id="gSelf"></div>`;
    header();
    const sayBtn = u.$("#gSay", r); if (sayBtn) sayBtn.onclick = () => JP.speech.speak(q.say);
    if (listen) setTimeout(() => { if (live === st && st.q === q) JP.speech.speak(q.say); }, 250);
    if (q.type === "tiles") wireTiles(q, r); else wireType(q, r);
    if (falling) st.fallT = setTimeout(() => { if (live === st && st.q === q && !st.done) answer(false, "Chữ đã chạm đất."); }, secs * 1000);
  }
  function wireType(q, r) {
    const st = live, inp = u.$("#gIn", r), liveEl = u.$("#gLive", r);
    const toKana = v => { const kata = G.scriptOfWord(q.item) === "kata"; const k = /[ぁ-ヿ]/.test(v) ? v : G.romaToKana(v, kata); return kata ? u.toKata(k) : k; };
    const preview = () => { if (liveEl) liveEl.textContent = inp.value ? toKana(inp.value) : ""; };
    inp.oninput = preview; inp.focus({preventScroll: true});
    u.$("#gForm", r).onsubmit = e => {
      e.preventDefault(); if (st.done) return; const v = inp.value.trim(); if (!v) return;
      if (q.type === "ro") return answer(G.roMatch(v, q.item));
      if (q.type === "ja") {
        if (q.noKana && /[ぁ-ヿ]/.test(v)) return u.toast("Câu này hỏi cách đọc: hãy gõ bằng romaji.");
        return answer(G.jaMatch(v, q.item));
      }
      const m = G.viMatch(v, q.item.vi);
      if (m) return answer(true, m === "noMarks" ? "Lưu ý dấu tiếng Việt." : "");
      selfCheck(v);
    };
    u.$("#gSkip", r).onclick = () => { if (!st.done) answer(false); };
    const h = u.$("#gHint", r); if (h) h.onclick = () => { st.hinted = true; u.$("#gHintTxt", r).textContent = q.hint; inp.focus(); };
    const kb = u.$("#gKb", r);
    if (kb) kb.onclick = () => {
      const box = u.$("#gKana", r); box.hidden = !box.hidden; if (box.hidden || box.innerHTML) return;
      const sc = G.scriptOfWord(q.item), small = sc === "kata" ? ["ッ", "ャ", "ュ", "ョ", "ー"] : ["っ", "ゃ", "ゅ", "ょ", "ー"];
      box.innerHTML = C.kanaList.filter(k => k.script === sc && ["seion", "dakuon", "handakuon"].includes(k.group)).map(k => k.ch).concat(small).map(c => `<button type="button" data-c="${c}">${c}</button>`).join("") + `<button type="button" data-c="del" aria-label="Xóa">⌫</button>`;
      box.onclick = e => { const b = e.target.closest("[data-c]"); if (!b || st.done) return; inp.value = b.dataset.c === "del" ? toKana(inp.value).slice(0, -1) : toKana(inp.value) + b.dataset.c; preview(); };
    };
  }
  /* Nghĩa tiếng Việt có nhiều cách nói: cho người học tự đối chiếu, tính là tự đánh giá */
  function selfCheck(v) {
    const st = live, r = st.root, q = st.q;
    clearTimeout(st.fallT);
    u.$("#gFb", r).textContent = `Chưa khớp. Trong bài, ${q.item.reading} nghĩa là “${q.item.vi}”. Bạn gõ “${v}”.`;
    u.$("#gSelf", r).innerHTML = `<button class="btn" id="gNo">Tính là sai</button><button class="btn ghost" id="gYes">Nghĩa của tôi cũng đúng</button>`;
    u.$("#gNo", r).onclick = () => { if (!st.done) answer(false); };
    u.$("#gYes", r).onclick = () => { if (!st.done) answer(true, "Tự đánh giá.", true); };
  }
  function wireTiles(q, r) {
    const st = live, picked = [], ans = u.$("#gAns", r);
    const draw = () => { ans.textContent = picked.map(j => q.tiles[j]).join(""); u.$$(".tile", r).forEach(t => t.disabled = st.done || picked.includes(+t.dataset.t)); };
    u.$$(".tile", r).forEach(t => t.onclick = () => { if (st.done) return; picked.push(+t.dataset.t); draw(); });
    u.$("#gBack", r).onclick = () => { if (!st.done) { picked.pop(); draw(); } };
    u.$("#gCheck", r).onclick = () => { if (st.done || !picked.length) return; const ok = picked.map(j => q.tiles[j]).join("") === q.parts.join(""); ans.classList.add(ok ? "ok" : "bad"); answer(ok); draw(); };
    const h = u.$("#gHint", r);
    if (h) h.onclick = () => {
      if (st.done) return; st.hinted = true;
      let n = 0; while (n < picked.length && q.tiles[picked[n]] === q.parts[n]) n++;
      picked.length = n;
      const j = q.tiles.findIndex((t, i) => t === q.parts[n] && !picked.includes(i));
      if (j >= 0) picked.push(j);
      u.$("#gHintTxt", r).textContent = `Gợi ý: ${q.item.ro}`; draw();
    };
  }

  /* ----- Chấm, giải thích, xếp lịch hỏi lại ----- */
  function answer(ok, info, self) {
    const st = live; if (!st || st.done) return;
    st.done = true; clearTimeout(st.fallT);
    const q = st.q, r = st.root, id = q.item.id;
    /* Xếp ô có sẵn các mảnh của đáp án: chỉ coi là "tự nhớ" khi có từ 3 ô nhiễu trở lên */
    const mode = self || (q.type === "tiles" && q.tiles.length - q.parts.length < 3) ? "recog" : "recall";
    G.record(id, ok, q.skill, st.game, mode, st.hinted);
    if (ok) {
      st.right++; st.streak++; st.bestStreak = Math.max(st.bestStreak, st.streak); st.miss = 0;
      if (++st.run >= 3 && st.level < 3) { st.level++; st.run = 0; }
      st.score += st.hinted ? 5 : 10 + Math.min(10, st.streak);
    } else {
      st.streak = 0; st.run = 0; if (++st.miss >= 2 && st.level > 1) { st.level--; st.miss = 0; }
      const n = (st.wrong.get(id) || {n: 0}).n + 1;
      st.wrong.set(id, {n, text: q.answer});
      if (n <= 3 && !st.later.some(l => l.item.id === id)) st.later.push({item: q.item, at: st.asked + 3 + Math.floor(Math.random() * 3)});
    }
    const sky = u.$(".sky", r); if (sky) sky.classList.remove("falling");
    u.$$("#gCard input, #gCard .typein button, #gHint, #gSkip, #gCheck, #gBack", r).forEach(x => x.disabled = true);
    u.$("#gSelf", r).innerHTML = canHear() ? `<button class="btn ghost small" id="gHear">${JP.ICON_SPK} Nghe mẫu</button>` : "";
    const hear = u.$("#gHear", r); if (hear) hear.onclick = () => JP.speech.speak(q.say);
    const fb = u.$("#gFb", r);
    fb.className = "feedback " + (ok ? "ok" : "bad");
    fb.textContent = (ok ? "Đúng. " : "Chưa đúng. ") + q.answer + (info ? ". " + info : "") + (ok ? "" : why(q));
    if (canHear()) JP.speech.speak(q.say);
    const nx = u.$("#gNext", r); nx.hidden = false; nx.focus({preventScroll: true});
    header();
  }
  function why(q) {
    const s = q.item.type === "word" ? q.item.reading : q.item.ch;
    if (q.skill === "listen" || q.type === "tiles") {
      if (/っ|ッ/.test(s)) return ". Chú ý âm ngắt っ: dừng một nhịp.";
      if (/ー|おう|えい|ああ|いい|うう|ええ|おお/.test(s)) return ". Chú ý trường âm: kéo dài đủ hai nhịp.";
      if (/[ゃゅょャュョ]/.test(s)) return ". Chú ý âm ghép: chữ nhỏ đọc gộp một nhịp.";
    }
    const g = C.confusables.find(x => x.chars.includes(s));
    return g ? ". Mẹo: " + g.tip : "";
  }

  function result() {
    const st = live; if (!st) return;
    const total = st.asked - (st.done ? 0 : 1), r = st.root, game = st.game;
    const res = {score: st.score, total, streak: st.bestStreak, mode: st.mode};
    if (total > 0) G.finish(game, res);
    const wrong = [...st.wrong.values()], right = st.right, challenge = st.mode === "challenge";
    stop(); JP.timer.set(null);
    r.innerHTML = `<div class="quiz-result card"><p class="eyebrow">${GAMES[game].name} · kết quả</p>
      <div class="score num">${right}/${Math.max(0, total)}<small>${u.pct(right, total)}%</small></div>
      ${challenge ? `<p>${res.score} điểm · chuỗi đúng dài nhất ${res.streak} · kỷ lục ${G.best(game).score} điểm</p>` : ""}
      ${wrong.length ? `<h3>Cần xem lại</h3><ul class="wrong-list">${wrong.map(w => `<li><span class="jp">${u.esc(w.text)}</span> <span class="muted">· sai ${w.n} lần</span></li>`).join("")}</ul><p class="muted small">Các mục sai đã được đưa vào lịch ôn sớm.</p>` : total > 0 ? "<p>Không có câu sai.</p>" : "<p>Chưa trả lời câu nào.</p>"}
      <div class="row center"><button class="btn" id="gAgain">Chơi lại</button><a class="btn primary" href="#games">Chọn trò khác</a></div></div>`;
    u.$("#gAgain", r).onclick = () => play(r, game);
  }
})();
