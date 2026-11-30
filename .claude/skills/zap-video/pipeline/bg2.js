// ===== extra backgrounds & props for v2 =====
// flat bill lying on the ground
const flatBill = (x, y, s, rot) =>
  `<g transform="translate(${f(x)} ${f(y)}) scale(1 0.42)">${bill(0, 0, s, rot)}</g>`;
function scatter(n, x0, x1, y0, y1, seed, s = 0.45) {
  let o = "";
  for (let i = 0; i < n; i++)
    o += flatBill(
      x0 + rnd(i * 3 + seed) * (x1 - x0),
      y0 + rnd(i * 5 + seed + 1) * (y1 - y0),
      s * (0.85 + rnd(i + seed) * 0.3),
      (rnd(i * 7 + seed) - 0.5) * 160,
    );
  return o;
}
// a carpet of money rising from the floor (level in px)
function moneyFloor(level, x0, x1, floorY, t, seed = 1) {
  if (level <= 0) return "";
  let o = `<path d="M${x0} ${floorY} L${x0} ${f(floorY - level)} ${Array.from({ length: 24 }, (_, i) => `L${f(x0 + ((i + 1) / 24) * (x1 - x0))} ${f(floorY - level - (rnd(i + seed) - 0.3) * Math.min(40, level * 0.4))}`).join(" ")} L${x1} ${floorY}Z" fill="url(#pileG)"/>`;
  const n = Math.min(160, 20 + level * 0.9);
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd(i + seed) * (x1 - x0),
      y = floorY - rnd(i * 2 + seed) * level;
    o += bill(x, y, 0.42 + rnd(i + 3) * 0.1, (rnd(i + 5) - 0.5) * 120);
  }
  return o;
}
// wind-blown bills (autumn leaves)
function windBills(t, n, x0, x1, y0, y1, seed = 1, speed = 1) {
  let o = "";
  for (let i = 0; i < n; i++) {
    const p =
      (t * (0.12 + rnd(i + seed) * 0.1) * speed + rnd(i * 3 + seed)) % 1;
    const x = x0 + p * (x1 - x0),
      y = y0 + rnd(i * 5 + seed) * (y1 - y0) + Math.sin(t * 2 + i) * 30;
    o += `<g transform="translate(${f(x)} ${f(y)}) scale(1 ${F2(0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i)))})">${bill(0, 0, 0.4 + rnd(i) * 0.2, t * 140 + i * 40)}</g>`;
  }
  return o;
}
function priceTag(x, y, txt, p = 1, col = "#fff", s = 1) {
  if (p <= 0) return "";
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${F2(back(clamp(p * 2)) * s)}) rotate(-6)"><path d="M-130 -60 H110 L150 0 L110 60 H-130Z" fill="${col}" stroke="#14101f" stroke-width="7"/><circle cx="105" cy="0" r="10" fill="#14101f"/><text x="-15" y="24" text-anchor="middle" ${FONT} font-size="70" fill="#14101f">${txt}</text></g>`;
}
function sign(x, y, txt, w = 520, col = "#fff8e8", tc = "#c0203a") {
  return `<g transform="translate(${x} ${y}) rotate(-3)"><rect x="${-w / 2}" y="-55" width="${w}" height="110" rx="10" fill="${col}" stroke="#14101f" stroke-width="6"/><text y="20" text-anchor="middle" ${FONT} font-size="46" fill="${tc}">${txt}</text></g>`;
}

// ---- classroom ----
function classroom(t) {
  let s = wallpaper("#f3e2c2", "#c89a7a", 0.03);
  s += `<rect x="360" y="170" width="1200" height="420" rx="14" fill="#2f5a3e" stroke="#8a5a3a" stroke-width="22"/>`;
  s += `<text x="500" y="300" ${FONT7} font-size="64" fill="#f4f4e8" opacity=".9">7 × 8 = ?</text><text x="500" y="400" ${FONT7} font-size="52" fill="#f4f4e8" opacity=".8">12 + 30 = 42</text><path d="M1100 250 q80 -60 160 0 t160 0" stroke="#f4f4e8" stroke-width="6" fill="none" opacity=".7"/><rect x="380" y="560" width="300" height="16" fill="#e8e0d0"/>`;
  s += windowFrame(1640, 180, 260, 360, "day", t);
  s += `<g transform="translate(220 280)"><rect x="-80" y="-60" width="160" height="120" rx="6" fill="#ffd21f"/><text y="10" text-anchor="middle" ${FONT} font-size="30" fill="#d6343c">A+</text></g>`;
  s += `<circle cx="1500" cy="110" r="44" fill="#fff8ef" stroke="#2a2a3a" stroke-width="8"/><path d="M1500 110 v-26 M1500 110 l18 8" stroke="#222" stroke-width="5" stroke-linecap="round"/>`;
  s += woodFloor(840, "#c89060", "#6e4448");
  return s;
}
function desks(xs, y, t) {
  return xs
    .map(
      (x) =>
        `<g><rect x="${x - 110}" y="${y - 170}" width="220" height="22" rx="6" fill="#c98a4a"/><rect x="${x - 100}" y="${y - 150}" width="12" height="150" fill="#7a4526"/><rect x="${x + 88}" y="${y - 150}" width="12" height="150" fill="#7a4526"/></g>`,
    )
    .join("");
}

// ---- backyard with pool, trampoline, car, garage ----
function backyard(t, money = 1) {
  let s = skyRect(-600, -300, 3120, 1000, "day", t);
  s += `<rect x="-600" y="560" width="3120" height="300" fill="#ffe0a8"/><path d="M-640 560 L-200 380 L240 560Z" fill="#c0504a"/>`;
  // garage overflowing
  s +=
    `<rect x="-560" y="560" width="600" height="280" fill="#e8d8c0"/><rect x="-520" y="620" width="520" height="220" fill="#7a5a4a"/>` +
    `<g clip-path="url(#gar)"><clipPath id="gar"><rect x="-520" y="620" width="520" height="220"/></clipPath>${moneyFloor(220 * money, -520, 0, 840, t, 4)}</g>`;
  // fence + trees
  for (let i = 0; i < 30; i++)
    s += `<rect x="${60 + i * 80}" y="640" width="60" height="200" rx="8" fill="#f4ead8"/>`;
  for (let i = 0; i < 6; i++)
    s += `<circle cx="${200 + i * 380}" cy="${560 - rnd(i) * 40}" r="${90 + rnd(i + 2) * 40}" fill="#3f8a5a"/>`;
  s += `<rect x="-600" y="840" width="3120" height="500" fill="#5fae5a"/>`;
  for (let i = 0; i < 120; i++)
    s += `<path d="M${f(-600 + rnd(i) * 3120)} ${f(860 + rnd(i + 1) * 200)} l4 -14 l4 14" stroke="#3f8a40" stroke-width="3" fill="none"/>`;
  // pool full of money
  s += `<ellipse cx="1300" cy="990" rx="430" ry="90" fill="#e8f4ff" stroke="#c8dcf0" stroke-width="16"/><ellipse cx="1300" cy="990" rx="400" ry="74" fill="#4fb0e8"/>`;
  s += `<g clip-path="url(#pool)"><clipPath id="pool"><ellipse cx="1300" cy="990" rx="400" ry="74"/></clipPath>${moneyFloor(160 * money, 880, 1720, 1070, t, 9)}</g>`;
  // trampoline
  s += `<ellipse cx="420" cy="900" rx="220" ry="40" fill="#1a1a2a"/><ellipse cx="420" cy="894" rx="190" ry="30" fill="#2f6fe0"/>${[-180, -60, 60, 180].map((d) => `<rect x="${420 + d - 4}" y="900" width="8" height="70" fill="#444"/>`).join("")}`;
  // new car
  s += carIcon(1650, 860, 1.4, "#ff3a5a");
  return s;
}

// ---- porch at sunset ----
function porch(t) {
  let s = skyRect(-600, -300, 3120, 1000, "set", t);
  s += cityLayer(-600, 2520, 640, 120, 320, "#7a3a6e", "#ffe08a", 7, 0.6);
  s += `<rect x="-600" y="480" width="1500" height="420" fill="#f2c48a"/><rect x="-600" y="470" width="1500" height="24" fill="#b06a4a"/>`;
  s += `<rect x="100" y="560" width="160" height="300" rx="8" fill="#7a4a28"/><rect x="430" y="560" width="230" height="170" rx="6" fill="#ffe08a" opacity=".9"/><rect x="430" y="560" width="230" height="170" rx="6" fill="none" stroke="#fff4e6" stroke-width="10"/>`;
  for (const x of [-100, 820])
    s += `<rect x="${x}" y="480" width="30" height="400" fill="#f4ead8"/>`;
  s += `<rect x="-600" y="860" width="1550" height="40" fill="#a86a3a"/><rect x="-600" y="900" width="1550" height="400" fill="#8a5430"/>`;
  for (let i = 0; i < 16; i++)
    s += `<rect x="${-600 + i * 100}" y="900" width="3" height="300" fill="#6a3a20" opacity=".5"/>`;
  for (let i = 0; i < 14; i++)
    s += `<rect x="${-560 + i * 110}" y="780" width="16" height="80" fill="#f4ead8"/>`;
  s += `<rect x="-600" y="770" width="1550" height="16" fill="#f4ead8"/>`;
  // steps + street
  s += `<rect x="950" y="900" width="1570" height="400" fill="#7a5a6a"/><rect x="950" y="880" width="200" height="24" fill="#c09070"/><rect x="950" y="920" width="240" height="24" fill="#b08060"/>`;
  // bench
  s += `<rect x="200" y="760" width="520" height="24" rx="8" fill="#8a5a3a"/><rect x="200" y="690" width="520" height="20" rx="8" fill="#8a5a3a"/><rect x="220" y="784" width="14" height="90" fill="#5a3a20"/><rect x="690" y="784" width="14" height="90" fill="#5a3a20"/>`;
  return s;
}

// ---- year-50 city street ----
function oldStreet(t) {
  let s = street(t, "set");
  s += `<rect x="-600" y="-300" width="3120" height="1600" fill="#5a3a7a" opacity=".12"/>`;
  s += scatter(70, -500, 2400, 830, 1100, 11, 0.5);
  return s;
}

// ---- 1923 sepia props ----
function wheelbarrow(x, y, s = 1) {
  let o = `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-160 -60 L140 -60 L110 30 L-130 30Z" fill="#6a4a2a"/><circle cx="-40" cy="60" r="44" fill="#3a2a1a"/><circle cx="-40" cy="60" r="14" fill="#8a7a6a"/><path d="M140 -50 L260 -10 M140 -20 L260 20" stroke="#4a3a2a" stroke-width="12" stroke-linecap="round"/>`;
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < 6 - r; i++)
      o += `<rect x="${-140 + i * 48 + r * 24}" y="${-90 - r * 26}" width="46" height="26" rx="4" fill="#c8c0a0" stroke="#6a6040" stroke-width="2"/>`;
  return o + `</g>`;
}
function cashWall(x, y, w, h) {
  let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#d8d0b0"/>`;
  for (let yy = y; yy < y + h; yy += 50)
    for (let xx = x + ((yy / 50) % 2) * 50; xx < x + w; xx += 110)
      o += `<rect x="${xx}" y="${yy}" width="104" height="46" fill="#e8e0c0" stroke="#9a9070" stroke-width="2"/><circle cx="${xx + 52}" cy="${yy + 23}" r="12" fill="none" stroke="#9a9070" stroke-width="2"/>`;
  return o;
}
