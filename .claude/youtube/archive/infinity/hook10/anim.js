// 10 s animated test in the competitor look. Reuses hallwayBG/kid/headDefs/F/lerp/L from still.js
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eo = (x) => 1 - Math.pow(1 - cl(x), 3);
const eio = (x) => {
  x = cl(x);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const back = (x) => {
  x = cl(x);
  const c = 1.7;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
const blinkAt = (t, seed) => {
  const p = 2.7 + seed * 0.6,
    ph = (t + seed) % p;
  return ph < 0.13 ? 1 - Math.abs(ph - 0.065) / 0.065 : 0;
};
const FONT = `font-family="Inter, Arial" font-weight="900"`;
// ---------- cutout puppet (feet at 0,0; ~600 units tall) ----------
function limb(x1, y1, x2, y2, w, col) {
  return `<path d="M${F(x1)} ${F(y1)} L${F(x2)} ${F(y2)}" stroke="${L}" stroke-width="${F(w + 10)}" stroke-linecap="round"/><path d="M${F(x1)} ${F(y1)} L${F(x2)} ${F(y2)}" stroke="${col}" stroke-width="${F(w)}" stroke-linecap="round"/><path d="M${F(x1 - w * 0.18)} ${F(y1)} L${F(x2 - w * 0.18)} ${F(y2)}" stroke="#ffffff" stroke-width="${F(w * 0.18)}" stroke-linecap="round" opacity=".18"/>`;
}
function mitten(x, y, r, rot = 0) {
  return `<g transform="translate(${F(x)} ${F(y)}) rotate(${F(rot)})"><rect x="${F(-r)}" y="${F(-r * 0.9)}" width="${F(2 * r)}" height="${F(1.9 * r)}" rx="${F(r * 0.8)}" fill="url(#hdW)" stroke="${L}" stroke-width="5"/><path d="M${F(-r * 0.35)} ${F(r * 0.95)} v${F(-r * 0.6)} M${F(r * 0.2)} ${F(r * 0.95)} v${F(-r * 0.7)}" stroke="${L}" stroke-width="3.5"/><ellipse cx="${F(-r * 1.0)}" cy="${F(-r * 0.1)}" rx="${F(r * 0.38)}" ry="${F(r * 0.55)}" fill="#efebf5" stroke="${L}" stroke-width="4"/></g>`;
}
function face(r, o) {
  const e = o.expr || "calm",
    lk = (o.look || 0) * r * 0.25,
    bl = o.blink || 0;
  let s = "";
  for (const sd of [-1, 1]) {
    const cx = lk + sd * r * 0.32,
      cy = -r * 0.05;
    if (e === "shock")
      s += `<circle cx="${F(cx)}" cy="${F(cy)}" r="${F(r * 0.19)}" fill="#fff" stroke="${L}" stroke-width="5"/><circle cx="${F(cx + lk * 0.2)}" cy="${F(cy)}" r="${F(r * 0.06)}" fill="${L}"/>`;
    else if (bl > 0.6)
      s += `<path d="M${F(cx - r * 0.1)} ${F(cy)} q${F(r * 0.1)} ${F(r * 0.06)} ${F(r * 0.2)} 0" stroke="${L}" stroke-width="5" fill="none"/>`;
    else
      s += `<ellipse cx="${F(cx)}" cy="${F(cy)}" rx="${F(r * 0.07)}" ry="${F(r * 0.11 * (1 - bl))}" fill="${L}"/><circle cx="${F(cx + r * 0.025)}" cy="${F(cy - r * 0.04)}" r="${F(r * 0.025)}" fill="#fff"/>`;
    const ang =
      e === "angry"
        ? -sd * r * 0.12
        : e === "smug" && sd > 0
          ? -r * 0.1
          : e === "worried"
            ? sd * r * 0.08
            : 0;
    const by = -r * 0.36 - (o.browUp || 0) * r * 0.12 * (sd > 0 ? 1 : 0.4);
    s += `<path d="M${F(cx - r * 0.16)} ${F(by - ang)} L${F(cx + r * 0.16)} ${F(by + ang)}" stroke="${o.zap && sd > 0 ? "#d9a91c" : L}" stroke-width="${o.zap && sd > 0 ? 9 : 7}" stroke-linecap="round"/>`;
  }
  const my = r * 0.42,
    tk = o.talk || 0;
  if (e === "shock")
    s += `<ellipse cx="${F(lk)}" cy="${F(my)}" rx="${F(r * 0.09)}" ry="${F(r * 0.12)}" fill="#7a2030" stroke="${L}" stroke-width="4"/>`;
  else if (tk > 0.1)
    s += `<ellipse cx="${F(lk)}" cy="${F(my)}" rx="${F(r * 0.12)}" ry="${F(r * (0.03 + tk * 0.08))}" fill="#7a2030" stroke="${L}" stroke-width="4"/>`;
  else if (e === "angry")
    s += `<path d="M${F(lk - r * 0.16)} ${F(my + r * 0.04)} q${F(r * 0.16)} ${F(-r * 0.08)} ${F(r * 0.32)} 0" stroke="${L}" stroke-width="6" fill="none"/>`;
  else if (e === "smug")
    s += `<path d="M${F(lk - r * 0.15)} ${F(my)} q${F(r * 0.2)} ${F(r * 0.06)} ${F(r * 0.32)} ${F(-r * 0.06)}" stroke="${L}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  else
    s += `<path d="M${F(lk - r * 0.14)} ${F(my - r * 0.02)} q${F(r * 0.14)} ${F(r * 0.1)} ${F(r * 0.28)} 0" stroke="${L}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  if (o.sweat)
    s += `<path d="M${F(r * 0.7)} ${F(-r * 0.5)} q${F(r * 0.1)} ${F(r * 0.22)} 0 ${F(r * 0.3)} q${F(-r * 0.1)} ${F(-r * 0.08)} 0 ${F(-r * 0.3)}Z" fill="#9fd8ff" stroke="${L}" stroke-width="3"/>`;
  return s;
}
function puppet(o, t) {
  const wd = o.wide || 1,
    bob = Math.sin(t * 3.2 + (o.seed || 0)) * 5,
    br = Math.sin(t * 1.7 + (o.seed || 0)) * 1.5;
  const step = o.step ? Math.sin(o.step) : 0;
  let s = `<ellipse cx="0" cy="4" rx="${F(110 * wd)}" ry="16" fill="#000" opacity=".35" filter="url(#soft)"/>`;
  s += `<g transform="rotate(${F(o.lean || 0)}) translate(0 ${F(bob * 0.3)})">`;
  // legs
  for (const sd of [-1, 1]) {
    const fx = sd * 32 * wd + sd * step * 30;
    s +=
      limb(sd * 30 * wd, -225, fx, -30, 46 * Math.sqrt(wd), o.pants) +
      `<path d="M${F(fx - 34)} -2 Q${F(fx - 34)} -42 ${F(fx + 6)} -42 Q${F(fx + 44)} -42 ${F(fx + 44)} -2Z" fill="${o.shoe}" stroke="${L}" stroke-width="5"/>`;
  }
  // arms (back, then torso, then front)
  const arm = (sd, a) => {
    const [ang, el] = a || [0.12 * sd, 0.15 * sd];
    const sx = sd * 92 * wd,
      sy = -395 + bob;
    const x1 = sx + Math.sin(ang) * 120,
      y1 = sy + Math.cos(ang) * 120,
      x2 = x1 + Math.sin(ang + el) * 115,
      y2 = y1 + Math.cos(ang + el) * 115;
    return {
      svg:
        limb(sx, sy, x1, y1, 44, o.top) +
        limb(x1, y1, x2, y2, 40, o.top) +
        mitten(x2, y2 + 10, 24, (-(ang + el) * 180) / Math.PI),
      x: x2,
      y: y2,
    };
  };
  const A = arm(-1, o.armL),
    B = arm(1, o.armR);
  s += A.svg;
  s += `<path d="M${F(-105 * wd)} ${F(-405 + bob)} L${F(105 * wd)} ${F(-405 + bob)} L${F(95 * wd)} -215 L${F(-95 * wd)} -215Z" fill="${o.top}" stroke="${L}" stroke-width="6" stroke-linejoin="round"/><path d="M${F(-95 * wd)} -230 H${F(95 * wd)}" stroke="#000" stroke-width="16" opacity=".15"/><path d="M${F(60 * wd)} ${F(-395 + bob)} L${F(55 * wd)} -220" stroke="#fff" stroke-width="12" opacity=".12"/>`;
  if (o.zap)
    s += `<path d="M-40 ${F(-400 + bob)} Q0 ${F(-350 + bob)} 40 ${F(-400 + bob)}" fill="none" stroke="${L}" stroke-width="5"/><path d="M-18 ${F(-375 + bob)} v55 M18 ${F(-375 + bob)} v65" stroke="#eef" stroke-width="5" stroke-linecap="round"/><text x="0" y="-250" text-anchor="middle" ${FONT} font-size="70" fill="#e8c23a" stroke="${L}" stroke-width="4" paint-order="stroke">?</text>`;
  if (o.jacket)
    s += `<path d="M-50 ${F(-405 + bob)} L0 ${F(-330 + bob)} L50 ${F(-405 + bob)}" fill="#e8e4ee" stroke="${L}" stroke-width="5"/><path d="M0 ${F(-330 + bob)} V-215" stroke="${L}" stroke-width="4"/>`;
  s += B.svg;
  // neck + head
  const hy = -540 + bob * 1.4,
    r = 120;
  s += `<rect x="-11" y="${F(hy + r - 8)}" width="22" height="${F(-405 + bob - hy - r + 14)}" fill="#ece8f2" stroke="${L}" stroke-width="5"/>`;
  s += `<g transform="translate(0 ${F(hy)}) rotate(${F(o.tilt || br)})">`;
  if (o.zap)
    s += `<path d="M-6 ${-r + 6} l34 -50 l-18 0 l36 -54 l-64 64 l20 0 l-24 40Z" fill="#f2cc3a" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>`;
  else if (o.curl)
    s += `<path d="M-4 ${-r + 2} q-8 -40 20 -46 q22 -2 18 18 q-4 14 -18 8" stroke="${L}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  s += `<circle r="${r}" fill="url(#hd)" stroke="${L}" stroke-width="6"/>`;
  if (o.cap)
    s += `<path d="M${-r + 2} -10 Q${-r} ${-r - 12} 0 ${-r - 12} Q${r} ${-r - 12} ${r - 2} -10Z" fill="${o.cap}" stroke="${L}" stroke-width="6"/><path d="M${F(o.dir * 30)} -26 L${F(o.dir * (r + 70))} -10 L${F(o.dir * 60)} 4Z" fill="${o.cap}" stroke="${L}" stroke-width="6" stroke-linejoin="round"/>`;
  if (o.hair) s += o.hair(r);
  s += face(r, Object.assign({}, o, { look: o.look || 0 }));
  s += `</g></g>`;
  return {
    svg: `<g transform="translate(${F(o.x)} ${F(o.y)}) scale(${F(o.s * (o.dir || 1))} ${F(o.s)})" filter="url(#rim)">${s}</g>`,
    handR: { x: o.x + B.x * o.s * (o.dir || 1), y: o.y + B.y * o.s },
  };
}
// ---------- effects ----------
function ripples(x, y, t, ts, sc = 1) {
  let s = "";
  for (let i = 0; i < 5; i++) {
    const k = (t - ts - i * 0.08) / 0.9;
    if (k < 0 || k > 1) continue;
    s += `<ellipse cx="${F(x)}" cy="${F(y)}" rx="${F((12 + k * 120) * sc)}" ry="${F((30 + k * 240) * sc)}" fill="none" stroke="#a8ecff" stroke-width="${F(7 * (1 - k))}" opacity="${F(1 - k)}" filter="url(#glow)"/>`;
  }
  return s;
}
function dust(x, y, t, n = 16) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = i * 2.4,
      r = 40 + (i % 5) * 26;
    s += `<circle cx="${F(x + Math.cos(a) * r + Math.sin(t * 0.7 + i) * 3)}" cy="${F(y + Math.sin(a) * r * 1.4 + Math.cos(t * 0.6 + i) * 3)}" r="${2 + (i % 3)}" fill="#e6f8ff" opacity="${F(0.6 + 0.3 * Math.sin(t * 3 + i))}"/>`;
  }
  return s;
}
function textRing(cx, cy, rx, ry, t, p, front) {
  if (p <= 0) return "";
  const sc = back(p),
    d = front
      ? `M${cx - rx} ${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`
      : `M${cx + rx} ${cy} A${rx} ${ry} 0 0 0 ${cx - rx} ${cy}`,
    id = (front ? "rf" : "rb") + Math.round(cx);
  const off = (-((t * 9) % 50)).toFixed(1);
  return `<g transform="translate(${cx} ${cy}) scale(${F(sc)}) translate(${-cx} ${-cy})" opacity="${F(cl(p * 3) * (front ? 1 : 0.55))}" ${front ? 'filter="url(#glow)"' : ""}><path id="${id}" d="${d}" fill="none"/><text ${FONT} font-size="${front ? 36 : 30}" fill="#ffd36a" stroke="#7a4a00" stroke-width="${front ? 2 : 0}" letter-spacing="3"><textPath href="#${id}" startOffset="${off}%">CAN'T TOUCH ME · CAN'T TOUCH ME · CAN'T TOUCH ME ·</textPath></text>${front ? `<path d="${d}" stroke="#ffcf5a" stroke-width="3" fill="none" opacity=".8"/>` : ""}</g>`;
}
const SUBS = [
  [0.2, 1.9, "Day one. The biggest kid in school picks you."],
  [2.0, 3.8, '"Hey, new kid."'],
  [3.9, 5.6, "He swings as hard as he can."],
  [5.7, 7.8, "And his fist just... stops. One centimeter away."],
  [7.9, 9.9, "Hits landed on you: zero."],
];
function sub(t) {
  const c = SUBS.find((q) => t >= q[0] && t <= q[1]);
  return c
    ? `<text x="960" y="980" text-anchor="middle" font-family="Inter, Arial" font-weight="600" font-size="48" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke" opacity=".95">${c[2]}</text>`
    : "";
}
// ---------- shots ----------
const ZAP = {
  top: "#3c7f80",
  pants: "#2c3550",
  shoe: "#e6c23a",
  zap: true,
  seed: 1,
};
const BUL = {
  top: "#8c3c46",
  pants: "#3a3040",
  shoe: "#2a2a2a",
  cap: "#2f4c8c",
  jacket: true,
  wide: 1.35,
  seed: 2,
};
function world(t) {
  let w = "",
    cam = [960, 540, 1],
    blur = 4,
    extra = "",
    shake = 0,
    flash = 0;
  const bg = `<g filter="url(#dofV)">${hallwayBG()}${kid(1320, 760, 0.9, "#7a6a50", "")}${kid(1470, 760, 0.85, "#5f7a5a", "")}</g>`;
  if (t < 2.0) {
    // S1 wide: bully slides in, Zap turns head. Slow pan + parallax
    const lt = t,
      bx = lerp(1650, 1180, eo(lt / 1.6));
    blur = 3;
    w += `<g transform="translate(${F(-lt * 20)} 0)">${bg}</g>`;
    w += puppet(
      Object.assign({}, ZAP, {
        x: 760,
        y: 920,
        s: 0.8,
        dir: 1,
        expr: lt > 1.1 ? "worried" : "calm",
        look: lt > 1.1 ? 0.8 : 0,
        blink: blinkAt(t, 1),
      }),
      t,
    ).svg;
    w += puppet(
      Object.assign({}, BUL, {
        x: bx,
        y: 930,
        s: 0.9,
        dir: -1,
        expr: "angry",
        step: lt < 1.6 ? lt * 9 : 0,
        armR: [1.2, 1.7],
        armL: [-0.9, -1.8],
        blink: blinkAt(t, 3),
      }),
      t,
    ).svg;
    cam = [960 + lt * 25, 560, 1.05 + lt * 0.02];
    extra += `<g transform="translate(60 90)"><rect width="200" height="64" rx="10" fill="#14121c" opacity=".75"/><text x="100" y="44" text-anchor="middle" ${FONT} font-size="36" fill="#fff">DAY 1</text></g>`;
  } else if (t < 3.8) {
    // S2 medium on bully: talks, then wind-up (anticipation)
    const lt = t - 2.0,
      wind = eio((lt - 0.9) / 0.8);
    blur = 7;
    w += bg;
    w += puppet(
      Object.assign({}, BUL, {
        x: 1100,
        y: 1180,
        s: 1.35,
        dir: -1,
        expr: "angry",
        talk: lt < 0.9 ? Math.abs(Math.sin(lt * 18)) : 0,
        lean: -6 * wind,
        armR: [lerp(0.4, -1.1, wind), lerp(0.4, 2.4, wind)],
        armL: [-0.3, -0.4],
        blink: blinkAt(t, 3),
      }),
      t,
    ).svg;
    w += `<g filter="url(#dof2)">${puppet(Object.assign({}, ZAP, { x: 300, y: 1260, s: 1.5, dir: 1, expr: "calm" }), t).svg}</g>`;
    cam = [960, 540, 1 + lt * 0.04];
  } else if (t < 5.7) {
    // S3 two-shot: punch fires, stops 1 cm away
    const lt = t - 3.8,
      go = eo((lt - 0.15) / 0.16),
      STOP = 3.8 + 0.31;
    blur = 5;
    w += bg;
    w += `<circle cx="730" cy="510" r="${F(235 + 6 * Math.sin(t * 4))}" fill="#7fe0ff" opacity="${F(0.08 + 0.08 * go)}"/>`;
    const z = puppet(
      Object.assign({}, ZAP, {
        x: 720,
        y: 1150,
        s: 1.15,
        dir: 1,
        expr: go >= 1 && lt > 0.8 ? "smug" : "calm",
        blink: blinkAt(t, 1),
      }),
      t,
    );
    w += textRing(720, 382, 175, 46, t, (t - STOP - 0.3) / 0.6, false);
    w += z.svg + textRing(720, 382, 175, 46, t, (t - STOP - 0.3) / 0.6, true);
    const bx = lerp(1380, 1327, go);
    const b = puppet(
      Object.assign({}, BUL, {
        x: bx,
        y: 1170,
        s: 1.3,
        dir: -1,
        expr: "angry",
        lean: 0,
        armR: [lerp(-1.1, 2.05, go), lerp(2.4, 0, go)],
        armL: [-0.3, -0.4],
      }),
      t,
    );
    w += b.svg;
    if (go > 0 && go < 1)
      w += `<path d="M${F(b.handR.x + 40)} ${F(b.handR.y - 20)} h220 M${F(b.handR.x + 40)} ${F(b.handR.y + 10)} h300 M${F(b.handR.x + 40)} ${F(b.handR.y + 40)} h180" stroke="${L}" stroke-width="6" opacity=".6"/>`;
    w +=
      ripples(b.handR.x - 40, b.handR.y + 10, t, STOP) +
      (t > STOP ? dust(b.handR.x - 30, b.handR.y + 10, t) : "");
    cam = [960, 560, 1.02 + lt * 0.03];
    shake = t > STOP && t < STOP + 0.25 ? 9 : 0;
    flash = t > STOP && t < STOP + 0.07 ? 0.45 : 0;
  } else if (t < 7.8) {
    // S4 close-up push-in, rack focus from fist (fg) to Zap's face
    const lt = t - 5.7,
      rack = eio((lt - 0.4) / 0.8);
    blur = 6;
    w += bg;
    w += `<circle cx="730" cy="510" r="${F(240 + 6 * Math.sin(t * 4))}" fill="#7fe0ff" opacity=".14"/>`;
    w += textRing(720, 382, 175, 46, t, 1, false);
    w += `<g filter="url(#rack${rack > 0.5 ? "B" : "A"})">${puppet(Object.assign({}, ZAP, { x: 720, y: 1150, s: 1.15, dir: 1, expr: lt > 1.0 ? "smug" : "calm", browUp: cl((lt - 0.9) / 0.3), look: 0.4, blink: blinkAt(t + 0.6, 1) }), t).svg}</g>`;
    w += textRing(720, 382, 175, 46, t, 1, true);
    const trem = Math.sin(t * 55) * 3;
    w += `<g filter="url(#rack${rack > 0.5 ? "A" : "B"})">${puppet(Object.assign({}, BUL, { x: 1327 + trem, y: 1170, s: 1.3, dir: -1, expr: "shock", sweat: lt > 0.9, lean: 0, armR: [2.05, 0], armL: [-0.3, -0.4] }), t).svg}</g>`;
    w +=
      ripples(890, 515, t, 5.7 + (lt % 0.9 < 0.05 ? lt : 99)) +
      dust(905, 515, t);
    const p = cl((lt - 1.2) / 0.3);
    w += `<g opacity="${F(p)}"><path d="M862 450 V420 M888 450 V420 M862 432 H888" stroke="#ff6a6a" stroke-width="5"/><text x="875" y="408" text-anchor="middle" ${FONT} font-size="30" fill="#ff6a6a" stroke="#000" stroke-width="4" paint-order="stroke">1 CM</text></g>`;
    cam = [830, 470, lerp(1.6, 1.9, eio(lt / 2.1))];
  } else {
    // S5 wide: infinity pushes him back, he slides and falls; Zap shrugs
    const lt = t - 7.8,
      k = eo((lt - 0.35) / 0.9),
      fall = cl((lt - 0.9) / 0.4);
    blur = 3;
    w += bg;
    w += `<circle cx="760" cy="640" r="${F(150 + 10 * Math.sin(t * 4))}" fill="#7fe0ff" opacity=".1"/>`;
    w += puppet(
      Object.assign({}, ZAP, {
        x: 760,
        y: 920,
        s: 0.8,
        dir: 1,
        expr: lt > 1.2 ? "smug" : "calm",
        armL: lt > 1.2 ? [-2.4, -0.6] : undefined,
        armR: lt > 1.2 ? [2.4, 0.6] : undefined,
        blink: blinkAt(t, 1),
      }),
      t,
    ).svg;
    const bx = lerp(980, 1560, k);
    w += puppet(
      Object.assign({}, BUL, {
        x: bx,
        y: 930 + fall * 20,
        s: 0.9,
        dir: -1,
        expr: "shock",
        lean: lerp(10, -55, fall),
        armR: [lerp(1.6, -2.5, fall), 0.3],
        armL: [lerp(-0.3, 2.6, fall), -0.3],
      }),
      t,
    ).svg;
    if (k > 0 && k < 1)
      for (let i = 0; i < 6; i++)
        w += `<circle cx="${F(bx - 70 - i * 45)}" cy="${F(925 - (i % 2) * 15)}" r="${F(14 + i * 4)}" fill="#cfc8dc" stroke="${L}" stroke-width="3" opacity="${F(1 - k)}"/>`;
    w += ripples(870, 760, t, 7.8 + 0.35, 0.8);
    cam = [1080, 600, 1.08 - lt * 0.02];
    shake = lt > 1.25 && lt < 1.45 ? 6 : 0;
    if (t > 9.15)
      extra += `<g opacity="${F(cl((t - 9.15) / 0.3))}"><rect width="1920" height="1080" fill="#0c0a12" opacity=".72"/><text x="960" y="520" text-anchor="middle" ${FONT} font-size="96" fill="#fff">WHAT IF YOU HAD</text><text x="960" y="650" text-anchor="middle" ${FONT} font-size="140" fill="#9fe6ff" filter="url(#glow)">INFINITY?</text></g>`;
  }
  return { w, cam, blur, extra, shake, flash };
}
window.renderAt = (t) => {
  const r = world(t);
  const [cx, cy, z] = r.cam,
    hx = r.shake ? Math.sin(t * 90) * r.shake : 0,
    hy = r.shake ? Math.cos(t * 70) * r.shake : 0;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs>${headDefs()}<filter id="dofV"><feGaussianBlur stdDeviation="${r.blur}"/></filter><filter id="rackA"><feGaussianBlur stdDeviation="0.01"/></filter><filter id="rackB"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="rim" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="4" result="d"/><feFlood flood-color="#ffd9a8" flood-opacity=".55"/><feComposite in2="d" operator="in" result="c"/><feGaussianBlur in="c" stdDeviation="5" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  s += `<g transform="translate(${F(960 + hx)} ${F(540 + hy)}) scale(${F(z)}) translate(${F(-cx)} ${F(-cy)})">${r.w}</g>`;
  s += `<rect width="1920" height="1080" fill="#4a2f6a" opacity=".16" style="mix-blend-mode:multiply"/><rect width="1920" height="1080" fill="url(#vig)"/>`;
  s += r.extra + sub(t);
  if (r.flash)
    s += `<rect width="1920" height="1080" fill="#fff" opacity="${r.flash}"/>`;
  for (const c of [2.0, 3.8, 5.7, 7.8])
    if (t >= c && t < c + 0.06)
      s += `<rect width="1920" height="1080" fill="#000" opacity=".5"/>`;
  s += `<rect width="1920" height="64" fill="#000"/><rect y="1016" width="1920" height="64" fill="#000"/></svg>`;
  document.getElementById("st").innerHTML = s;
  return true;
};
window.ready = true;
