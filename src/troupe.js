// troupe.js: the disco troupe (six Clawds in costume, with mustaches and long noodle arms), the costume stand-ins
// (Hoodie, Glasses, Congress), the Ban-RSI dance poses, and props shared across the film.
//
//   trouper(x, y, u, who, o)     who: cop | hard | cowboy | biker | sailor | soldier | hoodie | specs | suit | lead
//   o.pose                      a pose name, or a pose object from danceHook() / blendPose()
// Noodle arms are posed by HAND TARGETS in body-local front coordinates (in u), solved with two-bone IK, so poses
// read as shapes (an X overhead, an R, an S, an I) and blends between them travel on arcs.

// ---------- mustaches and face pieces (drawn in face space, after the mouth) ----------
const STACHE_COL = '#3B261F';
function stache(u, kinds, sw, o) {
  for (const kind of [].concat(kinds)) {
    const P = pts => pts.map(([a, b]) => [a * u, b * u]), wig = o.stacheWig || 0;
    if (kind === 'specs') {   // round glasses over the eyes
      for (const s of [-1, 1]) {
        push(); translate(s * 2.5 * u, -6 * u);
        paint(ellPts(0, 0, 1.35 * u, 1.35 * u, 18), { wash: PAL.cream, washOp: 60, ink: PAL.ink, sw: sw * .8 });
        pop();
      }
      inkLine(P([[-1.15, -6.1], [0, -6.4], [1.15, -6.1]]), sw * .7, PAL.ink, 'ink', .5);
      continue;
    }
    // a mustache: two halves meeting under the nose, each swinging with wig (a twitch) for silliness
    for (const s of [-1, 1]) {
      push(); translate(s * .15 * u, -4.85 * u); rotate(s * (wig * .25)); translate(-s * .15 * u, 4.85 * u);
      let pts;
      if (kind === 'handlebar') pts = [[0, -5.05], [1.2, -5.15], [2.3, -4.75], [2.9, -4.95], [3.15, -5.45], [3.45, -4.95], [2.9, -4.35], [1.9, -4.25], [.9, -4.4], [0, -4.6]];
      else if (kind === 'horseshoe') pts = [[0, -5.1], [1.4, -5.15], [2.1, -4.7], [2.2, -2.9], [1.6, -2.9], [1.5, -4.25], [.6, -4.45], [0, -4.6]];
      else pts = [[0, -5.15], [1.3, -5.2], [2.35, -4.85], [2.5, -4.25], [1.9, -4.35], [1.2, -4.15], [.5, -4.35], [0, -4.45]];   // chevron
      paint(P(pts.map(([a, b]) => [s * a, b])), { wash: STACHE_COL, fill: '#5A3A2C', fillOp: 80, ink: PAL.ink, sw: sw * .6, curv: .35 });
      pop();
    }
  }
}

// ---------- hats (extends clawd.js's hat()) ----------
const _baseHat = hat;
hat = function (u, h, sw) {
  const P = pts => pts.map(([a, b]) => [a * u, b * u]);
  if (h === 'cop' || h === 'biker') {
    const crown = h === 'cop' ? '#2E3A6E' : '#26222C', band = h === 'cop' ? PAL.ink : '#3A3440';
    paint(P([[-4.1, -8.3], [-4.9, -11.2], [-2.5, -12.0], [2.5, -12.0], [4.9, -11.2], [4.1, -8.3]]), { wash: crown, ink: PAL.ink, sw: sw * .8, curv: .2 });
    paint(rectPts(-4.2 * u, -9.3 * u, 8.4 * u, 1.1 * u), { wash: band, ink: PAL.ink, sw: sw * .6 });
    paint(P([[-4.3, -8.5], [4.3, -8.5], [3.4, -7.55], [0, -7.3], [-3.4, -7.55]]), { wash: '#18161E', ink: PAL.ink, sw: sw * .6, curv: .4 });   // visor
    inkLine(P([[-2.6, -8.2], [-.8, -7.75]]), sw * .4, '#8C88A0', 'inkfine', .3);   // visor shine
    if (h === 'cop') paint(starPts(0, -10.4 * u, 1.05 * u, .45, 6), { wash: '#F2C53D', fill: PAL.ochre, fillOp: 80, ink: PAL.ink, sw: sw * .5 });
    else for (let i = 0; i < 6; i++) paint(ellPts((-3.4 + i * 1.36) * u, -8.75 * u, .26 * u, .26 * u, 8), { wash: '#D8D6E2', ink: PAL.ink, sw: sw * .3 });   // studs
  } else if (h === 'cowboy') {
    paint(P([[-3, -8.4], [-3.3, -11.6], [-1.6, -12.4], [0, -11.6], [1.6, -12.4], [3.3, -11.6], [3, -8.4]]), { wash: '#9A6338', fill: '#6E4426', fillOp: 70, tex: .6, ink: PAL.ink, sw: sw * .8, curv: .35 });
    paint(rectPts(-3.05 * u, -9.6 * u, 6.1 * u, .8 * u), { wash: PAL.ink, ink: null });
    paint(P([[-7.4, -9.9], [-6.2, -8.6], [-3.5, -8.0], [3.5, -8.0], [6.2, -8.6], [7.4, -9.9], [6.4, -9.2], [3.8, -8.9], [-3.8, -8.9], [-6.4, -9.2]]), { wash: '#A86E40', fill: '#6E4426', fillOp: 60, tex: .6, ink: PAL.ink, sw: sw * .8, curv: .4 });
  } else if (h === 'sailor') {
    paint(P([[-3.6, -8.2], [-2.9, -11.3], [-1.4, -11.8], [1.4, -11.8], [2.9, -11.3], [3.6, -8.2]]), { wash: PAL.cream, fill: '#DDE6F0', fillOp: 70, ink: PAL.ink, sw: sw * .8, curv: .4 });
    paint(P([[-4.3, -9.4], [-3.9, -8.0], [3.9, -8.0], [4.3, -9.4], [0, -9.1]]), { wash: '#FBF8F0', ink: PAL.ink, sw: sw * .7, curv: .3 });   // rolled brim
    inkLine(P([[-3.3, -10.3], [0, -10.05], [3.3, -10.3]]), sw * .9, '#3E5FA8', 'ink', .4);
  } else if (h === 'soldier') {
    const d = []; for (let i = 0; i <= 14; i++) { const a = Math.PI + i / 14 * Math.PI; d.push([Math.cos(a) * 4.4 * u, -8.2 * u + Math.sin(a) * 3.6 * u]); }
    paint(d, { wash: '#6B7A3E', fill: '#4E5A2C', fillOp: 90, tex: .7, ink: PAL.ink, sw: sw * .8 });
    paint(rectPts(-5.3 * u, -8.8 * u, 10.6 * u, .85 * u), { wash: '#5B6934', ink: PAL.ink, sw: sw * .7 });
    for (let i = 0; i < 5; i++) inkLine(P([[-3 + i * 1.5, -11.3 + Math.abs(i - 2) * .5], [-3.6 + i * 1.6, -9.1]]), sw * .35, '#3A4320', 'inkfine', .2);   // netting
    for (const s of [-1, 1]) inkLine(P([[s * 4.9, -8.2], [s * 5.2, -5.2], [s * 4.6, -3.2]]), sw * .5, '#3A4320', 'inkfine', .5);   // chin straps
  } else if (h === 'hoodup') {   // a hoodie's hood framing the top of the head
    paint(P([[-5.6, -3.8], [-5.8, -8.2], [-4.6, -9.6], [0, -10.1], [4.6, -9.6], [5.8, -8.2], [5.6, -3.8], [4.6, -3.9], [4.5, -7.6], [3.6, -8.3], [-3.6, -8.3], [-4.5, -7.6], [-4.6, -3.9]]), { wash: '#8E909C', fill: '#6E707C', fillOp: 70, tex: .6, ink: PAL.ink, sw: sw * .8, curv: .3 });
  } else if (h === 'mortar') {   // graduation mortarboard
    paint(P([[-1.8, -8.0], [-2.0, -9.6], [2.0, -9.6], [1.8, -8.0]]), { wash: '#26222C', ink: PAL.ink, sw: sw * .6 });
    paint(P([[-5.2, -9.9], [0, -11.2], [5.2, -9.9], [0, -8.9]]), { wash: '#2E2A36', ink: PAL.ink, sw: sw * .7 });
    inkLine(P([[0, -10.1], [3.6, -10.0], [4.1, -8.2]]), sw * .6, PAL.ochre, 'ink', .4);
    paint(ellPts(4.1 * u, -7.9 * u, .45 * u, .6 * u, 10), { wash: PAL.ochre, ink: PAL.ink, sw: sw * .4 });
  } else if (h === 'discoband') {   // Mega-Clawd's disco headband, with a feather
    paint(rectPts(-5.1 * u, -8.3 * u, 10.2 * u, 1.0 * u), { wash: '#E2476E', ink: PAL.ink, sw: sw * .5 });
    for (let i = 0; i < 7; i++) paint(ellPts((-4.2 + i * 1.4) * u, -7.8 * u, .22 * u, .22 * u, 8), { wash: PAL.cream, ink: null });
    paint(ribbon(P([[3.6, -8.4], [4.0, -10.0], [5.0, -11.4]]), .55 * u, .12 * u), { wash: PAL.rose, fill: PAL.violet, fillOp: 50, ink: PAL.ink, sw: sw * .5 });
  } else if (h === 'tousle') {   // short, messy brown hair with a swoop at the front
    paint(P([[-4.9, -7.7], [-5.0, -8.6], [-4.2, -9.3], [-2.8, -9.6], [-1.6, -10.1], [-.6, -9.55], [.6, -10.2], [1.7, -9.6], [3.0, -9.9], [3.6, -9.3], [4.7, -9.2], [5.0, -8.5], [4.9, -7.7], [3.2, -8.0], [1.0, -7.7], [-1.4, -8.0], [-3.4, -7.7]]),
      { wash: '#6A4A34', fill: '#4A3222', fillOp: 70, tex: .6, ink: PAL.ink, sw: sw * .7, curv: .4 });
    for (const [a, b, c, d] of [[-3, -8.4, -2.2, -9.2], [-.4, -8.3, .3, -9.4], [2.2, -8.4, 2.9, -9.3]]) inkLine(P([[a, b], [c, d]]), sw * .4, '#3A2618', 'inkfine', .3);
  } else if (h === 'curls') {   // a big mop of dark curls
    const C = [[-4.6, -8.2, 1.0], [-3.4, -9.1, 1.15], [-1.9, -9.7, 1.2], [-.3, -9.95, 1.2], [1.3, -9.8, 1.2], [2.8, -9.3, 1.15], [4.1, -8.6, 1.05], [4.9, -7.6, .85], [-5.1, -7.2, .8],
               [-2.6, -8.6, 1], [.6, -8.8, 1], [3.2, -8.2, .9]];
    for (const [a, b, r] of C) paint(ellPts(a * u, b * u, r * u, r * .92 * u, 12, u * .06), { wash: '#3A2A22', fill: '#24180F', fillOp: 70, tex: .5, ink: PAL.ink, sw: sw * .5 });
    for (const [a, b] of [[-3.4, -9.1], [-.3, -9.95], [2.8, -9.3], [.6, -8.8]]) inkLine(P([[a - .4, b + .2], [a, b - .35], [a + .4, b + .1]]), sw * .35, '#6A5446', 'inkfine', .6);
  } else _baseHat(u, h, sw);
};

// ---------- outfits (body-local face space, drawn over the body wash, under the face) ----------
const OUTFIT = {
  cop: (u, sw) => {
    paint([[-.55 * u, -4.2 * u], [.55 * u, -4.2 * u], [.75 * u, -2.6 * u], [0, -2.15 * u], [-.75 * u, -2.6 * u]], { wash: '#2E3A6E', ink: PAL.ink, sw: sw * .5 });   // tie
    paint(starPts(-3.3 * u, -3.2 * u, .85 * u, .5, 5), { wash: '#F2C53D', fill: PAL.ochre, fillOp: 70, ink: PAL.ink, sw: sw * .45 });   // badge
  },
  hard: (u, sw) => {
    for (const s of [-1, 1]) {
      paint([[s * 5 * u, -5.2 * u], [s * 2.4 * u, -4.4 * u], [s * 1.4 * u, -2.05 * u], [s * 5 * u, -2.05 * u]], { wash: '#F08A2C', fill: '#E06A1C', fillOp: 60, ink: PAL.ink, sw: sw * .5 });
      paint([[s * 5 * u, -3.55 * u], [s * 1.75 * u, -3.55 * u], [s * 1.6 * u, -3.0 * u], [s * 5 * u, -3.0 * u]], { wash: '#E8E6EE', ink: null });   // reflective stripe
    }
  },
  cowboy: (u, sw) => {
    paint([[-4.6 * u, -4.0 * u], [4.6 * u, -4.0 * u], [4.4 * u, -3.4 * u], [1.9 * u, -3.4 * u], [0, -1.9 * u], [-1.9 * u, -3.4 * u], [-4.4 * u, -3.4 * u]], { wash: '#D23A3A', fill: '#A82828', fillOp: 50, ink: PAL.ink, sw: sw * .5 });
    for (const [a, b] of [[-3, -3.7], [-.8, -3.0], [.8, -3.0], [3, -3.7], [0, -2.4], [-1.9, -3.7], [1.9, -3.7]]) paint(ellPts(a * u, b * u, .16 * u, .16 * u, 6), { wash: PAL.cream, ink: null });
  },
  biker: (u, sw) => {
    for (const s of [-1, 1]) {
      paint([[s * 5 * u, -5.6 * u], [s * 2.2 * u, -4.5 * u], [s * 1.2 * u, -2.05 * u], [s * 5 * u, -2.05 * u]], { wash: '#26222C', fill: '#3E3848', fillOp: 70, ink: PAL.ink, sw: sw * .5 });
      for (let i = 0; i < 3; i++) paint(ellPts(s * (2.6 + i * .7) * u, (-4.0 + i * .2) * u, .18 * u, .18 * u, 6), { wash: '#D8D6E2', ink: null });
    }
    inkLine([[-1.6 * u, -3.0 * u], [0, -2.6 * u], [1.6 * u, -3.0 * u]], sw * .6, '#B8B6C2', 'inkfine', .5);   // chain
  },
  sailor: (u, sw) => {
    paint([[-4.2 * u, -4.4 * u], [4.2 * u, -4.4 * u], [2.6 * u, -2.6 * u], [0, -2.05 * u], [-2.6 * u, -2.6 * u]], { wash: '#2F4C94', ink: PAL.ink, sw: sw * .5 });
    inkLine([[-3.5 * u, -4.15 * u], [0, -2.45 * u], [3.5 * u, -4.15 * u]], sw * .5, PAL.cream, 'inkfine', .1);
    paint([[-.7 * u, -3.6 * u], [.7 * u, -3.6 * u], [.4 * u, -2.2 * u], [0, -1.7 * u], [-.4 * u, -2.2 * u]], { wash: '#D23A3A', ink: PAL.ink, sw: sw * .4 });   // neckerchief
  },
  soldier: (u, sw) => {
    for (const [a, b, r] of [[-3.8, -3.0, .9], [3.6, -3.4, .8], [-1.2, -2.6, .6], [2.0, -2.5, .5]]) paint(ellPts(a * u, b * u, r * u, r * .6 * u, 10, u * .1), { wash: '#6B7A3E', washOp: 200, ink: null });   // camo
    inkLine([[-2.6 * u, -4.3 * u], [-1.0 * u, -3.2 * u], [0, -2.9 * u]], sw * .4, '#B8B6C2', 'inkfine', .5);
    inkLine([[2.6 * u, -4.3 * u], [1.0 * u, -3.2 * u], [0, -2.9 * u]], sw * .4, '#B8B6C2', 'inkfine', .5);
    paint(rrPts(-.45 * u, -2.95 * u, .9 * u, 1.1 * u, .25 * u), { wash: '#C9C7D3', ink: PAL.ink, sw: sw * .4 });
  },
  hoodie: (u, sw) => {
    paint(rectPts(-5 * u, -4.4 * u, 10 * u, .5 * u), { wash: '#7E808C', ink: null });   // hood down, bunched at the neckline
    paint(rectPts(-5 * u, -4.2 * u, 10 * u, 2.2 * u), { wash: '#8E909C', fill: '#6E707C', fillOp: 60, ink: null });
    paint(rrPts(-2.4 * u, -3.5 * u, 4.8 * u, 1.3 * u, .4 * u), { wash: '#7E808C', ink: PAL.ink, sw: sw * .4 });   // pocket
    for (const s of [-1, 1]) inkLine([[s * 1.3 * u, -8 * u], [s * 1.25 * u, -6.6 * u], [s * 1.4 * u, -5.3 * u]], sw * .45, PAL.cream, 'inkfine', .3);   // drawstrings
  },
  specs: (u, sw) => {   // blazer
    for (const s of [-1, 1]) paint([[s * 5 * u, -4.6 * u], [s * 1.6 * u, -4.6 * u], [s * .3 * u, -2.05 * u], [s * 5 * u, -2.05 * u]], { wash: '#34406A', fill: '#262E52', fillOp: 60, ink: PAL.ink, sw: sw * .5 });
    paint([[-1.6 * u, -4.6 * u], [1.6 * u, -4.6 * u], [.3 * u, -2.05 * u], [-.3 * u, -2.05 * u]], { wash: '#E9EEF6', ink: null });
  },
  suit: (u, sw) => {
    for (const s of [-1, 1]) paint([[s * 5 * u, -4.6 * u], [s * 1.5 * u, -4.6 * u], [s * .3 * u, -2.05 * u], [s * 5 * u, -2.05 * u]], { wash: '#2C3046', fill: '#1E2134', fillOp: 60, ink: PAL.ink, sw: sw * .5 });
    paint([[-1.5 * u, -4.6 * u], [1.5 * u, -4.6 * u], [.3 * u, -2.05 * u], [-.3 * u, -2.05 * u]], { wash: '#F4F1EA', ink: null });
    paint([[-.4 * u, -4.5 * u], [.4 * u, -4.5 * u], [.5 * u, -2.7 * u], [0, -2.2 * u], [-.5 * u, -2.7 * u]], { wash: '#C8324A', ink: PAL.ink, sw: sw * .4 });
    paint(rectPts(-3.6 * u, -3.9 * u, .8 * u, .5 * u), { wash: PAL.cream, ink: null });   // a pocket square
  },
};

// ---------- cast ----------
const CAST = {
  cop:     { hat: 'cop', stache: 'chevron', outfit: OUTFIT.cop, eyes: 'shades', seed: 1 },
  hard:    { hat: 'hard', stache: 'chevron', outfit: OUTFIT.hard, seed: 2 },
  cowboy:  { hat: 'cowboy', stache: 'handlebar', outfit: OUTFIT.cowboy, seed: 3 },
  biker:   { hat: 'biker', stache: 'horseshoe', outfit: OUTFIT.biker, eyes: 'shades', seed: 4 },
  sailor:  { hat: 'sailor', stache: 'handlebar', outfit: OUTFIT.sailor, seed: 5 },
  soldier: { hat: 'soldier', stache: 'chevron', outfit: OUTFIT.soldier, seed: 6 },
  hoodie:  { hat: 'tousle', outfit: OUTFIT.hoodie, seed: 7 },
  specs:   { hat: 'curls', stache: 'specs', outfit: OUTFIT.specs, seed: 8 },
  suit:    { outfit: OUTFIT.suit, seed: 9 },
  lead:    { seed: 10 },
};
const TROUPE = ['cop', 'hard', 'cowboy', 'biker', 'sailor', 'soldier'];

// ---------- noodle arms ----------
// Shoulders sit high on the body's sides. Hands are targets in body-local front coordinates (u); eL / eR choose which
// way each elbow bends (+1 = up/out, -1 = down/in). Each arm is one tapered ribbon with a white disco glove.
const SHOULDER = { L: [-4.55, -6.2], R: [4.55, -6.2] }, ARM_SEG = 4.3;
function ik(S, Ht, l, bend) {
  let dx = Ht[0] - S[0], dy = Ht[1] - S[1], d = Math.hypot(dx, dy) || 1e-3;
  const dd = Math.min(d, 2 * l * .995), base = Math.atan2(dy, dx), off = Math.acos(clamp(dd / (2 * l), -1, 1));
  const a = base + bend * off;
  const E = [S[0] + Math.cos(a) * l, S[1] + Math.sin(a) * l], H = [S[0] + dx / d * dd, S[1] + dy / d * dd];
  return [E, H];
}
const rs2 = k => boilSeed('noodle ' + k);
function noodleArms(u, sw, o, col, dk) {
  const N = typeof o.noodle === 'string' ? POSES[o.noodle] : o.noodle;
  for (const side of ['L', 'R']) {
    const S = SHOULDER[side], Ht = N[side], s = side === 'L' ? -1 : 1;
    // of the two possible elbows, e = +1 takes the one further out and up, e = -1 the lower one
    const seg = ARM_SEG * (N['len' + side] ?? 1), want = N['e' + side] ?? 1, A = ik(S, Ht, seg, 1), B = ik(S, Ht, seg, -1);
    const score = ([E]) => want > 0 ? Math.abs(E[0]) - .5 * E[1] : E[1] + .8 * Math.abs(E[0]);
    const [E, H] = score(A) >= score(B) ? A : B;
    const pts = [[S[0] - s * .6, S[1] + .2], S, E, H].map(([a, b]) => [a * u, b * u]);
    paint(ribbon(pts, 1.05 * u, .8 * u), { wash: side === 'L' ? col : mixCol(col, dk, .15), fill: dk, fillOp: 40, tex: .5, ink: PAL.ink, sw: sw * .75 });
    // glove: a puffy cream mitten pointing along the forearm, with a thumb
    const ang = Math.atan2(H[1] - E[1], H[0] - E[0]);
    push(); translate(H[0] * u, H[1] * u); rotate(ang);
    paint(ellPts(.35 * u, 0, .95 * u, .8 * u, 14), { wash: PAL.cream, ink: PAL.ink, sw: sw * .6 });
    paint(ellPts(.1 * u, -s * .75 * u, .4 * u, .3 * u, 10, 0, -.5), { wash: PAL.cream, ink: PAL.ink, sw: sw * .5 });
    if (o['hand' + side]) { rs2('hand' + side + (o.boilKey ?? '')); o['hand' + side](u, sw, ang); }   // a held prop, in hand space (+x along the forearm)
    pop();
  }
}

// ---------- poses ----------
// L / R: hand targets (u). eL / eR: elbow bend. body: rot, sq, dy, kick ([leg, angle]), dx.
const POSES = {
  rest:   { L: [-6.6, -1.2], R: [6.6, -1.2], eL: -1, eR: -1, rot: 0, sq: 0, dy: 0 },
  hip:    { L: [-5.4, -3.6], R: [5.4, -3.6], eL: 1, eR: 1, rot: 0, sq: 0, dy: 0 },
  X:      { L: [3.4, -14.4], R: [-3.4, -14.0], eL: 1, eR: 1, rot: 0, sq: -.08, dy: -.3 },
  R:      { L: [7.2, -.4], R: [-4.2, -12.4], eL: -1, eR: 1, lenL: 1.45, lenR: 1.4, rot: .06, sq: -.02, dy: 0 },   // curl over head + slash across body
  S:      { L: [-5.4, -12.6], R: [5.6, -.6], eL: 1, eR: 1, lenL: 1.25, lenR: 1.25, rot: -.06, sq: 0, dy: 0 },   // rounded Egyptian arms
  I:      { L: [-.55, -15.2], R: [.55, -15.2], eL: 1, eR: 1, rot: 0, sq: -.16, dy: -.6 },
  pointU: { L: [-5.4, -3.6], R: [8.2, -11.8], eL: 1, eR: 1, rot: .06, sq: -.03, dy: 0 },          // disco point up-right
  pointD: { L: [-5.4, -3.6], R: [7.6, -.2], eL: 1, eR: -1, rot: -.04, sq: .05, dy: 0 },
  up:     { L: [-7.2, -12.6], R: [7.2, -12.6], eL: 1, eR: 1, rot: 0, sq: -.06, dy: -.2 },         // both arms up in a V
  shrug:  { L: [-7.4, -6.6], R: [7.4, -6.6], eL: -1, eR: -1, rot: 0, sq: .04, dy: 0 },
  cross:  { L: [3.6, -3.8], R: [-3.6, -4.4], eL: -1, eR: -1, rot: 0, sq: .03, dy: 0 },            // arms folded across the belly
  salute: { L: [-5.6, -3.4], R: [2.6, -8.4], eL: 1, eR: 1, rot: -.03, sq: -.05, dy: 0 },
  stop:   { L: [-5.4, -3.6], R: [10.4, -6.8], eL: 1, eR: 1, rot: .05, sq: -.03, dy: 0 },          // traffic-cop STOP
  hug:    { L: [-2.4, -4.0], R: [2.4, -4.0], eL: -1, eR: -1, rot: 0, sq: .03, dy: 0 },
  me:     { L: [-5.4, -2.6], R: [.9, -4.6], eL: -1, eR: -1, rot: -.04, sq: .03, dy: 0 },             // "who, me?"
  accuse: { L: [-5.6, -3.0], R: [11.2, -7.6], eL: -1, eR: 1, rot: .08, sq: -.04, dy: 0 },          // a long accusing point
  clap:   { L: [.5, -3.4], R: [-.5, -3.4], eL: -1, eR: -1, rot: 0, sq: 0, dy: 0 },
};
// Blend two poses (k 0..1). Hand targets travel on a small arc so they never pass through the body in a straight line.
function blendPose(A, B, k) {
  A = typeof A === 'string' ? POSES[A] : A; B = typeof B === 'string' ? POSES[B] : B;
  const arc = 2.2 * Math.sin(Math.PI * clamp(k));
  const hand = (a, b, s) => [lerp(a[0], b[0], k) + s * arc * .4, lerp(a[1], b[1], k) - arc];
  return { L: hand(A.L, B.L, -1), R: hand(A.R, B.R, 1), eL: k < .5 ? A.eL : B.eL, eR: k < .5 ? A.eR : B.eR,
           lenL: lerp(A.lenL ?? 1, B.lenL ?? 1, k), lenR: lerp(A.lenR ?? 1, B.lenR ?? 1, k),
           rot: lerp(A.rot || 0, B.rot || 0, k), sq: lerp(A.sq || 0, B.sq || 0, k), dy: lerp(A.dy || 0, B.dy || 0, k),
           kick: k < .5 ? A.kick && [A.kick[0], A.kick[1] * (1 - 2 * k)] : B.kick && [B.kick[0], B.kick[1] * (2 * k - 1)] };
}
// A pose timeline: keys = [[t, poseName or pose], ...]. Each change snaps in over `snap` s with overshoot (fast
// action), then holds; holds breathe on the beat so nothing is ever still.
function poseAt(t, keys, snap = .13) {
  let i = 0; while (i + 1 < keys.length && t >= keys[i + 1][0]) i++;
  const [tc, name] = keys[i], cur = typeof name === 'string' ? POSES[name] : name;
  let p;
  if (i > 0 && t - tc < snap * 3) {
    const prevName = keys[i - 1][1], k = backOut(seg(t, tc - snap * .35, tc + snap));
    p = blendPose(prevName, cur, clamp(k, 0, 1.15));
    if (k > 1) { const over = k - 1; p.L = [p.L[0], p.L[1] - over * 2]; p.R = [p.R[0], p.R[1] - over * 2]; }
  } else p = blendPose(cur, cur, 1);
  const b = pulse(t, 5);
  p.sq += .05 * b; p.L = [p.L[0], p.L[1] + .25 * Math.sin(bpOf(t) * Math.PI)]; p.R = [p.R[0], p.R[1] - .25 * Math.sin(bpOf(t) * Math.PI)];
  return p;
}

// ---------- the Ban R-S-I hook ----------
// Pose keys for a half-chorus (or an outro pair) whose high line starts at `hi` and low line at `lo` (absolute times,
// see lyrics.js HOOK). d = this dancer's small personal delay, so the line never moves as one block.
function hookKeys(line, d = 0, between = 'pointU') {
  const k = [];
  for (const l of line) {
    k.push([l.B - .16 + d, 'hip'], [l.B + d, 'X'], [l.R + d, 'R'], [l.S + d, 'S'], [l.I + d, 'I']);
    k.push([l.I + .55 + d, between], [l.I + 1.0 + d, between === 'pointU' ? 'pointD' : 'hip'], [l.I + 1.45 + d, between]);
  }
  return k.sort((a, b) => a[0] - b[0]);
}
// The hook lines (from lyrics.js) whose first word falls in [a, b).
const hookLines = (a, b) => LYRICS.filter(l => l.hook && l.B >= a && l.B < b);
// A body pose from a noodle pose: spread into clawd() along with noodle.
function poseBody(p) { return { rot: p.rot || 0, sq: p.sq || 0, dy: p.dy || 0, kick: p.kick, noodle: p }; }

// ---------- a cast member ----------
function trouper(x, y, u, who, o = {}) {
  const C = CAST[who] || {};
  const pose = o.pose ? (typeof o.pose === 'string' ? blendPose(o.pose, o.pose, 1) : o.pose) : null;
  const body = pose ? poseBody(pose) : {};
  const opts = { hat: C.hat, stache: C.stache, outfit: C.outfit, eyes: C.eyes, seed: C.seed, ...o };
  delete opts.pose;
  if (pose) { opts.noodle = pose; opts.rot = (o.rot || 0) + body.rot; opts.sq = (o.sq || 0) + body.sq; opts.dy = (o.dy || 0) + body.dy; if (body.kick) opts.kick = body.kick; }
  if (C.eyes === 'shades' && !o.noShades) opts.eyes = 'shades';   // the cop and the biker never take their shades off
  clawd(x, y, u, opts);
}

// ---------- shared props ----------
// The big red OFF button on its little pedestal. press 0..1 pushes the cap down. (x, y) = floor point.
function offButton(x, y, s, o = {}) {
  boilSeed('offbtn' + (o.key || ''));
  const P = pts => pts.map(([a, b]) => [x + a * s, y + b * s]), pr = clamp(o.press || 0);
  paint(ellPts(x, y + .1 * s, 2.6 * s, .45 * s, 18), { fill: PAL.ink, fillOp: 70, bleed: .2, ink: null });   // shadow
  paint(P([[-1.6, 0], [-1.3, -3.2], [1.3, -3.2], [1.6, 0]]), { wash: '#4A4458', fill: '#2F2A3A', fillOp: 60, ink: PAL.ink, sw: s / 30 });   // pedestal
  paint(P([[-2.0, -3.1], [2.0, -3.1], [2.0, -3.7], [-2.0, -3.7]]), { wash: '#6A6478', ink: PAL.ink, sw: s / 30 });   // top plate
  if (o.glow) glow(x, y - 4.6 * s, 4.5 * s, '#FF5A4A', o.glow);
  const top = -4.9 + pr * .8;
  paint(P([[-1.4, -3.7], [-1.45, top + .5], [-1.0, top], [1.0, top], [1.45, top + .5], [1.4, -3.7]]), { wash: '#E0393A', fill: '#B02028', fillOp: 70, ink: PAL.ink, sw: s / 26, curv: .4 });
  inkLine([[x - .8 * s, y + (top + .35) * s], [x - .2 * s, y + (top + .15) * s]], s / 40, '#FFB0A0', 'inkfine', .3);   // shine
  // a power symbol painted on the cap: a broken ring and a stroke (a symbol, not lettering)
  const cy = y + (top + 1.15) * s, r = .42 * s, ring = [];
  for (let i = 0; i <= 14; i++) { const a = -Math.PI / 2 + .55 + i / 14 * (TAU - 1.1); ring.push([x + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  inkLine(ring, s / 34, PAL.cream, 'ink', .5); inkLine([[x, cy - r * 1.25], [x, cy - r * .15]], s / 34, PAL.cream, 'ink', 0);
}
// A handheld microphone for an arm hook (draws at the arm tip, pointing along the arm, head up).
function micProp(u, sw) {
  push(); rotate(-1.2);
  paint(rrPts(-.3 * u, -.25 * u, 2.2 * u, .55 * u, .2 * u), { wash: '#2F2A3A', ink: PAL.ink, sw: sw * .6 });
  paint(ellPts(2.3 * u, 0, .7 * u, .7 * u, 12), { wash: '#B9B6C6', fill: '#7E7A8E', fillOp: 70, ink: PAL.ink, sw: sw * .6 });
  pop();
}
// A giant human hand reaching down from above (wrist at the top). (x, y) = palm centre, s = scale, open 0..1 spreads
// the fingers, rot tilts it. grip true curls the fingers (holding something).
function humanHand(x, y, s, o = {}) {
  boilSeed('hand' + (o.key || ''));
  push(); translate(x, y); rotate(o.rot || 0); if (o.flip) scale(-1, 1);
  const skin = '#F2C3A0', skinDk = '#D99A78', sw = s / 40;
  // sleeve cuff and arm reaching up out of frame
  paint(rectPts(-1.5 * s, -9 * s, 3 * s, 7.4 * s), { wash: '#5A6FB0', fill: '#3E4E8A', fillOp: 60, ink: PAL.ink, sw });
  paint(rectPts(-1.65 * s, -2.4 * s, 3.3 * s, .9 * s), { wash: '#F4F1EA', ink: PAL.ink, sw });
  // palm
  paint(rrPts(-1.35 * s, -1.6 * s, 2.7 * s, 2.6 * s, .8 * s), { wash: skin, fill: skinDk, fillOp: 50, ink: PAL.ink, sw });
  const op = o.open ?? .5, grip = o.grip ? 1 : 0;
  for (let i = 0; i < 4; i++) {
    const fx = (-1.0 + i * .68) * s, a = Math.PI / 2 + (i - 1.5) * .16 * op, len = (1.7 + .3 * (i === 1 || i === 2)) * s * (1 - .55 * grip);
    paint(ribbon([[fx, .7 * s], [fx + Math.cos(a) * len * .5, .7 * s + Math.sin(a) * len * .5], [fx + Math.cos(a) * len, .7 * s + Math.sin(a) * len]], .62 * s, .52 * s), { wash: skin, ink: PAL.ink, sw: sw * .9 });
  }
  paint(ribbon([[-1.2 * s, -.2 * s], [-1.9 * s, .4 * s], [-2.1 * s * (1 - .3 * grip), 1.1 * s]], .66 * s, .55 * s), { wash: skin, ink: PAL.ink, sw: sw * .9 });   // thumb
  pop();
}
