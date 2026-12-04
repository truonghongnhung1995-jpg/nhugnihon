/* Thi thử N5: 5 bộ đề rút gọn, mỗi bộ 3 phần có tính giờ, không gợi ý, không hiện đáp án khi đang làm.
   Các bộ lấy phần nội dung không trùng nhau. Bài dở được lưu trên máy để tải lại trang vẫn làm tiếp.
   Điểm là điểm luyện tập, không phải điểm JLPT. */
JP.exam = (() => {
  const u = JP.u, C = JP.C, S = JP.S;
  const SETS = 5, KEY = "jp-exam";
  const PARTS = [["Phần 1 · Chữ và từ vựng", 20], ["Phần 2 · Ngữ pháp và đọc hiểu", 40], ["Phần 3 · Nghe hiểu", 30]];
  const share = (list, set) => list.filter((x, i) => i % SETS === set - 1);
  const flat = q => q && {skill: q.skill, itemId: q.itemId, src: q.src || "", ask: q.ask, big: q.big || "", sentence: q.sentence || "", bigVi: q.bigVi || "",
    opts: q.opts, answer: q.answer, why: u.plain(q.explain ? q.explain(q.answer) : "")};

  /* Câu điền từ: đáp án nhiễu soạn sẵn, không kèm bản dịch */
  function clozeQ(i) {
    const x = JP.data.cloze[i]; if (!x) return null;
    return {kind: "mc", skill: "vocab", itemId: null, src: "cloze:" + i + "#0", ask: "Chọn từ điền vào chỗ trống", sentence: x[0],
      opts: u.shuffle(x.slice(1).map((o, j) => ({val: String(j), label: o, jp: true}))), answer: "0", explain: () => x[0].replace("＿", x[1])};
  }

  /* Chia nội dung theo bộ: cùng một số bộ luôn cho cùng tập câu hỏi (thứ tự lựa chọn có thể đổi) */
  function build(set) {
    const G = JP.gen;
    const byId = (a, b) => a.id < b.id ? -1 : 1;
    const kanjiW = share(C.vocabList.filter(w => w.script === "kanji").slice().sort(byId), set);
    const read = kanjiW.slice(0, 12), write = kanjiW.slice(12, 20);
    const cloze = share(JP.data.cloze.map((x, i) => i), set).map(clozeQ);
    const p1 = read.map(G.wordKanjiRead).concat(write.map(G.wordKanjiWrite), cloze).map(flat);
    const grams = share(C.grammarList.flatMap(G.grammarQs), set).slice(0, 18).map(flat);
    const passages = share(JP.skills.readings(), set);
    const reading = passages.flatMap(r => r.qs.map((q, i) => Object.assign(flat(JP.skills.question("read:" + r.id + "#" + i)), {sentence: "", passage: r.text, big: ""})));
    const heard = share(JP.skills.listenings().filter(x => x.qs.length), set).slice(0, 22)
      .map(x => { const q = JP.skills.question("listen:" + x.id + "#0"); return Object.assign(flat(q), {say: q.say}); });
    return [p1, grams.concat(reading), heard];
  }

  const load = () => { try { const o = JSON.parse(localStorage.getItem(KEY)); return o && Array.isArray(o.parts) && o.parts.length === 3 ? o : null; } catch (e) { return null; } };
  const save = o => { try { if (o) localStorage.setItem(KEY, JSON.stringify(o)); else localStorage.removeItem(KEY); } catch (e) {} };
  let tick = null;
  const stop = () => { clearInterval(tick); tick = null; };

  function start(set) {
    const o = {set, part: 0, endAt: Date.now() + PARTS[0][1] * 60000, parts: build(set), answers: [{}, {}, {}], played: {}, skipListen: false};
    save(o); return o;
  }
  function nextPart(o) {
    if (o.part >= 2) return finish(o);
    o.part++; o.endAt = Date.now() + PARTS[o.part][1] * 60000; save(o); return o;
  }
  function finish(o) {
    stop();
    const result = o.parts.map((qs, p) => {
      if (p === 2 && o.skipListen) return {good: 0, total: 0, skipped: true};
      let good = 0;
      qs.forEach((q, i) => {
        const v = o.answers[p][i], ok = v === q.answer; if (ok) good++;
        if (v === undefined) return;
        const pick = (q.opts.find(x => x.val === v) || {}).label, right = (q.opts.find(x => x.val === q.answer) || {}).label;
        /* Câu chọn đáp án: ghi là nhận diện, không giãn lịch ôn */
        S.answer(q.itemId, ok, q.skill, q.src || "exam:" + o.set, Object.assign({mode: "recog", exam: o.set}, ok ? null : {m: {ask: q.ask, show: u.plain(q.big || q.sentence || q.bigVi || "").slice(0, 200), picked: u.plain(pick || ""), correct: u.plain(right || ""), why: q.why.slice(0, 200), kind: "exam"}}));
      });
      return {good, total: qs.length};
    });
    const score = result.reduce((n, r) => n + r.good, 0), total = result.reduce((n, r) => n + r.total, 0);
    /* Thiếu phần nghe thì không kết luận đạt */
    S.addTest({id: "exam-" + o.set, name: "Thi thử N5 – bộ " + o.set + (o.skipListen ? " (không nghe)" : ""), score, total, pass: !o.skipListen && total > 0 && score / total >= 0.6, incomplete: !!o.skipListen});
    o.done = {result, score, total}; save(null); return o;
  }

  function drawResult(root, o) {
    JP.timer.set(null);
    const d = o.done;
    root.innerHTML = `<nav class="crumb"><a href="#exam">Thi thử</a> › Kết quả bộ ${o.set}</nav>
      <div class="quiz-result card"><div class="result-pig">${JP.mascot.svg(!d.result[2].skipped && d.total && d.score / d.total >= 0.6 ? "done" : "retry", {size: 130})}</div>
        <div class="score num">${d.score}/${d.total}<small>${u.pct(d.score, d.total)}%</small></div>
        ${d.result.map((r, p) => `<div class="lvl-row"><span>${PARTS[p][0]}</span><b class="num">${r.skipped ? "bỏ qua" : r.good + "/" + r.total}</b></div>`).join("")}
        ${d.result[2].skipped ? `<div class="callout warn"><p><b>Bài thi chưa đủ:</b> thiếu phần nghe nên không kết luận đạt.</p></div>` : ""}
        <p class="muted small">Điểm luyện tập trong app, không phải điểm thi JLPT và không dự đoán chắc chắn đỗ hay trượt. Câu sai đã vào <a href="#mistakes">Sổ tay lỗi sai</a>.</p></div>
      ${o.parts.map((qs, p) => d.result[p].skipped ? "" : `<h2 class="sub-h">${PARTS[p][0]}: xem lại</h2>${qs.map((q, i) => { const v = o.answers[p][i], ok = v === q.answer, label = x => u.ruby((q.opts.find(y => y.val === x) || {}).label || ""); return `<div class="card ex-rev"><p class="small"><b>${i + 1}. ${u.esc(q.ask)}</b> <span class="badge${ok ? " ok" : " verify"}">${ok ? "Đúng" : v === undefined ? "Bỏ trống" : "Sai"}</span></p>
        ${q.big || q.sentence || q.bigVi ? `<p class="jp">${u.ruby(q.big || q.sentence || q.bigVi)}</p>` : ""}${q.say ? `<p class="jp small">${u.esc(q.say)}</p>` : ""}${v !== undefined && !ok ? `<p class="small">Bạn chọn: ${label(v)}</p>` : ""}<p class="small">Đáp án: <b>${label(q.answer)}</b></p><p class="muted small">${u.esc(q.why)}</p></div>`; }).join("")}`).join("")}`;
    window.scrollTo(0, 0);
  }

  function drawPart(root, o) {
    JP.timer.set("test");
    const p = o.part, qs = o.parts[p], voice = JP.speech.status();
    let lastPassage = "";
    root.innerHTML = `<div class="ex-head"><b>${PARTS[p][0]}</b><span class="badge num" id="exTime" role="timer"></span></div>
      <p class="muted small">Bộ ${o.set} · ${qs.length} câu · ${PARTS[p][1]} phút. Hết giờ app tự nộp phần này.${p === 2 ? " Mỗi đoạn chỉ nghe được một lần." : ""}</p>
      ${p === 2 && !voice.ok ? `<div class="callout warn"><p>${u.esc(voice.reason)} Không thể thi phần nghe trên máy này.</p><button class="btn" id="exSkip">Bỏ qua phần nghe và xem kết quả</button></div>` : ""}
      ${qs.map((q, i) => { const head = q.passage && q.passage !== lastPassage ? `<section class="card"><p class="sk-text jp" lang="ja">${u.ruby(q.passage).replace(/\n/g, "<br>")}</p></section>` : ""; if (q.passage) lastPassage = q.passage;
        return `${head}<fieldset class="card ex-q" data-i="${i}"><legend class="sr-only">Câu ${i + 1}</legend><p><b>${i + 1}.</b> ${u.esc(q.ask)}</p>
          ${q.big ? `<p class="q-sentence jp" lang="ja">${u.ruby(q.big)}</p>` : ""}${q.sentence ? `<p class="q-sentence jp" lang="ja">${u.ruby(q.sentence)}</p>` : ""}${q.bigVi ? `<p class="q-vi">${u.esc(q.bigVi)}</p>` : ""}
          ${q.say ? `<button class="btn small" data-play="${i}" ${o.played[i] || !voice.ok ? "disabled" : ""}>${JP.ICON_SPK} ${o.played[i] ? "Đã nghe" : "Nghe (1 lần)"}</button>` : ""}
          <div class="opts">${q.opts.map(x => `<button class="opt jp" data-v="${u.esc(x.val)}" aria-pressed="${o.answers[p][i] === x.val}">${u.ruby(x.label)}</button>`).join("")}</div></fieldset>`; }).join("")}
      <div class="row center wrap"><button class="btn ghost" id="exQuit">Hủy bài thi</button><button class="btn primary" id="exNext">${p < 2 ? "Nộp phần này" : "Nộp bài"}</button></div>`;
    u.$$(".ex-q", root).forEach(f => u.$$(".opt", f).forEach(b => b.onclick = () => { o.answers[p][f.dataset.i] = b.dataset.v; u.$$(".opt", f).forEach(x => x.setAttribute("aria-pressed", x === b)); save(o); }));
    u.$$("[data-play]", root).forEach(b => b.onclick = () => { if (JP.speech.speak(qs[+b.dataset.play].say, 0.9)) { o.played[b.dataset.play] = true; b.disabled = true; b.textContent = "Đã nghe"; save(o); } });
    const go = () => { const n = nextPart(o); if (n.done) drawResult(root, n); else { drawPart(root, n); window.scrollTo(0, 0); } };
    const confirmBtn = (sel, ask, fn) => { const b = u.$(sel, root); if (b) b.onclick = () => { if (b.dataset.c !== "1") { b.dataset.c = "1"; b.textContent = ask; return; } fn(); }; };
    confirmBtn("#exNext", "Xác nhận nộp (không quay lại được)", go);
    confirmBtn("#exQuit", "Xác nhận hủy, không tính điểm", () => { stop(); save(null); JP.views.exam(root); });
    const skip = u.$("#exSkip", root); if (skip) skip.onclick = () => { o.skipListen = true; drawResult(root, finish(o)); };
    stop();
    const clock = () => {
      const el = u.$("#exTime", root); if (!el) return stop();
      const s = Math.max(0, Math.ceil((o.endAt - Date.now()) / 1000));
      el.textContent = Math.floor(s / 60) + ":" + u.pad(s % 60);
      if (!s) { u.toast("Hết giờ phần này."); go(); }
    };
    tick = setInterval(clock, 1000); clock();
  }

  JP.views.exam = (root, n) => {
    stop(); JP.timer.set(null);
    const cur = load();
    if (n === "run" && cur) return drawPart(root, cur);
    const set = +n;
    if (set >= 1 && set <= SETS) { const o = cur && cur.set === set ? cur : start(set); return drawPart(root, o); }
    root.innerHTML = `<header class="page-head">${JP.mascot.side("think")}<h1>Thi thử N5</h1></header>
      <div class="callout tip"><p>5 bộ đề đủ thời gian, mỗi bộ ba phần như đề N5 (chữ và từ vựng; ngữ pháp và đọc; nghe), thời gian ${PARTS.map(x => x[1]).join(" + ")} phút. Số câu ở mỗi phần được đặt gần với đề thật nhưng <b>chưa đối chiếu được số câu từng dạng</b> với trang chính thức jlpt.jp, và chưa có đủ mọi dạng câu. Câu hỏi soạn riêng cho app, chưa được người bản ngữ rà soát.</p></div>
      ${cur ? JP.tiles.next({label: "Đang làm dở", title: "Bộ " + cur.set + " · " + PARTS[cur.part][0], note: "Đồng hồ vẫn chạy khi bạn rời trang", href: "#exam/run", btn: "Làm tiếp"}) : ""}
      <div class="sk-list">${Array.from({length: SETS}, (_, i) => { const last = S.tests.filter(t => t.id === "exam-" + (i + 1)).slice(-1)[0]; return `<a class="card sk-row" href="#exam/${i + 1}"><span class="sk-g jp">${i + 1}</span><span class="sk-t"><b>Bộ đề ${i + 1}</b><small class="muted">${last ? "Lần gần nhất: " + last.score + "/" + last.total : "Chưa làm"}</small></span></a>`; }).join("")}</div>
      ${cur ? `<p class="muted small">Mở một bộ khác sẽ bỏ bài đang làm dở.</p>` : ""}`;
  };
  window.addEventListener("hashchange", stop);
  const question = src => { const m = /^cloze:(\d+)#0$/.exec(src); return m ? clozeQ(+m[1]) : null; };
  return {build, start, finish, nextPart, load, save, question, SETS};
})();
