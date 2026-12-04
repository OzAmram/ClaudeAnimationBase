// s3_chorus1.js: shots I–N (62.46 – 92.67): the first chorus. Also defines the reusable hook dance (hookDance) and
// chorus props (ship wheel, coins, pill, bulb signs) that chorus 2 and the outro use again.

// ---------- reusable: the Ban R-S-I line-up ----------
// Seven dancers (troupe + Lead in the middle) doing the hook keys for the hook lines in [a, b). o.u, o.y, o.spacing,
// o.order (who stands where), o.extra(i, who) for per-dancer overrides. Lead dances with noodle arms too, mic in hand.
const LINEUP = ['cop', 'hard', 'cowboy', 'lead', 'biker', 'sailor', 'soldier'];
function hookDance(t, a, b, o = {}) {
  const lines = hookLines(a, b), u = o.u ?? 19, y = o.y ?? 830, sp = o.spacing ?? 255, order = o.order ?? LINEUP, cx = o.cx ?? 960;
  order.forEach((who, k) => {
    const d = [.02, .05, 0, .01, .04, 0, .03][k % 7], x = cx + (k - (order.length - 1) / 2) * sp;
    const between = k % 2 ? 'pointU' : 'pointD';
    const pose = poseAt(t, [[a - 2, 'hip'], ...hookKeys(lines, d, between)], .12);
    if (k > (order.length - 1) / 2 && (pose === null || true)) { /* mirror the right half's disco points so the line is symmetric-ish */ }
    const tr = lines.reduce((m, l) => t >= l.B + d && t < l.I + .55 + d ? 1 : m, 0);   // in a letter: faces go fierce
    const face = tr ? feel(k % 3 ? 'determined' : 'excited', t + k * .13) : feel(['happy', 'excited', 'playful', 'cool'][k % 4], t + k * .17);
    const hop = lines.reduce((m, l) => { const j = jump(t, l.I + d - .1, l.I + d + .25, 1.1); return j.dy !== 0 || j.sq !== 0 ? j : m; }, { dy: 0, sq: 0 });
    const ex = o.extra ? o.extra(k, who) || {} : {};
    const wig = twitch(t, lines.flatMap(l => [l.B + .05, l.I + .05]));
    if (who === 'lead') trouper(x, y, u, 'lead', { ...face, mouth: tr ? 'open' : face.mouth, emote: null, tint: null, pose, handR: PROP.mic, dy: hop.dy, sq: hop.sq, boilKey: 'D' + k, ...ex });
    else trouper(x, y, u, who, { ...face, emote: null, tint: null, pose, dy: hop.dy, sq: hop.sq, stacheWig: wig * .8, boilKey: 'D' + k, ...ex });
  });
  return lines;
}
// All the hook syllable times in [a, b) (for floor flashes and camera punches).
const hookHits = (a, b) => hookLines(a, b).flatMap(l => [l.B, l.R, l.S, l.I]);
// A punchy camera: a small zoom kick on each hit.
const punch = (t, hits, amt = .035) => hits.reduce((s, h) => s + (t >= h ? amt * Math.exp(-(t - h) * 6) : 0), 0);

// ---------- chorus props ----------
function shipWheel(x, y, r, rot, key = '') {
  boilSeed('wheel' + key);
  for (let i = 0; i < 8; i++) {   // spokes with handles
    const a = rot + i / 8 * TAU, ex = x + Math.cos(a) * r * 1.3, ey = y + Math.sin(a) * r * 1.3;
    inkLine([[x, y], [ex, ey]], 2.2, '#8A5A3A', 'ink', 0);
    paint(ellPts(ex, ey, r * .1, r * .1, 8), { wash: '#A06A44', ink: PAL.ink, sw: .6 });
  }
  const ring = []; for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; ring.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  inkLine(ring.concat([ring[0]]), 4, '#8A5A3A', 'ink', .5);
  paint(ellPts(x, y, r * .2, r * .2, 12), { wash: '#C8A46A', ink: PAL.ink, sw: .8 });
  paint(rectPts(x - r * .12, y + r * .2, r * .24, r * 1.7), { wash: '#6A4028', ink: PAL.ink, sw: .8 });   // post
}
// Gold coins raining from t0: n coins over area [x0, x1], falling to floorY.
function coinRain(t, t0, x0, x1, floorY, n = 26, key = '') {
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const st = t0 + hash(i + 3) * 1.2, a = t - st; if (a < 0) continue;
    const x = lerp(x0, x1, hash(i * 7 + 1)), yy = -80 + 900 * a * a * .9 + 260 * a, y = Math.min(yy, floorY - 8 - 10 * hash(i));
    const spin = Math.cos(a * 9 + i), r = 18 + 6 * hash(i + 11);
    boilSeed('coin' + key + i);
    paint(ellPts(x, y, r * Math.max(.15, Math.abs(spin)), r, 14), { wash: '#F2C53D', fill: PAL.ochre, fillOp: 80, ink: PAL.ink, sw: .7 });
    if (Math.abs(spin) > .5) paint(ellPts(x, y, r * .55 * Math.abs(spin), r * .55, 10), { wash: '#FFE27A', ink: null });
  }
}
// The healing pill: a capsule, half rose half cream, glowing.
function pill(x, y, s, rot, gl = 1) {
  glow(x, y, 60 * s, '#FFE6A0', gl * .8);
  boilSeed('pill');
  push(); translate(x, y); rotate(rot);
  paint(rrPts(-24 * s, -11 * s, 24 * s, 22 * s, 10 * s), { wash: '#E2476E', ink: PAL.ink, sw: .7 });
  paint(rrPts(0, -11 * s, 24 * s, 22 * s, 10 * s), { wash: PAL.cream, ink: PAL.ink, sw: .7 });
  pop();
}
// Marquee bulb signs on the back wall: a big X, R, S and I outlined in bulbs; each lights on its syllable.
// (Lettering by request: the song's letters ARE the joke.) xs = sign centres, y = their centre, s = size.
const GLYPH = {
  X: [[[-1, -1], [1, 1]], [[1, -1], [-1, 1]]],
  R: [[[-.7, 1], [-.7, -1], [.3, -1], [.75, -.75], [.75, -.25], [.3, 0], [-.7, 0]], [[0, 0], [.75, 1]]],
  S: [[[.75, -.75], [.4, -1], [-.4, -1], [-.75, -.6], [-.5, -.15], [.5, .15], [.75, .6], [.4, 1], [-.4, 1], [-.75, .75]]],
  I: [[[0, -1], [0, 1]], [[-.45, -1], [.45, -1]], [[-.45, 1], [.45, 1]]],
};
function bulbSign(ch, x, y, s, k, t, col = '#FFD84D', key = '') {
  boilSeed('sign' + key + ch);
  paint(rrPts(x - s * 1.25, y - s * 1.35, s * 2.5, s * 2.7, s * .25), { wash: '#1E1830', fill: '#2A2240', fillOp: 70, ink: PAL.ink, sw: 1 });
  if (k > .05) glow(x, y, s * 2.2, col, .5 * k);
  for (const stroke of GLYPH[ch]) {
    const P = stroke.map(([a, b]) => [x + a * s, y + b * s]);
    inkLine(P, 6, mixCol('#4A4458', col, k * .7), 'ink', 0);
    // bulbs along the stroke
    for (let i = 0; i < P.length - 1; i++) {
      const [p, q] = [P[i], P[i + 1]], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / (s * .32)));
      for (let j = 0; j <= n; j++) {
        const bx = lerp(p[0], q[0], j / n), by = lerp(p[1], q[1], j / n), on = k * (.75 + .25 * Math.sin(t * 12 + bx * .05));
        paint(ellPts(bx, by, s * .09, s * .09, 8), { wash: mixCol('#5A5468', mixCol(col, PAL.cream, .5), on), ink: null });
      }
    }
  }
}
// The full disco line-up shot: stage, ball, spots, dancers. o.signs: show the bulb signs.
function hookShot(t, lt, dur, a, b, o = {}) {
  const hits = hookHits(a, b), z = (o.zoom ?? 1) + punch(t, hits, o.punch ?? .03);
  camBegin(o.camX ?? 960, (o.camY ?? 540) + 14 * Math.sin(lt * .8), z, (o.rot ?? 0) * Math.sin(lt * .5));
  discoStage(t, { lit: 1, tiles: 1, specks: 1, flashAt: hits, floorY: (o.y ?? 830) - 40 });
  if (o.signs) {
    const lines = hookLines(a, b);
    const kOf = (key) => lines.reduce((m, l) => { const t0 = l[key], t1 = key === 'B' ? l.R : key === 'I' ? l.I + .7 : l[{ R: 'S', S: 'I' }[key]]; return t >= t0 && t < t1 + .25 ? Math.max(m, 1 - .6 * seg(t, t0, t1 + .25)) : m; }, 0);
    [['X', 'B', '#FF5A6A'], ['R', 'R', '#FFD84D'], ['S', 'S', '#7FE0D8'], ['I', 'I', '#FF8FA3']].forEach(([ch, key, col], i) => bulbSign(ch, 960 + (i - 1.5) * 330, 330, 95, Math.max(.12, kOf(key)), t, col, o.key || ''));
  } else discoBall(960, 170, 58, t, { top: -300 });
  for (let k = 0; k < 3; k++) {
    const sx = 960 + Math.sin(t * 1.1 + k * 2.1) * 700;
    spotlight(300 + k * 660, -200, sx, (o.y ?? 830) - 6, 360, .6, [PAL.rose, PAL.teal, PAL.ochre][k], 'hs' + k);
  }
  if (o.behind) o.behind();
  const lines = hookDance(t, a, b, o);
  if (o.front) o.front();
  camEnd();
  return lines;
}

(() => {
  const FY = 830;

  // ---------- I: "Baaan R-S-I / Baaan R-S-I" (dance #1) ----------
  function shotI(t, lt, dur) {
    hookShot(t, lt, dur, 62, 67.5, {});
    if (lt < .25) flash(1 - lt / .25, '#FFF4D8');   // the lights slam on with the downbeat
  }

  // ---------- J: "Keep a human in the loop, a hand on the wheel" ----------
  function shotJ(t, lt, dur) {
    const tThrow = 69.4, tLoop = 70.44, tWheel = 71.2, tGrip = 71.75;
    const pan = ease(seg(t, tWheel - .3, tGrip));
    camBegin(lerp(760, 1180, pan), 520, 1.05);
    discoStage(t, { lit: 1, tiles: .7, specks: 1, floorY: FY - 40 });
    discoBall(960, 150, 52, t, { top: -300 });
    // the sailor at the ship's wheel (right), waiting
    const wheelRot = t < tGrip ? .1 * Math.sin(t * 2) : (t - tGrip) * 2.4 + .8 * Math.sin((t - tGrip) * 3);
    shipWheel(1560, FY - 210, 120, wheelRot, 'J');
    const sm = emotions(t, [[67, 'happy'], [tGrip + .1, 'surprised'], [72.3, 'proud']]);
    trouper(1820, FY, 24, 'sailor', { ...sm, emote: sm.emote === '!' ? '!' : null, tint: null, pose: t > 72.3 ? 'salute' : 'hip', lookX: -.9, stacheWig: twitch(t, [tGrip + .1]), boilKey: 'sailorJ' });
    // the cowboy twirls, throws the loop up out of frame, then hauls the hand down
    const cx = 600, haul = t > tLoop ? Math.sin((t - tLoop) * 10) * Math.exp(-(t - tLoop) * 3) : 0;
    const pose = poseAt(t, [[66, 'hip'], [67.8, { L: [-5.4, -3.6], R: [3.4, -14.2], eL: 1, eR: 1, rot: .04, sq: -.05, dy: 0 }], [tThrow, { L: [-5.4, -3.6], R: [6.5, -14.8], eL: 1, eR: 1, rot: .12, sq: -.1, dy: -.3 }], [tLoop - .2, { L: [-5.4, -3.6], R: [5.6, -9.4], eL: 1, eR: 1, rot: -.1, sq: .08, dy: 0 }]]);
    const cm = emotions(t, [[67, 'determined'], [tLoop + .2, 'excited'], [tWheel + .4, 'proud']]);
    trouper(cx, FY, 24, 'cowboy', { ...cm, emote: null, tint: null, pose, rot: (pose.rot || 0) + .05 * haul, stacheWig: twitch(t, [tThrow, tLoop + .1]), boilKey: 'cowboyJ' });
    const hx = cx + pose.R[0] * 24, hy = FY + (pose.dy || 0) * 24 - 24 * -pose.R[1] * 1;   // approx world hand
    // the human hand: comes down caught in the loop, then floats over to the wheel and grips it
    const handDown = easeOut(seg(t, tLoop - .45, tLoop + .1)), toWheel = ease(seg(t, tWheel - .1, tGrip));
    const handX = lerp(cx + 260, 1560 + 40, toWheel), handY = lerp(-500, 330, handDown) + lerp(0, 120, toWheel) + 18 * Math.sin(t * 2.5);
    if (t < tThrow) lasso(hx, hy, hx - 30, hy - 80, 130 + 15 * Math.sin(t * 3), t * 10, 1, 'J');
    else if (t < tLoop - .45) {   // the loop flies up out of frame
      const k = seg(t, tThrow, tLoop - .45), ly = lerp(hy - 80, -400, easeOut(k));
      lasso(hx, hy, hx + 120 * k, ly, 120, t * 6, 1, 'J');
    } else {   // the rope runs from the cowboy's hand to the loop around the wrist
      const wy = handY - 150;
      boilSeed('ropeJ'); inkLine([[hx, hy], [lerp(hx, handX, .5), Math.max(hy, wy) + 60 * (1 - toWheel) + 20], [handX - 10, wy]], 2.2, '#C8A46A', 'ink', .5);
    }
    if (t > tLoop - .45) {
      humanHand(handX, handY, 52, { open: t > tGrip ? 0 : .5 + .5 * Math.sin(t * 6), grip: t > tGrip, key: 'J', rot: t > tGrip ? .3 * Math.sin(wheelRot) : .1 * Math.sin(t * 3) });
      boilSeed('wristloop'); const wl = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU; wl.push([handX + Math.cos(a) * 92, handY - 150 + Math.sin(a) * 22]); } inkLine(wl, 2.2, '#C8A46A', 'ink', .5);
    }
    camEnd();
  }

  // ---------- K: "So we don't all die for real": the soldier's fake death ----------
  function shotK(t, lt, dur) {
    const tDie = 74.12, tFall = 74.46, tUp = 75.14;
    camBegin(960, 560, 1.12 + .03 * Math.sin(lt));
    discoStage(t, { lit: 1, tiles: .8, specks: 1, floorY: FY - 40 });
    discoBall(960, 150, 52, t, { top: -300 });
    // background dancers keep hustling, then gasp
    [['hard', 560], ['sailor', 1360]].forEach(([w, x], i) => {
      const gasp = t > tFall + .1 && t < tUp + .3;
      const pose = poseAt(t, [[70, 'hip'], ...[0, 1, 2, 3].map(k => [tOfBeat(Math.floor(bpOf(72.8)) + k) + i * .05, k % 2 ? 'pointD' : 'pointU']), [tFall + .1, 'shrug'], [tUp + .3, 'up']]);
      trouper(x, FY - 20, 17, w, { ...feel(gasp ? 'scared' : t > tUp + .3 ? 'relieved' : 'happy', t + i), emote: null, tint: null, pose, flip: i === 0, boilKey: 'Kbg' + i });
    });
    // the soldier: clutches chest, swoons, keels over (KO), then pops right back up
    const fall = ease(seg(t, tFall, tFall + .35)), rise = backOut(seg(t, tUp, tUp + .35));
    const lying = fall * (1 - rise);
    const sMood = emotions(t, [[72, 'happy'], [tDie, 'scared', { emote: null }], [tFall + .1, 'ko'], [tUp, 'excited'], [tUp + .6, 'smug']], { take: 1 });
    const sp = poseAt(t, [[72, 'hip'], [tDie, 'hug'], [tFall + .1, { L: [-7.6, -3.4], R: [7.6, -3.4], eL: -1, eR: -1, rot: 0, sq: 0, dy: 0 }], [tUp, 'up']]);
    trouper(900, FY, 26, 'soldier', { ...sMood, tint: null, pose: sp, rot: (sp.rot || 0) - 1.45 * lying, dy: sMood.dy - .2 * Math.sin(seg(t, tFall, tFall + .35) * Math.PI), boilKey: 'soldierK' });
    // the biker rushes over to check on him
    const bx = lerp(1500, 1200, ease(seg(t, tFall + .1, tFall + .5)));
    const bm = emotions(t, [[72, 'cool'], [tFall + .1, 'nervous', { lookX: -1, lookY: .6 }], [tUp + .1, 'surprised', { lookX: -.8 }], [tUp + .7, 'relieved']]);
    trouper(bx, FY, 26, 'biker', { ...bm, tint: null, pose: t > tFall + .4 && t < tUp ? { L: [-8.6, -2.6], R: [5.4, -3.6], eL: -1, eR: 1, rot: -.15, sq: .06, dy: 0 } : 'hip', boilKey: 'bikerK' });
    camEnd();
  }

  // ---------- L: dance #2, closer, with the bulb signs ----------
  function shotL(t, lt, dur) {
    hookShot(t, lt, dur, 77, 83, { signs: true, zoom: 1.12, camY: 500, key: 'L', u: 20, y: 860, spacing: 250 });
    if (lt < .2) flash(.8 * (1 - lt / .2), '#FFF4D8');
  }

  // ---------- M: "You can cure a disease, you can still get rich" ----------
  function shotM(t, lt, dur) {
    const tPill = 84.84, tGulp = 85.4, tRich = 86.3;
    camBegin(960, 600, 1.32);
    discoStage(t, { lit: 1, tiles: .8, specks: 1, floorY: FY - 40 });
    discoBall(960, 150, 52, t, { top: -300 });
    // the sick little Clawd, cured by the pill, then shuffled aside by the coin dance
    const aside = ease(seg(t, tRich - .3, tRich + .3));
    const cured = t > tGulp;
    const sm = emotions(t, [[83, 'sad', { emote: 'sweat' }], [tGulp + .1, 'surprised', { tint: null }], [tGulp + .5, 'excited']], { take: 1.2 });
    const cj = jump(t, tGulp + .45, tGulp + .85, 3);
    clawd(lerp(700, 380, aside), FY, 22, { ...sm, tint: cured ? 'rosy' : 'green', tintK: cured ? .4 * seg(t, tGulp, tGulp + .4) : .8, dy: sm.dy + cj.dy, sq: sm.sq + cj.sq, boilKey: 'sickM',
      draw: !cured ? (u) => { paint(rectPts(.4 * u, -4.4 * u, 2.6 * u, .3 * u), { wash: PAL.cream, ink: PAL.ink, sw: .5 }); paint(ellPts(.4 * u, -4.25 * u, .28 * u, .28 * u, 8), { wash: '#D23A3A', ink: null }); } : null });
    // Lead offers the pill; it hops into the patient's mouth
    const lm = emotions(t, [[83, 'hopeful'], [tGulp + .3, 'happy']]);
    lead(lerp(1120, 1560, aside), FY, 22, { ...lm, view: 'q', flip: true, aR: 1.2, aL: t < tPill ? .6 : lm.aL, armR: PROP.mic, armL: t < tPill ? (u) => pill(1.2 * u, 0, 1.4, 0, .9) : null });
    if (t >= tPill && t < tGulp) { const k = seg(t, tPill, tGulp), p = arcPt([1120 - 7.5 * 22, FY - 5 * 22], [700, FY - 4.3 * 22], 170, k); pill(p[0], p[1], 1.4, k * 9, 1); }
    if (cured && t < tGulp + 1) emote('stars', 700, FY - 10 * 22, 20, seg(t, tGulp, tGulp + .2), t - tGulp);
    // "you can still get rich": Hoodie and Glasses slide in and dance in a coin shower
    if (t > tRich - .4) {
      const k = easeOut(seg(t, tRich - .4, tRich + .1));
      ['hoodie', 'specs'].forEach((w, i) => {
        const x = i ? lerp(W + 200, 1180, k) : lerp(-200, 760, k), mv = move(i ? 'shimmy' : 'roof', t, i);
        trouper(x, FY, 22, w, { ...mv, ...feel('starstruck', t + i * .3), dy: mv.dy, aL: 1.3 + .2 * Math.sin(t * 9 + i), aR: 1.3 - .2 * Math.sin(t * 9 + i), boilKey: 'rich' + i });
      });
      coinRain(t, tRich, 400, 1520, FY, 30, 'M');
    }
    camEnd();
  }

  // ---------- N: "Just don't lose the off switch": the save ----------
  function shotN(t, lt, dur) {
    const tBump = 88.38, tCatch = 90.04, tIris = 91.3;
    camBegin(980, 540, 1.04);
    discoStage(t, { lit: 1, tiles: .7, specks: 1, floorY: FY - 40 });
    discoBall(960, 150, 52, t, { top: -300 });
    // the button: bumped, it tumbles away in bounces toward the edge, then Lead catches it mid-air
    const bxs = [[tBump, 980], [88.9, 1240], [89.35, 1440], [tCatch, 1640]];
    let bx = 980, by = FY, brot = 0;
    if (t > tBump && t < tCatch) {
      let i = 0; while (i + 1 < bxs.length && t >= bxs[i + 1][0]) i++;
      const [t0, x0] = bxs[i], [t1, x1] = bxs[i + 1], k = seg(t, t0, t1), h = [150, 110, 160][i];
      [bx, by] = arcPt([x0, FY], [x1, FY - (i === 2 ? 150 : 0)], h, k); brot = (t - tBump) * 6;
    }
    // the troupe around: the soldier's hip bump, then everyone freezes in horror, then exhales
    const XS = [260, 520, 760, 1260, 1500, 1740];
    TROUPE.forEach((w, i) => {
      const scared = t > tBump + .25 && t < tCatch + .15, after = t > tCatch + .15;
      const pose = scared ? poseAt(t, [[tBump, 'hip'], [tBump + .3 + i * .03, 'shrug']]) : after ? poseAt(t, [[tCatch, 'shrug'], [tCatch + .2 + i * .04, 'up']]) : poseAt(t, [[86, 'hip'], ...[0, 1, 2, 3].map(k => [tOfBeat(Math.floor(bpOf(87.8)) + k) + i * .04, k % 2 ? 'pointD' : 'pointU'])]);
      const face = feel(scared ? 'scared' : after ? 'relieved' : 'happy', t + i * .2, { lookX: scared ? clamp((bx - XS[i]) / 400, -1, 1) : 0 });
      const bump = w === 'soldier' && t > tBump - .2 && t < tBump + .3 ? Math.sin(seg(t, tBump - .2, tBump + .3) * Math.PI) : 0;
      const x = w === 'soldier' ? lerp(1740, 1110, ease(seg(t, 87, tBump - .2))) - 60 * bump : XS[i];
      trouper(w === 'soldier' ? x : x, FY, 18, w, { ...face, emote: scared ? (i % 2 ? '!' : 'sweat') : null, emoteK: 1, tint: null, pose, rot: w === 'soldier' ? -.3 * bump : 0, boilKey: 'N' + i });
    });
    // Lead dives on an arc and catches it on "switch"
    const tDive = 89.45, lk = seg(t, tDive, tCatch), lp = t < tDive ? [700, FY] : t < tCatch ? arcPt([700, FY], [1640, FY - 150], 260, ease(lk)) : arcPt([1640, FY - 150], [1640, FY], 30, seg(t, tCatch, tCatch + .3));
    const lm = emotions(t, [[86, 'happy'], [tBump + .3, 'scared', { lookX: 1 }], [tDive, 'determined'], [tCatch + .05, 'surprised'], [tCatch + .45, 'relieved'], [tCatch + 1.1, 'love', { emote: 'heart' }]], { take: 1 });
    const has = t >= tCatch;
    lead(lp[0], lp[1], 20, { ...lm, view: t > tDive && t < tCatch ? 'side' : 'front', rot: t > tDive && t < tCatch ? .3 : 0, aL: t > tDive ? 1.4 : lm.aL, aR: t > tDive ? 1.4 : lm.aR, smear: t > tDive && t < tCatch - .1 ? .45 : 0, smearDir: -1, boilKey: 'leadN' });
    if (!has) { push(); translate(bx, by); rotate(brot); offButton(0, 0, 16, { glow: .5, key: 'N' }); pop(); }
    else offButton(lp[0], lp[1] - 9 * 20 + 8, 14, { glow: .6 + .3 * pulse(t, 3), key: 'N' });   // held overhead
    camEnd();
    // iris closes on the button, onto the Capitol
    if (t > tIris) { const k = seg(t, tIris, BAR(48)); const [sx, sy] = toScreen(lp[0], lp[1] - 9 * 20 - 40, LAST_CAM); iris(sx, sy, lerp(1500, 0, easeIn(k))); }
  }

  shots([[BAR(32), shotI], [67.8, shotJ], [72.8, shotK], [77.55 - .1, shotL], [83.5, shotM], [87.8 - .3, shotN]]);
})();
