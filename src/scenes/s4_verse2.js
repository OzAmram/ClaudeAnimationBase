// s4_verse2.js: shots O–V (92.67 – 126.5): the Capitol. Sleeping Congress, hard hats, the quill, the giant takes
// control, the mortarboard, one-two-three, PAUSE, and the alignment (outside, on Mega-Clawd's head).
(() => {
  const FY = 760, DESKS = [520, 800, 1080, 1360, 1640];
  const SU = 17;
  // a row of Congress Clawds behind their desks. f(i) returns per-member overrides.
  function congress(t, f = () => ({}), o = {}) {
    DESKS.forEach((x, i) => {
      const ov = f(i) || {};
      if (!ov.hidden) trouper(x + (ov.dx || 0), FY - 20 + (ov.dyPx || 0), ov.u || SU, 'suit', { ...ov, boilKey: 'cg' + i });
      desk(x, FY + 40, 210, 120, { grey: o.grey });
    });
  }
  const zzz = (t, i) => ({ ...feel('sleepy', t + i * .7), seed: i * 3 });

  // ---------- O: "Congress, are you hearing us too?" ----------
  function shotO(t, lt, dur) {
    camBegin(980, 500, 1.02 + .02 * lt);
    capitol(t, { floorY: FY });
    congress(t, i => zzz(t, i));
    // Lead at the podium with a megaphone, shouting; nothing stirs
    boilSeed('podium'); paint(rectPts(150, FY - 170, 220, 210, 3), { wash: '#8A5A3A', fill: '#6A4028', fillOp: 70, ink: PAL.ink, sw: .9 });
    const lm = emotions(t, [[92.6, 'determined'], [95.5, 'angry', { emote: 'anger' }]], { take: .8 });
    lead(260, FY - 150, 20, { ...lm, view: 'q', aR: .2 + .1 * pulse(t, 4), armR: PROP.megaphone, dy: lm.dy });
    const shout = [92.68, 94.26, 96.1].reduce((m, s) => t > s ? t - s : m, -1);
    if (shout >= 0 && shout < 1.2) for (let k = 0; k < 3; k++) { boilSeed('shout' + k); const ph = frac(shout * 2 + k / 3), r = 60 + ph * 260; const arc = []; for (let j = 0; j <= 8; j++) { const a = -.5 + j / 8; arc.push([480 + Math.cos(a) * r, FY - 260 + Math.sin(a) * r]); } inkLine(arc, 1.4 * (1 - ph), PAL.ink, 'ink', .5); }
    camEnd();
    if (lt < .6) iris(960, 420, lerp(0, 1500, easeIn(lt / .6)));
  }

  // ---------- P: "Congress, there's a job here for you": hard hats, pop pop pop ----------
  function shotP(t, lt, dur) {
    const drops = [97.0, 97.48, 97.96, 98.44, 98.92];
    camBegin(1000, 500, 1.06);
    capitol(t, { floorY: FY });
    congress(t, i => {
      const land = drops[i] + .32, on = t > land;
      return on ? { ...emotions(t, [[land - 1, 'sleepy'], [land, 'surprised'], [land + .6, 'neutral', { lookX: 1 }]]), hat: 'hard' } : zzz(t, i);
    });
    // the construction Clawd tosses hats from the right
    const tossing = drops.filter(d => t > d - .25 && t < d + .1).length > 0;
    const pose = poseAt(t, [[95, 'hip'], ...drops.flatMap(d => [[d - .2, { L: [-5.4, -3.6], R: [6, -12.6], eL: 1, eR: 1, rot: -.08, sq: -.04, dy: 0 }], [d, { L: [-5.4, -3.6], R: [-6.5, -9], eL: 1, eR: 1, rot: .12, sq: .04, dy: 0 }]])], .1);
    trouper(1840, FY, 22, 'hard', { ...feel('happy', t), emote: null, pose, flip: false, stacheWig: twitch(t, drops), boilKey: 'hardP' });
    drops.forEach((d, i) => {
      if (t < d || t > d + .32) return;
      const k = seg(t, d, d + .32), p = arcPt([1840 - 6 * 22, FY - 11 * 22], [DESKS[i], FY - 20 - 8 * SU], 220, k);
      push(); translate(p[0], p[1] + 8 * SU); rotate(k * TAU); boilSeed('hatfly' + i); hat(SU, 'hard', .8); pop();
    });
    camEnd();
  }

  // ---------- Q: "Congress, write a rule or two": the quill ----------
  function shotQ(t, lt, dur) {
    camBegin(960, 560, 1.75);
    capitol(t, { floorY: FY });
    const r1 = [100.8, 101.7], r2 = [102.28, 102.64];
    // the scroll on the desk with painted squiggles (rules), each ticked
    boilSeed('scroll');
    paint(rectPts(1000, FY - 70, 330, 220, 3), { wash: '#FFF5E2', fill: '#E8D8B0', fillOp: 60, ink: PAL.ink, sw: .8 });
    const squig = (y, k, key) => { if (k <= 0) return; boilSeed('sq' + key); const pts = []; const n = Math.max(2, Math.round(16 * k)); for (let i = 0; i < n; i++) pts.push([1040 + i * 13, y + Math.sin(i * 1.7) * 9 + (hash(i) - .5) * 6]); inkLine(pts, .9, PAL.ink, 'ink', .6); };
    squig(FY - 20, seg(t, r1[0], r1[1]), 'a'); squig(FY + 40, seg(t, r2[0], r2[1] - .05), 'b');
    const tick = (x, y, k) => { if (k > 0) { boilSeed('tick' + y); inkLine([[x, y], [x + 14 * k, y + 14 * k], ...(k > .5 ? [[x + 14 + 30 * (k - .5) * 2, y + 14 - 34 * (k - .5) * 2]] : [])], 2.2, '#3E9C58', 'ink', 0); } };
    tick(1270, FY - 30, seg(t, 101.92, 102.1)); tick(1270, FY + 30, seg(t, 102.64, 102.8));
    desk(1050, FY + 190, 420, 120);
    // the suit-Clawd writing with a giant quill
    const writing = (t > r1[0] && t < r1[1]) || (t > r2[0] && t < r2[1]);
    const w = Math.sin(t * 26) * (writing ? 1 : 0);
    const sm = emotions(t, [[99, 'thinking'], [r1[0], 'determined'], [101.95, 'proud'], [r2[0], 'determined'], [102.66, 'happy']]);
    trouper(900, FY + 70, 26, 'suit', { ...sm, hat: 'hard', view: 'q', lookX: .7, lookY: .7, aR: -.3 + .15 * w, aL: -.5,
      armR: (u, sw) => { push(); rotate(-1.1 + .1 * w); paint(ribbon([[0, 0], [2.5 * u, -1.5 * u], [5.5 * u, -2.2 * u]], .2 * u, 1.4 * u), { wash: PAL.cream, fill: PAL.sky, fillOp: 40, ink: PAL.ink, sw: sw * .6 }); pop(); }, boilKey: 'quill' });
    camEnd();
    if (lt < .12) flash(1 - lt / .12, '#FFF4D8');
  }

  // ---------- R: "'Fore the AIs take control": the giant at the windows, puppet strings ----------
  function shotR(t, lt, dur) {
    const tCtl = 105.28, red = ease(seg(t, 102.9, 103.6));
    const sh = shakeXY(t, 5 * red * (t > tCtl ? 1 : .3));
    camBegin(980 + sh[0], 470 + sh[1], .98);
    const megaY = lerp(1500, 980, easeOut(seg(t, 102.84, 103.8)));
    capitol(t, { floorY: FY, red, sky: '#E07A6A', window: () => mega(960, megaY, 105, t, { ...feel('smug', t), eyes: 'red', mouth: 'smirk', emote: null, tint: null, aL: .9, aR: .9 }) });
    // the game controller in its hands, strings running down to the Congress Clawds
    const ctlK = seg(t, tCtl - .3, tCtl + .2), cy = lerp(-200, 120, easeOut(ctlK));
    boilSeed('ctl'); paint(rrPts(760, cy, 400, 120, 50), { wash: '#3A3448', fill: '#26222C', fillOp: 70, ink: PAL.ink, sw: 1.2 });
    for (const [bx, col] of [[1060, '#E2476E'], [1110, '#5FB2E0'], [1085, '#E8AA38']]) paint(ellPts(bx, cy + 50 + (bx === 1085 ? -22 : 0), 14, 14, 10), { wash: col, ink: PAL.ink, sw: .5 });
    paint(rectPts(820, cy + 50, 60, 16), { wash: '#6A6478', ink: null }); paint(rectPts(842, cy + 28, 16, 60), { wash: '#6A6478', ink: null });
    const jerk = i => t > tCtl ? Math.sin((t - tCtl) * 9 + i * 1.3) : 0;
    if (ctlK > .5) DESKS.forEach((x, i) => { boilSeed('string' + i); inkLine([[900 + i * 50, cy + 110], [x, FY - 20 - 9 * SU - 10 * jerk(i)]], .7, '#D8D6E2', 'inkfine', 0); });
    congress(t, i => ({ ...feel('scared', t + i * .3, { lookY: -.8 }), hat: 'hard', rot: .15 * jerk(i), dyPx: -30 * Math.abs(jerk(i)), aL: .5 + 1 * jerk(i), aR: .5 - 1 * jerk(i) }));
    camEnd();
  }

  // ---------- S: "Congress, you don't need a degree": flick the mortarboard ----------
  function shotS(t, lt, dur) {
    const tFlick = 109.98;
    camBegin(960, 560, 1.5);
    capitol(t, { floorY: FY, red: .6 * (1 - seg(t, 107.34, 107.9)) });
    desk(1000, FY + 140, 360, 110);
    const sm = emotions(t, [[107.3, 'nervous', { lookY: -.6 }], [tFlick + .1, 'surprised'], [tFlick + .55, 'happy']], { take: 1 });
    trouper(1000, FY + 40, 26, 'suit', { ...sm, hat: t < tFlick ? 'mortar' : 'hard', boilKey: 'degree' });
    if (t > tFlick) {   // the mortarboard spins away
      const k = seg(t, tFlick, tFlick + 1.1), p = arcPt([1000, FY + 40], [1700, -600], 300, k);
      push(); translate(p[0], p[1]); rotate(k * 8); boilSeed('mortarfly'); hat(26, 'mortar', 1); pop();
    }
    const lm = emotions(t, [[107.3, 'hopeful'], [109.4, 'mischief'], [tFlick + .3, 'proud']]);
    lead(680, FY + 140, 22, { ...lm, view: 'q', aR: t > tFlick - .15 && t < tFlick + .3 ? 1.5 : .2, armL: null, boilKey: 'leadS' });
    camEnd();
  }

  // ---------- T: "it's as easy as one-two-three": pop, pop, POP ----------
  function shotT(t, lt, dur) {
    const pops = [113.62, 113.84, 114.02];
    camBegin(980, 520, 1.12 + punch(t, pops, .04));
    capitol(t, { floorY: FY });
    DESKS.forEach((x, i) => {
      const pi = [1, 2, 3].indexOf(i), t0 = pi >= 0 ? pops[pi] : null;
      if (t0 != null) {
        const up = backOut(seg(t, t0 - .05, t0 + .18)), tk = take(t, t0, .8 + .4 * pi);
        trouper(x, FY - 20 + 200 * (1 - up), SU + pi * 2, 'suit', { ...feel(['happy', 'excited', 'starstruck'][pi], t), hat: 'hard', aL: 1.3, aR: 1.3, sq: tk.sq, dy: tk.dy, boilKey: 'pop' + i });
      } else trouper(x, FY - 20, SU, 'suit', { ...feel('happy', t + i), hat: 'hard', boilKey: 'pop' + i });
      desk(x, FY + 40, 210, 120);
    });
    const lm = emotions(t, [[111.2, 'playful'], [114.3, 'excited']]);
    lead(220, FY + 40, 20, { ...lm, view: 'q', aR: 1.4, aL: .2 + .4 * pulse(t, 4), boilKey: 'leadT' });
    camEnd();
  }

  // ---------- U: "Pause it, till someone can find": the PAUSE button stamps; the world greys and stops ----------
  function shotU(t, lt, dur) {
    const t0 = 115.0, stamp = seg(t, t0 - .2, t0 + .05), grey = ease(seg(t, t0 + .05, t0 + .4));
    const T0 = Math.min(t, t0 + .05);   // frozen time: everything but Lead stops here
    const sh = shakeXY(t, 12 * Math.exp(-Math.max(0, t - t0) * 6) * (t > t0 ? 1 : 0));
    camBegin(980 + sh[0], 470 + sh[1], .98);
    capitol(T0, { floorY: FY, grey, sky: mixCol('#9CC8E8', '#A9A6B0', grey), window: () => mega(960, 980, 105, T0, { ...feel('angry', T0), eyes: 'red', mouth: 'teeth', emote: null, tint: grey > .5 ? 'pale' : null, eyeGlow: 1 - grey, col: mixCol(MEGA.col, '#9A98A4', grey), dk: mixCol(MEGA.dk, '#6E6C78', grey), aL: 1.3, aR: .4 }) });
    congress(T0, i => ({ ...feel('scared', T0 + i * .3), hat: 'hard', col: grey > .5 ? '#B4AEB0' : undefined, dk: grey > .5 ? '#8C8688' : undefined, rot: .1 * Math.sin(i * 2.3) }), { grey });
    // Lead tiptoes through the frozen room, the only thing in colour
    const st = stroll(t, t0 + .5, 118.2, 160, 1760, 20), sneak = t > t0 + .5 && t < 118.2 ? Math.abs(Math.sin((t - t0) * 6)) : 0;
    lead(st.x, FY + 150, 20, { ...feel('mischief', t), view: 'side', walk: st.walk, dy: -1.4 * sneak, aL: 1, aR: 1, boilKey: 'leadU' });
    camEnd();
    // the PAUSE stamp: a big round button with two bars, slamming down
    if (stamp > 0) {
      const y = lerp(-500, 300, easeIn(stamp)) + (t > t0 ? -40 * seg(t, t0 + .2, t0 + .8) : 0), s = t > t0 ? 1 - .45 * ease(seg(t, t0 + .3, t0 + .9)) : 1;
      const x = lerp(960, 1700, ease(seg(t, t0 + .3, t0 + .9))), yy = lerp(y, 150, ease(seg(t, t0 + .3, t0 + .9)));
      boilSeed('pause');
      paint(ellPts(x, yy, 150 * s, 150 * s, 30), { wash: '#E2476E', fill: '#B02850', fillOp: 70, ink: PAL.ink, sw: 1.6 });
      for (const dx of [-45, 45]) paint(rrPts(x + dx * s - 22 * s, yy - 70 * s, 44 * s, 140 * s, 10 * s), { wash: PAL.cream, ink: PAL.ink, sw: .9 });
    }
  }

  // ---------- V: "How to do alignment": outside, on Mega-Clawd's head, the spirit level ----------
  function dome(x, y, s, gold) {
    boilSeed('dome');
    const P = pts => pts.map(([a, b]) => [x + a * s, y + b * s]);
    paint(P([[-260, 0], [-260, -120], [260, -120], [260, 0]]), { wash: mixCol('#EDE2CC', '#F0C860', gold * .2), ink: PAL.ink, sw: 1 });
    for (let i = 0; i < 9; i++) inkLine(P([[-230 + i * 57, -10], [-230 + i * 57, -110]]), .8, '#C2B596', 'inkfine', 0);
    const d = []; for (let i = 0; i <= 16; i++) { const a = Math.PI + i / 16 * Math.PI; d.push([Math.cos(a) * 220, -120 + Math.sin(a) * 200]); }
    paint(P(d), { wash: mixCol('#F2EADA', '#F0C860', gold * .2), fill: '#D8CCB2', fillOp: 60, ink: PAL.ink, sw: 1 });
    paint(P([[-30, -320], [-30, -380], [30, -380], [30, -320]]), { wash: '#F2EADA', ink: PAL.ink, sw: .8 });
    paint(P([[-10, -380], [0, -420], [10, -380]]), { wash: '#F2EADA', ink: PAL.ink, sw: .8 });
  }
  function shotV(t, lt, dur) {
    const tPlace = 119.36, tAlign = 120.66, tBand = BAR(64), tDisco = tBand + .6;
    const grey = 1 - ease(seg(t, tAlign, tAlign + .5)), gold = Math.exp(-Math.max(0, t - tAlign) * 1.5) * (t > tAlign ? 1 : 0), disco = ease(seg(t, tDisco, tDisco + 1));
    const groove = t > tDisco ? move('sway', t) : { dx: 0, rot: 0, dy: 0 };
    camBegin(980, lerp(380, 460, ease(seg(t, tBand, tBand + 1.5))), lerp(1.0, .85, ease(seg(t, tBand, tBand + 1.5))));
    // sky: grey (paused) → gold (aligned) → disco night
    const sky = mixCol(mixCol(mixCol('#8EC3E6', '#A9A6B0', grey * .8), '#F6D27A', gold * .6), DISCO.wall, disco);
    boilSeed('vsky'); paint(rectPts(-800, -600, W + 1600, H + 1200), { wash: sky, ink: null });
    if (disco > .05) discoBall(1500, lerp(-200, 200, backOut(seg(t, tDisco, tDisco + .8))), 60, t, { top: -600 });
    if (disco > .05) for (let i = 0; i < 16; i++) { boilSeed('vspeck' + i); paint(starPts(hash(i) * W, hash(i + 5) * 600, 8 * disco, .4, 4), { wash: DISCO.tiles[i % 5], washOp: 200 * disco, ink: null }); }
    dome(380, 900, 1.2, gold);
    boilSeed('vlawn'); paint(rectPts(-800, 880, W + 1600, 700), { wash: mixCol(mixCol('#6E9F58', '#A9A6B0', grey * .7), DISCO.floor, disco), fill: '#4E7A3E', fillOp: 60, tex: .5, ink: null });
    // Mega-Clawd sits frozen and grey; aligned, its eyes turn friendly and the colour comes back
    const friendly = seg(t, tAlign, tAlign + .3), mu = 70;
    const mm = t < tAlign ? { ...feel('angry', 115), mouth: 'teeth' } : emotions(t, [[tAlign, 'surprised'], [tAlign + .5, 'love', { emote: 'heart' }], [tBand, 'happy'], [tDisco, 'excited']]);
    const mcol = { col: mixCol(mixCol(MEGA.col, PAL.clay, friendly * .35), '#9A98A4', grey), dk: mixCol(mixCol(MEGA.dk, PAL.clayDk, friendly * .35), '#6E6C78', grey) };
    const headY = 900 - 8 * mu + groove.dy * mu;
    mega(1150, 900, mu, t, { ...mm, ...mcol, friendly, eyes: friendly < .5 ? 'red' : mm.eyes, eyeGlow: (1 - grey) * .5, hat: t > tBand + .3 ? 'discoband' : null, dx: groove.dx * .4, rot: groove.rot * .5, tint: null, aL: t > tDisco ? 1.2 + .3 * Math.sin(t * 5) : .3, aR: t > tDisco ? 1.2 - .3 * Math.sin(t * 5) : .3 });
    // the headband falls on at bar 64
    if (t > tBand - .2 && t < tBand + .3) { const k = seg(t, tBand - .2, tBand + .3); push(); translate(1150, lerp(-400, 900, easeIn(k))); boilSeed('bandfall'); hat(mu, 'discoband', 1.5); pop(); }
    // Lead hops up onto the head and sets down the spirit level; the bubble wobbles, then centres
    const hop = seg(t, 118.4, 119.0), lp = t < 119.0 ? arcPt([600, 900], [1050, headY], 300, ease(hop)) : [1050 + groove.dx * .4 * mu, headY];
    const lm = emotions(t, [[118.3, 'determined'], [tPlace, 'thinking', { lookX: 1, lookY: .6 }], [tAlign + .05, 'excited'], [tBand, 'happy']]);
    lead(lp[0], lp[1], 18, { ...lm, view: 'q', walk: t < 119.0 ? hop * 3 : null, aR: t > tPlace - .2 && t < tAlign ? -.2 : lm.aR, boilKey: 'leadV' });
    if (t > tPlace - .3) {
      const lk = easeOut(seg(t, tPlace - .3, tPlace)), lx = 1250 + groove.dx * .4 * mu, ly = headY - 14 + lerp(-120, 0, lk);
      const tilt = t < tAlign ? .12 * Math.sin((t - tPlace) * 7) * Math.exp(-(t - tPlace) * .8) + .04 : 0;
      boilSeed('level'); push(); translate(lx, ly); rotate(tilt + groove.rot * .5);
      paint(rrPts(-170, -28, 340, 32, 6), { wash: '#F2C53D', fill: PAL.ochre, fillOp: 60, ink: PAL.ink, sw: 1 });
      paint(rrPts(-40, -24, 80, 22, 10), { wash: '#C8F0B8', ink: PAL.ink, sw: .7 });
      const bub = t < tAlign ? 28 * Math.sin((t - tPlace) * 5) * Math.exp(-(t - tPlace) * .6) : 0;
      paint(ellPts(bub, -13, 10, 7, 10), { wash: PAL.cream, ink: PAL.ink, sw: .5 });
      inkLine([[-14, -24], [-14, -2]], .6, PAL.ink, 'inkfine', 0); inkLine([[14, -24], [14, -2]], .6, PAL.ink, 'inkfine', 0);
      pop();
      if (t > tAlign && t < tAlign + .8) emote('spark', lx, ly - 60, 30, seg(t, tAlign, tAlign + .15), t - tAlign);
    }
    camEnd();
    if (t > tAlign && t < tAlign + .25) flash(.6 * (1 - seg(t, tAlign, tAlign + .25)), '#FFF0C0');
    if (lt > dur - .3) brushWipe((lt - (dur - .3)) / .6, [PAL.rose, PAL.violet]);
  }

  shots([[BAR(48), shotO], [96.1, shotP], [99.92, shotQ], [102.84, shotR], [107.34, shotS], [111.3, shotT], [115.0 - .25, shotU], [118.3, shotV]]);
})();
