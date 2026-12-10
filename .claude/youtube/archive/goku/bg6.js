// ===== bg6: Goku video - cast, sets, fx =====
const F1 = (n) => (+n).toFixed(1);
// ---- hair ----
// spiky hair: array of [angleDeg, length] spikes around the top of the head
function spikes(r, list, col, rim) {
  let s = "";
  for (const [a, L, w] of list) {
    const ar = (a * Math.PI) / 180,
      wr = ((w || 26) * Math.PI) / 180;
    const bx1 = Math.sin(ar - wr) * r * 0.92,
      by1 = -Math.cos(ar - wr) * r * 0.92;
    const bx2 = Math.sin(ar + wr) * r * 0.92,
      by2 = -Math.cos(ar + wr) * r * 0.92;
    const tx = Math.sin(ar) * r * (1 + L),
      ty = -Math.cos(ar) * r * (1 + L);
    s += `<path d="M${F1(bx1)} ${F1(by1)} L${F1(tx)} ${F1(ty)} L${F1(bx2)} ${F1(by2)}Z" fill="${col}" stroke="${rim}" stroke-width="${F1(r * 0.05)}" stroke-linejoin="round"/>`;
  }
  return s;
}
const GOKU_SP = [
  [-95, 0.55],
  [-70, 0.75],
  [-40, 0.85],
  [-10, 0.95],
  [20, 0.9],
  [50, 0.8],
  [80, 0.65],
  [105, 0.45],
];
const SS_SP = [
  [-80, 0.8],
  [-50, 1.05],
  [-20, 1.2],
  [10, 1.25],
  [40, 1.1],
  [70, 0.9],
  [100, 0.6],
];
const VEG_SP = [
  [-40, 1.1, 18],
  [-20, 1.45, 16],
  [0, 1.6, 16],
  [20, 1.45, 16],
  [40, 1.1, 18],
];
const hairGoku = (ss) => (r) =>
  ss
    ? spikes(r, SS_SP, "#ffd84a", "#fff3a0")
    : spikes(r, GOKU_SP, "#141018", "#5a5470");
const bangsGoku = (ss) => (r) =>
  `<path d="M${F1(-r * 0.75)} ${F1(-r * 0.55)} L${F1(-r * 0.45)} ${F1(-r * 0.4)} L${F1(-r * 0.3)} ${F1(-r * 0.6)} L${F1(-r * 0.05)} ${F1(-r * 0.45)} L${F1(r * 0.1)} ${F1(-r * 0.65)} L${F1(r * 0.35)} ${F1(-r * 0.45)} L${F1(r * 0.5)} ${F1(-r * 0.7)} L${F1(r * 0.8)} ${F1(-r * 0.45)} L${F1(r * 0.6)} ${F1(-r * 0.92)} L${F1(-r * 0.6)} ${F1(-r * 0.92)}Z" fill="${ss ? "#ffd84a" : "#141018"}" stroke="${ss ? "#fff3a0" : "#5a5470"}" stroke-width="${F1(r * 0.04)}" stroke-linejoin="round"/>`;
const hairVeg = (r) =>
  spikes(r, VEG_SP, "#141018", "#5a5470") +
  `<path d="M${F1(-r * 0.5)} ${F1(-r * 0.8)} L${F1(-r * 0.15)} ${F1(-r * 0.55)} L0 ${F1(-r * 0.9)} L${F1(r * 0.15)} ${F1(-r * 0.55)} L${F1(r * 0.5)} ${F1(-r * 0.8)}" fill="#141018" stroke="#5a5470" stroke-width="${F1(r * 0.04)}"/>`;
const dots6 = (r) => {
  let s = "";
  for (let i = 0; i < 6; i++)
    s += `<circle cx="${F1(((i % 3) - 1) * r * 0.24)}" cy="${F1(-r * 0.8 + Math.floor(i / 3) * r * 0.2)}" r="${F1(r * 0.07)}" fill="#b5703f"/>`;
  return s;
};
const turban = (r) =>
  `<path d="M${F1(-r * 1.02)} ${F1(-r * 0.25)} Q${F1(-r * 1.05)} ${F1(-r * 1.35)} 0 ${F1(-r * 1.3)} Q${F1(r * 1.05)} ${F1(-r * 1.35)} ${F1(r * 1.02)} ${F1(-r * 0.25)} Q0 ${F1(-r * 0.5)} ${F1(-r * 1.02)} ${F1(-r * 0.25)}Z" fill="#f4f1ea"/><path d="M${F1(-r * 0.9)} ${F1(-r * 0.45)} Q0 ${F1(-r * 0.65)} ${F1(r * 0.9)} ${F1(-r * 0.45)}" stroke="#4a2a8a" stroke-width="${F1(r * 0.12)}" fill="none"/><path d="M${F1(-r * 0.25)} ${F1(-r * 0.9)} q${F1(-r * 0.25)} ${F1(-r * 0.6)} ${F1(-r * 0.5)} ${F1(-r * 0.7)} M${F1(r * 0.25)} ${F1(-r * 0.9)} q${F1(r * 0.25)} ${F1(-r * 0.6)} ${F1(r * 0.5)} ${F1(-r * 0.7)}" stroke="#5bbd4a" stroke-width="${F1(r * 0.07)}" fill="none" stroke-linecap="round"/>`;
const bowlHair = (col) => (r) =>
  `<path d="M${F1(-r * 1.05)} ${F1(r * 0.05)} Q${F1(-r * 1.15)} ${F1(-r * 1.2)} 0 ${F1(-r * 1.15)} Q${F1(r * 1.15)} ${F1(-r * 1.2)} ${F1(r * 1.05)} ${F1(r * 0.05)} L${F1(r * 0.8)} ${F1(-r * 0.35)} L${F1(r * 0.45)} ${F1(-r * 0.2)} L${F1(r * 0.25)} ${F1(-r * 0.5)} L0 ${F1(-r * 0.25)} L${F1(-r * 0.3)} ${F1(-r * 0.5)} L${F1(-r * 0.5)} ${F1(-r * 0.2)} L${F1(-r * 0.8)} ${F1(-r * 0.35)}Z" fill="${col}"/>`;
const gohanHair = (r) =>
  spikes(
    r,
    [
      [-60, 0.35],
      [-25, 0.5],
      [10, 0.55],
      [45, 0.4],
    ],
    "#141018",
    "#5a5470",
  );
const swordBack = (h, c) =>
  `<path d="M${F1(-0.09 * h)} ${F1(-0.33 * h + c)} L${F1(0.1 * h)} ${F1(-0.85 * h + c)}" stroke="#7a5a3a" stroke-width="${F1(0.02 * h)}" stroke-linecap="round"/><path d="M${F1(0.07 * h)} ${F1(-0.78 * h + c)} l${F1(0.05 * h)} ${F1(-0.14 * h)}" stroke="#ddd" stroke-width="${F1(0.012 * h)}"/>`;
const giLogo = (h, c) =>
  `<circle cx="${F1(-0.035 * h)}" cy="${F1(-0.6 * h + c)}" r="${F1(0.022 * h)}" fill="#fff"/><path d="M${F1(-0.035 * h)} ${F1(-0.615 * h + c)} v${F1(0.03 * h)}" stroke="#ff7a1c" stroke-width="${F1(0.006 * h)}"/>`;
const armor = (h, c) =>
  `<path d="M${F1(-0.085 * h)} ${F1(-0.69 * h + c)} Q0 ${F1(-0.71 * h + c)} ${F1(0.085 * h)} ${F1(-0.69 * h + c)} L${F1(0.075 * h)} ${F1(-0.53 * h + c)} Q0 ${F1(-0.5 * h + c)} ${F1(-0.075 * h)} ${F1(-0.53 * h + c)}Z" fill="#f6f3ea" stroke="#d9c06a" stroke-width="${F1(0.006 * h)}"/>`;
const cape = (h, c) => `<path d="M${F1(-0.085 * h)} ${F1(-0.68 * h + c)} L${F1(-0.19 * h)} ${F1(-0.03 * h)} L${F1(-0.12 * h)} ${F1(-0.03 * h)} L${F1(-0.075 * h)} ${F1(-0.55 * h + c)}Z M${F1(0.085 * h)} ${F1(-0.68 * h + c)} L${F1(0.19 * h)} ${F1(-0.03 * h)} L${F1(0.12 * h)} ${F1(-0.03 * h)} L${F1(0.075 * h)} ${F1(-0.55 * h + c)}Z" fill="#f4f1ea"/><path d="M${F1(-0.12 * h)} ${F1(-0.69 * h + c)} h${F1(0.24 * h)}" stroke="#e8e4d8" stroke-width="${F1(0.04 * h)}" stroke-linecap="round"/>`;
// ---- presets (all heads stay black) ----
const SKIN = "#ffd3ab", SKIND = "#e9a57c";
const hairCap = (col, rim, bottom = -0.45) => (r) => `<path d="M${F1(-r * 0.98)} ${F1(-r * 0.15)} Q${F1(-r * 1.08)} ${F1(-r * 1.12)} 0 ${F1(-r * 1.12)} Q${F1(r * 1.08)} ${F1(-r * 1.12)} ${F1(r * 0.98)} ${F1(-r * 0.15)} L${F1(r * 0.8)} ${F1(-r * 0.5)} L${F1(r * 0.62)} ${F1(r * bottom)} L${F1(r * 0.42)} ${F1(-r * 0.62)} L${F1(r * 0.18)} ${F1(r * (bottom + 0.05))} L0 ${F1(-r * 0.66)} L${F1(-r * 0.22)} ${F1(r * (bottom + 0.08))} L${F1(-r * 0.42)} ${F1(-r * 0.64)} L${F1(-r * 0.62)} ${F1(r * bottom)} L${F1(-r * 0.8)} ${F1(-r * 0.5)}Z" fill="${col}" stroke="${rim}" stroke-width="${F1(r * 0.035)}" stroke-linejoin="round"/>`;
const gokuFront = (ss) => hairCap(ss ? "#ffd84a" : "#16121c", ss ? "#fff3a0" : "#3a3450", -0.3);
const vegFront = (r) => `<path d="M${F1(-r * 0.97)} ${F1(-r * 0.2)} Q${F1(-r * 1.05)} ${F1(-r * 1.1)} 0 ${F1(-r * 1.12)} Q${F1(r * 1.05)} ${F1(-r * 1.1)} ${F1(r * 0.97)} ${F1(-r * 0.2)} L${F1(r * 0.75)} ${F1(-r * 0.5)} L${F1(r * 0.35)} ${F1(-r * 0.62)} L0 ${F1(-r * 0.38)} L${F1(-r * 0.35)} ${F1(-r * 0.62)} L${F1(-r * 0.75)} ${F1(-r * 0.5)}Z" fill="#16121c" stroke="#3a3450" stroke-width="${F1(r * 0.035)}"/>`;
const specs = (r, h) => `<g fill="none" stroke="#2a2a3a" stroke-width="${F1(h * 0.006)}"><rect x="${F1(-0.088 * h)}" y="${F1(-0.03 * h)}" width="${F1(0.065 * h)}" height="${F1(0.05 * h)}" rx="${F1(0.012 * h)}"/><rect x="${F1(0.023 * h)}" y="${F1(-0.03 * h)}" width="${F1(0.065 * h)}" height="${F1(0.05 * h)}" rx="${F1(0.012 * h)}"/><path d="M${F1(-0.023 * h)} ${F1(-0.01 * h)} h${F1(0.046 * h)}"/></g>`;
const both = (...fs) => (r, h) => fs.map((q) => q(r, h)).join("");
const ZF = { headS: 0.8, skin: SKIN, skinD: SKIND, buff: 1, handC: SKIN, armC: SKIN, shoulderC: undefined };
const GOKU = (p) => Object.assign({}, ZF, { h: 380, top: "#ff8a1c", dark: "#c0520a", wide: 1.75, armW: 2.4, legC: "#ff8a1c", legW: 3.4, belt: "#2a56c8", shoe: "#2a56c8", neckC: "#2a56c8", shoulderC: "#ff8a1c", hairB: hairGoku(p && p.ss), hairF: gokuFront(p && p.ss), logo: giLogo, iris: p && p.ss ? "#2aa86a" : "#2a2018", browC2: p && p.ss ? "#e0b030" : undefined }, p);
const KRILLIN = (p) => Object.assign({}, ZF, { h: 290, top: "#ff8a1c", dark: "#c0520a", wide: 1.45, armW: 2.0, buff: 0.8, legC: "#ff8a1c", legW: 2.8, belt: "#2a56c8", shoe: "#2a56c8", neckC: "#2a56c8", shoulderC: "#ff8a1c", hairF: dots6, logo: giLogo }, p);
const VEGETA = (p) => Object.assign({}, ZF, { h: 350, top: "#2a4fc0", dark: "#162a70", wide: 1.6, armW: 2.1, armC: "#2a4fc0", handC: "#f6f3ea", legC: "#2a4fc0", legW: 3.0, shoe: "#f6f3ea", hairB: hairVeg, hairF: vegFront, logo: armor, expr: "angry", shoulderC: "#f6f3ea" }, p);
const PICCOLO = (p) => Object.assign({}, ZF, { h: 440, top: "#6a3ab0", dark: "#3a1a70", skin: "#74c862", skinD: "#3f8a3a", armC: "#74c862", handC: "#74c862", pointEar: true, wide: 1.55, armW: 2.2, buff: 0.9, legC: "#6a3ab0", legW: 3.0, shoe: "#7a4a2a", belt: "#3ab0c8", hairF: turban, logo: cape, expr: "neutral", iris: "#2a2018", shoulderC: "#f4f1ea" }, p);
const GOHAN = (p) => Object.assign({}, ZF, { h: 360, top: "#7a4ac8", dark: "#45238a", wide: 1.6, armW: 2.2, buff: 0.9, legC: "#7a4ac8", legW: 3.0, belt: "#e04a3a", shoe: "#5a3a20", hairB: gohanHair, hairF: both(hairCap("#16121c", "#3a3450", -0.4), specs), shoulderC: "#7a4ac8" }, p);
const TRUNKS = (p) => Object.assign({}, ZF, { h: 360, top: "#3a4a6a", dark: "#1e2840", jacket: true, wide: 1.45, armW: 2.0, buff: 0.75, armC: "#3a4a6a", legC: "#2a2a36", legW: 2.6, shoe: "#e0c040", hairF: bowlHair("#b9a0e8"), logo: swordBack, iris: "#3a6ad0", shoulderC: "#3a4a6a" }, p);
function goku(t, x, y, o = {}) {
  return placed(
    x,
    y,
    GOKU(
      Object.assign(
        { blink: idleBlink(t, 11), talk: talkAmt(t, "G"), expr: "happy" },
        o,
      ),
    ),
  );
}
function krillin(t, x, y, o = {}) {
  return placed(
    x,
    y,
    KRILLIN(
      Object.assign(
        { blink: idleBlink(t, 12), talk: talkAmt(t, "K"), expr: "happy" },
        o,
      ),
    ),
  );
}
function vegeta(t, x, y, o = {}) {
  return placed(
    x,
    y,
    VEGETA(
      Object.assign({ blink: idleBlink(t, 13), talk: talkAmt(t, "V") }, o),
    ),
  );
}
function piccolo(t, x, y, o = {}) {
  return placed(
    x,
    y,
    PICCOLO(
      Object.assign({ blink: idleBlink(t, 14), talk: talkAmt(t, "P") }, o),
    ),
  );
}
function gohan(t, x, y, o = {}) {
  return placed(
    x,
    y,
    GOHAN(
      Object.assign(
        { blink: idleBlink(t, 15), talk: talkAmt(t, "H"), expr: "happy" },
        o,
      ),
    ),
  );
}
function trunks(t, x, y, o = {}) {
  return placed(
    x,
    y,
    TRUNKS(
      Object.assign(
        { blink: idleBlink(t, 16), talk: talkAmt(t, "T"), expr: "neutral" },
        o,
      ),
    ),
  );
}
// ---- poses ----
const POSE = {
  stand: {},
  fist: { aL: 2.2, eL: 1.6, aR: -2.2, eR: -1.6 },
  punch: { aR: 1.57, eR: 0, aL: 2.4, eL: 1.5 },
  kame: { aL: 1.2, eL: 0.4, aR: 1.0, eR: 0.5 },
  beam: { aL: 1.5, eL: 0.05, aR: 1.62, eR: -0.05 },
  arms: { aL: -0.55, eL: 1.5, aR: 0.55, eR: -1.5 },
  cheer: { aL: -2.7, eL: -0.3, aR: 2.7, eR: 0.3 },
  wave: { aR: 2.6, eR: 0.6 },
  point: { aR: 1.6, eR: 0 },
  thumb: { aR: 2.2, eR: 1.4 },
  meditate: { aL: 0.9, eL: 1.2, aR: -0.9, eR: -1.2 },
  guard: { aL: 2.3, eL: 2.0, aR: -2.0, eR: -2.2 },
  hold: { aL: 0.7, eL: 1.0, aR: -0.7, eR: -1.0 },
};
// ---- fx ----
function aura(x, y, h, t, col = "#ffe25a", op = 0.8) {
  let s = `<g opacity="${F2(op)}"><ellipse cx="${F1(x)}" cy="${F1(y - h * 0.55)}" rx="${F1(h * 0.42)}" ry="${F1(h * 0.68)}" fill="${col}" opacity=".25" filter="url(#blur8)"/>`;
  for (let i = 0; i < 9; i++) {
    const ph = (t * 1.6 + i / 9) % 1,
      ax = x + Math.sin(i * 2.3) * h * 0.3;
    s += `<path d="M${F1(ax - 14)} ${F1(y - ph * h * 0.2)} Q${F1(ax)} ${F1(y - h * (0.6 + ph * 0.6))} ${F1(ax + 14)} ${F1(y - ph * h * 0.2)}" fill="${col}" opacity="${F2(0.55 * (1 - ph))}"/>`;
  }
  return s + `</g>`;
}
function beam(
  x0,
  y0,
  x1,
  y1,
  t,
  col = "#7fd8ff",
  core = "#ffffff",
  w = 70,
  zig = 0,
) {
  const L = Math.hypot(x1 - x0, y1 - y0),
    a = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  let d = `M0 0`;
  if (zig) {
    for (let i = 1; i <= 14; i++)
      d += ` L${F1((L * i) / 14)} ${F1((i % 2 ? -1 : 1) * w * 0.3 * Math.sin(t * 30 + i))}`;
  }
  const body = zig
    ? `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linejoin="round" filter="url(#glowS)"/><path d="${d}" stroke="${core}" stroke-width="${w * 0.35}" fill="none"/>`
    : `<rect x="0" y="${-w / 2}" width="${F1(L)}" height="${w}" rx="${w / 2}" fill="${col}" filter="url(#glowS)"/><rect x="0" y="${-w * 0.2}" width="${F1(L)}" height="${w * 0.4}" rx="${w * 0.2}" fill="${core}"/>`;
  return `<g transform="translate(${F1(x0)} ${F1(y0)}) rotate(${F1(a)})"><ellipse cx="${F1(L)}" cy="0" rx="${w * 1.3}" ry="${w * 1.3}" fill="${col}" opacity=".5" filter="url(#blur8)"/>${body}<circle r="${w * 0.9}" fill="${col}" opacity=".7"/><circle r="${w * 0.45}" fill="${core}"/></g>`;
}
function kiBall(x, y, r, t, col = "#7fd8ff") {
  return `<circle cx="${F1(x)}" cy="${F1(y)}" r="${F1(r * 2)}" fill="${col}" opacity=".35" filter="url(#blur8)"/><circle cx="${F1(x)}" cy="${F1(y)}" r="${F1(r * (1 + 0.08 * Math.sin(t * 25)))}" fill="${col}"/><circle cx="${F1(x)}" cy="${F1(y)}" r="${F1(r * 0.5)}" fill="#fff"/>`;
}
function impact(x, y, t, ts, s = 1, col = "#fff6b0") {
  const k = (t - ts) / 0.4;
  if (k < 0 || k > 1) return "";
  let o = `<g transform="translate(${F1(x)} ${F1(y)}) scale(${F2(s * (0.6 + k))})" opacity="${F2(1 - k)}">`;
  o += `<path d="M0 -90 L18 -24 L80 -40 L32 0 L86 40 L20 26 L0 92 L-20 26 L-86 40 L-32 0 L-80 -40 L-18 -24Z" fill="${col}" stroke="#ff9a2a" stroke-width="6"/>`;
  return o + `</g>`;
}
function crater(x, y, w = 360) {
  return `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 9}" fill="#8a6a4a"/><ellipse cx="${x}" cy="${y + 4}" rx="${w * 0.42}" ry="${w * 0.08}" fill="#5e4430"/><path d="M${x - w * 0.55} ${y} l-30 -14 M${x + w * 0.55} ${y} l34 -12 M${x - w * 0.3} ${y - w * 0.1} l-12 -26" stroke="#5e4430" stroke-width="6" stroke-linecap="round"/>`;
}
function rocksFly(x, y, t, ts, n = 10, seed = 3) {
  const k = t - ts;
  if (k < 0 || k > 1.6) return "";
  let s = "";
  for (let i = 0; i < n; i++) {
    const vx = (rnd(seed + i) - 0.5) * 900,
      vy = -400 - rnd(seed + i * 3) * 700;
    const px = x + vx * k,
      py = y + vy * k + 900 * k * k;
    if (py > y + 30) continue;
    s += `<rect x="${F1(px)}" y="${F1(py)}" width="${F1(16 + rnd(i) * 20)}" height="${F1(12 + rnd(i + 9) * 16)}" rx="5" fill="#a07a58" transform="rotate(${F1(k * 400 + i * 40)} ${F1(px)} ${F1(py)})"/>`;
  }
  return s;
}
function shell(x, y, s = 1) {
  return `<g transform="translate(${F1(x)} ${F1(y)}) scale(${s})"><ellipse rx="70" ry="80" fill="#3aa04a"/><path d="M-40 -40 L0 -60 L40 -40 L45 10 L0 40 L-45 10Z" fill="#5cc05a" stroke="#2a7a34" stroke-width="6"/><path d="M0 -60 V40 M-45 10 L45 10" stroke="#2a7a34" stroke-width="5"/><text x="0" y="0" text-anchor="middle" ${FONT} font-size="34" fill="#fff" opacity=".8">40LB</text></g>`;
}
function riceBall(x, y, s = 1) {
  return `<g transform="translate(${F1(x)} ${F1(y)}) scale(${s})"><path d="M0 -32 L30 22 Q0 34 -30 22Z" fill="#fbfaf2" stroke="#ddd" stroke-width="3" stroke-linejoin="round"/><rect x="-14" y="6" width="28" height="22" fill="#1e3a22"/></g>`;
}
function scouter(x, y, s = 1, glow = 1) {
  return `<g transform="translate(${F1(x)} ${F1(y)}) scale(${s})"><rect x="-60" y="-40" width="120" height="80" rx="18" fill="#2a2a3a"/><rect x="-48" y="-30" width="96" height="58" rx="10" fill="#4aff9a" opacity="${F2(0.5 + 0.4 * glow)}"/><circle cx="62" cy="-30" r="10" fill="#ff4a4a"/></g>`;
}
function gravDial(x, y, g, s = 1, warn = 0) {
  const a =
    -120 + Math.min(1, Math.log10(Math.max(1, g)) / Math.log10(300)) * 240;
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="150" fill="#22253a" stroke="#9aa4c8" stroke-width="10"/><circle r="120" fill="${warn ? "#5a1a24" : "#12141f"}"/><path d="M0 0 L${F1(Math.sin((a * Math.PI) / 180) * 100)} ${F1(-Math.cos((a * Math.PI) / 180) * 100)}" stroke="#ff4a4a" stroke-width="12" stroke-linecap="round"/><circle r="16" fill="#ddd"/><text y="80" text-anchor="middle" ${FONT} font-size="54" fill="${warn ? "#ff6a6a" : "#7fffb0"}">${Math.round(g)}x G</text></g>`;
}
function capsuleShip(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="10" rx="260" ry="40" fill="#2a3a2a" opacity=".3"/><path d="M-230 0 A230 230 0 0 1 230 0Z" fill="#f2f4f8"/><path d="M-230 0 A230 230 0 0 1 -60 -220" stroke="#fff" stroke-width="18" fill="none" opacity=".7"/><rect x="-240" y="-10" width="480" height="30" rx="12" fill="#c8cdd8"/><circle cx="-90" cy="-110" r="30" fill="#7fd0ff" stroke="#9aa4c8" stroke-width="8"/><circle cx="20" cy="-120" r="30" fill="#7fd0ff" stroke="#9aa4c8" stroke-width="8"/><text x="120" y="-60" ${FONT} font-size="44" fill="#2a56c8">CAPSULE</text><path d="M-180 20 l-40 60 M180 20 l40 60" stroke="#9aa4c8" stroke-width="16"/></g>`;
}
function timeMachine(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="150" ry="70" fill="#ffd23a"/><ellipse cy="-40" rx="80" ry="55" fill="#bfe8ff" opacity=".9"/><text y="30" text-anchor="middle" ${FONT} font-size="34" fill="#c04a2a">HOPE!!</text><path d="M-110 50 l-30 50 M110 50 l30 50" stroke="#c8a020" stroke-width="12"/></g>`;
}
function disc(x, y, r, t) {
  return `<g transform="translate(${F1(x)} ${F1(y)}) rotate(${F1(t * 900)})"><ellipse rx="${r}" ry="${r * 0.28}" fill="#ffe25a" filter="url(#glowS)"/><ellipse rx="${r * 0.7}" ry="${r * 0.16}" fill="#fff"/><path d="M${-r} 0 L${r} 0" stroke="#ffb02a" stroke-width="4" stroke-dasharray="20 14"/></g>`;
}
function monster(x, y, s = 1, t = 0, o = {}) {
  const b = Math.sin(t * 3) * 6;
  return `<g transform="translate(${F1(x)} ${F1(y)}) scale(${s}) rotate(${o.rot || 0})"><ellipse cx="0" cy="0" rx="260" ry="40" fill="#2a1230" opacity=".3"/><path d="M-120 0 L-100 -180 M120 0 L100 -180" stroke="#6a2a9a" stroke-width="70" stroke-linecap="round"/><ellipse cx="0" cy="${-380 + b}" rx="230" ry="260" fill="#8a3ad0"/><ellipse cx="-60" cy="${-470 + b}" rx="90" ry="60" fill="#a65ae8" opacity=".6"/><path d="M-150 ${-560 + b} l-40 -140 l90 100Z M150 ${-560 + b} l40 -140 l-90 100Z" fill="#f4e6c8"/><ellipse cx="-70" cy="${-450 + b}" rx="44" ry="${o.blink ? 6 : 50}" fill="#ffef5a"/><ellipse cx="70" cy="${-450 + b}" rx="44" ry="${o.blink ? 6 : 50}" fill="#ffef5a"/><circle cx="-62" cy="${-445 + b}" r="18" fill="#200"/><circle cx="78" cy="${-445 + b}" r="18" fill="#200"/><path d="M-110 ${-330 + b} Q0 ${-270 + b} 110 ${-330 + b} Q0 ${-300 + b} -110 ${-330 + b}Z" fill="#3a0a2a"/><path d="M-80 ${-322 + b} l15 30 l15 -28 M40 ${-318 + b} l15 30 l15 -30" fill="#fff"/><path d="M-220 ${-360 + b} Q-330 ${-300 + b} -${300 + (o.fist || 0)} ${-220 - (o.raise || 0) + b}" stroke="#7a32bc" stroke-width="80" fill="none" stroke-linecap="round"/><path d="M220 ${-360 + b} Q330 ${-300 + b} 300 ${-200 + b}" stroke="#7a32bc" stroke-width="80" fill="none" stroke-linecap="round"/></g>`;
}
// ---- sets ----
function skyGrad(top, bot, y0 = -400, y1 = 760) {
  return `<defs><linearGradient id="sg${top.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect x="-800" y="${y0}" width="3520" height="${y1 - y0}" fill="url(#sg${top.slice(1)})"/>`;
}
function cloud(x, y, s = 1, op = 0.9) {
  return `<g transform="translate(${F1(x)} ${F1(y)}) scale(${s})" opacity="${op}"><ellipse rx="120" ry="45" fill="#fff"/><ellipse cx="-60" cy="-20" rx="70" ry="50" fill="#fff"/><ellipse cx="50" cy="-30" rx="80" ry="60" fill="#fff"/></g>`;
}
function mesa(x, y, w, h, c1, c2) {
  return `<path d="M${x} ${y} L${x + w * 0.12} ${y - h} L${x + w * 0.88} ${y - h} L${x + w} ${y}Z" fill="${c1}"/><path d="M${x + w * 0.12} ${y - h} L${x + w * 0.88} ${y - h} L${x + w * 0.85} ${y - h + 26} L${x + w * 0.15} ${y - h + 26}Z" fill="${c2}" opacity=".6"/><path d="M${x + w * 0.2} ${y - h * 0.6} h${w * 0.5} M${x + w * 0.15} ${y - h * 0.3} h${w * 0.6}" stroke="${c2}" stroke-width="10" opacity=".35"/>`;
}
// canyon road: mode day | sunset | dusk
function canyon(t, mode = "day") {
  const sk =
    mode === "sunset"
      ? ["#ff9a6a", "#ffd9a0"]
      : mode === "dusk"
        ? ["#3a2a6a", "#e07a6a"]
        : ["#7fc8ff", "#d8f0ff"];
  let s = skyGrad(sk[0], sk[1]);
  if (mode === "sunset")
    s += `<circle cx="1300" cy="560" r="120" fill="#fff0b0" opacity=".9"/>`;
  s +=
    cloud(300 + ((t * 8) % 400), 150, 1, 0.8) +
    cloud(1500 - ((t * 5) % 300), 220, 0.8, 0.7);
  s +=
    mesa(-300, 760, 900, 380, "#d98a5a", "#a85a3a") +
    mesa(1300, 760, 1000, 460, "#d98a5a", "#a85a3a") +
    mesa(500, 760, 700, 240, "#e8a070", "#b86a48");
  s += `<rect x="-800" y="740" width="3520" height="700" fill="#e8b07a"/><path d="M-800 740 H2720" stroke="#c88a5a" stroke-width="8"/>`;
  s += `<path d="M300 1400 L840 760 L1080 760 L1620 1400Z" fill="#d89a68" opacity=".55"/>`;
  for (let i = 0; i < 9; i++)
    s += `<ellipse cx="${F1(rnd(i + 40) * 2400 - 200)}" cy="${F1(800 + rnd(i + 50) * 260)}" rx="${F1(20 + rnd(i) * 40)}" ry="${F1(10 + rnd(i) * 14)}" fill="#b8805a"/>`;
  if (mode !== "day")
    s += `<rect x="-800" y="-400" width="3520" height="1840" fill="${mode === "dusk" ? "#2a1a5a" : "#ff7a3a"}" opacity=".12"/>`;
  return s;
}
// grassy cliff training field
function trainField(t, mode = "day") {
  const sk =
    mode === "dawn"
      ? ["#ff9ab8", "#ffe2b0"]
      : mode === "sunset"
        ? ["#ff8a5a", "#ffd090"]
        : ["#6fc0ff", "#d8f2ff"];
  let s = skyGrad(sk[0], sk[1]);
  if (mode !== "day")
    s += `<circle cx="1450" cy="${mode === "dawn" ? 640 : 590}" r="110" fill="#fff4c0" opacity=".9"/>`;
  s += cloud(400 + ((t * 6) % 300), 180, 1.1) + cloud(1300, 120, 0.8, 0.7);
  s += `<path d="M-800 760 Q0 560 700 720 Q1200 600 2720 700 V900 H-800Z" fill="#7cb86a"/><path d="M-800 800 Q200 680 900 780 Q1500 700 2720 760 V1440 H-800Z" fill="#8fd06a"/>`;
  s += `<path d="M1700 760 L1800 560 L1850 620 L1950 480 L2100 760Z" fill="#9aa0b8"/>`;
  for (let i = 0; i < 14; i++)
    s += `<path d="M${F1(rnd(i + 3) * 2600 - 400)} ${F1(880 + rnd(i + 7) * 300)} l8 -26 l8 26" fill="#5fa850"/>`;
  s += fieldDecor(t, mode);
  if (mode === "dawn")
    s += `<rect x="-800" y="-400" width="3520" height="1840" fill="#ff8ab0" opacity=".08"/>`;
  if (mode === "sunset")
    s += `<rect x="-800" y="-400" width="3520" height="1840" fill="#ff6a2a" opacity=".12"/>`;
  return s;
}
function gravityRoom(t, g = 10, warn = 0) {
  if (typeof window !== "undefined") window.__TXT = 1;
  let s = `<rect x="-800" y="-400" width="3520" height="1840" fill="#d8dce8"/>`;
  s += `<path d="M-800 -400 H2720 V200 Q960 -40 -800 200Z" fill="#c4c9da"/>`;
  for (let i = 0; i < 8; i++)
    s += `<rect x="${-300 + i * 340}" y="120" width="12" height="640" fill="#b8bdd0"/>`;
  s += `<rect x="-800" y="760" width="3520" height="680" fill="#9aa0b8"/><ellipse cx="960" cy="900" rx="900" ry="120" fill="#8a90a8"/>`;
  s += `<circle cx="960" cy="-40" r="120" fill="#fff" opacity=".9"/><circle cx="960" cy="-40" r="200" fill="#fff" opacity=".2"/>`;
  s += gravDecor(t);
  s += gravDial(1620, 380, g, 0.9, warn);
  if (warn)
    s += `<rect x="-800" y="-400" width="3520" height="1840" fill="#ff2a3a" opacity="${F2(0.12 + 0.1 * Math.sin(t * 12))}"/>`;
  return s;
}
function wilderness(t, storm = 0) {
  let s = skyGrad(storm ? "#4a4a6a" : "#8fd0ff", storm ? "#8a8aa0" : "#e8f6ff");
  s +=
    mesa(-400, 760, 800, 420, "#7a8a9a", "#5a6a7a") +
    mesa(1400, 760, 900, 520, "#7a8a9a", "#5a6a7a");
  s += `<rect x="-800" y="740" width="3520" height="700" fill="#6aa850"/>`;
  for (let i = 0; i < 6; i++) {
    const x = rnd(i + 70) * 2400 - 300;
    s += `<rect x="${F1(x - 10)}" y="600" width="20" height="160" fill="#7a5a3a"/><ellipse cx="${F1(x)}" cy="590" rx="80" ry="60" fill="#3a8a3a"/>`;
  }
  s += `<path d="M300 1440 Q700 900 900 760 L1000 760 Q1200 900 1500 1440Z" fill="#5ab0e0" opacity=".7"/>`;
  if (storm) s += rainDrops(t, 70, 0.5);
  return s;
}
function dino(x, y, s = 1, t = 0, dir = 1) {
  const st = Math.sin(t * 10) * 10;
  return `<g transform="translate(${F1(x)} ${F1(y)}) scale(${dir * s} ${s})"><path d="M-160 -120 Q-260 -100 -320 -40 Q-230 -90 -150 -80Z" fill="#4a9a5a"/><ellipse cx="0" cy="-140" rx="170" ry="90" fill="#5ab86a"/><path d="M110 -190 Q170 -330 260 -320 Q330 -300 320 -250 Q250 -230 170 -170Z" fill="#5ab86a"/><circle cx="270" cy="-290" r="12" fill="#111"/><path d="M230 -255 h80" stroke="#2a6a3a" stroke-width="6"/><path d="M-50 -60 v${60 + st}" stroke="#4a9a5a" stroke-width="44" stroke-linecap="round"/><path d="M60 -60 v${60 - st}" stroke="#4a9a5a" stroke-width="44" stroke-linecap="round"/>${[-80, -20, 40].map((q) => `<path d="M${q} -225 l20 -40 l20 40" fill="#e0703a"/>`).join("")}</g>`;
}
function arena(t, crowdOn = 1) {
  if (typeof window !== "undefined") window.__TXT = 1;
  let s = skyGrad("#6fc0ff", "#e2f4ff");
  s += `<path d="M-800 520 Q960 300 2720 520 V760 H-800Z" fill="#c86a4a"/>`;
  if (crowdOn)
    for (let i = 0; i < 70; i++) {
      const x = -500 + (i % 35) * 85,
        y = 520 + Math.floor(i / 35) * 90 - Math.abs(x - 960) * 0.08;
      s += `<circle cx="${F1(x)}" cy="${F1(y + Math.sin(t * 8 + i) * 4)}" r="26" fill="#1a1420"/><rect x="${F1(x - 26)}" y="${F1(y + 22)}" width="52" height="50" rx="16" fill="${["#ff7a6a", "#7ad0ff", "#ffd25a", "#9a7aff", "#7ae09a"][i % 5]}"/>`;
    }
  for (let i = 0; i < 6; i++)
    s += `<path d="M${-300 + i * 450} 300 v-160 l90 40 l-90 40" fill="${["#ff5a5a", "#ffd25a", "#5ab0ff"][i % 3]}" stroke="#7a5a3a" stroke-width="0"/><rect x="${-304 + i * 450}" y="140" width="8" height="380" fill="#7a5a3a"/>`;
  s += `<rect x="-800" y="760" width="3520" height="680" fill="#8fd06a"/><path d="M-60 900 L180 740 H1740 L1980 900Z" fill="#e8e2d2"/><path d="M-60 900 H1980 V960 H-60Z" fill="#c8c0aa"/>`;
  for (let i = 0; i < 8; i++)
    s += `<path d="M${180 + i * 195} 740 L${-60 + i * 291} 900" stroke="#cfc7b2" stroke-width="5"/>`;
  return s;
}
function campfire(t) {
  let s = skyGrad("#0c1030", "#2a2a5a");
  for (let i = 0; i < 70; i++)
    s += `<circle cx="${F1(rnd(i + 100) * 2600 - 300)}" cy="${F1(rnd(i + 200) * 600 - 300)}" r="${F1(1.5 + rnd(i) * 3)}" fill="#fff" opacity="${F2(0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i)))}"/>`;
  s += `<path d="M-800 760 Q0 640 900 720 Q1500 640 2720 700 V1440 H-800Z" fill="#1e3a2a"/>`;
  s += `<g transform="translate(960 860)"><path d="M-70 10 L70 -10 M-70 -10 L70 10" stroke="#5a3a20" stroke-width="22" stroke-linecap="round"/>`;
  for (let i = 0; i < 3; i++) {
    const k = 1 + 0.12 * Math.sin(t * 9 + i * 2);
    s += `<path d="M${-40 + i * 40} 0 Q${-60 + i * 40} ${-90 * k} ${-10 + i * 30} ${-170 * k} Q${20 + i * 25} ${-90 * k} ${30 + i * 20} 0Z" fill="${["#ff6a2a", "#ffb02a", "#ffe25a"][i]}"/>`;
  }
  s += `</g><circle cx="960" cy="800" r="420" fill="#ff9a3a" opacity=".12"/>`;
  return s;
}
function blueprint(t) {
  let s = `<rect x="-800" y="-400" width="3520" height="1840" fill="#0f1d4a"/>`;
  for (let i = -8; i < 28; i++)
    s += `<rect x="${i * 100}" y="-400" width="2" height="1840" fill="#2b4aa0" opacity=".35"/>`;
  for (let j = -4; j < 15; j++)
    s += `<rect x="-800" y="${j * 100}" width="3520" height="2" fill="#2b4aa0" opacity=".35"/>`;
  return s;
}
function chicken(x, y, s = 1) {
  return `<g transform="translate(${F1(x)} ${F1(y)}) scale(${s})"><ellipse cy="-40" rx="45" ry="38" fill="#fff"/><circle cx="34" cy="-80" r="24" fill="#fff"/><path d="M50 -98 l10 -14 l8 12Z" fill="#ff4a4a"/><path d="M56 -80 l18 6 l-18 6Z" fill="#ffb02a"/><circle cx="40" cy="-84" r="4" fill="#111"/><path d="M-10 -2 v14 M10 -2 v14" stroke="#ffb02a" stroke-width="6"/></g>`;
}
function pony(x, y, s = 1) {
  return `<g transform="translate(${F1(x)} ${F1(y)}) scale(${s})"><ellipse cy="-80" rx="80" ry="45" fill="#c88a5a"/><path d="M60 -100 L100 -170 L130 -150 L95 -90Z" fill="#c88a5a"/><path d="M100 -170 Q80 -190 70 -140" stroke="#5a3a2a" stroke-width="14" fill="none"/>${[-50, -20, 30, 55].map((q) => `<rect x="${q}" y="-50" width="14" height="50" fill="#a86a3a"/>`).join("")}</g>`;
}
// power HUD (uses hud4 layout)
const fmtP = (n) => Math.round(n).toLocaleString("en-US");
const HP = (lab, p, pop = 0) => ({
  lab,
  fans: p == null ? null : fmtP(p),
  what: "POWER",
  col: "#ffd21f",
  pop,
});
function flashK(t, ts, d = 0.35) { const k = (t - ts) / d; return k < 0 || k > 1 ? 0 : 1 - k; }
