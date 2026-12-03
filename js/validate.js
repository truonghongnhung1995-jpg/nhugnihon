/* Kiểm tra chất lượng dữ liệu: trùng mã, thiếu trường, liên kết sai, đáp án không hợp lệ.
   Chạy khi khởi động (ghi ra console) và trong Hồ sơ → Kiểm tra dữ liệu. */
JP.validate = function () {
  const C = JP.C, D = JP.data, E = [], W = [];
  const err = m => E.push(m), warn = m => W.push(m);

  /* Kana */
  const chars = C.kanaList.map(k => k.ch);
  const dupK = chars.filter((c, i) => chars.indexOf(c) !== i); if (dupK.length) err("Kana trùng: " + dupK.join(" "));
  C.kanaList.forEach(k => {
    if (!k.ro) err(`Kana ${k.ch} thiếu romaji`);
    if (!JP.write.hasData(k.ch)) warn(`Kana ${k.ch} chưa có dữ liệu thứ tự nét`);
    if (k.ex && !C.vocab[k.ex]) err(`Kana ${k.ch} trỏ tới từ ví dụ không tồn tại: ${k.ex}`);
    if (!k.ex && k.group !== "yoon") warn(`Kana ${k.ch} chưa có từ ví dụ`);
  });
  Object.keys(D.kana.examples).forEach(ch => { if (!C.kana[ch]) err(`Ví dụ cho chữ không có trong bảng: ${ch}`); });
  C.confusables.forEach(g => g.chars.forEach(c => { if (!C.kana[c]) err(`Cặp dễ nhầm có chữ không tồn tại: ${c}`); }));

  /* Từ vựng */
  const LV = ["N5", "N4", "N3", "N2", "N1", "Khác"];
  const ids = C.vocabList.map(w => w.id);
  const dupV = ids.filter((c, i) => ids.indexOf(c) !== i); if (dupV.length) err("Mã từ trùng: " + dupV.join(", "));
  C.vocabList.forEach(w => {
    const at = `Từ ${w.id || "(dòng " + w.line + ")"}`;
    if (w.fields !== 12) err(`${at}: có ${w.fields} trường, cần 12`);
    ["id", "jp", "reading", "ro", "vi", "pos", "level", "use"].forEach(f => { if (!w[f]) err(`${at}: thiếu trường ${f}`); });
    ["jp", "ro", "vi"].forEach(f => { if (!w.ex[f]) err(`${at}: ví dụ thiếu ${f}`); });
    if (!LV.includes(w.level)) err(`${at}: cấp độ không hợp lệ "${w.level}"`);
    if (!/^[぀-ヿー]+$/.test(w.reading)) err(`${at}: cách đọc phải là kana: ${w.reading}`);
    if (/[A-Z]/.test(w.ro)) warn(`${at}: romaji có chữ hoa`);
    w.rel.forEach(r => { if (!C.vocab[r]) err(`${at}: từ liên quan không tồn tại: ${r}`); });
    if (w.verify) warn(`${at}: cấp độ cần kiểm chứng (${w.level}?)`);
  });

  /* Giáo trình */
  const lids = D.lessons.map(l => l.id);
  const dupL = lids.filter((c, i) => lids.indexOf(c) !== i); if (dupL.length) err("Mã bài trùng: " + dupL.join(", "));
  C.lessonOrder.forEach(id => { if (!C.lessons[id]) err(`Chương học trỏ tới bài không tồn tại: ${id}`); });
  lids.forEach(id => { if (!C.lessonOrder.includes(id)) err(`Bài ${id} không nằm trong chương nào`); });
  const BT = ["p", "list", "tip", "warn", "ex", "table", "dialog", "kana", "pairs"];
  D.lessons.forEach(L => {
    const at = `Bài ${L.id}`;
    ["title", "stage", "chapter", "kind"].forEach(f => { if (!L[f]) err(`${at}: thiếu ${f}`); });
    if (!L.goals || !L.goals.length) err(`${at}: thiếu mục tiêu`);
    if (!C.stageOf(L.stage)) err(`${at}: giai đoạn không tồn tại`);
    else if (!C.chapterOf(L)) err(`${at}: chương không tồn tại`);
    (L.prereq || []).forEach(p => { if (!C.lessons[p]) err(`${at}: bài tiên quyết không tồn tại: ${p}`); });
    (L.blocks || []).forEach((b, i) => { if (!BT.includes(b.t)) err(`${at}: khối ${i} có loại lạ "${b.t}"`); });
    if (!L.blocks || !L.blocks.length) err(`${at}: không có nội dung`);
    (L.words || []).forEach(w => { if (!C.vocab[w]) err(`${at}: từ không tồn tại ${w}`); });
    if ((L.kind === "kana" || L.kind === "review") && !C.lessonChars(L).length) err(`${at}: không có chữ nào để học`);
    if (L.kind === "test" && (!L.test || !["hira", "kata", "all"].includes(L.test.scope))) err(`${at}: phạm vi kiểm tra không hợp lệ`);
    if (L.kind === "intro" && !(L.exercises || []).length) err(`${at}: bài nhập môn thiếu bài tập`);
    (L.exercises || []).forEach((x, i) => {
      const q = `${at} câu ${i + 1}`;
      if (!x.q) err(`${q}: thiếu câu hỏi`);
      if (!Array.isArray(x.opts) || x.opts.length < 2) err(`${q}: cần ít nhất 2 lựa chọn`);
      else if (new Set(x.opts).size !== x.opts.length) err(`${q}: lựa chọn bị trùng`);
      if (!(Number.isInteger(x.a) && x.a >= 0 && x.opts && x.a < x.opts.length)) err(`${q}: đáp án không hợp lệ`);
      if (!x.why) err(`${q}: thiếu giải thích`);
    });
    if (L.pass !== undefined && !(L.pass > 0 && L.pass <= 1)) err(`${at}: tỉ lệ đạt không hợp lệ`);
  });

  /* Kanji và dữ liệu trò chơi */
  C.kanjiList.forEach(k => {
    if (k.fields !== 7 || !k.hv || !k.vi || !k.ex.length || k.ex.some(e => !e.w || !e.r || !e.vi)) err(`Kanji ${k.ch}: thiếu trường`);
    if (!JP.write.hasData(k.ch)) warn(`Kanji ${k.ch} chưa có dữ liệu thứ tự nét`);
  });
  (D.kanjiSimilar || []).forEach(g => g[0].forEach(c => { if (!C.kanji[c]) err(`Nhóm Kanji giống nhau có chữ không tồn tại: ${c}`); }));
  (D.dialogs || []).forEach((d, i) => { if (!d.q || !d.lines.length || new Set(d.opts).size !== d.opts.length || d.opts.length < 2) err(`Hội thoại ${i + 1} không hợp lệ`); });
  (D.replies || []).forEach((r, i) => { if (r.length !== 6 || new Set([r[2], r[4], r[5]]).size !== 3) err(`Câu phản xạ ${i + 1} không hợp lệ`); });
  (D.pairs || []).forEach((p, i) => { if (p.length !== 3 || !D.pairKinds[p[0]] || p.slice(1).some(s => s.split("|").length !== 3)) err(`Cặp âm ${i + 1} không hợp lệ`); });

  /* Gia sư */
  const known = ["trinh_do", "bai_hoc"];
  D.tutor.prompts.forEach(p => {
    const keys = (p.fields || []).map(f => f.key).concat(known);
    (p.body.match(/{{(\w+)}}/g) || []).forEach(m => { const k = m.slice(2, -2); if (!keys.includes(k)) err(`Prompt ${p.id}: chỗ trống {{${k}}} không có ô nhập`); });
  });

  return {errors: E, warnings: W, stats: {kana: C.kanaList.length, words: C.vocabList.length, lessons: D.lessons.length,
    exercises: D.lessons.reduce((n, l) => n + (l.exercises || []).length, 0), prompts: D.tutor.prompts.length}};
};
