// sets.js: the three painted sets (disco stage, lab, Capitol chamber) and the big set pieces (disco ball, spotlights,
// the Clawd-making machine, Mega-Clawd). World coordinates are screen-sized (1920×1080) with margins for camera moves.

const DISCO = { wall: '#2A2148', wall2: '#3B2C63', curtain: '#6E2F5E', curtainDk: '#4A1F44', floor: '#2C2440',
  tiles: ['#3A9C98', '#E27A92', '#E8AA38', '#7B5CA8', '#5FB2E0'], warm: '#FFE2A0' };
const MEGA = { col: '#8A6BC4', dk: '#5B4590', lt: '#B9A2E6' };

// ---------- disco stage ----------
// o.lit 0..1: house lights (0 = black stage). o.tiles 0..1: floor lights. o.floorY: stage front edge line.
// o.flashAt: [times] when the whole floor flares. o.cam: the camera x range is roughly -400..2320.
function discoStage(t, o = {}) {
  const lit = o.lit ?? 1, fy = o.floorY ?? 800;
  boilSeed('stage-wall');
  paint(rectPts(-1500, -500, W + 3400, fy + 520), { wash: mixCol('#120E1E', DISCO.wall, lit), ink: null });
  // a band of arches on the back wall
  if (lit > .05) {
    for (let i = -5; i < 15; i++) {
      boilSeed('arch' + i);
      const ax = i * 320 + 40;
      paint(rrPts(ax, 120, 220, fy - 160, 100), { wash: mixCol('#120E1E', DISCO.wall2, lit), fill: DISCO.wall, fillOp: 60 * lit, tex: .5, ink: mixCol('#120E1E', PAL.ink, lit), sw: .6 });
    }
  }
  // drifting light specks from the disco ball, sweeping the wall
  if (o.specks !== false && lit > .02) {
    const sk = o.specks ?? lit;
    for (let i = 0; i < 26; i++) {
      boilSeed('speck' + i);
      const sp = .06 + .04 * hash(i + 3), x = frac(hash(i) + t * sp) * (W + 3000) - 1200, y = 60 + hash(i + 40) * (fy - 120) + 30 * Math.sin(t * .7 + i);
      const r = 6 + 6 * hash(i + 9), col = DISCO.tiles[i % 5];
      paint(starPts(x, y, r * (1 + .4 * Math.sin(t * 6 + i)), .4, 4), { wash: mixCol(col, PAL.cream, .5), washOp: 220 * sk, ink: null });
    }
  }
  // curtains at the sides
  for (const side of [-1, 1]) {
    boilSeed('curtain' + side);
    const x0 = side < 0 ? -1520 : W + 1920, x1 = side < 0 ? -840 : W + 1240, sway = 10 * Math.sin(t * .8 + side);
    const pts = [[x0, -500], [x1 + sway, -500], [x1 + side * 40 + sway, 200], [x1 - side * 30, fy], [x0, fy]];
    paint(pts, { wash: mixCol('#1A1020', DISCO.curtain, lit), fill: DISCO.curtainDk, fillOp: 90, tex: .6, ink: PAL.ink, sw: .8, curv: .3 });
    for (let k = 1; k < 5; k++) inkLine([[lerp(x0, x1, k / 5) + sway * k / 5, -480], [lerp(x0, x1, k / 5) + sway * k / 5 + side * 15, fy - 10]], .6, mixCol(DISCO.curtainDk, PAL.ink, .4), 'inkfine', .3);
  }
  // the floor: a row band of light-up tiles
  boilSeed('floor');
  paint(rectPts(-1500, fy, W + 3400, H + 500 - fy), { wash: mixCol('#120E1E', DISCO.floor, lit), ink: null });
  const tk = o.tiles ?? lit, bn = beatN(t), flare = (o.flashAt || []).reduce((m, ft) => Math.max(m, t >= ft ? Math.exp(-(t - ft) * 4) : 0), 0);
  for (let r = 0; r < 3; r++) for (let c = (o.c0 ?? -4); c < (o.c1 ?? 16); c++) {
    boilSeed('tile' + r + '_' + c);
    const tw = 150 + r * 40, th = 70 + r * 40, x = c * tw - (r % 2) * tw / 2 + r * 20, y = fy + 14 + r * (th - 26) + r * r * 8;
    const on = hash(r * 31 + c * 7 + Math.floor(bn / 2) * 13) > .55 ? 1 : .25;
    const k = clamp(tk * (on * (.55 + .45 * pulse(t, 3)) + flare));
    const col = DISCO.tiles[Math.abs((c + r * 2 + Math.floor(bn / 4)) % 5)];
    paint(rectPts(x + 6, y, tw - 12, th - 14, 2), { wash: mixCol(mixCol('#120E1E', DISCO.floor, lit), col, k * .85), ink: mixCol('#120E1E', PAL.ink, lit), sw: .5 });
  }
  boilSeed('stage-edge');
  inkLine([[-1500, fy], [W / 2, fy + 2], [W + 1900, fy]], 1.2, PAL.ink, 'ink', 0);
}
// A spotlight: a soft cone of light from (x0, y0) to a floor pool at (x1, y1), pool width w. k 0..1 brightness.
function spotlight(x0, y0, x1, y1, w, k, col = DISCO.warm, key = '') {
  if (k <= .01) return;
  boilSeed('spot' + key);
  paint([[x0 - 30, y0], [x0 + 30, y0], [x1 + w / 2, y1], [x1 - w / 2, y1]], { wash: col, washOp: 46 * k, ink: null });
  paint(ellPts(x1, y1, w * .55, w * .14, 24), { wash: col, washOp: 70 * k, ink: null });
  glow(x1, y1 - w * .2, w * .7, col, .55 * k);
}
// The disco ball: hangs from (x, top) on a string to (x, y). Facet columns turn with t.
function discoBall(x, y, r, t, o = {}) {
  boilSeed('ball-string');
  inkLine([[x, (o.top ?? -400)], [x, y - r]], .9, '#B9B6C6', 'inkfine', 0);
  if (o.glow ?? 1) glow(x, y, r * 2.6, '#FFF0D0', .6 * (o.glow ?? 1));
  boilSeed('ball');
  paint(ellPts(x, y, r, r, 28), { wash: '#BDBACB', fill: '#7E7A9A', fillOp: 70, tex: .7, ink: PAL.ink, sw: 1 });
  const rot = t * .9;
  for (let i = 0; i < 6; i++) {   // longitude lines sliding round as it turns
    const ph = frac(i / 6 + rot / TAU) * Math.PI, xx = Math.cos(ph) * r;
    const pts = []; for (let k = 0; k <= 8; k++) { const a = -Math.PI / 2 + k / 8 * Math.PI; pts.push([x + xx * Math.cos(a), y + r * Math.sin(a)]); }
    inkLine(pts, .45, '#5E5A78', 'inkfine', .6);
  }
  for (let j = 1; j < 5; j++) { const yy = y - r + j * r * .4, hw = Math.sqrt(Math.max(0, r * r - (yy - y) ** 2)); inkLine([[x - hw, yy], [x + hw, yy]], .45, '#5E5A78', 'inkfine', 0); }
  for (let i = 0; i < 4; i++) {   // glints
    const g = Math.max(0, Math.sin(t * 5 + i * 1.7)); if (g < .3) continue;
    paint(starPts(x + Math.cos(i * 2.1) * r * .55, y + Math.sin(i * 1.3) * r * .5, r * .32 * g, .25, 4), { wash: PAL.cream, ink: null });
  }
}

// ---------- the lab ----------
// Cool teal-grey room. o.red 0..1 floods it with alarm red (the tower is coming).
function lab(t, o = {}) {
  const red = o.red || 0, fy = o.floorY ?? 820;
  const wall = mixCol('#5C7F86', '#7A3A48', red * .8), wallDk = mixCol('#46636B', '#5A2636', red * .8);
  boilSeed('lab-wall');
  paint(rectPts(-1500, -900, W + 3600, fy + 920), { wash: wall, ink: null });
  for (let i = -5; i < 16; i++) {   // wall panels
    boilSeed('panel' + i);
    paint(rectPts(i * 300 + 20, 60, 260, fy - 140, 3), { wash: mixCol(wall, PAL.cream, .08), fill: wallDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: .45 });
    paint(ellPts(i * 300 + 150, 120, 22, 14, 12), { wash: red > .3 && (beatN(t) + i) % 2 ? '#FF4A4A' : '#BFE6E0', ink: PAL.ink, sw: .4 });   // indicator lights
  }
  boilSeed('lab-pipes');
  inkLine([[-1500, 40], [W + 2100, 40]], 5, '#3E555C', 'dry', 0);
  boilSeed('lab-floor');
  paint(rectPts(-1500, fy, W + 3600, H + 700 - fy), { wash: mixCol('#3F4D55', '#4A2A34', red * .6), fill: '#2E3940', fillOp: 70, tex: .5, ink: null });
  for (let i = -10; i < 28; i++) inkLine([[i * 160, fy + 4], [i * 160 - 60, H + 200]], .5, '#2B3036', 'inkfine', 0);
  inkLine([[-1500, fy], [W + 2100, fy]], 1.1, PAL.ink, 'ink', 0);
  if (red > .02) { boilSeed('lab-alarm'); glow(W / 2, 200, 900, '#FF3030', red * .35 * (.6 + .4 * pulse(t, 2))); }
}
// The Clawd-making machine: a box with a hopper, a crank on the side and an output chute. (x, y) = floor point at its
// centre, s = scale (1 ≈ 360 px wide). crank: angle in radians. lights 0..1. o.jam: shakes when stopped.
function machine(x, y, s, crank, o = {}) {
  boilSeed('machine' + (o.key || ''));
  const P = pts => pts.map(([a, b]) => [x + a * s, y + b * s]);
  const sh = o.shake ? shakeXY(T, 4 * o.shake) : [0, 0];
  push(); translate(sh[0], sh[1]);
  paint(ellPts(x, y + 6 * s, 220 * s, 22 * s, 20), { fill: PAL.ink, fillOp: 70, ink: null });
  paint(P([[-140, -230], [-120, -330], [120, -330], [140, -230]]), { wash: '#B8A27A', fill: '#8E7A56', fillOp: 70, ink: PAL.ink, sw: 1 });   // hopper
  paint(rrPts(x - 170 * s, y - 240 * s, 340 * s, 240 * s, 18 * s), { wash: '#C9C3B4', fill: '#8F8A80', fillOp: 70, tex: .5, ink: PAL.ink, sw: 1.1 });
  paint(rrPts(x - 120 * s, y - 200 * s, 150 * s, 90 * s, 10 * s), { wash: '#2E4A50', fill: '#1E3238', fillOp: 70, ink: PAL.ink, sw: .8 });   // screen
  for (let i = 0; i < 3; i++) {   // blinky dots on the screen (no text)
    const on = (Math.floor(T * 6) + i + (o.key ? 1 : 0)) % 3 === 0 ? 1 : .3;
    paint(ellPts(x + (-85 + i * 40) * s, y - 155 * s, 9 * s, 9 * s, 8), { wash: mixCol('#2E4A50', o.red ? '#FF5050' : '#9FF0C8', on * (o.lights ?? 1)), ink: null });
  }
  paint(P([[60, -190], [130, -190], [130, -110], [60, -110]]), { wash: '#A6A094', ink: PAL.ink, sw: .7 });   // dial
  const na = -2.4 + 1.6 * (.5 + .5 * Math.sin(T * 3 + (o.key ? 2 : 0))) * (o.lights ?? 1);
  inkLine([[x + 95 * s, y - 130 * s], [x + (95 + Math.cos(na) * 28) * s, y + (-130 + Math.sin(na) * 28) * s]], .8, '#C8324A', 'ink', 0);
  // output chute at the front bottom
  paint(P([[-60, -60], [60, -60], [80, 0], [-80, 0]]), { wash: '#3A3440', ink: PAL.ink, sw: .9 });
  // the crank on the right side
  const cx = x + 170 * s, cy = y - 130 * s, hx = cx + Math.cos(crank) * 60 * s, hy = cy + Math.sin(crank) * 60 * s;
  paint(ellPts(cx, cy, 16 * s, 16 * s, 10), { wash: '#6A6478', ink: PAL.ink, sw: .7 });
  inkLine([[cx, cy], [hx, hy]], 2.2 * s, '#6A6478', 'ink', 0);
  paint(rrPts(hx - 10 * s, hy - 30 * s, 20 * s, 40 * s, 8 * s), { wash: '#C8324A', ink: PAL.ink, sw: .6 });
  pop();
  return { handle: [hx, hy], chute: [x, y] };
}

// ---------- the robots (each one builds the next) ----------
// Steel-blue robot Clawds with rivets, a chest panel and an antenna, so they never read as the (clay) troupe. gen 0..1
// shifts them from steel toward Mega-Clawd's violet as the generations climb.
const BOT = { col: '#97ABC0', dk: '#5D7088', lt: '#D2DEEA' };
const botCols = gen => ({ col: mixCol(BOT.col, MEGA.col, gen), dk: mixCol(BOT.dk, MEGA.dk, gen), lt: mixCol(BOT.lt, MEGA.lt, gen) });
function antenna(u, sw, x0 = 0, bulb = '#6FE8F0', key = 0) {
  inkLine([[x0 * u, -8 * u], [x0 * u + .15 * u, -9.4 * u], [x0 * u, -10.4 * u]], sw * 1.1, '#5D6A7A', 'ink', .4);
  const on = .55 + .45 * Math.sin(T * 7 + key);
  paint(ellPts(x0 * u, -10.9 * u, .9 * u, .9 * u, 12), { fill: bulb, fillOp: 90 * on, bleed: .3, ink: null });
  paint(ellPts(x0 * u, -10.9 * u, .55 * u, .55 * u, 12), { wash: mixCol('#FFFFFF', bulb, .5 + .5 * on), ink: PAL.ink, sw: sw * .55 });
}
function botTrim(o = {}) {
  return (u, sw, V, col, dk) => {
    for (const [a, b] of [[-4.4, -7.4], [4.4, -7.4], [-4.4, -2.6], [4.4, -2.6]]) paint(ellPts(a * u, b * u, .28 * u, .28 * u, 8), { wash: mixCol(col, '#FFFFFF', .45), ink: PAL.ink, sw: sw * .35 });
    inkLine([[-4.9 * u, -4.05 * u], [4.9 * u, -4.05 * u]], sw * .45, mixCol(dk, PAL.ink, .3), 'inkfine', 0);   // panel seam
    paint(rrPts(-1.3 * u, -3.65 * u, 2.6 * u, 1.05 * u, .2 * u), { wash: mixCol(dk, PAL.ink, .35), ink: PAL.ink, sw: sw * .4 });   // chest panel
    for (let i = 0; i < 3; i++) {
      const on = (Math.floor(T * 5) + i + (o.key || 0)) % 3 === 0;
      paint(ellPts((-.75 + i * .75) * u, -3.12 * u, .2 * u, .2 * u, 8), { wash: on ? (o.light || '#9FF0C8') : '#4A5260', ink: null });
    }
    if (!o.noAntenna) antenna(u, sw, o.antX ?? 0, o.bulb, o.key || 0);
  };
}
// A robot. gen 0..1 (steel → violet). Defaults to LED eyes; pass eyes: 'red' for the ones that have gone bad.
function bot(x, y, u, gen, o = {}) {
  const c = botCols(gen);
  clawd(x, y, u, { ...c, eyes: 'led', outfit: botTrim({ key: o.botKey || 0, bulb: gen > .7 ? '#FF5A5A' : '#6FE8F0' }), ...o });
}
// A robot under construction: a dashed blueprint outline, filled in from the floor up as p goes 0 → 1.
function blueprint(x, y, u, p, gen = 0, key = '') {
  boilSeed('bp' + key);
  const c = botCols(gen), L = x - 5 * u, R = x + 5 * u, top = y - 8 * u, bod = y - 2 * u;
  paint(rectPts(L, top, 10 * u, 6 * u), { wash: '#BFEFFF', washOp: 90, ink: null });
  for (let k = 1; k < 5; k++) { inkLine([[L + k * 2 * u, top], [L + k * 2 * u, bod]], Math.max(.5, u / 30), '#8AD8F4', 'inkfine', 0); inkLine([[L, top + k * 1.2 * u], [R, top + k * 1.2 * u]], Math.max(.5, u / 30), '#8AD8F4', 'inkfine', 0); }
  const dash = (a, b) => { const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (u * 1.1))); for (let i = 0; i < n; i += 2) inkLine([[lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)], [lerp(a[0], b[0], (i + 1) / n), lerp(a[1], b[1], (i + 1) / n)]], clamp(u / 12, 1.1, 2.6), '#2FA8E8', 'inkfine', 0); };
  dash([L, top], [R, top]); dash([R, top], [R, bod]); dash([R, bod], [L, bod]); dash([L, bod], [L, top]);
  for (const lx of [-4, -2, 1, 3]) { dash([x + lx * u, bod], [x + lx * u, y]); dash([x + (lx + 1) * u, bod], [x + (lx + 1) * u, y]); }
  dash([x, top], [x, top - 2.4 * u]);
  if (u > 50) for (const ex of [-2.5, 2.5]) { const e0 = [x + (ex - .5) * u, y - 7 * u], e1 = [x + (ex + .5) * u, y - 5 * u]; dash([e0[0], e0[1]], [e1[0], e0[1]]); dash([e1[0], e0[1]], [e1[0], e1[1]]); dash([e1[0], e1[1]], [e0[0], e1[1]]); dash([e0[0], e1[1]], [e0[0], e0[1]]); }
  // filled in so far: legs first, then the body rising
  const legK = seg(p, 0, .2), bodyK = seg(p, .2, 1);
  if (legK > 0) for (const lx of [-4, -2, 1, 3]) paint(rectPts(x + lx * u, y - 2.4 * u * legK, u, 2.4 * u * legK), { wash: c.dk, ink: PAL.ink, sw: Math.max(.5, u / 18) });
  if (bodyK > 0) {
    const hgt = 6 * u * bodyK;
    paint(rectPts(L, bod - hgt, 10 * u, hgt), { wash: c.col, fill: c.dk, fillOp: 50, tex: .5, ink: PAL.ink, sw: Math.max(.6, u / 15) });
    inkLine([[L, bod - hgt], [R, bod - hgt]], clamp(u / 8, 1, 3.5), '#FFE08A', 'ink', 0);   // the hot welding edge
  }
}
// Welding / hammer sparks bursting from (x, y): k 0..1 through a burst.
function sparks(x, y, r, k, key = '') {
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < 7; i++) {
    boilSeed('spk' + key + i);
    const a = -Math.PI / 2 + (hash(i * 3.1 + key.length) - .5) * 2.6, d = r * (.3 + easeOut(k) * (.7 + .5 * hash(i))), sz = r * .22 * (1 - k);
    paint(starPts(x + Math.cos(a) * d, y + Math.sin(a) * d + r * .6 * k * k, sz, .3, 4), { wash: i % 2 ? '#FFE08A' : '#FFFFFF', ink: null });
  }
  glow(x, y, r * 1.3, '#FFD070', .7 * (1 - k));
}

// ---------- the executive office (upstairs from the factory) ----------
// Slate walls, a dark carpet, a long window looking down onto the factory floor (tiny robots, sparks).
function office(t, o = {}) {
  const fy = o.floorY ?? 820;
  boilSeed('off-wall');
  paint(rectPts(-1500, -900, W + 3600, fy + 920), { wash: '#5E5A74', ink: null });
  boilSeed('off-window');
  paint(rectPts(-300, 130, W + 600, 430, 4), { wash: '#2E4A54', fill: '#1E3238', fillOp: 70, tex: .4, ink: PAL.ink, sw: 1 });
  for (let i = 0; i < 16; i++) {   // the factory far below: a line of little robots of growing size, and sparks
    boilSeed('off-bot' + i);
    const bu = 3 + (i % 4) * 1.6, bx = -260 + i * 160 + 20 * hash(i), by = 530;
    paint(rectPts(bx, by - 6 * bu, 10 * bu, 6 * bu), { wash: '#8FA3B8', ink: '#1E3238', sw: .5 });
    for (const ex of [2, 7]) paint(rectPts(bx + ex * bu, by - 5 * bu, bu * 1.1, bu * 1.1), { wash: '#9FF0F0', ink: null });
    inkLine([[bx + 5 * bu, by - 6 * bu], [bx + 5 * bu, by - 8 * bu]], .6, '#8FA3B8', 'inkfine', 0);
    if ((Math.floor(t * 4) + i) % 4 === 0) paint(starPts(bx - 8, by - 3 * bu, 12, .3, 4), { wash: '#FFE08A', ink: null });
  }
  for (let i = 0; i < 9; i++) inkLine([[-300 + i * 340, 132], [-300 + i * 340, 558]], 2.2, '#3A3650', 'ink', 0);   // mullions
  inkLine([[-300, 345], [W + 300, 345]], 1.2, '#3A3650', 'ink', 0);
  for (let i = 0; i < 4; i++) inkLine([[200 + i * 420, 180], [330 + i * 420, 300]], .7, '#9FC8D0', 'inkfine', 0);   // glass glints
  boilSeed('off-floor');
  paint(rectPts(-1500, fy, W + 3600, H + 700 - fy), { wash: '#3B3A52', fill: '#2A293C', fillOp: 70, tex: .5, ink: null });
  inkLine([[-1500, fy], [W + 2100, fy]], 1.1, PAL.ink, 'ink', 0);
}
// The freight lift's platform (hazard-striped plate) from x0 to x1 at floor y.
function liftPlate(x0, x1, y) {
  boilSeed('lift');
  paint(rectPts(x0, y - 4, x1 - x0, 34), { wash: '#6A6478', fill: '#4A4458', fillOp: 60, ink: PAL.ink, sw: .9 });
  for (let x = x0 + 10; x < x1 - 30; x += 60) paint([[x, y + 30], [x + 26, y - 4], [x + 50, y - 4], [x + 24, y + 30]], { wash: '#F2C53D', ink: null });
}
// The lift button on its post: a big round button with a down arrow. press 0..1.
function liftButton(x, y, s, press = 0) {
  boilSeed('liftbtn');
  paint(rectPts(x - .4 * s, y - 9 * s, .8 * s, 9 * s), { wash: '#4A4458', ink: PAL.ink, sw: .8 });
  paint(rrPts(x - 1.6 * s, y - 12 * s, 3.2 * s, 3.4 * s, .5 * s), { wash: '#6A6478', ink: PAL.ink, sw: .8 });
  paint(ellPts(x + press * .2 * s, y - 10.3 * s, 1.1 * s, 1.1 * s, 16), { wash: '#F2C53D', fill: '#C8862A', fillOp: 60, ink: PAL.ink, sw: .7 });
  paint([[x - .55 * s, y - 10.6 * s], [x + .55 * s, y - 10.6 * s], [x, y - 9.7 * s]], { wash: PAL.ink, ink: null });
}

// ---------- Mega-Clawd ----------
// The giant the tower ends in: violet, red-eyed, looming. o.friendly swaps to warm eyes after alignment.
function mega(x, y, u, t, o = {}) {
  const friendly = o.friendly || 0;
  const col = mixCol(MEGA.col, PAL.clay, friendly * .35), dk = mixCol(MEGA.dk, PAL.clayDk, friendly * .35), lt = MEGA.lt;
  const glowEyes = (1 - friendly) * (o.eyeGlow ?? 1);
  // the last robot in the line, so it keeps their rivets, panel and antenna (off to one side, clear of its hats)
  const bulb = friendly > .5 ? '#FFD84D' : '#FF5A5A', back = o.outfitBack;
  clawd(x, y, u, { col, dk, lt, eyes: friendly > .5 ? (o.eyes || 'happy') : 'red', mouth: friendly > .5 ? (o.mouth || 'smile') : (o.mouth || null), boilKey: 'mega',
    outfit: botTrim({ antX: -3.3, bulb, light: friendly > .5 ? '#FFD84D' : '#FF7A7A' }), ...o,
    outfitBack: (u2, sw2, V, c2, d2) => { antenna(u2, sw2, 3.3, bulb); if (back) back(u2, sw2, V, c2, d2); } });
  if (glowEyes > .02) for (const s of [-1, 1]) glow(x + (o.dx || 0) * u + s * 2.5 * u, y + (o.dy || 0) * u - 6 * u, 2.2 * u, '#FF3A3A', glowEyes * .8);
}

// ---------- the Capitol chamber ----------
// Cream marble with columns, tall arched windows (Mega-Clawd can loom in them), sap-green carpet.
// o.red 0..1: alarm red. o.grey 0..1: paused (desaturated). o.gold 0..1: aligned warmth.
function capitol(t, o = {}) {
  const fy = o.floorY ?? 760, red = o.red || 0, grey = o.grey || 0, gold = o.gold || 0;
  const tone = c => mixCol(mixCol(mixCol(c, '#C24848', red * .45), '#A9A6B0', grey * .75), '#F0C860', gold * .25);
  boilSeed('cap-wall');
  paint(rectPts(-700, -500, W + 1400, fy + 520), { wash: tone('#EDE2CC'), ink: null });
  // windows between columns
  for (let i = -2; i < 8; i++) {
    boilSeed('win' + i);
    const wx = i * 380 + 120;
    paint(rrPts(wx, 150, 200, 460, 100), { wash: tone(o.sky || '#9CC8E8'), ink: PAL.ink, sw: .8 });
    inkLine([[wx + 100, 152], [wx + 100, 608]], .7, PAL.ink, 'inkfine', 0);
    inkLine([[wx + 2, 380], [wx + 198, 380]], .7, PAL.ink, 'inkfine', 0);
  }
  if (o.window) o.window();   // whatever looms outside (drawn over the glass, under the columns)
  for (let i = -2; i < 9; i++) {
    boilSeed('col' + i);
    const cx = i * 380 - 70;
    paint(rectPts(cx, 90, 90, fy - 90, 2), { wash: tone('#F6EEDD'), fill: tone('#D8CCB2'), fillOp: 60, tex: .4, ink: PAL.ink, sw: .7 });
    for (let k = 1; k < 4; k++) inkLine([[cx + k * 22, 110], [cx + k * 22, fy - 30]], .4, tone('#C2B596'), 'inkfine', 0);
    paint(rectPts(cx - 18, 60, 126, 36), { wash: tone('#F6EEDD'), ink: PAL.ink, sw: .6 });
    paint(rectPts(cx - 14, fy - 34, 118, 34), { wash: tone('#F6EEDD'), ink: PAL.ink, sw: .6 });
  }
  boilSeed('cap-frieze');
  paint(rectPts(-700, -500, W + 1400, 560), { wash: tone('#E2D4B6'), ink: null });
  inkLine([[-700, 60], [W + 700, 60]], 1, PAL.ink, 'ink', 0);
  boilSeed('cap-floor');
  paint(rectPts(-700, fy, W + 1400, H + 500 - fy), { wash: tone('#5E8A52'), fill: tone('#46703E'), fillOp: 70, tex: .5, ink: null });
  for (let i = 0; i < 4; i++) inkLine([[-700, fy + 40 + i * 70], [W + 700, fy + 40 + i * 70]], .5, tone('#3E6236'), 'inkfine', 0);
  inkLine([[-700, fy], [W + 700, fy]], 1.1, PAL.ink, 'ink', 0);
}
// A wooden desk in front of a seated Clawd: (x, y) = floor point, w = width.
function desk(x, y, w, h, o = {}) {
  boilSeed('desk' + x);
  paint(rectPts(x - w / 2, y - h, w, h, 2), { wash: mixCol('#8A5A3A', '#A9A6B0', (o.grey || 0) * .7), fill: '#6A4028', fillOp: 70, tex: .5, ink: PAL.ink, sw: .8 });
  paint(rectPts(x - w / 2 - 10, y - h - 14, w + 20, 16), { wash: mixCol('#A06A44', '#B4B1BA', (o.grey || 0) * .7), ink: PAL.ink, sw: .7 });
}
