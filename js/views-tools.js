/* Màn hình: Bảng chữ, Từ vựng, Luyện tập, Gia sư AI. */
(() => {
  const u = JP.u, C = JP.C, S = JP.S, ui = JP.ui;

  /* ================= BẢNG CHỮ ================= */
  let kanaScript = "hira";
  JP.views.kana = root => {
    JP.timer.set("learn");
    const conv = ch => kanaScript === "kata" ? u.toKata(ch) : ch;
    const cell = c => { if (!c) return `<span class="kt-cell empty"></span>`; const k = C.kana[conv(c[0])]; return `<button class="kt-cell lv-${JP.srs.level(k.id)}" data-k="${u.esc(k.ch)}"><span class="jp" lang="ja">${u.esc(k.ch)}</span><small>${u.esc(k.ro)}</small></button>`; };
    const D = JP.data.kana;
    const grid = rows => `<div class="kt">${rows.map(r => D.rows[r].map(cell).join("")).join("")}</div>`;
    const yo = C.kanaList.filter(k => k.group === "yoon" && k.script === kanaScript);
    root.innerHTML = `<header class="page-head">${JP.mascot.side("write")}<h1>Bảng chữ 五十音</h1>
      <div class="seg" role="group" aria-label="Loại chữ"><button data-sc="hira" aria-pressed="${kanaScript === "hira"}">Hiragana</button><button data-sc="kata" aria-pressed="${kanaScript === "kata"}">Katakana</button></div></header>
      <p class="muted">Chạm vào chữ để xem thứ tự nét, nghe và luyện viết. Màu ô cho biết mức ghi nhớ.</p>
      <div class="legend"><span class="lv-none">Chưa học</span><span class="lv-learning">Đang học</span><span class="lv-known">Đã nhớ</span><span class="lv-master">Thành thạo</span></div>
      <h2 class="sub-h">Âm cơ bản</h2>${grid(D.seion)}
      <h2 class="sub-h">Âm đục và bán đục</h2>${grid(D.dakuon.concat(D.handakuon))}
      <h2 class="sub-h">Âm ghép</h2><div class="kt kt3">${yo.map(k => `<button class="kt-cell lv-${JP.srs.level(k.id)}" data-k="${u.esc(k.ch)}"><span class="jp" lang="ja">${u.esc(k.ch)}</span><small>${u.esc(k.ro)}</small></button>`).join("")}</div>
      ${kanaScript === "kata" ? `<h2 class="sub-h">Âm mở rộng (từ ngoại lai)</h2><div class="kt kt3">${C.kanaList.filter(k => k.group === "ext").map(k => `<button class="kt-cell lv-${JP.srs.level(k.id)}" data-k="${u.esc(k.ch)}"><span class="jp" lang="ja">${u.esc(k.ch)}</span><small>${u.esc(k.ro)}</small></button>`).join("")}</div>` : ""}`;
    u.$$("[data-sc]", root).forEach(b => b.onclick = () => { kanaScript = b.dataset.sc; JP.views.kana(root); });
    u.$$("[data-k]", root).forEach(b => b.onclick = () => ui.kanaDetail(C.kana[b.dataset.k]));
  };

  /* ================= TỪ VỰNG ================= */
  const vs = {q: "", f: "all"};
  const VT = [["", "Từ vựng"], ["kanji", "Kanji"], ["grammar", "Ngữ pháp"]];
  const vocabHead = (sub, extra) => `<header class="page-head">${JP.mascot.side({"": "review", kanji: "write", grammar: "study"}[sub])}<h1>${VT.find(t => t[0] === sub)[1]}</h1>${extra || ""}</header>
    <div class="tabs" role="tablist">${VT.map(([k, l]) => `<a role="tab" href="#vocab${k ? "/" + k : ""}" aria-selected="${k === sub}">${l}</a>`).join("")}</div>`;
  const n5Lessons = () => C.lessonOrder.map(id => C.lessons[id]).filter(L => L && L.stage === "s2");
  JP.views.vocab = (root, sub) => {
    if (sub === "kanji") return kanjiPage(root);
    if (sub === "grammar") return grammarPage(root);
    JP.timer.set("learn");
    const F = [["all", "Tất cả"], ["n5", "Giáo trình N5"], ["learned", "Đã học"], ["fav", "Yêu thích"], ["weak", "Hay sai"], ["hira", "Hiragana"], ["kata", "Katakana"], ["kanji", "Có Kanji"]];
    const inN5 = new Set(n5Lessons().flatMap(C.lessonWords));
    root.innerHTML = `${vocabHead("", `<span class="muted small">${C.vocabList.length} từ</span>`)}
      <p class="muted small">Gồm từ ví dụ của giai đoạn bảng chữ và từ vựng giáo trình N5. Cấp độ JLPT chỉ mang tính tham khảo, vì JLPT không công bố danh sách từ chính thức.</p>
      <div class="search"><input id="vq" type="search" placeholder="Tìm theo chữ Nhật, romaji hoặc nghĩa" value="${u.esc(vs.q)}" aria-label="Tìm từ vựng"></div>
      <div class="row wrap chips">${F.map(([k, l]) => `<button class="chip" data-f="${k}" aria-pressed="${vs.f === k}">${l}</button>`).join("")}</div>
      <div class="row wrap"><button class="btn small" id="vFlash">Flashcard các từ đang lọc</button><button class="btn small" id="vQuiz">Kiểm tra nhanh các từ đang lọc</button></div>
      <div class="legend"><span class="lv-none">Chưa học</span><span class="lv-learning">Đang học</span><span class="lv-known">Đã nhớ</span><span class="lv-master">Thành thạo</span><span>★ Yêu thích</span></div>
      <div id="vList" class="vlist"></div><div id="vRun"></div>`;
    const list = () => {
      const weak = new Set(JP.srs.weak(200)); const q = vs.q.trim().toLowerCase();
      return C.vocabList.filter(w => {
        if (vs.f === "learned" && !JP.srs.card(w.id)) return false;
        if (vs.f === "fav" && !S.isFav(w.id)) return false;
        if (vs.f === "weak" && !weak.has(w.id)) return false;
        if ((vs.f === "hira" || vs.f === "kata" || vs.f === "kanji") && w.script !== vs.f) return false;
        if (vs.f === "n5" && !inN5.has(w.id)) return false;
        if (!q) return true;
        return [w.jp, w.reading, u.toHira(w.reading), w.ro, w.vi.toLowerCase()].some(s => s.toLowerCase().includes(q)) || u.toHira(q) && u.toHira(w.reading).includes(u.toHira(q));
      });
    };
    const draw = () => {
      const l = list();
      u.$("#vList", root).innerHTML = l.length ? l.map(w => `<button class="vrow" data-word="${w.id}"><span class="lvdot lv-${JP.srs.level(w.id)}" aria-hidden="true"></span><span class="jp vjp" lang="ja">${u.esc(w.jp)}</span><span class="vvi">${u.esc(w.vi)}${JP.srs.card(w.id) && JP.srs.card(w.id).due <= Date.now() ? ' <span class="badge due">Cần ôn</span>' : ""}</span><span class="badge">${w.level === "Khác" ? "Bổ trợ" : w.level}${w.verify ? "?" : ""}</span>${S.isFav(w.id) ? '<span class="star" aria-label="Yêu thích">★</span>' : ""}</button>`).join("")
        : `<div class="empty">${vs.f === "fav" ? "Chưa có từ yêu thích. Mở chi tiết một từ và bấm ★ để thêm." : vs.f === "weak" ? "Chưa có từ hay sai. Tốt lắm!" : vs.f === "learned" ? "Chưa học từ nào. Từ sẽ được thêm khi bạn học bài." : "Không tìm thấy từ phù hợp."}</div>`; /* đầu trang đã có heo */
    };
    draw();
    u.$("#vq", root).oninput = e => { vs.q = e.target.value; draw(); };
    u.$$("[data-f]", root).forEach(b => b.onclick = () => { vs.f = b.dataset.f; JP.views.vocab(root); });
    u.$("#vFlash", root).onclick = () => { const ids = list().map(w => w.id); if (!ids.length) return u.toast("Không có từ nào trong danh sách."); JP.views.review(root, u.shuffle(ids).slice(0, 30), "Flashcard từ vựng"); }; /* thẻ chỉ được tạo khi bạn tự đánh giá */
    u.$("#vQuiz", root).onclick = () => {
      const ws = list(); if (ws.length < 1) return u.toast("Không có từ nào trong danh sách.");
      const g = JP.gen; const qs = u.sample(ws, 10).map((w, i) => [g.wordMeaning, g.wordRead, g.wordFromVi, g.fillBlank, g.sentenceOrder][i % 5](w));
      u.$("#vList", root).innerHTML = "";
      JP.quiz.run(u.$("#vRun", root), {questions: qs, title: "Kiểm tra từ vựng", timeKind: "practice", src: "vocab", again: () => JP.views.vocab(root), back: () => JP.views.vocab(root), backLabel: "Về danh sách"});
    };
  };

  /* ----- Kanji ----- */
  let kq = "";
  function kanjiPage(root) {
    JP.timer.set("learn");
    root.innerHTML = `${vocabHead("kanji", `<span class="muted small">${C.kanjiList.length} chữ</span>`)}
      <p class="muted small">Kanji N5 theo bài học. Chạm vào chữ để xem nghĩa Hán Việt, âm On, âm Kun, từ ví dụ, thứ tự nét và luyện viết. Chữ có dấu * xuất hiện ở một số danh sách N5 tham khảo nhưng chưa thống nhất.</p>
      <div class="search"><input id="kq" type="search" placeholder="Tìm theo chữ, âm Hán Việt hoặc nghĩa" value="${u.esc(kq)}" aria-label="Tìm Kanji"></div>
      <div class="legend"><span class="lv-none">Chưa học</span><span class="lv-learning">Đang học</span><span class="lv-known">Đã nhớ</span><span class="lv-master">Thành thạo</span></div>
      <div id="kList"></div>
      <div class="row wrap"><a class="btn" href="#practice/kanji">Luyện Kanji</a><a class="btn" href="#practice/kanjiwrite">Luyện viết Kanji</a></div>`;
    const draw = () => {
      const q = kq.trim().toLowerCase();
      const match = k => !q || k.ch === q || k.hv.toLowerCase().includes(q) || k.vi.toLowerCase().includes(q) || k.on.concat(k.kun).some(r => u.toHira(r).includes(u.toHira(q)));
      /* Khi chưa có bài học N5, chia chữ thành các nhóm theo thứ tự bài dự kiến */
      const Ls = n5Lessons().length ? n5Lessons() : u.uniq(C.kanjiList.map(k => k.lesson)).map((id, i) => ({id, title: "Nhóm " + (i + 1)}));
      const groups = Ls.map(L => [L, C.lessonKanji(L).filter(match)]).filter(([, ks]) => ks.length);
      u.$("#kList", root).innerHTML = groups.length ? groups.map(([L, ks]) => `<h2 class="sub-h">${u.esc(L.title)}</h2><div class="kanji-grid">${ks.map(k => ui.kanjiCell(k).replace("</small>", k.verify ? "*</small>" : "</small>")).join("")}</div>`).join("")
        : `<div class="empty">Không tìm thấy chữ phù hợp.</div>`;
    };
    draw();
    u.$("#kq", root).oninput = e => { kq = e.target.value; draw(); };
  }
  /* ----- Ngữ pháp ----- */
  function grammarPage(root) {
    JP.timer.set("learn");
    root.innerHTML = `${vocabHead("grammar", `<span class="muted small">${C.grammarList.length} mẫu</span>`)}
      <p class="muted small">Các mẫu ngữ pháp N5 theo thứ tự bài học. Chạm vào từng mẫu để xem cách dùng và ví dụ.</p>
      ${n5Lessons().map(L => [L, C.lessonGrammar(L)]).filter(([, gs]) => gs.length).map(([L, gs]) => `<h2 class="sub-h"><a href="#lesson/${L.id}">${u.esc(L.title)}</a></h2><div class="grammar-list">${gs.map(g => ui.grammarCard(g, false)).join("")}</div>`).join("") || `<div class="empty">Chưa có nội dung ngữ pháp.</div>`}
      <div class="row wrap"><a class="btn" href="#practice/grammar">Luyện ngữ pháp</a></div>`;
  }

  /* ================= LUYỆN TẬP ================= */
  const P = [
    ["recog", "Nhận diện chữ", "Nhìn chữ chọn cách đọc, nhìn cách đọc chọn chữ.", ""],
    ["confuse", "Chữ dễ nhầm", "さ/ち, シ/ツ, ソ/ン… kèm mẹo phân biệt.", ""],
    ["type", "Gõ romaji", "Nhìn chữ, tự gõ cách đọc.", ""],
    ["listen", "Luyện nghe", "Nghe chọn chữ, nghe rồi ghép lại từ.", "voice"],
    ["words", "Từ vựng", "Nghĩa, cách đọc, điền từ vào câu.", ""],
    ["build", "Ghép chữ thành từ", "Chọn từng chữ để tạo thành từ đúng.", ""],
    ["sentence", "Câu: sắp xếp và điền từ", "Sắp xếp cụm từ thành câu, chọn từ điền chỗ trống.", ""],
    ["write", "Luyện viết", "Viết theo thứ tự nét trên khung tập viết.", ""],
    ["speak", "Luyện nói", "Nghe mẫu, đọc to rồi tự đánh giá. Khi có Internet, máy kiểm tra thêm có nghe ra đúng từ.", "voice-net"],
    ["n5words", "Từ vựng N5", "Nghĩa, cách đọc Kanji, cách viết, điền từ, sắp xếp câu.", "", "N5"],
    ["kanji", "Kanji N5", "Nghĩa của chữ, cách đọc trong từ, chọn chữ đúng.", "", "N5"],
    ["kanjiwrite", "Viết Kanji", "Viết theo thứ tự nét trên khung tập viết.", "", "N5"],
    ["grammar", "Ngữ pháp N5", "Trợ từ, chia động từ, mẫu câu của các bài đã học.", "", "N5"],
    ["weak", "Ôn mục hay sai", "Chỉ hỏi những chữ, từ, mẫu câu bạn sai nhiều.", ""],
    ["quick", "Kiểm tra nhanh 10 câu", "Tổng hợp, ghi vào kết quả kiểm tra.", ""],
    ["placement", "Kiểm tra đầu vào", "20 câu, gợi ý nên bắt đầu từ đâu.", ""]
  ];
  const GLYPH = {recog: "あ", confuse: "シ", type: "打", listen: "耳", words: "語", build: "組", sentence: "文", write: "筆", speak: "話", n5words: "言", kanji: "字", kanjiwrite: "書", grammar: "法", weak: "再", quick: "試", placement: "始"};
  /* Chỉ hiện mục luyện N5 khi đã có dữ liệu tương ứng */
  const hasN5 = k => k === "grammar" ? C.grammarList.length > 0 : k === "n5words" ? n5Lessons().some(L => C.lessonWords(L).length) : C.kanjiList.length > 0;
  let scope = "all";
  JP.views.practice = (root, sub) => {
    if (sub) return runPractice(root, sub);
    JP.timer.set(null);
    const voice = JP.speech.status(), rec = JP.speech.recStatus();
    root.innerHTML = `<header class="page-head">${JP.mascot.side("cheer")}<h1>Luyện tập</h1>
      <div class="seg" role="group" aria-label="Phạm vi"><button data-sc="hira" aria-pressed="${scope === "hira"}">Hiragana</button><button data-sc="kata" aria-pressed="${scope === "kata"}">Katakana</button><button data-sc="all" aria-pressed="${scope === "all"}">Cả hai</button></div></header>
      <p class="muted">Bài tập ưu tiên nội dung bạn đã học. Nếu chưa học đủ, app dùng toàn bộ nội dung có sẵn.</p>
      <div class="game-list"><a class="card game-card" href="#games"><span class="sc-g jp" aria-hidden="true">遊</span><span><b>Trò chơi</b><span class="muted small">Mưa chữ, Nghe nhanh, Điền từ, Thử thách Kanji, hội thoại và nhiều trò khác. Có trang thống kê.</span></span></a></div>
      ${[["Bảng chữ và từ cơ bản (theo phạm vi chọn ở trên)", P.filter(p => !p[4] && !["weak", "quick", "placement"].includes(p[0]))], ["JLPT N5", P.filter(p => p[4] === "N5" && hasN5(p[0]))], ["Tổng hợp", P.filter(p => ["weak", "quick", "placement"].includes(p[0]))]].map(([h, list], i) => `<h2 class="sub-h">${JP.mascot.emblem([1, 4, 3][i])}${h}</h2>
      <div class="practice-grid">${list.map(([k, t, d, need]) => {
        const off = need === "voice" && !voice.ok ? voice.reason : "";
        const tag = need === "voice-net" ? `<span class="badge">Nghe mẫu cần giọng đọc</span> <span class="badge net">Nhận diện cần Internet</span>` : need === "voice" ? `<span class="badge">Cần giọng đọc</span>` : `<span class="badge off-ok">Dùng offline</span>`;
        const warn = need === "voice-net" ? [voice.ok ? "" : voice.reason + " Không nghe được mẫu.", rec.ok ? "" : rec.reason].filter(Boolean).join(" ") : "";
        const note = warn ? `<span class="small muted">${u.esc(warn)} Bạn vẫn luyện được: đọc to chữ trên màn hình rồi tự đánh giá.</span>` : "";
        return `<a class="pcard ${off ? "disabled" : ""}" ${off ? `aria-disabled="true"` : `href="#practice/${k}"`}><span class="pc-g jp" aria-hidden="true">${GLYPH[k]}</span><b>${t}</b><span class="small muted">${d}</span><span>${tag}</span>${note}${off ? `<span class="small bad-text">${u.esc(off)}</span>` : ""}</a>`;
      }).join("")}</div>`).join("")}`;
    u.$$("[data-sc]", root).forEach(b => b.onclick = () => { scope = b.dataset.sc; JP.views.practice(root); });
  };
  function runPractice(root, k) {
    const meta = P.find(p => p[0] === k);
    if (!meta) { location.hash = "#practice"; return; }
    let qs, opts = {title: meta[1], timeKind: "practice", src: "practice:" + k, again: () => runPractice(root, k), back: () => { location.hash = "#practice"; }, backLabel: "Về Luyện tập"};
    if (k === "quick") { qs = JP.gen.scopeTest(scope, 10); opts.timeKind = "test"; opts.onDone = (res, el) => { if (!res.stopped) S.addTest({id: "quick", name: "Kiểm tra nhanh", score: res.score, total: res.total, pass: res.total ? res.score / res.total >= 0.8 : false, skills: res.skills}); JP.quiz.summary(el, res, opts); }; }
    else if (k === "placement") {
      qs = JP.gen.scopeTest("all", JP.data.placement.count); opts.timeKind = "test";
      opts.onDone = (res, el) => {
        if (!res.stopped) S.placement = {score: res.score, total: res.total, t: Date.now()}, S.save("placement");
        const r = res.total ? res.score / res.total : 0;
        const rec = r >= 0.9 ? ["L1-15", "Bạn đã nắm khá chắc bảng chữ. Gợi ý: làm thẳng bài Kiểm tra tổng hợp Hiragana, rồi Katakana. Ở chế độ Theo lộ trình, hãy chuyển sang Học tự do để mở các bài này."] :
          r >= 0.5 ? ["L1-09", "Bạn đã biết một phần. Gợi ý: xem lại bài Ôn tập Hiragana cơ bản và các chữ dễ nhầm."] : ["L0-01", "Gợi ý: bắt đầu từ bài nhập môn để có nền tảng vững."];
        JP.quiz.summary(el, res, Object.assign({}, opts, {back: () => { location.hash = "#lesson/" + rec[0]; }, backLabel: "Đến bài gợi ý"}));
        el.insertAdjacentHTML("afterbegin", `<div class="callout tip"><b>Gợi ý điểm bắt đầu</b><p>${u.esc(rec[1])}</p><p class="small muted">${u.esc(JP.data.placement.note)}</p></div>`);
      };
    }
    else qs = JP.gen.practice(k, scope, 10);
    root.innerHTML = `<nav class="crumb"><a href="#practice">Luyện tập</a> › ${u.esc(meta[1])}</nav><div id="qz"></div>`;
    if (!qs.length) { u.$("#qz", root).innerHTML = JP.mascot.empty(k === "weak" ? "cheer" : "think", k === "weak" ? "Chưa có mục hay sai. Hãy làm thêm bài tập, app sẽ tự ghi nhận." : "Chưa có câu hỏi phù hợp."); return; }
    JP.quiz.run(u.$("#qz", root), Object.assign({questions: qs}, opts));
  }

  /* ================= GIA SƯ AI ================= */
  let tutorSel = "grammar";
  JP.views.tutor = root => {
    JP.timer.set(null);
    const T = C.tutor; const p = T.prompts.find(x => x.id === tutorSel) || T.prompts[0];
    const next = ui.nextLesson();
    const auto = {trinh_do: ui.levelLabel() + " (người Việt, học từ con số 0)", bai_hoc: next ? next.title : "đã học xong các bài hiện có",
      hay_sai: JP.srs.weak(15).map(id => C.label(C.item(id))).join(", ") || "(chưa có dữ liệu – hãy làm bài tập trước)"};
    const online = JP.net.online;
    root.innerHTML = `<header class="page-head">${JP.mascot.side("think")}<h1>Gia sư AI</h1></header>
      <div class="callout warn"><b>App không có AI tích hợp</b><p>App chuẩn bị sẵn câu lệnh (prompt) để bạn dùng với chatbot AI miễn phí bên ngoài như ChatGPT. Phần sao chép và lưu câu trả lời dùng được offline; trò chuyện với chatbot <b>cần Internet</b> và tài khoản của dịch vụ đó.</p></div>
      <details class="card"><summary><b>Cách dùng</b></summary><ol class="steps">${T.guide.map(g => `<li>${u.esc(g)}</li>`).join("")}</ol></details>
      <div class="prompt-picker">${T.prompts.map(x => `<button class="pchip" data-p="${x.id}" aria-pressed="${x.id === p.id}"><b>${u.esc(x.title)}</b><small>${u.esc(x.desc)}</small></button>`).join("")}</div>
      <section class="card">
        <h2>${u.esc(p.title)}</h2>
        <form id="pForm" class="form">${p.fields.map(f => `<label for="f_${f.key}">${u.esc(f.label)}</label>${f.long ? `<textarea id="f_${f.key}" rows="3" placeholder="${u.esc(f.ph)}">${f.auto ? u.esc(auto[f.key]) : ""}</textarea>` : `<input id="f_${f.key}" placeholder="${u.esc(f.ph)}" value="${f.auto === "weak" ? u.esc(auto.hay_sai) : ""}">`}`).join("")}
          <label for="f_lv">Trình độ (tự điền)</label><input id="f_lv" value="${u.esc(auto.trinh_do)}">
          <label for="f_bh">Bài đang học (tự điền)</label><input id="f_bh" value="${u.esc(auto.bai_hoc)}"></form>
        <p class="eyebrow">Prompt hoàn chỉnh</p><pre id="pOut" class="prompt-out" tabindex="0"></pre>
        <div class="row wrap"><button class="btn primary" id="pCopy">Sao chép prompt</button><button class="btn" id="lCopy">Sao chép nội dung bài đang học</button>
          ${T.links.map(l => online ? `<a class="btn ghost" href="${l.url}" target="_blank" rel="noopener">Mở ${u.esc(l.name)} ↗</a>` : `<span class="btn ghost disabled" aria-disabled="true">${u.esc(l.name)} (cần Internet)</span>`).join("")}</div>
      </section>
      <section class="card"><h2>Lưu câu trả lời</h2><p class="muted small">Dán phần trả lời hữu ích từ chatbot để xem lại sau, kể cả khi offline.</p>
        <form id="nForm" class="form"><label for="nTitle">Tiêu đề</label><input id="nTitle" placeholder="Ví dụ: Giải thích trợ từ は và が">
          <label for="nBody">Nội dung</label><textarea id="nBody" rows="5" placeholder="Dán câu trả lời ở đây"></textarea>
          <div class="row"><button class="btn primary">Lưu</button></div></form>
        <div id="notes"></div></section>
      <details class="card"><summary><b>Về mô hình AI chạy trên máy (tính năng mở rộng)</b></summary>
        <p class="small">Có thể chạy mô hình AI mã nguồn mở ngay trong trình duyệt (ví dụ qua WebGPU), không tốn phí. Tuy nhiên cần tải mô hình 1–4 GB, máy cần GPU tương đối mạnh, và chất lượng tiếng Việt, tiếng Nhật của mô hình nhỏ còn hạn chế, dễ giải thích sai. Vì yêu cầu kiến thức chính xác, phiên bản này chưa tích hợp. Có thể đánh giá lại khi có mô hình nhỏ đủ tốt.</p></details>`;
    const fill = () => {
      const val = k => { const el = u.$("#f_" + k, root); return el ? el.value.trim() : ""; };
      const vals = Object.assign({}, auto, {trinh_do: u.$("#f_lv", root).value, bai_hoc: u.$("#f_bh", root).value});
      p.fields.forEach(f => { vals[f.key] = val(f.key) || "[" + f.label.toLowerCase() + "]"; });
      const rep = s => s.replace(/{{(\w+)}}/g, (m, k) => vals[k] || m);
      return rep(T.role) + "\n\n" + rep(p.body);
    };
    const out = u.$("#pOut", root); const upd = () => { out.textContent = fill(); }; upd();
    u.$("#pForm", root).oninput = upd;
    u.$$("[data-p]", root).forEach(b => b.onclick = () => { tutorSel = b.dataset.p; JP.views.tutor(root); });
    u.$("#pCopy", root).onclick = () => u.copy(fill());
    u.$("#lCopy", root).onclick = () => next ? u.copy(JP.views.lessonText(next)) : u.toast("Không còn bài đang học. Bạn đã hoàn thành các bài hiện có.");
    u.$("#nForm", root).onsubmit = async e => {
      e.preventDefault(); const t = u.$("#nTitle", root).value.trim(), b = u.$("#nBody", root).value.trim();
      if (!b) return u.toast("Hãy dán nội dung trước khi lưu.");
      await S.addNote({title: t || "Câu trả lời " + new Date().toLocaleDateString("vi-VN"), body: b, prompt: p.id});
      u.toast("Đã lưu."); drawNotes();
      u.$("#nTitle", root).value = ""; u.$("#nBody", root).value = "";
    };
    function drawNotes() {
      const el = u.$("#notes", root);
      const ns = S.notes.slice().sort((a, b) => b.t - a.t);
      el.innerHTML = ns.length ? ns.map(n => `<details class="note"><summary>${u.esc(n.title)} <span class="muted small">${new Date(n.t).toLocaleDateString("vi-VN")}</span></summary><pre class="note-body">${u.esc(n.body)}</pre>
        <div class="row"><button class="btn small" data-copy="${n.id}">Sao chép</button><button class="btn small ghost" data-del="${n.id}">Xóa</button></div></details>`).join("") : `<p class="muted small">Chưa lưu câu trả lời nào.</p>`;
      u.$$("[data-copy]", el).forEach(b => b.onclick = () => { const n = S.notes.find(x => x.id === +b.dataset.copy); n && u.copy(n.body); });
      u.$$("[data-del]", el).forEach(b => b.onclick = async () => {
        if (b.dataset.confirm !== "1") { b.dataset.confirm = "1"; b.textContent = "Bấm lần nữa để xóa hẳn"; b.classList.add("danger"); return; }
        await S.delNote(+b.dataset.del); u.toast("Đã xóa ghi chú."); drawNotes();
      });
    }
    drawNotes();
  };
})();
