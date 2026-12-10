// ===== bg7: detailed city street (meeting place + final fight) =====
const SHOPS = [
  ["PIZZA", "#ff6a5a", "#fff4e0"],
  ["COMICS", "#5a8aff", "#fffbe0"],
  ["RAMEN", "#ffb02a", "#3a1a10"],
  ["BOOKS", "#7ad07a", "#fff"],
  ["ARCADE", "#b05aff", "#fff"],
  ["DONUTS", "#ff8ac0", "#fff"],
];
const BLD = [
  "#f4b6a6",
  "#a6c8f4",
  "#f4dba6",
  "#bfe0b0",
  "#d4b8f0",
  "#f0c0d8",
  "#b8e4e8",
];
function building(x, w, hgt, k, mode, dmg, t) {
  const base = 770,
    top = base - hgt,
    col = BLD[k % BLD.length],
    night = mode === "dusk";
  let s = `<rect x="${x}" y="${top}" width="${w}" height="${hgt}" fill="${col}"/><rect x="${x}" y="${top}" width="${w}" height="14" fill="#00000022"/><rect x="${x + w - 18}" y="${top}" width="18" height="${hgt}" fill="#00000014"/>`;
  s += `<rect x="${x - 8}" y="${top - 10}" width="${w + 16}" height="16" rx="4" fill="#5a4a6a" opacity=".55"/>`;
  if (k % 3 === 0)
    s += `<g transform="translate(${x + w * 0.7} ${top - 10})"><rect x="-26" y="-60" width="52" height="60" rx="8" fill="#8a6a4a"/><path d="M-30 -60 L0 -82 L30 -60Z" fill="#6a4a3a"/><path d="M-20 0 v30 M20 0 v30" stroke="#6a4a3a" stroke-width="6"/></g>`;
  if (k % 4 === 1)
    s += `<g transform="translate(${x + 30} ${top - 10})"><rect x="0" y="-40" width="50" height="40" fill="#9aa0b8"/><rect x="8" y="-30" width="34" height="20" fill="#c8ccd8"/></g>`;
  const rows = Math.floor((hgt - 200) / 110),
    cols = Math.max(2, Math.floor((w - 40) / 90));
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const wx = x + 30 + c * ((w - 60) / cols),
        wy = top + 40 + r * 110,
        ww = (w - 60) / cols - 26,
        lit = night && rnd(k * 50 + r * 7 + c) > 0.45;
      const broken = dmg && rnd(k * 31 + r * 5 + c) > 0.7;
      s += `<rect x="${F1(wx)}" y="${wy}" width="${F1(ww)}" height="70" rx="6" fill="${broken ? "#2a2a3a" : lit ? "#ffe6a0" : "#cfe8ff"}"/>`;
      if (!broken)
        s += `<path d="M${F1(wx + 8)} ${wy + 60} L${F1(wx + ww * 0.45)} ${wy + 10}" stroke="#fff" stroke-width="6" opacity=".55"/><rect x="${F1(wx - 4)}" y="${wy + 66}" width="${F1(ww + 8)}" height="8" rx="3" fill="#00000026"/>`;
      else
        s += `<path d="M${F1(wx)} ${wy} l${F1(ww * 0.4)} 30 l${F1(ww * 0.2)} -18 l${F1(ww * 0.4)} 40" stroke="#cfe8ff" stroke-width="4" fill="none"/>`;
      if ((r + c + k) % 5 === 0 && !broken)
        s += `<rect x="${F1(wx + ww * 0.15)}" y="${wy + 72}" width="34" height="18" rx="3" fill="#8a8aa0"/>`;
    }
  const sh = SHOPS[k % SHOPS.length];
  s += `<rect x="${x + 10}" y="${base - 180}" width="${w - 20}" height="180" fill="#fff8f0" opacity=".9"/><rect x="${x + 30}" y="${base - 150}" width="${w - 160}" height="130" rx="8" fill="${night ? "#ffe6a0" : "#bfe2ff"}"/><rect x="${x + w - 110}" y="${base - 150}" width="70" height="150" rx="6" fill="#7a4a3a"/><circle cx="${x + w - 52}" cy="${base - 75}" r="5" fill="#ffd21f"/>`;
  for (let q = 0; q < Math.floor((w - 160) / 70); q++)
    s += `<rect x="${x + 46 + q * 70}" y="${base - 60}" width="40" height="34" rx="6" fill="${["#ff8a6a", "#ffd25a", "#7ad0ff", "#b07aff"][q % 4]}"/>`;
  s += `<path d="M${x + 10} ${base - 196} h${w - 20} l-20 46 h${-(w - 60)}Z" fill="${sh[1]}"/>`;
  for (let q = 0; q < (w - 20) / 40; q++)
    s += `<path d="M${x + 14 + q * 40} ${base - 196} l20 0 l-8 46 l-20 0Z" fill="#fff" opacity=".35"/>`;
  s += `<rect x="${x + w / 2 - 110}" y="${base - 262}" width="220" height="58" rx="14" fill="${sh[2]}" stroke="${sh[1]}" stroke-width="6"/><text x="${x + w / 2}" y="${base - 220}" text-anchor="middle" ${FONT} font-size="38" fill="${sh[1]}">${sh[0]}</text>`;
  return s;
}
function lamp(x, y, lit) {
  return `<rect x="${x - 7}" y="${y - 330}" width="14" height="330" fill="#3a3a52"/><path d="M${x} ${y - 330} q0 -40 50 -40" stroke="#3a3a52" stroke-width="12" fill="none"/><ellipse cx="${x + 55}" cy="${y - 365}" rx="30" ry="14" fill="#3a3a52"/><ellipse cx="${x + 55}" cy="${y - 354}" rx="20" ry="8" fill="${lit ? "#ffe680" : "#e8e8f0"}"/>${lit ? `<ellipse cx="${x + 55}" cy="${y - 300}" rx="80" ry="120" fill="#ffe680" opacity=".15"/>` : ""}`;
}
function tree(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-30" width="80" height="34" rx="8" fill="#8a6a5a"/><rect x="-9" y="-190" width="18" height="170" fill="#7a5238"/><circle cx="0" cy="-230" r="80" fill="#5cb85a"/><circle cx="-50" cy="-190" r="55" fill="#4aa84a"/><circle cx="50" cy="-195" r="58" fill="#6ac86a"/><circle cx="-20" cy="-260" r="30" fill="#8ae08a" opacity=".6"/></g>`;
}
function trafficLight(x, y, t) {
  const g = Math.floor(t / 4) % 2;
  return `<rect x="${x - 6}" y="${y - 380}" width="12" height="380" fill="#3a3a52"/><rect x="${x - 30}" y="${y - 470}" width="60" height="140" rx="14" fill="#2a2a3a"/><circle cx="${x}" cy="${y - 440}" r="16" fill="${g ? "#5a2020" : "#ff4a4a"}"/><circle cx="${x}" cy="${y - 400}" r="16" fill="#5a4a20"/><circle cx="${x}" cy="${y - 360}" r="16" fill="${g ? "#4aff7a" : "#205a2a"}"/>`;
}
function parkedCar(x, y, col, s = 1, flip = 0) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><rect x="-150" y="-80" width="300" height="70" rx="26" fill="${col}"/><path d="M-90 -80 Q-70 -140 0 -140 Q70 -140 100 -80Z" fill="${col}"/><path d="M-70 -84 Q-55 -126 -5 -126 V-84Z M10 -84 V-126 Q60 -126 80 -84Z" fill="#bfe2ff"/><rect x="120" y="-62" width="26" height="14" rx="6" fill="#ffe680"/><circle cx="-90" cy="-10" r="32" fill="#22222e"/><circle cx="90" cy="-10" r="32" fill="#22222e"/><circle cx="-90" cy="-10" r="13" fill="#b8bcc8"/><circle cx="90" cy="-10" r="13" fill="#b8bcc8"/></g>`;
}
function hydrant(x, y) {
  return `<g transform="translate(${x} ${y})"><rect x="-18" y="-60" width="36" height="60" rx="8" fill="#e84a4a"/><rect x="-26" y="-44" width="52" height="12" rx="6" fill="#c83a3a"/><circle cy="-64" r="16" fill="#e84a4a"/></g>`;
}
function bench(x, y) {
  return `<g transform="translate(${x} ${y})"><rect x="-90" y="-60" width="180" height="14" rx="6" fill="#b07a4a"/><rect x="-90" y="-100" width="180" height="12" rx="6" fill="#b07a4a"/><path d="M-70 -46 v46 M70 -46 v46" stroke="#3a3a52" stroke-width="10"/></g>`;
}
function crack(x, y, s = 1, seed = 1) {
  let d = `M${x} ${y}`,
    cx = x,
    cy = y;
  for (let i = 0; i < 6; i++) {
    cx += (rnd(seed + i) - 0.3) * 80 * s;
    cy += (rnd(seed + i * 3) - 0.5) * 40 * s;
    d += ` L${F1(cx)} ${F1(cy)}`;
  }
  return `<path d="${d}" stroke="#4a3a3a" stroke-width="${F1(7 * s)}" fill="none" stroke-linejoin="round"/>`;
}
// mode: day | dusk. dmg 0..1 for fight damage
function city(t, mode = "day", dmg = 0) {
  if (typeof window !== "undefined") window.__TXT = 1;
  const dusk = mode === "dusk";
  let s = skyGrad(dusk ? "#3a2a6a" : "#7fc8ff", dusk ? "#ff9a6a" : "#e2f4ff");
  if (dusk)
    s += `<circle cx="1500" cy="520" r="110" fill="#ffd08a" opacity=".9"/>`;
  s +=
    cloud(300 + ((t * 8) % 500), 120, 1, dusk ? 0.5 : 0.85) +
    cloud(1600 - ((t * 5) % 300), 60, 0.8, dusk ? 0.4 : 0.75);
  s += cityLayer(
    -800,
    2720,
    640,
    260,
    520,
    dusk ? "#6a5a9a" : "#b8c8e8",
    dusk ? "#ffe6a0" : "#dfe9fb",
    7,
    dusk ? 0.5 : 0.3,
  );
  const W = [
    [-760, 420, 620],
    [-330, 360, 480],
    [40, 400, 700],
    [450, 340, 520],
    [800, 420, 600],
    [1230, 380, 760],
    [1620, 360, 540],
    [1990, 420, 640],
    [2420, 380, 500],
  ];
  W.forEach(
    ([x, w, hh], k) => (s += building(x, w, hh, k, mode, dmg > 0.3, t)),
  );
  s += `<rect x="-800" y="770" width="3520" height="110" fill="#d8d2de"/>`;
  for (let i = -8; i < 30; i++)
    s += `<path d="M${i * 120} 770 l-20 110" stroke="#c0b8c8" stroke-width="4"/>`;
  s += `<rect x="-800" y="876" width="3520" height="18" fill="#a8a0b0"/><rect x="-800" y="894" width="3520" height="560" fill="#5a5a6e"/>`;
  for (let i = -8; i < 30; i++)
    s += `<rect x="${i * 160}" y="1010" width="90" height="12" rx="6" fill="#f0e8c8" opacity=".85"/>`;
  for (let i = 0; i < 8; i++)
    s += `<rect x="${1180 + i * 50}" y="900" width="30" height="200" fill="#f4f4f4" opacity=".85"/>`;
  s += tree(-300, 860, 0.9) + tree(720, 860, 0.85) + tree(1880, 860, 0.9);
  s +=
    lamp(-520, 860, dusk) +
    lamp(300, 860, dusk) +
    lamp(1520, 860, dusk) +
    lamp(2300, 860, dusk);
  s += trafficLight(1130, 870, t) + hydrant(560, 872) + bench(1040, 872);
  s += `<g transform="translate(-80 872)"><rect x="-6" y="-200" width="12" height="200" fill="#3a3a52"/><rect x="-70" y="-250" width="140" height="56" rx="10" fill="#2a8a4a"/><text y="-212" text-anchor="middle" ${FONT} font-size="26" fill="#fff">SCHOOL ←</text></g>`;
  if (!dmg)
    s +=
      parkedCar(-500, 990, "#ff7a6a", 0.9) +
      parkedCar(2050, 990, "#7ab0ff", 0.9, 1);
  else {
    s +=
      parkedCar(-500, 990, "#ff7a6a", 0.9) +
      `<g transform="rotate(${F1(-25 * dmg)} 2050 990)">${parkedCar(2050, 990, "#7ab0ff", 0.9, 1)}</g>`;
    for (let k = 0; k < 7; k++)
      s += crack(200 + k * 260, 800 + (k % 3) * 110, 1 + dmg, k * 9);
    for (let k = 0; k < 4; k++) {
      const ph = (t * 0.25 + k / 4) % 1;
      s += `<circle cx="${F1(-200 + k * 700 + Math.sin(t + k) * 30)}" cy="${F1(600 - ph * 500)}" r="${F1(60 + ph * 120)}" fill="#6a6a7a" opacity="${F2(0.35 * dmg * (1 - ph))}"/>`;
    }
  }
  if (dusk)
    s += `<rect x="-800" y="-400" width="3520" height="1840" fill="#ff7a4a" opacity=".1"/>`;
  return s;
}
// rooftop edge for friends watching
function rooftop(t) {
  let s = `<rect x="1480" y="420" width="760" height="40" rx="6" fill="#8a7a9a"/><rect x="1480" y="460" width="760" height="310" fill="#c8a8d8"/>`;
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 5; c++)
      s += `<rect x="${1520 + c * 140}" y="${500 + r * 140}" width="90" height="80" rx="6" fill="#bfe2ff"/>`;
  return s;
}

function fieldDecor(t, mode) {
  let s = `<g transform="translate(1180 700)"><ellipse cx="0" cy="40" rx="190" ry="26" fill="#3a6a3a" opacity=".3"/><path d="M-170 40 A170 170 0 0 1 170 40Z" fill="#f6f0e4"/><path d="M-170 40 A170 170 0 0 1 -60 -116" stroke="#fff" stroke-width="16" fill="none" opacity=".7"/><rect x="-40" y="-30" width="80" height="70" rx="30" fill="#7a5238"/><circle cx="-100" cy="-20" r="24" fill="#bfe2ff" stroke="#d8cfc0" stroke-width="6"/><circle cx="100" cy="-20" r="24" fill="#bfe2ff" stroke="#d8cfc0" stroke-width="6"/><path d="M140 -10 v-90 h26 v80" fill="#c8b8a8"/></g>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${-600 + i * 60} 790 v-50 M${-610 + i * 60} 760 h40" stroke="#b08a5a" stroke-width="9" stroke-linecap="round"/>`;
  s += tree(-420, 780, 1.1) + tree(380, 770, 0.8) + tree(2050, 790, 1.2);
  for (let i = 0; i < 26; i++) { const x = rnd(i + 300) * 2900 - 600, y = 900 + rnd(i + 400) * 380; s += `<g transform="translate(${F1(x)} ${F1(y)})"><path d="M0 0 v-22" stroke="#4a9a4a" stroke-width="4"/><circle cy="-26" r="9" fill="${["#ff8ab0", "#ffe25a", "#fff", "#b08aff"][i % 4]}"/><circle cy="-26" r="4" fill="#ffb02a"/></g>`; }
  for (let i = 0; i < 6; i++) s += `<ellipse cx="${F1(rnd(i + 500) * 2600 - 400)}" cy="${F1(880 + rnd(i + 600) * 300)}" rx="${F1(30 + rnd(i) * 40)}" ry="${F1(18 + rnd(i) * 16)}" fill="#9aa0b0"/>`;
  for (let i = 0; i < 3; i++) { const bx = ((t * 60 + i * 700) % 2800) - 600, by = 500 + Math.sin(t * 3 + i) * 60; s += `<g transform="translate(${F1(bx)} ${F1(by)})"><ellipse cx="-8" rx="10" ry="${F1(6 + 5 * Math.abs(Math.sin(t * 12 + i)))}" fill="#ffb0d8"/><ellipse cx="8" rx="10" ry="${F1(6 + 5 * Math.abs(Math.sin(t * 12 + i)))}" fill="#ffb0d8"/></g>`; }
  return s;
}
function gravDecor(t) {
  let s = "";
  for (let i = 0; i < 6; i++) { const x = -200 + i * 420; s += `<rect x="${x}" y="200" width="220" height="140" rx="16" fill="#b8bdd0"/><rect x="${x + 16}" y="216" width="188" height="108" rx="10" fill="#2a3048"/>`; for (let k = 0; k < 5; k++) s += `<rect x="${x + 30 + k * 34}" y="${F1(300 - 60 * Math.abs(Math.sin(t * 2 + i + k)))}" width="20" height="${F1(10 + 60 * Math.abs(Math.sin(t * 2 + i + k)))}" fill="${["#7fffb0", "#7fd8ff", "#ffd21f"][k % 3]}"/>`; }
  for (let i = 0; i < 10; i++) s += `<circle cx="${-300 + i * 280}" cy="160" r="9" fill="${Math.sin(t * 4 + i) > 0 ? "#ff5a5a" : "#5a2a2a"}"/>`;
  s += `<g transform="translate(200 880)"><rect x="-120" y="-24" width="240" height="18" rx="9" fill="#5a5a6a"/><circle cx="-110" cy="-15" r="50" fill="#3a3a4a"/><circle cx="110" cy="-15" r="50" fill="#3a3a4a"/><text x="0" y="-60" text-anchor="middle" ${FONT} font-size="30" fill="#5a5a6a">500 KG</text></g>`;
  s += `<g transform="translate(1850 870)"><rect x="-70" y="-160" width="140" height="160" rx="16" fill="#c8ccd8"/><rect x="-54" y="-144" width="108" height="70" rx="8" fill="#1a2a3a"/><text x="0" y="-98" text-anchor="middle" ${FONT} font-size="28" fill="#7fffb0">G-OK</text><circle cx="-30" cy="-40" r="12" fill="#ff5a5a"/><circle cx="10" cy="-40" r="12" fill="#ffd21f"/></g>`;
  return s;
}
