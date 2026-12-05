/* Âm thanh Hiragana Forest: nhạc nền, tiếng rừng, hiệu ứng được tổng hợp bằng Web Audio (không tải tệp).
   Giọng đọc tiếng Nhật: tệp thu âm nếu app có, nếu không thì giọng máy của thiết bị. Đang đọc thì nhạc tự nhỏ lại. */
JP.forestAudio = (() => {
  const S = JP.S;
  const DEF = {music: 0.45, sfx: 0.7, voice: 1};
  const vol = () => Object.assign({}, DEF, S.settings.forestVol || {});
  const setVol = (k, v) => { S.setSetting("forestVol", Object.assign(vol(), {[k]: v})); apply(); };
  let ctx = null, buses = null, timer = null, step = 0, next = 0, duck = 1, speakId = 0;
  const st = {ducked: false, lastSpoken: "", events: 0};

  function apply() { if (!buses) return; const v = vol(), t = ctx.currentTime; buses.music.gain.setTargetAtTime(v.music * 0.5 * duck, t, 0.08); buses.sfx.gain.setTargetAtTime(v.sfx * 0.6, t, 0.02); }
  /* Gọi sau một thao tác của người chơi (trình duyệt chỉ cho phát âm khi đó) */
  function unlock() {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    if (!ctx) { try { ctx = new AC(); } catch (e) { return false; } buses = {music: ctx.createGain(), sfx: ctx.createGain()}; buses.music.connect(ctx.destination); buses.sfx.connect(ctx.destination); apply(); }
    if (ctx.state === "suspended") ctx.resume();
    if (!timer) { next = ctx.currentTime + 0.1; timer = setInterval(schedule, 120); }
    return true;
  }
  function tone(bus, freq, at, dur, o = {}) {
    const osc = ctx.createOscillator(), g = ctx.createGain(); osc.type = o.type || "sine"; osc.frequency.setValueAtTime(freq, at);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, at + dur);
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(o.gain || 0.2, at + (o.attack || 0.012)); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    osc.connect(g); g.connect(bus); osc.start(at); osc.stop(at + dur + 0.05);
  }
  /* Nhạc rừng: giai điệu ngũ cung nhẹ trên nền hợp âm, thỉnh thoảng có tiếng chim */
  const N = {D3: 146.8, G3: 196, A3: 220, B3: 246.9, D4: 293.7, E4: 329.6, Fs4: 370, A4: 440, B4: 493.9, D5: 587.3, E5: 659.3, Fs5: 740};
  const CHORDS = [[N.D3, N.A3, N.D4], [N.G3, N.B3, N.D4], [N.A3, N.E4, N.A4], [N.G3, N.D4, N.B4]];
  const TUNE = [N.D5, 0, N.A4, N.B4, N.D5, 0, N.E5, 0, N.D5, N.B4, N.A4, 0, N.Fs4, 0, N.A4, 0, N.B4, 0, N.D5, N.E5, N.Fs5, 0, N.E5, N.D5, N.B4, 0, N.A4, 0, N.E4, N.Fs4, N.A4, 0];
  function schedule() {
    if (!ctx || ctx.state !== "running") return;
    while (next < ctx.currentTime + 0.4) {
      const i = step % TUNE.length;
      if (i % 8 === 0) CHORDS[Math.floor(i / 8)].forEach(f => tone(buses.music, f, next, 2.5, {type: "triangle", gain: 0.07, attack: 0.5}));
      if (TUNE[i]) tone(buses.music, TUNE[i], next, 0.55, {gain: 0.11});
      if (step % 23 === 11) { const f = 1800 + (step % 5) * 260; [0, 0.11, 0.2].forEach((d, k) => tone(buses.music, f + k * 150, next + d, 0.08, {to: f * 1.35, gain: 0.05})); }
      step++; next += 0.3;
    }
  }
  const SFX = {
    jump: t => tone(buses.sfx, 330, t, 0.16, {type: "triangle", to: 620, gain: 0.18}),
    land: t => tone(buses.sfx, 140, t, 0.09, {to: 70, gain: 0.22}),
    bounce: t => { tone(buses.sfx, 220, t, 0.3, {type: "triangle", to: 880, gain: 0.22}); },
    coin: t => { tone(buses.sfx, 988, t, 0.09, {type: "square", gain: 0.07}); tone(buses.sfx, 1319, t + 0.07, 0.18, {type: "square", gain: 0.07}); },
    stone: t => [523, 659, 784, 1047].forEach((f, i) => tone(buses.sfx, f, t + i * 0.09, 0.5, {gain: 0.16})),
    wrong: t => { tone(buses.sfx, 330, t, 0.18, {gain: 0.12}); tone(buses.sfx, 294, t + 0.15, 0.25, {gain: 0.12}); },
    chest: t => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(buses.sfx, f, t + i * 0.07, 0.4, {type: "triangle", gain: 0.13})),
    lantern: t => [659, 988].forEach((f, i) => tone(buses.sfx, f, t + i * 0.1, 0.5, {gain: 0.13})),
    bridge: t => { [262, 330, 392, 523, 659].forEach((f, i) => tone(buses.sfx, f, t + i * 0.12, 0.9, {gain: 0.13, attack: 0.05})); tone(buses.sfx, 600, t, 1.1, {to: 2400, gain: 0.05}); },
    splash: t => tone(buses.sfx, 500, t, 0.35, {to: 90, type: "sawtooth", gain: 0.09}),
    win: t => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(buses.sfx, f, t + i * 0.13, 0.5, {type: "triangle", gain: 0.16}))
  };
  const sfx = name => { st.events++; if (ctx && ctx.state === "running" && SFX[name]) SFX[name](ctx.currentTime); };
  function setDuck(on) { st.ducked = on; duck = on ? 0.18 : 1; apply(); }
  /* Đọc tiếng Nhật, nhạc nền nhỏ lại cho tới khi đọc xong */
  function say(text, rate = 0.85) {
    st.lastSpoken = text; const v = vol().voice; if (!v) return false;
    const mine = ++speakId, done = () => { if (mine === speakId) setDuck(false); };
    const rec = JP.speech.recorded(text);
    if (rec) { setDuck(true); const a = new Audio(rec.file); a.volume = v; a.onended = a.onerror = done; a.play().catch(done); setTimeout(done, 3000); return true; }
    if (!("speechSynthesis" in window) || !JP.speech.status().ok) return false;
    const list = JP.speech.voices(), picked = list.find(x => x.voiceURI === S.settings.voice) || list.slice().sort((a, b) => JP.speech.score(b) - JP.speech.score(a))[0];
    const utter = new SpeechSynthesisUtterance(text); utter.lang = "ja-JP"; if (picked) utter.voice = picked; utter.volume = v; utter.rate = rate; utter.onend = utter.onerror = done;
    setDuck(true); speechSynthesis.cancel(); speechSynthesis.speak(utter); setTimeout(done, 4000); return true;
  }
  const voiceOk = () => vol().voice > 0 && JP.speech.status().ok;
  const pause = () => { if (ctx && ctx.state === "running") ctx.suspend(); if ("speechSynthesis" in window) speechSynthesis.cancel(); };
  function stop() { clearInterval(timer); timer = null; if ("speechSynthesis" in window) speechSynthesis.cancel(); if (ctx) { ctx.close().catch(() => {}); ctx = null; buses = null; } duck = 1; st.ducked = false; }
  return {unlock, sfx, say, voiceOk, vol, setVol, pause, stop, state: st, running: () => !!ctx};
})();
