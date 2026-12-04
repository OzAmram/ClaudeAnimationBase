// s1_intro.js: shots A–C (0 – 28.49): the dark stage, the troupe reveal, the mic.
(() => {
  const FY = 860;

  // ---------- A (0 – bar 4): empty dark stage, the disco ball, the OFF button, Lead sneaks in ----------
  function shotA(t, lt, dur) {
    const push = ease(lt / dur);
    camBegin(960, 560 - 30 * push, 1 + .06 * push);
    const ballIn = seg(t, .3, 3.5), ballY = lerp(-180, 250, easeOut(ballIn)) + 26 * spring(t, 3.5, 4, 11);
    discoStage(t, { lit: .16 + .1 * seg(t, 3.4, 5), tiles: .08 * seg(t, 5.5, 6.5), specks: .55 * seg(t, 3.4, 4.6), floorY: FY - 40 });
    discoBall(960, ballY, 62, t, { glow: .3 + .7 * seg(t, 3.4, 4.4) });
    // the spotlight bangs on at bar 2, with a flicker
    const tb = BAR(2), age = t - tb;
    const sk = t < tb ? 0 : age < .22 ? (hash(Math.floor(t * 24)) > .35 ? 1 : .25) : 1;
    spotlight(960, -120, 960, FY - 10, 400, sk, DISCO.warm, 'A');
    offButton(960, FY - 6, 15, { glow: sk * (.45 + .2 * pulse(t, 3)), press: 0 });
    // Lead tiptoes in (bar 3), stops, peers at the button
    const ta = BAR(3), st = stroll(t, ta, ta + 1.45, -180, 690, 15);
    const sneak = t > ta && t < ta + 1.45 ? Math.abs(Math.sin((t - ta) * 7)) : 0;
    const mood = emotions(t, [[0, 'suspicious'], [ta + 1.5, 'thinking', { lookX: .9, lookY: .3 }], [dur - .5, 'surprised', { lookX: .9, lookY: -.6 }]], { take: .7 });
    lead(st.x, FY, 15, { ...mood, view: t < ta + 1.45 ? 'side' : 'q', walk: st.walk * 1.4, dy: mood.dy - 1.6 * sneak, sq: mood.sq - .06 * sneak, aL: .9, aR: .9 });
    camEnd();
    cover(1 - ease(seg(t, .1, 1.7)));
  }

  // ---------- B (bar 4 – bar 10): the reveal, one dancer a bar ----------
  const BX = i => 520 + i * 470, BU = 24;
  function shotB(t, lt, dur) {
    const R = i => BAR(4 + i), end = R(0) + dur;
    const keys = [[R(0), BX(0) - 50]];
    for (let i = 1; i < 6; i++) keys.push([R(i) - .6, BX(i - 1) + 50], [R(i) - .04, BX(i) - 50]);
    keys.push([end - .35, BX(5) + 70], [end, BX(5) + 620]);
    const cx = kf(t, keys, x => x < 1 ? ease(x) : 1);
    const whip = seg(t, end - .35, end);
    camBegin(cx + (whip > 0 ? 400 * easeIn(whip) : 0), 560, 1.15);
    discoStage(t, { lit: .22, tiles: .12, specks: .45, floorY: FY - 40, c0: -2, c1: 24 });
    for (let i = 0; i < 6; i++) {
      const x = BX(i), a = t - R(i), on = a >= 0, fl = on ? Math.exp(-a * 7) : 0;
      spotlight(x, -260, x, FY - 6, 440, on ? .9 + .3 * fl : 0, DISCO.warm, 'B' + i);
      if (on && a < .15) glow(x, FY - 200, 500, '#FFF0C0', .7 * (1 - a / .15));
      const who = TROUPE[i], wig = .9 * twitch(t, [R(i) + .35, R(i) + .75, R(i) + 1.15]);
      if (!on) {   // a dark silhouette with eyes, bobbing to the beat, glancing at the lit ones
        const b = Math.abs(Math.sin(bpOf(t) * Math.PI));
        trouper(x, FY, BU, who, { ...SIL, hat: null, stache: null, outfit: null, noShades: true, eyes: 'blank', lookX: -.6, dy: -.25 * b, pose: 'rest', boilKey: 'B' + i });
        continue;
      }
      const tk = take(t, R(i), 1.1);
      let pose, extra = {};
      const bp = bpOf(t), beatK = Math.floor(bp) % 2;
      if (who === 'cop') {   // whistle and STOP hand
        pose = poseAt(t, [[R(i) - 1, 'rest'], [R(i), 'stop'], [R(i) + 1.0, 'pointU']]);
        extra = { draw: (u, sw) => { PROP.whistle(u, sw); }, ...feel('cool', t), mouth: null };
        if (a < 1.0) for (let k = 0; k < 3; k++) { boilSeed('blow' + k); const ph = frac(a * 2.5 + k / 3); inkLine([[x + 2.5 * BU + ph * 60, FY - 4.3 * BU - (k - 1) * 20 * ph], [x + 2.5 * BU + ph * 60 + 30, FY - 4.3 * BU - (k - 1) * 30 * ph]], 1, PAL.cream, 'ink', 0); }
      } else if (who === 'hard') {   // hammer swings on every beat
        const up = { L: [-5.4, -3.6], R: [6.8, -12.6], eL: 1, eR: 1, rot: -.05, sq: -.04, dy: 0 }, down = { L: [-5.4, -3.6], R: [8.6, -3.4], eL: 1, eR: 1, rot: .06, sq: .08, dy: 0 };
        const keysH = [[R(i) - 1, 'rest']]; for (let k = 0; k < 4; k++) { const tb2 = tOfBeat(Math.floor(bpOf(R(i))) + k); keysH.push([tb2 - .22, up], [tb2, down]); }
        pose = poseAt(t, keysH, .1); extra = { ...feel('determined', t), handR: PROP.hammer };
        const lastHit = tOfBeat(Math.floor(bp)); if (t - lastHit < .3 && a > .1) emote('spark', x + 9.5 * BU, FY - 2 * BU, BU * .8, 1, t - lastHit);
      } else if (who === 'cowboy') {   // lasso twirl
        pose = poseAt(t, [[R(i) - 1, 'rest'], [R(i), { L: [-5.4, -3.6], R: [3.4, -14.2], eL: 1, eR: 1, rot: .04, sq: -.05, dy: 0 }]]);
        extra = { ...feel('happy', t), mouth: 'grin' };
      } else if (who === 'biker') {   // revs imaginary handlebars
        const rev = Math.sin(t * 40) * .25 * Math.exp(-((a % 1) * 2));
        pose = poseAt(t, [[R(i) - 1, 'rest'], [R(i), { L: [-6.4, -5.6], R: [6.4, -5.6], eL: 1, eR: 1, rot: 0, sq: .06, dy: 0 }]]);
        pose.L = [pose.L[0], pose.L[1] + rev]; pose.R = [pose.R[0], pose.R[1] - rev];
        extra = { ...feel('cool', t), dx: .12 * Math.sin(t * 50) * (a < 1.6 ? 1 : 0), emote: 'steam', emoteK: seg(a, .2, .5), emoteAge: a };
      } else if (who === 'sailor') {
        pose = poseAt(t, [[R(i) - 1, 'rest'], [R(i), 'salute']]);
        extra = { ...feel('proud', t), rot: .05 * Math.sin(bp * Math.PI) };
      } else {   // soldier: salute, then marches in place
        pose = poseAt(t, [[R(i) - 1, 'rest'], [R(i), 'salute']]);
        extra = { ...feel('determined', t), walk: a > .8 ? bp / 2 : null };
      }
      trouper(x, FY, BU, who, { ...extra, pose, sq: (extra.sq || 0) + tk.sq, dy: (extra.dy || 0) + tk.dy, stacheWig: wig, boilKey: 'B' + i });
      if (who === 'cowboy') {
        const hx = x + 3.4 * BU, hy = FY - 14.2 * BU - 20;
        lasso(hx, hy, hx - 40, hy - 70, 120 + 10 * Math.sin(t * 3), t * 10, 1, 'B');
      }
    }
    camEnd();
    // Lead peeks up in the corner, more starstruck with each reveal (reacting half a bar after each one)
    const pk = backOut(seg(t, R(1) + .5, R(1) + .85));
    if (pk > 0) {
      const mood = emotions(t, [[0, 'surprised', { lookX: .8, lookY: -.4 }], [R(2) + .6, 'excited', { lookX: .8 }], [R(3) + .7, 'starstruck'], [R(5) + .7, 'love']], { take: .8 });
      lead(140, H + 4.2 * 30 + 160 * (1 - pk), 30, { ...mood, aL: 1.2, aR: .9 + .3 * Math.sin(t * 5), noShadow: true });
    }
  }

  // ---------- C (bar 10 – bar 14): lights up, group pose, the mic, push in ----------
  const CX = [200, 480, 760, 1160, 1440, 1720], CU = 16;
  function shotC(t, lt, dur) {
    const b10 = BAR(10), b11 = BAR(11), b12 = BAR(12), b13 = BAR(13), b14 = BAR(14);
    const pushK = ease(seg(t, b13, b14 - .2)), landT = b12 + .55, throwT = b12 + .75, catchT = b12 + 1.3;
    const leadY = FY;
    const whipIn = 1 - easeOut(seg(lt, 0, .4));
    camBegin(960 - 520 * whipIn + 0 * pushK, lerp(540, 690, pushK), lerp(1, 2.5, pushK));
    discoStage(t, { lit: 1, tiles: 1, specks: 1, flashAt: [b10, b11, b12, b13], floorY: FY - 40 });
    discoBall(960, 170, 58, t, { top: -300 });
    for (let k = 0; k < 3; k++) {   // sweeping coloured spots
      const sx = 960 + Math.sin(t * 1.3 + k * 2.1) * 700;
      spotlight(300 + k * 660, -200, sx, FY - 6, 360, .7, [PAL.rose, PAL.teal, PAL.ochre][k], 'C' + k);
    }
    // the troupe: V pose with a jump on bar 10, then a disco hustle on bar 11, then they watch the mic
    for (let i = 0; i < 6; i++) {
      const d = i * .035, who = TROUPE[i], left = i < 3;
      const keys = [[b10 - 1, 'rest'], [b10 + d, 'up']];
      for (let k = 0; k < 4; k++) keys.push([tOfBeat(44 + k) + d, k % 2 ? 'pointD' : 'pointU']);
      keys.push([b12 + d, 'hip'], [landT + .2 + d, 'shrug'], [catchT + .2 + d, 'up']);
      const pose = poseAt(t, keys);
      const hop = jump(t, b10 + d - .02, b10 + d + .42, 2.2);
      const look = t > b12 ? (i < 3 ? .8 : -.8) : 0;
      const face = t < b12 ? feel(i % 2 ? 'excited' : 'happy', t + i * .1) : feel(t < catchT ? 'surprised' : 'starstruck', t + i * .1);
      trouper(CX[i], FY, CU, who, { ...face, pose, flip: left && t > b11 && t < b12, lookX: look, dy: hop.dy + (face.dy || 0) * .3, sq: hop.sq, stacheWig: twitch(t, [b10 + .1, b12 + .1, catchT]), boilKey: 'C' + i,
        ...(who === 'biker' && t < throwT ? { handR: t > b12 ? PROP.mic : undefined } : {}) });
    }
    // Lead pops up through the floor on bar 12, catches the tossed mic, turns determined
    if (t > b12) {
      const k = seg(t, b12, landT), up = t < landT ? arcPt([960, H + 260], [960, leadY], 380, easeOut(k)) : [960, leadY];
      const land = t > landT ? jump(t, landT - 1, landT, 0) : { dy: 0, sq: -.15 };
      const mood = emotions(t, [[b12, 'surprised'], [throwT + .1, 'excited', { lookX: .9, lookY: -.7 }], [catchT + .1, 'proud'], [b13, 'determined']], { take: .9 });
      const has = t > catchT, reach = t > throwT && t < catchT + .1;
      lead(up[0], up[1], 20, { ...mood, sq: mood.sq + land.sq, dy: mood.dy, aR: has ? 1.25 + .1 * Math.sin(t * 4) : reach ? 1.3 : mood.aR, aL: t > b13 ? 1.4 : mood.aL, armR: has ? PROP.mic : undefined });
    }
    // the mic flies from the biker's hand to Lead
    if (t > throwT && t < catchT) {
      const k = seg(t, throwT, catchT), p = arcPt([CX[3] + 7 * CU, FY - 12 * CU], [960 + 7 * 20, leadY - 7 * 20], 260, k);
      push(); translate(p[0], p[1]); rotate(k * TAU * 1.5); boilSeed('micfly'); PROP.mic(16, 1); pop();
    }
    camEnd();
    if (lt > dur - .3) brushWipe((lt - (dur - .3)) / .6, [PAL.violet, DISCO.curtain]);
  }

  shots([[0, shotA], [BAR(4), shotB], [BAR(10), shotC]]);
})();
