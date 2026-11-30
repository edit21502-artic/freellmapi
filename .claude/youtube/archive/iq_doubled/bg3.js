// ===== bg3: new sets and props for "IQ doubles every night" =====
const iqAt = (day) => 100 * Math.pow(2, day - 1);
const fmtN = (n) => Math.round(n).toLocaleString("en-US");

function brainSvg(x, y, r, glow = 0, col = "#ff8fb8") {
  let s = `<g transform="translate(${f(x)} ${f(y)})">`;
  if (glow > 0)
    s += `<circle r="${f(r * 1.9)}" fill="#ffe680" opacity="${F2(0.35 * glow)}" filter="url(#blur8)"/><circle r="${f(r * 1.35)}" fill="#fff4b0" opacity="${F2(0.4 * glow)}"/>`;
  s += `<path d="M${f(-r * 0.95)} ${f(r * 0.1)} C${f(-r * 1.1)} ${f(-r * 0.6)} ${f(-r * 0.5)} ${f(-r * 1.05)} ${f(-r * 0.05)} ${f(-r * 0.85)} C${f(r * 0.4)} ${f(-r * 1.1)} ${f(r * 1.1)} ${f(-r * 0.7)} ${f(r * 0.98)} ${f(-r * 0.05)} C${f(r * 1.15)} ${f(r * 0.55)} ${f(r * 0.6)} ${f(r * 0.85)} ${f(r * 0.1)} ${f(r * 0.72)} C${f(-r * 0.3)} ${f(r * 0.9)} ${f(-r * 1.0)} ${f(r * 0.75)} ${f(-r * 0.95)} ${f(r * 0.1)}Z" fill="${col}" stroke="#c2477a" stroke-width="${f(r * 0.07)}"/>`;
  s += `<path d="M0 ${f(-r * 0.8)} Q${f(-r * 0.18)} 0 ${f(r * 0.05)} ${f(r * 0.65)} M${f(-r * 0.6)} ${f(-r * 0.35)} q${f(r * 0.3)} ${f(r * 0.05)} ${f(r * 0.2)} ${f(r * 0.4)} M${f(r * 0.55)} ${f(-r * 0.45)} q${f(-r * 0.3)} ${f(r * 0.25)} ${f(-r * 0.05)} ${f(r * 0.5)} M${f(-r * 0.75)} ${f(r * 0.35)} q${f(r * 0.25)} ${f(-r * 0.1)} ${f(r * 0.4)} ${f(r * 0.15)}" stroke="#c2477a" stroke-width="${f(r * 0.07)}" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="${f(-r * 0.35)}" cy="${f(-r * 0.55)}" rx="${f(r * 0.22)}" ry="${f(r * 0.1)}" fill="#fff" opacity=".45" transform="rotate(-20 ${f(-r * 0.35)} ${f(-r * 0.55)})"/></g>`;
  return s;
}
// IQ HUD: label left, brain + IQ number right
function hud2(o) {
  if (!o) return "";
  const lw = o.lab.length * 22 + 60;
  let s = `<g transform="translate(40 36)"><rect width="${lw}" height="64" rx="18" fill="#140c24" opacity=".82"/><rect x="3" y="3" width="${lw - 6}" height="58" rx="15" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><text x="${lw / 2}" y="44" text-anchor="middle" ${FONT} font-size="32" fill="#fff">${o.lab}</text></g>`;
  if (o.iq == null) return s;
  const pop = o.pop || 0,
    big = o.iq >= 1e6 ? "#ff6a5a" : o.iq >= 1e4 ? "#ffd21f" : "#7dff8a";
  const col = o.col || big;
  s += `<g transform="translate(1440 36)"><rect width="440" height="80" rx="20" fill="#140c24" opacity=".85"/><rect x="3" y="3" width="434" height="74" rx="17" fill="none" stroke="${col}" stroke-opacity=".45" stroke-width="2"/>${brainSvg(52, 40, 24, pop)}<text x="96" y="52" ${FONT} font-size="30" fill="#fff" opacity=".8">IQ</text><g transform="translate(285 54) scale(${F2(1 + pop * 0.18)})"><text text-anchor="middle" ${FONT} font-size="44" fill="${col}" stroke="#0a0a14" stroke-width="6" paint-order="stroke">${fmtN(o.iq)}</text></g></g>`;
  if (pop > 0.05)
    s += `<g transform="translate(1720 150) scale(${F2(back(clamp(pop * 1.4)))}) rotate(-8)" opacity="${F2(clamp(pop * 1.5))}"><rect x="-70" y="-38" width="140" height="76" rx="18" fill="#ffd21f" stroke="#140c24" stroke-width="6"/><text y="20" text-anchor="middle" ${FONT} font-size="52" fill="#140c24">×2</text></g>`;
  return s;
}
// IQ value that rolls from a to b between t0 and t0+d
const rollIQ = (t, a, b, t0, d = 0.8) =>
  t < t0 ? a : t > t0 + d ? b : lerp(a, b, eo((t - t0) / d));

// ---------- garage ----------
function garage(t, mode = "night") {
  const night = mode === "night";
  let s = `<rect x="-600" y="-300" width="3120" height="1300" fill="${night ? "#2b2d4a" : "#d8c3a5"}"/>`;
  s += `<rect x="-600" y="-300" width="3120" height="1300" fill="url(#shadeL)" opacity=".3"/>`;
  for (let i = 0; i < 14; i++)
    s += `<rect x="${-600 + i * 240}" y="-300" width="4" height="1240" fill="#000" opacity=".08"/>`;
  // pegboard + tools
  s += `<rect x="60" y="170" width="620" height="360" rx="12" fill="${night ? "#6a5238" : "#b08a5a"}"/>`;
  for (let i = 0; i < 10; i++)
    for (let k = 0; k < 6; k++)
      s += `<circle cx="${100 + i * 60}" cy="${210 + k * 56}" r="5" fill="#000" opacity=".3"/>`;
  s += `<rect x="130" y="230" width="18" height="170" rx="6" fill="#c0c8d4"/><rect x="104" y="214" width="70" height="36" rx="8" fill="#e04a4a"/><path d="M260 230 l40 160" stroke="#c0c8d4" stroke-width="14" stroke-linecap="round"/><circle cx="440" cy="300" r="56" fill="none" stroke="#ffd21f" stroke-width="12"/><rect x="540" y="240" width="90" height="130" rx="10" fill="#3a8cff"/>`;
  // shelf with boxes
  s += `<rect x="1380" y="250" width="480" height="18" fill="#6a4a2a"/><rect x="1400" y="170" width="120" height="80" rx="6" fill="#d8a060"/><rect x="1540" y="190" width="90" height="60" rx="6" fill="#e0b070"/><rect x="1660" y="150" width="140" height="100" rx="6" fill="#c89050"/>`;
  // workbench
  s += `<rect x="40" y="640" width="760" height="40" rx="8" fill="#8a5a36"/><rect x="80" y="680" width="22" height="250" fill="#6a4228"/><rect x="740" y="680" width="22" height="250" fill="#6a4228"/>`;
  s += `<rect x="-600" y="930" width="3120" height="400" fill="${night ? "#3c3f5c" : "#b89a7a"}"/><rect x="-600" y="930" width="3120" height="10" fill="#000" opacity=".2"/>`;
  for (let i = 0; i < 10; i++)
    s += `<ellipse cx="${-300 + i * 330}" cy="${1000 + (i % 2) * 40}" rx="120" ry="14" fill="#000" opacity=".07"/>`;
  // hanging bulb
  const sw = Math.sin(t * 1.3) * 6;
  s += `<path d="M960 -300 L${960 + sw} 140" stroke="#111" stroke-width="4"/><circle cx="${960 + sw}" cy="160" r="26" fill="#fff2b0"/>`;
  if (night)
    s += `<circle cx="${960 + sw}" cy="160" r="420" fill="#ffe9a0" opacity=".12"/><circle cx="${960 + sw}" cy="160" r="160" fill="#ffe9a0" opacity=".18"/>`;
  return s;
}
function machine(x, y, t, press = 0, glow = 1, s0 = 1) {
  const g = 0.5 + 0.5 * Math.sin(t * 5);
  let s = `<g transform="translate(${f(x)} ${f(y)}) scale(${s0})">`;
  s += `<ellipse cx="0" cy="6" rx="300" ry="26" fill="#000" opacity=".25"/>`;
  // tubes
  for (const tx of [-270, 270]) {
    s += `<rect x="${tx - 30}" y="-560" width="60" height="230" rx="30" fill="#bff6ff" opacity=".35" stroke="#9fe0f0" stroke-width="6"/>`;
    s += `<rect x="${tx - 20}" y="${f(-470 - 50 * Math.abs(Math.sin(t * 2 + tx)))}" width="40" height="120" rx="20" fill="#7cf5c8" opacity="${F2(0.5 + 0.5 * g * glow)}"/>`;
  }
  s += `<rect x="-250" y="-460" width="500" height="460" rx="34" fill="#6f7ea3"/><rect x="-250" y="-460" width="500" height="80" rx="34" fill="#8696bd"/><rect x="-200" y="-410" width="400" height="160" rx="18" fill="#1b2035"/>`;
  for (let i = 0; i < 3; i++) {
    const cx = -125 + i * 125,
      a = -2.4 + ((Math.sin(t * (2 + i) + i) + 1) / 2) * 1.8;
    s += `<circle cx="${cx}" cy="-330" r="48" fill="#0e1120" stroke="#3a4466" stroke-width="5"/><path d="M${cx} -330 l${f(Math.cos(a) * 38)} ${f(Math.sin(a) * 38)}" stroke="${i === 1 ? "#ff5a5a" : "#7cf5c8"}" stroke-width="7" stroke-linecap="round"/>`;
  }
  s += `<text x="0" y="-205" text-anchor="middle" ${FONT} font-size="38" fill="#ffd21f">IQ RESET → 100</text>`;
  // toaster + TV + dryer parts
  s += `<rect x="-235" y="-170" width="90" height="60" rx="14" fill="#c8ccd6"/><rect x="-220" y="-180" width="20" height="14" fill="#333"/><rect x="-190" y="-180" width="20" height="14" fill="#333"/>`;
  s += `<rect x="150" y="-185" width="85" height="70" rx="8" fill="#2a2f45" stroke="#999" stroke-width="5"/><rect x="160" y="-176" width="65" height="48" fill="#5ad0ff" opacity="${F2(0.5 + 0.4 * g)}"/>`;
  // big button
  const py = press * 14;
  s += `<rect x="-120" y="-120" width="240" height="80" rx="20" fill="#252a40"/>`;
  if (press < 0.5)
    s += `<circle cx="0" cy="-110" r="${f(120 + 10 * g)}" fill="#ff3b3b" opacity="${F2(0.15 + 0.15 * g)}"/>`;
  s += `<ellipse cx="0" cy="${f(-86 + py * 0.3)}" rx="100" ry="34" fill="#a01818"/><ellipse cx="0" cy="${f(-104 + py)}" rx="100" ry="38" fill="${press > 0.5 ? "#c62828" : "#ff4040"}"/><ellipse cx="-34" cy="${f(-116 + py)}" rx="34" ry="11" fill="#fff" opacity=".4"/>`;
  s += `</g>`;
  return s;
}
// ---------- TV studio ----------
function studio(t, mode = "news") {
  let s = `<rect x="-600" y="-300" width="3120" height="1400" fill="${mode === "news" ? "#1d2f66" : "#5a2a7a"}"/>`;
  s += `<circle cx="960" cy="380" r="900" fill="url(#sunG)" opacity=".18"/>`;
  for (let i = 0; i < 9; i++)
    s += `<rect x="${-200 + i * 280}" y="-300" width="140" height="1300" fill="#fff" opacity=".035"/>`;
  if (mode === "news") {
    s += cityLayer(-300, 2220, 760, 120, 380, "#2a4a8a", "#ffe08a", 13, 0.5);
    s += `<rect x="-600" y="760" width="3120" height="600" fill="#142050"/><rect x="200" y="700" width="760" height="260" rx="20" fill="#e8ecf6"/><rect x="200" y="700" width="760" height="40" rx="14" fill="#e04a6a"/><text x="580" y="730" text-anchor="middle" ${FONT} font-size="28" fill="#fff">NEWS 7</text>`;
  } else {
    // talk show: curtains, stage, lights
    for (let i = 0; i < 12; i++)
      s += `<path d="M${-200 + i * 200} -300 q50 600 0 1100" stroke="#7a3a9a" stroke-width="80" fill="none" opacity=".55"/>`;
    s += `<rect x="-600" y="820" width="3120" height="600" fill="#3a1a4a"/><ellipse cx="960" cy="830" rx="900" ry="60" fill="#ffd36a" opacity=".2"/>`;
    for (let i = 0; i < 7; i++)
      s += `<circle cx="${160 + i * 270}" cy="60" r="34" fill="#fff6c0" opacity="${F2(0.6 + 0.4 * Math.sin(t * 4 + i))}"/>`;
    s += `<text x="960" y="200" text-anchor="middle" ${FONT} font-size="90" fill="#ffd21f" opacity=".85">THE LATE SHOW</text>`;
  }
  return s;
}
function newsBanner(t, t0, title, ticker) {
  const k = eo((t - t0) / 0.5);
  let s = `<g transform="translate(${f(lerp(-1920, 0, k))} 0)"><rect x="0" y="640" width="1920" height="120" fill="#d8203a"/><rect x="0" y="640" width="420" height="120" fill="#fff"/><text x="210" y="718" text-anchor="middle" ${FONT} font-size="44" fill="#d8203a">BREAKING</text><text x="460" y="720" ${FONT} font-size="54" fill="#fff">${title}</text></g>`;
  s += `<rect x="0" y="760" width="1920" height="64" fill="#101528"/><text x="${f(1920 - (((t - t0) * 260) % 3200))}" y="805" ${FONT7} font-size="36" fill="#fff">${ticker}  •  ${ticker}</text>`;
  s += `<g transform="translate(70 70)"><rect width="150" height="56" rx="12" fill="#d8203a"/><circle cx="34" cy="28" r="11" fill="#fff" opacity="${F2(0.5 + 0.5 * Math.sin(t * 6))}"/><text x="96" y="40" text-anchor="middle" ${FONT} font-size="32" fill="#fff">LIVE</text></g>`;
  return s;
}
// ---------- props ----------
function napkin(x, y, t, p) {
  let s = `<g transform="translate(${x} ${y}) rotate(-6)"><rect x="-330" y="-230" width="660" height="460" rx="12" fill="#fff" stroke="#e0e4ec" stroke-width="6"/>`;
  for (let i = 0; i < 9; i++)
    s += `<path d="M-330 ${-230 + i * 52} h660" stroke="#e8ecf4" stroke-width="3"/>`;
  const eqs = [
    "∫ e^(−x²) dx = √π",
    "ζ(s) = Σ 1/nˢ",
    "aⁿ + bⁿ ≠ cⁿ",
    "∴ x = 42.0071",
    "Q.E.D. ✓",
  ];
  eqs.forEach((e, i) => {
    const a = clamp(p * 5 - i);
    if (a > 0)
      s += `<text x="-280" y="${-150 + i * 80}" ${FONT7} font-size="48" fill="${i === 4 ? "#18a050" : "#2a3a8a"}" opacity="${F2(a)}">${e}</text>`;
  });
  return s + `</g>`;
}
function phoneBig(x, y, msgs, t, foot = "") {
  let s = `<g transform="translate(${x} ${y}) rotate(-3)"><rect x="-270" y="-470" width="540" height="940" rx="64" fill="#141420"/><rect x="-246" y="-446" width="492" height="892" rx="46" fill="#f2f4f8"/><rect x="-246" y="-446" width="492" height="130" rx="46" fill="#fff"/><circle cx="-170" cy="-382" r="38" fill="#ff8a3c"/><path d="M-196 -386 a26 14 0 0 1 52 0z" fill="#2f6fe0"/><text x="-110" y="-370" ${FONT} font-size="46" fill="#14101f">Leo</text>`;
  msgs.forEach((m, i) => {
    const a = clamp((t - m.t) * 4);
    if (a <= 0) return;
    const me = m.me;
    s += `<g opacity="${F2(a)}"><rect x="${me ? -40 : -220}" y="${-280 + i * 130}" width="260" height="84" rx="34" fill="${me ? "#2fbfb0" : "#e2e6ee"}"/><text x="${me ? 90 : -90}" y="${-226 + i * 130}" text-anchor="middle" ${FONT7} font-size="34" fill="${me ? "#fff" : "#14101f"}">${m.txt}</text>${m.note ? `<text x="${me ? 210 : -210}" y="${-180 + i * 130}" text-anchor="${me ? "end" : "start"}" ${FONT7} font-size="22" fill="#8a90a0">${m.note}</text>` : ""}</g>`;
  });
  return s + foot + `</g>`;
}
function iconCard(x, y, p, label, icon, col = "#ffd21f") {
  if (p <= 0) return "";
  return `<g transform="translate(${x} ${y}) scale(${F2(back(clamp(p * 2.4)))}) rotate(${f(Math.sin(x) * 3)})"><rect x="-200" y="-150" width="400" height="300" rx="34" fill="#fff" stroke="#140c24" stroke-width="8"/><g transform="translate(0 -30)">${icon}</g><text y="110" text-anchor="middle" ${FONT} font-size="40" fill="#140c24">${label}</text><rect x="-200" y="-150" width="400" height="22" rx="11" fill="${col}"/></g>`;
}
const ICON = {
  cap: `<path d="M-90 -10 L0 -55 L90 -10 L0 35Z" fill="#14101f"/><rect x="-50" y="0" width="100" height="45" rx="10" fill="#14101f"/><path d="M75 -5 v50" stroke="#ffd21f" stroke-width="8"/><circle cx="75" cy="50" r="10" fill="#ffd21f"/>`,
  rocket: `<g transform="rotate(35)"><rect x="-28" y="-90" width="56" height="130" rx="28" fill="#e9eef5" stroke="#14101f" stroke-width="6"/><circle cy="-40" r="14" fill="#7cc8f5" stroke="#14101f" stroke-width="5"/><path d="M-28 20 l-26 34 l26 -12Z M28 20 l26 34 l-26 -12Z" fill="#e04a4a"/><path d="M-14 40 l14 40 l14 -40Z" fill="#ff8a3c"/></g>`,
  flags: [
    ["#e04a4a", "#fff", "#3a8cff"],
    ["#18a050", "#fff", "#ffb02e"],
    ["#14101f", "#e04a4a", "#ffd21f"],
  ]
    .map(
      (c, i) =>
        `<g transform="translate(${-90 + i * 80} 0)"><path d="M0 -60 v120" stroke="#666" stroke-width="6"/>${c.map((cc, k) => `<rect x="3" y="${-60 + k * 18}" width="62" height="18" fill="${cc}"/>`).join("")}</g>`,
    )
    .join(""),
  pencil: `<g transform="rotate(-35)"><rect x="-16" y="-80" width="32" height="130" fill="#ffd21f" stroke="#14101f" stroke-width="5"/><path d="M-16 50 L0 85 L16 50Z" fill="#f2c79a" stroke="#14101f" stroke-width="5"/><rect x="-16" y="-96" width="32" height="18" fill="#ff8fb8"/></g><text x="70" y="-40" ${FONT} font-size="44" fill="#18a050">∞</text>`,
  backpack: `<rect x="-60" y="-70" width="120" height="140" rx="30" fill="#3a8cff" stroke="#14101f" stroke-width="6"/><rect x="-40" y="0" width="80" height="50" rx="12" fill="#2a6ad0"/><path d="M-30 -70 q30 -40 60 0" stroke="#14101f" stroke-width="8" fill="none"/><text x="70" y="-30" ${FONT} font-size="40" fill="#18a050">A+</text>`,
  shoes: `<path d="M-90 30 q0 -50 40 -50 l20 20 l60 10 q30 6 30 20 v12 h-150Z" fill="#ffd21f" stroke="#14101f" stroke-width="6"/><path d="M-40 -10 l20 14 M-30 -20 l20 14" stroke="#fff" stroke-width="6"/>`,
  heart: `<path d="M0 50 C-90 -10 -50 -80 0 -35 C50 -80 90 -10 0 50Z" fill="#e04a4a"/><path d="M0 -25 v50 M-25 0 h50" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`,
  battery: `<rect x="-70" y="-40" width="130" height="80" rx="12" fill="none" stroke="#14101f" stroke-width="8"/><rect x="62" y="-16" width="14" height="32" fill="#14101f"/><rect x="-60" y="-30" width="30" height="60" fill="#e04a4a"/>`,
  food: `<circle r="60" fill="#f2b04a"/><circle r="48" fill="#e05a3a"/><circle cx="-20" cy="-10" r="9" fill="#ffd36a"/><circle cx="18" cy="12" r="9" fill="#ffd36a"/>`,
  brain: brainSvg(0, 0, 60),
};
function chickenSvg(x, y, s = 1, t = 0, walk = 0) {
  const b = walk ? Math.abs(Math.sin(t * 12)) * 8 : 0;
  return `<g transform="translate(${f(x)} ${f(y - b)}) scale(${s})"><path d="M-10 -10 l-6 ${f(36 + b)} M10 -10 l6 ${f(36 + b)}" stroke="#f0a030" stroke-width="6" stroke-linecap="round"/><ellipse cy="-44" rx="44" ry="36" fill="#fff" stroke="#14101f" stroke-width="4"/><path d="M-40 -60 q-30 -10 -24 20" fill="#fff" stroke="#14101f" stroke-width="4"/><circle cx="30" cy="-86" r="24" fill="#fff" stroke="#14101f" stroke-width="4"/><circle cx="36" cy="-90" r="5" fill="#14101f"/><path d="M52 -88 l20 6 l-20 8Z" fill="#f0a030"/><circle cx="24" cy="-112" r="9" fill="#e04a4a"/><circle cx="36" cy="-110" r="8" fill="#e04a4a"/><path d="M50 -74 q4 14 -6 16" fill="#e04a4a"/></g>`;
}
function penguinSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="-60" rx="44" ry="60" fill="#14101f"/><ellipse cy="-50" rx="30" ry="46" fill="#fff"/><circle cx="-12" cy="-90" r="7" fill="#fff"/><circle cx="12" cy="-90" r="7" fill="#fff"/><circle cx="-12" cy="-90" r="3.5" fill="#14101f"/><circle cx="12" cy="-90" r="3.5" fill="#14101f"/><path d="M-9 -78 h18 l-9 12Z" fill="#f0a030"/><path d="M-30 0 h22 M8 0 h22" stroke="#f0a030" stroke-width="8" stroke-linecap="round"/></g>`;
}
function dogSvg(x, y, s = 1, t = 0, shake = 0) {
  const sh = shake ? Math.sin(t * 50) * 4 : 0;
  return `<g transform="translate(${f(x + sh)} ${y}) scale(${s})"><ellipse cy="-40" rx="70" ry="38" fill="#c08a5a"/><circle cx="64" cy="-74" r="34" fill="#c08a5a"/><path d="M74 -102 l18 -26 l6 30Z" fill="#8a5a3a"/><path d="M48 -100 l-6 -30 l20 22Z" fill="#8a5a3a"/><circle cx="76" cy="-78" r="6" fill="#14101f"/><ellipse cx="96" cy="-66" rx="8" ry="6" fill="#14101f"/><path d="M-66 -50 q-30 -20 -24 -50" stroke="#c08a5a" stroke-width="14" fill="none" stroke-linecap="round"/><rect x="-50" y="-12" width="14" height="14" fill="#8a5a3a"/><rect x="34" y="-12" width="14" height="14" fill="#8a5a3a"/></g>`;
}
function robotSvg(x, y, s = 1, t = 0) {
  const b = Math.abs(Math.sin(t * 8)) * 6;
  return `<g transform="translate(${x} ${f(y - b)}) scale(${s})"><rect x="-14" y="-40" width="10" height="40" fill="#8a90a8"/><rect x="6" y="-40" width="10" height="40" fill="#8a90a8"/><rect x="-55" y="-170" width="110" height="130" rx="18" fill="#c8cede" stroke="#14101f" stroke-width="5"/><rect x="-40" y="-250" width="80" height="70" rx="14" fill="#dfe4ef" stroke="#14101f" stroke-width="5"/><circle cx="-16" cy="-216" r="10" fill="#3aa8ff"/><circle cx="16" cy="-216" r="10" fill="#3aa8ff"/><path d="M0 -250 v-24" stroke="#14101f" stroke-width="4"/><circle cy="-278" r="8" fill="#ff4040"/><rect x="-30" y="-140" width="60" height="30" rx="6" fill="#7cf5c8"/></g>`;
}
function catSvg(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${s}) rotate(${f(rot)})"><ellipse cy="-30" rx="56" ry="28" fill="#ff9f4a"/><circle cx="50" cy="-58" r="26" fill="#ff9f4a"/><path d="M36 -78 l4 -24 l14 18Z M58 -80 l12 -20 l4 24Z" fill="#ff9f4a"/><circle cx="58" cy="-60" r="4" fill="#14101f"/><path d="M-56 -36 q-40 -40 -10 -70" stroke="#ff9f4a" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
}
function tvSet(x, y, t, txt) {
  return `<g transform="translate(${x} ${y})"><rect x="-260" y="-170" width="520" height="320" rx="22" fill="#14101f"/><rect x="-236" y="-148" width="472" height="270" rx="10" fill="#3a5ab0"/><text y="0" text-anchor="middle" ${FONT} font-size="62" fill="#fff">${txt}</text><rect x="-60" y="150" width="120" height="30" fill="#14101f"/></g>`;
}
function bills(n, x, y, seed, p = 1) {
  let s = "";
  for (let i = 0; i < Math.round(n * p); i++)
    s += `<g transform="translate(${f(x + (rnd(seed + i) - 0.5) * 200)} ${f(y - i * 7)}) rotate(${f((rnd(seed + i * 3) - 0.5) * 40)})"><rect x="-70" y="-46" width="140" height="92" rx="4" fill="#fff" stroke="#d0d6e2" stroke-width="3"/><path d="M-50 -20 h80 M-50 0 h100 M-50 20 h60" stroke="#c0c6d4" stroke-width="5"/><text x="40" y="34" ${FONT} font-size="22" fill="#e04a4a">$</text></g>`;
  return s;
}
function graph(t, p, opts = {}) {
  // energy vs days, body limit line
  const ox = 360,
    oy = 860,
    gw = 1280,
    gh = 620;
  let s = `<path d="M${ox} ${oy - gh - 20} V${oy} H${ox + gw + 20}" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  s += `<text x="${ox + gw}" y="${oy + 60}" text-anchor="end" ${FONT} font-size="40" fill="#fff">DAYS</text><text x="${ox + 20}" y="${oy - gh - 40}" ${FONT} font-size="40" fill="#fff">BRAIN ENERGY</text>`;
  for (const d of [1, 10, 20, 30])
    s += `<text x="${f(ox + (d / 30) * gw)}" y="${oy + 60}" text-anchor="middle" ${FONT} font-size="36" fill="#9fc8ff">${d}</text>`;
  const ly = oy - gh * 0.72;
  if (opts.limit !== false)
    s += `<path d="M${ox} ${ly} H${ox + gw}" stroke="#ff5a5a" stroke-width="7" stroke-dasharray="26 16"/><text x="${ox + 30}" y="${ly - 22}" ${FONT} font-size="40" fill="#ff5a5a">YOUR BODY'S LIMIT</text>`;
  let d = "";
  const n = Math.max(2, Math.floor(120 * p));
  for (let i = 0; i <= n; i++) {
    const day = (i / 120) * 30;
    const v = Math.pow(2, day - 30) * gh * 0.72 * 1.0 + day * 1.2;
    d += `${i ? "L" : "M"}${f(ox + (day / 30) * gw)} ${f(oy - Math.min(gh + 20, v))}`;
  }
  s += `<path d="${d}" stroke="#ffd21f" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return s;
}

// labels stay on screen after popping in (the kit version fades out after ~0.6 s)
function popText(x, y, txt, p, size = 90, col = "#ffd21f", rot = -4) {
  if (p <= 0) return "";
  const q = Math.min(p, 1);
  const s = back(clamp(q * 2.2));
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${F2(s)})" opacity="${F2(clamp(q * 5))}"><text text-anchor="middle" ${FONT} font-size="${size}" fill="${col}" stroke="#140c24" stroke-width="${f(size * 0.18)}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`;
}
