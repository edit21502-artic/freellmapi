// ===== bg5: last-man scenes =====
const fx = (n) => Math.round(n * 10) / 10;
function lampPost(x, y = 900, s = 1, lit = 0) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="50" ry="10" fill="#000" opacity=".18"/><rect x="-9" y="-340" width="18" height="340" rx="6" fill="#3b3a52"/><rect x="-16" y="-40" width="32" height="40" rx="6" fill="#2b2a40"/><path d="M0 -340 q0 -30 50 -28" stroke="#3b3a52" stroke-width="14" fill="none" stroke-linecap="round"/><ellipse cx="58" cy="-362" rx="30" ry="16" fill="${lit ? "#fff2a8" : "#ffe9a0"}"/><rect x="-6" y="-300" width="12" height="260" fill="#fff" opacity=".12"/></g>`;
}
function brickWall(x, y, w, h, c1 = "#c7765c", c2 = "#a85a48") {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c1}"/>`;
  for (let r = 0; r < h / 40; r++) {
    s += `<rect x="${x}" y="${y + r * 40 + 38}" width="${w}" height="3" fill="${c2}" opacity=".6"/>`;
    for (let c = 0; c < w / 90; c++)
      s += `<rect x="${x + c * 90 + (r % 2) * 45}" y="${y + r * 40}" width="3" height="40" fill="${c2}" opacity=".5"/>`;
  }
  return s;
}
function alley(t) {
  let s = `<rect x="-600" y="-300" width="3120" height="1600" fill="#6f5a8a"/>`;
  s += brickWall(-600, -300, 1500, 1200, "#b86a5a", "#8f4a42");
  s += brickWall(1100, -300, 1420, 1200, "#c98a62", "#9c6244");
  s += `<rect x="900" y="-300" width="200" height="1200" fill="#3a2e55"/>`;
  s += `<rect x="-600" y="880" width="3120" height="500" fill="#4d4466"/><rect x="-600" y="880" width="3120" height="14" fill="#6a6088"/>`;
  s += brickWall(300, 250, 1320, 640, "#9e5b4e", "#7a3f38");
  s += `<rect x="300" y="250" width="1320" height="640" fill="url(#shadeL)" opacity=".55"/>`;
  for (const [x, c] of [
    [420, "#3fa27a"],
    [1380, "#5a7ac8"],
  ])
    s += `<g transform="translate(${x} 880)"><rect x="-90" y="-150" width="180" height="150" rx="10" fill="${c}"/><rect x="-100" y="-170" width="200" height="30" rx="8" fill="${c}" filter="brightness(1.2)"/><rect x="-90" y="-150" width="180" height="150" rx="10" fill="#000" opacity=".12"/></g>`;
  s += `<text x="960" y="520" text-anchor="middle" font-size="90" font-weight="900" fill="#ffd21f" font-family="Arial Black,Impact,sans-serif" opacity=".9">DEAD END</text>`;
  return s;
}
// fire escape on a wall: x left edge, floors 0..n, step platforms zig-zag
function fireEscape(x, yBase, floors = 3, fh = 230, w = 300) {
  let s = "";
  for (let i = 0; i <= floors; i++) {
    const y = yBase - i * fh;
    s += `<rect x="${x}" y="${y}" width="${w}" height="12" fill="#2f2f48"/><rect x="${x}" y="${y - 70}" width="${w}" height="6" fill="#2f2f48"/>`;
    for (let k = 0; k <= 6; k++)
      s += `<rect x="${x + k * (w / 6) - 3}" y="${y - 70}" width="6" height="70" fill="#2f2f48"/>`;
    if (i < floors) {
      const dir = i % 2 ? 1 : -1,
        x0 = dir > 0 ? x : x + w,
        x1 = dir > 0 ? x + w : x;
      s += `<path d="M${x0} ${y} L${x1} ${y - fh}" stroke="#2f2f48" stroke-width="12"/>`;
      for (let k = 1; k < 8; k++)
        s += `<line x1="${fx(x0 + ((x1 - x0) * k) / 8 - 12)}" y1="${fx(y - (fh * k) / 8)}" x2="${fx(x0 + ((x1 - x0) * k) / 8 + 12)}" y2="${fx(y - (fh * k) / 8)}" stroke="#2f2f48" stroke-width="5"/>`;
    }
  }
  return s;
}
function roofs(t, mode = "day") {
  let s = skyRect(-600, -300, 3120, 1000, mode, t);
  s += cityLayer(-600, 2520, 700, 160, 420, "#a9c3e6", "#fff", 5, 0.4);
  s += cityLayer(-600, 2520, 820, 160, 360, "#8fb0d8", "#fff", 8, 0.35);
  s += `<rect x="-600" y="820" width="3120" height="600" fill="#ff9d86"/>`;
  s += `<rect x="-600" y="820" width="3120" height="18" fill="#d9715e"/>`;
  for (let i = 0; i < 9; i++)
    s += `<rect x="${-560 + i * 340}" y="838" width="4" height="560" fill="#d9715e" opacity=".5"/>`;
  return s;
}
function rooftopGap(t) {
  // left roof, gap, right roof with a street far below
  let s = skyRect(-600, -300, 3120, 1000, "day", t);
  s += cityLayer(-600, 2520, 760, 180, 460, "#a9c3e6", "#fff", 5, 0.4);
  s += `<rect x="-600" y="1000" width="3120" height="500" fill="#7d86a8"/>`;
  s += `<rect x="-600" y="780" width="880" height="620" fill="#ff9d86"/><rect x="-600" y="780" width="880" height="22" fill="#d9715e"/>`;
  s += `<rect x="1180" y="720" width="1400" height="700" fill="#ffc7a0"/><rect x="1180" y="720" width="1400" height="22" fill="#e19a78"/>`;
  s += `<rect x="1480" y="560" width="120" height="160" fill="#b8c0d8"/><rect x="1470" y="548" width="140" height="18" fill="#8f98b8"/>`;
  return s;
}
function clothesline(x0, x1, y, t, sag = 40, hit = 0) {
  const sg = sag + hit * 30;
  let s = `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + sg * 2} ${x1} ${y}" stroke="#555" stroke-width="5" fill="none"/>`;
  const cols = ["#ff8aa8", "#fff", "#7fd0ff", "#ffd21f", "#9be37f"];
  for (let i = 1; i < 7; i++) {
    const k = i / 7,
      px = x0 + (x1 - x0) * k,
      py = y + sg * 2 * k * (1 - k) * 2 - 0;
    s += `<g transform="translate(${fx(px)} ${fx(py)}) rotate(${fx(Math.sin(t * 2 + i) * 4)})"><rect x="-26" y="0" width="52" height="${60 + (i % 3) * 14}" rx="6" fill="${cols[i % 5]}"/><rect x="-5" y="-6" width="10" height="14" fill="#8a6a44"/></g>`;
  }
  return s;
}
function awning(x, y, w, squash = 0) {
  let s = `<g transform="translate(${x} ${y + squash * 18})"><rect x="0" y="0" width="${w}" height="${40 - squash * 8}" fill="#ff5a6a"/>`;
  for (let i = 0; i < w / 40; i++)
    if (i % 2)
      s += `<rect x="${i * 40}" y="0" width="40" height="${40 - squash * 8}" fill="#fff"/>`;
  s += `<path d="M0 ${40 - squash * 8} q${w / 16} 24 ${w / 8} 0 q${w / 16} 24 ${w / 8} 0 q${w / 16} 24 ${w / 8} 0 q${w / 16} 24 ${w / 8} 0 q${w / 16} 24 ${w / 8} 0 q${w / 16} 24 ${w / 8} 0 q${w / 16} 24 ${w / 8} 0 q${w / 16} 24 ${w / 8} 0" fill="#ff5a6a"/></g>`;
  return s;
}
function pizzaBike(x, y, s = 1, t = 0, pedal = 1, dir = 1) {
  const a = t * 12 * pedal;
  const wheel = (cx) =>
    `<g transform="translate(${cx} 0) rotate(${fx((a * 40) % 360)})"><circle r="46" fill="none" stroke="#222" stroke-width="10"/><circle r="6" fill="#222"/><line x1="-46" y1="0" x2="46" y2="0" stroke="#999" stroke-width="3"/><line x1="0" y1="-46" x2="0" y2="46" stroke="#999" stroke-width="3"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})"><ellipse cx="0" cy="48" rx="110" ry="12" fill="#000" opacity=".18"/>${wheel(-70)}${wheel(70)}<path d="M-70 0 L-10 -60 L50 -60 L70 0 M-10 -60 L10 0 L-70 0" stroke="#ff4a4a" stroke-width="10" fill="none" stroke-linejoin="round"/><rect x="-100" y="-130" width="90" height="70" rx="8" fill="#ff4a4a"/><text x="-55" y="-82" text-anchor="middle" font-size="26" font-weight="900" fill="#fff" font-family="Arial Black,sans-serif">PIZZA</text><rect x="40" y="-72" width="40" height="8" fill="#222"/></g>`;
}
function helicopter(x, y, s = 1, t = 0) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="40" rx="140" ry="10" fill="#000" opacity=".12"/><path d="M-150 -10 L-60 -26 L-20 -24 L-20 8 L-60 8Z" fill="#ff7fb0"/><ellipse cx="30" cy="-10" rx="110" ry="62" fill="#ff7fb0"/><path d="M0 -50 Q60 -76 110 -26 L110 -6 L0 -6Z" fill="#bfeaff"/><rect x="-170" y="-40" width="30" height="50" rx="6" fill="#ff5a96"/><rect x="-6" y="-90" width="14" height="30" fill="#555"/><g transform="translate(0 -92)"><ellipse cx="0" cy="0" rx="${fx(190 * Math.abs(Math.cos(t * 30)))}" ry="8" fill="#444" opacity=".85"/></g><line x1="-60" y1="62" x2="110" y2="62" stroke="#555" stroke-width="8"/><line x1="-30" y1="40" x2="-30" y2="62" stroke="#555" stroke-width="6"/><line x1="80" y1="40" x2="80" y2="62" stroke="#555" stroke-width="6"/><text x="30" y="-6" text-anchor="middle" font-size="30" font-weight="900" fill="#fff" font-family="Arial Black,sans-serif">LUNA</text></g>`;
}
function palace(t) {
  let s = skyRect(-600, -300, 3120, 1000, "day", t);
  s += `<rect x="-600" y="780" width="3120" height="600" fill="#9be37f"/>`;
  // palace
  s += `<rect x="560" y="260" width="800" height="520" fill="#fff1d6"/><rect x="440" y="400" width="200" height="380" fill="#ffe3b8"/><rect x="1280" y="400" width="200" height="380" fill="#ffe3b8"/>`;
  for (const [x, w] of [
    [440, 200],
    [1280, 200],
    [800, 320],
  ])
    s += `<path d="M${x - 20} ${x === 800 ? 260 : 400} L${x + w / 2} ${x === 800 ? 60 : 280} L${x + w + 20} ${x === 800 ? 260 : 400}Z" fill="#ffd21f"/>`;
  for (let i = 0; i < 6; i++)
    s += `<rect x="${600 + i * 125}" y="360" width="60" height="120" rx="30" fill="#8fd0ff"/>`;
  s += `<rect x="900" y="560" width="120" height="220" rx="60" fill="#c9732f"/>`;
  s += `<rect x="560" y="260" width="800" height="520" fill="url(#shadeL)" opacity=".4"/>`;
  // pool
  s += `<rect x="150" y="880" width="520" height="120" rx="40" fill="#5fd0ff"/><rect x="170" y="896" width="480" height="40" rx="20" fill="#bfefff" opacity=".6"/>`;
  // fence
  for (let i = -6; i < 40; i++)
    s += `<rect x="${i * 70}" y="760" width="12" height="230" fill="#ffd21f"/><path d="M${i * 70 - 4} 760 l10 -22 l10 22z" fill="#ffd21f"/>`;
  s += `<rect x="-600" y="840" width="3120" height="12" fill="#ffd21f"/>`;
  return s;
}
function guard(t, x, y, seed = 1, h = 300, o = {}) {
  return placed(
    x,
    y,
    Object.assign(
      {
        h,
        top: "#2a2f55",
        dark: "#171b38",
        cap: "#2a2f55",
        shoe: "#111",
        blink: idleBlink(t, seed),
        look: Math.sin(t + seed) * 0.6,
        expr: "neutral",
      },
      o,
    ),
  ).svg;
}
function cinemaRoom(t) {
  let s = `<rect x="-600" y="-300" width="3120" height="1600" fill="#2a1a3d"/>`;
  s += `<rect x="360" y="120" width="1200" height="560" rx="14" fill="#f4f0ff"/><rect x="360" y="120" width="1200" height="560" rx="14" fill="#7fc8ff" opacity=".25"/>`;
  s += `<text x="960" y="430" text-anchor="middle" font-size="120" font-weight="900" fill="#ff7fb0" font-family="Arial Black,sans-serif" opacity=".85">ZAP: THE MOVIE</text>`;
  s += `<rect x="-600" y="860" width="3120" height="500" fill="#4a1c3c"/>`;
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < 9; i++)
      s += `<g transform="translate(${100 + i * 200 + (r % 2) * 100} ${880 + r * 80})"><rect x="-55" y="-70" width="110" height="80" rx="20" fill="#c43a52"/><rect x="-65" y="-30" width="22" height="60" rx="10" fill="#9c2a40"/><rect x="43" y="-30" width="22" height="60" rx="10" fill="#9c2a40"/></g>`;
  s += `<rect x="-600" y="-300" width="3120" height="1600" fill="url(#shadeL)" opacity=".35"/>`;
  return s;
}
function balconySunset(t) {
  let s = skyRect(-600, -300, 3120, 1000, "set", t);
  s += cityLayer(-600, 2520, 800, 200, 520, "#b0577a", "#ffe08a", 4, 0.7);
  s += cityLayer(-600, 2520, 900, 120, 340, "#8a3f78", "#ffe08a", 9, 0.6);
  s += `<rect x="-600" y="900" width="3120" height="500" fill="#c97a5a"/><rect x="-600" y="900" width="3120" height="20" fill="#e0987a"/>`;
  s += `<rect x="-600" y="700" width="3120" height="14" fill="#6a3a50"/>`;
  for (let i = -6; i < 40; i++)
    s += `<rect x="${i * 90}" y="714" width="12" height="190" fill="#6a3a50"/>`;
  return s;
}
function busInterior(t, o = {}) {
  let s = `<rect x="-600" y="-300" width="3120" height="1600" fill="#cfd8ee"/>`;
  s += `<rect x="-600" y="-300" width="3120" height="500" fill="#e9eefc"/>`;
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 400;
    s += `<rect x="${x}" y="200" width="340" height="280" rx="18" fill="#9fd0ff"/>`;
    const sky = o.dawn ? "#ffb98a" : "#162040";
    s += `<rect x="${x + 10}" y="210" width="320" height="260" rx="12" fill="${sky}"/>`;
    s += `<g transform="translate(${((t * (o.dawn ? 80 : 160)) % 400) * -1 + x + 200} 0)"><rect x="0" y="330" width="40" height="140" fill="#000" opacity=".2"/></g>`;
  }
  s += `<rect x="-600" y="700" width="3120" height="600" fill="#6a6f8a"/><rect x="-600" y="700" width="3120" height="16" fill="#4a4f6a"/>`;
  for (let i = 0; i < 6; i++)
    s += `<g transform="translate(${100 + i * 330} 760)"><rect x="-90" y="-180" width="180" height="150" rx="30" fill="#ff8a5a"/><rect x="-100" y="-60" width="200" height="70" rx="22" fill="#ff7a4a"/></g>`;
  return s;
}
function calendar(x, y, p = 1, big = 1) {
  let s = `<g transform="translate(${x} ${y}) scale(${F2(p)})"><rect x="-330" y="-260" width="660" height="520" rx="24" fill="#fff"/><rect x="-330" y="-260" width="660" height="90" rx="24" fill="#ff4a5a"/><text x="0" y="-198" text-anchor="middle" font-size="54" font-weight="900" fill="#fff" font-family="Arial Black,sans-serif">THIS WEEK</text>`;
  const days = ["MON", "TUE", "WED", "THU", "FRI"];
  const ev = [
    "7 AM  PRESIDENT",
    "9 AM  10,000 AUTOGRAPHS",
    "12  HAIRCUT",
    "3 PM  SPEECH",
    "6 PM  SMILE FOR CAMERAS",
  ];
  days.forEach((d, i) => {
    s += `<rect x="-300" y="${-150 + i * 78}" width="600" height="64" rx="12" fill="${i % 2 ? "#eef2ff" : "#fff3d8"}"/><text x="-280" y="${-108 + i * 78}" font-size="28" font-weight="900" fill="#c0203a" font-family="Arial Black,sans-serif">${d}</text><text x="-170" y="${-108 + i * 78}" font-size="26" font-weight="800" fill="#2a2050" font-family="Arial,sans-serif">${ev[i]}</text>`;
  });
  return s + `</g>`;
}
function letterPile(x, y, s = 1, n = 60, seed = 4) {
  let o = `<g transform="translate(${x} ${y}) scale(${s})">`;
  for (let i = 0; i < n; i++) {
    const k = i / n,
      w = 560 * (1 - k * 0.8),
      px = (rnd(i + seed) - 0.5) * w,
      py = -k * 420 - rnd(i + 2) * 30;
    o += `<g transform="translate(${fx(px)} ${fx(py)}) rotate(${fx((rnd(i + 7) - 0.5) * 50)})"><rect x="-44" y="-28" width="88" height="56" rx="5" fill="${["#fff", "#ffe9f0", "#e8f2ff"][i % 3]}" stroke="#d8c8d8" stroke-width="2"/><path d="M-44 -28 L0 6 L44 -28" stroke="#d8c8d8" stroke-width="3" fill="none"/><path d="M0 -4 c-8 -10 -20 0 -10 10 l10 8 l10 -8 c10 -10 -2 -20 -10 -10z" fill="#ff5a8a" transform="scale(.55) translate(0 18)"/></g>`;
  }
  return o + `</g>`;
}
function statue(x, y, s = 1, t = 0) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-80" width="180" height="80" rx="8" fill="#cfcfe0"/><rect x="-70" y="-70" width="140" height="10" fill="#aaaac0"/><circle cx="0" cy="-330" r="44" fill="#d9d9e8"/><rect x="-48" y="-290" width="96" height="190" rx="30" fill="#d9d9e8"/><rect x="-100" y="-280" width="30" height="110" rx="14" fill="#d9d9e8" transform="rotate(14 -85 -280)"/><rect x="70" y="-280" width="30" height="110" rx="14" fill="#d9d9e8" transform="rotate(-30 85 -280)"/><path d="M-14 -372 l10 -26 l8 22 l8 -22 l10 26z" fill="#ffd21f"/><rect x="-60" y="-110" width="120" height="30" rx="6" fill="#ffd21f"/><text x="0" y="-88" text-anchor="middle" font-size="22" font-weight="900" fill="#7a5a00" font-family="Arial Black,sans-serif">ZAP</text></g>`;
}
function billboard(x, y, w, h, txt = "ZAP", col = "#ffd21f") {
  return `<g transform="translate(${x} ${y})"><rect x="${w / 2 - 14}" y="${h}" width="28" height="400" fill="#555"/><rect x="0" y="0" width="${w}" height="${h}" rx="14" fill="#2a2050"/><rect x="10" y="10" width="${w - 20}" height="${h - 20}" rx="10" fill="${col}"/><circle cx="${w * 0.28}" cy="${h * 0.5}" r="${h * 0.3}" fill="#111"/><circle cx="${w * 0.24}" cy="${h * 0.46}" r="${h * 0.075}" fill="#fff"/><circle cx="${w * 0.32}" cy="${h * 0.46}" r="${h * 0.075}" fill="#fff"/><path d="M${w * 0.22} ${h * 0.58} q${w * 0.06} ${h * 0.1} ${w * 0.12} 0" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><text x="${w * 0.66}" y="${h * 0.62}" text-anchor="middle" font-size="${h * 0.34}" font-weight="900" fill="#2a2050" font-family="Arial Black,sans-serif">${txt}</text></g>`;
}
function heartsUp(
  t,
  n = 18,
  x0 = 100,
  x1 = 1820,
  y0 = 1100,
  rise = 900,
  seed = 2,
) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const ph = (t * 0.25 + rnd(i + seed)) % 1,
      x = x0 + (x1 - x0) * rnd(i * 2 + seed) + Math.sin(t * 2 + i) * 20,
      y = y0 - ph * rise,
      sc = 0.6 + rnd(i + 5) * 0.9;
    s += `<g transform="translate(${fx(x)} ${fx(y)}) scale(${fx(sc)})" opacity="${fx(Math.min(1, ph * 6) * (1 - ph * 0.6))}"><path d="M0 14 c-30 -22 -30 -52 -8 -52 c10 0 8 10 8 12 c0 -2 -2 -12 8 -12 c22 0 22 30 -8 52z" fill="${["#ff5a8a", "#ff8fb8", "#ff3a6a"][i % 3]}"/></g>`;
  }
  return s;
}
function mapPins(t, pins, o = {}) {
  let s = `<rect x="-600" y="-300" width="3120" height="1600" fill="#cfe9ff"/>`;
  const land = [
    [160, 300, 520, 360],
    [900, 220, 560, 300],
    [1240, 560, 560, 330],
    [300, 700, 380, 240],
    [820, 640, 260, 260],
  ];
  land.forEach(
    ([x, y, w, h], i) =>
      (s += `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="${["#9be37f", "#ffd78a", "#b8e08f", "#ffc7a0", "#a8dca0"][i]}"/>`),
  );
  for (let i = 0; i < 24; i++)
    s += `<line x1="${-600 + i * 140}" y1="-300" x2="${-600 + i * 140}" y2="1300" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
  for (let i = 0; i < 12; i++)
    s += `<line x1="-600" y1="${-300 + i * 140}" x2="2520" y2="${-300 + i * 140}" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
  pins.forEach((p, i) => {
    const k = clamp((t - p.t) / 0.5),
      pulseR = 40 + ((t * 40 + i * 20) % 90);
    if (k <= 0) return;
    s += `<g transform="translate(${p.x} ${p.y}) scale(${F2(back(k))})"><circle r="${fx(pulseR)}" fill="none" stroke="${p.col || "#ff3a5a"}" stroke-width="6" opacity="${fx(1 - (pulseR - 40) / 90)}"/><path d="M0 0 C-50 -60 -50 -110 0 -110 C50 -110 50 -60 0 0Z" fill="${p.col || "#ff3a5a"}" transform="translate(0 -4)"/><circle cx="0" cy="-70" r="16" fill="#fff"/><text x="0" y="20" text-anchor="middle" font-size="34" font-weight="900" fill="#2a2050" font-family="Arial Black,sans-serif">${p.lab || ""}</text></g>`;
  });
  return s;
}
function breakingTV(t, txt, x = 960, y = 520, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-560" y="-330" width="1120" height="680" rx="40" fill="#2a2a40"/><rect x="-520" y="-290" width="1040" height="600" rx="20" fill="#223a6a"/><rect x="-520" y="140" width="1040" height="90" fill="#e11d2a"/><rect x="-520" y="230" width="1040" height="80" fill="#fff"/><text x="-490" y="204" font-size="62" font-weight="900" fill="#fff" font-family="Arial Black,sans-serif">BREAKING NEWS</text><text x="-490" y="288" font-size="40" font-weight="800" fill="#2a2050" font-family="Arial,sans-serif">${txt}</text></g>`;
}
function posterStack(x, y, s = 1) {
  let o = `<g transform="translate(${x} ${y}) scale(${s})">`;
  ["#ff7fb0", "#7fd0ff", "#ffd21f"].forEach((c, i) => {
    o += `<g transform="translate(${(i - 1) * 280} 0) rotate(${(i - 1) * 4})"><rect x="-120" y="-340" width="240" height="340" rx="14" fill="${c}"/><circle cx="0" cy="-200" r="64" fill="#fff" opacity=".85"/><rect x="-80" y="-110" width="160" height="14" rx="7" fill="#fff"/><rect x="-60" y="-80" width="120" height="14" rx="7" fill="#fff" opacity=".7"/></g>`;
  });
  return o + `</g>`;
}
function hillPark(t) {
  return park(t, 0);
}
function night(t) {
  return `<rect x="-600" y="-300" width="3120" height="1600" fill="#0c1230" opacity=".5"/>`;
}
