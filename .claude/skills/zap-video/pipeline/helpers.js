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
