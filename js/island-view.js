/* Katakana Island: bộ vẽ cảnh biển đảo và phần riêng của khu. Khung màn chơi dùng chung ở area-view.js. */
(() => {
  const u = JP.u, C = JP.C, S = JP.S, F = JP.island, A = JP.forestArt, IA = JP.islandArt, Snd = JP.forestAudio, Fx = JP.forestFx, P = JP.piggy, Water = JP.water, D = F.D;
  const {PW, PH} = F, SEA = 442;
  const JA = {auto: "Theo tiến độ của bạn", starter: "Chỉ カ メ ラ", listen: "Thử thách: chỉ nghe", recall: "Thử thách: tự nhớ"};
  const PALMS = [[120, "b0", 0], [420, "b0", 1], [660, "b0", 0], [1620, "i1", 1], [2500, "r0", 0], [4760, "c0", 1], [4960, "l0", 0], [5880, "l0", 1], [6500, "l0", 0]];
  const DECO = [[90, "b0", "s0"], [300, "b0", "c0"], [560, "b0", "s1"], [840, "b0", "c1"], [1510, "i1", "c2"], [2760, "r0", "c1"], [3050, "r0", "s0"], [3700, "r0", "c2"], [4100, "c0", "c0"], [4400, "c0", "s1"], [4620, "c0", "c1"], [5200, "l0", "s0"], [5760, "l0", "c2"], [6040, "l0", "c0"]];
  const RUINS = [[2470, 120], [2900, 84], [3120, 150], [3230, 96], [3700, 130]];
  const itemName = it => { if (it.kind === "crystal") return "Ngọc vụn"; if (it.kind === "scroll") { const c = D.collection.scroll.find(q => q[0] === it.id), v = C.vocab[c[1]]; return `Cuộn giấy ${v.reading} (${v.ro}) – ${v.vi}`; } const c = D.collection.treasure.find(q => q[0] === it.id); return c ? c[1] : "Món đồ"; };

  /* ================= Vẽ ================= */
  function painter(screen, art) {
    let ctx = screen;
    const {lg, rg, ell, rr, path} = A, blocks = {}, glows = {}, RES = 1.5;
    const pats = {sand: ctx.createPattern(art.sand, "repeat"), ruin: ctx.createPattern(art.ruin, "repeat"), rock: ctx.createPattern(art.rock, "repeat")};
    const img = (c, x, y, w, h) => ctx.drawImage(c, x, y, w, h);
    const text = (t, x, y, size, color = "#4a3d6b") => { ctx.font = `700 ${size}px ${art.jpf}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = color; ctx.fillText(t, x, y); };
    const glowSprite = color => glows[color] || (glows[color] = (() => { const [c, g] = A.make(64, 64); const k = g.createRadialGradient(32, 32, 0, 32, 32, 32); k.addColorStop(0, color); k.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = k; g.fillRect(0, 0, 64, 64); return c; })());
    const glow = (x, y, r, color, alpha = 1) => { const was = ctx.globalAlpha; ctx.globalAlpha = was * Math.max(0, Math.min(1, alpha)); ctx.drawImage(glowSprite(color), x - r, y - r, r * 2, r * 2); ctx.globalAlpha = was; };
    const cached = (key, w, h, paint) => blocks[key] || (blocks[key] = (() => { const [c, g] = A.make(w, h, RES); const keep = ctx; ctx = g; paint(); ctx = keep; return c; })());
    const stamp = (c, x, y) => ctx.drawImage(c, x, y, c.width / RES, c.height / RES);
    const tileLayer = (c, camX, k, y, vw) => { const w = 960; let x = -((camX * k) % w); if (x > 0) x -= w; for (; x < vw; x += w) ctx.drawImage(c, Math.floor(x), y, w + 1, 340); };

    function ground(name, x0, x1, top) {
      const w = x1 - x0, kind = name === "r0" ? "ruin" : name === "i1" || name === "l0" ? "rock" : "sand";
      stamp(cached("g" + name, w + 24, 170, () => {
        ctx.translate(12 - x0, 16 - top);
        ctx.save(); rr(ctx, x0, top + 4, w, 150, name === "r0" || name === "c0" ? 3 : 18); ctx.clip(); ctx.fillStyle = pats[kind]; ctx.fillRect(x0, top, w, 160); ctx.fillStyle = lg(ctx, top, top + 120, "rgba(255,240,215,.2)", "rgba(80,60,110,.32)"); ctx.fillRect(x0, top, w, 160); ctx.restore();
        if (kind === "sand") { ctx.fillStyle = lg(ctx, top - 2, top + 16, "#fff1d0", "#f1cf9a"); ctx.beginPath(); ctx.moveTo(x0, top + 10); ctx.quadraticCurveTo(x0, top, x0 + 14, top); ctx.lineTo(x1 - 14, top); ctx.quadraticCurveTo(x1, top, x1, top + 10); for (let x = x1; x > x0; x -= 34) ctx.quadraticCurveTo(x - 17, top + 19, Math.max(x0, x - 34), top + 10); ctx.fill(); }
        else if (kind === "ruin") { ctx.fillStyle = lg(ctx, top, top + 16, "#eee7d8", "#c3b59b"); ctx.fillRect(x0, top, w, 15); ctx.strokeStyle = "rgba(120,104,78,.55)"; ctx.lineWidth = 1.4; for (let x = x0 + 40; x < x1; x += 52) { ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top + 15); ctx.stroke(); } for (let x = x0 + 90; x < x1; x += 190) ell(ctx, x, top + 2, 20, 4, "#9bd2ae"); }
        else { ctx.fillStyle = lg(ctx, top - 2, top + 18, "#cdeedb", "#79bfa2"); ctx.beginPath(); ctx.moveTo(x0, top + 11); ctx.quadraticCurveTo(x0, top, x0 + 14, top); ctx.lineTo(x1 - 14, top); ctx.quadraticCurveTo(x1, top, x1, top + 11); for (let x = x1; x > x0; x -= 24) ctx.quadraticCurveTo(x - 12, top + 25, Math.max(x0, x - 24), top + 12); ctx.fill(); }
        ctx.fillStyle = "rgba(255,255,255,.6)"; rr(ctx, x0 + 12, top + 1.6, w - 24, 3, 1.5); ctx.fill();
      }), x0 - 12, top - 16);
    }
    function ledge(s) {
      const w = Math.round(s.x1 - s.x0), kind = s.kind;
      stamp(cached(kind + w, w + 24, 52, () => {
        ctx.translate(12, 10); ctx.save(); ctx.shadowColor = "rgba(60,70,120,.28)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 5;
        if (kind === "stone") { ctx.fillStyle = lg(ctx, 0, 22, "#ece6d8", "#a99c84"); rr(ctx, 0, 0, w, 22, 8); ctx.fill(); ctx.restore(); ctx.strokeStyle = "rgba(120,104,78,.55)"; ctx.lineWidth = 1.4; for (let x = 24; x < w - 10; x += 28) { ctx.beginPath(); ctx.moveTo(x, 6); ctx.lineTo(x, 20); ctx.stroke(); } ctx.fillStyle = "#93ccab"; rr(ctx, 5, -2, w * .4, 7, 3.5); ctx.fill(); ell(ctx, w - 20, 0, 12, 4, "#93ccab"); }
        else { ctx.fillStyle = lg(ctx, 0, 18, "#e6bd95", "#a8744f"); rr(ctx, 0, 0, w, 18, 7); ctx.fill(); ctx.restore(); ctx.strokeStyle = "rgba(120,74,48,.55)"; ctx.lineWidth = 1.3; for (let x = 18; x < w - 6; x += 18) { ctx.beginPath(); ctx.moveTo(x, 2); ctx.lineTo(x, 16); ctx.stroke(); } ctx.fillStyle = "#f3e3c3"; rr(ctx, 6, 8, w - 12, 3, 1.5); ctx.fill(); }
      }), s.x0 - 12, s.y - 10);
    }
    function sea(x0, x1, y, bottom, now, front) {
      ctx.fillStyle = front ? lg(ctx, y, y + 60, "rgba(140,214,226,.92)", "rgba(88,150,205,.98)") : lg(ctx, y, y + 70, "rgba(176,230,236,.85)", "rgba(120,188,220,.9)");
      ctx.beginPath(); ctx.moveTo(x0, bottom); for (let x = x0; x <= x1 + 14; x += 14) ctx.lineTo(x, y + Math.sin(x / 31 + now / 420) * 3.4); ctx.lineTo(x1, bottom); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.7)"; for (let x = Math.floor(x0 / 70) * 70; x < x1; x += 70) { const k = (now / 28) % 70; rr(ctx, x + k, y + 13 + ((x / 70) % 3) * 8, 18, 2.4, 1.2); ctx.fill(); }
    }
    /* mũi chỉ hướng dòng nước */
    function current(x, y, dir, now) { ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; for (let i = 0; i < 3; i++) { const k = (now / 900 + i / 3) % 1, px = x + dir * (k * 54 - 27); ctx.globalAlpha = Math.sin(k * Math.PI); ctx.beginPath(); ctx.moveTo(px - dir * 5, y - 5); ctx.lineTo(px + dir * 3, y); ctx.lineTo(px - dir * 5, y + 5); ctx.stroke(); } ctx.globalAlpha = 1; }
    function cave(w, now, calm) {
      stamp(cached("cave", 840, 760, () => {
        ctx.translate(80, 340);
        const rock = (x, y, r, k) => { const pt = i => { const an = (i % 7) / 7 * Math.PI * 2, q = 1.28 * r * (1 + .12 * Math.sin((i % 7) * 2.3 + k)); return [x + Math.cos(an) * q, y + Math.sin(an) * q * .85]; }, mid = i => { const a = pt(i), b = pt(i + 1); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; ctx.beginPath(); ctx.moveTo(...mid(0)); for (let i = 1; i <= 7; i++) ctx.quadraticCurveTo(...pt(i), ...mid(i)); ctx.closePath(); ctx.fillStyle = rg(ctx, x, y, r * 1.2, "#cabfe6", "#6f6599"); ctx.fill(); };
        ctx.fillStyle = lg(ctx, -120, 400, "rgba(96,84,150,.5)", "rgba(120,150,196,.45)"); ctx.beginPath(); ctx.moveTo(0, 400); ctx.quadraticCurveTo(-10, -60, 180, -110); ctx.quadraticCurveTo(360, -180, 520, -90); ctx.quadraticCurveTo(700, -30, 690, 400); ctx.fill();
        [[0, 330, 46], [6, 250, 38], [20, 170, 42], [40, 88, 36], [72, 20, 44], [120, -40, 40], [188, -84, 46], [264, -112, 40], [346, -128, 48], [430, -108, 40], [504, -80, 46], [574, -38, 38], [630, 22, 44], [662, 100, 36], [682, 180, 42], [688, 262, 36], [696, 340, 46]].forEach(([x, y, r], i) => rock(x, y, r, i));
        [[110, 20, "#bfeeff"], [250, -40, "#d9c9ff"], [420, -52, "#c9fff0"], [560, 30, "#ffd6ee"]].forEach(([x, y, c]) => { ctx.fillStyle = c; [[0, 0, 1], [14, 8, .7], [-13, 10, .6]].forEach(([dx, dy, k]) => { ctx.beginPath(); ctx.moveTo(x + dx, y + dy - 20 * k); ctx.lineTo(x + dx + 7 * k, y + dy); ctx.lineTo(x + dx, y + dy + 9 * k); ctx.lineTo(x + dx - 7 * k, y + dy); ctx.fill(); }); });
      }), 3880 - 80 + 20, -340);
      if (!calm) [[3990, 40], [4130, -20], [4300, -32], [4440, 50]].forEach(([x, y], i) => glow(x, y, 26, "rgba(220,240,255,.9)", .35 + .3 * Math.sin(now / 500 + i * 2)));
      const py = Water.poolY(w, D.tide, w.t), [x0, x1] = D.tide.pool;
      ctx.globalAlpha = .75; sea(x0, x1, py, 396, now, false); ctx.globalAlpha = 1;
    }
    function symbol(x, y, value, now, calm, wordSize) {
      const f = calm ? 0 : Math.sin(now / 430 + x) * 2.6;
      glow(x, y - 33 + f, 40, "rgba(255,236,190,.9)", .55); img(art.tile, x - 28, y - 58 + f, 56, 58);
      text(value, x, y - 33 + f, wordSize ? (value.length > 3 ? 12 : 15) : 24);
    }
    function npcDraw(w, n, now, calm) {
      const y = F.groundY(n.s), want = w.quests.some(q => { const s = F.qStep(q); return s && (s.type === "talk" || s.type === "give") && s.npc === n.id; }), party = w.lamp.placed === 3;
      const near = Math.abs(w.p.x + PW / 2 - n.x) < 90, frame = party || (near && w.quests.some(q => q.st.done)) || (!calm && want && Math.floor(now / 420) % 2) ? 1 : 0, hop = party && !calm ? -Math.abs(Math.sin(now / 190 + n.x)) * 12 : calm ? 0 : Math.sin(now / 520 + n.x) * 1.2;
      img(art.npc[n.id][frame], n.x - 29, y - 59 + hop, 58, 61);
      if (want) { const by = y - 74 + (calm ? 0 : Math.sin(now / 240) * 3); glow(n.x, by, 20, "rgba(255,235,120,.95)"); ell(ctx, n.x, by, 9, 9, "#ffd45e"); ctx.fillStyle = "#6b4a10"; rr(ctx, n.x - 1.6, by - 6, 3.2, 7.4, 1.6); ctx.fill(); ell(ctx, n.x, by + 4.6, 1.9, 1.9, "#6b4a10"); }
    }
    const carried = w => { const q = w.quests.find(q => { const s = F.qStep(q); return s && s.type === "give"; }); if (!q) return null; return q.id === "find" ? art.anchor : q.id === "deliver" ? art.letter : q.id === "treasure" ? art.icons.pearl1 : art.board; };

    return function draw(w, v, now) {
      const {vw, vh, camX, camY, calm, fx} = v, p = w.p, lit = w.lamp.placed === 3, t = calm ? 0 : now, shine = lit ? Math.min(1, v.winT / 2.5) : 0;
      ctx.fillStyle = lg(ctx, 0, vh, lit ? "#8c86d8" : "#aed6f6", lit ? "#f6c6d4" : "#fbe3dc", lit ? "#ffe9c4" : "#fff2d6"); ctx.fillRect(0, 0, vw, vh);
      glow(vw * .74, vh - 250, 120, "rgba(255,214,150,.95)", .85); ell(ctx, vw * .74, vh - 250, 30, 30, "#ffe3b0");
      Fx.sky(ctx, calm ? "sun" : w.weather, vw, vh, lit && !calm);
      for (let i = 0; i < 5; i++) { const x = ((i * 283 - camX * .05 + (calm ? 0 : now / 140)) % (vw + 220) + vw + 220) % (vw + 220) - 110, y = 44 + (i * 67) % Math.max(60, vh - 400); ctx.globalAlpha = lit ? .35 : .85; [[0, 0, 19], [25, -8, 24], [52, 1, 18], [27, 6, 22]].forEach(([dx, dy, r]) => ell(ctx, x + dx, y + dy, r, r * .7, "#fff8f6")); ctx.globalAlpha = 1; }
      const lift = (480 - vh) - camY;
      tileLayer(art.far, camX, .08, vh - 400 + lift * .15, vw); tileLayer(art.mid, camX, .26, vh - 372 + lift * .35, vw); ctx.globalAlpha = .85; tileLayer(art.near, camX, .55, vh - 336 + lift * .6, vw); ctx.globalAlpha = 1;
      ctx.save(); ctx.translate(-Math.round(camX * 2) / 2, -Math.round(camY * 2) / 2);
      const seen = (x0, x1) => x1 > camX - 160 && x0 < camX + vw + 160, bottom = camY + vh + 10;
      sea(camX - 20, camX + vw + 20, 424, bottom, t, false);
      if (seen(3800, 4720)) cave(w, t, calm);
      if (seen(6000, 6600)) { img(art.lighthouse[lit ? 1 : 0], 6262, 400 - 322, 150, 330); if (lit) { const cx = 6338, cy = 400 - 322 + 68; glow(cx, cy, 130, "rgba(255,240,170,.95)", shine); if (!calm) { ctx.save(); ctx.translate(cx, cy); const a = now / 1100; for (const d of [0, Math.PI]) { ctx.rotate(a + d); const g = ctx.createLinearGradient(0, 0, 520, 0); g.addColorStop(0, `rgba(255,246,190,${.55 * shine})`); g.addColorStop(1, "rgba(255,246,190,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(520, -60); ctx.lineTo(520, 60); ctx.lineTo(0, 5); ctx.fill(); ctx.rotate(-a - d); } ctx.restore(); } } }
      RUINS.forEach(([x, h], i) => { if (!seen(x - 30, x + 30)) return; ctx.globalAlpha = .75; ctx.fillStyle = lg(ctx, 400 - h, 400, "#e6ded0", "#b1a48c"); rr(ctx, x - 14, 400 - h, 28, h, 4); ctx.fill(); rr(ctx, x - 19, 400 - h - 8, 38, 11, 4); ctx.fill(); ell(ctx, x - 6, 400 - h * .6, 8, 5, "#9bd2ae"); if (i % 2) text("イ", x, 400 - h * .35, 15, "#8a7a62"); ctx.globalAlpha = 1; });
      PALMS.forEach(([x, s, k]) => { if (!seen(x - 90, x + 90)) return; const c = art.palms[k], sway = calm ? 0 : Math.sin(now / 1300 + x) * .02, ht = k ? 160 : 190; ctx.save(); ctx.translate(x, F.groundY(s) + 3); ctx.rotate(sway); ctx.globalAlpha = .9; img(c, -80, -ht, 170, ht); ctx.restore(); ctx.globalAlpha = 1; });
      D.ground.forEach(([n, x0, x1, top]) => { if (seen(x0, x1)) ground(n, x0, x1, top); });
      DECO.forEach(([x, s, k]) => { if (!seen(x - 20, x + 20)) return; const y = F.groundY(s); if (k[0] === "c") { ctx.save(); ctx.translate(x, y + 3); ctx.rotate(calm ? 0 : Math.sin(now / 700 + x) * .05); img(art.coral[+k[1]], -13, -22, 26, 23); ctx.restore(); } else img(art.shellDeco[+k[1]], x - 7, y - 11, 14, 14); });
      const surf = F.surfaces(w);
      surf.forEach(s => {
        if (s.solid || !seen(s.x0, s.x1)) return; const wd = s.x1 - s.x0;
        if (s.kind === "mover") {
          if (s.raft) { img(art.raft, s.x0 - 3, s.y - 5, wd + 6, 36); const base = D.shift.find(q => q[0] === s.n); if (base) { if (s.y < 380) { ctx.globalAlpha = .55; img(art.post, s.x0 + 8, s.y + 18, 12, 424 - s.y); img(art.post, s.x1 - 20, s.y + 18, 12, 424 - s.y); ctx.globalAlpha = 1; } } else if (!calm) current((s.x0 + s.x1) / 2, 446, s.flow || 1, now); }
          else if (s.float) img(art.pad, s.x0 - 3, s.y - 4, wd + 6, 34);
          else { img(art.pad, s.x0 - 3, s.y - 4, wd + 6, 32); glow((s.x0 + s.x1) / 2, s.y + 22, 40, "rgba(210,250,255,.8)"); }
        } else if (s.n[0] === "p") { img(art.post, s.x0 + 10, s.y + 8, 12, 424 - s.y); img(art.post, s.x1 - 22, s.y + 8, 12, 424 - s.y); ledge(s); }
        else ledge(s);
      });
      /* bệ thấp đang ngập: chỉ còn bóng mờ dưới nước */
      if (Water.level(w, "tide") >= .5 && seen(4000, 4560)) { ctx.globalAlpha = .3; D.tide.low.forEach(([n, x, y, wd]) => ledge({n, x0: x, x1: x + wd, y, kind: "stone"})); ctx.globalAlpha = 1; }
      D.switches.forEach(sw => { const [s, x] = sw.at, q = surf.find(z => z.n === s); if (!q || !seen(x - 40, x + 40)) return; img(art.lever[w.sw[sw.id] ? 1 : 0], x - 20, q.y - 40, 40, 43); });
      if (seen(D.door[0] - 40, D.door[0] + 70)) { const drop = w.door ? Math.min(1, v.doorT) : 0; ctx.save(); ctx.beginPath(); ctx.rect(D.door[0] - 20, -200, 70, 600); ctx.clip(); img(art.door, D.door[0] - 11, 90 + drop * 300, 52, 312); ctx.restore(); }
      if (seen(D.caveSign[0] - 40, D.caveSign[0] + 40)) { const [x] = D.caveSign; img(art.board, x - 34, 400 - 70, 68, 70); text(D.caveSign[3], x, 356, 15); }
      if (seen(D.guide[0] - 50, D.guide[0] + 50)) { if (!w.guide) glow(D.guide[0], 360, 55, "rgba(255,235,150,.85)", .6 + Math.sin(now / 260) * .25); img(art.board, D.guide[0] - 40, 400 - 80, 80, 82); w.set.forEach((c, i) => text(c, D.guide[0] - 20 + i * 20, 352, 16)); }
      if (seen(D.mural[0] - 60, D.mural[0] + 60)) { if (!w.mural) glow(D.mural[0], 350, 66, "rgba(255,235,150,.85)", .6 + Math.sin(now / 260) * .25); img(art.mural, D.mural[0] - 54, 400 - 84, 108, 86); }
      D.checkpoints.forEach(([x, s], i) => { if (!i || !seen(x - 30, x + 30)) return; const on = w.lit.includes(i); ctx.fillStyle = "#a8744f"; rr(ctx, x - 2, F.groundY(s) - 38, 4, 38, 2); ctx.fill(); ctx.fillStyle = on ? "#ff9fb8" : "#d8d2ea"; ctx.beginPath(); const fl = calm ? 0 : Math.sin(now / 210 + x) * 3; ctx.moveTo(x + 2, F.groundY(s) - 38); ctx.lineTo(x + 24, F.groundY(s) - 32 + fl); ctx.lineTo(x + 2, F.groundY(s) - 24); ctx.fill(); if (on) glow(x, F.groundY(s) - 30, 24, "rgba(255,230,160,.8)"); });
      if (seen(D.machine[0] - 60, D.lamps[2][0] + 60)) {
        if (!w.machine && F.fragments(w) === 3) glow(D.machine[0], 330, 60, "rgba(255,240,170,.95)", .6 + Math.sin(now / 240) * .25);
        img(art.machine[w.machine ? 1 : 0], D.machine[0] - 34, 400 - 80, 68, 80);
        D.lamps.forEach(([x], k) => { img(art.plinth, x - 24, 375, 48, 26); const c = w.set[w.lamp.pedestals[k]]; if (w.machine && w.lamp.placed < 3 && !w.lamp.order.slice(0, w.lamp.placed).includes(c)) symbol(x, 378, c, now, calm); });
        for (let i = 0; i < w.lamp.placed; i++) { const x = D.machine[0] - 14 + i * 14; glow(x, 330, 14, "rgba(255,236,140,.95)"); }
        if (w.lamp.placed) { ctx.strokeStyle = `rgba(255,240,170,${.35 + .15 * Math.sin(now / 200)})`; ctx.lineWidth = 3 * w.lamp.placed; ctx.beginPath(); ctx.moveTo(D.machine[0], 320); ctx.quadraticCurveTo(5900, 40, 6338, 146); ctx.stroke(); }
      }
      w.puzzles.forEach((z, i) => { if (z.got) { return; } z.spots.forEach(g => { if (g.used || !seen(g.x - 40, g.x + 40)) return; const q = surf.find(s => s.n === g.s); if (!q) return; const isWord = z.type === "sign"; symbol(g.x, q.y, isWord ? C.vocab[g.v].reading : g.v, now, calm, isWord); }); });
      F.npcAt(w).forEach(n => { if (seen(n.x - 40, n.x + 40)) npcDraw(w, n, now, calm); });
      w.quests.forEach(q => { const s = F.qStep(q), def = F.questDef(q.id); if (!s) return;
        if (s.type === "collect") q.items.forEach(it => { if (it.got || !seen(it.x - 30, it.x + 30)) return; const y = F.groundY(it.s) - 22 + (calm ? 0 : Math.sin(now / 340 + it.x) * 3); glow(it.x, y, 26, "rgba(190,215,255,.95)"); img(art.anchor, it.x - 11, y - 13, 22, 25); });
        if (s.type === "pick") q.signs.forEach(g => { if (!seen(g.x - 40, g.x + 40)) return; const y = F.groundY(g.s); img(art.board, g.x - 34, y - 70, 68, 70); const value = def.pick === "kana" ? g.v : C.vocab[g.v].reading; text(value, g.x, y - 44, def.pick === "kana" ? 24 : value.length > 3 ? 12 : 16); });
      });
      if (!w.chest || true) { const ch = D.chest; if (seen(ch[0] - 40, ch[0] + 40)) { const f = !w.chest ? 0 : v.chestT > .25 ? 1 : 2, y = F.groundY(ch[1]); img(art.chest[f], ch[0] - 30, y - 56, 60, 58); } }
      w.items.forEach(it => { if (it.got || (it.fly && !w.fly.there) || !seen(it.x - 30, it.x + 30)) return; const q = surf.find(s => s.n === it.s); if (!q) ctx.globalAlpha = .45; const y = (q ? q.y - 30 : it.y) + (calm ? 0 : Math.sin(now / 380 + it.x) * 3); glow(it.x, y, it.kind === "crystal" ? 24 : 32, it.kind === "crystal" ? "rgba(170,225,255,.95)" : "rgba(255,220,180,.95)", .8); const c = it.kind === "crystal" ? art.crystal : it.kind === "scroll" ? art.scroll : art.icons[it.id], size = it.kind === "crystal" ? [19, 24] : it.kind === "scroll" ? [30, 25] : [29, 29]; img(c, it.x - size[0] / 2, y - size[1] / 2, size[0], size[1]); ctx.globalAlpha = 1; });
      w.coins.forEach(c => { if (c.got || !seen(c.x - 20, c.x + 20)) return; const k = calm ? 1 : Math.max(.16, Math.abs(Math.cos(now / 260 + c.x / 40))); ctx.drawImage(art.coin, c.x - 11 * k, c.y - 11 + (calm ? 0 : Math.sin(now / 330 + c.x) * 2), 22 * k, 22); });
      const keycap = (x, y, kind) => { const b = calm ? 0 : Math.sin(now / 260) * 3; ctx.fillStyle = "rgba(255,255,255,.93)"; rr(ctx, x - 15, y - 15 + b, 30, 30, 9); ctx.fill(); ctx.strokeStyle = "#9b89dc"; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = "#4a3d6b"; if (kind === "E") return text("E", x, y + b + 1, 15); const a = kind === "up" ? [-7, 4, 0, -6, 7, 4] : [-4, -7, 6, 0, -4, 7]; ctx.beginPath(); ctx.moveTo(x + a[0], y + b + a[1]); ctx.lineTo(x + a[2], y + b + a[3]); ctx.lineTo(x + a[4], y + b + a[5]); ctx.fill(); };
      if (p.x < 190) keycap(110, 300, "right"); if (p.x > 840 && p.x < 900) keycap(880, 300, "up");
      const nr = F.near(w); if (nr) { const q = surf.find(s => s.n === p.on); if (q) keycap(nr.x, q.y - (nr.type === "symbol" || nr.type === "lamp" ? 90 : 102), "E"); }
      /* Mochi */
      const sheet = art.pig, anim = w.done ? ["win", Math.floor(now / 130) % 4] : v.openT > 0 ? ["open", v.openT > .55 ? 0 : v.openT > .3 ? 1 : 2] : p.cheer > 0 ? ["collect", Math.floor(now / 110) % 3] : !p.on ? [p.vy < 0 ? "jump" : "fall", 0] : p.land > 0 ? ["land", p.land > .08 ? 0 : 1] : Math.abs(p.vx) > 30 ? ["run", Math.floor(v.stride / 17) % 8] : ["idle", Math.floor(now / 300) % 6];
      const [sx, sy, size] = sheet.map[anim[0]][anim[1]], cx = p.x + PW / 2, feet = p.y + PH;
      if (p.on) ell(ctx, cx, feet + 1, 21, 4.6, "rgba(48,42,67,.2)");
      ctx.save(); ctx.translate(cx, feet); ctx.scale(p.face, 1); ctx.drawImage(sheet.img, sx, sy, size, size, -sheet.footX, -sheet.footY, sheet.size, sheet.size); ctx.restore();
      const hold = carried(w); if (hold && !w.done) { const hy = p.y - 24 + (calm ? 0 : Math.sin(now / 300) * 2); glow(cx, hy, 18, "rgba(255,245,200,.9)", .7); img(hold, cx - 11, hy - 11, 22, 22); }
      { const it = w.items.find(i => i.fly), pts = D.butterfly[w.fly.path].pts; if (it && !it.got) { const [gx, gy] = w.fly.there ? [it.x, it.y - 34] : pts[w.fly.i]; if (!v.gold) v.gold = {x: gx, y: gy}; v.gold.x += (gx - v.gold.x) * .045; v.gold.y += (gy - v.gold.y) * .045; const bx = v.gold.x + Math.sin(now / 520) * 14, by = v.gold.y + Math.sin(now / 300) * 6; if (seen(bx - 20, bx + 20)) { glow(bx, by, 24, "rgba(255,220,110,.95)"); img(art.gold[Math.floor(now / 120) % 3], bx - 16, by - 11, 32, 21); } } }
      /* mặt nước phía trước che chân bè, cọc */
      sea(camX - 20, camX + vw + 20, SEA + 8, bottom, t + 700, true);
      if (v.special && !calm) { const k = (now / 5200) % 1; const x = camX + vw * (1.1 - k * 1.3), y = SEA + 14 - Math.sin(Math.min(1, k * 2.4) * Math.PI) * 52; if (k < .42) { ctx.save(); ctx.translate(x, y); ctx.rotate(-.9 + k * 4.2); ell(ctx, 0, 0, 24, 9, "#9fc2e8"); path(ctx, "M-20 0L-34 -9L-30 1L-34 10Z", "#8bb0da"); path(ctx, "M-2 -7L6 -17L10 -6Z", "#8bb0da"); ell(ctx, 13, -2, 1.8, 1.8, "#302A43"); ctx.restore(); } }
      if (!calm) [[380, 150], [1900, 120], [3000, 90], [5200, 100], [6100, 70]].forEach(([x, y], i) => { if (!seen(x - 120, x + 120)) return; const bx = x + Math.sin(now / 1500 + i * 2) * 90, by = y + Math.sin(now / 520 + i) * 14; img(art.birds[Math.floor(now / 160 + i) % 3], bx - 13, by - 8, 26, 16); });
      fx.forEach(q => { ctx.globalAlpha = Math.max(0, Math.min(1, q.life / q.max * 1.6)); if (q.kind === "text") text(q.text, q.x, q.y, q.text.length > 2 ? 20 : 30, "#6c58b8"); else { ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot); ctx.fillStyle = q.color; if (q.kind === "confetti") ctx.fillRect(-3, -5, 6, 10); else { ctx.beginPath(); ctx.moveTo(0, -q.r); ctx.quadraticCurveTo(0, 0, q.r, 0); ctx.quadraticCurveTo(0, 0, 0, q.r); ctx.quadraticCurveTo(0, 0, -q.r, 0); ctx.quadraticCurveTo(0, 0, 0, -q.r); ctx.fill(); } ctx.restore(); } ctx.globalAlpha = 1; });
      if (lit && !calm) { Fx.wave(ctx, 6338, 146, v.winT / 2.2); for (let i = 0; i < 16; i++) { const x = camX + ((i * 137 + now / 30) % (vw + 40)) - 20, y = camY + 60 + ((i * 89) % (vh - 120)) + Math.sin(now / 500 + i) * 14; glow(x, y, 8, "rgba(255,244,170,.95)"); } }
      ctx.restore();
      if (!calm) Fx.front(ctx, w.weather, vw, vh, camX, now, glow);
    };
  }

  /* ================= Phần riêng của khu đảo ================= */
  function start(root) {
    F.save(null);
    const ja = S.settings.islandJa || "auto", last = S.settings.islandLast || {};
    const w = F.create({play: P.play(), set: ja === "starter" ? D.starters.slice() : undefined, word: ja === "starter" ? D.starterWord : undefined, ja, lastSet: last.set, lastWord: last.words, lastQuests: last.quests});
    S.setSetting("islandLast", {set: w.set, words: [w.word].concat(last.words || []).slice(0, 3), quests: w.quests.map(q => q.id)});
    view.play(root, w, true);
  }
  function muralCard(api, ids) {
    api.card(`<p class="eyebrow">Bích họa của di tích</p>${ids.map(id => { const v = C.vocab[id]; return `<div class="lvl-row"><span><b class="jp" lang="ja">${u.esc(v.reading)}</b> <span class="small">${u.esc(v.ro)}</span></span><span class="small">${u.esc(v.vi)}</span><button class="btn small ghost" data-say="${u.esc(v.reading)}">Nghe</button></div>`; }).join("")}<p class="muted small">Xem kỹ rồi giải cơ quan bên phải. Đọc ở đây chỉ tính là được giới thiệu.</p><button class="btn primary" id="frGo">Đã xem</button>`, o => {
      o.querySelectorAll("[data-say]").forEach(b => b.onclick = () => Snd.say(b.dataset.say)); o.querySelector("#frGo").onclick = api.resume; Snd.say(ids.map(id => C.vocab[id].reading).join("、"));
    });
  }
  function handle(e, api) {
    const {world: w, view: v, msg, burst} = api, p = w.p, cx = p.x + PW / 2;
    if (e.type === "secret") { msg("Một hang động! Công tắc đổi được mực nước."); Snd.sfx("secret"); }
    else if (e.type === "switch") { Snd.sfx(e.id === "tide" ? "tide" : "switch"); burst(e.x, p.y, 16, ["#cdf6ff", "#fff", "#ffe9a8"]); msg(e.text, 3400); F.save(w); }
    else if (e.type === "cavesign") { const v2 = e.id && C.vocab[e.id]; Snd.sfx("talk"); if (v2) setTimeout(() => Snd.say(v2.reading), 300); msg(v2 ? `Biển ghi ${v2.reading} (${v2.ro}) – ${v2.vi}, mũi tên chỉ lên: lối lên kho báu.` : "Mũi tên chỉ lên: lối lên kho báu khi nước dâng.", 5200); F.save(w); }
    else if (e.type === "guide") { F.save(w); api.kanaCard("Bảng chữ của chuyến đi", "Lên đường"); }
    else if (e.type === "mural") { F.save(w); muralCard(api, e.words); }
    else if (e.type === "puzzle") { Snd.sfx("lantern"); msg(["Mảnh năng lượng đầu tiên ở vịnh bè.", "Cổng di tích khép kín: chọn đúng ký hiệu để mở.", "Đọc bích họa rồi giải cơ quan chữ."][e.i], 4200); }
    else if (e.type === "letter") { Snd.sfx("stone"); burst(e.x, p.y, 10, ["#ffe9a8", "#fff"]); setTimeout(() => Snd.say(e.ch), 250); msg(`Đúng chữ ${e.ch}. Chọn chữ tiếp theo.`, 2600); F.save(w); }
    else if (e.type === "fragment") { Snd.sfx("ruins"); burst(e.x, p.y, 26, ["#fff3b0", "#fff", "#c9b6ff"]); msg(`Được mảnh năng lượng (${e.count}/3)` + (e.count === 3 ? ". Mang đến cơ quan hải đăng." : "."), 4200); api.dirty(); F.save(w); }
    else if (e.type === "door") { v.doorT = 0; setTimeout(() => Snd.sfx("door"), 350); }
    else if (e.type === "machine") { if (e.missing) msg(`Cơ quan cần đủ ba mảnh năng lượng. Còn thiếu ${e.missing}.`, 4200); else if (e.inserted) { Snd.sfx("ruins"); burst(D.machine[0], 320, 26, ["#fff3b0", "#fff"]); msg("Năng lượng đã vào cơ quan. Giờ thắp đèn bằng chữ Katakana.", 4200); F.save(w); } else if (e.recall) api.focusInput(); else api.speakReq(); }
    else if (e.type === "lamp") { Snd.sfx("bridge"); api.clearInput(); burst(D.machine[0], 300, 30, ["#fff3b0", "#fff", "#ffc1d4"], "star", 210); if (e.part === 3) { v.winT = 0; Snd.sfx("lighthouse"); } msg(e.part === 3 ? "Ngọn hải đăng đã sáng! Đi đến cửa tháp." : `Một nấc đèn sáng lên (${e.part}/3).`); F.save(w); }
    else if (e.type === "item") { if (e.kind === "scroll") e.say = C.vocab[D.collection.scroll.find(q => q[0] === e.id)[1]].reading; return false; }
    else return false;
    return true;
  }
  const view = JP.areaView({
    route: "island", name: "Katakana Island", F, painter, jaKey: "islandJa", ja: JA, start,
    art: () => IA.build(), treasures: () => IA.treasures(), icon: (art, kind, id) => kind === "scroll" ? art.scroll : art.icons[id],
    shelves: {treasure: "Kho báu của biển", scroll: "Cuộn giấy Katakana", badge: "Huy hiệu"}, hidden: kind => kind === "badge" ? "Thắp ngọn hải đăng lần đầu." : "Còn ẩn đâu đó trên đảo.",
    aria: "Hòn đảo Katakana. Điều khiển Mochi tìm ba mảnh năng lượng và thắp lại ngọn hải đăng.", bagLabel: "Mảnh năng lượng đã có",
    bag: w => w.puzzles.map((z, i) => `<i class="${z.got ? "on" : ""}">${z.got ? i + 1 : ""}</i>`).join(""),
    quest: w => w.quests.length ? "Nhiệm vụ phụ: " + w.quests.map(q => q.st.done ? "đã xong" : JP.quest.label(F.questDef(q.id), q.st)).join(" · ") : "",
    hints: {match: "Làm quen: tìm đúng chữ đang hiện và nghe cách đọc.", recog: "Tìm ký hiệu phù hợp.", listen: "Nghe âm rồi tìm ký hiệu.", recall: "Đến cơ quan rồi gõ cách đọc của chữ.", word: "Dùng từ trong bích họa để giải.", apply: "Nghe rồi làm theo."},
    view: w => ({winT: w.lamp.placed === 3 ? 9 : 0, doorT: w.door ? 9 : 0, section: -1, special: w.seed % 3 === 0}),
    tick: (w, v, dt) => { v.doorT += dt * .8; if (w.lamp.placed === 3) v.winT += dt; const i = F.section(w.p.x + PW / 2); if (i !== v.section) { const first = v.section < 0; v.section = i; if (!first) { const el = document.querySelector("#frMsg"); if (el) { el.textContent = D.sections[i][2] + " · " + D.sections[i][1]; el.classList.add("on"); setTimeout(() => { if (el.textContent.endsWith(D.sections[i][1])) el.classList.remove("on"); }, 2600); } } } },
    ambience: w => { Snd.theme("sea"); const x = w.p.x, near = x < 700 ? .5 : x < 2500 ? 1 : x < 3700 ? .35 : x < 4700 ? .75 : .55; /* lúc đang hỏi bằng âm thì sóng nhỏ lại để nghe rõ */ const asking = !!F.request(w, true); Snd.ambience(asking ? near * .25 : near, w.weather === "rain" && !asking); },
    handle, itemName, crystalMsg: "Ngọc vụn: +3 xu khi hoàn thành.", guideMsg: "Hải âu vàng đã đậu bên một món đồ.", chestMsg: "Kho báu trong hang: 15 xu và vỏ sò trang trí!", winMsg: "Mochi đã thắp lại ngọn hải đăng!",
    intro: w => ({eyebrow: `Hòn đảo Katakana · ${D.weatherName[w.weather]}`, html: `<p>Bão phép thuật làm ngọn hải đăng tắt và các ký hiệu Katakana thất lạc. Tìm <b>ba mảnh năng lượng</b> để thắp lại.</p>${w.quests.length ? `<p class="small">Nhiệm vụ phụ (không bắt buộc): <b>${w.quests.map(q => u.esc(F.questDef(q.id).name)).join(", ")}</b></p>` : ""}`}),
    results: (w, e) => ({title: "Hải đăng đã sáng!", again: "Chơi lại (đảo đổi khác)", explore: `Xu nhặt ${F.collected(w)}/${w.coins.length} · Ngọc vụn ${e.crystals || 0} · Thưởng ${e.coins} xu (ví Piggy: ${P.wallet.balance()} xu)${e.first ? " · Thành tựu: Người giữ đèn" : ""}${w.chest ? " · Quà: Vỏ sò cho quán" : ""}`, extra: `<p class="small">Trên đỉnh tháp, Mochi thấy một dãy núi mây phía xa. Manh mối cho chuyến đi sau đã được ghi vào sổ.</p>`}),
    resume: w => `đã có ${F.fragments(w)}/3 mảnh`,
    hero: {title: "Hòn đảo Katakana", ja: "カタカナ アイランド", text: "Đi bè qua vịnh, giải mã di tích, đổi mực nước trong hang và thắp lại ngọn hải đăng.", enter: "Ra đảo", stars: "Sao: thắp lại hải đăng · khám phá kho báu bí mật · làm xong nhiệm vụ phụ. Trả lời sai tiếng Nhật không bị trừ sao.", note: "Người mới bắt đầu với カ メ ラ. Từ vựng được giới thiệu ở bích họa trước khi dùng. Tiếng Nhật trong trò chưa được người bản ngữ rà soát."}
  });
  JP.views.island = view.view;
  JP.islandView = {stop: view.stop, running: view.running, get: view.get, start};
})();
