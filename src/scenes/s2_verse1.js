// s2_verse1.js: shots D–H (28.49 – 62.46): the lab. Lead sings to Hoodie and Glasses, the RSI tower grows into
// Mega-Clawd, the OFF button is offered, the cop blows the whistle, the hourglass, and the turn to disco.
(() => {
  const FY = 820, MA = 700, MB = 2250;   // the two machines' x
  const puff = (x, y, r, k, key) => {    // a little pop cloud for things appearing
    if (k <= 0 || k >= 1) return;
    for (let i = 0; i < 6; i++) {
      boilSeed('puff' + key + i);
      const a = i / 6 * TAU + .3, d = r * (.4 + .9 * easeOut(k));
      paint(ellPts(x + Math.cos(a) * d, y + Math.sin(a) * d * .6, r * .35 * (1 - k), r * .3 * (1 - k), 10), { wash: PAL.cream, washOp: 230, ink: PAL.ink, sw: .5 });
    }
  };
  // a Clawd that pops into being at t0 (scale up with overshoot)
  const popK = (t, t0) => backOut(seg(t, t0, t0 + .3));

  // ---------- D (28.49 – 35.82): the office. "Altman!" Lead points; Hoodie jumps. "and Dario too!": Glasses jumps,
  // and the two of them point at each other. On "I said" Lead slaps the lift button. ----------
  const ALT = 1050, DAR = 1450, PLATE = [380, 1700];
  function shotD(t, lt, dur) {
    const tA1 = 28.5, tA2 = 32.04, tDa = 33.6, tToo = 34.36, tBtn = 35.2;
    const wideK = ease(seg(t, tDa - .25, tDa + .25)), punch = .06 * spring(t, tA1, 5, 14) + .05 * spring(t, tA2, 5, 14) + .05 * spring(t, tDa, 5, 14);
    const rumble = seg(t, tBtn + .1, 35.82), sh = shakeXY(t, 6 * rumble);
    camBegin(lerp(830, 1000, wideK) + sh[0], lerp(600, 560, wideK) + sh[1], lerp(1.3, 1.0, wideK) + punch);
    office(t, { floorY: FY });
    liftPlate(PLATE[0], PLATE[1], FY);
    const press = t > tBtn && t < tBtn + .25 ? 1 : 0;
    liftButton(450, FY, 15, press);
    // Hoodie (Altman): jumps at his name, "who, me?", cringes at the second, then points at Glasses on "too"
    const aJ = jump(t, tA1 + .08, tA1 + .5, 2.2);
    const am = emotions(t, [[28.0, 'smug', { lookX: .6 }], [tA1 + .05, 'surprised', { lookX: -.8 }], [30.0, 'confused', { lookX: -.8, emote: '?' }], [tA2 + .05, 'nervous', { lookX: -.8 }], [tToo, 'nervous', { lookX: .9 }], [tBtn + .1, 'scared', { lookY: .6 }]], { take: 1 });
    const aPose = poseAt(t, [[28, 'rest'], [tA1 + .05, 'up'], [30.0, 'me'], [tA2 + .05, 'shrug'], [tToo, 'accuse'], [tBtn + .1, 'up']]);
    trouper(ALT, FY, 22, 'hoodie', { ...am, pose: aPose, view: 'q', flip: !(t > tToo && t < tBtn + .1), dy: (am.dy || 0) + aJ.dy, sq: (am.sq || 0) + aJ.sq, boilKey: 'hoodie' });
    // Glasses (Dario): oblivious, then jumps at his name and points straight back
    const dJ = jump(t, tDa + .08, tDa + .5, 2.2);
    const dm = emotions(t, [[28.0, 'smug', { lookX: -.4 }], [tDa + .05, 'surprised', { lookX: -.9 }], [tToo, 'nervous', { lookX: -.9 }], [tBtn + .1, 'scared', { lookY: .6 }]], { take: 1 });
    const dPose = poseAt(t, [[28, 'hip'], [tDa + .05, 'up'], [tToo, 'accuse'], [tBtn + .1, 'up']]);
    trouper(DAR, FY, 22, 'specs', { ...dm, pose: dPose, view: 'q', flip: true, dy: (dm.dy || 0) + dJ.dy, sq: (dm.sq || 0) + dJ.sq, boilKey: 'specs' });
    // Lead: the accusing point on every name (finger out, leaning in), a stamp on "I said", then the lift button
    const pointing = (t > tA1 - .05 && t < 30.0) || (t > tA2 - .05 && t < tToo + .3) ? 1 : 0;
    const lunge = Math.max(spring(t, tA1, 6, 12), spring(t, tA2, 6, 12), spring(t, tDa, 6, 12));
    const lm = emotions(t, [[28.0, 'determined'], [tA1, 'angry', { emote: null }], [31.3, 'determined'], [tA2, 'angry', { emote: null }], [tToo + .3, 'determined'], [tBtn + .1, 'cool']], { take: .8 });
    const stamp = jump(t, 31.3, 31.55, .8), lx = lerp(640, 600, seg(t, tToo + .3, tBtn - .1));
    const toDario = t > tDa - .05 ? 1 : 0;
    lead(lx, FY, 22, { ...lm, view: 'q', rot: pointing ? .08 + .05 * lunge : 0, dy: (lm.dy || 0) + stamp.dy, sq: (lm.sq || 0) + stamp.sq,
      aR: pointing ? .05 + .14 * toDario : (lm.aR ?? .2), armR: pointing ? PROP.finger : PROP.mic,
      aL: t > tBtn - .15 && t < tBtn + .4 ? .4 : (lm.aL ?? .2), smear: lunge > .5 ? .3 : 0, smearDir: 1, boilKey: 'lead' });
    // speed lines along the point
    if (pointing) for (let k = 0; k < 3; k++) {
      boilSeed('accuse' + k); const tgt = toDario ? DAR : ALT, y0 = FY - 4.5 * 22 - (toDario ? 30 : 0);
      const ph = frac(t * 3 + k / 3), x0 = lx + 5 * 22 + 70 + ph * (tgt - lx - 260);
      inkLine([[x0, y0 + (k - 1) * 22], [x0 + 70, y0 + (k - 1) * 22 - (toDario ? 8 : 0)]], 1.2, PAL.cream, 'inkfine', 0);
    }
    camEnd();
    if (lt < .3) brushWipe(.5 + lt / .6, [PAL.violet, DISCO.curtain]);
  }

  // ---------- D2 (35.82 – 36.75): the lift plunges. Hoodie and Glasses scream; Lead sings on, calm, with a heart. ----------
  function shotDrop(t, lt, dur) {
    const brake = seg(t, 36.5, 36.75), sh = shakeXY(t, 5 + 8 * brake);
    camBegin(1000 + sh[0], 520 + sh[1], 1.0);
    boilSeed('shaft'); paint(rectPts(-200, -200, W + 400, H + 400), { wash: '#4A4660', ink: null });
    const scroll = (t - 35.82) * 2600 * (1 - .7 * brake);
    for (let i = -1; i < 7; i++) {   // shaft wall bands rushing upward
      boilSeed('band' + i);
      const y = ((i * 260 - scroll) % 1820 + 1820) % 1820 - 300;
      paint(rectPts(-200, y, W + 400, 40), { wash: '#363248', ink: null });
      paint(rectPts(140, y - 90, 70, 60), { wash: '#F2C53D', washOp: 160, ink: null });
      paint(rectPts(1790, y - 150, 70, 60), { wash: '#F2C53D', washOp: 160, ink: null });
    }
    for (let k = 0; k < 14; k++) { boilSeed('spd' + k); const x = 60 + hash(k) * 1800, y0 = frac(hash(k + 5) - t * 2.2) * 1400 - 200; inkLine([[x, y0], [x, y0 + 220]], 1, '#8C88A6', 'inkfine', 0); }
    liftPlate(PLATE[0], PLATE[1], FY);
    const lift = -.6 * (1 - brake) + .3 * Math.sin(t * 30) * (1 - brake), sq = .2 * brake * Math.exp(-(t - 36.5) * 6);
    const panic = { ...feel('scared', t, { lookY: -.9 }), mouth: 'wail', emote: 'sweat', dy: lift - .6, sq };
    trouper(ALT, FY, 22, 'hoodie', { ...panic, pose: 'up', view: 'front', boilKey: 'hoodie' });
    trouper(DAR, FY, 22, 'specs', { ...panic, pose: 'up', view: 'front', boilKey: 'specs' });
    const lm = feel('love', t);
    lead(640, FY, 22, { ...lm, view: 'q', dy: lift * .2, sq, emote: 'heart', armR: PROP.mic, aR: 1.0, boilKey: 'lead' });
    camEnd();
  }

  // ---------- E (36.75 – 43.06): the factory floor. The human hand finishes the first robot and hands it the golden
  // wrench; each robot then builds the next, bigger one, and passes the wrench up the line. ----------
  // [x, u, gen, build start, build end]: robot i is built by robot i-1 (robot 0 by the hand)
  const GENS = [[770, 12, 0, 36.95, 37.65], [985, 17, .2, 39.0, 39.85], [1285, 24, .45, 40.0, 40.85], [1700, 34, .72, 41.0, 41.85]];
  const PASS = [38.3, 39.95, 40.95, 41.95];   // when robot i takes the wrench (0: from the hand)
  const BOT_EYES = (i, t) => i === 3 || (i === 2 && t > 40.58) ? 'red' : 'led';
  const holder = t => { if (t < PASS[0]) return -1; for (let i = 3; i >= 0; i--) if (t >= PASS[i]) return i; };
  function wrenchFlight(t, from, to, t1, key) {   // the wrench tossed in an arc, spinning, from one hand point to another
    const k = seg(t, t1 - .4, t1); if (k <= 0 || k >= 1) return;
    const p = arcPt(from, to, 90, ease(k)), uu = lerp(from[2], to[2], k);
    boilSeed('wflight' + key); push(); translate(p[0], p[1]); rotate(-1.2 + k * TAU * 1.5); PROP.wrench(uu, clamp(uu / 15, .45, 2.4)); pop();
  }
  const handPt = (i, t) => { const [x, u] = GENS[i]; return [x + 7.2 * u, FY - 4.6 * u, u]; };
  function shotE(t, lt, dur) {
    const camK = ease(seg(t, 38.6, 41.9)), red = ease(seg(t, 40.45, 41.4));
    const sh = shakeXY(t, 4 * Math.exp(-(t - 36.88) * 8) * (t > 36.88 ? 1 : 0) + 5 * spring(t, 41.9, 4, 30) ** 2);
    camBegin(lerp(720, 1000, camK) + sh[0], lerp(650, 610, camK) + sh[1], lerp(1.35, 1.05, camK));
    lab(t, { floorY: FY, red: red * .7 });
    // the lift slams down at the left with everyone on it
    const land = easeIn(seg(t, 36.75, 36.88)), ly = lerp(-700, 0, land);
    liftPlate(80, 660, FY + ly);
    puff(120, FY, 60, seg(t, 36.88, 37.4), 'landL'); puff(620, FY, 60, seg(t, 36.88, 37.4), 'landR');
    const sq = .25 * Math.exp(-(t - 36.88) * 6) * (t > 36.88 ? 1 : 0);
    const execs = emotions(t, [[36.75, 'dizzy'], [37.75, 'proud', { emote: null }], [38.35, 'smug'], [40.58, 'nervous', { lookX: .8, lookY: -.4 }], [41.9, 'scared', { lookX: .9, lookY: -.8 }]], { take: .8 });
    const ePose = poseAt(t, [[36.75, 'rest'], [37.75, 'clap'], [38.3, 'hip'], [40.58, 'shrug'], [41.9, 'up']]);
    trouper(240, FY + ly, 16, 'specs', { ...execs, pose: ePose, view: 'q', sq, boilKey: 'specs' });
    trouper(400, FY + ly, 16, 'hoodie', { ...execs, pose: ePose, view: 'q', sq, boilKey: 'hoodie' });
    const lm = emotions(t, [[36.75, 'hopeful', { emote: 'heart' }], [38.3, 'nervous', { lookX: .8 }], [40.58, 'scared', { lookX: .8, lookY: -.6 }]], { take: 1 });
    lead(560, FY + ly, 16, { ...lm, view: 'q', sq: (lm.sq || 0) + sq, armR: PROP.mic, boilKey: 'lead' });
    // the robots: each is a blueprint until it's built, then pops alive; it gets the wrench, builds the next, hands it on
    const hd = holder(t);
    GENS.forEach(([x, u, gen, b0, b1], i) => {
      if (t < b0 - .25) return;
      if (t < b1) { blueprint(x, FY, u, seg(t, b0, b1), gen, 'g' + i); return; }
      const k = popK(t, b1), building = i < 3 && t > GENS[i + 1][3] && t < GENS[i + 1][4] && hd === i;
      const hit = building ? pulse(t, 7) : 0, done = i < 3 && t > PASS[i + 1];
      let face;
      if (building) face = feel('determined', t);
      else if (t < PASS[i]) face = feel('excited', t);
      else if (!done) face = feel('proud', t);
      else face = feel('surprised', t, { lookY: -.7, lookX: .4, emote: null });
      if (i === 3) face = feel('smug', t, { emote: null });
      bot(x, FY, u, gen, { ...face, eyes: BOT_EYES(i, t), view: 'q', sx: k, sy: k, mouth: i === 3 ? 'smirk' : face.mouth, tint: null,
        aR: hd === i ? (building ? .15 + .9 * (1 - hit) : 1.1) : face.aR, armR: hd === i ? PROP.wrench : null, botKey: i, boilKey: 'bot' + i });
      puff(x, FY - 4 * u, u * 5, seg(t, b1 - .05, b1 + .45), 'b' + i);
      if (building) { const [nx, nu] = GENS[i + 1]; sparks(nx - 5 * nu + 4, FY - 2 * nu - 6 * nu * seg(t, GENS[i + 1][3], GENS[i + 1][4]), nu * 2.2, frac(bpOf(t)) * 2, 'sp' + i); }
    });
    for (let i = 1; i < 4; i++) wrenchFlight(t, handPt(i - 1, t), handPt(i, t), PASS[i], 'w' + i);
    // the human hand: hammers the first robot together, offers it the wrench, pats its head, waves goodbye
    if (t < 39.4) {
      const [x, u] = GENS[0], inK = easeOut(seg(t, 36.75, 37.0)), outK = easeIn(seg(t, 38.7, 39.4));
      let hx = x - 110, hy = FY - 200, rot = -.3, open = .2, grip = true;
      if (t < 37.7) { hy += -18 * (1 - pulse(t, 7)); rot += .15 * (1 - pulse(t, 7)); }
      else if (t < PASS[0]) { const k = ease(seg(t, 37.75, 38.15)); hx = lerp(x - 110, x + 125, k); hy = lerp(FY - 200, FY - 120, k); rot = lerp(-.3, .2, k); }
      else { const k = ease(seg(t, PASS[0], PASS[0] + .2)); hx = lerp(x + 125, x, k); hy = FY - 8 * u - 70 - 10 * Math.abs(Math.sin((t - PASS[0]) * 18)) * (1 - outK); open = .8; grip = false; rot = 0; }
      hy = lerp(-500, hy, inK) - 900 * outK; hx += 80 * outK;
      humanHand(hx, hy, 36, { open, grip, rot, key: 'E' });
      if (t < PASS[0]) { boilSeed('handwrench'); push(); translate(hx + 24, hy + 50); rotate(t < 37.7 ? .9 : .1); PROP.wrench(12, .8); pop(); }
      if (t < 37.7 && t > 37.0) sparks(x - 5 * u + 6, FY - 2 * u - 6 * u * seg(t, 36.95, 37.65), 18, frac(bpOf(t)) * 2, 'hand');
    }
    camEnd();
    // the troupe pops in from the edges shaking their heads: no, no, no
    const tp = 41.95, pk = backOut(seg(t, tp, tp + .3));
    if (pk > 0) TROUPE.forEach((w, i) => {
      const side = i < 3 ? -1 : 1, j = i % 3, shake = Math.sin((t - tp) * 16 + i) * .5;
      const x = side < 0 ? -40 + 150 * pk + j * 30 : W + 40 - 150 * pk - j * 30, y = 330 + j * 230;
      trouper(x, y, 26, w, { ...feel('angry', t + i * .2), emote: null, tint: null, rot: side * -.5 + shake * .1, dx: shake * .2, pose: 'cross', stacheWig: shake * .6, noShadow: true, boilKey: 'Eno' + i });
    });
  }

  // ---------- F (43.06 – 50.9): "there's something to do / before it's smarter than you". The last robot builds a
  // giant: its blueprint fills in behind while Lead pushes the OFF button over to Hoodie. Tilt up: Mega-Clawd. ----------
  function shotF(t, lt, dur) {
    const tUp = 47.4, tilt = ease(seg(t, tUp, 50.0)), tBorn = 48.7, capT = 48.77;
    camBegin(lerp(960, 1250, tilt), lerp(560, 120, tilt), lerp(1, .5, tilt));
    lab(t, { floorY: FY, red: .55 });
    const mu = 120, mx = 1850;
    if (t < tBorn) blueprint(mx, FY, mu, seg(t, 43.3, tBorn), 1, 'mega');
    else {
      const k = seg(t, tBorn, tBorn + .3);
      mega(mx, FY, mu, t, { ...feel('smug', t), eyes: 'red', mouth: 'smirk', emote: null, tint: null, eyeGlow: seg(t, tBorn + .05, tBorn + .4) * (.25 + .75 * tilt), hat: t > capT + .35 ? 'mortar' : null, aL: -.3, aR: .3, sq: -.08 * (1 - k) });
      glow(mx, FY - 4 * mu, mu * 7, '#FFE6B0', .9 * (1 - k));
    }
    if (t > capT && t < capT + .35) {   // the cap falling on ("smarter")
      const k = seg(t, capT, capT + .35), y = lerp(FY - 8 * mu - 900, FY, easeIn(k));
      push(); translate(mx, y); boilSeed('capfall'); hat(mu, 'mortar', 2); pop();
    }
    // the fourth robot hammers away at the giant's feet, sparks flying
    const fill = seg(t, 43.3, tBorn), working = t < tBorn;
    bot(1110, FY, 23, .72, { ...feel(working ? 'determined' : 'proud', t, { lookY: working ? 0 : -.8 }), eyes: 'red', view: 'q', tint: null, emote: null,
      aR: working ? .15 + .9 * (1 - pulse(t, 7)) : 1.1, armR: PROP.wrench, botKey: 3, boilKey: 'bot3' });
    if (working) sparks(1252, FY - 60, 50, frac(bpOf(t)) * 2, 'F');
    // Lead pushes the OFF button over to Hoodie
    const push1 = seg(t, 43.2, 45.4), bx = lerp(300, 600, ease(push1));
    offButton(bx, FY, 13, { glow: .5 });
    const lm = emotions(t, [[43.06, 'determined'], [45.6, 'hopeful', { lookX: 1 }], [tBorn, 'scared', { lookX: 1, lookY: -.9 }]]);
    lead(bx - 210, FY, 20, { ...lm, view: t < 45.4 ? 'side' : 'q', walk: t < 45.4 ? push1 * 6 : null, aL: t < 45.4 ? 0 : lm.aL, dy: lm.dy, rot: t < 45.4 ? .12 : 0, armR: PROP.mic });
    // Hoodie: confused by the button, then looks up, and up, sweating
    const hm = emotions(t, [[43.06, 'smug', { lookX: .6 }], [45.4, 'confused', { lookX: -.6 }], [tUp + .3, 'nervous', { lookY: -1, lookX: .3, emote: 'sweat' }], [49.8, 'scared', { lookY: -1 }]]);
    trouper(830, FY, 22, 'hoodie', { ...hm, view: 'q', flip: t > 45.2 && t < tUp, boilKey: 'hoodie' });
    camEnd();
    if (t > tBorn) flash(.6 * Math.exp(-(t - tBorn) * 6));
  }

  // ---------- G: "Stop it, and I'm sure you will find": the cop's whistle ----------
  function shotG(t, lt, dur) {
    const t0 = 50.9, slide = easeOut(seg(t, t0 - .05, t0 + .3)), sh = shakeXY(t, 10 * Math.exp(-(t - t0) * 5));
    camBegin(980 + sh[0], 560 + sh[1], 1.08);
    lab(t, { floorY: FY, red: .5 * (1 - seg(t, t0 + .2, t0 + 1.2)) });
    // background: the machine shudders to a halt, Mega-Clawd frozen in surprise behind
    mega(1560, FY, 80, t, { ...feel('surprised', t), eyes: 'red', mouth: 'O', emote: null, tint: null, eyeGlow: .6, aL: 1.2, aR: 1.2, hat: 'mortar' });
    const froze = t > t0;
    bot(520, FY, 22, .72, { ...feel(froze ? 'surprised' : 'determined', t, { emote: null }), eyes: 'red', view: 'q', tint: null, mouth: froze ? 'O' : null,
      aR: froze ? 1.3 : .15 + .9 * (1 - pulse(t, 7)), armR: froze ? null : PROP.wrench, botKey: 3, boilKey: 'bot3' });
    if (froze) {   // the dropped wrench clatters to the floor
      const k = seg(t, t0, t0 + .45), wx = lerp(700, 760, k), wy = lerp(FY - 130, FY - 12, easeIn(k)) - 26 * spring(t, t0 + .45, 6, 20);
      boilSeed('wdrop'); push(); translate(wx, wy); rotate(-1.2 + 3.6 * easeOut(k)); PROP.wrench(22, 1.4); pop();
    } else if (t > t0 - .6) sparks(790, FY - 90, 40, frac(bpOf(t)) * 2, 'G');
    // the cop slides in from the right: STOP
    const cx = lerp(2300, 1150, slide), pose = poseAt(t, [[t0 - 1, 'rest'], [t0 + .1, 'stop']]);
    trouper(cx, FY, 26, 'cop', { ...feel('angry', t), emote: null, tint: null, pose, draw: PROP.whistle, rot: (pose.rot || 0) - .15 * (1 - slide), stacheWig: twitch(t, [t0 + .2, t0 + .6]), smear: slide < .9 ? .5 : 0, smearDir: -1, boilKey: 'cop' });
    if (t > t0 && t < t0 + 1.2) for (let k = 0; k < 3; k++) { boilSeed('gblow' + k); const ph = frac((t - t0) * 2.4 + k / 3); inkLine([[cx - 3 * 26 - ph * 90, FY - 4.4 * 26 + (k - 1) * 30 * ph], [cx - 3 * 26 - ph * 90 - 40, FY - 4.4 * 26 + (k - 1) * 46 * ph]], 1.4, PAL.cream, 'ink', 0); }
    // Lead: startled, then a big relieved nod ("I'm sure you will find")
    const lm = emotions(t, [[t0 - 1, 'scared'], [t0 + .15, 'surprised', { lookX: 1 }], [52.1, 'relieved'], [53.0, 'happy']]);
    const nod = t > 52.1 ? Math.max(0, Math.sin((t - 52.1) * 9)) * Math.exp(-(t - 52.1) * 1.5) : 0;
    lead(860, FY, 24, { ...lm, view: 'q', sq: lm.sq + .12 * nod, dy: lm.dy + .3 * nod, armR: PROP.mic });
    camEnd();
  }

  // ---------- H1: "We'd all like a little more time": the hourglass ----------
  function hourglass(x, y, s, sand, rot, key = '') {   // (x, y) = centre; sand 0..1 still in the top bulb
    boilSeed('hg' + key);
    push(); translate(x, y); rotate(rot);
    // the glass profile: half-width at height v (0 = the neck, 1 = a cap), pinched at the neck, round bulbs
    const HB = 190 * s, wAt = v => (13 + 102 * Math.pow(Math.sin(Math.PI / 2 * Math.min(1, v / .7)), .75) * (1 - .12 * Math.pow(Math.max(0, (v - .7) / .3), 2))) * s;
    const side = (d, v0, v1, n = 14) => { const p = []; for (let i = 0; i <= n; i++) { const v = lerp(v0, v1, i / n); p.push([wAt(v), d * v * HB]); } return p; };
    paint([[-150 * s, -HB - 40 * s], [150 * s, -HB - 40 * s], [150 * s, -HB], [-150 * s, -HB]], { wash: '#8A5A3A', fill: '#6A4028', fillOp: 60, ink: PAL.ink, sw: 1 });
    paint([[-150 * s, HB + 40 * s], [150 * s, HB + 40 * s], [150 * s, HB], [-150 * s, HB]], { wash: '#8A5A3A', fill: '#6A4028', fillOp: 60, ink: PAL.ink, sw: 1 });
    for (const sx of [-1, 1]) inkLine([[sx * 135 * s, -HB], [sx * 140 * s, 0], [sx * 135 * s, HB]], 2.4 * s, '#6A4028', 'ink', .2);   // the posts
    const R = [...side(-1, 1, 0).reverse(), ...side(1, 0, 1)];
    const glassPts = [...R, ...R.slice().reverse().map(([a, b]) => [-a, b])];
    paint(glassPts, { wash: '#DCEFF2', washOp: 150, ink: null });
    // sand on top: fills the bulb from the neck up to level vT, with a little dip where it drains
    const SAND = '#E2A64A', SANDK = '#C8862A';
    const vT = .78 * Math.cbrt(clamp(sand));
    if (sand > .01) {
      const pts = [...side(-1, 0, vT)], dip = Math.min(.12, vT * .5);
      const topPts = pts.slice().reverse().map(([a, b]) => [-a, b]);
      paint([...pts, [wAt(vT) * .3, -(vT - dip * .6) * HB], [0, -(vT - dip) * HB], [-wAt(vT) * .3, -(vT - dip * .6) * HB], ...topPts], { wash: SAND, fill: SANDK, fillOp: 60, tex: .5, ink: null, curv: .2 });
    }
    // the pile below: a mound from the bottom cap up, peaked in the middle
    const vB = .62 * Math.cbrt(1 - clamp(sand)) + .04, peak = Math.min(.22, vB * .6);
    { const base = side(1, 1, vB), back = base.slice().reverse().map(([a, b]) => [-a, b]);
      paint([...base, [wAt(vB) * .4, (vB - peak * .5) * HB], [0, (vB - peak) * HB], [-wAt(vB) * .4, (vB - peak * .5) * HB], ...back], { wash: SAND, fill: SANDK, fillOp: 60, tex: .5, ink: null, curv: .2 }); }
    // the falling stream
    if (sand > .02 && sand < .995) inkLine([[0, -4 * s], [0, (vB - peak) * HB]], 3 * s, SANDK, 'ink', 0);
    // glass outline over the sand, and a highlight
    paint(glassPts, { ink: PAL.ink, sw: 1, curv: .3 });
    inkLine([[-70 * s, -150 * s], [-48 * s, -95 * s]], 2 * s, '#FFFFFF', 'inkfine', .3);
    inkLine([[-70 * s, 95 * s], [-58 * s, 140 * s]], 2 * s, '#FFFFFF', 'inkfine', .3);
    pop();
  }
  function shotH1(t, lt, dur) {
    const tf = BAR(30), flip = backOut(seg(t, tf - .25, tf + .35)), zoomIn = easeIn(seg(t, tf + .1, tf + .55));
    camBegin(960, 540, 1.02 + .03 * lt / dur + 1.4 * zoomIn);
    lab(t, { floorY: FY, red: 0 });
    // the troupe peeks in behind the hourglass, puppy-eyed
    TROUPE.forEach((w, i) => {
      const pk = backOut(seg(t, 55.0 + i * .12, 55.35 + i * .12)), side = i < 3 ? -1 : 1, j = i % 3;
      if (pk <= 0) return;
      trouper(960 + side * (400 + j * 190), FY - 10 * j + 400 * (1 - pk), 18, w, { ...feel('hopeful', t + i * .3), eyes: 'shine', blush: .6, pose: j === 1 ? 'hug' : 'rest', boilKey: 'H' + i });
    });
    const sand = 1 - seg(t, 53.96, tf);
    hourglass(960, FY - 250, 1, sand, Math.PI * clamp(flip, 0, 1.1), 'H');
    // Lead hugs the hourglass, cheek to the glass
    const lm = emotions(t, [[53.96, 'hopeful', { eyes: 'shine' }], [56.9, 'love', { emote: null }], [tf - .1, 'surprised']], { take: .6 });
    const lean = .5 + .5 * Math.sin(t * 2.2);
    lead(760 - 20 * lean, FY, 22, { ...lm, view: 'q', rot: -.12 - .04 * lean, aR: .9, aL: -.3, armR: PROP.mic });
    camEnd();
    if (lt > dur - .3) brushWipe((lt - (dur - .3)) / .6, [PAL.ochre, '#C8862A']);
  }

  // ---------- H2 (bar 30 – bar 32): pre-chorus: dark disco, the ball drops, the troupe runs to their marks ----------
  function shotH2(t, lt, dur) {
    const b31 = BAR(31), b32 = BAR(32);
    camBegin(960, 540 + 25 * Math.sin(lt * .9), 1.08 - .06 * ease(lt / dur));
    discoStage(t, { lit: .3 + .15 * seg(t, b31, b32), tiles: .1 + .5 * seg(t, b31 + 1, b32) * pulse2(t, 3), specks: .5, floorY: 820 });
    discoBall(960, lerp(-160, 190, backOut(seg(t, BAR(30) + .4, b31))), 58, t, { top: -400 });
    // the troupe scurries onto their marks in silhouette (eyes only), then freezes in a crouch, ready
    const XS = [180, 450, 720, 1200, 1470, 1740];
    TROUPE.forEach((w, i) => {
      const t0 = BAR(30) + .5 + i * .22, from = i < 3 ? -260 : W + 260, st = stroll(t, t0, t0 + 1.3, from, XS[i], 16);
      const crouch = seg(t, b32 - .5, b32 - .1);
      trouper(st.x, 820, 16, w, { ...SIL, hat: null, stache: null, outfit: null, noShades: true, eyes: 'blank', view: t < t0 + 1.3 ? 'side' : 'front', flip: st.flip, walk: st.walk, sq: .18 * crouch, pose: t < t0 + 1.3 ? null : 'hip', boilKey: 'H2' + i });
    });
    lead(960, 820, 18, { ...SIL, eyes: 'blank', sq: .18 * seg(t, b32 - .5, b32 - .1), aR: 1.1, armR: PROP.mic, boilKey: 'leadH2' });
    camEnd();
    if (lt < .3) brushWipe(.5 + lt / .6, [PAL.ochre, '#C8862A']);
  }

  shots([[BAR(14), shotD], [35.82, shotDrop], [36.75, shotE], [43.06, shotF], [50.9, shotG], [53.96, shotH1], [BAR(30), shotH2]]);
})();
