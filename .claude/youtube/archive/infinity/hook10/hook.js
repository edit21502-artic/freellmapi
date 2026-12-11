// 10 s hook in the competitor's look: cozy host -> push into TV -> POV tray -> frozen punch -> pull back
const VO = 0.6; // voice starts at 0.6 s
const wordT = (re, n = 0) => {
  let c = 0;
  for (const w of WORDS)
    if (re.test(w[0])) {
      if (c === n) return w[1] + VO;
      c++;
    }
  return 0;
};
const mouth = (t) => {
  const i = Math.floor((t - VO) * 100);
  return i >= 0 && i < ENV.length ? Math.min(1, ENV[i] * 2.4) : 0;
};
const shake = (t, a) => Math.sin(t * 91) * a;
// ---------- shared gradients / filters ----------
function defs2() {
  return `${headDefs()}
  <radialGradient id="hdWarm" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffead2"/><stop offset=".55" stop-color="#f6c597"/><stop offset="1" stop-color="#cf8a5a"/></radialGradient>
  <radialGradient id="hdWarmW" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffeedd"/><stop offset="1" stop-color="#f0bf92"/></radialGradient>
  <radialGradient id="hdCool" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f4f3ff"/><stop offset=".6" stop-color="#dcdaee"/><stop offset="1" stop-color="#a9a7c4"/></radialGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".45" stop-color="#f6c842"/><stop offset="1" stop-color="#b9780f"/></linearGradient>
  <linearGradient id="bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a3a22"/><stop offset=".55" stop-color="#b8672f"/><stop offset="1" stop-color="#6a301d"/></linearGradient>
  <linearGradient id="blk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c36a38"/><stop offset="1" stop-color="#7c3520"/></linearGradient>
  <linearGradient id="pil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6b184"/><stop offset="1" stop-color="#b47a4e"/></linearGradient>
  <linearGradient id="curt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#16261d"/><stop offset=".3" stop-color="#31503c"/><stop offset=".55" stop-color="#15241b"/><stop offset=".8" stop-color="#2f4b39"/><stop offset="1" stop-color="#101c15"/></linearGradient>
  <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171d4a"/><stop offset="1" stop-color="#3b3f8c"/></linearGradient>
  <radialGradient id="lampG"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".85"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
  <filter id="b3"><feGaussianBlur stdDeviation="3"/></filter><filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="b10"><feGaussianBlur stdDeviation="10"/></filter><filter id="b18"><feGaussianBlur stdDeviation="18"/></filter>
  <filter id="rim" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feFlood flood-color="#ffd9a8" flood-opacity=".5"/><feComposite in2="d" operator="in" result="c"/><feGaussianBlur in="c" stdDeviation="5" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
}
// puppet wrapper: warm/cool head tint
function pup(o, t) {
  const r = puppet(o, t);
  if (o.tint) {
    r.svg = r.svg
      .split("url(#hd)")
      .join(`url(#${o.tint})`)
      .split("url(#hdW)")
      .join(`url(#${o.tint}W)`);
  }
  return r;
}
function goldText(x, y, txt, size, p, rot = 0, extra = "") {
  if (p <= 0) return "";
  const sc = back(cl(p * 2.2));
  return `<g transform="translate(${F(x)} ${F(y)}) rotate(${rot}) scale(${F(sc)})" opacity="${F(cl(p * 6) * cl((2.2 - p) * 3))}" ${extra}><text text-anchor="middle" ${FONT} font-size="${size}" fill="#3a2200" stroke="#3a2200" stroke-width="${F(size * 0.2)}" stroke-linejoin="round" dy="6">${txt}</text><text text-anchor="middle" ${FONT} font-size="${size}" fill="url(#gold)" stroke="#6a4200" stroke-width="${F(size * 0.06)}" stroke-linejoin="round" filter="url(#glow)">${txt}</text></g>`;
}
function ring(cx, cy, rx, ry, t, p, front, txt) {
  if (p <= 0) return "";
  const sc = back(cl(p)),
    id = (front ? "rf" : "rb") + Math.round(cx) + Math.round(cy);
  const d = front
    ? `M${cx - rx} ${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`
    : `M${cx + rx} ${cy} A${rx} ${ry} 0 0 0 ${cx - rx} ${cy}`;
  const off = ((t * 7) % 50).toFixed(1);
  return `<g transform="translate(${cx} ${cy}) scale(${F(sc)}) translate(${-cx} ${-cy})" opacity="${F(cl(p * 3) * (front ? 1 : 0.5))}"><path id="${id}" d="${d}" fill="none"/>${front ? `<text ${FONT} font-size="38" fill="url(#gold)" stroke="#6a4200" stroke-width="2" letter-spacing="4" filter="url(#glow)"><textPath href="#${id}" startOffset="${off}%">${txt} · ${txt} · ${txt} · ${txt} ·</textPath></text>` : `<path d="${d}" stroke="#ffcf5a" stroke-width="4" fill="none" opacity=".6" stroke-dasharray="6 14"/>`}</g>`;
}
function motes(t, n = 28, col = "#ffe2b0") {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = ((i * 211 + t * (8 + (i % 5) * 4)) % 2100) - 100,
      y = (i * 97 + 40 * Math.sin(t * 0.7 + i)) % 1100;
    s += `<circle cx="${F(x)}" cy="${F(y)}" r="${1.5 + (i % 4)}" fill="${col}" opacity="${F(0.25 + 0.3 * Math.abs(Math.sin(t * 1.3 + i)))}"/>`;
  }
  return s;
}
// ---------- sets ----------
function bedroom(t) {
  let b = `<rect x="-700" y="-400" width="3320" height="1700" fill="url(#bw)"/>`;
  for (let i = 0; i < 12; i++)
    b += `<rect x="${-600 + i * 270}" y="-400" width="3" height="1700" fill="#000" opacity=".06"/>`;
  // headboard
  b += `<path d="M250 1000 V520 Q250 440 330 440 H1480 Q1560 440 1560 520 V1000Z" fill="#6d3517" stroke="#2a130a" stroke-width="5"/>`;
  for (let i = 0; i < 5; i++)
    b += `<rect x="${300 + i * 250}" y="500" width="200" height="440" rx="14" fill="#7c4020" stroke="#2a130a" stroke-width="3" opacity=".8"/>`;
  // pillows
  b += `<rect x="330" y="540" width="560" height="380" rx="150" fill="url(#pil)" stroke="#3a1a10" stroke-width="5"/><rect x="900" y="590" width="520" height="340" rx="140" fill="url(#pil)" stroke="#3a1a10" stroke-width="5"/><path d="M420 640 Q620 580 820 650" stroke="#8a5632" stroke-width="8" fill="none" opacity=".5"/>`;
  // window + curtains (right)
  b += `<rect x="1530" y="40" width="330" height="640" rx="10" fill="url(#win)" stroke="#1c0e08" stroke-width="8"/><path d="M1695 40 V680 M1530 360 H1860" stroke="#1c0e08" stroke-width="8"/>`;
  b += `<rect x="1380" y="0" width="170" height="800" fill="url(#curt)" stroke="#0c1610" stroke-width="4"/><rect x="1840" y="0" width="200" height="800" fill="url(#curt)" stroke="#0c1610" stroke-width="4"/>`;
  // nightstand + lamp
  b += `<rect x="1290" y="800" width="500" height="320" fill="#5a2c18" stroke="#2a130a" stroke-width="5"/><rect x="1310" y="830" width="460" height="14" fill="#2a130a" opacity=".4"/>`;
  b += `<circle cx="1470" cy="640" r="330" fill="url(#lampG)"/>`;
  b += `<g transform="translate(1470 800)"><rect x="-26" y="-130" width="52" height="130" rx="20" fill="#2f6a4a" stroke="#14301f" stroke-width="5"/><path d="M-86 -130 L-58 -270 H58 L86 -130Z" fill="#ffb55a" stroke="#6a3a10" stroke-width="5"/><path d="M-70 -140 L-48 -260" stroke="#ffe0a0" stroke-width="10" opacity=".6"/></g>`;
  b += `<g transform="translate(1640 800)"><rect x="-70" y="-26" width="140" height="26" fill="#a2433a" stroke="#2a130a" stroke-width="4"/><rect x="-62" y="-52" width="124" height="26" fill="#3a5aa0" stroke="#2a130a" stroke-width="4"/><rect x="-48" y="-78" width="100" height="26" fill="#d9b25a" stroke="#2a130a" stroke-width="4"/><rect x="-20" y="-132" width="46" height="54" rx="8" fill="#eee2cc" stroke="#2a130a" stroke-width="4"/></g>`;
  // string lights
  let sl = `<path d="M-100 30 Q300 130 700 50 T1500 60 T2100 40" stroke="#1c0e08" stroke-width="4" fill="none"/>`;
  for (let i = 0; i < 22; i++) {
    const x = -60 + i * 100,
      y = 56 + 26 * Math.sin(i * 0.62) + (i % 2) * 10;
    sl += `<circle cx="${x}" cy="${F(y + 14)}" r="46" fill="#ffd27a" opacity="${F(0.16 + 0.07 * Math.sin(t * 2 + i))}"/><circle cx="${x}" cy="${F(y + 14)}" r="9" fill="#fff0c0" stroke="#7a4a10" stroke-width="2"/>`;
  }
  // bokeh snow in window
  let bk = "";
  for (let i = 0; i < 16; i++) {
    const x = 1550 + ((i * 53) % 300),
      y = (i * 91 + t * (14 + (i % 4) * 5)) % 700;
    bk += `<circle cx="${x}" cy="${F(y)}" r="${14 + (i % 4) * 8}" fill="${["#ff8fa8", "#9fc0ff", "#fff", "#ffd27a"][i % 4]}" opacity=".35"/>`;
  }
  let s = `<g filter="url(#b6)">${b}</g><g filter="url(#b10)">${bk}</g><g filter="url(#b3)">${sl}</g>`;
  // blanket foreground (sharp)
  s += `<path d="M-200 1120 L-200 900 Q250 800 700 880 Q1050 940 1380 860 Q1800 790 2100 880 L2100 1120Z" fill="url(#blk)" stroke="#3a1a10" stroke-width="6"/><path d="M200 900 Q300 1000 260 1100 M760 890 Q860 1000 820 1100 M1250 880 Q1330 1000 1290 1100" stroke="#5a2412" stroke-width="10" fill="none" opacity=".6"/><path d="M-100 930 Q300 850 700 920" stroke="#ffb27a" stroke-width="8" fill="none" opacity=".3"/>`;
  s += `<rect x="-700" y="-400" width="3320" height="1700" fill="#ff9a3a" opacity=".1" style="mix-blend-mode:screen"/>`;
  return s;
}
function cafeteria(t, frz) {
  const VX = 1000,
    VY = 470,
    Fp = 900,
    H = 800,
    ft = frz ? frz : t;
  const px = (X, Z) => VX + (X / Z) * Fp,
    py = (Y, Z) => VY + ((H - Y) / Z) * Fp;
  let s = `<rect x="-700" y="-400" width="3320" height="1800" fill="#6c6288"/>`;
  s += `<path d="M-700 -400 H2620 V${VY - 190} L${VX + 380} ${VY - 190} H${VX - 380} L-700 ${VY - 90}Z" fill="#7a6f98"/>`;
  for (let i = 0; i < 5; i++) {
    const k = i / 5,
      w = lerp(560, 140, k),
      y = lerp(40, VY - 170, Math.pow(k, 0.8));
    s += `<rect x="${F(VX - w)}" y="${F(y)}" width="${F(2 * w)}" height="${F(lerp(34, 10, k))}" rx="6" fill="#f2eef8" opacity=".9" stroke="#1d1826" stroke-width="2"/>`;
  }
  // back wall + counter
  s += `<rect x="${VX - 380}" y="${VY - 190}" width="760" height="420" fill="#8a7fa8" stroke="#1d1826" stroke-width="3"/><rect x="${VX - 330}" y="${VY - 150}" width="320" height="110" rx="8" fill="#2a2a38" stroke="#1d1826" stroke-width="4"/><text x="${VX - 170}" y="${VY - 105}" text-anchor="middle" ${FONT} font-size="26" fill="#e8e6d0" opacity=".85">TODAY: MYSTERY STEW</text><path d="M${VX - 300} ${VY - 70} h250" stroke="#e8e6d0" stroke-width="3" opacity=".5"/>`;
  s += `<rect x="${VX - 360}" y="${VY + 10}" width="720" height="130" fill="#b9b2cc" stroke="#1d1826" stroke-width="3"/>`;
  for (let i = 0; i < 6; i++)
    s += `<rect x="${VX - 340 + i * 118}" y="${VY + 24}" width="104" height="44" rx="6" fill="${["#e0a040", "#a0c860", "#d0604a", "#e8d080", "#8ab0e0", "#c88a60"][i]}" stroke="#1d1826" stroke-width="3"/>`;
  s += `<path d="M${VX - 360} ${VY - 10} L${VX - 330} ${VY - 60} H${VX + 330} L${VX + 360} ${VY - 10}Z" fill="#cfe8ff" opacity=".25" stroke="#e8f4ff" stroke-width="2"/>`;
  // left wall windows + light
  s += `<path d="M-700 -400 L${VX - 380} ${VY - 190} V${VY + 230} L-700 1400Z" fill="#7a7096"/>`;
  for (let i = 0; i < 5; i++) {
    const k0 = 0.05 + i * 0.19,
      x0 = lerp(-120, VX - 380, Math.pow(k0, 0.8)),
      x1 = lerp(-120, VX - 380, Math.pow(k0 + 0.13, 0.8));
    const y0a = lerp(80, VY - 120, Math.pow(k0, 0.8)),
      y1a = lerp(80, VY - 120, Math.pow(k0 + 0.13, 0.8)),
      y0b = lerp(640, VY + 100, Math.pow(k0, 0.8)),
      y1b = lerp(640, VY + 100, Math.pow(k0 + 0.13, 0.8));
    s += `<path d="M${F(x0)} ${F(y0a)} L${F(x1)} ${F(y1a)} V${F(y1b)} L${F(x0)} ${F(y0b)}Z" fill="#d6e4ff" stroke="#1d1826" stroke-width="3"/>`;
  }
  s += `<path d="M-100 100 L420 560 L1180 1100 L420 1100Z" fill="#fff0d0" opacity=".13"/><path d="M-100 360 L420 640 L900 1100 L300 1100Z" fill="#fff0d0" opacity=".1"/>`;
  // right wall
  s += `<path d="M2620 -400 L${VX + 380} ${VY - 190} V${VY + 230} L2620 1400Z" fill="#82789e"/>`;
  s += `<path d="M${F(lerp(2300, VX + 380, 0.3))} 240 l-120 40 v260 l120 -30Z" fill="#e8b45a" stroke="#1d1826" stroke-width="3"/>`;
  // floor
  s += `<path d="M-700 1400 L${VX - 380} ${VY + 230} H${VX + 380} L2620 1400Z" fill="#574e72"/>`;
  for (let i = -10; i <= 10; i++)
    s += `<path d="M${VX + i * 50} ${VY + 230} L${VX + i * 360} 1400" stroke="#1d1826" stroke-width="1.5" opacity=".35"/>`;
  for (let k = 1; k < 8; k++)
    s += `<path d="M-700 ${F(VY + 230 + Math.pow(k / 8, 1.9) * 700)} H2620" stroke="#1d1826" stroke-width="1.5" opacity=".3"/>`;
  // long tables running to the back
  for (const sd of [-1, 1])
    for (const [x0, x1] of [
      [560, 1100],
      [1400, 1960],
    ]) {
      const X0 = sd * x0,
        X1 = sd * x1,
        Za = 900,
        Zb = 5200;
      s += `<path d="M${F(px(X0, Za))} ${F(py(450, Za))} L${F(px(X1, Za))} ${F(py(450, Za))} L${F(px(X1, Zb))} ${F(py(450, Zb))} L${F(px(X0, Zb))} ${F(py(450, Zb))}Z" fill="#d9d4e6" stroke="#1d1826" stroke-width="3"/>`;
      s += `<path d="M${F(px(X0, Za))} ${F(py(450, Za))} V${F(py(0, Za))} M${F(px(X1, Za))} ${F(py(450, Za))} V${F(py(0, Za))}" stroke="#1d1826" stroke-width="6"/>`;
      const bn = X0 + (sd > 0 ? -90 : 90);
      s += `<path d="M${F(px(bn - 50, Za))} ${F(py(280, Za))} L${F(px(bn + 50, Za))} ${F(py(280, Za))} L${F(px(bn + 50, Zb))} ${F(py(280, Zb))} L${F(px(bn - 50, Zb))} ${F(py(280, Zb))}Z" fill="#9a90b8" stroke="#1d1826" stroke-width="2"/>`;
      for (let q = 0; q < 6; q++) {
        const Z = 1400 + q * 520,
          X = (X0 + X1) / 2 + (q % 2 ? 90 : -90) * sd;
        s += `<rect x="${F(px(X - 90, Z))}" y="${F(py(470, Z) - 4)}" width="${F((180 / Z) * Fp)}" height="${F((14 / Z) * Fp * 3)}" rx="3" fill="${["#e0a040", "#6aa0d8", "#d0604a", "#8ac870"][q % 4]}" stroke="#1d1826" stroke-width="2"/>`;
      }
    }
  // seated kids (blurred silhouettes)
  let kids = "";
  for (let i = 0; i < 10; i++) {
    const sd = i % 2 ? 1 : -1,
      Z = 1700 + Math.floor(i / 2) * 650,
      X = sd * (820 + (i % 3) * 190),
      hx = px(X, Z),
      hy = py(760, Z),
      r = (110 / Z) * Fp * 1.1;
    kids += `<g transform="translate(${F(hx)} ${F(hy)})"><path d="M${-r} ${F(r * 2.4)} Q${-r * 0.9} ${F(r * 0.9)} 0 ${F(r * 0.9)} Q${r * 0.9} ${F(r * 0.9)} ${r} ${F(r * 2.4)}Z" fill="${["#7a8a6a", "#a06a5a", "#5a6a9a", "#a08a4a", "#8a5a8a"][i % 5]}" stroke="#1d1826" stroke-width="3"/><circle r="${F(r)}" fill="url(#hdCool)" stroke="#1d1826" stroke-width="3"/><circle cx="${F(-r * 0.3)}" cy="${F(-r * 0.05)}" r="${F(r * 0.08)}" fill="#1d1826"/><circle cx="${F(r * 0.3)}" cy="${F(-r * 0.05)}" r="${F(r * 0.08)}" fill="#1d1826"/></g>`;
  }
  s = `<g>${s}</g>`;
  return `<g filter="url(#b3)">${s}${kids}</g>`;
}
// ---------- props ----------
function tray(x, y, sc = 1, rot = 0) {
  return `<g transform="translate(${F(x)} ${F(y)}) rotate(${rot}) scale(${sc})"><path d="M-170 -24 L170 -24 L148 28 L-148 28Z" fill="#6a8ad0" stroke="#1d1826" stroke-width="6" stroke-linejoin="round"/><path d="M-150 -14 H150" stroke="#9ab4ec" stroke-width="6" opacity=".7"/><rect x="-136" y="-70" width="112" height="46" rx="12" fill="#e6b45a" stroke="#1d1826" stroke-width="5"/><path d="M-136 -52 H-24" stroke="#7aa850" stroke-width="10"/><circle cx="30" cy="-52" r="28" fill="#d84a3a" stroke="#1d1826" stroke-width="5"/><path d="M30 -80 q12 -14 22 -10" stroke="#3a7a2a" stroke-width="6" fill="none"/><rect x="82" y="-92" width="42" height="70" rx="6" fill="#f4f0ec" stroke="#1d1826" stroke-width="5"/><path d="M82 -68 H124" stroke="#4a78c8" stroke-width="12"/></g>`;
}
function floaters(t, p) {
  // food hanging in mid-air after the freeze (p = 0..1 how far they've flown)
  const it = [
    ["apple", 520, 300],
    ["milk", 700, 220],
    ["pizza", 1180, 260],
    ["tray", 1380, 360],
    ["peas", 880, 180],
    ["apple", 1560, 520],
    ["milk", 380, 520],
    ["pizza", 1020, 120],
    ["peas", 600, 430],
  ];
  let s = "";
  it.forEach(([k, x, y], i) => {
    const bx = lerp(960, x, eo(p)),
      by = lerp(760, y, eo(p)) + Math.sin(t * 1.4 + i) * 6,
      rot = Math.sin(t * 0.8 + i) * 18 + i * 25;
    let g = "";
    if (k === "apple")
      g = `<circle r="34" fill="#d84a3a" stroke="#1d1826" stroke-width="5"/><path d="M0 -34 q10 -16 22 -12" stroke="#3a7a2a" stroke-width="6" fill="none"/>`;
    else if (k === "milk")
      g = `<rect x="-22" y="-40" width="44" height="80" rx="6" fill="#f4f0ec" stroke="#1d1826" stroke-width="5"/><path d="M-22 -10 H22" stroke="#4a78c8" stroke-width="16"/>`;
    else if (k === "pizza")
      g = `<path d="M-44 -30 L44 -30 L0 46Z" fill="#e6a84a" stroke="#1d1826" stroke-width="5" stroke-linejoin="round"/><circle cx="-12" cy="-8" r="8" fill="#c8402a"/><circle cx="14" cy="-6" r="8" fill="#c8402a"/>`;
    else if (k === "tray")
      g = `<rect x="-90" y="-14" width="180" height="28" rx="8" fill="#6a8ad0" stroke="#1d1826" stroke-width="5"/>`;
    else
      g = `<circle cx="-14" r="9" fill="#7aa850" stroke="#1d1826" stroke-width="3"/><circle cx="10" cy="-8" r="9" fill="#7aa850" stroke="#1d1826" stroke-width="3"/><circle cx="6" cy="14" r="9" fill="#7aa850" stroke="#1d1826" stroke-width="3"/>`;
    s += `<g transform="translate(${F(bx)} ${F(by)}) rotate(${F(rot)})" filter="url(#glowS2)">${g}</g><ellipse cx="${F(bx)}" cy="${F(by)}" rx="${F(60 + 12 * Math.sin(t * 2 + i))}" ry="${F(18)}" fill="none" stroke="#a8ecff" stroke-width="2.5" opacity="${F(0.5 * eo(p))}"/>`;
  });
  return s;
}
// ---------- characters ----------
const HZ = {
  top: "#3c7f80",
  pants: "#2c3550",
  shoe: "#e6c23a",
  zap: true,
  seed: 1,
};
const HB = {
  top: "#8c3c46",
  pants: "#3a3040",
  shoe: "#2a2a2a",
  cap: "#2f4c8c",
  jacket: true,
  wide: 1.35,
  seed: 2,
};
// ---------- shots ----------
const SUBT = [
  [0.6, 1.9, "Hey, get comfy."],
  [2.0, 4.5, "Tonight, what if nobody\ncould ever touch you?"],
  [4.7, 7.6, "Monday. Lunch. The biggest\nkid in school swings."],
  [7.7, 8.6, "Not today."],
];
function subs(t) {
  const c = SUBT.find((q) => t >= q[0] && t <= q[1]);
  if (!c) return "";
  const ln = c[2].split("\n");
  return ln
    .map(
      (l, i) =>
        `<text x="960" y="${966 + i * 46 - (ln.length - 1) * 23}" text-anchor="middle" font-family="Inter, Arial" font-weight="500" font-size="42" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke">${l}</text>`,
    )
    .join("");
}
const FRZ = 7.5; // freeze moment
function world(t) {
  let w = "",
    cam = [960, 540, 1],
    over = "",
    sh = 0,
    fl = 0,
    fade = 0,
    ptint = "";
  const blink = (sd) => blinkAt(t, sd);
  if (t < 4.4) {
    // ===== A: host in bed =====
    const lt = t,
      wave = t > 0.55 && t < 1.8,
      gest = t > 1.9;
    const aR = wave
      ? [2.7 + 0.35 * Math.sin(t * 9), 0.3]
      : t < 3.2
        ? [2.85, 0.12]
        : [2.2 + 0.1 * Math.sin(t * 3), 0.9];
    const aL = t > 3.0 ? [-2.0 - 0.08 * Math.sin(t * 3), -0.8] : [-0.35, -0.5];
    w += bedroom(t);
    w += pup(
      Object.assign({}, HZ, {
        tint: "hdWarm",
        x: 780,
        y: 1230,
        s: 1.45,
        dir: 1,
        expr: gest ? "smug" : "calm",
        talk: mouth(t),
        browUp: gest ? 1 : 0,
        look: 0.3,
        armR: aR,
        armL: aL,
        blink: blink(1),
      }),
      t,
    ).svg;
    w += `<path d="M-200 1120 L-200 960 Q250 880 700 940 Q1050 1000 1380 930 Q1800 870 2100 940 L2100 1120Z" fill="url(#blk)" stroke="#3a1a10" stroke-width="6"/><path d="M200 975 Q300 1040 260 1110 M760 965 Q860 1040 820 1110 M1250 955 Q1330 1040 1290 1110" stroke="#5a2412" stroke-width="10" fill="none" opacity=".6"/>`;
    w += motes(t);
    const k = eio(lt / 4.4);
    cam = [lerp(960, 900, k), lerp(540, 560, k), lerp(1.0, 1.2, k)];
    if (t < 0.6) {
      fade = 1 - t / 0.6;
      over += `<g opacity="${F(0.5 * (1 - t / 0.6))}"><path d="M200 0 L700 0 L400 1080 L-100 1080Z" fill="#fff" opacity=".5"/><circle cx="1300" cy="300" r="120" fill="#ffe8c0"/><circle cx="500" cy="700" r="80" fill="#ffd0e0"/></g>`;
    }
  } else if (t < 5.0) {
    // ===== B: push into the TV =====
    const lt = (t - 4.4) / 0.6,
      e = lt * lt * lt;
    const tvw = 520,
      tvx = 700,
      tvy = 380,
      tvh = (tvw * 9) / 16;
    let r = `<rect x="-700" y="-400" width="3320" height="1700" fill="#1c1018"/><rect x="-700" y="-400" width="3320" height="1700" fill="#2a1822" opacity=".7"/>`;
    // shelves w/ plants + candles (blurred)
    let sh1 = `<rect x="80" y="330" width="460" height="16" fill="#4a2a1a"/><rect x="1380" y="400" width="460" height="16" fill="#4a2a1a"/>`;
    for (let i = 0; i < 5; i++)
      sh1 += `<g transform="translate(${130 + i * 90} 330)"><rect x="-24" y="-44" width="48" height="44" rx="8" fill="#6a3a24"/><path d="M0 -44 q-30 -50 -44 -30 M0 -44 q30 -60 44 -34 M0 -44 q0 -70 6 -80" stroke="#3a7a4a" stroke-width="14" fill="none" stroke-linecap="round"/></g>`;
    for (let i = 0; i < 4; i++)
      sh1 += `<rect x="${1420 + i * 100}" y="${360}" width="26" height="40" fill="#e8d8b8"/><circle cx="${1433 + i * 100}" cy="340" r="${44 + 6 * Math.sin(t * 6 + i)}" fill="#ffd27a" opacity=".3"/><circle cx="${1433 + i * 100}" cy="346" r="6" fill="#fff0b0"/>`;
    r += `<g filter="url(#b10)">${sh1}</g>`;
    r += `<ellipse cx="${tvx + tvw / 2}" cy="${tvy + tvh / 2}" rx="520" ry="330" fill="#9ab4ff" opacity=".12" filter="url(#b18)"/>`;
    r += `<rect x="${tvx - 140}" y="${tvy + tvh + 26}" width="${tvw + 280}" height="230" fill="#5a2c18" stroke="#2a130a" stroke-width="5"/><rect x="${tvx - 12}" y="${tvy + tvh}" width="${tvw + 24}" height="26" fill="#2a2a32"/>`;
    r += `<rect x="${tvx - 14}" y="${tvy - 14}" width="${tvw + 28}" height="${tvh + 28}" rx="10" fill="#101014" stroke="#000" stroke-width="4"/>`;
    r += `<g transform="translate(${tvx} ${tvy}) scale(${tvw / 1920})"><clipPath id="tvc"><rect width="1920" height="1080"/></clipPath><g clip-path="url(#tvc)">${cafeteria(0, 0.01)}${pup(Object.assign({}, HZ, { x: 700, y: 980, s: 1.0, dir: 1, expr: "calm" }), 0).svg}${pup(Object.assign({}, HB, { x: 1300, y: 990, s: 1.1, dir: -1, expr: "angry", armR: [-0.3, -0.4] }), 0).svg}</g></g>`;
    w += r;
    const zz = lerp(1, 1920 / tvw, e);
    cam = [
      lerp(960, tvx + tvw / 2, e),
      lerp(560, tvy + tvh / 2, e),
      lerp(1.0, 1, 0) * zz,
    ];
    fl = lt > 0.88 ? (lt - 0.88) * 3 : 0;
  } else if (t < 6.3) {
    // ===== C1: POV tray, bully looms =====
    const lt = t - 5.0;
    w += cafeteria(t, 0.01);
    // bully approaching from the line (big, slightly blurred)
    const bs = lerp(1.2, 1.75, eo(lt / 1.3));
    w += `<g filter="url(#b3)">${pup(Object.assign({}, HB, { x: lerp(1180, 1120, eo(lt / 1.3)), y: 1260, s: bs, dir: -1, expr: "angry", armR: [0.55, 1.5 + 0.25 * Math.sin(t * 9)], armL: [-0.55, -1.5], blink: blink(3), step: lt < 1.2 ? lt * 9 : 0 }), t).svg}</g>`;
    // soft dark shadow of the bully sweeping over the tray
    w += `<ellipse cx="620" cy="1000" rx="${F(520 + lt * 160)}" ry="${F(260 + lt * 60)}" fill="#0c0818" opacity="${F(0.2 + 0.35 * eo(lt / 1.2))}" filter="url(#b18)"/>`;
    // tray + POV hands
    w += tray(700, 960 - 10 * Math.sin(t * 3), 1.9, -2);
    const handR = `<g transform="translate(1180 1010) rotate(-8)"><path d="M300 200 L120 40" stroke="#1d1826" stroke-width="130" stroke-linecap="round"/><path d="M300 200 L120 40" stroke="#3c7f80" stroke-width="116" stroke-linecap="round"/><g transform="translate(60 -10) rotate(-20)"><rect x="-64" y="-56" width="128" height="116" rx="46" fill="url(#hdW)" stroke="#1d1826" stroke-width="7"/><path d="M-26 -50 v52 M12 -54 v58 M44 -40 v44" stroke="#1d1826" stroke-width="5" stroke-linecap="round"/></g></g>`;
    w +=
      handR +
      `<g transform="translate(215 1010) scale(-1 1) rotate(-8)"><path d="M300 200 L120 40" stroke="#1d1826" stroke-width="130" stroke-linecap="round"/><path d="M300 200 L120 40" stroke="#3c7f80" stroke-width="116" stroke-linecap="round"/><g transform="translate(60 -10) rotate(-20)"><rect x="-64" y="-56" width="128" height="116" rx="46" fill="url(#hdW)" stroke="#1d1826" stroke-width="7"/><path d="M-26 -50 v52 M12 -54 v58 M44 -40 v44" stroke="#1d1826" stroke-width="5" stroke-linecap="round"/></g></g>`;
    w += motes(t, 22, "#fff0d0");
    cam = [960, 560 - lt * 14, 1.0 + lt * 0.06];
    over += goldText(560, 215, "MONDAY. LUNCH.", 92, (t - 4.9) / 1.4, -3);
  } else if (t < 7.6) {
    // ===== C2: side two-shot: wind-up -> punch -> freeze =====
    const lt = t - 6.3,
      wind = eio((lt - 0.1) / 0.8),
      go = eo((t - 7.32) / 0.14),
      done = t >= FRZ;
    w += `<g filter="url(#b6)">${cafeteria(t, 0.01)}</g>`;
    const bx = lerp(1560, 1500, go);
    w += pup(
      Object.assign({}, HZ, {
        x: 700,
        y: 1120,
        s: 1.25,
        dir: 1,
        expr: lt > 0.7 ? "shock" : "calm",
        armL: [0.25, 0.6],
        armR: [-0.25, -0.6],
        blink: blink(1),
      }),
      t,
    ).svg;
    w += tray(700, 1120 - 205 * 1.25, 1.1, 0);
    const b = pup(
      Object.assign({}, HB, {
        x: bx,
        y: 1170,
        s: 1.5,
        dir: -1,
        expr: "angry",
        lean: lerp(-4, -12, wind) + 14 * go,
        armR: [
          lerp(0.9, -1.1, wind) + (2.05 + 1.1) * go,
          lerp(1.6, 2.4, wind) - 2.4 * go,
        ],
        armL: [-0.3, -0.4],
        blink: blink(3),
      }),
      t,
    );
    w += b.svg;
    if (go > 0 && go < 1)
      w += `<path d="M${F(b.handR.x + 40)} ${F(b.handR.y - 20)} h260 M${F(b.handR.x + 40)} ${F(b.handR.y + 14)} h340 M${F(b.handR.x + 40)} ${F(b.handR.y + 48)} h200" stroke="#1d1826" stroke-width="6" opacity=".55"/>`;
    if (done) {
      w += `<circle cx="${F(b.handR.x - 20)}" cy="${F(b.handR.y)}" r="${F(180 + 10 * Math.sin(t * 8))}" fill="#7fe0ff" opacity=".12"/>`;
      for (let i = 0; i < 5; i++) {
        const k = (t - FRZ - i * 0.1) / 0.8;
        if (k > 0 && k < 1)
          w += `<ellipse cx="${F(b.handR.x - 30)}" cy="${F(b.handR.y)}" rx="${F(10 + k * 90)}" ry="${F(30 + k * 220)}" fill="none" stroke="#a8ecff" stroke-width="${F(7 * (1 - k))}" opacity="${F(1 - k)}" filter="url(#glow)"/>`;
      }
    }
    w += motes(t, 18);
    cam = [940 + lt * 10, 620, 1.05 + lt * 0.12];
    sh = t > FRZ && t < FRZ + 0.25 ? 10 : 0;
    fl = t > FRZ && t < FRZ + 0.07 ? 0.5 : 0;
  } else if (t < 8.6) {
    // ===== C3: close-up push-in on Zap, gold ring, fist frozen at the edge =====
    const lt = t - 7.6;
    w += `<g filter="url(#b10)">${cafeteria(t, 0.01)}</g>`;
    w += `<circle cx="700" cy="480" r="${F(240 + 6 * Math.sin(t * 4))}" fill="#7fe0ff" opacity=".13"/>`;
    w += ring(700, 330, 190, 50, t, (t - 7.74) / 0.25, false, "NOT TODAY");
    w += `<g>${pup(Object.assign({}, HZ, { x: 700, y: 1180, s: 1.3, dir: 1, expr: "smug", browUp: cl((lt - 0.1) / 0.3), look: 0.5, talk: mouth(t), blink: blink(1), armL: [0.25, 0.6], armR: [-0.25, -0.6] }), t).svg}</g>`;
    w += ring(700, 330, 190, 50, t, (t - 7.74) / 0.25, true, "NOT TODAY");
    // bully's frozen fist + sweating face blurred in foreground
    w += `<g filter="url(#b3)">${pup(Object.assign({}, HB, { x: 1590, y: 1200, s: 1.5, dir: -1, expr: "shock", sweat: true, lean: 14, armR: [2.05, 0], armL: [-0.3, -0.4] }), t).svg}</g>`;
    for (let i = 0; i < 18; i++) {
      const a = i * 2.4;
      w += `<circle cx="${F(900 + Math.cos(a) * (80 + (i % 5) * 20))}" cy="${F(470 + Math.sin(a) * (120 + (i % 4) * 30))}" r="${2 + (i % 3)}" fill="#e6f8ff" opacity=".85"/>`;
    }
    w += motes(t, 14);
    cam = [760, 470, lerp(1.5, 1.8, eio(lt / 1.0))];
    over += goldText(1330, 330, "NOT TODAY.", 120, (t - 7.78) / 1.3, 4);
  } else {
    // ===== C4: pull-back wide: frozen cafeteria, floating food =====
    const lt = t - 8.6,
      p = cl(lt / 0.5);
    w += cafeteria(t, 0.01);
    w += `<ellipse cx="780" cy="640" rx="260" ry="220" fill="#7fe0ff" opacity=".1"/>`;
    w += floaters(t, 1) + `<g transform="translate(0 0)">`;
    w += pup(
      Object.assign({}, HZ, {
        x: 780,
        y: 950,
        s: 0.85,
        dir: 1,
        expr: "smug",
        armL: [-2.3, -0.5],
        armR: [2.3, 0.5],
        blink: blink(1),
      }),
      t,
    ).svg;
    w +=
      pup(
        Object.assign({}, HB, {
          x: 1330,
          y: 960,
          s: 0.95,
          dir: -1,
          expr: "shock",
          sweat: true,
          lean: 10,
          armR: [1.2 + 0.3, 0.1],
          armL: [-0.3, -0.4],
        }),
        t,
      ).svg + `</g>`;
    w +=
      ring(780, 362, 125, 32, t, 1, false, "NOT TODAY") +
      ring(780, 362, 125, 32, t, 1, true, "NOT TODAY");
    // gold ticker across the floor in perspective
    w += `<g transform="translate(0 990) scale(1 0.5)"><text ${FONT} font-size="86" fill="url(#gold)" stroke="#6a4200" stroke-width="3" letter-spacing="10" opacity=".9" filter="url(#glow)" x="${F(-((t * 120) % 760))}">NOT TODAY · NOT TODAY · NOT TODAY · NOT TODAY · NOT TODAY · NOT TODAY ·</text></g>`;
    w += motes(t, 26, "#d8f6ff");
    cam = [
      lerp(1000, 960, eio(lt / 1.4)),
      lerp(520, 540, eio(lt / 1.4)),
      lerp(1.45, 1.0, eio(lt / 1.5)),
    ];
    if (t > 9.6) fade = (t - 9.6) / 0.4;
  }
  return { w, cam, over, sh, fl, fade };
}
window.renderAt = (t) => {
  const r = world(t);
  const [cx, cy, z] = r.cam,
    hx = r.sh ? shake(t, r.sh) : 0,
    hy = r.sh ? Math.cos(t * 70) * r.sh : 0;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs>${defs2()}<filter id="glowS2"><feGaussianBlur stdDeviation="0.8"/></filter></defs>`;
  s += `<g transform="translate(${F(960 + hx)} ${F(540 + hy)}) scale(${F(z)}) translate(${F(-cx)} ${F(-cy)})">${r.w}</g>`;
  s +=
    `<rect width="1920" height="1080" fill="#3a2a5a" opacity=".12" style="mix-blend-mode:multiply"/><rect width="1920" height="1080" fill="url(#vig)"/>` +
    r.over;
  s += subs(t);
  if (r.fl)
    s += `<rect width="1920" height="1080" fill="#fff" opacity="${F(Math.min(1, r.fl))}"/>`;
  for (const c of [4.4, 5.0, 6.3, 7.6, 8.6])
    if (t >= c && t < c + 0.05)
      s += `<rect width="1920" height="1080" fill="#000" opacity=".45"/>`;
  if (r.fade)
    s += `<rect width="1920" height="1080" fill="#000" opacity="${F(cl(r.fade))}"/>`;
  s += `<rect width="1920" height="64" fill="#000"/><rect y="1016" width="1920" height="64" fill="#000"/></svg>`;
  document.getElementById("st").innerHTML = s;
  return true;
};
window.ready = true;
