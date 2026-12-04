// s5_finale.js: shots W–Ω (126.5 – 174.72): chorus 2 with everyone (Congress and the CEOs on a riser, Mega-Clawd as
// dancer #7 at the back), the human hand, the fake faint caught, the OFF button installed, the outro and the ending.
(() => {
  const FY = 860, RY = 600;   // front line floor, riser floor
  const BACK = ['hoodie', 'suit', 'suit', 'suit', 'specs'];
  // the riser and everyone on it, plus Mega-Clawd behind, all doing the hook (a beat-fraction late: they're learning)
  function backRow(t, a, b, o = {}) {
    const lines = hookLines(a, b);
    const mpose = poseAt(t, [[a - 2, 'hip'], ...hookKeys(lines, .07, 'up')], .16);
    const mu = o.megaU ?? 46, my = RY + 40;
    if (o.mega !== false) {
      mega(960, my, mu, t, { ...poseBody(mpose), ...feel('excited', t), friendly: 1, eyes: 'happy', mouth: 'grin', emote: null, hat: 'discoband', tint: null, noShadow: true, ...(o.megaO || {}) });
    }
    boilSeed('riser');
    paint(rectPts(220, RY, 1480, 70, 3), { wash: '#4A3A6A', fill: '#2E2448', fillOp: 70, ink: PAL.ink, sw: 1 });
    for (let i = 0; i < 6; i++) paint(rectPts(240 + i * 245, RY + 14, 200, 40), { wash: mixCol('#4A3A6A', DISCO.tiles[(i + beatN(t)) % 5], .6 * pulse(t, 3)), ink: null });
    BACK.forEach((w, i) => {
      const x = 360 + i * 300, p = poseAt(t, [[a - 2, 'hip'], ...hookKeys(lines, .09 + .02 * i, i % 2 ? 'pointU' : 'pointD')], .14);
      trouper(x, RY, 12, w, { ...feel(['happy', 'excited', 'playful', 'happy', 'cool'][i], t + i * .2), emote: null, tint: null, hat: w === 'suit' ? 'hard' : undefined, pose: p, boilKey: 'back' + i });
    });
  }
  function confetti(t, t0, n = 60, key = '') {
    if (t < t0) return;
    for (let i = 0; i < n; i++) {
      const st = t0 + hash(i + 1) * 3, a = t - st; if (a < 0) continue;
      const x = hash(i * 3 + 2) * (W + 400) - 200 + 60 * Math.sin(a * 2 + i), y = -40 + a * (220 + 120 * hash(i + 9));
      if (y > H + 40) continue;
      boilSeed('conf' + key + i);
      push(); translate(x, y); rotate(a * (3 + 4 * hash(i + 4)) + i);
      paint(rectPts(-9, -5 * Math.abs(Math.cos(a * 5 + i)) - 1, 18, 10 * Math.abs(Math.cos(a * 5 + i)) + 2), { wash: DISCO.tiles[i % 5], ink: null });
      pop();
    }
  }

  // ---------- W: dance #3, everyone ----------
  function shotW(t, lt, dur) {
    hookShot(t, lt, dur, 126, 132, { zoom: .94, camY: 470, y: FY, u: 18, spacing: 250, behind: () => backRow(t, 126, 132) });
    if (lt < .3) brushWipe(.5 + lt / .6, [PAL.rose, PAL.violet]);
  }

  // ---------- X: the hand dances, pets the giant; the fake faint, caught ----------
  function shotX(t, lt, dur) {
    const tWheel = 135.42, tSo = 137.04, tDie = 138.46, tReal = 139.38;
    const cx = kf(t, [[132.06, 620], [tWheel - .3, 700], [tWheel + .2, 1360], [tSo - .2, 1400], [tSo + .3, 960]]);
    camBegin(cx, 520, 1.05);
    discoStage(t, { lit: 1, tiles: 1, specks: 1, floorY: FY - 40, flashAt: [132.06, tWheel, tReal] });
    discoBall(960, 150, 52, t, { top: -300 });
    // Mega-Clawd on the right, swaying; purrs under the hand
    const pet = t > tWheel && t < tSo + .4;
    const mm = pet ? feel('love', t) : feel('happy', t);
    const mg = move('sway', t);
    mega(1620, FY, 44, t, { ...mm, friendly: 1, eyes: pet ? 'closed' : 'happy', mouth: pet ? 'cat' : 'grin', emote: pet ? 'hearts' : null, emoteK: 1, emoteAge: t - tWheel, hat: 'discoband', tint: null, dx: mg.dx * .3, rot: mg.rot * .5, aL: mg.aL, aR: mg.aR });
    // the cowboy and the hand dance in the loop (left), then the hand floats to the giant's head
    const handK = ease(seg(t, tWheel - .3, tWheel + .3));
    const bp = bpOf(t), sway = Math.sin(bp * Math.PI);
    const hX = lerp(820 + 140 * sway, 1600 + 30 * Math.sin(t * 6), handK), hY = lerp(330 + 30 * Math.abs(Math.cos(bp * Math.PI)), 1, handK) + (pet ? FY - 9.4 * 44 - 160 + 10 * Math.sin(t * 6) : 0) * handK;
    if (t < tSo + .4) {
      const cp = poseAt(t, [[130, 'hip'], ...[0, 1, 2, 3, 4, 5].map(k => [tOfBeat(Math.floor(bpOf(132.06)) + k), k % 2 ? 'pointD' : { L: [-5.4, -3.6], R: [3.4, -14.2], eL: 1, eR: 1, rot: .04, sq: -.05, dy: 0 }])]);
      trouper(560, FY, 24, 'cowboy', { ...feel('playful', t), emote: null, pose: cp, stacheWig: twitch(t, [132.1, 133.9]), boilKey: 'cowX' });
      const crx = 560 + cp.R[0] * 24, cry = FY + cp.R[1] * 24;
      if (handK < 1) { boilSeed('ropeX'); inkLine([[crx, cry], [lerp(crx, hX, .5), Math.max(cry, hY - 150) + 40], [hX - 10, hY - 150]], 2.2, '#C8A46A', 'ink', .5); }
      humanHand(hX, hY, 48, { open: pet ? .3 : .5 + .5 * Math.sin(t * 8), rot: pet ? .15 * Math.sin(t * 6) : .25 * sway, key: 'X' });
      if (handK < 1) { boilSeed('wl2'); const wl = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU; wl.push([hX + Math.cos(a) * 86, hY - 150 + Math.sin(a) * 20]); } inkLine(wl, 2.2, '#C8A46A', 'ink', .5); }
    }
    // the soldier swoons on "die", and the whole troupe dives in and catches him overhead; he pouts on "real"
    if (t > tSo - .3) {
      const XS = [640, 800, 1120, 1280, 960];
      const catchK = backOut(seg(t, tDie, tDie + .35)), lift = ease(seg(t, tDie + .1, tDie + .5));
      ['cop', 'hard', 'biker', 'sailor', 'cowboy'].forEach((w, i) => {
        const from = i < 2 || i === 4 ? -250 - i * 100 : W + 250 + i * 80, x = lerp(from, XS[i], easeOut(seg(t, tDie - .15, tDie + .3)));
        trouper(x, FY, 18, w, { ...feel(t > tReal ? 'laugh' : 'determined', t + i * .3), emote: null, pose: t > tDie ? 'up' : 'hip', boilKey: 'catch' + i });
      });
      const sx = 960, sy = lerp(FY, FY - 300, lift);
      const sMood = emotions(t, [[tSo - 1, 'happy'], [tDie - .2, 'scared', { emote: null }], [tDie + .1, 'ko'], [tReal, 'shy', { mouth: 'pout' }]], { take: .8 });
      trouper(sx, sy, 20, 'soldier', { ...sMood, tint: null, mouth: t > tReal ? 'pout' : sMood.mouth, rot: -1.5 * ease(seg(t, tDie - .2, tDie + .15)) * (1 - .0 * lift), pose: 'rest', noShadow: t > tDie, boilKey: 'soldierX' });
    }
    camEnd();
    if (lt > dur - .2) flash(seg(lt, dur - .2, dur) * .8, '#FFF4D8');
  }

  // ---------- Y: dance #4, close, signs and confetti ----------
  function shotY(t, lt, dur) {
    hookShot(t, lt, dur, 141, 147, { signs: true, zoom: 1.18, camY: 480, y: FY, u: 20, spacing: 250, key: 'Y', rot: .02, front: () => {} });
    confetti(t, 141.84, 70, 'Y');
    if (lt < .2) flash(.8 * (1 - lt / .2), '#FFF4D8');
  }

  // ---------- Z: "cure / rich" callbacks; Mega shows the OFF button on its back, the hand on it, a wink ----------
  function shotZ(t, lt, dur) {
    const tTurn = 152.22, tOff = 153.74, tWink = 154.5;
    const zoomK = ease(seg(t, tTurn - .3, tTurn + .5));
    camBegin(lerp(960, 1080, zoomK), lerp(520, 420, zoomK), lerp(1, 1.25, zoomK));
    discoStage(t, { lit: 1, tiles: 1, specks: 1, floorY: FY - 40 });
    discoBall(960, 150, 52, t, { top: -300 });
    // Mega-Clawd centre-back: dancing, then turns its back to show the button
    const mv = move('bounce', t);
    const turnO = t < tTurn ? { view: 'front' } : t < tWink - .3 ? turn(t, tTurn, tTurn + .25, 0, .5) : turn(t, tWink - .3, tWink - .1, .5, .62);
    const mm = t < tWink - .1 ? feel('happy', t) : feel('playful', t);
    mega(1080, FY - 30, 52, t, { ...mm, ...turnO, friendly: 1, eyes: t > tWink - .1 ? 'wink' : 'happy', mouth: t > tWink - .1 ? 'tongue' : 'grin', emote: null, hat: 'discoband', tint: null,
      dy: t < tTurn ? mv.dy * .5 : 0, aL: t < tTurn ? mv.aL : .2, aR: t < tTurn ? mv.aR : .2,
      outfitBack: (u, sw) => { offButton(0, -2.3 * u, u / 1.5, { glow: .6, key: 'mega', press: t > tOff + .1 ? .25 : 0 }); } });
    // the hand comes down and rests a finger on it
    if (t > tOff - .5) {
      const k = easeOut(seg(t, tOff - .5, tOff));
      humanHand(1080 + 60, lerp(-400, FY - 30 - 2.3 * 52 - 4.9 * 52 / 1.5 - 100, k), 40, { open: .2, key: 'Z', rot: -.1 });
    }
    // left and right: the cured Clawd dancing with Lead, coins on the CEOs
    const fade = 1 - zoomK;
    if (fade > .02) {
      clawd(380, FY, 18, { ...move('hop', t), ...feel('excited', t), tint: 'rosy', tintK: .4, boilKey: 'curedZ' });
      lead(600, FY, 18, { ...move('shimmy', t), ...feel('happy', t), boilKey: 'leadZ' });
      ['hoodie', 'specs'].forEach((w, i) => trouper(1500 + i * 230, FY, 18, w, { ...move(i ? 'roof' : 'shimmy', t, i), ...feel('starstruck', t + i), emote: null, boilKey: 'richZ' + i }));
      coinRain(t, 150.4, 1350, 1900, FY, 22, 'Z');
    }
    camEnd();
    if (lt < .2) flash(.6 * (1 - lt / .2), '#FFF4D8');
  }

  // ---------- Ω1: the final hooks, pulling back wider and wider ----------
  function shotO1(t, lt, dur) {
    const k = ease(seg(t, 157.0, 166.4));
    hookShot(t, lt, dur, 156.5, 168, { zoom: lerp(1.1, .66, k), camY: lerp(500, 420, k), y: FY, u: 18, spacing: 250, punch: .02, behind: () => backRow(t, 156.5, 172) });
    confetti(t, 157.0, 50, 'O1');
    if (lt < .2) flash(.8 * (1 - lt / .2), '#FFF4D8');
  }

  // ---------- Ω2: the last "Baaan R-S-I"; the troupe keeps dancing as the lights dim and fade to black ----------
  function shotO2(t, lt, dur) {
    const dark = ease(seg(t, 169.9, 171.2));
    camBegin(960, 420, .66);
    discoStage(t, { lit: lerp(1, .12, dark), tiles: lerp(1, 0, dark), specks: 1 - dark, floorY: FY - 40 });
    discoBall(960, 150, 52, t, { top: -300, glow: 1 - dark * .7 });
    backRow(t, 156.5, 172);
    hookDance(t, 168, 172, { y: FY, u: 18, spacing: 250 });
    camEnd();
    cover(ease(seg(t, 170.2, 171.6)));
  }

  shots([[126.5, shotW], [132.0, shotX], [141.84 - .12, shotY], [147.56, shotZ], [BAR(82) - .1, shotO1], [166.49, shotO2]]);
})();
