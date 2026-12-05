/* Hiragana Forest: luật chơi tách khỏi phần vẽ. Chạy, nhảy, nhặt xu không tạo dữ liệu học.
   Bằng chứng học chỉ ghi ở lần chọn đầu tiên của mỗi yêu cầu (đá, cầu), mang mã sự kiện cố định theo lượt chơi nên không ghi trùng. */
JP.forest = (() => {
  const u = JP.u, C = JP.C, S = JP.S, D = JP.data.forest;
  const PW = 30, PH = 44, STEP = 1 / 60, FALL = 560, SAVE = "jp-forest";
  const PLAY = {relax: {label: "Thư giãn", speed: 200, g: 1350, jump: 545, move: 0.75}, normal: {label: "Bình thường", speed: 215, g: 1500, jump: 565, move: 1}, hard: {label: "Thử thách", speed: 235, g: 1600, jump: 580, move: 1.15}};
  const COYOTE = 0.11, BUFFER = 0.13, ACC = 1700, FRIC = 2100, BOUNCE = 780;
  const kana = ch => C.kana[ch];
  const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ----- Chọn ba chữ: người mới dùng あ い う; người đã học ưu tiên chữ đến hạn, hay sai, dễ nhầm ----- */
  function chooseSet(rnd = Math.random) {
    const basic = C.kanaList.filter(k => k.script === "hira" && k.group !== "ext" && k.group !== "yoon" && k.ch.length === 1);
    const have = basic.filter(k => JP.srs.card(k.id));
    if (have.length < 3) return D.starters.slice();
    const idx = JP.GC.skillIndex(), weak = shuffle(have.filter(k => JP.GC.tier(k.id, idx) <= 1), rnd), rest = shuffle(have.filter(k => !weak.includes(k)), rnd);
    const pals = weak.flatMap(k => C.confusables.filter(g => g.chars.includes(k.ch)).flatMap(g => g.chars)).map(kana).filter(k => k && have.includes(k));
    const out = [];
    weak.slice(0, 2).concat(pals, rest, weak).forEach(k => { if (out.length < 3 && !out.some(x => kana(x).ro === k.ro)) out.push(k.ch); });
    return out;
  }
  const familiar = ch => JP.memory.item(kana(ch).id).level >= 2;

  /* ----- Tạo lượt chơi ----- */
  function create(o = {}) {
    const seed = o.seed || 1 + Math.floor(Math.random() * 2147483000), rnd = seeded(seed);
    const set = o.set || chooseSet(rnd), targets = shuffle(set, rnd), play = PLAY[o.play] ? o.play : "normal";
    const zones = D.zones.map((z, i) => {
      const spots = shuffle(z.spots, rnd).slice(0, 3), chars = shuffle(set, rnd);
      return {id: z.id, target: targets[i], stones: spots.map(([s, x], k) => ({s, x, ch: chars[k]})), got: false, tried: false, wrong: 0, seen: false, hint: false};
    });
    const coins = D.coins.flat().concat(D.coinsAlt.flatMap(a => a[Math.floor(rnd() * a.length)])).map(([x, y]) => ({x, y, got: false}));
    const run = "f" + seed.toString(36) + "-" + (o.stamp || Date.now().toString(36));
    const cp = D.checkpoints[0];
    return {v: 1, run, seed, set, play, assist: play === "relax", zones, coins, chest: false, secret: false, cp: 0, lit: [0],
      bridge: {order: shuffle(set, rnd), plinths: shuffle([0, 1, 2], rnd), placed: 0, tried: -1, hint: false}, tablet: false,
      stats: {falls: 0, fallsHere: 0, wrong: 0, time: 0}, t: 0, done: false, rewarded: false, results: [],
      p: {x: cp[0], y: groundY(cp[1]) - PH, vx: 0, vy: 0, face: 1, on: cp[1], coyote: 0, buffer: 0, land: 0, cheer: 0}};
  }
  const groundY = name => (D.ground.find(g => g[0] === name) || D.plats.find(p => p[0] === name) || [])[name[0] === "g" ? 3 : 2];

  /* ----- Bề mặt tại một thời điểm ----- */
  const wide = w => (w.assist ? 26 : 0);
  function moverAt(w, m, t) {
    const [name, x, y, width, dx, dy, T, phase] = m, period = T / (PLAY[w.play].move * (w.assist ? 0.75 : 1)), k = 0.5 - 0.5 * Math.cos(2 * Math.PI * (t / period + phase));
    return {n: name, x0: x + dx * k - wide(w) / 2, x1: x + dx * k + width + wide(w) / 2, y: y + dy * k, kind: "mover"};
  }
  function surfaces(w, t = w.t) {
    const list = D.ground.map(([n, x0, x1, y]) => ({n, x0, x1, y, solid: true, kind: "ground"}))
      .concat(D.plats.map(([n, x, y, width, kind, hidden]) => ({n, x0: x - wide(w) / 2, x1: x + width + wide(w) / 2, y, kind, hidden: !!hidden})))
      .concat(D.movers.map(m => moverAt(w, m, t)));
    if (w.bridge.placed) { const b = D.bridge, len = (b.x1 - b.x0) / b.parts; list.push({n: "bridge", x0: b.x0 - 6, x1: b.x0 + len * w.bridge.placed + (w.bridge.placed === b.parts ? 6 : 0), y: D.base, solid: false, kind: "light"}); }
    return list;
  }

  /* ----- Vật lý một bước (dùng cả cho dự đoán khi chơi tự động) ----- */
  function move(w, p, input, t, dt = STEP) {
    const cfg = PLAY[w.play], ev = [];
    const now = surfaces(w, t + dt);
    if (p.on) { const before = surfaces(w, t).find(s => s.n === p.on), after = now.find(s => s.n === p.on); if (before && after && after.kind === "mover") { p.x += after.x0 - before.x0; p.y += after.y - before.y; } }
    const want = ((input.right ? 1 : 0) - (input.left ? 1 : 0)) * cfg.speed;
    if (want) { p.vx += Math.sign(want - p.vx) * Math.min(Math.abs(want - p.vx), ACC * dt); p.face = want > 0 ? 1 : -1; }
    else p.vx -= Math.sign(p.vx) * Math.min(Math.abs(p.vx), (p.on ? FRIC : FRIC * 0.45) * dt);
    p.coyote = p.on ? COYOTE : Math.max(0, p.coyote - dt);
    p.buffer = input.jump ? BUFFER : Math.max(0, p.buffer - dt);
    if (p.buffer > 0 && p.coyote > 0) { p.vy = -cfg.jump; p.on = ""; p.coyote = 0; p.buffer = 0; p.cut = false; ev.push({type: "jump"}); }
    if (input.held === false && p.vy < -180 && !p.cut && !p.bounced) { p.vy *= 0.55; p.cut = true; } /* thả sớm thì nhảy thấp */
    p.vy = Math.min(900, p.vy + cfg.g * dt);
    let x = Math.max(0, Math.min(D.width - PW, p.x + p.vx * dt));
    /* tường: không đi xuyên sườn bậc đất cao */
    for (const s of now) if (s.solid && p.y + PH > s.y + 8 && x + PW > s.x0 && x < s.x1 && (p.x + PW <= s.x0 + 1 || p.x >= s.x1 - 1)) { x = p.x + PW <= s.x0 + 1 ? s.x0 - PW : s.x1; p.vx = 0; }
    p.x = x;
    const foot = p.y + PH; p.y += p.vy * dt; const was = p.on; p.on = "";
    if (p.vy >= 0) {
      let best = null;
      for (const s of now) { const slack = s.kind === "mover" ? 10 : 0.5; if (p.x + PW > s.x0 + 3 && p.x < s.x1 - 3 && foot <= s.y + slack && p.y + PH >= s.y - 0.01 && (!best || s.y < best.y)) best = s; }
      if (best) { p.y = best.y - PH; const hard = p.vy > 300; p.vy = 0; p.on = best.n; p.bounced = false; if (!was) { p.land = hard ? 0.16 : 0.08; ev.push({type: "land", hard}); } }
    }
    if (p.on) { const m = D.mushrooms.find(([mx, my]) => Math.abs(p.x + PW / 2 - mx) < 26 && Math.abs(p.y + PH - my) < 2); if (m) { p.vy = -BOUNCE; p.on = ""; p.coyote = 0; p.bounced = true; ev.push({type: "bounce"}); } }
    p.land = Math.max(0, p.land - dt); p.cheer = Math.max(0, p.cheer - dt);
    return ev;
  }

  function step(w, input, dt = STEP) {
    if (w.done) return [];
    const p = w.p, ev = move(w, p, input, w.t, dt); w.t += dt; w.stats.time += dt;
    const cx = p.x + PW / 2, cy = p.y + PH / 2;
    w.coins.forEach(c => { if (!c.got && Math.abs(c.x - cx) < 26 && Math.abs(c.y - cy) < 32) { c.got = true; ev.push({type: "coin", x: c.x, y: c.y}); } });
    D.checkpoints.forEach(([x, s], i) => { if (i !== 1 && !w.lit.includes(i) && p.on === s && cx > x - 20) { w.lit.push(i); w.cp = i; w.stats.fallsHere = 0; ev.push({type: "checkpoint", i}); } });
    w.zones.forEach((z, i) => { if (!z.seen && !z.got && cx > D.zones[i].from && cx < D.zones[i].from + 700) { z.seen = true; ev.push({type: "zone", i}); } });
    const [wx0, wx1] = D.waterfall; if (!w.secret && ((cx > wx0 && cx < wx1 && p.y + PH < 395) || String(p.on).startsWith("s"))) { w.secret = true; ev.push({type: "secret"}); }
    if (p.y > FALL) {
      const [x, s] = D.checkpoints[w.cp]; Object.assign(p, {x, y: groundY(s) - PH, vx: 0, vy: 0, on: s});
      w.stats.falls++; w.stats.fallsHere++; ev.push({type: "respawn"});
      if (w.stats.fallsHere >= 3 && !w.assist) ev.push({type: "offer-assist"});
    }
    if (w.bridge.placed === D.bridge.parts && p.on === D.goal[1] && cx > D.goal[0] - 20) ev.push(...finish(w));
    return ev;
  }

  /* ----- Yêu cầu hiện tại: người chưa quen được nghe và xem romaji; đã quen thì chỉ nghe (nếu máy có giọng) ----- */
  const soundOnly = (w, ch, voice) => !!voice && (w.ja === "listen" || familiar(ch));
  function request(w, voice) {
    const cx = w.p.x + PW / 2, make = (ch, hint, label) => ({ch, say: ch, ro: !soundOnly(w, ch, voice) || !!hint, glyph: !!hint, label});
    const here = D.zones.reduce((a, z, i) => cx >= z.from - 20 ? i : a, -1);
    if (cx > D.altar[0] - 260 && w.zones.every(z => z.got) && w.bridge.placed < 3) return Object.assign(make(w.bridge.order[w.bridge.placed], w.bridge.hint, "Cầu ánh sáng"), {bridge: true});
    const z = here >= 0 && !w.zones[here].got ? w.zones[here] : null;
    return z && z.seen ? Object.assign(make(z.target, z.hint, "Đá ngôn ngữ " + (here + 1)), {zone: here}) : null;
  }

  /* ----- Tương tác: chỉ khi đứng gần và chủ động bấm ----- */
  function near(w) {
    const p = w.p; if (w.done || !p.on) return null;
    const cx = p.x + PW / 2, at = (x, s, r = 38) => p.on === s && Math.abs(cx - x) < r;
    if (at(D.tablet[0], D.tablet[1])) return {type: "tablet", label: "Đọc bia đá", x: D.tablet[0]};
    if (!w.lit.includes(1) && at(D.checkpoints[1][0], D.checkpoints[1][1])) return {type: "lantern", label: "Thắp đèn", x: D.checkpoints[1][0]};
    for (let i = 0; i < w.zones.length; i++) { const z = w.zones[i]; if (z.got) continue; const k = z.stones.findIndex(s => at(s.x, s.s, 34)); if (k >= 0) return {type: "stone", label: "Chọn viên đá", zone: i, k, x: z.stones[k].x}; }
    if (!w.chest && at(D.chest[0], D.chest[1])) return {type: "chest", label: "Mở rương", x: D.chest[0]};
    if (w.bridge.placed < 3 && w.zones.every(z => z.got)) { const k = D.plinths.findIndex(([x, s]) => at(x, s, 30)); if (k >= 0 && !w.bridge.order.slice(0, w.bridge.placed).includes(w.set[w.bridge.plinths[k]])) return {type: "plinth", label: "Đặt viên đá này", k, x: D.plinths[k][0]}; }
    if (w.bridge.placed < 3 && at(D.altar[0], D.altar[1])) return {type: "altar", label: "Nghe bàn đá", x: D.altar[0]};
    return null;
  }
  /* Ghi một bằng chứng; mã sự kiện cố định nên tải lại, đồng bộ không nhân đôi */
  function evidence(w, slot, target, picked, ok, o) {
    const eid = "forest-" + w.run + "-" + slot; if (S.events.some(e => e.eid === eid)) return;
    const k = kana(target);
    S.answer(k.id, ok, o.sound ? "listen" : "recog", "game:forest", Object.assign({eid, mode: "recog", how: "recog", game: "forest", hint: !!o.hint},
      ok ? null : {m: {ask: o.sound ? "Nghe âm rồi tìm chữ" : "Tìm chữ đọc là " + k.ro, show: k.ro, picked, correct: target, why: target + " đọc là " + k.ro, kind: "mc"}}));
    w.results.push({ch: target, ok, hint: !!o.hint, sound: !!o.sound});
  }
  function expose(w) {
    w.set.forEach(ch => { const k = kana(ch), eid = "forest-" + w.run + "-x" + k.id; if (!S.events.some(e => e.eid === eid)) S.log({act: "expose", item: k.id, eid, src: "game:forest"}); if (!familiar(ch)) JP.srs.introduce(k.id); });
  }
  function act(w, voice) {
    const n = near(w); if (!n) return [];
    if (n.type === "tablet") { w.tablet = true; expose(w); return [{type: "tablet"}]; }
    if (n.type === "lantern") { w.lit.push(1); w.cp = 1; return [{type: "checkpoint", i: 1}]; }
    if (n.type === "stone") {
      const z = w.zones[n.zone], pick = z.stones[n.k].ch, ok = pick === z.target, sound = soundOnly(w, z.target, voice);
      if (!z.tried) { z.tried = true; evidence(w, "z" + n.zone, z.target, pick, ok, {sound, hint: z.hint}); }
      if (!ok) { z.wrong++; w.stats.wrong++; if (z.wrong >= 2 || w.play === "relax") z.hint = true; return [{type: "wrong", picked: pick, target: z.target}]; }
      z.got = true; w.p.cheer = 0.9; return [{type: "stone", ch: pick, zone: n.zone, x: n.x, count: w.zones.filter(q => q.got).length}];
    }
    if (n.type === "chest") { w.chest = true; w.p.cheer = 1; return [{type: "chest", x: n.x}]; }
    if (n.type === "altar") return [{type: "altar", missing: w.zones.filter(z => !z.got).length}];
    const b = w.bridge, target = b.order[b.placed], pick = w.set[b.plinths[n.k]], ok = pick === target;
    if (b.tried < b.placed) { b.tried = b.placed; evidence(w, "b" + b.placed, target, pick, ok, {sound: soundOnly(w, target, voice), hint: b.hint}); }
    if (!ok) { b.wrong = (b.wrong || 0) + 1; w.stats.wrong++; if (b.wrong >= 2 || w.play === "relax") b.hint = true; return [{type: "wrong", picked: pick, target}]; }
    b.placed++; b.wrong = 0; b.hint = false; w.p.cheer = 0.7;
    return [{type: "bridge", part: b.placed, ch: pick}];
  }

  /* ----- Hoàn thành và phần thưởng: dùng chung ví xu Piggy World, cộng đúng một lần cho mỗi lượt ----- */
  const collected = w => w.coins.filter(c => c.got).length;
  const stars = w => w.stats.wrong === 0 ? 3 : w.stats.wrong <= 2 ? 2 : 1;
  function reward(w) {
    const eid = "forest-" + w.run + "-done", before = S.events.filter(e => e.act === "play" && e.item === "forest:run");
    const coins = collected(w) + 10 + (w.chest ? 15 : 0), first = !before.length;
    if (S.events.some(e => e.eid === eid)) return {coins, first: false, again: true};
    S.log({act: "play", item: "forest:run", eid, score: stars(w), total: 3, coins, chest: w.chest});
    const wallet = S.settings.cafe || {coins: 0, own: []};
    S.setSetting("cafe", {coins: (wallet.coins || 0) + coins, own: w.chest && !(wallet.own || []).includes("bloom") ? (wallet.own || []).concat("bloom") : wallet.own || []});
    return {coins, first};
  }
  function finish(w) { if (w.done) return []; w.done = true; const r = reward(w); w.rewarded = true; return [Object.assign({type: "win", stars: stars(w)}, r)]; }

  /* ----- Lưu: giữ điểm hồi sinh, đồ đã nhặt, rương, cầu. Vào lại đứng ở điểm hồi sinh gần nhất ----- */
  const save = w => { try { if (w && !w.done) localStorage.setItem(SAVE, JSON.stringify(w)); else localStorage.removeItem(SAVE); } catch (e) {} };
  function load() {
    try {
      const w = JSON.parse(localStorage.getItem(SAVE));
      if (!w || w.v !== 1 || !PLAY[w.play] || !Array.isArray(w.zones) || w.zones.length !== 3 || !w.set.every(kana) || !D.checkpoints[w.cp] || !Array.isArray(w.coins)) return null;
      const [x, s] = D.checkpoints[w.cp]; Object.assign(w.p, {x, y: groundY(s) - PH, vx: 0, vy: 0, on: s, buffer: 0, coyote: 0});
      return w;
    } catch (e) { return null; }
  }
  const best = () => S.events.filter(e => e.act === "play" && e.item === "forest:run").reduce((a, e) => Math.max(a, e.score || 0), 0);

  /* ----- Chơi tự động (kiểm thử, quay video): chỉ dùng đúng các nút như người chơi ----- */
  const surfaceOf = (w, n) => surfaces(w).find(s => s.n === n);
  function path(from, to) {
    const seen = {[from]: null}, q = [from];
    while (q.length) { const a = q.shift(); for (const b of D.links[a] || []) if (!(b in seen) && !(b === "bridge")) { seen[b] = a; q.push(b); } }
    if (!(to in seen)) return null; const out = []; for (let n = to; n !== from; n = seen[n]) out.unshift(n); return out;
  }
  /* Nếu bấm (hoặc không bấm) nhảy ngay bây giờ và giữ hướng, có đáp xuống bề mặt đích không */
  function lands(w, dir, jump, goal) {
    const p = Object.assign({}, w.p); let t = w.t;
    for (let i = 0; i < 110; i++) {
      const s = surfaces(w, t).find(q => q.n === goal), mid = (s.x0 + s.x1) / 2, c = p.x + PW / 2;
      const d = dir > 0 ? (c < mid + 8 ? 1 : 0) : (c > mid - 8 ? -1 : 0);
      move(w, p, {right: d > 0, left: d < 0, jump: jump && i === 0, held: true}, t, STEP); t += STEP;
      if (p.on === goal && !(!jump && i === 0)) return i + 1;
      if (i > 3 && p.on && p.on !== goal && p.on !== w.p.on) return 0;
      if (p.y > FALL) return 0;
    }
    return 0;
  }
  function pilot(w, goal) {
    const s = surfaceOf(w, goal), p = w.p, c = p.x + PW / 2, mid = (s.x0 + s.x1) / 2, dir = mid >= c ? 1 : -1;
    const input = {left: false, right: false, jump: false, held: true};
    if (!p.on) { if (Math.abs(mid - c) > 8 && !w.dropping) input[mid > c ? "right" : "left"] = true; return input; }
    w.dropping = false;
    const under = surfaceOf(w, p.on);
    /* đích nằm ngay bên dưới: bước hẳn ra khỏi mép phía còn đất, không nhảy */
    if (s.y > under.y + 10 && s.x0 < under.x1 - 3 && s.x1 > under.x0 + 3) { const left = s.x0 < under.x0 - 8 && (s.x1 <= under.x1 + 8 || c - under.x0 < under.x1 - c); input[left ? "left" : "right"] = true; w.dropping = true; return input; }
    if (lands(w, dir, true, goal)) { input.jump = true; input[dir > 0 ? "right" : "left"] = true; return input; }
    if (lands(w, dir, false, goal)) { input[dir > 0 ? "right" : "left"] = true; return input; }
    if (lands(w, -dir, true, goal)) { input.jump = true; input[dir > 0 ? "left" : "right"] = true; return input; }
    const here = under, edge = dir > 0 ? here.x1 - 16 : here.x0 + 16;
    const stand = here.kind === "mover" ? (here.x0 + here.x1) / 2 : Math.max(here.x0 + 16, Math.min(here.x1 - 16, edge - dir * (s.y < here.y - 20 ? 30 : 0)));
    /* chưa nhảy tới được: tiến dần về mép; đứng chờ bệ di chuyển, hoặc lùi lại lấy đà */
    if (w.back > 0) { w.back--; input[dir > 0 ? "left" : "right"] = true; if (!w.back) w.charge = 40; return input; }
    if (w.charge > 0) { w.charge--; if (dir > 0 ? c < here.x1 - 16 : c > here.x0 + 16) input[dir > 0 ? "right" : "left"] = true; else w.charge = 0; return input; }
    if (Math.abs(stand - c) > 10) input[stand > c ? "right" : "left"] = true;
    else if (here.kind !== "mover" && s.kind !== "mover" && (w.wait = (w.wait || 0) + 1) > 40) { w.wait = 0; w.back = 17; }
    return input;
  }
  /* Đi tới x trên bề mặt đích; trả về nút cần bấm ở khung này, hoặc null khi đã tới */
  function travel(w, target, x) {
    const p = w.p;
    if (p.on === target) { const c = p.x + PW / 2; if (Math.abs(c - x) < 12 && Math.abs(p.vx) < 60) return null; const slow = Math.abs(c - x) < 45 && Math.abs(p.vx) > 90; return {right: !slow && x > c + 6, left: !slow && x < c - 6, jump: false, held: true}; }
    if (p.on && (!w.hop || p.on !== w.from)) { const r = path(p.on, target); if (r && r.length) w.hop = r[0]; else if (p.on === "bridge") w.hop = target; w.from = p.on; }
    if (w.bridge.placed === D.bridge.parts && (target === D.goal[1] || p.on === "bridge")) return {right: true, left: false, jump: false, held: true};
    if (!w.hop) return {right: x > p.x, left: x < p.x, jump: false, held: true};
    return pilot(w, w.hop);
  }
  /* Kế hoạch chơi trọn lượt: [bề mặt, x, hành động] */
  function plan(w, o = {}) {
    const steps = [["g0", D.tablet[0], "act"], ["g1", D.checkpoints[1][0], "act"]];
    w.zones.forEach((z, i) => { if (o.wrongFirst && i === 0) { const bad = z.stones.find(s => s.ch !== z.target); steps.push([bad.s, bad.x, "act"]); } const s = z.stones.find(q => q.ch === z.target); steps.push([s.s, s.x, "act"]); if (i === 1 && o.secret !== false) steps.push(["s4", D.chest[0], "act"], ["g3", 3860, ""]); });
    w.bridge.order.forEach(ch => { const k = w.bridge.plinths.findIndex(i => w.set[i] === ch); steps.push(["g6", D.plinths[k][0], "act"]); });
    steps.push(["g7", D.goal[0] + 30, ""]);
    return steps;
  }

  return {PW, PH, STEP, PLAY, D, create, chooseSet, familiar, surfaces, moverAt, move, step, request, near, act, collected, stars, reward, save, load, best, path, lands, travel, plan, groundY};
})();
