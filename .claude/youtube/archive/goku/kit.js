// ===== core kit: utils, defs, characters, money, HUD, subtitles =====
const W = 1920,
  H = 1080;
const rnd = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = (x) => 1 - Math.pow(1 - clamp(x), 3);
const ei = (x) => Math.pow(clamp(x), 3);
const eio = (x) => {
  x = clamp(x);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const back = (x) => {
  x = clamp(x);
  const c = 1.70158;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
const elastic = (x) => {
  x = clamp(x);
  return x === 0 || x === 1
    ? x
    : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3)) +
        1;
};
const f = (n) => (+n).toFixed(1);
const F2 = (n) => (+n).toFixed(3);
const FONT = `font-family="Inter" font-weight="900"`;
const FONT7 = `font-family="Inter" font-weight="700"`;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const pulse = (t, a, d) =>
  t >= a && t < a + d ? Math.sin(((t - a) / d) * Math.PI) : 0;

const DEFS = `<defs>
<linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d8fe0"/><stop offset=".5" stop-color="#ffb08a"/><stop offset=".85" stop-color="#ffd48a"/><stop offset="1" stop-color="#ffe8b0"/></linearGradient>
<linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa3f0"/><stop offset=".7" stop-color="#9fd6ff"/><stop offset="1" stop-color="#d8f1ff"/></linearGradient>
<linearGradient id="skySet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a7a"/><stop offset=".35" stop-color="#b44b8f"/><stop offset=".65" stop-color="#ff8a5c"/><stop offset=".9" stop-color="#ffc46b"/><stop offset="1" stop-color="#ffe0a0"/></linearGradient>
<linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1238"/><stop offset=".7" stop-color="#2a2f6e"/><stop offset="1" stop-color="#4a3f88"/></linearGradient>
<radialGradient id="sunG"><stop offset="0" stop-color="#fffbe0"/><stop offset=".25" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset=".6" stop-color="#ffb46b" stop-opacity=".35"/><stop offset="1" stop-color="#ff8a5c" stop-opacity="0"/></radialGradient>
<radialGradient id="moonG"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".3" stop-color="#cfe0ff" stop-opacity=".35"/><stop offset="1" stop-color="#cfe0ff" stop-opacity="0"/></radialGradient>
<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8" stop-opacity=".6"/><stop offset="1" stop-color="#ffd08a" stop-opacity="0"/></linearGradient>
<linearGradient id="rayB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8e6ff" stop-opacity=".45"/><stop offset="1" stop-color="#9fb8ff" stop-opacity="0"/></linearGradient>
<linearGradient id="patch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffc070" stop-opacity=".12"/></linearGradient>
<radialGradient id="headG" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#3b3352"/><stop offset=".45" stop-color="#15121f"/><stop offset="1" stop-color="#07060b"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".78"><stop offset=".55" stop-color="#1a0e2a" stop-opacity="0"/><stop offset="1" stop-color="#1a0e2a" stop-opacity=".6"/></radialGradient>
<radialGradient id="lampG"><stop offset="0" stop-color="#fff0b0" stop-opacity=".85"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient>
<radialGradient id="goldG"><stop offset="0" stop-color="#fff7c0" stop-opacity="1"/><stop offset=".35" stop-color="#ffd84a" stop-opacity=".6"/><stop offset="1" stop-color="#ffb000" stop-opacity="0"/></radialGradient>
<radialGradient id="cyanG"><stop offset="0" stop-color="#bff8ff" stop-opacity=".9"/><stop offset="1" stop-color="#3fdcff" stop-opacity="0"/></radialGradient>
<radialGradient id="redG"><stop offset="0" stop-color="#ff4040" stop-opacity=".8"/><stop offset="1" stop-color="#ff0000" stop-opacity="0"/></radialGradient>
<radialGradient id="blueG"><stop offset="0" stop-color="#4080ff" stop-opacity=".8"/><stop offset="1" stop-color="#0040ff" stop-opacity="0"/></radialGradient>
<linearGradient id="shadeL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a1f5a" stop-opacity=".45"/><stop offset=".45" stop-color="#3a1f5a" stop-opacity="0"/></linearGradient>
<linearGradient id="billG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe8c0"/><stop offset=".5" stop-color="#a9d49a"/><stop offset="1" stop-color="#86b878"/></linearGradient>
<linearGradient id="pileG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8e0a6"/><stop offset=".6" stop-color="#7fb86c"/><stop offset="1" stop-color="#4f8a48"/></linearGradient>
<linearGradient id="bp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3f8f"/><stop offset="1" stop-color="#0f2560"/></linearGradient>
<filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>
<filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="blur16"><feGaussianBlur stdDeviation="16"/></filter>
<filter id="blur30"><feGaussianBlur stdDeviation="30"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="glowS" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="softsh"><feGaussianBlur stdDeviation="8"/></filter>
</defs>`;

// ---------- money ----------
function bill(x, y, s = 1, rot = 0, op = 1, extra = "") {
  // 1-dollar bill, 120x52 at s=1, centered
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${F2(s)})" opacity="${F2(op)}">
<rect x="-60" y="-26" width="120" height="52" rx="4" fill="url(#billG)" stroke="#4f7d45" stroke-width="2.5"/>
<rect x="-53" y="-19" width="106" height="38" rx="3" fill="none" stroke="#5f9356" stroke-width="1.6"/>
<ellipse cx="0" cy="0" rx="13" ry="15" fill="#e3f2d8" stroke="#5f9356" stroke-width="1.6"/>
<circle cx="0" cy="-3" r="5" fill="#5f9356"/><path d="M-7 9 q7 -8 14 0" fill="#5f9356"/>
<text x="-44" y="-6" ${FONT} font-size="14" fill="#3f6e39">1</text><text x="38" y="17" ${FONT} font-size="14" fill="#3f6e39">1</text>
<text x="24" y="-8" ${FONT7} font-size="7" fill="#3f6e39" opacity=".8">ONE</text>${extra}</g>`;
}
// falling bill: from (x0,y0) to (x1,y1), fall duration d, starting at time ts
function fallingBill(t, ts, x1, y1, s = 1, seed = 1, d = 1.0, drop = 520) {
  const k = (t - ts) / d;
  if (k < 0) return "";
  if (k >= 1) return ""; // after landing, the pile takes over
  const e = k * k * (3 - 2 * k);
  const x =
    x1 +
    Math.sin(k * 7 + seed) * 46 * (1 - k) +
    (rnd(seed) - 0.5) * 60 * (1 - k);
  const y = y1 - drop * (1 - e);
  const r = Math.sin(k * 9 + seed * 2) * 35 * (1 - k * 0.7);
  const sx = 0.5 + 0.5 * Math.abs(Math.cos(k * 6 + seed));
  return `<g transform="translate(${f(x)} ${f(y)}) scale(1 ${F2(sx)})">${bill(0, 0, s, r)}</g>`;
}
// pile of bills stuck to the back. cx = body center x, top of shoulders at sy (world), h = character height
// kg: weight in kilograms (1 g per bill)
function pileOnBack(cx, sy, h, kg, t, seed = 3) {
  if (kg <= 0.0005) return "";
  const n = kg * 1000;
  if (n < 30) {
    // individual bills draped over the shoulders/back
    let s = "";
    for (let i = 0; i < Math.min(n, 29); i++) {
      const a = rnd(i * 3 + seed) - 0.5;
      s += bill(
        cx + a * h * 0.16,
        sy - 0.01 * h - (i % 6) * 0.006 * h - Math.floor(i / 6) * 0.012 * h,
        h / 1100,
        a * 50 + (rnd(i + 9) - 0.5) * 30,
      );
    }
    return s;
  }
  const r = clamp(Math.sqrt(kg / 50), 0, 1.3);
  const by = sy + 0.26 * h; // pile base (behind the back, at hip level)
  const wob = Math.sin(t * 3.1) * 0.006 * h * r;
  let s = `<g transform="translate(${f(cx)} ${f(by)})">`;
  const bw = 0.11 * h, bh = 0.045 * h;
  // bundles of cash stacked like a tall backpack tower
  const rows = Math.max(1, Math.round(1 + 22 * r));
  const cols0 = Math.max(2, Math.min(5, Math.round(2 + 2.6 * r)));
  s += `<ellipse cx="0" cy="${f(-bh * 0.2)}" rx="${f(cols0 * bw * 0.6)}" ry="${f(bh * 0.8)}" fill="#1c2a14" opacity=".3" filter="url(#blur8)"/>`;
  let topY = 0;
  for (let row = 0; row < rows; row++) {
    const fromTop = rows - 1 - row;
    const cnt = Math.max(1, cols0 - (fromTop < 2 ? 2 - fromTop : 0) + (row % 2 ? -0 : 0));
    const y = -bh * (row + 1) * 0.9;
    const lean = wob * (row / Math.max(1, rows)) * 3 + Math.sin(row * 1.7 + seed) * 0.01 * h * r;
    const w = cnt * bw * 0.96;
    for (let i = 0; i < cnt; i++) {
      const x = -w / 2 + bw * 0.48 + i * bw * 0.96 + (row % 2 ? bw * 0.18 : -bw * 0.1) + (rnd(row * 13 + i) - 0.5) * bw * 0.1 + lean;
      const rt = (rnd(row * 7 + i + seed) - 0.5) * 7;
      s += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rt)})"><rect x="${f(-bw / 2)}" y="${f(-bh / 2)}" width="${f(bw)}" height="${f(bh)}" rx="${f(bh * 0.15)}" fill="#9ccf88" stroke="#4f7d45" stroke-width="${f(0.003 * h)}"/><rect x="${f(-bw / 2)}" y="${f(-bh / 2)}" width="${f(bw)}" height="${f(bh * 0.28)}" rx="${f(bh * 0.12)}" fill="#c9ecb6"/><rect x="${f(-bw * 0.08)}" y="${f(-bh / 2)}" width="${f(bw * 0.16)}" height="${f(bh)}" fill="#f2e6c0" stroke="#c8b07a" stroke-width="${f(0.002 * h)}"/><text y="${f(bh * 0.28)}" x="${f(-bw * 0.3)}" text-anchor="middle" ${FONT} font-size="${f(bh * 0.55)}" fill="#3f6e39">$</text></g>`;
      topY = y - bh / 2;
    }
  }
  // shading on the left (away from the light)
  s += `<rect x="${f(-cols0 * bw * 0.55)}" y="${f(topY)}" width="${f(cols0 * bw * 0.35)}" height="${f(-topY)}" fill="#1a1040" opacity=".14"/>`;
  // loose bills sliding on top
  for (let i = 0; i < Math.round(3 + 5 * r); i++) s += bill((rnd(i + seed) - 0.5) * bw * 2.2 + wob, topY - 0.01 * h + rnd(i + 2) * bh, h / 1300, (rnd(i + 4) - 0.5) * 60);
  s += `</g>`;
  return s;
}

// ---------- characters ----------
function animeFace(o, h) {
  const e = o.expr || "happy", bl = o.blink || 0, lx = (o.look || 0) * 0.02 * h, ly = (o.lookY || 0) * 0.015 * h;
  const ink = o.ink || "#2a1a1a", iris = o.iris || "#2a2018";
  let s = "";
  for (const sd of [-1, 1]) {
    const ex = sd * 0.058 * h, ey = 0.0;
    const open = (e === "shock" ? 1.25 : e === "angry" ? 0.75 : e === "smug" ? 0.6 : 1) * (1 - bl * 0.95);
    if (open < 0.12) s += `<path d="M${f(ex - 0.034 * h)} ${f(ey)} q${f(0.034 * h)} ${f(0.012 * h)} ${f(0.068 * h)} 0" stroke="${ink}" stroke-width="${f(0.008 * h)}" fill="none" stroke-linecap="round"/>`;
    else {
      s += `<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(0.034 * h)}" ry="${f(0.03 * h * open)}" fill="#fff"/>`;
      s += `<ellipse cx="${f(ex + lx)}" cy="${f(ey + ly + 0.003 * h)}" rx="${f(0.017 * h)}" ry="${f(Math.min(0.021 * h, 0.028 * h * open))}" fill="${iris}"/><circle cx="${f(ex + lx)}" cy="${f(ey + ly + 0.004 * h)}" r="${f(0.008 * h)}" fill="#000"/><circle cx="${f(ex + lx + 0.006 * h)}" cy="${f(ey + ly - 0.006 * h)}" r="${f(0.005 * h)}" fill="#fff"/>`;
      s += `<path d="M${f(ex - 0.038 * h)} ${f(ey - 0.026 * h * open + (e === "angry" ? sd * 0.004 * h : 0))} Q${f(ex)} ${f(ey - 0.036 * h * open)} ${f(ex + 0.038 * h)} ${f(ey - 0.024 * h * open - (e === "angry" ? sd * 0.004 * h : 0))}" stroke="${ink}" stroke-width="${f(0.009 * h)}" fill="none" stroke-linecap="round"/>`;
    }
    const tilt = e === "angry" ? sd * 0.018 * h : e === "worried" || e === "sad" ? -sd * 0.015 * h : e === "smug" && sd > 0 ? -0.012 * h : 0;
    const by = ey - 0.055 * h;
    s += `<path d="M${f(ex - sd * 0.035 * h)} ${f(by - tilt)} L${f(ex + sd * 0.03 * h)} ${f(by + tilt)}" stroke="${o.browC2 || ink}" stroke-width="${f(0.014 * h)}" stroke-linecap="round"/>`;
  }
  s += `<path d="M${f(0.004 * h)} ${f(0.02 * h)} l${f(0.008 * h)} ${f(0.022 * h)} l${f(-0.01 * h)} 0" stroke="${ink}" stroke-width="${f(0.005 * h)}" fill="none" opacity=".55" stroke-linecap="round"/>`;
  const my = 0.072 * h, talk = o.talk || 0;
  if (talk > 0.05 || e === "shock") {
    const oo = e === "shock" ? 1 : talk;
    s += `<path d="M${f(-0.028 * h)} ${f(my)} Q0 ${f(my + (0.012 + oo * 0.03) * h)} ${f(0.028 * h)} ${f(my)} Q0 ${f(my - 0.006 * h)} ${f(-0.028 * h)} ${f(my)}Z" fill="#6a1a22"/><path d="M${f(-0.022 * h)} ${f(my + 0.001 * h)} H${f(0.022 * h)}" stroke="#fff" stroke-width="${f(0.006 * h)}" opacity=".9"/>`;
  } else if (e === "happy" || e === "wow") s += `<path d="M${f(-0.03 * h)} ${f(my - 0.004 * h)} Q0 ${f(my + 0.03 * h)} ${f(0.03 * h)} ${f(my - 0.004 * h)} Z" fill="#7a2028"/><path d="M${f(-0.024 * h)} ${f(my - 0.001 * h)} H${f(0.024 * h)}" stroke="#fff" stroke-width="${f(0.006 * h)}"/>`;
  else if (e === "smug") s += `<path d="M${f(-0.026 * h)} ${f(my + 0.004 * h)} Q${f(0.01 * h)} ${f(my + 0.014 * h)} ${f(0.03 * h)} ${f(my - 0.01 * h)}" stroke="${ink}" stroke-width="${f(0.007 * h)}" fill="none" stroke-linecap="round"/>`;
  else if (e === "angry" || e === "strain") s += `<path d="M${f(-0.028 * h)} ${f(my + 0.008 * h)} H${f(0.028 * h)}" stroke="${ink}" stroke-width="${f(0.008 * h)}" stroke-linecap="round"/><path d="M${f(-0.022 * h)} ${f(my + 0.008 * h)} q${f(0.022 * h)} ${f(-0.012 * h)} ${f(0.044 * h)} 0" stroke="#fff" stroke-width="${f(0.004 * h)}" fill="none"/>`;
  else s += `<path d="M${f(-0.025 * h)} ${f(my + 0.006 * h)} Q0 ${f(my - 0.004 * h)} ${f(0.025 * h)} ${f(my + 0.006 * h)}" stroke="${ink}" stroke-width="${f(0.007 * h)}" fill="none" stroke-linecap="round"/>`;
  if (o.tear) s += `<path d="M${f(0.07 * h)} ${f(0.02 * h)} q${f(0.01 * h)} ${f(0.025 * h)} 0 ${f(0.035 * h)} q${f(-0.01 * h)} ${f(-0.01 * h)} 0 ${f(-0.035 * h)}Z" fill="#9fdcff"/>`;
  if (o.scar) s += `<path d="M${f(-0.09 * h)} ${f(-0.03 * h)} l${f(0.03 * h)} ${f(0.05 * h)}" stroke="#a0604a" stroke-width="${f(0.004 * h)}"/>`;
  return s;
}
function face(o, h) {
  if (o.skin) return animeFace(o, h);
  const lx = (o.look || 0) * 0.05 * h,
    ly = (o.lookY || 0) * 0.03 * h;
  let s = "";
  const e = o.expr || "happy",
    big = e === "shock" ? 1.2 : e === "wow" ? 1.15 : 1;
  const bl = o.blink || 0; // 0 open .. 1 closed
  for (const sd of [-1, 1]) {
    const ex = sd * 0.062 * h + lx * 0.6,
      ey = -0.01 * h + ly * 0.4;
    const ry = 0.058 * h * big * (1 - bl * 0.92);
    if (bl > 0.85) {
      s += `<path d="M${f(ex - 0.04 * h)} ${f(ey)} q${f(0.04 * h)} ${f(0.02 * h)} ${f(0.08 * h)} 0" stroke="#fff" stroke-width="${f(0.012 * h)}" fill="none" stroke-linecap="round"/>`;
    } else {
      s += `<ellipse cx="${f(ex)}" cy="${f(ey + (0.058 * h * big - ry) * 0.6)}" rx="${f(0.044 * h * big)}" ry="${f(ry)}" fill="${o.red ? "#ffd9d9" : "#fffaf0"}"/>`;
      if (o.red)
        s += `<path d="M${f(ex - 0.03 * h)} ${f(ey)} l${f(0.02 * h)} ${f(0.01 * h)} M${f(ex + 0.03 * h)} ${f(ey - 0.01 * h)} l${f(-0.02 * h)} ${f(0.015 * h)}" stroke="#ff5a5a" stroke-width="${f(0.004 * h)}"/>`;
      if (ry > 0.012 * h) {
        const pr = (e === "shock" ? 0.017 : 0.021) * h;
        s += `<circle cx="${f(ex + lx * 0.35)}" cy="${f(ey + ly * 0.5 + 0.008 * h)}" r="${f(Math.min(pr, ry * 0.8))}" fill="#111"/><circle cx="${f(ex + lx * 0.35 + 0.008 * h)}" cy="${f(ey + ly * 0.5 - 0.004 * h)}" r="${f(0.007 * h)}" fill="#fff"/>`;
      }
      if (o.tear && sd > 0)
        s += `<path d="M${f(ex + 0.02 * h)} ${f(ey + 0.05 * h)} q${f(0.012 * h)} ${f(0.03 * h)} 0 ${f(0.045 * h)} q${f(-0.012 * h)} ${f(-0.015 * h)} 0 ${f(-0.045 * h)}Z" fill="#9fdcff" opacity=".9"/>`;
    }
    if (o.oneBrow && sd < 0) continue;
    const by = ey - 0.08 * h * big,
      tilt =
        e === "worried" || e === "sad"
          ? sd * -0.03 * h
          : e === "angry"
            ? sd * 0.03 * h
            : e === "smug"
              ? sd > 0
                ? -0.02 * h
                : 0.01 * h
              : 0;
    s += `<path d="M${f(ex - 0.035 * h)} ${f(by + tilt)} L${f(ex + 0.035 * h)} ${f(by - tilt)}" stroke="${o.browC || "#fff"}" stroke-width="${f(0.014 * h)}" stroke-linecap="round"/>`;
  }
  for (const sd of [-1, 1])
    s += `<ellipse cx="${f(sd * 0.105 * h + lx * 0.5)}" cy="${f(0.045 * h)}" rx="${f(0.025 * h)}" ry="${f(0.014 * h)}" fill="#ff7f9a" opacity=".7"/>`;
  const mx = lx * 0.5,
    my = 0.075 * h + ly * 0.3;
  const talk = o.talk || 0;
  if (talk > 0.05 && e !== "shock") {
    s += `<ellipse cx="${f(mx)}" cy="${f(my + 0.008 * h)}" rx="${f(0.032 * h)}" ry="${f(0.008 * h + talk * 0.026 * h)}" fill="#ff8a9c" stroke="#fff" stroke-width="${f(0.007 * h)}"/>`;
  } else if (e === "happy" || e === "wow") {
    s += `<path d="M${f(mx - 0.045 * h)} ${f(my - 0.005 * h)} q${f(0.045 * h)} ${f(0.06 * h)} ${f(0.09 * h)} 0 Z" fill="${e === "wow" ? "#ff8a9c" : "none"}" stroke="#fff" stroke-width="${f(0.011 * h)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (e === "shock") {
    const o2 = (o.mouthOpen ?? 1) * (1 + talk * 0.3);
    s += `<ellipse cx="${f(mx)}" cy="${f(my + 0.01 * h)}" rx="${f(0.03 * h)}" ry="${f(0.04 * h * o2)}" fill="#ff8a9c" stroke="#fff" stroke-width="${f(0.008 * h)}"/>`;
  } else if (e === "worried" || e === "strain") {
    s += `<path d="M${f(mx - 0.035 * h)} ${f(my + 0.01 * h)} q${f(0.0175 * h)} ${f(-0.015 * h)} ${f(0.035 * h)} 0 t${f(0.035 * h)} 0" stroke="#fff" stroke-width="${f(0.01 * h)}" fill="none" stroke-linecap="round"/>`;
    if (e === "strain")
      s += `<path d="M${f(0.13 * h)} ${f(-0.09 * h)} q${f(0.012 * h)} ${f(0.025 * h)} 0 ${f(0.035 * h)} q${f(-0.012 * h)} ${f(-0.01 * h)} 0 ${f(-0.035 * h)}Z" fill="#9fdcff"/>`;
  } else if (e === "smug") {
    s += `<path d="M${f(mx - 0.035 * h)} ${f(my + 0.01 * h)} q${f(0.04 * h)} ${f(0.025 * h)} ${f(0.07 * h)} ${f(-0.015 * h)}" stroke="#fff" stroke-width="${f(0.011 * h)}" fill="none" stroke-linecap="round"/>`;
  } else {
    s += `<path d="M${f(mx - 0.035 * h)} ${f(my + 0.015 * h)} q${f(0.035 * h)} ${f(-0.03 * h)} ${f(0.07 * h)} 0" stroke="#fff" stroke-width="${f(0.011 * h)}" fill="none" stroke-linecap="round"/>`;
  }
  return s;
}
function arm(sx, sy, a, el, len, w, col, h, held = "", hc = "#0d0b12", bul = 0, hr = 0.022) {
  const x1 = sx + Math.sin(a) * len,
    y1 = sy + Math.cos(a) * len;
  const x2 = x1 + Math.sin(a + el) * len * 0.95,
    y2 = y1 + Math.cos(a + el) * len * 0.95;
  return {
    svg: `<path d="M${f(sx)} ${f(sy)} L${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}" stroke="${col}" stroke-width="${f(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${bul ? `<ellipse cx="${f((sx + x1) / 2 + Math.cos(a) * bul * 0.25)}" cy="${f((sy + y1) / 2 - Math.sin(a) * bul * 0.25)}" rx="${f(bul)}" ry="${f(len * 0.42)}" fill="${col}" transform="rotate(${f((-a * 180) / Math.PI)} ${f((sx + x1) / 2)} ${f((sy + y1) / 2)})"/><ellipse cx="${f((x1 + x2) / 2)}" cy="${f((y1 + y2) / 2)}" rx="${f(bul * 0.8)}" ry="${f(len * 0.4)}" fill="${col}" transform="rotate(${f((-(a + el) * 180) / Math.PI)} ${f((x1 + x2) / 2)} ${f((y1 + y2) / 2)})"/>` : ""}${held ? `<g transform="translate(${f(x2)} ${f(y2)})">${held}</g>` : ""}<circle cx="${f(x2)}" cy="${f(y2)}" r="${f(hr * h)}" fill="${hc}"/>`,
    hx: x2,
    hy: y2,
  };
}
// o: h, top, dark, q, tuft, oneBrow, browC, dress, bun, cap(color), hairShort, glasses, beard
// pose: aL,aR,eL,eR (arm), walk (phase rad), walkA (0..1), dir (+1 right / -1 left), load (0..1), sq, tilt, jump
function person(o) {
  const h = o.h,
    top = o.top,
    dark = o.dark;
  let s = "";
  const load = o.load || 0;
  const dir = o.dir || 1;
  const rn = o.run || 0; // 0..1 run cycle: long stride, lean, pumping arms, airborne bounce
  const wa = o.walkA || (rn ? 1 : 0),
    ph = o.walk || 0;
  const bob = wa > 0 ? -Math.abs(Math.sin(ph)) * (0.022 + rn * 0.05) * h * wa : 0;
  const crouch = load * 0.11 * h; // body lowered by bent knees
  const sq = (o.sq || 1) * (1 - load * 0.04);
  if (!o.noShadow)
    s += `<ellipse cx="${f(-0.06 * h)}" cy="0" rx="${f(0.18 * h + load * 0.1 * h)}" ry="${f(0.028 * h)}" fill="#2a1230" opacity=".35" filter="url(#softsh)"/>`;
  s += `<g transform="translate(0 ${f(bob + (o.jump || 0))}) translate(0 ${f(-h*0.45)}) rotate(${f((o.spin||0))}) translate(0 ${f(h*0.45)}) rotate(${f(rn * 9 * dir)}) scale(${F2(1 / Math.sqrt(sq))} ${F2(sq)})">`;
  const hip = -0.43 * h + crouch;
  const legLen = 0.43 * h;
  // legs with knees
  const leg = (x, phase, side) => {
    let fx = x,
      fy = -crouch * 0,
      lift = 0;
    if (wa > 0) {
      const sw = Math.sin(phase);
      fx = x + dir * sw * (0.085 + rn * 0.1) * h * wa;
      lift = Math.max(0, Math.cos(phase)) * (0.05 + rn * 0.1) * h * wa;
    }
    fx += side * load * 0.045 * h;
    const footY = -(o.jump ? 0 : 0) - lift + crouch * 0; // foot stays on ground (local y = 0 minus lift)
    const fyy = 0 - lift;
    // knee: midpoint pushed outward/forward when bent
    const dx = fx - x,
      dy = fyy - hip;
    const dist = Math.hypot(dx, dy);
    const bend = Math.sqrt(
      Math.max(0, (legLen * legLen) / 4 - (dist * dist) / 4),
    );
    const mxk = (x + fx) / 2,
      myk = (hip + fyy) / 2;
    const nx =
      side * (load > 0.05 ? 1 : 0) +
      (wa > 0 ? dir * 0.9 : 0) +
      (load <= 0.05 && wa <= 0 ? side * 0.3 : 0);
    const nl = Math.hypot(nx, 0.0001) || 1;
    const kx = mxk + (nx / nl) * bend * 0.9,
      ky = myk;
    return `<path d="M${f(x)} ${f(hip)} L${f(kx)} ${f(ky)} L${f(fx)} ${f(fyy)}" stroke="${o.legC || "#0d0b12"}" stroke-width="${f(0.024 * h * (o.legW || 1))}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${f(fx + 0.018 * h * dir)}" cy="${f(fyy - 0.012 * h)}" rx="${f(0.038 * h * (1 + (o.legW || 1) * 0.15 - 0.15))}" ry="${f(0.019 * h * (o.legW > 1.5 ? 1.5 : 1))}" fill="${o.shoe || "#ffd21f"}"/><ellipse cx="${f(fx + 0.012 * h * dir)}" cy="${f(fyy - 0.018 * h)}" rx="${f(0.02 * h)}" ry="${f(0.007 * h)}" fill="#fff" opacity=".35"/>`;
  };
  s += `<g>`;
  if (o.sit) {
    // seated: thighs forward, shins down (drawn simply)
    for (const sd of [-1, 1])
      s += `<path d="M${f(sd * 0.032 * h)} ${f(-0.43 * h)} L${f(sd * 0.05 * h + 0.12 * h * dir)} ${f(-0.42 * h)} L${f(sd * 0.05 * h + 0.13 * h * dir)} ${f(-0.2 * h)}" stroke="#0d0b12" stroke-width="${f(0.024 * h)}" fill="none" stroke-linecap="round"/>`;
  } else {
    const xs = (o.dress ? 0.045 : 0.032) * (1 + ((o.legW || 1) - 1) * 0.45);
    s += leg(-xs * h, ph, -1) + leg(xs * h, ph + Math.PI, 1);
  }
  s += `</g>`;
  const bodyY = -0.665 * h + crouch;
  const sw = 0.028 * h * (o.armW || 1);
  const swing = wa > 0 ? Math.sin(ph) * 0.45 * wa : 0;
  const BF = o.buff || 0, AC = o.armC || top, HC = o.handC || "#0d0b12", BUL = BF * 0.046 * h, HR = 0.022 * (1 + BF * 0.6);
  const armX = (sx, sy, a, el, len, w, col, hh, held = "") => arm(sx * (1 + BF * 0.85), sy, a, el, len, w, AC, hh, held, HC, BUL, HR);
  const A1 = armX(
    -0.068 * h,
    -0.64 * h + crouch,
    (o.aL ?? -0.15) - swing * dir * 0,
    o.eL ?? -0.1,
    0.165 * h,
    sw,
    top,
    h,
    o.holdL || "",
  );
  const A2 = armX(
    0.068 * h,
    -0.64 * h + crouch,
    o.aR ?? 0.15,
    o.eR ?? 0.1,
    0.165 * h,
    sw,
    top,
    h,
    o.holdR || "",
  );
  // walking arm swing: modify angles (applied after computing defaults)
  let a1 = A1,
    a2 = A2;
  if (rn && o.aL === undefined && o.aR === undefined) {
    a1 = armX(-0.068 * h, -0.64 * h + crouch, -0.2 + Math.sin(ph) * 1.0 * -dir, 1.5 * dir, 0.165 * h, sw, top, h);
    a2 = armX(0.068 * h, -0.64 * h + crouch, 0.2 + Math.sin(ph) * 1.0 * dir, 1.5 * dir, 0.165 * h, sw, top, h);
  } else if (wa > 0 && o.aL === undefined && o.aR === undefined) {
    a1 = armX(
      -0.068 * h,
      -0.64 * h + crouch,
      -0.12 + Math.sin(ph) * 0.5 * wa * -dir,
      -0.25,
      0.165 * h,
      sw,
      top,
      h,
    );
    a2 = armX(
      0.068 * h,
      -0.64 * h + crouch,
      0.12 + Math.sin(ph) * 0.5 * wa * dir,
      0.25,
      0.165 * h,
      sw,
      top,
      h,
    );
  }
  if (load > 0.25 && o.aL === undefined) {
    // holding the straps of the heavy pile
    a1 = armX(-0.068 * h, -0.64 * h + crouch, -0.5, 2.3, 0.165 * h, sw, top, h);
    a2 = armX(0.068 * h, -0.64 * h + crouch, 0.5, -2.3, 0.165 * h, sw, top, h);
  }
  o._hand = { x: a2.hx, y: a2.hy, xl: a1.hx, yl: a1.hy };
  if (o.dress) {
    s += `<path d="M${f(-0.07 * h)} ${f(bodyY)} Q0 ${f(bodyY - 0.02 * h)} ${f(0.07 * h)} ${f(bodyY)} L${f(0.13 * h)} ${f(-0.29 * h + crouch)} Q0 ${f(-0.26 * h + crouch)} ${f(-0.13 * h)} ${f(-0.29 * h + crouch)}Z" fill="${top}"/>`;
    if (o.apron)
      s += `<path d="M${f(-0.045 * h)} ${f(-0.56 * h + crouch)} L${f(0.045 * h)} ${f(-0.56 * h + crouch)} L${f(0.07 * h)} ${f(-0.31 * h + crouch)} Q0 ${f(-0.3 * h + crouch)} ${f(-0.07 * h)} ${f(-0.31 * h + crouch)}Z" fill="#fff6ee"/>`;
    s += `<path d="M${f(0.07 * h)} ${f(bodyY)} L${f(0.13 * h)} ${f(-0.29 * h + crouch)} Q${f(0.06 * h)} ${f(-0.27 * h + crouch)} ${f(0.04 * h)} ${f(-0.29 * h + crouch)} L${f(0.035 * h)} ${f(bodyY)}Z" fill="${dark}" opacity=".35"/>`;
  } else {
    const hp = hip;
    const wd = o.wide || 1, wdS = wd * (1 + 0.85 * BF), wdH = wd * (1 - 0.05 * BF);
    s += `<path d="M${f(-0.072 * h * wdS)} ${f(bodyY + 0.02 * h)} Q${f(-0.08 * h * wdS)} ${f(bodyY - 0.01 * h)} ${f(-0.048 * h * wdS)} ${f(bodyY - 0.015 * h)} L${f(0.048 * h * wdS)} ${f(bodyY - 0.015 * h)} Q${f(0.08 * h * wdS)} ${f(bodyY - 0.01 * h)} ${f(0.072 * h * wdS)} ${f(bodyY + 0.02 * h)} L${f(0.058 * h * wdH)} ${f(hp + 0.01 * h)} Q0 ${f(hp + 0.03 * h)} ${f(-0.058 * h * wdH)} ${f(hp + 0.01 * h)}Z" fill="${top}"/>`;
    s += `<path d="M${f(-0.072 * h * wdS)} ${f(bodyY + 0.02 * h)} L${f(-0.058 * h * wdH)} ${f(hp + 0.01 * h)} Q${f(-0.055 * h)} ${f(hp + 0.02 * h)} ${f(-0.045 * h)} ${f(hp + 0.02 * h)} L${f(-0.04 * h)} ${f(bodyY)}Z" fill="${dark}" opacity=".4"/>`;
    s += `<path d="M${f(0.072 * h * wdS)} ${f(bodyY + 0.02 * h)} L${f(0.058 * h * wdH)} ${f(hp + 0.01 * h)}" stroke="#ffe0a0" stroke-width="${f(0.008 * h)}" opacity=".7" stroke-linecap="round"/>`;
    if (o.jacket)
      s += `<path d="M0 ${f(bodyY)} V${f(hp + 0.02 * h)}" stroke="${dark}" stroke-width="${f(0.008 * h)}"/><path d="M${f(-0.06 * h)} ${f(hp)} H${f(0.06 * h)}" stroke="#fff" stroke-width="${f(0.012 * h)}" opacity=".8"/>`;
    else {
      s += `<path d="M${f(-0.048 * h)} ${f(hp - 0.02 * h)} L${f(-0.034 * h)} ${f(hp - 0.08 * h)} L${f(0.034 * h)} ${f(hp - 0.08 * h)} L${f(0.048 * h)} ${f(hp - 0.02 * h)}" fill="none" stroke="${dark}" stroke-width="${f(0.008 * h)}" opacity=".6"/>`;
      s += `<path d="M${f(-0.02 * h)} ${f(bodyY + 0.01 * h)} v${f(0.048 * h)} M${f(0.02 * h)} ${f(bodyY + 0.01 * h)} v${f(0.06 * h)}" stroke="#fff" stroke-width="${f(0.007 * h)}" stroke-linecap="round"/>`;
      s += `<path d="M${f(-0.04 * h)} ${f(bodyY)} Q0 ${f(bodyY + 0.034 * h)} ${f(0.04 * h)} ${f(bodyY)}" stroke="${dark}" stroke-width="${f(0.024 * h)}" fill="none" stroke-linecap="round"/>`;
    }
    if (o.neckC) s += `<path d="M${f(-0.05 * h * wdS)} ${f(bodyY - 0.012 * h)} L0 ${f(bodyY + 0.11 * h)} L${f(0.05 * h * wdS)} ${f(bodyY - 0.012 * h)}Z" fill="${o.neckC}"/>`;
    if (o.chestC) s += `<path d="M${f(-0.035 * h * wdS)} ${f(bodyY - 0.012 * h)} L0 ${f(bodyY + 0.07 * h)} L${f(0.035 * h * wdS)} ${f(bodyY - 0.012 * h)}Z" fill="${o.chestC}"/><path d="M${f(-0.02 * h)} ${f(bodyY + 0.03 * h)} q${f(0.02 * h)} ${f(0.012 * h)} ${f(0.02 * h)} 0 q0 ${f(0.012 * h)} ${f(0.02 * h)} 0" stroke="#00000033" stroke-width="${f(0.004 * h)}" fill="none"/>`;
    if (o.q)
      s += `<text x="0" y="${f(-0.51 * h + crouch)}" text-anchor="middle" ${FONT} font-size="${f(0.075 * h)}" fill="#ffd21f" stroke="#14101f" stroke-width="${f(0.012 * h)}" paint-order="stroke">?</text>`;
    if (o.logo) s += o.logo(h, crouch);
    if (o.belt) s += `<rect x="${f(-0.062 * h * (o.wide || 1))}" y="${f(-0.47 * h + crouch)}" width="${f(0.124 * h * (o.wide || 1))}" height="${f(0.03 * h)}" rx="${f(0.01 * h)}" fill="${o.belt}"/>`;
  }
  if (BF > 0.2) for (const q of [-1, 1]) s += `<circle cx="${f(q * 0.07 * h * (o.wide || 1) * (1 + 0.85 * BF))}" cy="${f(-0.63 * h + crouch)}" r="${f(0.03 * h * (1 + BF))}" fill="${o.shoulderC || top}"/>`;
  s += a1.svg + a2.svg;
  const hy = -0.8 * h + crouch + load * 0.02 * h,
    r = 0.15 * h;
  s += `<g transform="translate(0 ${f(hy + (1 - (o.headS || 1)) * r * 0.9)}) rotate(${f(o.tilt || 0)}) scale(${F2(o.headS || 1)})">`;
  if (o.bun)
    s += `<circle cx="0" cy="${f(-r * 1.05)}" r="${f(r * 0.42)}" fill="#7a3f17"/><path d="M${f(-r * 1.12)} ${f(r * 0.6)} Q${f(-r * 1.25)} ${f(-r * 1.1)} 0 ${f(-r * 1.12)} Q${f(r * 1.25)} ${f(-r * 1.1)} ${f(r * 1.12)} ${f(r * 0.6)} L${f(r * 0.85)} ${f(r * 0.6)} Q${f(r * 0.9)} ${f(-r * 0.6)} 0 ${f(-r * 0.75)} Q${f(-r * 0.9)} ${f(-r * 0.6)} ${f(-r * 0.85)} ${f(r * 0.6)}Z" fill="#7a3f17"/>`;
  if (o.pigtails)
    for (const sd of [-1, 1])
      s += `<circle cx="${f(sd * r * 1.05)}" cy="${f(-r * 0.55)}" r="${f(r * 0.32)}" fill="${o.hairC || "#2a1a10"}"/><circle cx="${f(sd * r * 0.82)}" cy="${f(-r * 0.62)}" r="${f(r * 0.1)}" fill="#ff5fa2"/>`;
  if (o.hairB) s += o.hairB(r, h);
  if (o.skin) {
    for (const q of [-1, 1]) s += o.pointEar ? `<path d="M${f(q * r * 0.9)} ${f(-r * 0.05)} L${f(q * r * 1.55)} ${f(-r * 0.45)} L${f(q * r * 0.92)} ${f(r * 0.3)}Z" fill="${o.skin}"/>` : `<ellipse cx="${f(q * r * 0.95)}" cy="${f(r * 0.08)}" rx="${f(r * 0.16)}" ry="${f(r * 0.24)}" fill="${o.skin}"/><ellipse cx="${f(q * r * 0.97)}" cy="${f(r * 0.08)}" rx="${f(r * 0.07)}" ry="${f(r * 0.13)}" fill="${o.skinD || "#00000022"}"/>`;
    s += `<path d="M${f(-r * 0.92)} ${f(-r * 0.3)} Q${f(-r * 0.98)} ${f(-r * 1.0)} 0 ${f(-r * 1.0)} Q${f(r * 0.98)} ${f(-r * 1.0)} ${f(r * 0.92)} ${f(-r * 0.3)} L${f(r * 0.85)} ${f(r * 0.4)} Q${f(r * 0.6)} ${f(r * 0.95)} 0 ${f(r * 1.0)} Q${f(-r * 0.6)} ${f(r * 0.95)} ${f(-r * 0.85)} ${f(r * 0.4)}Z" fill="${o.skin}"/>`;
    s += `<path d="M${f(r * 0.5)} ${f(-r * 0.7)} Q${f(r * 0.95)} ${f(-r * 0.2)} ${f(r * 0.6)} ${f(r * 0.75)} Q${f(r * 0.85)} 0 ${f(r * 0.5)} ${f(-r * 0.7)}Z" fill="${o.skinD || "#00000022"}" opacity=".5"/>`;
  } else s += `<circle r="${f(r)}" fill="url(#headG)"/>`;
  s += `<path d="M${f(r * 0.35)} ${f(-r * 0.9)} A${f(r)} ${f(r)} 0 0 1 ${f(r * 0.95)} ${f(r * 0.25)}" stroke="#ffd79a" stroke-width="${f(0.01 * h)}" fill="none" opacity=".75" stroke-linecap="round"/>`;
  s += `<ellipse cx="${f(-r * 0.38)}" cy="${f(-r * 0.55)}" rx="${f(r * 0.22)}" ry="${f(r * 0.12)}" fill="#fff" opacity=".12" transform="rotate(-30 ${f(-r * 0.38)} ${f(-r * 0.55)})"/>`;
  if (o.bun)
    s += `<path d="M${f(-r * 1.0)} ${f(-r * 0.1)} Q${f(-r * 0.7)} ${f(-r * 1.0)} 0 ${f(-r * 0.98)} Q${f(r * 0.7)} ${f(-r * 1.0)} ${f(r * 1.0)} ${f(-r * 0.1)} Q${f(r * 0.6)} ${f(-r * 0.75)} 0 ${f(-r * 0.7)} Q${f(-r * 0.6)} ${f(-r * 0.75)} ${f(-r * 1.0)} ${f(-r * 0.1)}Z" fill="#8a4a1c"/>`;
  if (o.cap)
    s += `<path d="M${f(-r * 0.98)} ${f(-r * 0.2)} Q${f(-r)} ${f(-r * 1.08)} 0 ${f(-r * 1.08)} Q${f(r)} ${f(-r * 1.08)} ${f(r * 0.98)} ${f(-r * 0.2)}Z" fill="${o.cap}"/><path d="M${f(r * 0.2)} ${f(-r * 0.3)} Q${f(r * 1.2)} ${f(-r * 0.4)} ${f(r * 1.45)} ${f(-r * 0.15)} L${f(r * 0.9)} ${f(-r * 0.12)}Z" fill="${o.cap}" opacity=".85"/><circle cx="0" cy="${f(-r * 1.06)}" r="${f(r * 0.08)}" fill="#fff" opacity=".7"/>`;
  if (o.hairShort)
    s += `<path d="M${f(-r * 0.95)} ${f(-r * 0.35)} Q${f(-r * 0.8)} ${f(-r * 1.15)} ${f(r * 0.1)} ${f(-r * 1.05)} Q${f(r * 0.9)} ${f(-r * 1.0)} ${f(r * 0.95)} ${f(-r * 0.35)} Q${f(r * 0.4)} ${f(-r * 0.75)} ${f(-r * 0.95)} ${f(-r * 0.35)}Z" fill="${o.hairShort}"/>`;
  if (o.tuft)
    s += `<path d="M${f(-0.02 * h)} ${f(-r * 0.92)} l${f(0.045 * h)} ${f(-0.07 * h)} l${f(-0.025 * h)} 0 l${f(0.05 * h)} ${f(-0.08 * h)} l${f(-0.085 * h)} ${f(0.09 * h)} l${f(0.03 * h)} 0 l${f(-0.035 * h)} ${f(0.06 * h)}Z" fill="${o.tuftC || "#ffd21f"}" stroke="#c99a00" stroke-width="${f(0.004 * h)}" filter="url(#glowS)"/>`;
  s += `<g transform="scale(0.88)">${face(o, h)}</g>`;
  if (o.hairF) s += o.hairF(r, h);
  if (o.mustache) s += `<path d="M${f(-0.07 * h)} ${f(0.05 * h)} q${f(0.035 * h)} ${f(-0.03 * h)} ${f(0.07 * h)} 0 q${f(0.035 * h)} ${f(-0.03 * h)} ${f(0.07 * h)} 0 q${f(-0.035 * h)} ${f(0.035 * h)} ${f(-0.07 * h)} ${f(0.01 * h)} q${f(-0.035 * h)} ${f(0.025 * h)} ${f(-0.07 * h)} ${f(-0.01 * h)}Z" fill="#eeeeee"/>`;
  if (o.glasses)
    s += `<g fill="#1b1b24" opacity=".92"><rect x="${f(-0.105 * h)}" y="${f(-0.05 * h)}" width="${f(0.09 * h)}" height="${f(0.06 * h)}" rx="${f(0.02 * h)}"/><rect x="${f(0.015 * h)}" y="${f(-0.05 * h)}" width="${f(0.09 * h)}" height="${f(0.06 * h)}" rx="${f(0.02 * h)}"/></g><path d="M${f(-0.015 * h)} ${f(-0.025 * h)} h${f(0.03 * h)}" stroke="#1b1b24" stroke-width="${f(0.008 * h)}"/><path d="M${f(-0.09 * h)} ${f(-0.04 * h)} l${f(0.03 * h)} 0" stroke="#fff" stroke-width="${f(0.006 * h)}" opacity=".6"/>`;
  if (o.tape)
    s += `<g opacity=".85"><rect x="${f(-0.11 * h)}" y="${f(-0.1 * h)}" width="${f(0.08 * h)}" height="${f(0.025 * h)}" fill="#e8e0c8" transform="rotate(-12)"/><rect x="${f(0.03 * h)}" y="${f(-0.09 * h)}" width="${f(0.08 * h)}" height="${f(0.025 * h)}" fill="#e8e0c8" transform="rotate(10)"/></g>`;
  if (o.beard)
    s += `<path d="M${f(-r * 0.6)} ${f(r * 0.4)} Q0 ${f(r * 1.25)} ${f(r * 0.6)} ${f(r * 0.4)} Q0 ${f(r * 0.75)} ${f(-r * 0.6)} ${f(r * 0.4)}Z" fill="#e8e4e0"/>`;
  if (o.hatOld)
    s += `<path d="M${f(-r * 1.2)} ${f(-r * 0.7)} H${f(r * 1.2)} L${f(r * 0.7)} ${f(-r * 0.85)} L${f(r * 0.6)} ${f(-r * 1.4)} H${f(-r * 0.6)} L${f(-r * 0.7)} ${f(-r * 0.85)}Z" fill="#3a2a40"/><rect x="${f(-r * 0.65)}" y="${f(-r * 0.95)}" width="${f(r * 1.3)}" height="${f(r * 0.12)}" fill="#a0405a"/>`;
  s += `</g></g>`;
  return s;
}
function placed(x, y, o) {
  const s = person(o);
  return {
    svg: `<g transform="translate(${f(x)} ${f(y)})${o.flip ? " scale(-1 1)" : ""}">${s}</g>`,
    hand: {
      x: x + (o.flip ? -1 : 1) * o._hand.x,
      y: y + o._hand.y,
      xl: x + (o.flip ? -1 : 1) * o._hand.xl,
      yl: y + o._hand.yl,
    },
  };
}
// character presets
const ZAP = (p) =>
  Object.assign(
    {
      h: 330,
      top: "#2fbfb0",
      dark: "#1a7d77",
      q: true,
      tuft: true,
      oneBrow: true,
      browC: "#ffd21f",
    },
    p,
  );
const MOM = (p) =>
  Object.assign(
    {
      h: 360,
      top: "#8e5bd6",
      dark: "#4b2b80",
      dress: true,
      apron: true,
      bun: true,
      browC: "#7a3f17",
      shoe: "#e2584f",
    },
    p,
  );
const LEO = (p) =>
  Object.assign(
    {
      h: 320,
      top: "#ff8a3c",
      dark: "#c0541a",
      cap: "#2f6fe0",
      shoe: "#ffffff",
    },
    p,
  );
const BROCK = (p) =>
  Object.assign(
    {
      h: 380,
      top: "#d6343c",
      dark: "#7f1820",
      jacket: true,
      wide: 1.35,
      hairShort: "#3a2414",
      shoe: "#2a2a2a",
      browC: "#fff",
    },
    p,
  );
const KIKI = (p) =>
  Object.assign(
    {
      h: 250,
      top: "#ff9fc8",
      dark: "#d0608e",
      dress: true,
      pigtails: true,
      shoe: "#ff5fa2",
    },
    p,
  );
const CASHIER = (p) =>
  Object.assign(
    {
      h: 360,
      top: "#4a7fd4",
      dark: "#2a4f94",
      hairShort: "#5a3a20",
      shoe: "#3a3a3a",
    },
    p,
  );
const REPORTER = (p) =>
  Object.assign(
    {
      h: 350,
      top: "#e04a6a",
      dark: "#902a42",
      dress: true,
      bun: true,
      shoe: "#222",
    },
    p,
  );
const OLDMAN = (p) =>
  Object.assign(
    {
      h: 330,
      top: "#6b5a8a",
      dark: "#3f3360",
      beard: true,
      hatOld: true,
      shoe: "#3a2a20",
    },
    p,
  );
const COP = (p) =>
  Object.assign(
    { h: 360, top: "#24356b", dark: "#121c40", cap: "#1a2650", shoe: "#111" },
    p,
  );

// talking amount for a speaker at time t (uses global TLINES)
function talkAmt(t, sp) {
  for (const L of TLINES) {
    if (L.sp === sp && t >= L.t0 && t <= L.t1) {
      // syllable-ish flapping, paused between words
      let inWord = false;
      for (const w of L.words)
        if (t - L.t0 >= w[1] - 0.02 && t - L.t0 <= w[2]) inWord = true;
      return inWord ? 0.5 + 0.5 * Math.abs(Math.sin((t - L.t0) * 17)) : 0.05;
    }
  }
  return 0;
}
// blink curve around an event time
const blinkAt = (t, times) => {
  let b = 0;
  for (const bt of times) {
    const d = t - bt;
    if (d > -0.06 && d < 0.14)
      b = Math.max(b, d < 0 ? 1 + d / 0.06 : 1 - d / 0.14);
  }
  return clamp(b);
};
// natural blinks for non-hero characters
const idleBlink = (t, seed) => {
  const p = 3.1 + rnd(seed) * 1.7;
  const ph = (t + rnd(seed + 1) * 5) % p;
  return ph < 0.12 ? 1 - Math.abs(ph - 0.06) / 0.06 : 0;
};

// ---------- overlays ----------
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
function hud(o) {
  // o: day, amt, kg, show
  if (!o) return "";
  let s = "";
  s += `<g transform="translate(40 36)"><rect width="190" height="64" rx="18" fill="#140c24" opacity=".82"/><rect x="3" y="3" width="184" height="58" rx="15" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><text x="95" y="44" text-anchor="middle" ${FONT} font-size="32" fill="#fff">DAY ${o.day}</text></g>`;
  const pop = o.pop || 0;
  s += `<g transform="translate(1880 36)"><g transform="translate(-430 0)"><rect width="430" height="118" rx="20" fill="#140c24" opacity=".82"/><rect x="3" y="3" width="424" height="112" rx="17" fill="none" stroke="#7dff8a" stroke-opacity=".35" stroke-width="2"/>
  ${bill(52, 40, 0.42, -8)}
  <g transform="translate(250 52) scale(${F2(1 + pop * 0.12)})"><text text-anchor="middle" ${FONT} font-size="44" fill="#7dff8a" stroke="#0a2a10" stroke-width="6" paint-order="stroke">${money(o.amt)}</text></g>
  <text x="26" y="98" ${FONT} font-size="22" fill="#ffd21f">ON YOUR BACK</text>
  <rect x="200" y="82" width="200" height="18" rx="9" fill="#2c2440"/><rect x="200" y="82" width="${f(200 * clamp(o.kg / 50))}" height="18" rx="9" fill="${o.kg > 40 ? "#ff4a4a" : o.kg > 20 ? "#ffb02e" : "#7dff8a"}"/>
  <text x="300" y="98" text-anchor="middle" ${FONT} font-size="16" fill="#fff">${o.kg < 1 ? Math.round(o.kg * 1000) + " g" : o.kg.toFixed(1) + " kg"}</text></g></g>`;
  return s;
}
// subtitles: chunks of up to 5 words, current word highlighted
function subtitles(t) {
  let L = null;
  for (const x of TLINES) if (t >= x.t0 - 0.05 && t <= x.t1 + 0.35) L = x;
  if (!L) return "";
  const lt = t - L.t0;
  const ws = L.words;
  if (!ws || !ws.length) return "";
  // build chunks
  const chunks = [];
  let cur = [];
  ws.forEach((w, i) => {
    cur.push(i);
    const end = /[.?!…]$/.test(w[0]);
    if (cur.length >= 5 || end || i === ws.length - 1) {
      if (cur.length === 1 && chunks.length) chunks[chunks.length - 1].push(i);
      else chunks.push(cur);
      cur = [];
    }
  });
  let ci = 0;
  for (let c = 0; c < chunks.length; c++)
    if (lt >= ws[chunks[c][0]][1] - 0.15) ci = c;
  const ch = chunks[ci];
  const col = { N: "#ffffff", Z: "#7ff6ea", G: "#ffc27a", K: "#ffd9a8", V: "#a8c4ff", T: "#d8c4ff", P: "#b8f0a8", H: "#e0c8ff" }[L.sp] || "#fff";
  const name = { Z: "ZAP", G: "GOKU", K: "KRILLIN", V: "VEGETA", T: "TRUNKS", P: "PICCOLO", H: "GOHAN" }[L.sp];
  let spans = "";
  for (const i of ch) {
    const w = ws[i];
    const on = lt >= w[1] - 0.04;
    const curw = lt >= w[1] - 0.04 && lt < w[2] + 0.05;
    const txt = w[0]
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
    spans += `<tspan fill="${curw ? "#ffd21f" : col}" fill-opacity="${on ? 1 : 0.45}">${txt} </tspan>`;
  }
  const age = lt - ws[ch[0]][1] + 0.15;
  const sc = 0.9 + 0.1 * back(clamp(age / 0.18));
  let s = `<g transform="translate(960 ${name ? 992 : 1000}) scale(${F2(sc)})"><text text-anchor="middle" ${FONT} font-size="58" stroke="#120a1e" stroke-width="13" paint-order="stroke" stroke-linejoin="round" letter-spacing="0.5">${spans.toUpperCase()}</text></g>`;
  return s;
}
function bubble(x, y, txt, p, size = 40, tail = -1) {
  if (p <= 0) return "";
  const s = back(clamp(p * 1.6));
  const w = txt.length * size * 0.6 + 60,
    hh = size * 1.7;
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${F2(s)})" opacity="${F2(clamp(p * 4))}"><path d="M${f(-w / 2)} ${f(-hh / 2)} h${f(w)} a20 20 0 0 1 20 20 v${f(hh - 40)} a20 20 0 0 1 -20 20 h${f(-w / 2 + 30 + tail * 20)} l${f(-tail * 30 - 15)} 34 l${f(-10)} -34 h${f(-w / 2 + 5)} a20 20 0 0 1 -20 -20 v${f(-hh + 40)} a20 20 0 0 1 20 -20z" fill="#fff" stroke="#1a1030" stroke-width="5"/><text y="${f(size * 0.36)}" text-anchor="middle" ${FONT} font-size="${size}" fill="#1a1030">${txt}</text></g>`;
}
function popText(x, y, txt, p, size = 90, col = "#ffd21f", rot = -4) {
  if (p <= 0) return "";
  const s = back(clamp(p * 2.2));
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${F2(s)})" opacity="${F2(clamp(p * 5) * clamp((1.6 - p) * 3))}"><text text-anchor="middle" ${FONT} font-size="${size}" fill="${col}" stroke="#140c24" stroke-width="${f(size * 0.18)}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`;
}
// small "thwip" sfx text at a landing
function thwip(x, y, t, ts) {
  const k = (t - ts) / 0.45;
  if (k < 0 || k > 1) return "";
  return `<g opacity="${F2(1 - k)}"><text x="${f(x + 40)}" y="${f(y - 30 - k * 30)}" ${FONT} font-size="34" fill="#fff" stroke="#140c24" stroke-width="7" paint-order="stroke" transform="rotate(-10 ${f(x)} ${f(y)})">thwip!</text></g>`;
}
function sparkle(x, y, t, ts, col = "#ffe680", n = 10, R = 90) {
  const k = (t - ts) / 0.7;
  if (k < 0 || k > 1) return "";
  let s = `<g filter="url(#glowS)" opacity="${F2(1 - k)}">`;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd(i) * 0.4,
      r = R * eo(k) * (0.6 + rnd(i + 3) * 0.6);
    const sz = 6 + rnd(i + 5) * 8;
    s += `<path d="M0 ${-sz} L${sz * 0.3} 0 L0 ${sz} L${-sz * 0.3} 0Z M${-sz} 0 L0 ${sz * 0.3} L${sz} 0 L0 ${-sz * 0.3}Z" fill="${col}" transform="translate(${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}) rotate(${f(k * 90)})"/>`;
  }
  return s + `</g>`;
}

// ===== v3 helpers: run, bonk, crowd, dust, fans HUD =====
function runP(t, t0, dur, x0, x1, spd = 14) {
  const k = clamp((t - t0) / dur);
  const x = lerp(x0, x1, k);
  const mv = k > 0 && k < 1;
  return { x, k, mv, p: { run: mv ? Math.min(1, k * 8) : 0, walk: (t - t0) * spd, walkA: mv ? 1 : 0, dir: x1 >= x0 ? 1 : -1 } };
}
// anime knockback after a hit at ts: flies back, spins, bounces twice, settles. returns person overrides + offsets
function bonk(t, ts, dirx = -1, d = 170, hgt = 120) {
  const k = (t - ts) / 1.1;
  if (k < 0) return { on: false, dx: 0, p: {} };
  const kk = clamp(k);
  const dx = dirx * d * eo(Math.min(1, kk * 1.3));
  let jump = -hgt * 4 * Math.min(kk * 1.6, 1) * (1 - Math.min(kk * 1.6, 1));
  const k2 = clamp((kk - 0.62) / 0.38);
  jump += -hgt * 0.3 * 4 * k2 * (1 - k2);
  const squash = kk < 0.04 ? 0.78 : kk > 0.6 && kk < 0.66 ? 0.86 : 1;
  const tilt = dirx * -1 * (kk < 0.62 ? 35 * Math.sin(kk * 8) : 0) * (1 - kk);
  return { on: k < 1.2, k: kk, dx, p: { jump, sq: squash, spin: dirx * -1 * 360 * eo(clamp(kk * 1.4)) * (kk < 0.7 ? 1 : 0) * 0.5, tilt: 0, expr: kk < 0.9 ? "shock" : "worried", look: dirx * 0.8, jumpOnly: 1 } };
}
function dust(x, y, t, ts, n = 7, dir = 1) {
  const k = (t - ts) / 0.6;
  if (k < 0 || k > 1) return "";
  let s = `<g opacity="${F2(0.75 * (1 - k))}">`;
  for (let i = 0; i < n; i++) {
    const r = 14 + rnd(i + ts * 7) * 22 + k * 26;
    s += `<circle cx="${f(x - dir * (k * 90 * (0.5 + rnd(i))) - i * 8 * dir)}" cy="${f(y - 6 - k * 40 * rnd(i + 2))}" r="${f(r)}" fill="#fff6e8"/>`;
  }
  return s + `</g>`;
}
function speedLines(t, x0, y0, w, h, n = 14, col = "#fff", op = 0.5, dir = 1) {
  let s = `<g opacity="${op}">`;
  for (let i = 0; i < n; i++) {
    const ph = (t * 3.2 + rnd(i) * 3) % 1;
    const y = y0 + rnd(i + 9) * h, len = 160 + rnd(i + 4) * 240;
    const x = x0 + (dir > 0 ? 1 - ph : ph) * (w + len) - len;
    s += `<rect x="${f(x)}" y="${f(y)}" width="${f(len)}" height="5" rx="2.5" fill="${col}"/>`;
  }
  return s + `</g>`;
}
function stars(x, y, t, ts, n = 4, R = 60) {
  const k = (t - ts) / 1.0;
  if (k < 0 || k > 1) return "";
  let s = `<g opacity="${F2(1 - k * k)}">`;
  for (let i = 0; i < n; i++) {
    const a = t * 7 + (i / n) * Math.PI * 2;
    s += `<path transform="translate(${f(x + Math.cos(a) * R)} ${f(y + Math.sin(a) * R * 0.35)}) rotate(${f(t * 200)})" d="M0 -16 L5 -5 L17 -5 L7 3 L11 15 L0 8 L-11 15 L-7 3 L-17 -5 L-5 -5Z" fill="#ffd21f" stroke="#140c24" stroke-width="3"/>`;
  }
  return s + `</g>`;
}
// cheap background figure (no face detail): body blob + round head, bobbing
function mini(x, y, h, seed, t, run = false, dir = 1) {
  const tops = ["#ff8aa8", "#ffb347", "#8fd36f", "#6fb6ff", "#c58bff", "#ff7a7a", "#5fd6c4", "#ffd54a"];
  const c = tops[seed % 8], ph = t * (run ? 13 : 3) + seed * 1.7;
  const b = run ? -Math.abs(Math.sin(ph)) * h * 0.07 : Math.sin(ph) * h * 0.012;
  const sw = Math.sin(ph) * h * 0.12 * (run ? 1 : 0.2);
  const hair = ["#3a2414", "#222", "#b5651d", "#ffd21f", "#a33"][seed % 5];
  return `<g transform="translate(${f(x)} ${f(y + b)})${dir < 0 ? " scale(-1 1)" : ""}"><ellipse cx="0" cy="${f(-b)}" rx="${f(h * 0.2)}" ry="${f(h * 0.03)}" fill="#2a1230" opacity=".25"/><path d="M${f(-h * 0.06)} ${f(-h * 0.36)} L${f(-h * 0.06 - sw)} 0 M${f(h * 0.06)} ${f(-h * 0.36)} L${f(h * 0.06 + sw)} 0" stroke="#222" stroke-width="${f(h * 0.045)}" stroke-linecap="round"/><path d="M${f(-h * 0.15)} ${f(-h * 0.34)} Q${f(-h * 0.17)} ${f(-h * 0.62)} ${f(-h * 0.07)} ${f(-h * 0.66)} L${f(h * 0.07)} ${f(-h * 0.66)} Q${f(h * 0.17)} ${f(-h * 0.62)} ${f(h * 0.15)} ${f(-h * 0.34)}Z" fill="${c}"/><circle cy="${f(-h * 0.8)}" r="${f(h * 0.15)}" fill="url(#headG)"/><path d="M${f(-h * 0.16)} ${f(-h * 0.84)} Q0 ${f(-h * 1.02)} ${f(h * 0.16)} ${f(-h * 0.84)}" fill="${hair}"/><circle cx="${f(h * 0.05)}" cy="${f(-h * 0.8)}" r="${f(h * 0.035)}" fill="#fff"/><circle cx="${f(-h * 0.05)}" cy="${f(-h * 0.8)}" r="${f(h * 0.035)}" fill="#fff"/><path d="M${f(-h * 0.14)} ${f(-h * 0.58)} L${f(-h * 0.14 - h * 0.1)} ${f(-h * (run ? 0.7 : 0.45) + sw)} M${f(h * 0.14)} ${f(-h * 0.58)} L${f(h * 0.14 + h * 0.1)} ${f(-h * (run ? 0.7 : 0.45) - sw)}" stroke="#222" stroke-width="${f(h * 0.04)}" stroke-linecap="round"/></g>`;
}
// crowd: n figures spread between xa..xb, rows in depth, optionally chasing toward dir
function crowd(t, xa, xb, y, n, h = 150, run = true, dir = 1, rows = 3, off = 0) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const row = i % rows, r = rnd(i * 3 + 1 + off);
    const x = xa + (xb - xa) * ((i * 0.618 + r * 0.2) % 1);
    s += mini(x, y + row * 26 - rows * 10, h * (1 - row * 0.06), i + off, t + r, run, dir);
  }
  return s;
}
// fans HUD: label top-left, counter top-right (pass text like "4 BILLION")
function hud4(o) {
  const lw = o.lab.length * 22 + 60;
  let s = `<g transform="translate(40 36)"><rect width="${lw}" height="64" rx="18" fill="#140c24" opacity=".82"/><rect x="3" y="3" width="${lw - 6}" height="58" rx="15" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><text x="${lw / 2}" y="44" text-anchor="middle" ${FONT} font-size="32" fill="#fff">${o.lab}</text></g>`;
  if (o.fans == null) return s;
  const col = o.col || "#ff7fb0", pop = o.pop || 0;
  s += `<g transform="translate(1380 36)"><rect width="500" height="80" rx="20" fill="#140c24" opacity=".85"/><rect x="3" y="3" width="494" height="74" rx="17" fill="none" stroke="${col}" stroke-opacity=".5" stroke-width="2"/><path transform="translate(50 42) scale(${F2(1 + pop * 0.25)})" d="${o.what === "POWER" ? "M6 -26 L-14 4 L0 4 L-6 26 L16 -6 L2 -6Z" : "M0 16 C-30 -4 -22 -26 -9 -22 C-3 -20 0 -14 0 -10 C0 -14 3 -20 9 -22 C22 -26 30 -4 0 16Z"}" fill="${col}"/><text x="90" y="52" ${FONT} font-size="26" fill="#fff" opacity=".8">${o.what || "FANS"}</text><text x="480" y="54" text-anchor="end" ${FONT} font-size="40" fill="${col}" stroke="#0a0a14" stroke-width="6" paint-order="stroke">${o.fans}</text></g>`;
  return s;
}
const fmtFans = (n) => (n >= 1e9 ? (n / 1e9).toFixed(n >= 1e10 ? 0 : 1).replace(/\.0$/, "") + " BILLION" : n >= 1e6 ? (n / 1e6).toFixed(0) + " MILLION" : n >= 1e3 ? Math.round(n / 1e3) + "K" : String(Math.round(n)));
