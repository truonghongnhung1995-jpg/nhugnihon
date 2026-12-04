/* Sổ tay lỗi sai. Không có kho riêng: mọi lỗi được tính ra từ lịch sử trả lời, nên không thể lệch với dữ liệu gốc.
   Chỉ lựa chọn "ẩn / hiện lại" của người học được lưu (S.mistakeLog, đồng bộ theo thời điểm mới nhất từng mục).
   Trạng thái: cần sửa (lần gần nhất sai) → đang sửa (đã đúng ở 1 ngày) → đã khắc phục (đúng ở 2 ngày khác nhau, không gợi ý,
   không phải chỉ chọn trong trò chơi). Sai lại thì quay về cần sửa. Xem lời giải không đổi trạng thái. */
JP.mistakes = (() => {
  const u = JP.u, C = JP.C, S = JP.S;
  const keyOf = e => e.item || (e.src && /#\d+$/.test(e.src) ? e.src : (e.src || "") + "|" + ((e.m && (e.m.show || e.m.ask)) || ""));
  /* Câu trả lời đúng có đủ để coi là tự làm được không */
  const proves = e => !e.hint && e.mode !== "recog" && !(e.q !== undefined && e.q < 2);

  function list() {
    const map = new Map();
    S.events.filter(e => e.act === "answer").sort((a, b) => a.t - b.t).forEach(e => {
      const k = keyOf(e); let x = map.get(k);
      if (!e.ok) {
        if (!x) map.set(k, x = {key: k, item: e.item || "", count: 0, tries: []});
        x.count++; x.last = e; x.src = e.src || ""; x.skill = e.skill || ""; x.t = e.t; x.days = new Set();
        if (e.m) x.m = e.m;
        x.tries.push(e);
      } else if (x) { if (proves(e)) x.days.add(e.day); x.tries.push(e); }
    });
    return [...map.values()].map(x => {
      const log = S.mistakeLog[x.key];
      x.status = log && log.hide && log.t >= x.t ? "hidden" : x.days.size >= 2 ? "fixed" : x.days.size === 1 ? "fixing" : "open";
      const it = x.item && C.item(x.item);
      x.type = it ? it.type : "other";
      return x;
    }).sort((a, b) => b.t - a.t);
  }
  const count = status => list().filter(x => x.status === status).length;
  function setHidden(key, hide) { S.mistakeLog[key] = {hide, t: Date.now()}; S.save("mistakeLog"); }
  function questions(n = 10, from) {
    const pool = (from || list().filter(x => x.status === "open" || x.status === "fixing"));
    return pool.map(x => JP.gen.forMistake(x)).filter(Boolean).slice(0, n);
  }

  const STATUS = [["open", "Cần sửa"], ["fixing", "Đang sửa"], ["fixed", "Đã khắc phục"], ["hidden", "Đã ẩn"]];
  const TYPES = [["", "Tất cả loại"], ["kana", "Kana"], ["word", "Từ vựng"], ["kanji", "Kanji"], ["grammar", "Ngữ pháp"], ["other", "Bài học, hội thoại"]];
  const SOURCES = [["", "Mọi nguồn"], ["lesson", "Bài học"], ["practice", "Luyện tập"], ["game", "Trò chơi"], ["review", "Ôn tập"], ["skill", "Kỹ năng, thi thử"]];
  const sourceOf = s => /^(read|listen|drill|translate|gram|exam|cloze):/.test(s) ? "skill" : s.startsWith("game:") ? "game" : s.startsWith("practice:") ? "practice" : s === "srs" || s === "review" ? "review" : "lesson";
  function sourceName(s) {
    if (s.startsWith("read:")) return "Bài đọc";
    if (s.startsWith("drill:")) return "Chia từ";
    if (s.startsWith("translate:")) return "Dịch";
    if (s.startsWith("gram:")) return "Ngữ pháp";
    if (s.startsWith("exam:") || s.startsWith("cloze:")) return "Thi thử";
    if (s.startsWith("listen:")) return "Bài nghe";
    if (s.startsWith("game:")) return "Trò chơi";
    if (s.startsWith("practice:")) return "Luyện tập";
    if (s === "srs" || s === "review") return "Ôn tập";
    if (s === "vocab:learn") return "Học từ mới";
    if (s === "self") return "Tự viết";
    const L = C.lessons[s.split("#")[0]];
    return L ? L.title : "Bài học";
  }
  const filter = {status: "open", type: "", source: ""};
  const label = x => { const it = x.item && C.item(x.item); return it ? C.label(it) : (x.m && (x.m.show || x.m.ask)) || "Câu hỏi trong bài"; };

  function card(x) {
    const m = x.m, skill = JP.SKILL[x.skill] || "";
    const line = m && (m.picked || m.correct) ? `${m.picked ? `Bạn trả lời: <b>${u.esc(m.picked)}</b>` : "Bạn chưa trả lời"}${m.correct ? ` · Đáp án: <b>${u.esc(m.correct)}</b>` : ""}` : "Lỗi cũ hoặc tự viết: không có đáp án đã chọn.";
    return `<article class="card mk" data-key="${u.esc(x.key)}">
      <div class="mk-top"><b class="mk-name jp" lang="ja">${u.esc(label(x))}</b><span class="badge${x.status === "fixed" ? " ok" : x.status === "open" ? " verify" : ""}">${STATUS.find(s => s[0] === x.status)[1]}</span></div>
      <p class="small">${line}</p>
      <p class="muted small">${u.esc([skill, sourceName(x.src), "sai " + x.count + " lần", new Date(x.t).toLocaleDateString("vi-VN")].filter(Boolean).join(" · "))}</p>
      ${m && (m.ask || m.why) ? `<details><summary class="small">Câu hỏi và giải thích</summary><p class="small">${u.esc(m.ask)}</p>${m.why ? `<p class="small">${u.esc(m.why)}</p>` : ""}</details>` : ""}
      <div class="row wrap">${JP.gen.forMistake(x) ? `<button class="btn small" data-do="one">Luyện lại</button>` : `<span class="muted small">Luyện lại trong ${x.src.startsWith("game:") ? "trò chơi" : "bài học"} đã sai.</span>`}
      <button class="btn small ghost" data-do="${x.status === "hidden" ? "show" : "hide"}">${x.status === "hidden" ? "Hiện lại" : "Ẩn"}</button></div></article>`;
  }

  JP.views.mistakes = root => {
    JP.timer.set(null);
    const all = list();
    const match = x => x.status === filter.status && (!filter.type || x.type === filter.type) && (!filter.source || sourceOf(x.src) === filter.source);
    const shown = all.filter(match), can = questions(10, shown.filter(x => x.status !== "hidden"));
    const sel = (id, opts, val, name) => `<select id="${id}" aria-label="${name}">${opts.map(([v, l]) => `<option value="${v}" ${v === val ? "selected" : ""}>${l}</option>`).join("")}</select>`;
    root.innerHTML = `<header class="page-head">${JP.mascot.side("retry")}<h1>Sổ tay lỗi sai</h1></header>
      <p class="muted small">Một lỗi được tính là đã khắc phục khi bạn tự trả lời đúng ở 2 ngày khác nhau (không dùng gợi ý). Chỉ xem lời giải thì chưa tính.</p>
      <div class="row wrap mk-status" role="group" aria-label="Trạng thái">${STATUS.map(([k, l]) => `<button class="chip" data-st="${k}" aria-pressed="${filter.status === k}">${l} ${all.filter(x => x.status === k).length}</button>`).join("")}</div>
      <div class="mk-filters">${sel("mkType", TYPES, filter.type, "Loại kiến thức")}${sel("mkSrc", SOURCES, filter.source, "Nguồn")}</div>
      ${can.length ? `<button class="btn primary mk-go" id="mkGo">Luyện lại ${can.length} câu</button>` : ""}
      <div id="mkList">${shown.length ? shown.slice(0, 100).map(card).join("") + (shown.length > 100 ? `<p class="muted small">Đang hiện 100 mục mới nhất trên tổng ${shown.length}.</p>` : "")
        : JP.mascot.empty("cheer", all.length ? "Không có mục nào khớp bộ lọc." : "Chưa ghi nhận lỗi nào. Hãy làm bài tập, app sẽ tự lưu những câu sai.")}</div><div id="mkQuiz"></div>`;
    u.$$("[data-st]", root).forEach(b => b.onclick = () => { filter.status = b.dataset.st; JP.views.mistakes(root); });
    u.$("#mkType", root).onchange = e => { filter.type = e.target.value; JP.views.mistakes(root); };
    u.$("#mkSrc", root).onchange = e => { filter.source = e.target.value; JP.views.mistakes(root); };
    const run = qs => {
      root.innerHTML = `<nav class="crumb"><a href="#mistakes" id="mkBack">Sổ tay lỗi sai</a> › Luyện lại</nav><div id="qz"></div>`;
      const back = () => JP.views.mistakes(root);
      u.$("#mkBack", root).onclick = e => { e.preventDefault(); back(); };
      JP.quiz.run(u.$("#qz", root), {questions: qs, title: "Luyện lại lỗi sai", timeKind: "practice", src: "practice:mistakes", back, backLabel: "Về sổ tay"});
    };
    const go = u.$("#mkGo", root); if (go) go.onclick = () => run(can);
    u.$$(".mk [data-do]", root).forEach(b => b.onclick = () => {
      const key = b.closest(".mk").dataset.key;
      if (b.dataset.do === "one") return run(questions(1, all.filter(x => x.key === key)));
      setHidden(key, b.dataset.do === "hide"); JP.views.mistakes(root);
    });
  };
  return {list, count, questions, setHidden};
})();
