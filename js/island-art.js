/* Đồ họa Katakana Island: cùng phong cách với Rừng chữ cái (Cozy Fantasy pastel, khối mềm), bảng màu biển.
   Mọi hình vẽ bằng Canvas rồi lưu thành sprite khi mở khu; Mochi, xu, rương, công tắc dùng lại hình chung. */
JP.islandArt = (() => {
  const A = JP.forestArt, {make, lg, rg, ell, rr, path, seeded, parts} = A;
  const EYE = "#302A43";
  function palm(h, v) {
    const [c, g] = make(170, h, 1.5), cx = 80, top = h * .26, lean = v ? 16 : -4;
    g.strokeStyle = "#b98d6e"; g.lineCap = "round"; g.lineWidth = 15; g.beginPath(); g.moveTo(cx - lean, h - 4); g.quadraticCurveTo(cx - lean * .2, h * .6, cx + lean, top); g.stroke();
    g.strokeStyle = "rgba(120,80,60,.5)"; g.lineWidth = 2; for (let i = 1; i < 9; i++) { const k = i / 9, x = cx - lean + lean * 2 * k * k, y = h - 4 - (h - 4 - top) * k; g.beginPath(); g.moveTo(x - 7, y); g.lineTo(x + 7, y - 3); g.stroke(); }
    [[-1.15, 66, "#7cc7a8"], [-.45, 70, "#9ad9bd"], [.35, 68, "#74bfa1"], [1.1, 62, "#9ad9bd"], [-1.75, 48, "#b2e5cd"], [1.75, 50, "#86cdb0"]].forEach(([a, len, col]) => { g.save(); g.translate(cx + lean, top); g.rotate(a * .9); path(g, `M0 0C${-14} ${-len * .35} ${-8} ${-len * .75} 0 ${-len}C12 ${-len * .72} 16 ${-len * .34} 0 0Z`, col, 1.2, "#4f9a82"); path(g, `M0 -6L0 ${-len + 8}`, null, 1.2, "rgba(255,255,255,.55)"); g.restore(); });
    [[-9, 6], [8, 8], [0, 14]].forEach(([dx, dy]) => ell(g, cx + lean + dx, top + dy, 8, 8, rg(g, cx + lean + dx, top + dy, 9, "#f3c58f", "#b57c52")));
    return c;
  }
  function coral(color, dark) { const [c, g] = make(40, 36, 2); g.strokeStyle = color; g.lineCap = "round"; [[20, 34, 20, 8, 6], [20, 24, 9, 12, 4.6], [20, 22, 31, 10, 4.6], [9, 12, 6, 4, 3.4], [31, 10, 36, 4, 3.4]].forEach(([a, b, x, y, w]) => { g.lineWidth = w; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + x) / 2 + 3, (b + y) / 2, x, y); g.stroke(); }); [[20, 8], [9, 12], [31, 10]].forEach(([x, y]) => ell(g, x, y, 2.4, 2.4, dark)); return c; }
  function shellShape(g, cx, cy, r, a, b, line) { g.beginPath(); g.moveTo(cx, cy + r * .85); for (let i = 0; i <= 6; i++) { const t = Math.PI * (1 + i / 6), x = cx + Math.cos(t) * r, y = cy + Math.sin(t) * r * .95; if (!i) g.lineTo(x, y); else { const m = Math.PI * (1 + (i - .5) / 6); g.quadraticCurveTo(cx + Math.cos(m) * r * 1.16, cy + Math.sin(m) * r * 1.1, x, y); } } g.closePath(); g.fillStyle = rg(g, cx, cy - r * .3, r * 1.4, a, b); g.fill(); g.lineWidth = 1.6; g.strokeStyle = line; g.stroke(); g.lineWidth = 1; g.strokeStyle = "rgba(255,255,255,.75)"; for (let i = 1; i < 6; i++) { const t = Math.PI * (1 + i / 6); g.beginPath(); g.moveTo(cx, cy + r * .75); g.lineTo(cx + Math.cos(t) * r * .84, cy + Math.sin(t) * r * .8); g.stroke(); } }
  /* Bảng vỏ sò mang chữ: nền sáng để chữ rõ, cùng một màu cho mọi đáp án */
  function tile() { const [c, g] = make(68, 70, 3); ell(g, 34, 64, 24, 5, "rgba(48,42,67,.22)"); shellShape(g, 34, 34, 29, "#fffdf8", "#f2d9c8", "#b9806c"); ell(g, 34, 29, 18, 16, rg(g, 34, 29, 20, "#ffffff", "#fff4ea")); g.fillStyle = "#e9a98f"; rr(g, 22, 55, 24, 7, 3.5); g.fill(); return c; }
  function raft() { const [c, g] = make(130, 44, 2); for (let i = 0; i < 5; i++) { const x = 4 + i * 24.4; g.fillStyle = lg(g, 4, 34, "#e8bd92", "#a8714c"); rr(g, x, 6, 24, 24, 10); g.fill(); ell(g, x + 12, 18, 5, 7, "rgba(255,236,210,.55)"); ell(g, x + 12, 18, 2.4, 3.4, "rgba(140,90,58,.65)"); } g.fillStyle = "#f3e3c3"; [22, 98].forEach(x => { rr(g, x, 3, 8, 30, 3); g.fill(); }); path(g, "M26 4Q65 14 102 4", null, 2, "#d8c193"); return c; }
  function floatPad() { const [c, g] = make(110, 40, 2); g.fillStyle = lg(g, 4, 30, "#ffd9d0", "#e58d86"); rr(g, 4, 6, 102, 20, 10); g.fill(); g.fillStyle = "#fff6ee"; [22, 50, 78].forEach(x => { rr(g, x, 6, 11, 20, 3); g.fill(); }); g.fillStyle = "#9fd8cf"; rr(g, 10, 2, 90, 7, 3.5); g.fill(); return c; }
  function post() { const [c, g] = make(30, 90, 2); g.fillStyle = lg(g, 0, 90, "#c99b80", "#83604c"); rr(g, 8, 0, 14, 90, 5); g.fill(); path(g, "M8 14h14M8 18h14", null, 2, "#f3e3c3"); return c; }
  function anchor() { const [c, g] = make(30, 34, 3); g.strokeStyle = "#6f86b8"; g.lineWidth = 3.4; g.lineCap = "round"; g.beginPath(); g.moveTo(15, 8); g.lineTo(15, 29); g.moveTo(8, 13); g.lineTo(22, 13); g.moveTo(4, 20); g.quadraticCurveTo(6, 31, 15, 30); g.quadraticCurveTo(24, 31, 26, 20); g.stroke(); g.lineWidth = 2.6; g.beginPath(); g.arc(15, 5, 3.4, 0, 7); g.stroke(); return c; }
  function treasureIcon(kind, i) {
    const [c, g] = make(40, 40, 3), pal = [["#ffe3ec", "#ee9db4"], ["#efe6ff", "#a996dc"], ["#fff3c9", "#eec46a"]][i % 3];
    if (kind === "shell") shellShape(g, 20, 20, 16, pal[0], pal[1], "#9a6478");
    else if (kind === "pearl") { const p = [["#ffffff", "#e9ddd2"], ["#f2fcff", "#9fd2e6"], ["#fff4f7", "#f0a9c0"]][i % 3]; ell(g, 20, 21, 13, 13, rg(g, 20, 21, 15, p[0], p[1])); g.lineWidth = 1.4; g.strokeStyle = "#8a7fa8"; g.stroke(); ell(g, 15, 15, 4, 3, "#fff", -.6); }
    else if (kind === "map") { path(g, "M5 9L15 5L25 10L35 6V31L25 35L15 30L5 34Z", lg(g, 5, 35, "#fff3d6", "#e3c391"), 1.4, "#9a7a4c"); path(g, "M15 5V30M25 10V35", null, 1, "rgba(150,115,70,.55)"); path(g, i % 2 ? "M10 26q5-12 12-6t9-8" : "M9 28l8-13 6 9 4-5 6 9", null, 2, "#c0605f"); }
    else if (kind === "compass") { ell(g, 20, 21, 16, 16, lg(g, 5, 37, "#ffe9a8", "#c9962f")); ell(g, 20, 21, 12, 12, "#fffaf0"); path(g, "M20 11L24 21H16Z", "#e5637f"); path(g, "M20 31L24 21H16Z", "#6f86b8"); ell(g, 20, 21, 2, 2, EYE); rr(g, 17, 1, 6, 5, 2); g.fillStyle = "#c9962f"; g.fill(); }
    else if (kind === "gem") { const p = i % 2 ? ["#eefffb", "#6fd0c0"] : ["#eef2ff", "#8f9be8"]; path(g, "M12 6H28L36 16L20 37L4 16Z", lg(g, 6, 37, p[0], p[1]), 1.6, "#4f6a9a"); path(g, "M4 16H36M12 6L16 16L20 37L24 16L28 6", null, 1, "rgba(255,255,255,.85)"); }
    else { path(g, "M12 3L18 18M28 3L22 18", null, 5, "#8f9be8"); ell(g, 20, 25, 13, 13, lg(g, 12, 38, "#fff0b0", "#d99a24")); g.fillStyle = "#fff8e0"; path(g, "M17 33L18.5 22h3L23 33Z", "#fffaf0"); rr(g, 16.5, 18, 7, 5, 1.5); g.fillStyle = "#e5637f"; g.fill(); path(g, "M16 20l-6-2M24 20l6-2", null, 1.6, "#fff"); }
    return c;
  }
  /* Rùa Kai, cua Kani, hải âu Sora: khung 0 đứng, khung 1 vui */
  function npc(kind, f) {
    const [c, g] = make(72, 76, 3); ell(g, 36, 72, 22, 4, "rgba(48,42,67,.2)");
    const eyes = (x1, x2, y) => [x1, x2].forEach(x => { if (f) path(g, `M${x - 3.2} ${y + 1}Q${x} ${y - 4} ${x + 3.2} ${y + 1}`, null, 2, EYE); else { ell(g, x, y, 2.5, 3.2, EYE); ell(g, x + .9, y - 1.1, 1, 1.1, "#fff"); } });
    if (kind === "kai") {
      [[18, 66], [54, 66]].forEach(([x, y]) => ell(g, x, y, 9, 6, "#9bd6b4"));
      path(g, "M8 60Q8 30 36 30Q64 30 64 60Q50 70 36 70Q22 70 8 60Z", rg(g, 30, 42, 36, "#a9e0c0", "#4f9a82"), 1.8, "#356d60"); path(g, "M24 36L30 46H42L48 36M30 46L24 58M42 46L48 58M30 46L36 60L42 46", null, 1.4, "rgba(255,255,255,.6)");
      ell(g, 36, 28, 18, 16, rg(g, 32, 24, 20, "#d8f5e3", "#8fcfae")); g.lineWidth = 1.8; g.strokeStyle = "#356d60"; g.stroke(); eyes(29, 43, 27); path(g, "M31 35Q36 39 41 35", null, 1.5, EYE);
      path(g, "M18 18Q36 -4 54 18Z", lg(g, 4, 20, "#ffffff", "#e6ecfa"), 1.6, "#6f86b8"); g.fillStyle = "#6f86b8"; rr(g, 17, 15, 38, 6, 3); g.fill(); ell(g, 36, 10, 3.4, 3.4, "#ffd45e");
    } else if (kind === "kani") {
      for (let i = 0; i < 3; i++) { path(g, `M${18 - i * 3} ${56 + i * 4}l-9 ${6 + i}`, null, 3.4, "#d9606c"); path(g, `M${54 + i * 3} ${56 + i * 4}l9 ${6 + i}`, null, 3.4, "#d9606c"); }
      [[-1, 12], [1, 60]].forEach(([s, x]) => { const y = f ? 22 : 36; path(g, `M${36 + s * 18} 50Q${x} 48 ${x} ${y + 8}`, null, 5, "#e5727c"); ell(g, x, y, 10, 9, rg(g, x, y, 11, "#ffc1c4", "#e5636f")); path(g, `M${x} ${y}L${x + s * 2} ${y - 11}L${x - s * 4} ${y - 8}Z`, "#fff6f2"); });
      ell(g, 36, 54, 24, 17, rg(g, 30, 48, 28, "#ffc9c9", "#e5636f")); g.lineWidth = 1.8; g.strokeStyle = "#a83f52"; g.stroke();
      [28, 44].forEach(x => { path(g, `M${x} 40V30`, null, 3.4, "#e5727c"); ell(g, x, 28, 6.4, 6.4, "#fff"); }); eyes(28, 44, 28); path(g, "M30 56Q36 62 42 56", null, 1.8, EYE); [22, 50].forEach(x => ell(g, x, 55, 3.4, 2.2, "rgba(255,255,255,.55)"));
    } else {
      path(g, "M28 66v7M44 66v7M24 73h9M40 73h9", null, 2.6, "#eb9a45");
      ell(g, 36, 52, 18, 18, rg(g, 30, 46, 22, "#ffffff", "#dfe6f5")); g.lineWidth = 1.6; g.strokeStyle = "#7d8bb0"; g.stroke();
      [[-1, 20], [1, 52]].forEach(([s, x]) => { g.save(); g.translate(x, 48); g.rotate(s * (f ? -1.1 : .35)); ell(g, s * 4, 6, 7, 15, rg(g, 0, 4, 16, "#e8eefc", "#a9b6d8")); g.restore(); });
      ell(g, 36, 28, 15, 14, rg(g, 32, 24, 17, "#ffffff", "#e6ecfa")); g.stroke(); eyes(30, 42, 26); path(g, "M31 33Q36 31 41 33L36 41Z", "#ffb85c", 1.4, "#c77a22"); ell(g, 25, 33, 3.2, 2, "rgba(238,127,159,.5)"); ell(g, 47, 33, 3.2, 2, "rgba(238,127,159,.5)");
      path(g, "M24 44Q36 52 48 44L45 50Q36 58 27 50Z", "#ff9fb8", 1.4, "#b84862");
    }
    return c;
  }
  const gull = k => { const [c, g] = make(34, 22, 3), dy = [-8, -2, 5][k]; path(g, `M16 13Q9 ${6 + dy} 1 ${9 + dy}Q8 ${12 + dy / 2} 13 16Z`, "#ffe9a0", 1.2, "#d9a62b"); path(g, `M18 13Q25 ${6 + dy} 33 ${9 + dy}Q26 ${12 + dy / 2} 21 16Z`, "#ffe9a0", 1.2, "#d9a62b"); ell(g, 17, 14, 5.4, 4.4, "#fff3bd"); ell(g, 19.5, 12.5, 1, 1, EYE); path(g, "M22 14l4 1-4 2Z", "#eb9a45"); return c; };
  function lighthouse(lit) {
    const [c, g] = make(150, 330, 1.5);
    path(g, "M14 330Q22 292 52 296Q74 280 104 296Q136 292 140 330Z", lg(g, 280, 330, "#d9d1ec", "#8d84a8"), 1.6, "#6f6790");
    path(g, "M46 300L56 96H96L106 300Z", lg(g, 96, 300, "#fffaf4", "#f0e2da"), 2, "#a98a8f");
    [[130, 160], [200, 232]].forEach(([y0, y1]) => { const x = y => 56 - (y - 96) * .049; g.beginPath(); g.moveTo(x(y0), y0); g.lineTo(152 - x(y0), y0); g.lineTo(152 - x(y1), y1); g.lineTo(x(y1), y1); g.fillStyle = "#f29aa4"; g.fill(); });
    path(g, "M64 300V270Q76 254 88 270V300Z", lit ? "#ffe9a0" : "#8f7aa8", 1.6, "#6f5a7c"); [112, 180, 244].forEach(y => { ell(g, 76, y, 7, 9, lit ? "#ffe9a0" : "#9fb2d8"); g.lineWidth = 1.6; g.strokeStyle = "#6f5a7c"; g.stroke(); });
    g.fillStyle = "#8f7aa8"; rr(g, 44, 86, 64, 12, 4); g.fill();
    g.fillStyle = lit ? rg(g, 76, 66, 34, "#ffffff", "#ffd45e") : lg(g, 46, 86, "#cdd9f2", "#93a6cc"); rr(g, 54, 48, 44, 40, 8); g.fill(); path(g, "M68 48V88M84 48V88", null, 2, "rgba(120,100,150,.7)");
    path(g, "M46 50Q76 6 106 50Z", lg(g, 14, 52, "#c9b6ff", "#7a66c4"), 2, "#4f3f93"); ell(g, 76, 22, 6, 6, "#ffd45e");
    return c;
  }
  function machine(on) { const [c, g] = make(86, 100, 2); g.fillStyle = lg(g, 40, 100, "#e4def3", "#8a80a8"); rr(g, 18, 50, 50, 46, 8); g.fill(); rr(g, 10, 88, 66, 12, 5); g.fill(); g.fillStyle = lg(g, 36, 56, "#f4f0fd", "#b9afd6"); rr(g, 8, 40, 70, 15, 7); g.fill(); if (on) ell(g, 43, 22, 24, 24, rg(g, 43, 22, 26, "rgba(255,238,150,.95)", "rgba(255,238,150,0)")); ell(g, 43, 24, 16, 16, rg(g, 43, 24, 17, "#ffffff", on ? "#ffd45e" : "#a9c9e8")); g.lineWidth = 2; g.strokeStyle = "#6c58b8"; g.stroke(); [28, 43, 58].forEach(x => { ell(g, x, 72, 5, 6, on ? "#ffd45e" : "#c9bfe6"); g.lineWidth = 1.4; g.stroke(); }); return c; }
  function mural() { const [c, g] = make(120, 96, 2); g.fillStyle = lg(g, 0, 96, "#e6ddc9", "#c2b393"); rr(g, 6, 6, 108, 80, 12); g.fill(); g.lineWidth = 2.4; g.strokeStyle = "#8f7a5c"; g.stroke(); g.fillStyle = "#b3a284"; rr(g, 2, 80, 116, 14, 5); g.fill(); g.fillStyle = "#4a3d6b"; g.font = `700 22px ${A.JPF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("カタカナ", 60, 36); path(g, "M24 60q9-9 18 0t18 0t18 0t18 0", null, 2.6, "#5fa8c0"); ell(g, 20, 12, 12, 5, "#9bd2ae"); ell(g, 98, 8, 9, 4, "#9bd2ae"); return c; }
  function door() { const [c, g] = make(52, 320, 1.5); g.fillStyle = lg(g, 0, 320, "#dcd4c0", "#a99a7e"); rr(g, 8, 8, 36, 312, 6); g.fill(); g.lineWidth = 2; g.strokeStyle = "#7d6e55"; g.stroke(); for (let y = 40; y < 320; y += 34) path(g, `M8 ${y}h36M${y % 68 ? 20 : 32} ${y}v34`, null, 1.4, "rgba(120,104,78,.6)"); g.fillStyle = "#f2ecdd"; rr(g, 2, 0, 48, 16, 6); g.fill(); g.fillStyle = "#6c58b8"; g.font = `700 20px ${A.JPF}`; g.textAlign = "center"; ["ド", "ア"].forEach((t, i) => g.fillText(t, 26, 210 + i * 30)); [[12, 60], [40, 150], [14, 270]].forEach(([x, y]) => ell(g, x, y, 9, 5, "#9bd2ae")); return c; }
  /* Lớp nền lặp theo chiều ngang */
  function layer(kind) {
    const W = 960, H = 340, [c, g] = make(W, H, 1), r = seeded(kind.length * 131 + 7);
    const wrap = f => [-W, 0, W].forEach(o => { g.save(); g.translate(o, 0); f(); g.restore(); });
    if (kind === "far") wrap(() => { path(g, "M60 250Q150 150 230 205Q270 170 330 250Z", lg(g, 150, 250, "#c9bff0", "#e2e6f6")); path(g, "M560 250Q640 120 700 130Q760 150 820 250Z", lg(g, 120, 250, "#bcd2ec", "#dcedf2")); path(g, "M680 140l14-34 14 34Z", "#f4a8b4"); g.fillStyle = lg(g, 246, H, "#a9dcea", "#cdeef0"); g.fillRect(0, 246, W, H - 246); for (let i = 0; i < 46; i++) { const x = i * 21 + r() * 12, y = 256 + r() * 70; g.fillStyle = "rgba(255,255,255,.75)"; rr(g, x, y, 10 + r() * 16, 2, 1); g.fill(); } });
    else if (kind === "mid") wrap(() => { [[90, 70, 150], [410, 110, 120], [700, 60, 180]].forEach(([x, h, wd]) => { path(g, `M${x} 340Q${x + wd * .1} ${300 - h} ${x + wd * .45} ${296 - h}Q${x + wd * .82} ${292 - h} ${x + wd} 340Z`, lg(g, 300 - h, 340, "#d6cbea", "#b7c6dc")); ell(g, x + wd * .45, 300 - h, wd * .28, 13, "#b6dfca"); ell(g, x + wd * .62, 308 - h, wd * .18, 9, "#a0d3bb"); }); });
    else wrap(() => { for (let i = 0; i < 9; i++) { const x = i * 108 + r() * 40, y = 322 + r() * 14; ell(g, x, y, 42 + r() * 22, 18 + r() * 12, i % 2 ? "#e9c9c4" : "#c9d8d2"); ell(g, x - 10, y - 10, 18, 7, "rgba(255,255,255,.45)"); } });
    return c;
  }
  function sandTile(base, a, b, s) { const [c, g] = make(64, 64, 2), r = seeded(s); g.fillStyle = base; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 22; i++) { const x = r() * 58 + 3, y = r() * 58 + 3, k = 1.4 + r() * 3; ell(g, x, y, k, k * .7, r() < .5 ? a : b, r()); } return c; }
  const treasures = () => {
    const icons = {}; let n = {}; JP.data.island.collection.treasure.concat(JP.data.island.collection.badge).forEach(c => { n[c[3]] = n[c[3]] === undefined ? 0 : n[c[3]] + 1; icons[c[0]] = treasureIcon(c[3], n[c[3]]); });
    return {icons, scroll: parts.scroll(), crystal: parts.crystal()};
  };
  function build() {
    const t = treasures();
    return Object.assign(t, {pig: A.sheet(2), far: layer("far"), mid: layer("mid"), near: layer("near"), jpf: A.JPF,
      sand: sandTile("#f6dfb6", "#ebcb9a", "#fff0d2", 17), ruin: sandTile("#cdc3b2", "#b9ad98", "#e2dacb", 29), rock: sandTile("#c3b4cf", "#ab9bbd", "#dacfe3", 43),
      palms: [palm(190, 0), palm(160, 1)], coral: [coral("#f49aa8", "#ffd0d8"), coral("#b9a1ee", "#e0d4ff"), coral("#8fd6c6", "#d0fff4")], shellDeco: [treasureIcon("shell", 0), treasureIcon("shell", 2)],
      tile: tile(), raft: raft(), pad: floatPad(), post: post(), anchor: anchor(), coin: parts.coin(), chest: [0, 1, 2].map(parts.chest), lever: [parts.lever(false), parts.lever(true)], plinth: parts.plinth(), board: parts.board(), letter: parts.letter(), fragment: parts.shard(),
      npc: {kai: [npc("kai", 0), npc("kai", 1)], kani: [npc("kani", 0), npc("kani", 1)], sora: [npc("sora", 0), npc("sora", 1)]}, gold: [0, 1, 2].map(gull), birds: parts.butterflies("#ffffff"),
      lighthouse: [lighthouse(false), lighthouse(true)], machine: [machine(false), machine(true)], mural: mural(), door: door()});
  }
  return {build, treasures, npc, tile, lighthouse};
})();
