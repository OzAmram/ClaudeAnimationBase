// ban_rsi.js: the Ban R-S-I music video: shared helpers. The shots live in s1_intro.js … s5_finale.js (see STORYBOARD.md).

const BAR = n => tOfBeat(4 * n);             // start time of bar n (bar 14 = first vocal, 32 = chorus 1, …)
// A full-frame fade to/from a colour (screen space). k 0..1 = cover.
function cover(k, col = '#0E0A16') { if (k > .005) paint(rectPts(-80, -80, W + 160, H + 160), { wash: col, washOp: 255 * clamp(k), ink: null }); }
// A one-shot spring for mustache twitches and hat bounces at event times.
const twitch = (t, evs, k = 7, w = 26) => ring(t, evs, k, w);

// ---------- hand props (drawn in hand space: +x along the forearm, at the glove) ----------
const PROP = {
  whistle: (u, sw) => { paint(rrPts(.6 * u, -.35 * u, 1.6 * u, .7 * u, .3 * u), { wash: '#C9C7D3', ink: PAL.ink, sw: sw * .5 }); },
  hammer: (u, sw) => {
    paint(rectPts(.3 * u, -.25 * u, 3.6 * u, .5 * u), { wash: '#A06A44', ink: PAL.ink, sw: sw * .5 });
    paint(rectPts(3.4 * u, -1.1 * u, 1.1 * u, 2.2 * u), { wash: '#6A6478', fill: '#4A4458', fillOp: 60, ink: PAL.ink, sw: sw * .6 });
  },
  mic: (u, sw) => {
    paint(rrPts(.2 * u, -.25 * u, 1.9 * u, .5 * u, .2 * u), { wash: '#2F2A3A', ink: PAL.ink, sw: sw * .5 });
    paint(ellPts(2.4 * u, 0, .65 * u, .65 * u, 12), { wash: '#B9B6C6', fill: '#7E7A8E', fillOp: 70, ink: PAL.ink, sw: sw * .5 });
  },
  wrench: (u, sw) => {   // the golden wrench: the tool that builds the next one
    paint(rrPts(.2 * u, -.32 * u, 3.4 * u, .64 * u, .3 * u), { wash: '#F2C53D', fill: '#C8862A', fillOp: 70, ink: PAL.ink, sw: sw * .55 });
    paint([[3.3 * u, -.9 * u], [4.5 * u, -1.15 * u], [4.9 * u, -.45 * u], [4.1 * u, -.2 * u], [4.1 * u, .2 * u], [4.9 * u, .45 * u], [4.5 * u, 1.15 * u], [3.3 * u, .9 * u]], { wash: '#F2C53D', fill: '#C8862A', fillOp: 70, ink: PAL.ink, sw: sw * .55, curv: .3 });
    inkLine([[.6 * u, -.12 * u], [2.6 * u, -.12 * u]], sw * .4, '#FFF0B0', 'inkfine', 0);
  },
  finger: (u, sw) => {   // a pointing finger (for accusing)
    paint(rrPts(.1 * u, -.28 * u, 1.9 * u, .56 * u, .28 * u), { wash: PAL.cream, ink: PAL.ink, sw: sw * .55 });
  },
  megaphone: (u, sw) => {
    paint([[.2 * u, -.4 * u], [3.4 * u, -1.5 * u], [3.4 * u, 1.5 * u], [.2 * u, .4 * u]], { wash: '#E8AA38', fill: '#C8862A', fillOp: 60, ink: PAL.ink, sw: sw * .6 });
    paint(ellPts(3.4 * u, 0, .35 * u, 1.5 * u, 14), { wash: '#F4D088', ink: PAL.ink, sw: sw * .5 });
  },
};
// A spinning lasso loop held up by a hand (screen/world coords): hand point (hx, hy), loop centre above, radius r.
function lasso(hx, hy, cx, cy, r, ang, k = 1, key = '') {
  boilSeed('lasso' + key);
  const rope = '#C8A46A';
  const ry = r * (.28 + .1 * Math.sin(ang * 2));
  const lp = []; for (let i = 0; i <= 26; i++) { const a = ang + i / 26 * TAU; lp.push([cx + Math.cos(a) * r, cy + Math.sin(a) * ry]); }
  inkLine(lp, 2.2 * k, rope, 'ink', .6);
  const near = [cx + Math.cos(ang) * r, cy + Math.sin(ang) * ry];
  inkLine([[hx, hy], [lerp(hx, near[0], .5) + 10, lerp(hy, near[1], .5) - 8], near], 2 * k, rope, 'ink', .5);
}
// Lead Clawd: the plain Clawd, our narrator. Same seed/key everywhere so it blinks on its own clock.
function lead(x, y, u, o = {}) { clawd(x, y, u, { seed: 10, boilKey: o.boilKey ?? 'lead', ...o }); }
// Silhouette colours for an unlit dancer in the dark: still shows its eyes.
const SIL = { col: '#1E1830', dk: '#151022', lt: '#2A2240' };

LOOPS.cast = t => {
  paint(rectPts(-50, -50, W + 100, H + 100), { wash: '#3A2E5A', ink: null });
  const who = [...TROUPE, 'hoodie', 'specs', 'suit'], poses = ['rest', 'X', 'R', 'S', 'I'];
  const p = poses[Math.floor(t) % poses.length];
  who.forEach((w, i) => trouper(130 + i * 207, i % 2 ? 560 : 1000, 11, w, { pose: p }));
};
LOOPS.cast.len = 5;

// The hook poses, big, one per second: rest, X, R, S, I (for reviewing the shapes)
LOOPS.poses = t => {
  paint(rectPts(-50, -50, W + 100, H + 100), { wash: '#3A2E5A', ink: null });
  const p = ['rest', 'X', 'R', 'S', 'I'][Math.floor(t) % 5];
  trouper(960, 960, 52, 'cowboy', { pose: blendPose(p, p, 1), eyes: 'happy', boilKey: 'pz' });
};
LOOPS.poses.len = 5;

// Pose candidates side by side (review): a row of labelled-free dancers in candidate shapes.
const CANDS = {
  // R: one arm curls over the head (the R's top and bowl), the other slashes across the body (its leg). Feet planted.
  RA: { L: [4.5, -1.5], R: [-3.4, -11.6], eL: -1, eR: 1, lenL: 1.2, lenR: 1.3, rot: .04, sq: -.02, dy: 0 },
  RB: { L: [7.2, -.4], R: [-4.2, -12.4], eL: -1, eR: 1, lenL: 1.45, lenR: 1.4, rot: .06, sq: -.02, dy: 0 },
  // S: "Egyptian" arms: one up and one down, elbows out away from the body
  SA: { L: [-7.8, -11.6], R: [7.8, -1.2], eL: 1, eR: 1, lenL: 1.05, lenR: 1.05, rot: -.05, sq: 0, dy: 0 },
  SB: { L: [-5.4, -12.6], R: [5.6, -.6], eL: 1, eR: 1, lenL: 1.25, lenR: 1.25, rot: -.06, sq: 0, dy: 0 },
  SC: { L: [-6.2, -12.8], R: [6.4, -.2], eL: 1, eR: 1, lenL: 1.45, lenR: 1.45, rot: -.08, sq: 0, dy: 0 },
};
LOOPS.cands = t => {
  paint(rectPts(-50, -50, W + 100, H + 100), { wash: '#3A2E5A', ink: null });
  Object.values(CANDS).forEach((p, i) => trouper(190 + i * 385, 900, 19, 'cowboy', { pose: blendPose(p, p, 1), eyes: 'happy', boilKey: 'c' + i }));
};
LOOPS.cands.len = 1;

// The final Ban R-S-I dance, one dancer per move, labelled (a still for teaching the dance).
LOOPS.dance = t => {
  paint(rectPts(-50, -50, W + 100, H + 100), { wash: '#3A2E5A', ink: null });
  const moves = [['X', 'BAAAN'], ['R', 'R'], ['S', 'S'], ['I', 'I']];
  moves.forEach(([p, lab], i) => trouper(285 + i * 450, 790, 23, 'cowboy', { pose: blendPose({ ...POSES[p], dy: 0 }, { ...POSES[p], dy: 0 }, 1), eyes: 'happy', boilKey: 'd' + i }));
};
LOOPS.dance.overlay = c => {
  const moves = [['X', 'BAAAN'], ['R', 'R'], ['S', 'S'], ['I', 'I']];
  c.save();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  moves.forEach(([p, lab], i) => {
    const x = 285 + i * 450, size = lab.length > 1 ? 96 : 150;
    c.font = `${size}px "Permanent Marker", "Comic Sans MS", cursive`;
    c.lineWidth = size * .2; c.strokeStyle = '#2B2233'; const ly = 280; c.strokeText(lab, x, ly);
    c.fillStyle = i ? '#FF8FA3' : '#FFD84D'; c.fillText(lab, x, ly);
    c.font = `40px "Permanent Marker", "Comic Sans MS", cursive`; c.lineWidth = 8;
    const n = `${i + 1}`; c.strokeText(n, x, 865); c.fillStyle = '#FFF5E2'; c.fillText(n, x, 865);
  });
  c.restore();
};
LOOPS.dance.len = 1;
