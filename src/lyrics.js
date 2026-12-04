// lyrics.js: the sung lyrics with word timings, and the karaoke captions drawn over every frame.
//
// Timings come from Whisper (large-v3, word timestamps) run on the Demucs-separated vocal stem, checked against vocal
// onsets and a pitch track (see /workspace/ban-rsi/analysis). Each line is [ [word, start], ... , end ]: a word is lit
// from its start until the next word starts (or the line's end).
//
// The chorus hook "Baaan R-S-I" always follows the same shape after the downbeat B of its half-chorus:
//   high line: Baaan B, R B+.95, S B+1.42, I B+1.65        low line: Baaan B+3.8, R B+4.72, S B+4.97, I B+5.21
const HOOK = {
  hi: [0, .95, 1.42, 1.65, 2.25],
  lo: [3.8, 4.72, 4.97, 5.21, 5.55],
};
// downbeats B of every half-chorus (the four in the outro come in a looser pairing, measured separately)
const CHORUS_B = [62.44, 77.55, 126.66, 141.84];
const OUTRO_HOOKS = [[157.0, 'hi'], [160.8, 'lo'], [164.6, 'hi'], [168.3, 'lo']];

function hookLine(B, which) {
  const o = HOOK[which], s = B + o[0];
  return { words: [['Baaan', s], ['R', B + o[1]], ['-', -1], ['S', B + o[2]], ['-', -1], ['I', B + o[3]]], end: B + o[4], hook: true, B: s, R: B + o[1], S: B + o[2], I: B + o[3] };
}
const L = (end, ...words) => ({ words, end });
const LYRICS = [
  // ---- verse 1 ----
  L(31.95, ['Altman,', 28.5], ['I', 30.0], ['am', 30.08], ['talking', 30.22], ['to', 30.52], ['you,', 30.86], ['I', 31.32], ['said', 31.56]),
  L(35.7, ['Altman,', 32.04], ['and', 33.2], ['Dario', 33.6], ['too,', 34.36], ['I', 35.1], ['said', 35.36]),
  L(38.85, ['Altman,', 35.82], ["'cause", 36.74], ["it's", 37.4], ['the', 37.66], ['right', 37.74], ['thing', 37.98], ['to', 38.3], ['do', 38.48]),
  L(42.85, ["There's", 38.9], ['no', 39.2], ['need', 39.3], ['to', 39.92], ['kill', 40.58], ['us', 41.36], ['all', 42.1]),
  L(47.0, ['Altman,', 43.06], ["there's", 44.4], ['something', 45.06], ['to', 45.42], ['do,', 45.88], ['I', 46.46], ['said', 46.64]),
  L(50.85, ['Altman,', 47.14], ['before', 48.08], ["it's", 48.7], ['smarter', 49.12], ['than', 49.42], ['you,', 49.82], ['I', 50.28], ['said', 50.5]),
  L(53.96, ['Stop', 50.9], ['it,', 51.3], ['and', 52.08], ["I'm", 52.74], ['sure', 53.0], ['you', 53.14], ['will', 53.36], ['find', 53.62]),
  L(58.6, ["We'd", 53.96], ['all', 54.3], ['like', 54.84], ['a', 55.24], ['little', 55.7], ['more', 57.0], ['time', 57.82]),
  // ---- chorus 1 ----
  hookLine(62.44, 'hi'), hookLine(62.44, 'lo'),
  L(72.8, ['Keep', 67.8], ['a', 69.38], ['human', 69.6], ['in', 69.9], ['the', 70.32], ['loop,', 70.44], ['and', 71.14], ['a', 71.38], ['hand', 71.72], ['on', 71.98], ['the', 72.26], ['wheel', 72.4]),
  L(75.9, ['So', 72.8], ['we', 73.28], ["don't", 73.54], ['all', 74.02], ['die', 74.12], ['for', 74.46], ['real', 75.14]),
  hookLine(77.55, 'hi'), hookLine(77.55, 'lo'),
  L(87.8, ['You', 83.82], ['can', 84.68], ['cure', 84.84], ['a', 85.2], ['disease,', 85.4], ['you', 86.4], ['can', 86.5], ['still', 86.76], ['get', 87.06], ['rich', 87.5]),
  L(90.9, ['Just', 87.8], ["don't", 88.38], ['lose', 88.76], ['the', 88.96], ['off', 89.36], ['switch', 90.04]),
  // ---- verse 2 ----
  L(96.0, ['Congress,', 92.68], ['are', 93.36], ['you', 94.04], ['hearing', 94.26], ['us', 94.72], ['too?', 95.06], ['I', 95.54], ['said', 95.7]),
  L(99.84, ['Congress,', 96.1], ["there's", 96.98], ['a', 97.98], ['job', 98.04], ['here', 98.4], ['for', 98.56], ['you,', 98.8], ['I', 99.3], ['said', 99.5]),
  L(102.84, ['Congress,', 99.92], ['write', 100.8], ['a', 101.68], ['rule', 101.92], ['or', 102.28], ['two', 102.64]),
  L(106.84, ["'Fore", 102.84], ['the', 103.34], ['AIs', 103.56], ['take', 105.28], ['control', 105.72]),
  L(111.2, ['Congress,', 107.34], ['you', 108.38], ["don't", 109.18], ['need', 109.62], ['a', 109.76], ['degree,', 109.98], ['I', 110.68], ['said', 110.88]),
  L(115.0, ['Congress,', 111.3], ["it's", 112.18], ['as', 112.6], ['easy', 112.94], ['as', 113.12], ['one,', 113.62], ['two,', 113.84], ['three,', 114.02], ['I', 114.3], ['said', 114.68]),
  L(118.3, ['Pause', 115.0], ['it,', 115.5], ['till', 115.76], ['someone', 116.82], ['can', 117.32], ['find', 117.8]),
  L(122.7, ['How', 118.3], ['to', 119.36], ['do', 119.98], ['alignment', 120.66]),
  // ---- chorus 2 ----
  hookLine(126.66, 'hi'), hookLine(126.66, 'lo'),
  L(137.04, ['Keep', 132.06], ['a', 133.66], ['human', 133.86], ['in', 134.16], ['the', 134.6], ['loop,', 134.72], ['and', 135.38], ['a', 135.64], ['hand', 135.98], ['on', 136.2], ['the', 136.5], ['wheel', 136.66]),
  L(140.1, ['So', 137.04], ['we', 137.54], ["don't", 137.8], ['all', 138.28], ['die', 138.46], ['for', 139.02], ['real', 139.38]),
  hookLine(141.84, 'hi'), hookLine(141.84, 'lo'),
  L(152.22, ['You', 147.7], ['can', 148.68], ['cure', 149.2], ['a', 149.56], ['disease,', 149.78], ['you', 150.52], ['can', 150.84], ['still', 151.1], ['get', 151.36], ['rich', 151.82]),
  L(155.0, ['Just', 152.22], ["don't", 152.76], ['lose', 153.06], ['the', 153.36], ['off', 153.74], ['switch', 154.26]),
  // ---- outro (fades) ----
  ...OUTRO_HOOKS.map(([B, w]) => {
    const o = HOOK[w], b0 = B - o[0];   // hookLine wants the half-chorus downbeat
    return hookLine(b0, w);
  }),
];
// fill in the "-" separators' times (they light with the letter after them) and sort
for (const l of LYRICS) l.words.forEach((w, i) => { if (w[1] < 0) w[1] = l.words[i + 1][1]; });
LYRICS.sort((a, b) => a.words[0][1] - b.words[0][1]);
// outro lines get shorter ends so each hands over to the next
const OUTRO_FADE = [166.0, 170.2];   // captions fade with the music

// Which line is on screen at t, and how far through its pop-in / pop-out.
const CAP_IN = .32, CAP_OUT = .3;
function captionState(t) {
  for (let i = 0; i < LYRICS.length; i++) {
    const l = LYRICS[i], s = l.words[0][1], next = LYRICS[i + 1], show = s - CAP_IN;
    const hide = Math.min(l.end + .45, next ? next.words[0][1] - CAP_IN : Infinity);
    if (t >= show && t < hide) return { l, i, kIn: seg(t, show, s - .02), kOut: seg(t, hide - CAP_OUT, hide) };
  }
  return null;
}

// Caption look: hand-lettered (Permanent Marker), cream with a thick ink outline; each word fills with warm yellow from
// left to right as it's sung. Hook lines are bigger, and R, S and I slam in on their syllables.
const CAP = { y: 978, size: 70, hookSize: 104, unlit: '#FFF5E2', lit: '#FFD84D', hookLit: '#FF8FA3', ink: '#2B2233', maxW: 1700 };
function drawCaptions(c, t) {
  const st = captionState(t); if (!st) return;
  const { l, kIn, kOut } = st;
  const fadeAll = 1 - seg(t, OUTRO_FADE[0], OUTRO_FADE[1]) * .85;
  const alpha = clamp(Math.min(kIn * 2.5, 1 - kOut)) * fadeAll; if (alpha <= .01) return;
  let size = l.hook ? CAP.hookSize : CAP.size;
  const font = s => `${s}px "Permanent Marker", "Comic Sans MS", cursive`;
  c.save();
  c.font = font(size);
  const sp = size * .3, toks = l.words.map(([w]) => w);
  const gap = (i) => (l.hook && (toks[i] === '-' || toks[i + 1] === '-')) ? size * .08 : sp;
  let widths = toks.map(w => c.measureText(w).width), total = widths.reduce((a, b) => a + b, 0) + toks.slice(0, -1).reduce((s, _, i) => s + gap(i), 0);
  if (total > CAP.maxW) { const k = CAP.maxW / total; size *= k; c.font = font(size); widths = widths.map(w => w * k); total = CAP.maxW; }
  const pop = backOut(kIn), y = CAP.y + (1 - pop) * 40 + kOut * 30;
  c.globalAlpha = alpha;
  c.translate(W / 2, y); c.rotate(-.012 + .006 * Math.sin(t * 1.3)); c.scale(.85 + .15 * pop, .85 + .15 * pop); c.translate(-W / 2, -y);
  c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
  let x = W / 2 - total / 2;
  l.words.forEach(([w, ws], i) => {
    const we = i + 1 < l.words.length ? l.words[i + 1][1] : l.end, wd = widths[i];
    const isLetter = l.hook && ['R', 'S', 'I'].includes(w);
    // the fill sweeps across the word over its first part (never slower than ~0.6 s, so long notes light quickly)
    const fillK = clamp((t - ws) / Math.max(.08, Math.min(.6, (we - ws) * .8)));
    const slam = isLetter && t >= ws ? Math.exp(-(t - ws) * 7) : 0;      // R / S / I punch in on their beat
    const lift = isLetter && t >= ws ? -size * .12 * Math.exp(-(t - ws) * 5) : 0;
    c.save();
    const cx = x + wd / 2; c.translate(cx, y + lift); c.scale(1 + .45 * slam, 1 + .45 * slam); c.rotate((hash(i + l.words[0][1]) - .5) * .08 * (l.hook ? 1 : .4)); c.translate(-cx, -y);
    c.font = font(size);
    // ink outline + drop shadow, then the unlit cream, then the lit colour clipped to the swept part
    c.lineWidth = size * .2; c.strokeStyle = CAP.ink; c.strokeText(w, x + size * .04, y + size * .06); c.strokeText(w, x, y);
    c.fillStyle = CAP.unlit; c.fillText(w, x, y);
    if (fillK > 0) {
      c.save(); c.beginPath(); c.rect(x - 10, y - size, (wd + 20) * fillK, size * 2); c.clip();
      c.fillStyle = l.hook ? (isLetter || w === '-' ? CAP.hookLit : CAP.lit) : CAP.lit; c.fillText(w, x, y);
      c.restore();
    }
    c.restore();
    x += wd + (i + 1 < toks.length ? gap(i) : 0);
  });
  c.restore();
}
