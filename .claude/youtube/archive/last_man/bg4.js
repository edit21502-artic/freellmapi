// ===== bg4: sets, props, HUD for "What If You Were Born With Infinite Luck?" =====
const piece = (k, pts) => {
  // piecewise-linear value over [[t, v], ...]
  if (k <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++)
    if (k <= pts[i][0]) {
      const a = pts[i - 1],
        b = pts[i];
      return lerp(a[1], b[1], (k - a[0]) / (b[0] - a[0] || 1));
    }
  return pts[pts.length - 1][1];
};
function hud3(o) {
  if (!o) return "";
  const lw = o.lab.length * 22 + 60;
  let s = `<g transform="translate(40 36)"><rect width="${lw}" height="64" rx="18" fill="#140c24" opacity=".82"/><rect x="3" y="3" width="${lw - 6}" height="58" rx="15" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><text x="${lw / 2}" y="44" text-anchor="middle" ${FONT} font-size="32" fill="#fff">${o.lab}</text></g>`;
  if (o.w == null) return s;
  const row = (y, icon, label, v, col, pop) =>
    `<g transform="translate(1380 ${y})"><rect width="500" height="76" rx="20" fill="#140c24" opacity=".86"/><rect x="3" y="3" width="494" height="70" rx="17" fill="none" stroke="${col}" stroke-opacity=".5" stroke-width="2"/>${icon}<text x="92" y="48" ${FONT} font-size="26" fill="#fff" opacity=".85">${label}</text><g transform="translate(400 54) scale(${F2(1 + pop * 0.2)})"><text text-anchor="middle" ${FONT} font-size="44" fill="${col}" stroke="#0a0a14" stroke-width="6" paint-order="stroke">${fmtN(v)}</text></g></g>`;
  const tick = `<g transform="translate(46 38) rotate(-12)"><rect x="-24" y="-16" width="48" height="32" rx="6" fill="#ffd21f"/><circle cx="-24" cy="0" r="7" fill="#140c24"/><circle cx="24" cy="0" r="7" fill="#140c24"/><path d="M-8 -9 l5 12 l5 -12 M10 -9 v18" stroke="#c0203a" stroke-width="3" fill="none"/></g>`;
  const brk = `<g transform="translate(46 38)"><path d="M0 22 C-34 -2 -26 -26 -10 -24 C-2 -22 0 -14 0 -10 C0 -14 4 -22 12 -24 C28 -26 34 -2 0 22Z" fill="#ff5a6a"/><path d="M-2 -14 l8 10 l-10 8 l8 10" stroke="#140c24" stroke-width="4" fill="none" stroke-linejoin="round"/></g>`;
  s += row(36, tick, "RAFFLES WON", o.w, "#7dff8a", o.pw || 0);
  s += row(124, brk, "LEO LOST", o.l, "#ff6a7a", o.pl || 0);
  return s;
}
// win / lost counters over the whole video
let WIN_PTS = null, LOST_PTS = null;
function winAt(t) {
  if (!WIN_PTS)
    WIN_PTS = [[0, 0], [T0(16), 0], [T1(16), 1], [T0(17), 1], [T1(17), 4], [T1(21), 8], [T0(25), 150], [T1(25), 217], [T1(31), 230], [T0(41), 290], [T1(46), 700], [T0(50), 800], [T1(52), 999], [T1(55), 1000], [T0(70), 1000], [T1(72), 900], [T1(73), 40], [T1(77), 40], [T0(91), 40], [T1(93), 0], [999, 0]];
  return piece(t, WIN_PTS);
}
function lostAt(t) {
  if (!LOST_PTS)
    LOST_PTS = [[0, 0], [T0(11), 0], [T1(11), 3], [T1(23), 6], [T0(36), 6], [T1(38), 400], [T0(48), 520], [T1(50), 999], [T1(55), 1000], [T0(70), 1000], [T1(72), 900], [T1(73), 40], [T1(77), 40], [T0(91), 40], [T1(93), 0], [999, 0]];
  return piece(t, LOST_PTS);
}
const HU = (lab, t, e = {}) => Object.assign({ lab, w: winAt(t), l: lostAt(t) }, e);
const bangTxt = (x, y, txt, p, size = 80, col = "#fff") =>
  popText(x, y, txt, p, size, col, 3);

// ---------- lightning ----------
function bolt(x0, y0, x1, y1, seed, w = 16) {
  let pts = [[x0, y0]];
  const n = 9;
  for (let i = 1; i < n; i++) {
    const k = i / n;
    pts.push([lerp(x0, x1, k) + (rnd(seed + i) - 0.5) * 130, lerp(y0, y1, k)]);
  }
  pts.push([x1, y1]);
  const d = pts
    .map((p, i) => (i ? "L" : "M") + f(p[0]) + " " + f(p[1]))
    .join(" ");
  return `<path d="${d}" stroke="#fff6a0" stroke-width="${w * 2.4}" fill="none" opacity=".4" filter="url(#blur8)" stroke-linejoin="round"/><path d="${d}" stroke="#fffbe0" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
}
const rainDrops = (t, n = 70, op = 0.5) => {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = ((rnd(i) * 2400 - 200 + t * 300) % 2400) - 200,
      y = ((rnd(i + 99) * 1400 + t * 1500) % 1400) - 150;
    s += `<path d="M${f(x)} ${f(y)} l-14 44" stroke="#cfe4ff" stroke-width="4" stroke-linecap="round" opacity="${op}"/>`;
  }
  return s;
};
const treeBig = (x, y, s = 1, burnt = 0) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-260" width="68" height="260" rx="14" fill="${burnt ? "#3a2a24" : "#7a4f33"}"/>${burnt ? "" : `<circle cx="0" cy="-330" r="190" fill="#4fb36a"/><circle cx="-120" cy="-260" r="120" fill="#46a460"/><circle cx="120" cy="-270" r="125" fill="#5cc276"/>`}${burnt ? `<path d="M-40 -260 L-10 -330 L10 -270 L40 -340 L50 -260Z" fill="#2a1a16"/>` : ""}</g>`;

// ---------- park ----------
function park(t, storm = 0) {
  let s = skyRect(-600, -300, 3120, 1000, storm ? "night" : "day", t);
  if (storm)
    s += `<rect x="-600" y="-300" width="3120" height="1000" fill="#2a2f4a" opacity=".55"/>`;
  s += cityLayer(
    -600,
    2520,
    620,
    80,
    200,
    storm ? "#4a5a7a" : "#9fd0a8",
    null,
    5,
    0,
  );
  s += `<rect x="-600" y="640" width="3120" height="700" fill="${storm ? "#3a6a52" : "#7fd08a"}"/>`;
  s += `<path d="M700 1100 Q900 840 1000 640 L1100 640 Q1100 860 1500 1100Z" fill="#e8d0a0" opacity=".8"/>`;
  s += treeBig(1500, 800, 1, 0) + treeBig(260, 780, 0.8, 0);
  // swing set
  s += `<g transform="translate(1000 800)"><path d="M-120 0 L-60 -230 L60 -230 L120 0" stroke="#c04a4a" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M-30 -230 v150 M30 -230 v150" stroke="#555" stroke-width="5"/><rect x="-50" y="-80" width="70" height="12" rx="4" fill="#e0a040"/></g>`;
  s += motes(200, 300, 1400, 400, t, storm ? 6 : 18);
  return s;
}
// ---------- hospital ----------
function hospital(t) {
  let s = wallpaper("#e6f4f4", "#c8e4e8", 0.02);
  s += woodFloor(860, "#dfe9ee", "#b8c8d2");
  s += `<rect x="-600" y="780" width="3120" height="16" fill="#9ac4d0"/>`;
  s += `<g transform="translate(300 240)"><rect width="260" height="220" rx="12" fill="#fff" stroke="#9ac4d0" stroke-width="8"/><path d="M130 50 v120 M70 110 h120" stroke="#e04a5a" stroke-width="30" stroke-linecap="round"/></g>`;
  s += `<g transform="translate(1500 220)"><circle r="90" fill="#fff" stroke="#9ac4d0" stroke-width="10"/><path d="M0 0 v-56 M0 0 l36 20" stroke="#14101f" stroke-width="7" stroke-linecap="round"/><text y="-120" text-anchor="middle" ${FONT} font-size="30" fill="#5a7a88">3:12 AM</text></g>`;
  s += `<g transform="translate(760 760)"><rect width="520" height="110" rx="24" fill="#fff" stroke="#9ac4d0" stroke-width="8"/><rect x="20" y="-20" width="480" height="40" rx="18" fill="#cfe8f4"/></g>`;
  s += motes(200, 200, 1500, 500, t, 14, "#fff");
  return s;
}
const bedBaby = (x, y, s = 1, tilt = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})"><rect x="-190" y="-30" width="380" height="60" rx="26" fill="#ffd9e8" stroke="#e8a0c0" stroke-width="5"/><rect x="-210" y="20" width="420" height="22" rx="10" fill="#fff"/></g>`;
// ---------- arcade ----------
function arcade(t) {
  let s = `<rect x="-600" y="-300" width="3120" height="1500" fill="#1f1640"/>`;
  s += `<rect x="-600" y="-300" width="3120" height="1500" fill="url(#cyanG)" opacity=".1"/>`;
  s += woodFloor(850, "#3a2a6a", "#241848");
  for (let i = 0; i < 22; i++)
    s += `<circle cx="${(rnd(i) * 2400 - 200).toFixed(0)}" cy="${(rnd(i + 30) * 700 - 100).toFixed(0)}" r="${(4 + rnd(i + 5) * 8).toFixed(0)}" fill="${["#ff5aa0", "#5affd0", "#ffd21f", "#7a8aff"][i % 4]}" opacity="${F2(0.35 + 0.35 * Math.abs(Math.sin(t * 2 + i)))}"/>`;
  for (const [x, c] of [
    [120, "#ff5aa0"],
    [1760, "#5affd0"],
  ])
    s += `<g transform="translate(${x} 780)"><rect x="-90" y="-380" width="180" height="380" rx="16" fill="${c}"/><rect x="-70" y="-340" width="140" height="170" rx="8" fill="#14101f"/><circle cx="-24" cy="-110" r="14" fill="#ffd21f"/><circle cx="26" cy="-110" r="14" fill="#fff"/></g>`;
  s += `<text x="960" y="130" text-anchor="middle" ${FONT} font-size="76" fill="#ff5aa0" stroke="#14101f" stroke-width="12" paint-order="stroke" opacity="${F2(0.8 + 0.2 * Math.sin(t * 6))}">ARCADE</text>`;
  return s;
}
function clawMachine(x, y, t, grab = 0, plush = 12) {
  const cx = 150 + Math.sin(t * 1.4) * 60 * (1 - grab);
  let s = `<g transform="translate(${x} ${y})"><rect x="-300" y="-600" width="600" height="600" rx="26" fill="#6a4ad8"/><rect x="-262" y="-560" width="524" height="360" rx="14" fill="#cdeaff" opacity=".55"/><rect x="-262" y="-200" width="524" height="190" rx="12" fill="#2a1a60"/>`;
  s += `<path d="M${f(cx - 300 + 150)} -560 v${f(130 + grab * 200)}" stroke="#ddd" stroke-width="8"/><path d="M${f(cx - 300 + 150 - 36)} ${f(-430 + grab * 200)} l36 40 l36 -40" stroke="#ffd21f" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cols = [
    "#ff6a8a",
    "#ffd21f",
    "#5ad0ff",
    "#9aff7a",
    "#ff9a3a",
    "#c08aff",
  ];
  for (let i = 0; i < Math.min(plush, 12); i++)
    s += `<circle cx="${f(-220 + (i % 6) * 88)}" cy="${f(-250 + Math.floor(i / 6) * 40)}" r="34" fill="${cols[i % 6]}"/><circle cx="${f(-232 + (i % 6) * 88)}" cy="${f(-258 + Math.floor(i / 6) * 40)}" r="5" fill="#14101f"/><circle cx="${f(-208 + (i % 6) * 88)}" cy="${f(-258 + Math.floor(i / 6) * 40)}" r="5" fill="#14101f"/>`;
  s += `<rect x="-120" y="-90" width="240" height="40" rx="10" fill="#14101f"/><circle cx="-60" cy="-70" r="14" fill="#ff5a5a"/></g>`;
  return s;
}
// ---------- soccer field ----------
function field(t) {
  let s = skyRect(-600, -300, 3120, 1000, "day", t);
  s += cityLayer(-600, 2520, 600, 100, 240, "#9fbfe0", null, 8, 0);
  s += `<rect x="-600" y="600" width="3120" height="700" fill="#5fc66a"/>`;
  for (let i = 0; i < 12; i++)
    s += `<rect x="${-600 + i * 280}" y="600" width="140" height="700" fill="#58b862" opacity=".6"/>`;
  s += `<path d="M-200 700 H2200 M960 600 V1100" stroke="#fff" stroke-width="8" opacity=".7"/>`;
  // goal
  s += `<g transform="translate(1500 760)"><path d="M-170 0 V-190 H170 V0" stroke="#fff" stroke-width="14" fill="none"/>${[...Array(8)].map((_, i) => `<path d="M${-150 + i * 43} -190 V0" stroke="#fff" stroke-width="2" opacity=".5"/>`).join("")}<path d="M-170 -100 H170" stroke="#fff" stroke-width="2" opacity=".5"/></g>`;
  // stands
  s += `<rect x="-200" y="500" width="900" height="120" fill="#c8a070"/><rect x="-200" y="620" width="900" height="30" fill="#8a6a40"/>`;
  return s;
}
const ball = (x, y, r = 40, rot = 0) =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"><circle r="${r}" fill="#fff" stroke="#14101f" stroke-width="4"/><path d="M0 -${r * 0.4} l${r * 0.36} ${r * 0.28} l-${r * 0.14} ${r * 0.4} h-${r * 0.44} l-${r * 0.14} -${r * 0.4}z" fill="#14101f"/></g>`;
// ---------- forest / tent ----------
function forest(t, night = 0) {
  let s = skyRect(-600, -300, 3120, 1000, night ? "night" : "day", t);
  for (const [x, sc] of [
    [100, 1.1],
    [520, 0.9],
    [1400, 1.2],
    [1800, 1],
  ])
    s += `<g transform="translate(${x} 820) scale(${sc})"><rect x="-26" y="-200" width="52" height="200" fill="#6a4228"/><path d="M-200 -140 L0 -460 L200 -140Z" fill="#2f8a52"/><path d="M-160 -260 L0 -560 L160 -260Z" fill="#37a05e"/></g>`;
  s += `<rect x="-600" y="800" width="3120" height="600" fill="${night ? "#244a3a" : "#5aae6a"}"/>`;
  return s;
}
const tent = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-220 0 L0 -260 L220 0Z" fill="#ff9a3a"/><path d="M-70 0 L0 -140 L70 0Z" fill="#7a3a10"/><path d="M0 -260 v-60" stroke="#6a4228" stroke-width="8"/><path d="M0 -320 l60 16 l-60 16z" fill="#ff5a5a"/></g>`;
// ---------- stage ----------
function theater(t) {
  let s = `<rect x="-600" y="-300" width="3120" height="1500" fill="#3a1f4a"/>`;
  s += `<path d="M-100 0 Q200 300 120 900 L-100 900Z" fill="#c0203a"/><path d="M2020 0 Q1720 300 1800 900 L2020 900Z" fill="#c0203a"/>`;
  s += `<rect x="-600" y="840" width="3120" height="460" fill="#8a5a3a"/>`;
  for (let i = 0; i < 6; i++)
    s += `<path d="M${400 + i * 220} 0 L${200 + i * 300} 840 H${600 + i * 300}Z" fill="#fff6c0" opacity=".05"/>`;
  s += `<circle cx="960" cy="560" r="340" fill="#fff6c0" opacity=".08"/>`;
  return s;
}
// ---------- coin ----------
function coin(x, y, r, sp, face = "H", edge = 0) {
  if (edge)
    return `<g transform="translate(${f(x)} ${f(y)})"><rect x="-${r * 0.1}" y="-${r}" width="${r * 0.2}" height="${r * 2}" rx="${r * 0.08}" fill="#ffd21f" stroke="#a87a00" stroke-width="3"/><ellipse cx="0" cy="${r}" rx="${r * 0.6}" ry="10" fill="#14101f" opacity=".3"/></g>`;
  const sy = Math.cos(sp);
  return `<g transform="translate(${f(x)} ${f(y)}) scale(1 ${F2(Math.max(0.08, Math.abs(sy)))})"><circle r="${r}" fill="#ffd21f" stroke="#a87a00" stroke-width="${r * 0.1}"/><circle r="${r * 0.72}" fill="none" stroke="#e0a800" stroke-width="${r * 0.06}"/><text y="${r * 0.3}" text-anchor="middle" ${FONT} font-size="${r * 0.9}" fill="#a87a00">${sy >= 0 ? face : face === "H" ? "T" : "H"}</text></g>`;
}
// seesaw: tilt >0 means YOU side (left) down
function seesaw(x, y, tilt, s = 1, you = "YOU", leo = "LEO") {
  const a = tilt;
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 120 L0 0 L60 120Z" fill="#8a5a3a"/><g transform="rotate(${f(-a)})"><rect x="-420" y="-24" width="840" height="30" rx="12" fill="#ffd21f" stroke="#14101f" stroke-width="6"/><g transform="translate(-340 -80)"><circle r="56" fill="#7dff8a" stroke="#14101f" stroke-width="6"/><text y="14" text-anchor="middle" ${FONT} font-size="34" fill="#14101f">${you}</text></g><g transform="translate(340 -80)"><circle r="56" fill="#ff6a7a" stroke="#14101f" stroke-width="6"/><text y="14" text-anchor="middle" ${FONT} font-size="34" fill="#14101f">${leo}</text></g></g></g>`;
}
const ticket = (x, y, s = 1, rot = 0, txt = "WIN") =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${s})"><rect x="-70" y="-38" width="140" height="76" rx="10" fill="#ffd21f" stroke="#14101f" stroke-width="5"/><circle cx="-70" cy="0" r="10" fill="#14101f"/><circle cx="70" cy="0" r="10" fill="#14101f"/><text y="14" text-anchor="middle" ${FONT} font-size="40" fill="#c0203a">${txt}</text></g>`;
const raffleDrum = (x, y, t, spin = 1) =>
  `<g transform="translate(${x} ${y})"><rect x="-130" y="-8" width="260" height="30" rx="8" fill="#6a4a2a"/><g transform="translate(0 -150) rotate(${f(t * 80 * spin)})"><rect x="-140" y="-110" width="280" height="220" rx="30" fill="#e8f4ff" opacity=".7" stroke="#6a8ac8" stroke-width="8"/>${[0, 1, 2, 3, 4].map((i) => ticket(-80 + i * 40, -60 + (i % 2) * 70, 0.35, i * 40)).join("")}</g></g>`;
const lostWall = (x, y, n, t, lines = 400) => {
  let s = `<g transform="translate(${x} ${y})"><rect x="-300" y="-380" width="600" height="760" rx="14" fill="#fffaf0" stroke="#8a5a3a" stroke-width="10"/><text y="-310" text-anchor="middle" ${FONT} font-size="64" fill="#c0203a">LOST THINGS</text>`;
  for (let i = 0; i < 14; i++)
    s += `<path d="M${-250} ${-240 + i * 40} h${f(380 + rnd(i) * 120)}" stroke="#14101f" stroke-width="5" opacity="${i < n ? 0.65 : 0}" stroke-linecap="round"/>`;
  s += `<text y="350" text-anchor="middle" ${FONT} font-size="46" fill="#14101f">${Math.round(lines)} LINES</text></g>`;
  return s;
};
