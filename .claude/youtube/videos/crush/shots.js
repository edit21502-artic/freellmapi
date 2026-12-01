// ===== v2 shot list: money falls to the ground =====
const T0 = (i) => TLINES[i].t0,
  T1 = (i) => TLINES[i].t1;
const WT = (i, re, n = 0) => {
  let c = 0;
  for (const w of TLINES[i].words)
    if (re.test(w[0])) {
      if (c === n) return TLINES[i].t0 + w[1];
      c++;
    }
  return TLINES[i].t0;
};
const every = (a, b, p, off = 0) => {
  const r = [];
  for (let x = a + off; x < b; x += p) r.push(x);
  return r;
};
const FALL = 0.9;
const landed = (t, bl) => bl.filter((b) => t >= b + FALL).length;
const momP = (t, x, y, p = {}) =>
  placed(
    x,
    y,
    MOM(
      Object.assign(
        { talk: talkAmt(t, "M"), blink: idleBlink(t, 2), look: -0.6 },
        p,
      ),
    ),
  );
const leoP = (t, x, y, p = {}) =>
  placed(
    x,
    y,
    LEO(
      Object.assign(
        { talk: talkAmt(t, "L"), blink: idleBlink(t, 4), look: -0.5 },
        p,
      ),
    ),
  );
const brockP = (t, x, y, p = {}) =>
  placed(
    x,
    y,
    BROCK(
      Object.assign(
        {
          talk: talkAmt(t, "B"),
          blink: idleBlink(t, 5),
          look: -0.6,
          expr: "smug",
        },
        p,
      ),
    ),
  );
function walkP(t, t0, dur, x0, x1, speed = 7.5) {
  const k = clamp((t - t0) / dur);
  const x = lerp(x0, x1, eio(k));
  const moving = k > 0 && k < 1;
  return {
    x,
    k,
    p: {
      walk: (t - t0) * speed,
      walkA: moving ? Math.min(1, Math.min(k, 1 - k) * 8) : 0,
      dir: x1 > x0 ? 1 : -1,
    },
  };
}
const bendPick = (t, ph = 0) => ({
  aR: 0.5 + 0.2 * Math.sin(t * 3 + ph),
  eR: 0.6,
  lookY: 0.9,
  expr: "wow",
  holdR: bill(0, -6, 0.32, 20),
});

// ---------- graphics ----------
function bigEye(cx, cy, r, bl, look = 0) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${f(r * 1.5)}" fill="url(#headG)"/>`;
  const ry = r * (1 - bl * 0.97);
  s += `<ellipse cx="${cx}" cy="${cy}" rx="${f(r)}" ry="${f(Math.max(2, ry))}" fill="#fffaf0"/>`;
  if (ry > r * 0.25)
    s += `<circle cx="${f(cx + look * r * 0.3)}" cy="${f(cy + r * 0.1)}" r="${f(Math.min(r * 0.45, ry * 0.8))}" fill="#111"/><circle cx="${f(cx + look * r * 0.3 + r * 0.15)}" cy="${f(cy - r * 0.08)}" r="${f(r * 0.13)}" fill="#fff"/>`;
  return s;
}
function clockIcon(x, y, r, t) {
  const a = t * 2;
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" stroke="#ffd21f" stroke-width="8"/><path d="M0 0 L${f(Math.sin(a) * r * 0.7)} ${f(-Math.cos(a) * r * 0.7)} M0 0 L${f(Math.sin(a / 12) * r * 0.45)} ${f(-Math.cos(a / 12) * r * 0.45)}" stroke="#14101f" stroke-width="7" stroke-linecap="round"/></g>`;
}
function carIcon(x, y, s = 1, col = "#ff5a5a") {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-120 0 L-110 -40 Q-80 -80 -30 -82 L40 -82 Q80 -80 100 -40 L120 -30 L120 0Z" fill="${col}"/><rect x="-70" y="-74" width="56" height="34" rx="6" fill="#bfe4ff"/><rect x="0" y="-74" width="56" height="34" rx="6" fill="#bfe4ff"/><circle cx="-70" cy="4" r="24" fill="#222"/><circle cx="70" cy="4" r="24" fill="#222"/><circle cx="-70" cy="4" r="10" fill="#999"/><circle cx="70" cy="4" r="10" fill="#999"/></g>`;
}
function newsVan(x, y) {
  return `<g transform="translate(${x} ${y})"><rect x="-230" y="-200" width="420" height="190" rx="22" fill="#ffffff"/><path d="M190 -150 L260 -110 V-10 H190Z" fill="#e8ecf4"/><rect x="200" y="-140" width="44" height="50" rx="6" fill="#9fc8ff"/><rect x="-230" y="-120" width="420" height="40" fill="#e04a6a"/><text x="-20" y="-90" text-anchor="middle" ${FONT} font-size="30" fill="#fff">NEWS 7</text><circle cx="-150" cy="0" r="36" fill="#222"/><circle cx="150" cy="0" r="36" fill="#222"/><rect x="-40" y="-260" width="12" height="60" fill="#888"/><ellipse cx="-34" cy="-268" rx="50" ry="22" fill="#ddd" transform="rotate(-20 -34 -268)"/></g>`;
}
function phoneHeld() {
  return `<rect x="-14" y="-40" width="28" height="48" rx="6" fill="#222"/><rect x="-11" y="-36" width="22" height="38" rx="4" fill="#7ff6ff"/>`;
}
function generic(t, x, y, seed, p = {}) {
  const tops = [
    "#ff8a3c",
    "#3a8cff",
    "#7dd87d",
    "#ff5fa2",
    "#a070ff",
    "#ffd21f",
    "#e04a4a",
    "#5ac8c8",
  ];
  const o = {
    h: 280 + rnd(seed) * 80,
    top: tops[seed % 8],
    dark: "#333",
    shoe: ["#fff", "#222", "#ff5a5a"][seed % 3],
    blink: idleBlink(t, seed),
    look: (rnd(seed + 1) - 0.5) * 1.6,
    expr: ["wow", "happy", "shock"][seed % 3],
  };
  if (seed % 4 === 1) o.cap = tops[(seed + 3) % 8];
  if (seed % 4 === 2) {
    o.dress = true;
    o.pigtails = true;
  }
  if (seed % 4 === 3) o.hairShort = "#3a2414";
  return placed(x, y, Object.assign(o, p)).svg;
}
function sparkleAt(x, y, t, ts) {
  return sparkle(x, y, t, ts, "#ffe680", 10, 80);
}
function ruleCard(x, y, p, n, txt, col = "#ffd21f") {
  if (p <= 0) return "";
  return `<g transform="translate(${x} ${y}) scale(${F2(back(clamp(p * 2.5)))}) rotate(-2)"><rect x="-360" y="-70" width="720" height="140" rx="26" fill="#140c24" opacity=".9" stroke="${col}" stroke-width="6"/><circle cx="-290" cy="0" r="44" fill="${col}"/><text x="-290" y="18" text-anchor="middle" ${FONT} font-size="52" fill="#140c24">${n}</text><text x="40" y="18" text-anchor="middle" ${FONT} font-size="50" fill="#fff">${txt}</text></g>`;
}
// ================= CRUSH VIDEO =================
const SH = [];
function hud2(o) {
  if (!o) return "";
  const w = o.lab.length * 22 + 60;
  return `<g transform="translate(40 36)"><rect width="${w}" height="64" rx="18" fill="#140c24" opacity=".82"/><text x="${w / 2}" y="44" text-anchor="middle" ${FONT} font-size="32" fill="#fff">${o.lab}</text></g>`;
}
const MIA = (p) =>
  Object.assign(
    {
      h: 315,
      top: "#b48cff",
      dark: "#7a52c8",
      pigtails: true,
      hairC: "#6a3a1a",
      shoe: "#ff7fc0",
    },
    p,
  );
const zapP = (t, x, y, p = {}) =>
  placed(
    x,
    y,
    ZAP(
      Object.assign(
        { talk: talkAmt(t, "Z"), blink: idleBlink(t, 1), look: 0 },
        p,
      ),
    ),
  );
const miaP = (t, x, y, p = {}) =>
  placed(
    x,
    y,
    MIA(
      Object.assign(
        { talk: talkAmt(t, "G"), blink: idleBlink(t, 7), look: 0 },
        p,
      ),
    ),
  );
const blush = (x, y, h, op = 0.75) =>
  `<g opacity="${F2(op)}"><ellipse cx="${f(x - h * 0.17)}" cy="${f(y - h * 0.76)}" rx="${f(h * 0.06)}" ry="${f(h * 0.035)}" fill="#ff5a7a"/><ellipse cx="${f(x + h * 0.17)}" cy="${f(y - h * 0.76)}" rx="${f(h * 0.06)}" ry="${f(h * 0.035)}" fill="#ff5a7a"/></g>`;
const sweat = (x, y, t) =>
  `<path d="M${f(x)} ${f(y + ((t * 120) % 60))} q-12 22 0 30 q12 -8 0 -30z" fill="#8fd8ff" stroke="#14101f" stroke-width="3"/>`;

function thought(x, y, content, p, w = 380, h = 250, tx = null, ty = null) {
  if (p <= 0) return "";
  const k = back(clamp(p * 2.2));
  let d = "";
  if (tx != null)
    for (let i = 0; i < 3; i++) {
      const q = (i + 1) / 4;
      if (p * 4 > i * 0.4)
        d += `<circle cx="${f(lerp(tx, x, q * 0.8))}" cy="${f(lerp(ty, y + h * 0.4, q))}" r="${10 + i * 7}" fill="#fff" stroke="#140c24" stroke-width="5"/>`;
    }
  let s1 = "",
    s2 = "";
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const px = Math.cos(a) * w * 0.4,
      py = Math.sin(a) * h * 0.34,
      r = Math.min(w, h) * 0.3;
    s1 += `<circle cx="${f(px)}" cy="${f(py)}" r="${f(r)}" fill="#140c24"/>`;
    s2 += `<circle cx="${f(px)}" cy="${f(py)}" r="${f(r - 6)}" fill="#fff"/>`;
  }
  s1 += `<ellipse rx="${f(w * 0.44)}" ry="${f(h * 0.4)}" fill="#140c24"/>`;
  s2 += `<ellipse rx="${f(w * 0.44 - 6)}" ry="${f(h * 0.4 - 6)}" fill="#fff"/>`;
  return (
    d +
    `<g transform="translate(${f(x)} ${f(y)}) scale(${F2(k)})">${s1}${s2}${content}</g>`
  );
}
// ---- icons (local coords, centered) ----
const strawberry = (s = 1) =>
  `<g transform="scale(${s})"><path d="M0 70 Q-70 20 -60 -20 Q-50 -50 0 -40 Q50 -50 60 -20 Q70 20 0 70Z" fill="#ff3b5c"/><path d="M-40 -44 L-10 -60 L0 -80 L10 -60 L40 -44 L10 -40 L0 -30 L-10 -40Z" fill="#3cb44a"/>${[
    [-25, -10],
    [10, -15],
    [30, 10],
    [-10, 20],
    [0, 45],
    [-35, 15],
  ]
    .map(
      ([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="4" ry="6" fill="#ffe680"/>`,
    )
    .join("")}</g>`;
const heartI = (s = 1, col = "#ff4f7a") =>
  `<path transform="scale(${s})" d="M0 60 C-90 0 -70 -70 -20 -60 C0 -56 0 -40 0 -36 C0 -40 0 -56 20 -60 C70 -70 90 0 0 60Z" fill="${col}" stroke="#7a1030" stroke-width="5"/><ellipse transform="scale(${s})" cx="-30" cy="-30" rx="14" ry="8" fill="#fff" opacity=".6"/>`;
const bearI = (s = 1) =>
  `<g transform="scale(${s})"><circle cx="-45" cy="-45" r="22" fill="#f4f6ff" stroke="#222" stroke-width="5"/><circle cx="45" cy="-45" r="22" fill="#f4f6ff" stroke="#222" stroke-width="5"/><circle r="62" fill="#f4f6ff" stroke="#222" stroke-width="5"/><circle cx="-22" cy="-10" r="7" fill="#111"/><circle cx="22" cy="-10" r="7" fill="#111"/><ellipse cy="16" rx="22" ry="16" fill="#fff" stroke="#222" stroke-width="4"/><ellipse cy="10" rx="9" ry="6" fill="#111"/></g>`;
const carpetI = (s = 1) =>
  `<g transform="scale(${s})"><rect x="-110" y="-60" width="220" height="120" rx="8" fill="#d9c49a"/><rect x="-90" y="-42" width="180" height="84" fill="none" stroke="#bfa676" stroke-width="6"/><path d="M-110 -60 v-14 M-90 -60 v-14 M-70 -60 v-14 M-50 -60 v-14 M-30 -60 v-14 M-10 -60 v-14 M10 -60 v-14 M30 -60 v-14 M50 -60 v-14 M70 -60 v-14 M90 -60 v-14 M110 -60 v-14 M-110 60 v14 M-90 60 v14 M-70 60 v14 M-50 60 v14 M-30 60 v14 M-10 60 v14 M10 60 v14 M30 60 v14 M50 60 v14 M70 60 v14 M90 60 v14 M110 60 v14" stroke="#bfa676" stroke-width="5"/><text y="12" text-anchor="middle" ${FONT} font-size="30" fill="#a08a60">BEIGE</text></g>`;
const lockI = (s = 1) =>
  `<g transform="scale(${s})"><path d="M-40 -10 v-30 a40 40 0 0 1 80 0 v30" fill="none" stroke="#8a8f9c" stroke-width="16"/><rect x="-62" y="-14" width="124" height="96" rx="14" fill="#ffd21f" stroke="#8a6a00" stroke-width="5"/><circle cy="24" r="12" fill="#5a4200"/><rect x="-5" y="28" width="10" height="26" fill="#5a4200"/></g>`;
const txtI = (txt, size = 60, col = "#14101f") =>
  `<text y="${f(size * 0.35)}" text-anchor="middle" ${FONT} font-size="${size}" fill="${col}">${txt}</text>`;
function dragon(x, y, s = 1, col = "#7dd87d", doodle = false) {
  const st = doodle
    ? `fill="none" stroke="#3a3aa0" stroke-width="5"`
    : `fill="${col}" stroke="#2a4a2a" stroke-width="5"`;
  const wing = doodle ? st : `fill="#ffb347" stroke="#2a4a2a" stroke-width="5"`;
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${F2(s)})" stroke-linejoin="round"><path d="M-10 -40 L-60 -140 L-30 -90 L10 -150 L20 -60Z" ${wing}/><path d="M60 20 Q150 40 160 -30 Q135 10 70 0Z" ${st}/><ellipse cx="0" cy="0" rx="80" ry="55" ${st}/><circle cx="-80" cy="-50" r="45" ${st}/><path d="M-100 -88 L-96 -118 L-82 -92 M-70 -94 L-60 -120 L-52 -92" ${st}/><circle cx="-92" cy="-55" r="13" fill="#fff" stroke="#222" stroke-width="3"/><circle cx="-95" cy="-55" r="7" fill="#222"/><path d="M-122 -32 Q-112 -24 -100 -32" fill="none" stroke="#222" stroke-width="4"/><path d="M-40 50 v26 M30 50 v26" stroke="${doodle ? "#3a3aa0" : "#2a4a2a"}" stroke-width="10" stroke-linecap="round"/>${doodle ? "" : `<path d="M-30 -10 q10 -10 20 0 q10 -10 20 0 q10 -10 20 0 M-30 15 q10 -10 20 0 q10 -10 20 0 q10 -10 20 0" fill="none" stroke="#3a8a3a" stroke-width="4"/>`}</g>`;
}
function poster(x, y, s = 1, unroll = 1) {
  const h = 520 * unroll;
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${F2(s)})"><rect x="-190" y="${f(-h)}" width="380" height="${f(h)}" fill="#fffaf0" stroke="#d8c8a0" stroke-width="6"/>${unroll > 0.95 ? dragon(0, -250, 1.5) : ""}<rect x="-200" y="${f(-h - 24)}" width="400" height="30" rx="15" fill="#e8d8b0"/></g>`;
}
function pill(x, y, txt, p, bg = "#e8344e", fg = "#fff", size = 52, rot = -3) {
  if (p <= 0) return "";
  const k = back(clamp(p * 2.5));
  const w = txt.length * size * 0.62 + 70;
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${F2(k)}) rotate(${rot})"><rect x="${f(-w / 2)}" y="${f(-size * 0.85)}" width="${f(w)}" height="${f(size * 1.7)}" rx="${f(size * 0.85)}" fill="${bg}" stroke="#fff" stroke-width="6"/><text y="${f(size * 0.35)}" text-anchor="middle" ${FONT} font-size="${size}" fill="${fg}">${txt}</text></g>`;
}
function cBadge(x, y, txt, p) {
  if (p <= 0) return "";
  const k = back(clamp(p * 2.5));
  const w = txt.length * 28 + 150;
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${F2(k)}) rotate(-3)"><rect x="${f(-w / 2)}" y="-48" width="${f(w)}" height="96" rx="48" fill="#e8344e" stroke="#fff" stroke-width="6"/><g transform="translate(${f(-w / 2 + 62)} 0)"><path d="M-28 -24 h56 a10 10 0 0 1 10 10 v26 a10 10 0 0 1 -10 10 h-30 l-16 14 v-14 h-10 a10 10 0 0 1 -10 -10 v-26 a10 10 0 0 1 10 -10z" fill="#fff"/></g><text x="${f(40)}" y="16" text-anchor="middle" ${FONT} font-size="46" fill="#fff">${txt}</text></g>`;
}
function slam(lab, p, col = "#ffd21f") {
  const k =
    p < 0.25
      ? lerp(2.4, 1, eo(p / 0.25))
      : 1 +
        Math.max(
          0,
          0.04 * Math.sin((p - 0.25) * 20) * Math.exp(-(p - 0.25) * 5),
        );
  return `<rect width="1920" height="1080" fill="#140c24"/>${rays(960, 540, 0, 16, 120, 1400, p * 3, "ray", 0.25)}<g transform="translate(960 560) scale(${F2(k)}) rotate(-4)"><text y="70" text-anchor="middle" ${FONT} font-size="220" fill="${col}" stroke="#140c24" stroke-width="14" paint-order="stroke">${lab}</text></g>`;
}
function chapterCard(n, title, p) {
  const k = back(clamp(p * 2.2));
  return `<rect width="1920" height="1080" fill="#1a2a5a"/><g opacity=".15">${[...Array(18)].map((_, i) => `<path d="M${i * 120} 0 V1080" stroke="#9fc8ff" stroke-width="2"/>`).join("")}</g><g transform="translate(960 470) scale(${F2(k)})"><rect x="-210" y="-60" width="420" height="90" rx="45" fill="#e8344e"/><text y="10" text-anchor="middle" ${FONT} font-size="54" fill="#fff">CHAPTER ${n}</text><text y="170" text-anchor="middle" ${FONT} font-size="120" fill="#ffd21f" stroke="#140c24" stroke-width="10" paint-order="stroke">${title}</text></g>`;
}
// ---- locations ----
function cafeteria(t) {
  let s = wallpaper("#bfe8d8", "#7fb8a8", 0.05);
  s += woodFloor(840, "#e8c8a0", "#a07858");
  s +=
    windowFrame(160, 150, 360, 300, "day", t) +
    windowFrame(1420, 150, 360, 300, "day", t);
  s += `<rect x="640" y="380" width="680" height="200" rx="14" fill="#c8d0dc"/><rect x="640" y="380" width="680" height="40" fill="#8a96a8"/>${[0, 1, 2, 3].map((i) => `<ellipse cx="${740 + i * 160}" cy="440" rx="58" ry="18" fill="#ffb347"/>`).join("")}<rect x="760" y="200" width="440" height="100" rx="20" fill="#ff8a3c"/><text x="980" y="268" text-anchor="middle" ${FONT} font-size="64" fill="#fff">LUNCH</text>`;
  s += `<rect x="1400" y="700" width="420" height="40" rx="10" fill="#e8a060"/><rect x="100" y="700" width="420" height="40" rx="10" fill="#e8a060"/>`;
  return s;
}
const cafTable = (x0 = 520, x1 = 1400, y = 950) =>
  `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="40" rx="12" fill="#f0a868"/><rect x="${x0 + 10}" y="${y + 36}" width="${x1 - x0 - 20}" height="200" fill="#c07a52"/><rect x="${x0 + 120}" y="${y - 20}" width="150" height="24" rx="8" fill="#9fc8ff"/><rect x="${x1 - 290}" y="${y - 20}" width="150" height="24" rx="8" fill="#ffb0c8"/>`;
function artRoom(t) {
  let s = wallpaper("#ffe0b8", "#e0a878", 0.05);
  s += woodFloor(840, "#d8a878", "#8a5838");
  s += windowFrame(120, 160, 380, 320, "day", t);
  const spl = [
    ["#ff5fa2", 640, 220],
    ["#3a8cff", 900, 300],
    ["#ffd21f", 1180, 210],
    ["#7dd87d", 1500, 290],
    ["#a070ff", 1750, 220],
  ];
  for (const [c, x, y] of spl)
    s += `<circle cx="${x}" cy="${y}" r="46" fill="${c}" opacity=".55"/><circle cx="${x + 40}" cy="${y + 30}" r="16" fill="${c}" opacity=".55"/>`;
  s += `<path d="M1600 840 L1680 520 L1760 840 M1680 520 V840" stroke="#8a5838" stroke-width="14"/><rect x="1590" y="520" width="180" height="220" fill="#fff" stroke="#ccc" stroke-width="4"/><circle cx="1680" cy="620" r="50" fill="#ffd21f" opacity=".7"/>`;
  return s;
}
function nightKitchen(t) {
  return (
    kitchen(t) +
    `<rect x="-600" y="-300" width="3120" height="1700" fill="#0a1440" opacity=".5"/><circle cx="980" cy="420" r="520" fill="url(#lamp)" opacity=".9"/><radialGradient id="lamp"><stop offset="0" stop-color="#ffd890" stop-opacity=".55"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient><path d="M980 -100 V220" stroke="#222" stroke-width="6"/><path d="M900 260 L940 210 H1020 L1060 260Z" fill="#ffb347"/><ellipse cx="980" cy="262" rx="40" ry="12" fill="#fff6c8"/>`
  );
}
const kTable = () =>
  `<rect x="560" y="790" width="820" height="36" rx="10" fill="#d88a5a"/><rect x="580" y="824" width="780" height="260" fill="#a86040"/><ellipse cx="980" cy="786" rx="110" ry="22" fill="#fff"/><ellipse cx="980" cy="782" rx="80" ry="14" fill="#eef"/>`;
function fair(t) {
  let s = schoolyard(t);
  for (let r = 0; r < 2; r++) {
    const y0 = 140 + r * 120;
    s += `<path d="M-200 ${y0} Q960 ${y0 + 160} 2120 ${y0}" fill="none" stroke="#2a1a3a" stroke-width="3"/>`;
    for (let i = 0; i < 26; i++) {
      const q = i / 25,
        x = lerp(-200, 2120, q),
        y = y0 + 4 * 160 * q * (1 - q) * 0.5 * 2 * 0.5 * 2;
      const c = ["#ffd21f", "#ff5fa2", "#7ff6ff", "#7dff8a"][(i + r) % 4];
      const on = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7);
      s += `<circle cx="${f(x)}" cy="${f(y + 10)}" r="22" fill="${c}" opacity="${F2(on * 0.35)}"/><circle cx="${f(x)}" cy="${f(y + 10)}" r="9" fill="${c}"/>`;
    }
  }
  s += `<path d="M1030 840 L1090 520 L1150 840 M1350 840 L1410 520 L1470 840" stroke="#e04a6a" stroke-width="16" fill="none"/><rect x="1060" y="510" width="380" height="20" rx="10" fill="#c03050"/>`;
  return s;
}
function swingSeat(x, ang = 0) {
  return `<g transform="rotate(${F2(ang)} ${x} 520)"><path d="M${x - 40} 520 V740 M${x + 40} 520 V740" stroke="#555" stroke-width="5"/><rect x="${x - 55}" y="736" width="110" height="16" rx="6" fill="#3a2a4a"/></g>`;
}
function bedroomPhone() {
  return `<rect width="1920" height="1080" fill="#ffe8c8"/>${rays(960, 540, 0, 14, 140, 1400, 0, "ray", 0.2)}`;
}
// ---- auto cutter ----
const HUDL = [
  [0, "DAY 1"],
  [121.3, "DAY 2"],
  [211.5, "DAY 7"],
  [252.6, "DAY 8"],
  [285.4, "DAY 12"],
  [394.2, "DAY 13"],
  [431.4, "DAY 30"],
  [515.1, "DAY 31"],
];
const hudAt = (t) => {
  let l = "DAY 1";
  for (const [a, s] of HUDL) if (t >= a) l = s;
  return { lab: l };
};
function beat(a, b, fn, cams = [[960, 540, 1]]) {
  const n = Math.max(1, Math.ceil((b - a) / 3.4));
  const d = (b - a) / n;
  for (let k = 0; k < n; k++) {
    const a0 = a + k * d,
      c = cams[k % cams.length];
    SH.push({
      a: a0,
      fn: (t, lt) => {
        const r = fn(t, t - a, k, lt) || {};
        const q = eio(clamp(lt / d));
        if (!r.cam && r.w) {
          const [cx, cy, z, dx = 0, dy = 0, dz = 0] = c;
          r.cam = [cx + dx * q, cy + dy * q, (z + dz * q) * (1 + 0.07 * q)];
        }
        if (r.hud === undefined) r.hud = hudAt(t);
        return r;
      },
    });
  }
}
const card = (a, fn) =>
  SH.push({ a, fn: (t, lt) => Object.assign({ hud: null }, fn(t, lt)) });

// ---- reusable scenes ----
// classroom: seated row at y 1080
const CZ = [1180, 770, 2.2],
  CM = [820, 780, 2.2],
  C2 = [1000, 760, 1.5],
  CW = [960, 600, 1.0];
function classScene(t, o = {}) {
  let w = classroom(t);
  const st = o.stare || 0;
  w += generic(t, 400, 1080, 3, {
    sit: true,
    look: st ? 1 : -0.6,
    expr: st ? "shock" : "happy",
  });
  w += miaP(
    t,
    820,
    1080,
    Object.assign(
      { sit: true, look: o.turn ? 0.9 : -0.8, expr: o.miaE || "happy" },
      o.mia || {},
    ),
  ).svg;
  if (o.miaRed) w += blush(820, 1080, 315, o.miaRed);
  w += zapP(
    t,
    1180,
    1080,
    Object.assign(
      { sit: true, look: o.zapLook ?? -0.6, expr: o.zapE || "happy" },
      o.zap || {},
    ),
  ).svg;
  if (o.zapRed) w += blush(1180, 1080, 330, o.zapRed);
  w += leoP(
    t,
    1540,
    1080,
    Object.assign(
      { sit: true, look: st ? -1 : -0.6, expr: st ? "shock" : "happy" },
      o.leo || {},
    ),
  ).svg;
  w += desks([400, 820, 1180, 1540], 1080, t);
  if (o.pencil != null) {
    const q = Math.max(0, t - o.pencil);
    const y =
      1000 -
      Math.abs(Math.sin(q * 9)) * 120 * Math.exp(-q * 2.5) +
      Math.min(q, 0.3) * 0;
    w += `<rect x="${f(1480 + q * 40)}" y="${f(y)}" width="70" height="12" rx="4" fill="#ffd21f" stroke="#222" stroke-width="3" transform="rotate(${f(q * 400)} ${f(1515 + q * 40)} ${f(y + 6)})"/>`;
  }
  if (o.cloud)
    w += thought(
      o.cx || 1250,
      o.cy || 560,
      o.cloud,
      o.cp ?? 1,
      o.cw || 360,
      o.ch || 240,
      1200,
      760,
    );
  if (o.sweat) w += sweat(1250, 760, t);
  return w;
}
// swings at the fair
const FZ = [1150, 620, 2.6],
  FM = [1350, 620, 2.6],
  F2S = [1250, 640, 1.9],
  FW = [960, 560, 1.0];
function swingScene(t, o = {}) {
  let w = fair(t);
  const sw = Math.sin(t * 1.4) * 4;
  w += swingSeat(1150, sw) + swingSeat(1350, -sw);
  w += zapP(
    t,
    1150,
    882,
    Object.assign(
      { sit: true, look: 0.6, expr: o.zapE || "happy" },
      o.zap || {},
    ),
  ).svg;
  if (o.zapRed) w += blush(1150, 882, 330, o.zapRed);
  w += miaP(
    t,
    1350,
    875,
    Object.assign(
      { sit: true, look: -0.6, expr: o.miaE || "happy" },
      o.mia || {},
    ),
  ).svg;
  if (o.miaRed) w += blush(1350, 875, 315, o.miaRed);
  if (o.cloud)
    w += thought(
      o.cx || 1000,
      o.cy || 360,
      o.cloud,
      o.cp ?? 1,
      o.cw || 360,
      o.ch || 240,
      1130,
      560,
    );
  if (o.sweat) w += sweat(1210, 580, t);
  return w;
}
function cafScene(t, o = {}) {
  let w = cafeteria(t);
  if (o.mia) w += o.mia;
  w += zapP(
    t,
    760,
    1060,
    Object.assign(
      { sit: true, look: 0.6, expr: o.zapE || "happy" },
      o.zap || {},
    ),
  ).svg;
  if (o.zapRed) w += blush(760, 1060, 330, o.zapRed);
  w += leoP(
    t,
    1160,
    1060,
    Object.assign(
      { sit: true, look: -0.6, expr: o.leoE || "happy" },
      o.leo || {},
    ),
  ).svg;
  w += cafTable();
  if (o.cloud)
    w += thought(
      o.cx || 620,
      o.cy || 520,
      o.cloud,
      o.cp ?? 1,
      o.cw || 360,
      o.ch || 240,
      740,
      740,
    );
  if (o.sweat) w += sweat(830, 740, t);
  return w;
}
const KZ = [760, 680, 2.3],
  KM = [1200, 670, 2.3],
  K2 = [980, 650, 1.4];
function kitScene(t, o = {}) {
  let w = nightKitchen(t);
  w += zapP(
    t,
    760,
    930,
    Object.assign({ sit: true, look: 0.6, expr: o.zapE || "sad" }, o.zap || {}),
  ).svg;
  w += momP(
    t,
    1200,
    920,
    Object.assign(
      { sit: true, look: -0.6, expr: o.momE || "happy" },
      o.mom || {},
    ),
  ).svg;
  w += kTable();
  if (o.pea != null)
    w += `<circle cx="${f(980 + Math.sin(o.pea * 2) * 40)}" cy="776" r="9" fill="#4ac04a" stroke="#1a5a1a" stroke-width="3"/>`;
  return w;
}
// blueprint helper
const BP = [960, 540, 1];
const bp = (t, inner) => board(t) + inner;

// =============== SHOTS ===============
// ---- s00 hook ----
beat(
  0,
  3.3,
  (t) => ({
    w:
      classScene(t, {
        turn: true,
        miaE: "happy",
        zapE: "shock",
        zapRed: 0.8,
        cloud: strawberry(1.1),
        cp: prog(t, 0.3, 1),
      }) + popText(820, 600, "HA HA!", t - 1.6, 80, "#ffd21f", -6),
  }),
  [[1000, 700, 1.3, 0, 0, 0.2]],
);
beat(
  3.3,
  6.3,
  (t) => ({
    w:
      classScene(t, { turn: true, miaE: "smug", zapE: "shock", zapRed: 0.9 }) +
      pill(820, 520, "SHE HEARD IT", t - 3.6, "#e8344e"),
  }),
  [[820, 760, 2.4, 0, 0, 0.3]],
);
card(6.3, (t, lt) => ({ ov: slam("DAY 30", lt), shake: lt < 0.3 ? 10 : 0 }));
beat(
  8.2,
  11.7,
  (t) => ({
    w: swingScene(t, {
      cloud: txtI("?", 150, "#e8344e"),
      cp: prog(t, 8.6, 9.2),
      zapE: "worried",
      zapRed: 0.6,
    }),
  }),
  [[1100, 560, 1.4, 50, 0, 0.3]],
);
beat(
  11.7,
  15.6,
  (t) => ({
    w: swingScene(t, {
      cloud: txtI("?", 260, "#e8344e"),
      cw: 600,
      ch: 380,
      cx: 1000,
      cy: 330,
      zapE: "shock",
      zapRed: 1,
      sweat: 1,
    }),
    shake: 2,
  }),
  [
    [1150, 520, 1.6, 0, 40, 0.25],
    [1150, 600, 2.4, 0, 0, 0.2],
  ],
);
card(15.6, (t, lt) => {
  const k = back(clamp(lt * 2.5));
  return {
    ov: `<rect width="1920" height="1080" fill="#1a2a5a"/>${rays(960, 540, 0, 16, 120, 1400, t, "ray", 0.25)}<g transform="translate(960 500) scale(${F2(k)})"><text y="-40" text-anchor="middle" ${FONT} font-size="110" fill="#fff" stroke="#140c24" stroke-width="10" paint-order="stroke">WHAT IF YOUR CRUSH</text><text y="100" text-anchor="middle" ${FONT} font-size="96" fill="#ffd21f" stroke="#140c24" stroke-width="10" paint-order="stroke">COULD HEAR YOUR THOUGHTS?</text></g>`,
  };
});
// ---- s01 ----
card(16.9, (t, lt) => ({ ov: chapterCard(1, "THE FIRST THOUGHT", lt) }));
beat(18.4, 20.1, (t) => ({ w: classScene(t, {}) }), [
  [960, 560, 0.95, 0, 0, 0.1],
]);
beat(20.1, 29.4, (t, bt, k) => {
  if (k === 2)
    return {
      w: `<rect x="-600" y="-300" width="3120" height="1700" fill="#fffaf0"/>${[...Array(14)].map((_, i) => `<path d="M200 ${120 + i * 60} H1720" stroke="#9fc8ff" stroke-width="3"/>`).join("")}<text x="300" y="250" ${FONT} font-size="70" fill="#3a3aa0">3/4 + 1/8 = ?</text>${dragon(1450, 820, 1.2 * back(clamp((t - 26.5) * 2)), "#7dd87d", true)}${dragon(1650, 560, 0.7 * back(clamp((t - 27.3) * 2)), "#7dd87d", true)}`,
      cam: [960, 540, lerp(1, 1.12, prog(t, 26.3, 29.4))],
    };
  return {
    w:
      classScene(t, { mia: { aR: 0.9, eR: 0.5 } }) +
      pill(820, 640, "MIA", t - 21, "#a070ff"),
    cam:
      k === 0
        ? [820, 780, lerp(1.8, 2.3, prog(t, 20.1, 23.2))]
        : [900, 700, lerp(1.4, 1.6, prog(t, 23.2, 26.3))],
  };
});
beat(
  29.4,
  35.8,
  (t, bt, k) => ({
    w: classScene(t, {
      zapLook: k ? 0.6 : -0.3,
      zapE: k ? "smug" : "happy",
      cloud: k ? txtI("3/4", 90) : "",
      cp: prog(t, 32.8, 33.4),
    }),
  }),
  [
    [1180, 760, 2.4, 0, 0, 0.2],
    [1200, 660, 1.7, 0, 0, 0.2],
  ],
);
beat(
  35.8,
  38.4,
  (t) => ({
    w:
      classScene(t, {
        zapLook: 0.6,
        zapE: "smug",
        zapRed: 0.7,
        cloud:
          strawberry(1) +
          heartI(0.35).replace("<path", "<path transform='translate(90 -50)'"),
        cp: prog(t, 35.8, 36.4),
      }) + sparkle(1250, 560, t, 36.3),
  }),
  [[1210, 640, 1.9, 0, 0, 0.2]],
);
beat(
  38.4,
  44.2,
  (t, bt, k) => ({
    w:
      classScene(t, {
        turn: t > 41.8,
        miaE: t > 41.8 ? "wow" : "happy",
        zapLook: 0.6,
        cloud: strawberry(1),
        cp: 1,
      }) + (k ? popText(820, 640, "!", t - 41.9, 120, "#ffd21f", 0) : ""),
  }),
  [
    [1200, 640, 1.8, -40, 0, 0],
    [820, 780, 2.1, 0, 0, 0.3],
  ],
);
beat(
  44.2,
  47,
  (t) => ({
    w:
      classScene(t, { turn: true, miaE: "happy" }) +
      bubble(820, 600, "IT'S MY MOM'S SHAMPOO", t - 44.4, 36),
  }),
  [[860, 760, 2.0, -40, 0, 0.2]],
);
beat(
  47,
  49.5,
  (t) => ({
    w:
      classScene(t, {
        turn: true,
        zapE: "shock",
        zapRed: 1,
        zap: { jump: 0.3 * pulse(t, 47, 0.5) },
      }) + popText(1180, 600, "WHAT?!", t - 47.1, 100, "#ff5a5a", 5),
    shake: t < 47.5 ? 8 : 0,
  }),
  [[1180, 760, 2.6, 0, 0, -0.3]],
);
beat(
  49.5,
  54.4,
  (t, bt, k) => ({
    w: classScene(t, {
      turn: true,
      miaE: "smug",
      zapE: "worried",
      zapRed: 0.9,
      cloud: k ? strawberry(1) : "",
      cp: prog(t, 52, 52.5),
    }),
  }),
  [C2.concat([0, 0, 0.15]), [1100, 700, 1.7, 0, 0, 0.2]],
);
beat(
  54.4,
  59.9,
  (t, bt, k) => ({
    w:
      classScene(t, {
        turn: true,
        stare: 1,
        zapE: "shock",
        zapRed: 1,
        pencil: k ? 57.2 : null,
      }) + (k ? popText(1540, 880, "CLACK", t - 57.3, 60, "#fff", 8) : ""),
  }),
  [
    [960, 640, 1.05, 0, 0, 0.1],
    [1450, 860, 2.4, 0, 0, 0.1],
  ],
);
// ---- s02 blueprint rules ----
beat(
  59.9,
  63.4,
  (t) => ({
    w:
      bp(
        t,
        `${clockIcon(960, 470, 170, t * 6)}${pill(960, 760, "1 RECESS", t - 60.3, "#ffd21f", "#140c24", 70)}`,
      ) + zapP(t, 1450, 900, { expr: "worried", look: -0.5, aR: 2.6 }).svg,
  }),
  [[960, 540, 1, 0, 0, 0.1]],
);
beat(
  63.4,
  71.5,
  (t, bt, k) => {
    let s = ruleCard(960, 220, t - 63.6, 1, "SHE HEARS EVERY THOUGHT");
    s +=
      miaP(t, 1300, 950, { look: -0.6, expr: "wow" }).svg +
      zapP(t, 620, 950, { look: 0.6, expr: "worried" }).svg;
    s += thought(
      560,
      480,
      heartI(0.6) + `<g transform="translate(70 30)">${strawberry(0.4)}</g>`,
      prog(t, 64.6, 65.2),
      300,
      200,
      600,
      640,
    );
    const q = prog(t, 66, 70);
    if (q > 0)
      for (let i = 0; i < 3; i++)
        s += `<path d="M${f(760 + i * 120)} ${f(560 - Math.sin(q * 6 + i) * 30)} q30 -30 60 0" fill="none" stroke="#7ff6ff" stroke-width="8" opacity="${F2(q)}"/>`;
    return { w: bp(t, s) };
  },
  [
    [960, 540, 1, 0, 0, 0.1],
    [960, 620, 1.5, 0, 0, 0.1],
    [1250, 620, 1.9, 0, 0, 0.1],
  ],
);
beat(
  71.5,
  75.9,
  (t) => {
    let s = ruleCard(960, 200, t - 71.7, 2, "ONLY MIA");
    s +=
      miaP(t, 1500, 950, { look: -0.6, expr: "wow" }).svg +
      zapP(t, 380, 950, { look: 0.6 }).svg;
    for (let i = 0; i < 4; i++)
      s +=
        generic(t, 700 + i * 170, 950, 10 + i, { look: 0 }) +
        pill(
          700 + i * 170,
          560,
          "X",
          t - 72.8 - i * 0.2,
          "#888",
          "#fff",
          40,
          0,
        );
    return { w: bp(t, s) };
  },
  [
    [960, 560, 1, 0, 0, 0.12],
    [1100, 620, 1.4, 0, 0, 0.1],
  ],
);
beat(
  75.9,
  80.2,
  (t) => {
    const r = 380 * eo(prog(t, 76.8, 77.8));
    let s = `<circle cx="960" cy="800" r="${f(r)}" fill="#7ff6ff" opacity=".12" stroke="#7ff6ff" stroke-width="8" stroke-dasharray="30 20"/>`;
    s +=
      ruleCard(960, 200, t - 76.1, 3, "WITHIN 10 STEPS") +
      miaP(t, 960, 950, { expr: "happy" }).svg;
    const W = walkP(t, 78, 1.8, 1700, 1300);
    s +=
      zapP(t, W.x, 950, Object.assign({ expr: "worried" }, W.p)).svg +
      pill(960, 1010, "10 STEPS", t - 77.8, "#ffd21f", "#140c24", 44, 0);
    return { w: bp(t, s) };
  },
  [
    [960, 600, 1, 0, 0, 0.1],
    [1200, 700, 1.4, 0, 0, 0.1],
  ],
);
beat(
  80.2,
  83.5,
  (t) => {
    let s =
      ruleCard(960, 200, t - 80.4, 4, "YOU CAN'T HEAR HER") +
      zapP(t, 960, 950, { expr: "sad", look: 0 }).svg;
    s += `<g transform="translate(1250 560) scale(${F2(back(clamp((t - 81.3) * 2.5)))})"><path d="M-30 -60 q70 -20 80 40 q5 40 -30 60 q-20 20 -10 40" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M-80 -90 L90 90" stroke="#ff3b5c" stroke-width="18" stroke-linecap="round"/><circle r="120" fill="none" stroke="#ff3b5c" stroke-width="14"/></g>`;
    return { w: bp(t, s) };
  },
  [[1100, 560, 1.2, 0, 0, 0.12]],
);
beat(
  83.5,
  89,
  (t, bt, k) => {
    let s = zapP(t, 960, 950, {
      expr: "smug",
      look: 0.3,
      aR: 0.5 + 0.2 * Math.sin(t * 8),
    }).svg;
    const words = [
      [84.9, 640, 380],
      [86.1, 1260, 420],
      [86.7, 700, 640],
      [87.3, 1230, 700],
    ];
    words.forEach(
      ([ts, x, y], i) =>
        (s += pill(
          x,
          y,
          "COOL",
          t - ts,
          ["#3a8cff", "#a070ff", "#ff5fa2", "#ffd21f"][i],
          "#fff",
          50,
          i % 2 ? 6 : -6,
        )),
    );
    return { w: bp(t, s) + sweat(1010, 640, t) };
  },
  [
    [960, 640, 1.6, 0, 0, 0.2],
    [960, 620, 1.1, 0, 0, 0.1],
  ],
);
beat(
  89,
  98.5,
  (t, bt, k) => {
    let s =
      zapP(t, 700, 950, { expr: "worried", look: 0.6, red: 0 }).svg +
      blush(700, 950, 330, 0.8);
    s += thought(
      1100,
      420,
      txtI("...?", 100),
      prog(t, 89.3, 90),
      420,
      280,
      780,
      640,
    );
    s += cBadge(1200, 690, "ONE THOUGHT?", t - 93.5);
    return { w: bp(t, s) };
  },
  [
    [900, 560, 1.4, 0, 0, 0.1],
    [1100, 520, 1.1, 0, 0, 0.1],
    [1150, 700, 1.6, 0, 0, 0.1],
  ],
);
// ---- s03 six thousand ----
beat(
  98.5,
  102.8,
  (t) => {
    let s = zapP(t, 960, 980, { expr: "wow", look: 0 }).svg;
    const items = [
      strawberry(0.5),
      heartI(0.5),
      txtI("3/4", 50),
      bearI(0.4),
      txtI("PIZZA", 36),
      txtI("?", 70),
    ];
    items.forEach((c, i) => {
      const a = (i / items.length) * Math.PI * 2 + t * 0.3;
      s += thought(
        960 + Math.cos(a) * 520,
        470 + Math.sin(a) * 260,
        c,
        prog(t, 99 + i * 0.3, 99.6 + i * 0.3),
        230,
        160,
      );
    });
    return { w: bp(t, s) };
  },
  [[960, 560, 1.15, 0, 0, -0.1]],
);
beat(
  102.8,
  109.5,
  (t, bt, k) => {
    let s = `<g transform="translate(960 500)"><path d="M-260 0 C-280 -200 -60 -260 0 -180 C60 -260 280 -200 260 0 C280 160 80 220 0 160 C-80 220 -280 160 -260 0Z" fill="#ff9ac8" stroke="#fff" stroke-width="10"/><path d="M0 -180 V160 M-180 -60 q60 40 0 100 M180 -60 q-60 40 0 100" fill="none" stroke="#c0507a" stroke-width="10"/></g>`;
    for (let i = 0; i < 8; i++) {
      const q = (t * 0.6 + i / 8) % 1;
      const a = i * 0.8;
      s += `<circle cx="${f(960 + Math.cos(a) * (240 + q * 300))}" cy="${f(500 + Math.sin(a) * (180 + q * 220))}" r="${f(14 + q * 10)}" fill="#ffd21f" opacity="${F2(1 - q)}"/>`;
    }
    s += pill(
      960,
      880,
      "QUEEN'S UNIVERSITY",
      t - 104,
      "#ffffff",
      "#1a2a5a",
      50,
      -2,
    );
    return { w: bp(t, s) };
  },
  [
    [960, 520, 1.0, 0, 0, 0.12],
    [960, 500, 1.5, 0, 0, 0.15],
  ],
);
beat(
  109.5,
  116.2,
  (t, bt, k) => {
    const n = Math.round(6000 * eo(prog(t, 109.6, 111.4)));
    let s = `<text x="960" y="460" text-anchor="middle" ${FONT} font-size="260" fill="#ffd21f" stroke="#140c24" stroke-width="12" paint-order="stroke">${n.toLocaleString("en-US")}</text><text x="960" y="560" text-anchor="middle" ${FONT} font-size="60" fill="#fff">THOUGHTS A DAY</text>`;
    if (k)
      s +=
        clockIcon(560, 820, 110, t * 4) +
        pill(900, 820, "6 HRS", t - 113.2, "#e8344e", "#fff", 60) +
        miaP(t, 1450, 980, { expr: "happy" }).svg +
        zapP(t, 1250, 980, { expr: "worried", look: 0.6 }).svg;
    return { w: bp(t, s) };
  },
  [
    [960, 480, 1.1, 0, 0, 0.1],
    [960, 620, 1.0, 0, 0, 0.08],
  ],
);
beat(
  116.2,
  121.3,
  (t, bt, k) => {
    let s =
      zapP(t, 960, 980, {
        expr: "shock",
        look: 0,
        aR: 2.8,
        aL: -2.8,
        jump: 0.15 * Math.abs(Math.sin(t * 6)),
      }).svg + sweat(1010, 680, t);
    s += pill(960, 330, "1,000 / CLASS", t - 116.8, "#e8344e", "#fff", 80);
    return { w: bp(t, s), shake: 3 };
  },
  [
    [960, 600, 1.3, 0, 0, 0.2],
    [960, 700, 2.2, 0, 0, 0.2],
  ],
);
// ---- s04 don't think ----
card(121.3, (t, lt) => ({ ov: chapterCard(2, "DON'T THINK", lt) }));
beat(
  122.8,
  127.3,
  (t) => ({
    w: classScene(t, {
      zapE: "strain",
      cloud: "",
      cp: 1,
      cloud: `<rect x="-120" y="-60" width="240" height="120" fill="#fff"/>`,
      cp: prog(t, 125, 125.6),
    }),
  }),
  [
    [960, 600, 1.0, 0, 0, 0.1],
    [1200, 660, 1.8, 0, 0, 0.2],
  ],
);
beat(
  127.3,
  132.9,
  (t) => {
    const fl = Math.floor(t * 3) % 2;
    return {
      w: classScene(t, {
        zapE: "strain",
        zapRed: 0.7,
        cloud: fl ? heartI(0.9) : txtI("NO", 90, "#e8344e"),
        cp: 1,
      }),
    };
  },
  [
    [1200, 660, 1.9, 0, 0, 0.2],
    [820, 760, 1.6, 200, 0, 0.1],
  ],
);
beat(
  132.9,
  136,
  (t) => ({
    w:
      classScene(t, { turn: true, miaE: "smug", zapE: "shock", zapRed: 1 }) +
      popText(820, 600, "A HICCUP?", t - 133, 70, "#ffd21f", -5),
  }),
  [[820, 780, 2.3, 0, 0, 0.2]],
);
beat(
  136,
  147.4,
  (t, bt, k) => {
    let s = pill(960, 200, "1987", t - 137.8, "#ffd21f", "#140c24", 90);
    s += `<g transform="translate(960 560) scale(${F2(back(clamp((t - 141.2) * 2)))})">${bearI(2.2)}<path d="M-200 -200 L200 200" stroke="#ff3b5c" stroke-width="26" stroke-linecap="round"/></g>`;
    if (k >= 2)
      s +=
        clockIcon(1500, 820, 120, t * 3) +
        pill(1500, 980, "5:00", t - 145, "#e8344e", "#fff", 50);
    if (k === 1)
      s += pill(500, 900, "DANIEL WEGNER", t - 139.3, "#fff", "#1a2a5a", 46, 2);
    return { w: bp(t, s) };
  },
  [
    [960, 400, 1.2, 0, 0, 0.1],
    [960, 560, 1.0, 0, 0, 0.15],
    [1200, 640, 1.1, 0, 0, 0.1],
    [960, 560, 1.4, 0, 0, 0.1],
  ],
);
beat(
  147.4,
  157.1,
  (t, bt, k) => {
    let s = `<g transform="translate(960 520)"><circle r="240" fill="#1a2a5a" stroke="#7ff6ff" stroke-width="10"/>${t > 150 && Math.floor(t * 2) % 2 ? bearI(1.6) : txtI("?", 200, "#7ff6ff")}</g>`;
    const ang = t * 3;
    s += `<g transform="translate(${f(960 + Math.cos(ang) * 320)} ${f(520 + Math.sin(ang) * 320)})"><circle r="70" fill="none" stroke="#ffd21f" stroke-width="16"/><path d="M50 50 L110 110" stroke="#ffd21f" stroke-width="22" stroke-linecap="round"/></g>`;
    if (k === 2)
      s += pill(
        960,
        900,
        "CHECKING = THINKING",
        t - 154,
        "#e8344e",
        "#fff",
        56,
      );
    return { w: bp(t, s) };
  },
  [
    [960, 520, 1.0, 0, 0, 0.12],
    [960, 520, 1.5, 0, 0, 0.1],
    [960, 640, 1.0, 0, 0, 0.1],
  ],
);
beat(
  157.1,
  162,
  (t, bt, k) => ({
    w:
      classScene(t, {
        zapE: "shock",
        cloud: bearI(0.9),
        cp: prog(t, 157.9, 158.5),
        zapRed: 0.4,
      }) + popText(1250, 420, "BOING", t - 158.1, 50, "#fff", 8),
  }),
  [
    [1200, 650, 1.9, 0, 0, 0.2],
    [1180, 760, 2.5, 0, 0, 0.1],
  ],
);
beat(
  162,
  165.5,
  (t) => ({
    w:
      classScene(t, {
        turn: true,
        miaE: "worried",
        zapE: "shock",
        cloud: bearI(0.9),
        cp: 1,
      }) + popText(820, 600, "?", t - 162.3, 120, "#ffd21f", 0),
  }),
  [[960, 720, 1.5, 0, 0, 0.15]],
);
// ---- s05 cafeteria ----
const CF = [960, 600, 1.0],
  CFZ = [760, 790, 2.2],
  CFL = [1160, 790, 2.2];
beat(165.5, 169.1, (t) => ({ w: cafScene(t, {}) }), [
  [960, 580, 0.95, 0, 0, 0.12],
]);
beat(
  169.1,
  180.2,
  (t, bt, k) => ({
    w: cafScene(t, {
      leo: { aR: 0.6 + 0.4 * Math.sin(t * 4), expr: "smug" },
      cloud: k >= 2 ? carpetI(1) : "",
      cx: 1300,
      cy: 520,
      cp: prog(t, 176.5, 177),
    }),
  }),
  [
    CFL.concat([0, 0, 0.2]),
    [960, 700, 1.4, 0, 0, 0.1],
    [1200, 650, 1.6, 0, 0, 0.2],
  ],
);
beat(
  180.2,
  190.1,
  (t, bt, k) => {
    const q = prog(t, 180.2, 190.1);
    let s = cafScene(t, { zapE: "strain", cloud: carpetI(1.1), cp: 1 });
    if (k === 2)
      s +=
        pill(620, 300, "11 MIN", t - 187.5, "#ffd21f", "#140c24", 56) +
        clockIcon(900, 330, 60, t * 8);
    return { w: s };
  },
  [
    [700, 640, 1.8, 0, 0, 0.2],
    [760, 790, 2.4, 0, 0, 0.1],
    [700, 600, 1.4, 0, 0, 0.1],
  ],
);
beat(
  190.1,
  195.2,
  (t) => {
    const W = walkP(t, 190.3, 4.5, 1900, 980, 7);
    return {
      w: cafScene(t, {
        mia: miaP(
          t,
          W.x,
          900,
          Object.assign({ expr: "happy", look: -0.6 }, W.p),
        ).svg,
        cloud: carpetI(1.1),
        cp: 1,
        zapE: "worried",
      }),
    };
  },
  [
    [1300, 620, 1.3, -250, 0, 0.1],
    [900, 650, 1.6, 0, 0, 0.1],
  ],
);
beat(
  195.2,
  196.7,
  (t) => ({
    w:
      cafScene(t, {
        mia: miaP(t, 980, 900, { expr: "happy", look: -0.6, aR: 2.6 }).svg,
      }) + bubble(980, 560, "HI", t - 195.3, 60),
  }),
  [[980, 660, 2.2, 0, 0, 0.1]],
);
beat(
  196.7,
  201.3,
  (t) => {
    const fl = Math.floor(t * 5) % 2;
    return {
      w: cafScene(t, {
        mia: miaP(t, 980, 900, { expr: "wow", look: -0.6 }).svg,
        zapE: "shock",
        zapRed: 1,
        sweat: 1,
        cloud: fl ? heartI(1) : carpetI(1),
        cp: 1,
      }),
      shake: 5,
    };
  },
  [
    [740, 650, 2.0, 0, 0, 0.2],
    [860, 700, 1.4, 0, 0, 0.1],
  ],
);
beat(
  201.3,
  202.9,
  (t) => ({
    w:
      cafScene(t, {
        mia: miaP(t, 980, 900, { expr: "worried", look: -0.6 }).svg,
        zapE: "shock",
        zapRed: 1,
      }) + bubble(980, 540, "ARE YOU OKAY?", t - 201.4, 40),
  }),
  [[980, 640, 2.1, 0, 0, 0.1]],
);
beat(
  202.9,
  211.5,
  (t, bt, k) => {
    let s =
      zapP(t, 560, 950, { expr: "worried", look: 0.6 }).svg +
      thought(1000, 400, carpetI(0.9), 1, 380, 260, 640, 640);
    s += cBadge(1150, 690, "YOUR HIDING THOUGHT?", t - 206);
    return { w: bp(t, s) };
  },
  [
    [900, 560, 1.3, 0, 0, 0.1],
    [1000, 600, 1.0, 0, 0, 0.1],
    [1150, 760, 1.4, 0, 0, 0.1],
  ],
);
// ---- s06 hallway ----
card(211.5, (t, lt) => ({ ov: chapterCard(3, "THE HALLWAY", lt) }));
function hallScene(t, o = {}) {
  let w = hallway(t);
  w += `<rect x="150" y="640" width="120" height="200" rx="10" fill="#c8d0dc"/><path d="M180 640 q30 -40 60 0" fill="none" stroke="#7ff6ff" stroke-width="6"/>`;
  if (o.mia !== false)
    w += miaP(
      t,
      300,
      900,
      Object.assign(
        { h: 240, expr: o.miaE || "worried", look: 0.8 },
        o.miaO || {},
      ),
    ).svg;
  if (o.ring)
    w += `<ellipse cx="300" cy="880" rx="${f(500 * o.ring)}" ry="${f(110 * o.ring)}" fill="none" stroke="#7ff6ff" stroke-width="8" stroke-dasharray="26 18" opacity=".8"/>`;
  if (o.brock !== false)
    w += brockP(
      t,
      o.bx || 1420,
      930,
      Object.assign({ look: -0.6, expr: o.brockE || "angry" }, o.brockO || {}),
    ).svg;
  w += leoP(
    t,
    1230,
    930,
    Object.assign({ look: 0.6, expr: o.leoE || "worried" }, o.leoO || {}),
  ).svg;
  w += zapP(
    t,
    o.zx || 760,
    930,
    Object.assign({ look: 0.6, expr: o.zapE || "worried" }, o.zapO || {}),
  ).svg;
  if (o.cloud)
    w += thought(
      (o.zx || 760) - 40 + (o.shakeC ? Math.sin(t * 40) * 8 : 0),
      380,
      o.cloud,
      o.cp ?? 1,
      360,
      230,
      (o.zx || 760) - 20,
      600,
    );
  return w;
}
beat(213, 214.7, (t) => ({ w: hallScene(t, {}) }), [
  [960, 560, 1.0, 0, 0, 0.1],
]);
beat(
  214.7,
  219.2,
  (t, bt, k) => ({ w: hallScene(t, { leoE: "shock", brockO: { aL: -1.6 } }) }),
  [
    [1320, 600, 1.8, 0, 0, 0.2],
    [1300, 520, 1.3, 0, 0, 0.1],
  ],
);
beat(
  219.2,
  224.3,
  (t, bt, k) => ({
    w:
      hallScene(t, { leoE: "shock" }) +
      (k ? pill(1230, 360, "LUNCH MONEY", t - 220.5, "#e8344e") : ""),
  }),
  [
    [1420, 560, 2.2, 0, 0, 0.2],
    [1230, 640, 2.4, 0, 0, 0.1],
  ],
);
beat(
  224.3,
  226.4,
  (t) => {
    let w = hallScene(t, {
      zapO: { walk: t * 12, walkA: 0.6 * Math.abs(Math.sin(t * 3)) },
    });
    return { w, shake: 3 };
  },
  [[760, 860, 3.0, 0, 0, 0]],
);
beat(
  226.4,
  233.8,
  (t, bt, k) => {
    const brave = t > 231.6;
    return {
      w:
        hallScene(t, {
          zapE: brave ? "angry" : "worried",
          cloud: brave ? "" : txtI("SO SCARED", 50, "#e8344e"),
          shakeC: 1,
          cp: 1,
          zapO: brave ? { aR: 1.2 } : {},
        }) +
        (brave ? bubble(760, 520, "HEY. LEAVE HIM ALONE.", t - 231.9, 36) : ""),
    };
  },
  [
    [760, 520, 1.8, 0, 0, 0.2],
    [1000, 560, 1.2, 0, 0, 0.1],
    [760, 620, 2.4, 0, 0, 0.1],
  ],
);
beat(
  233.8,
  242,
  (t, bt, k) => {
    if (k === 0)
      return {
        w:
          hallScene(t, { zapE: "worried", brockE: "smug" }) +
          popText(760, 500, "CRACK", t - 234.4, 60, "#fff", -6) +
          popText(1420, 400, "HA!", t - 235.4, 90, "#ffd21f", 6),
      };
    const W = walkP(t, 239.2, 2.6, 1420, 2200);
    return {
      w:
        hallScene(t, {
          zapE: "wow",
          leoE: "happy",
          bx: W.x,
          brockO: Object.assign({ expr: "worried" }, W.p),
        }) +
        (k === 1
          ? pill(1600, 300, "TEACHER!", t - 237, "#ffd21f", "#140c24")
          : ""),
    };
  },
  [
    [1000, 560, 1.3, 0, 0, 0.1],
    [1300, 560, 1.2, 0, 0, 0.1],
    [960, 560, 1.0, 0, 0, 0.1],
  ],
);
beat(
  242,
  252.6,
  (t, bt, k) => ({
    w:
      hallScene(t, {
        brock: false,
        zapE: "happy",
        leoE: "happy",
        miaE: k >= 2 ? "happy" : "wow",
        ring: k >= 1 ? eo(prog(t, 245.2, 246.4)) : 0,
        cloud: k === 2 ? heartI(0.5) : "",
        cp: 1,
      }) +
      (k >= 1
        ? pill(560, 560, "10 STEPS", t - 246.2, "#ffd21f", "#140c24", 44)
        : ""),
  }),
  [
    [600, 620, 1.1, -200, 0, 0.6],
    [500, 640, 1.4, 0, 0, 0.2],
    [300, 700, 2.4, 0, 0, 0.3],
  ],
);
// ---- s07 dragon ----
beat(
  252.6,
  262.6,
  (t, bt, k) => {
    let s = `<rect x="-600" y="-300" width="3120" height="1700" fill="#d89a62"/>${[...Array(9)].map((_, i) => `<path d="M-600 ${i * 130} H2520" stroke="#b87a48" stroke-width="5" opacity=".6"/>`).join("")}`;
    s += dragon(860, 600, 1.6, "#7dd87d", true);
    if (t > 256)
      s += `<g transform="translate(1300 360) scale(${F2(back(clamp((t - 256.2) * 2)))})"><rect x="-260" y="-80" width="520" height="160" rx="70" fill="#fff" stroke="#3a3aa0" stroke-width="6"/><path d="M-120 70 L-200 150 L-60 75" fill="#fff" stroke="#3a3aa0" stroke-width="6"/><text y="20" text-anchor="middle" font-family="Comic Sans MS, cursive" font-weight="700" font-size="56" fill="#3a3aa0">that was brave</text></g>`;
    if (k === 0) s += zapP(t, 1500, 1350, { expr: "wow", look: -0.6 }).svg;
    return { w: s };
  },
  [
    [960, 540, 1.0, 0, 0, 0.15],
    [900, 560, 1.6, 0, 0, 0.1],
    [1200, 420, 1.5, 0, 0, 0.1],
  ],
);
beat(
  262.6,
  266.8,
  (t) => ({
    w:
      classScene(t, {
        zapE: "happy",
        zapRed: 0.8,
        zap: {
          sit: false,
          jump: Math.abs(Math.sin((t - 262.6) * 5)) * 0.6,
          aR: 2.8,
          aL: -2.8,
        },
        stare: 1,
      }) +
      sparkle(1180, 600, t, 263) +
      popText(1180, 500, "SHE DREW ME A DRAGON!", t - 263.3, 54, "#ffd21f", -4),
  }),
  [[1180, 700, 1.6, 0, 0, 0.2]],
);
beat(
  266.8,
  278.3,
  (t, bt, k) => {
    const hearts = (cx, cy) =>
      [0, 1, 2]
        .map(
          (i) =>
            `<g transform="translate(${f(cx + (i - 1) * 120)} ${f(cy - ((t * 60 + i * 40) % 200))})" opacity=".85">${heartI(0.35)}</g>`,
        )
        .join("");
    if (k === 0)
      return {
        w:
          cafScene(t, {
            zapE: "happy",
            leoE: "smug",
            mia: miaP(t, 980, 900, { expr: "happy", look: -0.6, aR: 0.8 }).svg,
          }) + hearts(880, 560),
      };
    if (k === 1)
      return {
        w:
          classScene(t, {
            turn: true,
            miaE: "happy",
            zapE: "happy",
            zapRed: 0.5,
            cloud: dragon(0, 30, 0.6),
            cp: 1,
            mia: { aR: 2.2 },
          }) + pill(820, 520, "BEST IN SCHOOL", t - 270.4, "#a070ff"),
      };
    return {
      w:
        hallScene(t, {
          brock: false,
          miaE: "happy",
          zapE: "happy",
          miaO: { h: 315 },
          cloud: heartI(0.5),
          cp: 1,
        }) + hearts(600, 440),
    };
  },
  [
    [960, 640, 1.2, 0, 0, 0.1],
    [1000, 720, 1.5, 0, 0, 0.1],
    [600, 640, 1.3, 0, 0, 0.1],
    [960, 600, 1.0, 0, 0, 0.1],
  ],
);
beat(278.3, 285.4, (t, bt, k) => {
  let w = street(t, "set");
  const W = walkP(t, 278.3, 7.1, 300, 1500, 6.5);
  w +=
    miaP(
      t,
      W.x,
      930,
      Object.assign(
        { expr: "happy", talk: Math.abs(Math.sin(t * 9)) * 0.7 },
        W.p,
      ),
    ).svg +
    zapP(t, W.x - 220, 930, Object.assign({ expr: "happy", talk: 0 }, W.p)).svg;
  w += thought(W.x - 300, 420, txtI("HA", 70), 1, 220, 150, W.x - 240, 580);
  return { w, cam: k ? [W.x - 100, 640, 1.9] : [W.x - 50, 560, 1.15] };
});
card(285.4, (t, lt) => ({
  ov: slam("DAY 12", lt, "#ff5a5a"),
  shake: lt < 0.3 ? 10 : 0,
}));
// ---- s08 wrong thought ----
card(288.7, (t, lt) => ({ ov: chapterCard(4, "THE WRONG THOUGHT", lt) }));
function artScene(t, o = {}) {
  let w = artRoom(t);
  if (o.poster !== false) w += poster(o.px || 900, 900, 1, o.unroll ?? 1);
  w += miaP(
    t,
    o.mx || 560,
    930,
    Object.assign({ look: 0.8, expr: o.miaE || "happy" }, o.miaO || {}),
  ).svg;
  if (o.miaRed) w += blush(o.mx || 560, 930, 315, o.miaRed);
  w += zapP(
    t,
    o.zx || 1340,
    930,
    Object.assign({ look: -0.6, expr: o.zapE || "wow" }, o.zapO || {}),
  ).svg;
  if (o.cloud)
    w += thought(
      (o.zx || 1340) + 60,
      400,
      o.cloud,
      o.cp ?? 1,
      o.cw || 380,
      o.ch || 240,
      (o.zx || 1340) + 20,
      620,
    );
  return w;
}
beat(
  290.2,
  298.3,
  (t, bt, k) => ({
    w:
      artScene(t, {}) +
      (k === 2
        ? pill(900, 300, "3 WEEKS", t - 296.2, "#ffd21f", "#140c24", 60)
        : ""),
  }),
  [
    [960, 560, 1.0, 0, 0, 0.1],
    [900, 560, 1.5, 0, -40, 0.1],
    [960, 520, 1.1, 0, 0, 0.1],
  ],
);
beat(
  298.3,
  302.6,
  (t) => ({
    w:
      artScene(t, { miaE: "happy", miaO: { aR: 1.4 } }) +
      bubble(560, 520, "BE HONEST", t - 300.5, 40),
  }),
  [[560, 660, 2.3, 0, 0, 0.2]],
);
beat(
  302.6,
  307.1,
  (t) => ({
    w: artScene(t, {
      zapE: "worried",
      cloud: `<circle r="40" fill="#ddd"/>`,
      cp: prog(t, 303, 303.5),
    }),
  }),
  [[1340, 560, 1.8, 0, 0, 0.3]],
);
beat(
  307.1,
  310.9,
  (t) => ({
    w:
      artScene(t, {
        zapE: "worried",
        cloud: `<g transform="scale(.35)">${dragon(0, 40, 1)}</g><text y="95" text-anchor="middle" ${FONT} font-size="30" fill="#e8344e">WINGS KINDA WEIRD</text>`,
        cw: 420,
        ch: 270,
        cp: 1,
      }) +
      `<path d="M${f(790)} ${f(560)} l40 -40" stroke="#e8344e" stroke-width="8"/>`,
  }),
  [
    [1360, 480, 2.0, 0, 0, 0.2],
    [1100, 560, 1.3, 0, 0, 0.1],
  ],
);
beat(
  310.9,
  319.1,
  (t, bt, k) => {
    const sad = t > 313.5;
    return {
      w: artScene(t, {
        miaE: sad ? "sad" : "happy",
        zapE: "shock",
        cloud: k === 0 ? txtI("0.5 SEC", 60, "#e8344e") : "",
        cp: 1,
      }),
      grade: sad ? "#3a6aff" : null,
    };
  },
  [
    [1340, 520, 1.7, 0, 0, 0.1],
    [560, 650, 2.5, 0, 0, 0.2],
    [560, 640, 1.8, 0, 0, 0.3],
  ],
);
beat(
  319.1,
  322,
  (t) => ({
    w: artScene(t, { miaE: "sad", miaO: { tear: 0.6 } }),
    grade: "#3a6aff",
  }),
  [[560, 660, 2.6, 0, 0, 0.2]],
);
beat(
  322,
  325.9,
  (t) => ({
    w:
      artScene(t, { miaE: "sad", zapE: "shock", zapO: { aR: 2.4, aL: -2.4 } }) +
      sweat(1390, 620, t),
    grade: "#3a6aff",
    shake: 3,
  }),
  [
    [1340, 620, 2.2, 0, 0, 0.1],
    [950, 580, 1.2, 0, 0, 0.1],
  ],
);
beat(
  325.9,
  330.2,
  (t) => ({
    w:
      artScene(t, { miaE: "sad", zapE: "sad" }) +
      bubble(560, 520, "I HEARD IT", t - 327.5, 44),
    grade: "#3a6aff",
  }),
  [
    [560, 650, 2.3, 0, 0, 0.2],
    [800, 600, 1.5, 0, 0, 0.1],
  ],
);
beat(
  330.2,
  340.4,
  (t, bt, k) => {
    const W = walkP(t, 332, 6, 560, -200, 6.5);
    const r = 1 - clamp((t - 336) * 1.2);
    let w = artScene(t, {
      poster: false,
      mx: W.x,
      miaO: Object.assign({ expr: "sad" }, W.p),
      zapE: "sad",
    });
    w += `<circle cx="${f(W.x)}" cy="880" r="${f(520)}" fill="none" stroke="#7ff6ff" stroke-width="8" stroke-dasharray="26 18" opacity="${F2(r * 0.8)}"/>`;
    if (t > 336)
      w += popText(700, 600, "TOO FAR", t - 336.2, 60, "#7ff6ff", -4);
    return { w, grade: "#3a6aff" };
  },
  [
    [700, 600, 1.3, -150, 0, 0],
    [500, 600, 1.1, 0, 0, 0.1],
    [1340, 640, 2.0, 0, 0, 0.1],
  ],
);
beat(
  340.4,
  348.1,
  (t) => {
    let s =
      zapP(t, 600, 950, { expr: "sad", look: 0.6 }).svg +
      thought(1050, 420, txtI("OOPS", 80, "#e8344e"), 1, 380, 250, 680, 640);
    s += cBadge(1150, 690, "NOT THE ONLY ONE?", t - 343.6);
    return { w: bp(t, s), grade: "#3a6aff" };
  },
  [
    [900, 560, 1.3, 0, 0, 0.1],
    [1100, 700, 1.4, 0, 0, 0.1],
  ],
);
// ---- s09 night kitchen ----
beat(348.1, 352.7, (t) => ({ w: kitScene(t, { pea: t }) }), [
  [980, 600, 1.0, 0, 0, 0.12],
  [760, 680, 2.0, 0, 0, 0.2],
]);
beat(352.7, 357.9, (t, bt, k) => ({
  w: kitScene(t, { pea: t, momE: "smug" }),
  cam: k
    ? [980, 780, lerp(3, 3.3, prog(t, 355.3, 357.9))]
    : [1200, 670, lerp(2.1, 2.4, prog(t, 352.7, 355.3))],
}));
beat(
  357.9,
  366.2,
  (t, bt, k) => ({
    w: kitScene(t, { zapE: "worried", momE: k === 2 ? "wow" : "happy" }),
  }),
  [KZ.concat([0, 0, 0.2]), K2.concat([0, 0, 0.1]), KM.concat([0, 0, 0.1])],
);
beat(
  366.2,
  377.1,
  (t, bt, k) => {
    let w = kitScene(t, {
      zapE: "wow",
      momE: "happy",
      mom: { aR: 1.2 + 0.3 * Math.sin(t * 2) },
    });
    const p = prog(t, 366.5, 367.2);
    const icons = [
      `<circle r="40" fill="#ffd21f"/>`,
      `<ellipse rx="60" ry="34" fill="#c8d4e8"/><path d="M-30 30 l-8 30 M0 30 l-8 30 M30 30 l-8 30" stroke="#3a8cff" stroke-width="6"/>`,
      `<ellipse rx="50" ry="30" fill="#e0e0e0"/><circle cx="-10" r="6" fill="#222"/><circle cx="14" r="6" fill="#222"/>`,
    ];
    const ic = icons[Math.floor((t - 366.2) / 1.6) % 3];
    const ov =
      p > 0
        ? `<g transform="translate(1560 300) scale(${F2(back(p))})"><rect x="-220" y="-170" width="440" height="340" rx="30" fill="#1a2a5a" stroke="#fff" stroke-width="8"/><circle cy="90" r="70" fill="#140c24"/><g transform="translate(0 -60)">${ic}</g></g>`
        : "";
    return { w, ov };
  },
  [KM.concat([0, 0, 0.2]), K2.concat([0, 0, 0.1]), KZ.concat([0, 0, 0.1])],
);
beat(
  377.1,
  383.6,
  (t, bt, k) => ({
    w:
      kitScene(t, { zapE: "happy", momE: "happy", mom: { aR: 0.6 } }) +
      (k ? sparkle(760, 600, t, 380.5) : ""),
  }),
  [KM.concat([0, 0, 0.2]), [980, 640, 1.6, 0, 0, 0.1]],
);
// ---- s10 the fix ----
card(383.6, (t, lt) => ({ ov: chapterCard(5, "THE FIX", lt) }));
beat(
  385.1,
  390.4,
  (t) => {
    let s = zapP(t, 560, 950, { expr: "happy", look: 0.6 }).svg;
    s += `<g opacity="${F2(1 - prog(t, 386.5, 387.5))}">${thought(950, 400, txtI("WEIRD", 60, "#888"), 1, 300, 200, 620, 640)}</g>`;
    s += thought(
      1350,
      420,
      dragon(0, 30, 0.5),
      prog(t, 388, 388.6),
      360,
      240,
      1050,
      600,
    );
    s += `<path d="M1080 420 H1180" stroke="#ffd21f" stroke-width="12" marker-end=""/><path d="M1160 395 L1200 420 L1160 445" fill="#ffd21f"/>`;
    return { w: bp(t, s) };
  },
  [
    [960, 560, 1.1, 0, 0, 0.12],
    [1150, 500, 1.4, 0, 0, 0.1],
  ],
);
beat(
  390.4,
  394.2,
  (t) => {
    const s = `<g transform="translate(700 560)"><rect x="-220" y="-140" width="440" height="280" rx="30" fill="#ff8a3c" stroke="#fff" stroke-width="8"/><circle cx="-100" r="80" fill="#140c24"/><circle cx="-100" r="56" fill="#ffd21f"/><circle cx="110" cy="-40" r="34" fill="#fff"/><path d="M110 -40 L${f(110 + Math.cos(t * 3) * 30)} ${f(-40 + Math.sin(t * 3) * 30)}" stroke="#e8344e" stroke-width="8"/></g>${[0, 1, 2].map((i) => `<text x="${f(950 + i * 80)}" y="${f(420 - ((t * 80 + i * 50) % 150))}" ${FONT} font-size="70" fill="#7ff6ff">♪</text>`).join("")}<g transform="translate(1400 560)"><path d="M-60 -100 L60 100" stroke="#8a5838" stroke-width="20"/><rect x="-110" y="-150" width="120" height="70" rx="10" fill="#888" transform="rotate(30)"/><circle r="170" fill="none" stroke="#ff3b5c" stroke-width="16"/><path d="M-120 -120 L120 120" stroke="#ff3b5c" stroke-width="16"/></g>`;
    return { w: bp(t, s) };
  },
  [[1000, 540, 1.05, 0, 0, 0.12]],
);
beat(
  394.2,
  401.8,
  (t, bt, k) => {
    const W = walkP(t, 394.4, 4.2, 1750, 980, 7);
    return {
      w:
        artScene(t, {
          poster: false,
          miaE: "sad",
          miaO: { sit: true, look: -0.8 },
          mx: 560,
          zx: W.x,
          zapE: "angry",
          zapO: W.p,
        }) +
        `<ellipse cx="560" cy="880" rx="520" ry="110" fill="none" stroke="#7ff6ff" stroke-width="8" stroke-dasharray="26 18" opacity=".7"/>` +
        (k
          ? pill(
              760,
              520,
              "INSIDE 10 STEPS",
              t - 398.6,
              "#ffd21f",
              "#140c24",
              44,
            )
          : ""),
    };
  },
  [
    [1200, 600, 1.2, -200, 0, 0.1],
    [800, 620, 1.4, 0, 0, 0.1],
    [980, 640, 1.9, 0, 0, 0.1],
  ],
);
beat(
  401.8,
  408.6,
  (t, bt, k) => ({
    w: artScene(t, {
      poster: false,
      mx: 560,
      zx: 980,
      miaE: "sad",
      miaO: { sit: true, look: -0.8 },
      zapE: "worried",
      cloud: k
        ? `<g transform="scale(.35)">${dragon(0, 40, 1)}</g>`
        : txtI("0.5 SEC", 50, "#888"),
      cp: 1,
    }),
  }),
  [
    [980, 620, 2.0, 0, 0, 0.1],
    [800, 600, 1.3, 0, 0, 0.1],
  ],
);
beat(
  408.6,
  420.3,
  (t, bt, k) => {
    let w = artScene(t, {
      poster: false,
      mx: 560,
      zx: 980,
      miaE: "wow",
      miaO: { sit: true, look: -0.8 },
      zapE: "happy",
    });
    const items = [
      dragon(0, 20, 0.4),
      txtI("SCALES!", 40),
      bigEye(0, 0, 40, 0, 0),
      txtI("3 WEEKS", 40),
      heartI(0.5),
      txtI("WOW", 50),
    ];
    items.forEach((c, i) => {
      const ts = 409 + i * 1.6;
      const q = t - ts;
      if (q > 0)
        w += thought(
          1000 + (i % 2 ? 160 : -160),
          380 + Math.min(q, 6) * 60 - 0,
          c,
          q,
          280,
          180,
          1000,
          620,
        );
    });
    return { w };
  },
  [
    [980, 520, 1.3, 0, 0, 0.1],
    [1000, 600, 1.0, 0, 0, 0.1],
    [780, 560, 1.5, 0, 0, 0.1],
    [980, 500, 1.2, 0, 0, 0.1],
  ],
);
beat(
  420.3,
  425.4,
  (t, bt, k) => ({
    w:
      artScene(t, {
        poster: false,
        mx: 560,
        zx: 980,
        miaE: "happy",
        miaRed: prog(t, 421.5, 422.5),
        miaO: { sit: true, look: -0.8 },
        zapE: "happy",
      }) + (k ? sparkle(560, 640, t, 423.5) : ""),
  }),
  [
    [560, 680, 2.6, 0, 0, 0.2],
    [700, 640, 1.6, 0, 0, 0.1],
  ],
);
beat(
  425.4,
  427.9,
  (t) => ({
    w: artScene(t, {
      px: 760,
      unroll: eo(prog(t, 425.5, 426.8)),
      mx: 560,
      zx: 1100,
      miaE: "happy",
      miaRed: 0.7,
      miaO: { sit: true, look: 0.8 },
      zapE: "happy",
    }),
  }),
  [[800, 560, 1.3, 0, 0, 0.1]],
);
beat(
  427.9,
  431.4,
  (t) => ({
    w:
      artScene(t, {
        px: 760,
        mx: 560,
        zx: 1100,
        miaE: "happy",
        miaRed: 0.6,
        miaO: { sit: true, look: 0.8 },
        zapE: "smug",
        zapO: { aR: 2.6 },
      }) + bubble(1100, 520, "CAN'T LIE IN HERE", t - 428, 36),
  }),
  [[1050, 640, 2.0, 0, 0, 0.1]],
);
// ---- s11 day thirty ----
card(431.4, (t, lt) => ({ ov: chapterCard(6, "DAY 30", lt) }));
beat(
  432.9,
  437.1,
  (t) => {
    let w = fair(t);
    for (let i = 0; i < 5; i++)
      w += generic(t, 150 + i * 170, 900, 20 + i, { h: 240, look: 0.4 });
    w +=
      zapP(t, 1150, 930, { look: 0.6, expr: "happy" }).svg +
      miaP(t, 1350, 930, { look: -0.6, expr: "happy" }).svg;
    return { w };
  },
  [[960, 480, 0.95, 0, 40, 0.15]],
);
beat(
  437.1,
  443.3,
  (t, bt, k) => ({
    w: swingScene(t, {
      zapE: "worried",
      cloud: k ? lockI(1) : "",
      cp: prog(t, 440.4, 441),
    }),
  }),
  [F2S.concat([0, 0, 0.1]), [1100, 480, 1.6, 0, 0, 0.2]],
);
beat(
  443.3,
  453.1,
  (t, bt, k) => {
    const hid = [carpetI(0.8), bearI(0.8), txtI("3/4", 90)][k % 3];
    return {
      w:
        swingScene(t, {
          zapE: "strain",
          cloud: `<g opacity=".9">${heartI(0.9)}</g><g transform="translate(${f(Math.sin(t * 3) * 20)} 0)">${hid}</g>`,
          cw: 420,
          ch: 280,
          cp: 1,
        }) +
        (k === 2
          ? pill(1000, 650, "LIKE, LIKE HER", t - 450.5, "#ff5fa2")
          : ""),
    };
  },
  [
    [1000, 400, 1.6, 0, 0, 0.1],
    [1100, 480, 1.3, 0, 0, 0.1],
    [1000, 420, 1.8, 0, 0, 0.1],
  ],
);
beat(
  453.1,
  460.2,
  (t, bt, k) => {
    let s = pill(
      960,
      300,
      "WHERE WOULD YOU SAY IT?",
      t - 453.3,
      "#1a2a5a",
      "#fff",
      56,
      0,
    );
    s +=
      pill(480, 600, "1  FAIR", t - 455.3, "#ff5fa2", "#fff", 60, -4) +
      pill(960, 760, "2  ROLLER COASTER", t - 456.5, "#3a8cff", "#fff", 60, 3) +
      pill(1440, 600, "3  TEXT", t - 457.6, "#7dd87d", "#140c24", 60, -3);
    return {
      w:
        fair(t) +
        `<rect x="-600" y="-300" width="3120" height="1700" fill="#140c24" opacity=".55"/>` +
        s,
    };
  },
  [
    [960, 540, 1.0, 0, 0, 0.1],
    [960, 600, 1.15, 0, 0, 0.05],
  ],
);
beat(
  460.2,
  463.1,
  (t) => ({
    w: swingScene(t, {
      zapE: "strain",
      zapRed: 1,
      sweat: 1,
      cloud: txtI("DON'T!", 70, "#e8344e"),
      cp: 1,
    }),
    shake: 2,
  }),
  [[1150, 560, 2.2, 0, 0, 0.2]],
);
beat(
  463.1,
  469.1,
  (t, bt, k) => ({
    w:
      swingScene(t, { miaE: "smug", zapE: "shock", zapRed: 1 }) +
      (k ? pill(1350, 420, "x400", t - 466.3, "#e8344e", "#fff", 90) : ""),
  }),
  [FM.concat([0, 0, 0.1]), [1250, 560, 1.7, 0, 0, 0.1]],
);
beat(
  469.1,
  471.3,
  (t) => ({
    w:
      swingScene(t, { zapE: "shock", zapRed: 1, miaE: "happy" }) +
      popText(1150, 420, "YOU KNEW?!", t - 469.2, 70, "#ffd21f", -4),
  }),
  [[1150, 600, 2.8, 0, 0, -0.2]],
);
beat(
  471.3,
  476.6,
  (t, bt, k) => ({
    w: swingScene(t, { miaE: "happy", miaRed: 0.5, zapE: "wow", zapRed: 0.8 }),
  }),
  [FM.concat([0, 0, 0.15]), F2S.concat([0, 0, 0.1])],
);
beat(
  476.6,
  482.6,
  (t, bt, k) => {
    const p = prog(t, 477.6, 478.3);
    let w = swingScene(t, {
      miaE: "happy",
      miaRed: 0.7,
      zapE: "happy",
      zapRed: 0.9,
    });
    if (p > 0)
      w +=
        `<g transform="translate(1250 380) scale(${F2(back(p) * (1 + 0.05 * Math.sin(t * 6)))})">${heartI(1.6)}</g>` +
        sparkle(1250, 380, t, 477.8, "#ff9ac8", 14, 160);
    return { w };
  },
  [
    [1350, 600, 2.6, 0, 0, 0.1],
    [1250, 520, 1.5, 0, 0, 0.15],
  ],
);
// ---- s12 the wish ----
beat(
  482.6,
  488.7,
  (t, bt, k) => ({
    w: bp(
      t,
      pill(960, 380, "WHY HER?", t - 485.5, "#ff5fa2", "#fff", 100) +
        pill(960, 640, "WHY YOU?", t - 487, "#3a8cff", "#fff", 100, 3) +
        zapP(t, 300, 950, { expr: "worried", look: 0.6 }).svg +
        miaP(t, 1620, 950, { expr: "worried", look: -0.6 }).svg,
    ),
  }),
  [
    [960, 540, 1.0, 0, 0, 0.1],
    [960, 520, 1.2, 0, 0, 0.1],
  ],
);
function cakeScene(t, eyes = 0) {
  let w = bedroom(t, "dawn");
  w += miaP(t, 760, 940, {
    expr: "happy",
    look: 0.6,
    blink: eyes,
    talk: talkAmt(t, "G"),
  }).svg;
  w += `<rect x="900" y="760" width="420" height="30" rx="8" fill="#e8a060"/><rect x="920" y="788" width="380" height="200" fill="#c07a52"/><rect x="990" y="660" width="260" height="100" rx="14" fill="#ffb0c8"/><rect x="990" y="660" width="260" height="30" rx="14" fill="#fff"/>`;
  for (let i = 0; i < 5; i++)
    w += `<rect x="${1010 + i * 50}" y="610" width="12" height="50" fill="#7ff6ff"/><ellipse cx="${1016 + i * 50}" cy="${f(600 + Math.sin(t * 9 + i) * 2)}" rx="8" ry="14" fill="#ffd21f"/>`;
  return w;
}
beat(
  488.7,
  497.3,
  (t, bt, k) => ({
    w:
      cakeScene(t, k >= 1 ? 1 : idleBlink(t, 7)) +
      (k === 2 ? sparkle(1120, 600, t, 495.5) : ""),
    sepia: 1,
  }),
  [
    [960, 560, 1.0, 0, 0, 0.1],
    [860, 640, 1.7, 0, 0, 0.1],
    [1100, 640, 2.0, 0, 0, 0.1],
  ],
);
beat(
  497.3,
  502.9,
  (t, bt, k) => {
    if (k === 0) {
      const q = prog(t, 497.3, 500.1);
      return {
        w:
          cakeScene(t, 1) +
          `<circle cx="${f(lerp(1120, 1800, q))}" cy="${f(lerp(600, 250, q))}" r="22" fill="#ffe680"/>` +
          sparkle(lerp(1120, 1800, q), lerp(600, 250, q), t, t - 0.3),
        sepia: 1,
      };
    }
    const q = prog(t, 500.1, 502.9);
    let w = street(t, "night");
    w +=
      `<circle cx="${f(lerp(-100, 1450, q))}" cy="${f(lerp(200, 520, q))}" r="22" fill="#ffe680"/>` +
      sparkle(lerp(-100, 1450, q), lerp(200, 520, q), t, t - 0.3);
    if (q > 0.95) w += sparkle(1450, 520, t, 502.6, "#ffe680", 16, 200);
    return { w, sepia: 1 };
  },
  [
    [960, 540, 1.05, 0, 0, 0.08],
    [900, 520, 1.0, 300, 0, 0.1],
  ],
);
beat(
  502.9,
  505.7,
  (t) => ({ w: swingScene(t, { zapE: "shock", zapRed: 0.8 }) }),
  [FZ.concat([0, 0, 0.2])],
);
beat(
  505.7,
  509.9,
  (t) => ({
    w:
      swingScene(t, { miaE: "worried", miaRed: 1, mia: { aR: 1.8 } }) +
      popText(1350, 420, "NOT YOUR NAME!", t - 505.9, 54, "#ffd21f", 4),
  }),
  [FM.concat([0, 0, 0.1]), F2S],
);
beat(
  509.9,
  515.1,
  (t) => ({
    w: bp(
      t,
      `<g transform="translate(560 520)">${sparkle(0, 0, t, 510.2, "#ffe680", 14, 160)}<circle r="50" fill="#ffe680"/></g><path d="M700 520 H1150" stroke="#ffd21f" stroke-width="14"/><path d="M1130 490 L1190 520 L1130 550" fill="#ffd21f"/>` +
        miaP(t, 1400, 900, { expr: "smug", look: -0.6 }).svg +
        pill(960, 840, "NOT RANDOM", t - 511.5, "#e8344e", "#fff", 70),
    ),
  }),
  [
    [960, 540, 1.0, 0, 0, 0.1],
    [1200, 600, 1.4, 0, 0, 0.1],
  ],
);
// ---- s13 day thirty-one ----
beat(
  515.1,
  523.9,
  (t, bt, k) => {
    if (k === 1) {
      const p = prog(t, 518.3, 518.9);
      return {
        w:
          bedroomPhone() +
          `<g transform="translate(960 560) scale(${F2(back(p))})"><rect x="-300" y="-440" width="600" height="880" rx="60" fill="#14101f"/><rect x="-270" y="-400" width="540" height="800" rx="36" fill="#f4f6ff"/><text y="-330" text-anchor="middle" ${FONT} font-size="40" fill="#a070ff">MIA 💜</text><rect x="-240" y="-260" width="470" height="200" rx="40" fill="#b48cff"/><text x="-215" y="-185" ${FONT} font-size="40" fill="#fff">I can't hear you</text><text x="-215" y="-125" ${FONT} font-size="40" fill="#fff">anymore. Weird.</text><rect x="-240" y="-30" width="400" height="100" rx="40" fill="#b48cff" opacity="${F2(prog(t, 520.5, 521))}"/><text x="-215" y="35" ${FONT} font-size="40" fill="#fff" opacity="${F2(prog(t, 520.5, 521))}">Kinda miss it.</text></g>`,
        cam: [960, 540, lerp(1, 1.08, prog(t, 518, 521))],
      };
    }
    let w =
      bedroom(t, "dawn") +
      zapP(t, 1000, 930, {
        expr: k === 2 ? "happy" : "wow",
        look: 0.3,
        aR: 2.2,
        holdR: phoneHeld(),
      }).svg;
    return { w };
  },
  [
    [1000, 620, 1.3, 0, 0, 0.2],
    [960, 540, 1],
    [1000, 680, 2.2, 0, 0, 0.1],
  ],
);
function morningKitchen(t, o = {}) {
  let w = kitchen(t);
  w += momP(
    t,
    1200,
    920,
    Object.assign({ expr: "happy", look: -0.6, talk: 0 }, o.mom || {}),
  ).svg;
  const W = walkP(t, 524, 2.2, -100, 640);
  w += zapP(
    t,
    W.x,
    930,
    Object.assign({ expr: o.zapE || "happy", look: 0.6 }, W.p),
  ).svg;
  return w;
}
beat(
  523.9,
  533,
  (t, bt, k) => ({ w: morningKitchen(t, { zapE: k === 2 ? "wow" : "happy" }) }),
  [
    [700, 560, 1.0, 200, 0, 0.1],
    [1200, 640, 2.0, 0, 0, 0.2],
    [640, 620, 2.2, 0, 0, 0.1],
  ],
);
beat(
  533,
  537.3,
  (t, bt, k) => {
    const st = t > 535.7;
    let w = morningKitchen(t, { zapE: "shock" });
    let c = `<text y="-20" text-anchor="middle" ${FONT} font-size="36" fill="#14101f">I REALLY HOPE HE NEVER</text><text y="30" text-anchor="middle" ${FONT} font-size="36" fill="#14101f">FINDS OUT ABOUT THE...</text>`;
    if (st)
      for (let i = 0; i < 14; i++)
        c += `<rect x="${f(-260 + rnd(Math.floor(t * 20) + i) * 380)}" y="${f(-110 + i * 16)}" width="${f(60 + rnd(i + Math.floor(t * 30)) * 160)}" height="10" fill="${i % 2 ? "#888" : "#222"}"/>`;
    w += thought(1250, 360, c, prog(t, 533.2, 533.8), 620, 300, 1210, 560);
    return { w, shake: st ? 4 : 0 };
  },
  [
    [1220, 480, 1.4, 0, 0, 0.1],
    [1200, 420, 1.6, 0, 0, 0.1],
  ],
);
beat(
  537.3,
  543.4,
  (t, bt, k) => {
    if (k === 0)
      return {
        ov: `<rect width="1920" height="1080" fill="#1a2a5a"/>${bigEye(640, 540, 220, 0, Math.sin(t * 2))}${bigEye(1280, 540, 220, 0, Math.sin(t * 2))}`,
        hud: hudAt(t),
      };
    return {
      w: bp(
        t,
        `<g transform="translate(560 520)">${heartI(1)}</g><path d="M700 520 H1150" stroke="#ffd21f" stroke-width="14"/><path d="M1130 490 L1190 520 L1130 550" fill="#ffd21f"/><g transform="translate(1400 520) rotate(180)">${heartI(1, "#7ff6ff")}</g>` +
          pill(960, 820, "SWITCHED", t - 540.6, "#e8344e", "#fff", 80),
      ),
    };
  },
  [
    [960, 540, 1],
    [960, 560, 1.0, 0, 0, 0.1],
  ],
);
beat(
  543.4,
  551.2,
  (t, bt, k) => {
    let s = zapP(t, 500, 950, { expr: "wow", look: 0.6 }).svg;
    s +=
      thought(900, 380, txtI("?", 120, "#e8344e"), 1, 300, 220, 560, 640) +
      thought(
        1350,
        380,
        txtI("!", 120, "#3a8cff"),
        prog(t, 546, 546.6),
        300,
        220,
        580,
        640,
      );
    s += cBadge(1300, 680, "WHOSE THOUGHTS?", t - 544.2);
    return { w: bp(t, s) };
  },
  [
    [900, 560, 1.2, 0, 0, 0.1],
    [1150, 700, 1.4, 0, 0, 0.1],
    [960, 540, 1.0, 0, 0, 0.08],
  ],
);
card(551.2, (t, lt) => ({
  ov:
    `<rect width="1920" height="1080" fill="#140c24"/>${rays(960, 540, 0, 16, 120, 1400, t, "ray", 0.2)}` +
    pill(960, 540, "TO BE CONTINUED...", lt, "#e8344e", "#fff", 100, -4),
  fade: clamp((lt - 2.6) * 2),
}));
SH.sort((a, b) => a.a - b.a);
