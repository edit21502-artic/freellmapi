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

// Zap whose blinks drop bills onto the ground in front of him
function zapG(t, x, y, o = {}) {
  const h = o.h || 330,
    bl = o.blinks || [];
  const p = Object.assign(
    {
      h,
      blink: blinkAt(t, bl),
      talk: talkAmt(t, o.sp || "Z"),
      expr: o.expr || "happy",
    },
    o.p || {},
  );
  const Z = o.old ? OLDZAP(p) : ZAP(p);
  let s = "";
  const P = placed(x, y, Z);
  let ground = "";
  for (const bt of bl) {
    const gx =
        x +
        (rnd(bt * 3) - 0.5) * h * 0.5 +
        (o.trail ? -o.trail * (t - bt) * 0 : 0),
      gy = y + 8 + rnd(bt * 7) * 30;
    if (t >= bt + FALL) {
      if (!o.noKeep)
        ground += flatBill(
          o.trailX ? o.trailX(bt) : gx,
          gy,
          h / 760,
          (rnd(bt) - 0.5) * 160,
        );
    } else
      s += fallingBill(
        t,
        bt + 0.04,
        o.trailX ? o.trailX(bt) : gx,
        gy,
        h / 760,
        bt * 7,
        FALL,
        o.drop || h * 1.1,
      );
    if (t >= bt + FALL && t < bt + FALL + 0.4 && !o.noThwip)
      s += thwip(gx, gy - 20, t, bt + FALL);
  }
  return { svg: ground + P.svg + s, hand: P.hand };
}
const OLDZAP = (p) =>
  Object.assign(
    ZAP({ h: 340 }),
    {
      tuftC: "#d8cf9a",
      browC: "#f0f0f0",
      glasses: true,
      mustache: true,
      holdR: `<rect x="-4" y="0" width="8" height="150" rx="4" fill="#6a4a2a"/><path d="M-4 0 q-4 -24 22 -24" stroke="#6a4a2a" stroke-width="8" fill="none"/>`,
      aR: 0.25,
      eR: -0.1,
    },
    p,
  );
const OLDLEO = (p) =>
  Object.assign(LEO({ h: 320, top: "#c06a3a", beard: true, glasses: true }), p);
const ROSA = (p) =>
  Object.assign(
    MOM({
      h: 320,
      top: "#7a6a9a",
      dark: "#4a3a6a",
      apron: false,
      browC: "#eee",
      glasses: true,
    }),
    p,
  );
const GRANDKID = (p) =>
  Object.assign(KIKI({ h: 240, top: "#2fbfb0", dark: "#1a7d77" }), p);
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
const patelP = (t, x, y, p = {}) =>
  placed(
    x,
    y,
    CASHIER(
      Object.assign(
        {
          talk: talkAmt(t, "C"),
          blink: idleBlink(t, 6),
          look: -0.8,
          expr: "happy",
          hairShort: "#2a1a10",
          top: "#e08a3a",
          dark: "#a05a1a",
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
function hud2(o) {
  if (!o) return "";
  let s = `<g transform="translate(40 36)"><rect width="${o.lab.length * 22 + 60}" height="64" rx="18" fill="#140c24" opacity=".82"/><text x="${(o.lab.length * 22 + 60) / 2}" y="44" text-anchor="middle" ${FONT} font-size="32" fill="#fff">${o.lab}</text></g>`;
  const pop = o.pop || 0;
  s += `<g transform="translate(1450 36)"><rect width="430" height="${o.price ? 118 : 72}" rx="20" fill="#140c24" opacity=".82"/>${bill(52, 36, 0.42, -8)}<g transform="translate(260 52) scale(${F2(1 + pop * 0.12)})"><text text-anchor="middle" ${FONT} font-size="42" fill="#7dff8a" stroke="#0a2a10" stroke-width="6" paint-order="stroke">${money(o.amt)}</text></g>${o.price ? `<text x="26" y="100" ${FONT} font-size="24" fill="#ffd21f">SANDWICH:</text><text x="400" y="100" text-anchor="end" ${FONT} font-size="30" fill="${o.priceCol || "#fff"}">${o.price}</text>` : ""}</g>`;
  return s;
}

// ---------- shots ----------
const SH = [];
const shot = (a, fn) => SH.push({ a, fn });

// s00 HOOK
{
  const b0 = [WT(0, /blink/i) - 0.05, WT(0, /rich/i) - 0.3, 3.2];
  shot(0, (t, lt) => ({
    w:
      bedroom(t, "dawn") +
      zapG(t, 1000, 930, { blinks: b0, expr: lt > 2 ? "wow" : "happy" }).svg +
      bedroomLight(t),
    cam: [1000, 700, lerp(1.8, 2.1, eo(lt / 4))],
    hud: { lab: "DAY 1", amt: landed(t, b0) },
  }));
  shot(T0(1) - 0.1, (t, lt) => {
    let w = oldStreet(t) + windBills(t, 26, -400, 2300, 300, 1000, 3, 1.4);
    const W = walkP(t, T0(1) - 0.1, 4.2, 700, 1000, 4);
    w += zapG(t, W.x, 950, {
      old: true,
      p: Object.assign(W.p, { expr: "sad", aR: 0.25 }),
    }).svg;
    w += generic(t, 1400, 960, 7, { expr: "neutral", look: -0.5 });
    return {
      w,
      cam: [W.x + 100, 620, lerp(1.2, 1.45, eo(lt / 4))],
      hud: {
        lab: "YEAR 50",
        amt: 292000000,
        price: "$1,000",
        priceCol: "#ff5a5a",
      },
      grade: "#40205a",
    };
  });
  shot(T0(2) - 0.1, (t, lt) => {
    const bt = WT(2, /blinking/i) + 0.1;
    let s =
      `<rect width="1920" height="1080" fill="#140c24"/>` +
      bigEye(960, 520, 260, blinkAt(t, [bt]), Math.sin(t * 2) * 0.3);
    s += fallingBill(t, bt + 0.05, 960, 1250, 4.2, 3, 0.9, 1500);
    s += popText(
      960,
      230,
      "WHY?",
      (t - WT(2, /Why/i)) / 0.6,
      170,
      "#ffd21f",
      -5,
    );
    return {
      ov: s,
      shake: t > bt + 0.85 && t < bt + 1.2 ? 14 : 0,
      flash: t > bt + 0.88 && t < bt + 0.96,
    };
  });
}

// s01 first blink (bedroom)
{
  const bA = [WT(3, /blink/i)],
    bB = [WT(5, /blink/i)],
    b3 = [WT(7, /Blink/, 0), WT(7, /Blink/, 1), WT(7, /Blink/, 2)];
  const all = [...bA, ...bB, ...b3];
  const H = (t) => ({
    lab: "DAY 1",
    amt: landed(t, all),
    pop: all.reduce((m, b) => Math.max(m, pulse(t, b + FALL, 0.25)), 0),
  });
  const Z = (t, p = {}) => zapG(t, 960, 930, { blinks: all, p });
  shot(T0(3) - 0.7, (t, lt) => {
    const wake = eo((t - T0(3)) / 1.2),
      down = eo((t - T0(3) - 2.6) / 0.6);
    return {
      w:
        bedroom(t, "dawn") +
        Z(t, {
          aL: lerp(-0.15, -2.8, wake * (1 - down)),
          aR: lerp(0.15, 2.8, wake * (1 - down)),
          expr: t < WT(3, /flutters/i) ? "happy" : "wow",
          lookY: t > WT(3, /flutters/i) ? 0.8 : 0,
          blink: Math.max(blinkAt(t, bA), t < T0(3) + 0.4 ? 1 : 0),
        }).svg +
        bedroomLight(t),
      cam: [960, 650, lerp(1.3, 1.7, eio(lt / 7))],
      hud: H(t),
    };
  });
  shot(T0(4), (t, lt) => ({
    w:
      bedroom(t, "dawn") +
      Z(t, { lookY: 1, expr: "wow" }).svg +
      bedroomLight(t) +
      sparkleAt(960, 945, t, T0(4) + 0.5),
    cam: [970, 880, lerp(3.2, 3.6, lt / 3.8)],
    hud: H(t),
  }));
  shot(T0(5), (t, lt) => ({
    w:
      bedroom(t, "dawn") +
      Z(t, { lookY: 0.9, expr: "wow" }).svg +
      bedroomLight(t),
    cam: [960, 780, 2.2],
    hud: H(t),
  }));
  shot(T0(6) - 0.1, (t, lt) => ({
    w:
      bedroom(t, "dawn") +
      Z(t, {
        expr: "shock",
        mouthOpen: 1.2,
        aL: -0.4,
        eL: -2.2,
        aR: 0.4,
        eR: 2.2,
      }).svg +
      bedroomLight(t),
    cam: [960, 660, lerp(3.3, 3.6, lt / 3)],
    hud: H(t),
  }));
  shot(T0(7) - 0.2, (t, lt) => {
    let w =
      bedroom(t, "dawn") +
      Z(t, { expr: "wow", lookY: 0.7 }).svg +
      bedroomLight(t);
    for (const b of b3)
      w += popText(1120, 760, "+$1", (t - b - FALL) / 0.5, 64, "#7dff8a", -8);
    return { w, cam: [980, 760, 2.0], hud: H(t) };
  });
  shot(T0(8) - 0.1, (t, lt) => {
    const jp = Math.abs(Math.sin(lt * 5.5)) * -70 * clamp(1 - lt / 2.4);
    return {
      w:
        bedroom(t, "dawn") +
        Z(t, {
          jump: jp,
          sq: jp > -8 ? 0.93 : 1.04,
          aL: -2.6,
          aR: 2.6,
          eL: -0.4,
          eR: 0.4,
          expr: "wow",
          look: -0.8,
        }).svg +
        bedroomLight(t) +
        bubble(1140, 520, "MOM!!", (t - T0(8)) / 0.3, 46, -1),
      cam: [960, 640, 1.55],
      hud: H(t),
    };
  });
}

// s02 rules
{
  const AM = 5;
  const bl = every(T0(9) + 1.5, T1(12), 3.4);
  const H = (t) => ({ lab: "DAY 1", amt: AM + landed(t, bl) });
  shot(T0(9) - 0.5, (t, lt) => {
    let w =
      bedroom(t, "day") +
      scatter(5, 880, 1060, 940, 975, 3) +
      zapG(t, 760, 930, { blinks: bl, p: { look: 0.6 } }).svg +
      bedroomLight(t);
    const ov =
      ruleCard(1260, 330, (t - WT(9, /blink/i)) * 1, 1, "1 BLINK = $1") +
      ruleCard(
        1260,
        520,
        (t - WT(9, /falls/i)) * 1,
        2,
        "IT FALLS WHERE YOU ARE",
        "#7dff8a",
      );
    return { w, cam: [960, 600, 1.3], hud: H(t), ov };
  });
  shot(T0(10), (t, lt) => {
    let w =
      bedroom(t, "day") +
      scatter(6, 880, 1060, 940, 975, 3) +
      zapG(t, 760, 930, {
        blinks: bl,
        p: {
          look: 0.6,
          aR: 0.6,
          eR: 0.8,
          holdR: lt > 1.5 ? bill(0, -8, 0.36, 10) : "",
        },
      }).svg +
      bedroomLight(t);
    const ov =
      ruleCard(1260, 330, 1, 1, "1 BLINK = $1") +
      ruleCard(1260, 520, 1, 2, "IT FALLS WHERE YOU ARE", "#7dff8a") +
      ruleCard(
        1260,
        710,
        (t - WT(10, /anyone/i)) * 1,
        3,
        "ANYONE CAN TAKE IT",
        "#ff8a5c",
      );
    return { w, cam: [960, 600, 1.3], hud: H(t), ov };
  });
  shot(T0(11), (t, lt) => ({
    w:
      bedroom(t, "day") +
      scatter(7, 800, 1120, 940, 975, 3) +
      zapG(t, 960, 930, {
        blinks: bl,
        p: {
          expr: "wow",
          aL: -2.6,
          aR: 2.6,
          jump: -Math.abs(Math.sin(lt * 5)) * 50,
        },
      }).svg +
      bedroomLight(t),
    cam: [960, 620, 2.2],
    hud: H(t),
  }));
  shot(T0(12), (t, lt) => {
    let w =
      bedroom(t, "day") +
      scatter(8, 800, 1120, 940, 975, 3) +
      zapG(t, 960, 930, { blinks: bl, p: { expr: "happy", look: 0.4 } }).svg +
      bedroomLight(t);
    const ov = `<g opacity="${F2(0.85 + 0.15 * Math.sin(t * 6))}">${ruleCard(960, 260, 1, 3, "ANYONE CAN TAKE IT", "#ff5a5a")}</g>`;
    return {
      w,
      cam: [960, 640, lerp(1.7, 2.1, eio(lt / 6))],
      hud: H(t),
      ov,
      grade: "#200030",
    };
  });
}

// s03 quick question
{
  shot(T0(13) - 0.5, (t, lt) => {
    let s =
      board(t) +
      bigEye(
        960,
        470,
        170,
        blinkAt(t, every(T0(13), T1(15), 3.0)),
        Math.sin(t) * 0.3,
      );
    s += popText(
      960,
      150,
      "QUICK QUESTION",
      (lt - 0.5) / 0.5,
      76,
      "#ffd21f",
      -2,
    );
    if (t > T0(13) + 2.2)
      s += `<text x="960" y="800" text-anchor="middle" ${FONT} font-size="62" fill="#fff" opacity="${F2(clamp((t - T0(13) - 2.2) * 3))}">BLINKS IN 1 MINUTE = ?</text>`;
    if (t > T0(13) + 4)
      s += `<g transform="translate(1580 760) scale(${F2(back(clamp((t - T0(13) - 4) * 3)))})"><rect x="-150" y="-60" width="300" height="120" rx="24" fill="#fff"/><path d="M-90 60 l-10 40 l50 -40z" fill="#fff"/><text y="16" text-anchor="middle" ${FONT} font-size="40" fill="#14101f">YOUR GUESS?</text></g>`;
    return { ov: s };
  });
  shot(T0(14), (t, lt) => {
    const n = Math.min(20, Math.floor(lt * 4.5));
    let s =
      board(t) +
      bigEye(620, 470, 150, (lt * 4.5) % 1 < 0.15 && n < 20 ? 1 : 0) +
      clockIcon(1300, 380, 120, t);
    s += `<text x="1300" y="620" text-anchor="middle" ${FONT} font-size="120" fill="#7dff8a">${n}</text><text x="1300" y="700" text-anchor="middle" ${FONT} font-size="44" fill="#fff">BLINKS / MINUTE</text>`;
    s += popText(
      960,
      880,
      "15–20 EVERY MINUTE",
      (lt - 3.5) / 0.5,
      70,
      "#ffd21f",
      -2,
    );
    return { ov: s };
  });
  shot(T0(15), (t, lt) => {
    let s = board(t) + clockIcon(480, 420, 170, t * 6);
    s += popText(
      480,
      680,
      "16 HOURS",
      (t - WT(15, /sixteen/i)) / 0.5,
      76,
      "#fff",
      -2,
    );
    const ts = WT(15, /sixteen/i, 1),
      td = WT(15, /dollars/i);
    const v = Math.round(16000 * eo((t - ts) / 2.5));
    if (t > ts)
      s += `<text x="1300" y="470" text-anchor="middle" ${FONT} font-size="150" fill="#7dff8a" stroke="#0a2a10" stroke-width="10" paint-order="stroke">${money(v)}</text>`;
    s += popText(
      1300,
      640,
      "EVERY DAY",
      (t - WT(15, /every/i)) / 0.5,
      80,
      "#ffd21f",
      3,
    );
    for (let i = 0; i < 12; i++)
      s += fallingBill(
        t,
        ts + i * 0.4,
        1000 + rnd(i) * 700,
        1000,
        1.0,
        i,
        1.2,
        900,
      );
    return { ov: s };
  });
}

// s04 walk to school
{
  const AM = 140;
  const bl = every(T0(16) + 0.8, T1(22), 2.6);
  const H = (t) => ({ lab: "DAY 1", amt: AM + landed(t, bl) });
  // Zap walks steadily to the right across the whole section
  const zx = (t) => lerp(200, 1900, clamp((t - T0(16)) / (T1(22) - T0(16))));
  const trailX = (bt) => zx(bt) - 30;
  const Zw = (t, extra = {}) =>
    zapG(
      t,
      zx(t),
      950,
      Object.assign(
        {
          blinks: bl,
          trailX,
          p: { walk: t * 7.5, walkA: 1, dir: 1, expr: "happy" },
        },
        extra,
      ),
    );
  const camF = (t, z = 1.15, dy = 0) => [zx(t) + 120, 620 + dy, z];
  shot(T0(16) - 0.6, (t, lt) => ({
    w: street(t, "day") + Zw(t).svg,
    cam: camF(t, lerp(1.0, 1.2, eo(lt / 5))),
    hud: H(t),
  }));
  shot(T0(17), (t, lt) => {
    let w = street(t, "day") + Zw(t).svg;
    const dx = zx(T0(17)) - 300,
      pick = t > WT(17, /Picks/i);
    w += generic(
      t,
      dx,
      960,
      3,
      pick
        ? Object.assign(bendPick(t), { expr: "shock", look: 0.8, lookY: 0 })
        : { look: 0.9, expr: "wow" },
    );
    w += `<g transform="translate(${dx - 110} 965)"><ellipse cx="0" cy="-30" rx="50" ry="30" fill="#c08a5a"/><circle cx="45" cy="-55" r="22" fill="#c08a5a"/><path d="M58 -70 l10 -16 l4 18Z" fill="#8a5a3a"/><rect x="-35" y="-10" width="8" height="12" fill="#8a5a3a"/><rect x="25" y="-10" width="8" height="12" fill="#8a5a3a"/><circle cx="52" cy="-58" r="4" fill="#111"/></g><path d="M${dx - 60} ${940} Q${dx - 40} 900 ${dx - 8} 880" stroke="#c0203a" stroke-width="4" fill="none"/>`;
    return { w, cam: [zx(t) - 60, 650, 1.6], hud: H(t) };
  });
  shot(T0(18), (t, lt) => {
    let w = street(t, "day") + Zw(t).svg;
    const bx = zx(T0(18)) - 330;
    const k = eo((t - T0(18)) / 0.8);
    w += `<g transform="translate(${f(lerp(bx + 600, bx + 200, k))} 960)">${carIcon(0, 0, 0.6, "#ffb02e")}</g>`;
    w += generic(t, lerp(bx + 600, bx + 120, k), 960, 9, {
      cap: "#ff5a5a",
      expr: "wow",
      look: -0.9,
      walk: t * 9,
      walkA: 1 - k,
      dir: -1,
    });
    const ux = bx - 260;
    w += placed(
      ux,
      960,
      OLDMAN({
        dress: true,
        beard: false,
        hatOld: false,
        bun: true,
        top: "#7a6a9a",
        blink: idleBlink(t, 3),
        expr: "wow",
        look: 0.8,
        aR: -2.6,
        eR: 0.2,
        holdR: `<path d="M-90 -40 Q0 60 90 -40Z" fill="#ff5fa2"/><rect x="-3" y="-40" width="6" height="90" fill="#333"/>`,
      }),
    ).svg;
    for (let i = 0; i < 3; i++)
      w += fallingBill(
        t,
        WT(18, /umbrella/i) + i * 0.4,
        ux + (i - 1) * 40,
        860,
        0.4,
        i + 9,
        0.8,
        500,
      );
    return { w, cam: [zx(t) - 150, 620, 1.2], hud: H(t) };
  });
  shot(T0(19), (t, lt) => {
    let w = street(t, "day");
    for (let i = 0; i < 12; i++)
      w += generic(
        t,
        zx(t) - 260 - i * 105 - (i % 3) * 20,
        960 + (i % 2) * 18,
        20 + i,
        {
          walk: t * 7.5 + i,
          walkA: 1,
          dir: 1,
          look: 0.9,
          expr: ["wow", "happy", "shock"][i % 3],
          holdR: i % 3 === 0 ? bill(0, -8, 0.3, 10) : "",
        },
      );
    w += Zw(t).svg;
    return {
      w,
      cam: [zx(t) - 450, 600, 0.95],
      hud: H(t),
      ov: popText(
        960,
        200,
        "12 FOLLOWERS",
        (lt - 1.5) / 0.5,
        80,
        "#ffd21f",
        -3,
      ),
    };
  });
  shot(T0(20) - 0.1, (t, lt) => {
    let w = street(t, "day");
    const x = zx(T0(20));
    for (let i = 0; i < 6; i++)
      w += generic(t, x - 260 - i * 110, 960 + (i % 2) * 18, 20 + i, {
        look: 0.9,
        expr: "wow",
      });
    w += zapG(t, x, 950, {
      blinks: bl,
      trailX,
      p: { expr: "worried", look: -0.9, aL: -2.2, eL: -0.6 },
    }).svg;
    return { w, cam: [x - 150, 640, 2.0], hud: H(t) };
  });
  shot(T0(21), (t, lt) => {
    let w = street(t, "day");
    const x = zx(t);
    const g = WT(21, /groceries/i),
      sc = WT(21, /scooter/i),
      hn = WT(21, /horns/i);
    // groceries drop: apples bounce
    const gx = x - 420;
    w += generic(t, gx, 960, 14, {
      dress: true,
      expr: "shock",
      look: 0.9,
      aL: -2.4,
      aR: 2.4,
    });
    for (let i = 0; i < 5; i++) {
      const k = t - g - i * 0.05;
      if (k > 0) {
        const vy = -500 + i * 40,
          yy = Math.min(960, 820 + vy * k + 1600 * k * k);
        w += `<circle cx="${f(gx + (i - 2) * 30 + k * 80 * (i - 2))}" cy="${f(yy)}" r="14" fill="${i % 2 ? "#ff4d4d" : "#ffcf3a"}"/>`;
      }
    }
    const kk = clamp((t - sc) / 0.6);
    w += `<g transform="rotate(${f(kk * 80)} ${x - 700} 960)">${generic(t, x - 700, 960, 15, { cap: "#3a8cff", expr: "shock" })}</g><rect x="${x - 780}" y="950" width="140" height="10" rx="5" fill="#ff5a5a"/>`;
    w += Zw(t).svg;
    for (let i = 0; i < 3; i++)
      w += carIcon(
        x + 300 + i * 320,
        1060,
        0.9,
        ["#3a8cff", "#ffb02e", "#7dd87d"][i],
      );
    if (t > hn)
      w +=
        popText(x + 600, 860, "HONK!", (t - hn) / 0.4, 70, "#fff", 6) +
        popText(x + 300, 900, "BEEP!", (t - hn - 0.5) / 0.4, 60, "#ffd21f", -6);
    return { w, cam: [x - 100, 640, 1.0], hud: H(t) };
  });
  shot(T0(22), (t, lt) => {
    let w = street(t, "day");
    const x = zx(t);
    for (let i = 0; i < 10; i++)
      w += carIcon(
        x - 900 + i * 260,
        1060 + (i % 2) * 20,
        0.9,
        ["#3a8cff", "#ffb02e", "#7dd87d", "#ff5a5a", "#a070ff"][i % 5],
      );
    for (let i = 0; i < 12; i++)
      w += generic(t, x - 260 - i * 110, 950, 30 + i, {
        look: 0.8,
        expr: "wow",
      });
    w += Zw(t).svg;
    return {
      w,
      cam: [x - 300, 560, lerp(0.95, 0.8, eo(lt / 5))],
      hud: H(t),
      ov: popText(960, 200, "TRAFFIC JAM", (lt - 2) / 0.5, 80, "#ff5a5a", 3),
    };
  });
}

// s05 the store
{
  const AM = 420;
  const b40 = every(WT(26, /blink/i), WT(26, /blink/i) + 2.0, 0.05);
  const bg = every(T0(27), T1(30), 3.2);
  const H = (t) => ({ lab: "DAY 1", amt: AM + landed(t, b40) + landed(t, bg) });
  const zx = 900;
  const pat = (t, p = {}) => patelP(t, 1500, 770, p).svg + storeFront(t);
  const counterPile = (t) => {
    const n = landed(t, b40);
    return n ? moneyFloor(Math.min(70, n * 2), 1250, 1450, 640, t, 5) : "";
  };
  shot(T0(23) - 0.5, (t, lt) => {
    const W = walkP(t, T0(23) - 0.5, 3.0, -150, zx);
    return {
      w:
        store(t) +
        pat(t) +
        zapG(t, W.x, 920, { p: Object.assign(W.p, { expr: "wow", look: 0.8 }) })
          .svg,
      cam: [lerp(700, 960, eo(lt / 3)), 580, 1.05],
      hud: H(t),
    };
  });
  shot(T0(24), (t, lt) => ({
    w:
      store(t) +
      pat(t) +
      zapG(t, zx, 920, { p: { expr: "wow", aL: -2.4, aR: 2.4, look: 0.8 } })
        .svg,
    cam: [zx + 40, 650, 2.4],
    hud: H(t),
  }));
  shot(T0(25), (t, lt) => ({
    w:
      store(t) +
      zapG(t, zx, 920, { p: { look: 0.8 } }).svg +
      pat(t, { aR: -0.4, eR: -1.6 }),
    cam: [1480, 520, 2.4],
    hud: H(t),
  }));
  shot(T0(26), (t, lt) => {
    // rapid blinks: bills rain onto the counter
    let w = store(t) + pat(t, { expr: t > b40[0] + 0.5 ? "shock" : "happy" });
    w += zapG(t, zx, 920, {
      blinks: b40,
      noKeep: true,
      noThwip: true,
      p: {
        expr: "smug",
        look: 0.8,
        blink:
          t > b40[0] && t < b40[b40.length - 1]
            ? Math.sin(t * 60) > 0
              ? 1
              : 0
            : 0,
      },
    }).svg;
    w += counterPile(t);
    for (const b of b40)
      w += fallingBill(
        t,
        b,
        1260 + rnd(b * 9) * 180,
        630,
        0.42,
        b * 3,
        0.7,
        420,
      );
    const n = Math.min(40, landed(t, b40));
    const ov =
      t > b40[0]
        ? `<g transform="translate(960 220)"><text text-anchor="middle" ${FONT} font-size="110" fill="#7dff8a" stroke="#0a2a10" stroke-width="10" paint-order="stroke">×${n}</text></g>`
        : "";
    return { w, cam: [1150, 600, 1.6], hud: H(t), ov };
  });
  shot(T0(27), (t, lt) => ({
    w:
      store(t) +
      zapG(t, zx, 920, { p: { look: 0.8 } }).svg +
      pat(t, { expr: "worried", look: -0.8, aL: -0.4, eL: -2.2 }) +
      counterPile(t),
    cam: [1490, 520, 2.6],
    hud: H(t),
  }));
  shot(T0(28), (t, lt) => ({
    w:
      store(t) +
      pat(t) +
      counterPile(t) +
      zapG(t, zx, 920, { p: { expr: "smug", look: 0.6, aR: -2.2, eR: 1.6 } })
        .svg,
    cam: [zx + 20, 650, 2.6],
    hud: H(t),
  }));
  shot(T0(29), (t, lt) => {
    let w = store(t) + pat(t, { look: -0.4 }) + counterPile(t);
    for (let i = 0; i < 4; i++)
      w += generic(t, 700 - i * 170, 920, 40 + i, {
        look: 0.9,
        expr: "happy",
        holdR: bill(0, -8, 0.34, 10),
        aR: -1.6,
        eR: 1.0,
      });
    w += zapG(t, 980, 920, { blinks: bg, p: { look: -0.6 } }).svg;
    return {
      w,
      cam: [900, 600, 1.15],
      hud: H(t),
      ov: popText(500, 300, "YOUR DOLLARS", (lt - 2) / 0.5, 64, "#7dff8a", -3),
    };
  });
  shot(T0(30), (t, lt) => {
    // night: Mr. Patel alone at the register
    let w =
      store(t) +
      `<rect x="-600" y="-300" width="3120" height="1600" fill="#0a0a30" opacity=".45"/>` +
      pat(t, { expr: "worried", lookY: 0.7 }) +
      moneyFloor(90, 1240, 1480, 640, t, 7) +
      `<circle cx="1500" cy="560" r="360" fill="url(#lampG)" opacity=".5"/>`;
    const ov =
      popText(
        560,
        300,
        "MORE MONEY",
        (t - WT(30, /More/i)) / 0.5,
        80,
        "#7dff8a",
        -3,
      ) +
      popText(
        560,
        440,
        "SAME SNACKS",
        (t - WT(30, /same/i)) / 0.5,
        80,
        "#ffd21f",
        3,
      );
    return { w, cam: [1350, 560, lerp(1.6, 1.9, lt / 8)], hud: H(t), ov };
  });
}

// s06 school
{
  const AM = 5200;
  const bl = every(T0(31) + 0.5, T1(40), 3.0);
  const H = (t) => ({ lab: "DAY 1", amt: AM + landed(t, bl) });
  const zx = 760;
  shot(T0(31) - 0.5, (t, lt) => {
    let w =
      hallway(t) +
      zapG(t, zx, 930, { blinks: bl, p: { expr: "worried", look: 0.3 } }).svg;
    // kids diving after each bill
    for (let i = 0; i < 5; i++) {
      const ph = (t * 0.8 + i * 0.2) % 1;
      const kx = zx + 200 + i * 140;
      w += `<g transform="rotate(${f(-70 * Math.sin(ph * Math.PI))} ${kx} 940)">${generic(t, kx, 940, 50 + i, { expr: "wow", look: -0.9, aL: -2.6, aR: -2.4 })}</g>`;
    }
    return { w: w + hallLight(t), cam: [1050, 620, 1.2], hud: H(t) };
  });
  shot(T0(32), (t, lt) => ({
    w:
      hallway(t) +
      zapG(t, zx, 930, { blinks: bl }).svg +
      leoP(t, 1250, 930, { expr: "wow", look: -1, aL: -2.4, aR: 2.4 }).svg +
      hallLight(t),
    cam: [1250, 650, 2.6],
    hud: H(t),
  }));
  shot(T0(33), (t, lt) => {
    const W = walkP(t, T0(33), 4.6, 400, 1200, 7);
    let w =
      hallway(t) +
      zapG(t, W.x, 930, {
        blinks: bl,
        noKeep: true,
        p: Object.assign({}, W.p, { expr: "happy" }),
        drop: 300,
      }).svg;
    w += leoP(
      t,
      W.x - 260,
      930,
      Object.assign({}, W.p, {
        expr: "happy",
        look: 0.8,
        aR: -1.4,
        eR: 0.6,
        holdR: `<path d="M-50 -30 h100 l-10 80 h-80z" fill="#3a8cff"/><rect x="-50" y="-36" width="100" height="14" rx="6" fill="#2a6ac0"/>`,
      }),
    ).svg;
    return { w: w + hallLight(t), cam: [W.x - 100, 620, 1.5], hud: H(t) };
  });
  shot(T0(34), (t, lt) => {
    const W = walkP(t, T0(34) - 0.2, 2.2, 2300, 1100, 6);
    return {
      w:
        hallway(t) +
        zapG(t, zx, 930, { blinks: bl, p: { expr: "worried", look: 0.9 } })
          .svg +
        brockP(t, W.x, 930, Object.assign(W.p, { expr: "smug" })).svg +
        hallLight(t),
      cam: [1000, 600, 1.3],
      hud: H(t),
    };
  });
  shot(T0(35), (t, lt) => ({
    w:
      hallway(t) +
      zapG(t, zx, 930, { blinks: bl, p: { expr: "worried", look: 0.9 } }).svg +
      brockP(t, 1100, 930, { expr: "smug", aL: -2.6, eL: 0.4 }).svg +
      hallLight(t),
    cam: [1100, 620, 2.4],
    hud: H(t),
  }));
  shot(T0(36), (t, lt) => {
    const W = walkP(t, T0(36), 5.6, 300, 1500, 7);
    let w =
      hallway(t) +
      zapG(t, W.x, 930, {
        blinks: bl,
        noKeep: true,
        p: Object.assign({}, W.p, { expr: "worried" }),
      }).svg;
    w += brockP(
      t,
      W.x - 230,
      930,
      Object.assign({}, W.p, { expr: "smug", look: 0.8 }),
    ).svg;
    if (lt > 3)
      w += `<rect x="1700" y="420" width="200" height="420" fill="#5a8ad0"/><text x="1800" y="400" text-anchor="middle" ${FONT} font-size="40" fill="#14101f">RESTROOM</text>`;
    return { w: w + hallLight(t), cam: [W.x - 100, 620, 1.3], hud: H(t) };
  });
  shot(T0(37), (t, lt) => {
    const W = walkP(t, T0(37) - 1, 7, 600, 1700, 6);
    let w = hallway(t);
    for (let i = 0; i < 14; i++)
      w += generic(
        t,
        W.x - 220 - i * 95,
        930 + (i % 2) * 14,
        60 + i,
        Object.assign({}, W.p, { look: 0.9, expr: ["wow", "happy"][i % 2] }),
      );
    w += zapG(t, W.x, 930, {
      blinks: bl,
      noKeep: true,
      p: Object.assign({}, W.p, { expr: "worried" }),
    }).svg;
    return { w: w + hallLight(t), cam: [W.x - 500, 580, 0.95], hud: H(t) };
  });
  shot(T0(38), (t, lt) => {
    let w = classroom(t);
    w += placed(
      700,
      900,
      OLDMAN({
        hatOld: false,
        beard: false,
        glasses: true,
        top: "#4a7a5a",
        blink: idleBlink(t, 8),
        expr: "neutral",
        look: -0.3,
        aR: -2.0,
        eR: 0.4,
      }),
    ).svg;
    w += desks([300, 650, 1000, 1350, 1700], 1080, t);
    for (let i = 0; i < 5; i++)
      w += generic(t, 300 + i * 350, 1080, 70 + i, {
        sit: false,
        look: i === 3 ? 0 : (1350 - (300 + i * 350)) / 600,
        expr: "wow",
        h: 300,
      });
    return { w, cam: [960, 640, 1.0], hud: H(t) };
  });
  shot(T0(39), (t, lt) => {
    let w = classroom(t) + desks([300, 650, 1000, 1350, 1700], 1080, t);
    for (let i = 0; i < 5; i++)
      if (i !== 3)
        w += generic(t, 300 + i * 350, 1080, 70 + i, {
          look: clamp((1350 - (300 + i * 350)) / 400, -1, 1),
          expr: "wow",
          h: 300,
        });
    w += zapG(t, 1350, 1080, {
      blinks: bl,
      h: 300,
      p: { expr: "worried", look: 0 },
    }).svg;
    return {
      w,
      cam: [1100, 720, lerp(1.2, 1.5, eo(lt / 5))],
      hud: H(t),
      ov: popText(
        960,
        200,
        "30 KIDS STARING",
        (t - WT(39, /Thirty/i)) / 0.5,
        72,
        "#ffd21f",
        -2,
      ),
    };
  });
  shot(T0(40), (t, lt) => ({
    w:
      classroom(t) +
      desks([300, 650, 1000, 1350, 1700], 1080, t) +
      leoP(t, 650, 1080, {
        h: 300,
        expr: "angry",
        look: 0.3,
        aL: -2.4,
        aR: 2.4,
      }).svg +
      zapG(t, 1350, 1080, {
        h: 300,
        blinks: bl,
        p: { expr: "worried", look: -0.8 },
      }).svg,
    cam: [700, 760, 2.3],
    hud: H(t),
  }));
}

// s07 home
{
  const H = (t) => ({
    lab: t < T0(42) ? "FRIDAY" : "SUNDAY",
    amt: t < T0(42) ? 80000 : 112000,
  });
  shot(T0(41) - 0.5, (t, lt) => {
    const lev = lerp(10, 40, eo(lt / 8));
    let w =
      bedroom(t, "day") +
      moneyFloor(lev, -600, 2520, 960, t, 2) +
      zapG(t, 960, 930, {
        blinks: every(T0(41), T1(41), 1.8),
        p: { expr: "worried" },
      }).svg +
      bedroomLight(t);
    return { w, cam: [960, 620, 1.3], hud: H(t) };
  });
  shot(T0(42), (t, lt) => {
    const lev = lerp(40, 330, eo(lt / 3));
    let w =
      bedroom(t, "day") +
      zapG(t, 960, 930, { p: { expr: "wow", aL: -2.6, aR: 2.6 } }).svg +
      moneyFloor(lev, -600, 2520, 960, t, 2) +
      bedroomLight(t);
    return { w, cam: [960, 640, 1.3], hud: H(t) };
  });
  shot(T0(43), (t, lt) => {
    let w = kitchen(t) + moneyFloor(70, -600, 2520, 900, t, 6);
    const cup = `<g><rect x="-16" y="-34" width="32" height="38" rx="6" fill="#fff"/>${bill(0, -46, 0.28, 30)}</g>`;
    w += momP(t, 1200, 920, {
      expr: "shock",
      look: -0.3,
      aL: -1.4,
      eL: -0.8,
      holdL: cup,
      aR: -2.2,
      eR: 0.6,
    }).svg;
    return { w, cam: [1180, 620, lerp(2.2, 2.6, lt / 7)], hud: H(t) };
  });
  shot(T0(44), (t, lt) => ({
    w:
      kitchen(t) +
      moneyFloor(70, -600, 2520, 900, t, 6) +
      zapG(t, 760, 930, {
        blinks: [T0(44) + 1.6],
        p: { expr: "worried", look: 0.9, tilt: -6 },
      }).svg +
      momP(t, 1200, 920, { expr: "worried", look: -0.9 }).svg,
    cam: [800, 640, 2.6],
    hud: H(t),
  }));
  shot(T0(45), (t, lt) => {
    let w = backyard(t, clamp(lt / 10));
    const jp = -Math.abs(Math.sin(lt * 4)) * 160;
    w += zapG(t, 420, 890 + jp, {
      p: { expr: "wow", aL: -2.6, aR: 2.6, sq: jp > -10 ? 0.9 : 1.05 },
      noShadow: true,
    }).svg;
    w += momP(t, 1700, 960, { expr: "wow", look: -0.6, h: 330 }).svg;
    if (lt > 9)
      w += zapG(t, 1300, 990, { p: { expr: "happy", aL: -2.6, aR: 2.6 } }).svg;
    const cam =
      lt < 3
        ? [100, 680, 1.4]
        : lt < 6
          ? [1600, 720, 1.4]
          : lt < 9
            ? [500, 700, 1.4]
            : [1300, 760, 1.6];
    return { w, cam, hud: { lab: "WEEK 2", amt: 224000 } };
  });
}

// s08 inflation
{
  const H = (t, price, col) => ({
    lab: "MONTH 1",
    amt: 480000,
    price,
    priceCol: col,
  });
  const shelf12 = (t) => {
    let o = `<rect x="1180" y="420" width="300" height="12" fill="#8a5a3a"/>`;
    for (let i = 0; i < 12; i++)
      o += `<g transform="translate(${1200 + (i % 6) * 46} ${400 - Math.floor(i / 6) * 50})"><path d="M-20 0 L20 0 L0 -36Z" fill="#f4d08a" stroke="#c09050" stroke-width="3"/><rect x="-18" y="-6" width="36" height="8" fill="#7dd87d"/></g>`;
    return o;
  };
  shot(T0(46) - 0.4, (t, lt) => ({
    w:
      street(t, "day") +
      zapG(t, 960, 950, { p: { walk: t * 7, walkA: 1, dir: 1 } }).svg,
    cam: [960, 600, 1.2],
    hud: H(t, "$5"),
    ov: popText(
      960,
      220,
      "ONE MONTH LATER",
      (lt - 0.3) / 0.5,
      80,
      "#ffd21f",
      -2,
    ),
  }));
  shot(T0(47), (t, lt) => ({
    w:
      store(t) +
      shelf12(t) +
      patelP(t, 1500, 770).svg +
      storeFront(t) +
      zapG(t, 900, 920, { p: { look: 0.8, expr: "happy" } }).svg,
    cam: [1150, 600, 1.5],
    hud: H(t, "$5"),
  }));
  shot(T0(48) - 0.2, (t, lt) => ({
    w:
      store(t) +
      shelf12(t) +
      patelP(t, 1500, 770, { aR: -0.4, eR: -1.6 }).svg +
      storeFront(t) +
      zapG(t, 900, 920, { p: { look: 0.8 } }).svg,
    cam: [1480, 520, 2.4],
    hud: H(t, "$12", "#ff5a5a"),
    ov: priceTag(900, 320, "$12", lt - 0.3, "#fff"),
  }));
  shot(T0(49), (t, lt) => ({
    w:
      store(t) +
      patelP(t, 1500, 770).svg +
      storeFront(t) +
      zapG(t, 900, 920, { p: { expr: "shock", look: 0.8, aL: -2.4, aR: 2.4 } })
        .svg,
    cam: [920, 640, 2.6],
    hud: H(t, "$12", "#ff5a5a"),
    ov:
      priceTag(1400, 300, "$5", 1, "#cfe8c0", 0.8) +
      `<path d="M1260 260 L1520 340" stroke="#ff2a2a" stroke-width="14" stroke-linecap="round" opacity="${F2(clamp((lt - 0.8) * 3))}"/>`,
  }));
  shot(T0(50), (t, lt) => {
    let w =
      store(t) +
      shelf12(t) +
      patelP(t, 1500, 770, { expr: "worried", aL: -0.4, eL: -2.2 }).svg +
      storeFront(t);
    return {
      w,
      cam: [1350, 480, 1.9],
      hud: H(t, "$12", "#ff5a5a"),
      ov: popText(
        560,
        300,
        "ONLY 12 SANDWICHES",
        (t - WT(50, /twelve/i)) / 0.5,
        64,
        "#ffd21f",
        -3,
      ),
    };
  });
  shot(T0(51), (t, lt) => {
    let s = board(t);
    s += popText(
      960,
      300,
      "INFLATION",
      (t - WT(51, /inflation/i)) / 0.5,
      160,
      "#ffd21f",
      -3,
    );
    s += popText(
      960,
      520,
      "REAL ECONOMICS",
      (t - WT(51, /economics/i)) / 0.5,
      70,
      "#fff",
      2,
    );
    return { ov: s };
  });
  shot(T0(52), (t, lt) => {
    let s = board(t);
    const k = eo(lt / 4);
    // money pile grows, sandwiches stay
    s += `<g transform="translate(560 900)">${moneyFloor(80 + 420 * k, -260, 260, 0, t, 3)}</g><text x="560" y="980" text-anchor="middle" ${FONT} font-size="48" fill="#7dff8a">MONEY</text>`;
    for (let i = 0; i < 12; i++)
      s += `<g transform="translate(${1250 + (i % 4) * 90} ${880 - Math.floor(i / 4) * 80})"><path d="M-36 0 L36 0 L0 -60Z" fill="#f4d08a" stroke="#c09050" stroke-width="4"/></g>`;
    s += `<text x="1385" y="980" text-anchor="middle" ${FONT} font-size="48" fill="#ffd21f">SANDWICHES</text>`;
    const up = WT(52, /Prices/i);
    if (t > up)
      s +=
        `<g transform="translate(960 ${f(500 - 120 * eo((t - up) / 0.8))})"><path d="M0 -120 L70 -20 H30 V120 H-30 V-20 H-70Z" fill="#ff5a5a"/></g>` +
        popText(960, 160, "PRICES GO UP", (t - up) / 0.5, 84, "#ff5a5a", -2);
    return { ov: s };
  });
}

// s09 Germany 1923 (sepia)
{
  shot(T0(53) - 0.3, (t, lt) => {
    let w =
      street(t, "day") +
      generic(t, 900, 960, 3, {
        hatOld: true,
        top: "#5a4a3a",
        expr: "worried",
      }) +
      priceTag(1300, 640, "×2", clamp((lt - 4) * 1), "#fff");
    const ov =
      popText(960, 200, "GERMANY, 1923", (lt - 0.3) / 0.5, 96, "#fff", -2) +
      popText(
        960,
        340,
        "PRICES DOUBLED EVERY FEW DAYS",
        (t - WT(53, /doubled/i)) / 0.5,
        56,
        "#ffd21f",
        2,
      );
    return { w, cam: [1000, 640, 1.4], ov, sepia: true };
  });
  shot(T0(54), (t, lt) => {
    const wb = WT(54, /wheelbarrows/i),
      tw = WT(54, /towers/i),
      wp = WT(54, /wallpaper/i);
    let w = street(t, "day");
    if (t < tw - 0.3) {
      w +=
        wheelbarrow(900, 920, 1.4) +
        generic(t, 1250, 960, 5, {
          hatOld: true,
          top: "#5a4a3a",
          expr: "strain",
          aL: -1.4,
          aR: -1.4,
          eL: 0.6,
          eR: 0.6,
        });
      return {
        w,
        cam: [1000, 700, 1.6],
        ov: popText(
          960,
          200,
          "MONEY IN WHEELBARROWS",
          (t - wb) / 0.5,
          64,
          "#fff",
          -2,
        ),
        sepia: true,
      };
    }
    if (t < wp - 0.3) {
      w = hallway(t);
      for (let r = 0; r < 6; r++)
        for (let i = 0; i < 4 - (r % 2); i++)
          w += `<rect x="${880 + i * 60 + (r % 2) * 30}" y="${900 - r * 34}" width="58" height="32" rx="4" fill="#d8d0b0" stroke="#7a7050" stroke-width="2"/>`;
      w +=
        generic(t, 760, 940, 22, {
          pigtails: true,
          dress: true,
          expr: "happy",
          look: 0.8,
          h: 240,
        }) + generic(t, 1250, 940, 25, { expr: "wow", look: -0.8, h: 240 });
      return {
        w,
        cam: [1000, 760, 1.8],
        ov: popText(
          960,
          200,
          "TOY TOWERS OF CASH",
          (t - tw) / 0.5,
          64,
          "#fff",
          -2,
        ),
        sepia: true,
      };
    }
    w = cashWall(-600, -300, 3120, 1200) + woodFloor(840);
    w += generic(t, 960, 930, 6, {
      hatOld: true,
      top: "#5a4a3a",
      expr: "happy",
      aR: -2.0,
      eR: 0.4,
      holdR: `<rect x="-40" y="-60" width="70" height="44" rx="4" fill="#e8e0c0" stroke="#9a9070" stroke-width="2"/>`,
    });
    return {
      w,
      cam: [960, 600, 1.4],
      ov: popText(
        960,
        200,
        "MONEY AS WALLPAPER",
        (t - wp) / 0.5,
        64,
        "#fff",
        -2,
      ),
      sepia: true,
    };
  });
  shot(T0(55), (t, lt) => {
    const bt = T0(55) + 2.2;
    let s =
      `<rect width="1920" height="1080" fill="#140c24"/>` +
      bigEye(960, 520, 240, blinkAt(t, [bt]));
    for (let i = 0; i < 8; i++)
      s += fallingBill(
        t,
        bt + i * 0.07,
        600 + i * 100,
        1250,
        1.4,
        i,
        0.9,
        1200,
      );
    return { ov: s };
  });
}

// s10 year 10
{
  const H = (t, price) => ({
    lab: "YEAR 10",
    amt: 58000000,
    price: price || "$40",
    priceCol: "#ff5a5a",
  });
  const zA = (t, x, y, p = {}) =>
    zapG(t, x, y, {
      h: 380,
      blinks: every(T0(56), T1(62), 3.5),
      p: Object.assign({ expr: "worried" }, p),
    });
  shot(T0(56) - 0.5, (t, lt) => {
    let w =
      street(t, "day") +
      scatter(60, -500, 2400, 830, 1100, 5, 0.45) +
      zA(t, 960, 960, { walk: t * 6, walkA: 1, dir: 1 }).svg;
    return {
      w,
      cam: [960, 600, lerp(1.0, 1.2, eo(lt / 8))],
      hud: H(t),
      ov: popText(
        960,
        220,
        "10 YEARS LATER",
        (lt - 0.3) / 0.5,
        84,
        "#ffd21f",
        -2,
      ),
    };
  });
  shot(T0(57), (t, lt) => {
    let w =
      street(t, "day") +
      scatter(50, -500, 2400, 830, 1100, 5, 0.45) +
      newsVan(1500, 950);
    w += placed(
      900,
      960,
      REPORTER({
        talk: talkAmt(t, "R"),
        blink: idleBlink(t, 9),
        look: 0.2,
        holdR: `<rect x="-8" y="-50" width="16" height="50" rx="4" fill="#222"/><circle cy="-56" r="16" fill="#444"/>`,
        aR: -1.2,
        eR: 1.8,
      }),
    ).svg;
    const ov = `<g><rect x="0" y="820" width="1920" height="90" fill="#c0203a"/><rect x="0" y="820" width="300" height="90" fill="#140c24"/><text x="150" y="880" text-anchor="middle" ${FONT} font-size="44" fill="#fff">LIVE</text><text x="330" y="880" ${FONT} font-size="42" fill="#fff">PRICES UP 10 YEARS IN A ROW</text></g>`;
    return { w, cam: [960, 640, 2.0], hud: H(t), ovUnder: ov };
  });
  shot(T0(58), (t, lt) => {
    let w = street(t, "day") + scatter(50, -500, 2400, 830, 1100, 5, 0.45);
    for (let i = 0; i < 5; i++)
      w += `<g transform="translate(${-300 + i * 520} 1010)"><rect x="-50" y="-80" width="100" height="80" rx="8" fill="#333"/><rect x="-6" y="-200" width="12" height="130" fill="#666"/><rect x="-120" y="-280" width="240" height="90" rx="10" fill="#fff"/><text y="-222" text-anchor="middle" ${FONT} font-size="28" fill="#14101f">CAMERA ${i + 1}</text></g>`;
    w += zA(t, 960, 960, { look: -0.4 }).svg;
    const ov =
      sign(560, 300, "BANK: NO ZAP DOLLARS", 640) +
      (t > WT(58, /signs/i)
        ? sign(1360, 430, "NO SMALL BILLS", 520, "#ffe0a0")
        : "");
    return { w, cam: [960, 640, 1.0], hud: H(t), ov };
  });
  shot(T0(59), (t, lt) => {
    let w =
      street(t, "day", { home: 1 }) +
      scatter(80, -500, 2400, 830, 1100, 8, 0.5);
    const bx = 1400;
    w += generic(t, bx, 960, 12, {
      expr: "neutral",
      look: -0.8,
      aL: -0.6,
      eL: -0.8,
      aR: -0.6,
      eR: 0.8,
      holdR: `<rect x="-90" y="-10" width="120" height="16" rx="6" fill="#ff8a3c"/><rect x="-110" y="-18" width="40" height="30" rx="6" fill="#333"/>`,
    });
    w += windBills(t, 14, bx - 600, bx - 120, 860, 1000, 6, 2.4);
    const ov = priceTag(
      560,
      320,
      "BREAD $100",
      clamp((t - WT(59, /bread/i)) * 2),
      "#fff",
      1.0,
    );
    return { w, cam: [1100, 640, 1.3], hud: H(t, "$40"), ov };
  });
  shot(T0(60), (t, lt) => {
    let w = kitchen(t);
    w += placed(
      1200,
      920,
      ROSA({
        sit: true,
        blink: idleBlink(t, 13),
        expr: "sad",
        look: -0.6,
        talk: talkAmt(t, "K"),
      }),
    ).svg;
    w += `<g transform="translate(1040 720)"><rect x="-40" y="-60" width="80" height="90" rx="14" fill="#cfefff" opacity=".7" stroke="#9fc8e0" stroke-width="4"/>${bill(0, -10, 0.3, 30)}${bill(0, 10, 0.3, -20)}</g>`;
    const W = walkP(t, T0(60), 2.8, -150, 650);
    w += zapG(t, W.x, 930, {
      h: 380,
      p: Object.assign(W.p, { expr: "happy", look: 0.8 }),
    }).svg;
    return { w, cam: [lerp(700, 950, eo(lt / 4)), 600, 1.3], hud: H(t) };
  });
  shot(T0(61), (t, lt) => {
    let w =
      kitchen(t) +
      `<g transform="translate(1040 720)"><rect x="-40" y="-60" width="80" height="90" rx="14" fill="#cfefff" opacity=".7" stroke="#9fc8e0" stroke-width="4"/>${bill(0, -10, 0.3, 30)}${bill(0, 10, 0.3, -20)}</g>`;
    w += placed(
      1200,
      920,
      ROSA({
        sit: true,
        blink: idleBlink(t, 13),
        expr: "sad",
        tear: lt > 3,
        look: -0.7,
        talk: talkAmt(t, "K"),
      }),
    ).svg;
    const ov =
      popText(
        560,
        280,
        "20 YEARS",
        (t - WT(61, /twenty/i)) / 0.5,
        84,
        "#7dff8a",
        -3,
      ) +
      (t > WT(61, /two/i)
        ? popText(
            560,
            420,
            "→ 2 WEEKS",
            (t - WT(61, /two/i)) / 0.5,
            84,
            "#ff5a5a",
            3,
          )
        : "");
    return { w, cam: [1180, 600, 2.4], hud: H(t), ov };
  });
  shot(T0(62), (t, lt) => ({
    w:
      kitchen(t) +
      placed(
        1200,
        920,
        ROSA({
          sit: true,
          blink: idleBlink(t, 13),
          expr: "sad",
          tear: true,
          look: -0.7,
        }),
      ).svg +
      zapG(t, 650, 930, { h: 380, p: { expr: "sad", lookY: 0.6, look: 0.6 } })
        .svg,
    cam: [800, 600, lerp(2.0, 2.5, eio(lt / 7))],
    hud: H(t),
    grade: "#100030",
  }));
}

// s11 year 50
{
  const H = (t) => ({
    lab: "YEAR 50",
    amt: 292000000,
    price: "$1,000",
    priceCol: "#ff5a5a",
  });
  const bl = every(T0(63), T1(68), 4.5);
  const OZ = (t, x, y, p = {}, ex = {}) =>
    zapG(
      t,
      x,
      y,
      Object.assign(
        {
          old: true,
          sp: "O",
          blinks: bl,
          p: Object.assign({ expr: "sad", talk: talkAmt(t, "O") }, p),
        },
        ex,
      ),
    );
  shot(T0(63) - 0.5, (t, lt) => {
    const W = walkP(t, T0(63), 6.5, 500, 1100, 4);
    let w =
      oldStreet(t) +
      windBills(t, 30, -500, 2400, 250, 1050, 2, 1.2) +
      OZ(t, W.x, 950, W.p).svg +
      sunsetLight(t);
    return {
      w,
      cam: [W.x + 50, 620, lerp(1.05, 1.3, eo(lt / 7))],
      hud: H(t),
      ov: popText(
        960,
        220,
        "50 YEARS LATER",
        (lt - 0.3) / 0.5,
        84,
        "#ffd21f",
        -2,
      ),
      grade: "#40205a",
    };
  });
  shot(T0(64), (t, lt) => {
    let w = oldStreet(t) + windBills(t, 40, -500, 2400, 250, 1050, 4, 1.8);
    for (let i = 0; i < 3; i++) {
      const k = (t * 0.3 + i / 3) % 1;
      w += `<g transform="translate(${f(200 + k * 1600)} ${f(500 - Math.sin(k * Math.PI) * 220 + i * 60)}) rotate(${f(-10 + Math.sin(t + i) * 10)})"><path d="M-40 0 L40 0 L-20 -18Z" fill="#a9d49a" stroke="#4f7d45" stroke-width="2"/><path d="M-40 0 L-20 10 L40 0Z" fill="#86b878"/></g>`;
    }
    w +=
      generic(t, 600, 950, 81, {
        h: 240,
        expr: "happy",
        look: 0.6,
        aR: -2.4,
        eR: 0.3,
      }) +
      generic(t, 1400, 950, 82, {
        h: 240,
        pigtails: true,
        dress: true,
        expr: "wow",
        look: -0.6,
      });
    return {
      w: w + sunsetLight(t),
      cam: [960, 600, 1.0],
      hud: H(t),
      grade: "#40205a",
    };
  });
  shot(T0(65), (t, lt) => {
    let w = oldStreet(t) + windBills(t, 20, -500, 2400, 600, 1050, 5, 1.5);
    w += `<g transform="translate(1250 560)"><rect x="-220" y="-110" width="440" height="220" rx="18" fill="#3a2a40" stroke="#ffd21f" stroke-width="8"/><text y="-30" text-anchor="middle" ${FONT} font-size="44" fill="#fff">COFFEE</text><text y="60" text-anchor="middle" ${FONT} font-size="84" fill="#ffd21f">$1,000</text></g>`;
    w +=
      generic(t, 800, 960, 84, { expr: "neutral", look: 0.8 }) +
      `<g transform="translate(700 975)">${flatBill(0, 0, 0.5, 30)}</g>`;
    return {
      w: w + sunsetLight(t),
      cam: [1000, 640, 1.4],
      hud: H(t),
      grade: "#40205a",
    };
  });
  shot(T0(66), (t, lt) => ({
    w:
      oldStreet(t) +
      windBills(t, 18, -500, 2400, 300, 1050, 6, 1.2) +
      OZ(t, 960, 950, { expr: "sad", lookY: 0.4 }, { blinks: [] }).svg +
      sunsetLight(t),
    cam: [960, 640, 2.8],
    hud: H(t),
    grade: "#40205a",
  }));
  shot(T0(67), (t, lt) => {
    let w = oldStreet(t) + moneyFloor(120, 600, 1400, 980, t, 3);
    for (let i = 0; i < 4; i++)
      w += generic(t, 500 + i * 300, 960, 90 + i, {
        expr: "happy",
        look: (i - 1.5) * 0.4,
        aR: -2.6,
        eR: 0.3,
        holdR: phoneHeld(),
      });
    for (let i = 0; i < 4; i++)
      w += `<circle cx="${500 + i * 300}" cy="560" r="${f(30 * pulse((t + i * 0.4) % 1.6, 0.1, 0.15))}" fill="#fff" opacity=".9"/>`;
    return {
      w: w + sunsetLight(t),
      cam: [960, 620, 1.05],
      hud: H(t),
      ov: popText(960, 220, "TOURISTS", (lt - 1) / 0.5, 80, "#ffd21f", -2),
      grade: "#40205a",
    };
  });
  shot(T0(68), (t, lt) => {
    const bt = WT(68, /blink/i),
      boyT = WT(68, /boy/i);
    let w = oldStreet(t);
    w += OZ(t, 760, 950, { expr: "sad", look: 0.6 }, { blinks: [bt] }).svg;
    const W = walkP(t, boyT - 0.8, 2.4, 1500, 600, 8);
    const hop =
      t > boyT && t < boyT + 0.6
        ? -Math.sin(((t - boyT) / 0.6) * Math.PI) * 50
        : 0;
    w += generic(
      t,
      W.x,
      950 + hop,
      85,
      Object.assign({}, W.p, { h: 240, expr: "neutral", look: -0.8 }),
    );
    return {
      w: w + sunsetLight(t),
      cam: [900, 680, 1.7],
      hud: H(t),
      grade: "#40205a",
    };
  });
}

// s12 the lesson
{
  shot(T0(69) - 0.3, (t, lt) => {
    let w =
      oldStreet(t) +
      windBills(t, 16, -500, 2400, 300, 1050, 7, 1.0) +
      zapG(t, 960, 950, { old: true, sp: "O", p: { expr: "sad", lookY: 0.5 } })
        .svg +
      sunsetLight(t);
    const ov =
      popText(
        560,
        300,
        "NO STEALING",
        (t - WT(69, /stole/i)) / 0.5,
        64,
        "#fff",
        -3,
      ) +
      popText(
        560,
        420,
        "NO CRIMES",
        (t - WT(69, /law/i)) / 0.5,
        64,
        "#fff",
        2,
      ) +
      popText(
        560,
        540,
        "JUST BLINKS",
        (t - WT(69, /blinked/i)) / 0.5,
        70,
        "#ffd21f",
        -2,
      );
    return {
      w,
      cam: [1100, 640, 1.8],
      hud: { lab: "YEAR 50", amt: 292000000 },
      ov,
      grade: "#40205a",
    };
  });
  shot(T0(70), (t, lt) => {
    let s = board(t);
    const k = eo(lt / 6);
    s += `<g transform="translate(560 860)">${moneyFloor(60 + 360 * k, -240, 240, 0, t, 2)}</g><text x="560" y="960" text-anchor="middle" ${FONT} font-size="48" fill="#7dff8a">AMOUNT ↑</text>`;
    const v = Math.max(0.05, 1 - k);
    s += `<g transform="translate(1360 560) scale(${F2(0.4 + 1.6 * v)})">${bill(0, 0, 2, -6)}</g><text x="1360" y="960" text-anchor="middle" ${FONT} font-size="48" fill="#ff5a5a">VALUE ↓</text>`;
    s += popText(
      960,
      160,
      "TOO MUCH MONEY = WORTHLESS",
      (t - WT(70, /free/i)) / 0.5,
      58,
      "#ffd21f",
      -2,
    );
    return { ov: s };
  });
  shot(T0(71), (t, lt) => ({
    w:
      oldStreet(t) +
      zapG(t, 960, 950, {
        old: true,
        sp: "O",
        p: { expr: "worried", look: 0.2, lookY: -0.3 },
      }).svg +
      sunsetLight(t),
    cam: [960, 640, 2.6],
    hud: { lab: "YEAR 50", amt: 292000000 },
    grade: "#40205a",
  }));
  shot(T0(72), (t, lt) => {
    let w =
      oldStreet(t) +
      zapG(t, 960, 950, {
        old: true,
        sp: "O",
        p: { expr: "happy", look: 0.2, talk: talkAmt(t, "O") },
      }).svg +
      sunsetLight(t);
    const ov =
      popText(
        560,
        300,
        "BREAD",
        (t - WT(72, /Bread/i)) / 0.4,
        80,
        "#ffd21f",
        -3,
      ) +
      popText(560, 420, "TIME", (t - WT(72, /Time/i)) / 0.4, 80, "#7dff8a", 3) +
      popText(
        560,
        540,
        "PEOPLE",
        (t - WT(72, /People/i)) / 0.4,
        80,
        "#ff8fb0",
        -2,
      );
    return {
      w,
      cam: [960, 640, 2.4],
      hud: { lab: "YEAR 50", amt: 292000000 },
      ov,
    };
  });
  shot(T0(73), (t, lt) => {
    let w = street(t, "set");
    w += `<rect x="760" y="420" width="500" height="420" fill="#c4473f"/><path d="M720 430 L1010 300 L1300 430Z" fill="#8a3a3a"/><text x="1010" y="520" text-anchor="middle" ${FONT} font-size="40" fill="#fff">PATEL'S</text>`;
    w += `<g transform="translate(1240 330) rotate(-12)"><rect x="-6" y="0" width="12" height="520" fill="#8a6a4a"/><rect x="40" y="0" width="12" height="520" fill="#8a6a4a"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="-6" y="${40 + i * 80}" width="58" height="10" fill="#8a6a4a"/>`).join("")}</g>`;
    w += generic(t, 1270, 520, 88, {
      expr: "happy",
      look: -0.6,
      aR: -2.4,
      eR: 0.4,
      holdR: `<rect x="-6" y="-40" width="12" height="40" fill="#5a3a2a"/><rect x="-20" y="-56" width="40" height="18" rx="4" fill="#888"/>`,
    });
    w +=
      patelP(t, 760, 960, {
        expr: "happy",
        look: 0.8,
        aR: 1.3,
        eR: 0.1,
        holdR: `<path d="M-30 -10 L30 -10 L0 -40Z" fill="#f4d08a" stroke="#c09050" stroke-width="3"/>`,
      }).svg + sunsetLight(t);
    return {
      w,
      cam: [1000, 620, 1.2],
      hud: { lab: "YEAR 50", amt: 292000000 },
      ov: popText(
        960,
        200,
        "TRADE, NOT CASH",
        (lt - 1) / 0.5,
        72,
        "#ffd21f",
        -2,
      ),
    };
  });
  shot(T0(74), (t, lt) => {
    let w =
      kitchen(t) +
      placed(
        1200,
        920,
        ROSA({ sit: true, blink: idleBlink(t, 13), expr: "happy", look: -0.6 }),
      ).svg;
    w += generic(t, 820, 930, 91, {
      expr: "happy",
      look: 0.8,
      aR: 1.2,
      eR: 0.2,
      holdR: `<path d="M-40 -60 h80 l-10 70 h-60z" fill="#d8b07a"/><circle cx="-10" cy="-66" r="14" fill="#ff4d4d"/><rect x="5" y="-90" width="10" height="34" fill="#f4d08a"/>`,
    });
    w += generic(t, 560, 930, 92, {
      expr: "happy",
      look: 0.8,
      dress: true,
      pigtails: true,
      h: 260,
    });
    return {
      w: w + kitchenLight(t),
      cam: [960, 620, 1.4],
      hud: { lab: "YEAR 50", amt: 292000000 },
    };
  });
  shot(T0(75), (t, lt) => {
    let w = porch(t) + windBills(t, 12, -500, 2400, 300, 900, 9, 0.8);
    w +=
      placed(
        400,
        780,
        OLDZAP({ sit: true, blink: idleBlink(t, 2), expr: "happy", look: 0.6 }),
      ).svg +
      placed(
        560,
        780,
        OLDLEO({
          sit: true,
          blink: idleBlink(t, 4),
          expr: "happy",
          look: -0.6,
        }),
      ).svg;
    return {
      w: w + sunsetLight(t),
      cam: [500, 600, lerp(1.4, 1.8, eio(lt / 8))],
      hud: { lab: "YEAR 50", amt: 292000000 },
      ov: popText(1300, 260, "PRICELESS", (lt - 3) / 0.5, 90, "#ffd21f", -3),
    };
  });
}

// s13 ending
{
  const coinT = WT(79, /drops/i);
  const OZs = (t, p = {}) =>
    placed(
      400,
      780,
      OLDZAP(
        Object.assign(
          {
            sit: true,
            blink: idleBlink(t, 2),
            talk: talkAmt(t, "O"),
            expr: "happy",
            look: 0.6,
          },
          p,
        ),
      ),
    ).svg;
  const OLs = (t, p = {}) =>
    placed(
      560,
      780,
      OLDLEO(
        Object.assign(
          { sit: true, blink: idleBlink(t, 4), expr: "happy", look: -0.6 },
          p,
        ),
      ),
    ).svg;
  shot(T0(76) - 0.4, (t, lt) => ({
    w:
      porch(t) +
      windBills(t, 14, -500, 2400, 300, 900, 9, 0.8) +
      OZs(t) +
      OLs(t) +
      sunsetLight(t),
    cam: [500, 640, lerp(1.2, 1.5, eio(lt / 7))],
    hud: { lab: "YEAR 50", amt: 292000000 },
  }));
  shot(T0(77), (t, lt) => ({
    w:
      porch(t) +
      OZs(t, { look: 0.8, expr: "happy" }) +
      OLs(t, { look: -0.8 }) +
      sunsetLight(t),
    cam: [440, 600, 2.6],
    hud: { lab: "YEAR 50", amt: 292000000 },
  }));
  const kidBlink = WT(78, /blinks/i);
  shot(T0(78), (t, lt) => {
    const W = walkP(t, T0(78), 2.0, 1300, 820, 9);
    let w = porch(t) + OZs(t, { look: 0.9 }) + OLs(t, { look: 0.9 });
    w += placed(
      W.x,
      890,
      GRANDKID(
        Object.assign({}, W.p, {
          blink:
            blinkAt(t, [kidBlink]) ||
            (t > WT(78, /rubs/i) && t < WT(78, /rubs/i) + 0.6 ? 1 : 0),
          expr: "happy",
          look: -0.5,
          aL: t > WT(78, /rubs/i) && t < kidBlink ? -2.4 : -0.15,
          eL: t > WT(78, /rubs/i) && t < kidBlink ? -1.8 : -0.1,
        }),
      ),
    ).svg;
    return {
      w: w + sunsetLight(t),
      cam: [650, 640, 1.4],
      hud: { lab: "YEAR 50", amt: 292000000 },
    };
  });
  shot(T0(79), (t, lt) => {
    let w =
      porch(t) +
      OZs(t, { look: 0.9, lookY: 0.6 }) +
      OLs(t, { look: 0.9, lookY: 0.6 }) +
      placed(
        820,
        890,
        GRANDKID({
          blink: idleBlink(t, 8),
          expr: "wow",
          look: -0.3,
          lookY: 0.5,
        }),
      ).svg;
    // gold coin falls, bounces and spins
    const k = t - coinT;
    let cy = 560,
      cx = 760,
      sx = 1;
    if (k > 0) {
      const tHit = 0.45;
      if (k < tHit) cy = 560 + 340 * (k / tHit) ** 2;
      else {
        const kk = k - tHit;
        cy = 900 - Math.abs(Math.sin(kk * 9)) * 60 * Math.exp(-kk * 3);
        sx = Math.cos(kk * 14) * Math.exp(-kk * 0.6);
      }
    }
    if (k > -0.2)
      w += `<g transform="translate(${cx} ${f(cy)}) scale(${F2(Math.max(0.15, Math.abs(sx)))} 1)"><circle r="24" fill="#ffd21f" stroke="#c08a00" stroke-width="5"/><text y="9" text-anchor="middle" ${FONT} font-size="24" fill="#c08a00">$</text></g><circle cx="${cx}" cy="${f(cy)}" r="70" fill="url(#goldG)" opacity="${F2(clamp(k * 2) * 0.8)}"/>`;
    w += sparkle(cx, 890, t, coinT + 0.5, "#ffe680", 14, 110);
    return {
      w: w + sunsetLight(t),
      cam: [700, 760, lerp(1.6, 2.4, eio((t - coinT) / 2))],
      hud: { lab: "YEAR 50", amt: 292000000 },
      ov: popText(
        960,
        220,
        "GOLD",
        (t - WT(79, /gold/i)) / 0.5,
        140,
        "#ffd21f",
        -3,
      ),
    };
  });
  shot(T0(80) - 0.2, (t, lt) => ({
    w:
      porch(t) +
      OZs(t, { expr: "shock", look: 0.9, lookY: 0.4 }) +
      OLs(t, { expr: "shock", look: 0.9 }) +
      sunsetLight(t),
    cam: [420, 600, lerp(2.8, 3.3, eo(lt / 1.5))],
    hud: { lab: "YEAR 50", amt: 292000000 },
    shake: lt < 0.4 ? 5 : 0,
  }));
  shot(T0(81) - 0.2, (t, lt) => {
    let w =
      porch(t) +
      OZs(t, { expr: "worried" }) +
      OLs(t, { expr: "worried" }) +
      placed(
        820,
        890,
        GRANDKID({ blink: idleBlink(t, 8), expr: "happy", look: -0.6 }),
      ).svg +
      sunsetLight(t);
    const ov = `<g transform="translate(960 240) scale(${F2(back(clamp(lt * 2.5)))})"><rect x="-560" y="-100" width="1120" height="200" rx="30" fill="#140c24" opacity=".9" stroke="#ffd21f" stroke-width="6"/><text y="-8" text-anchor="middle" ${FONT} font-size="60" fill="#fff">WOULD YOU WANT</text><text y="60" text-anchor="middle" ${FONT} font-size="60" fill="#ffd21f">THIS POWER?</text></g>`;
    return {
      w,
      cam: [620, 640, 1.3],
      hud: { lab: "YEAR 50", amt: 292000000 },
      ov,
    };
  });
  shot(T0(82) - 0.2, (t, lt) => {
    let s = `<rect width="1920" height="1080" fill="#140c24"/><circle cx="960" cy="560" r="620" fill="url(#goldG)" opacity=".25"/>`;
    for (let i = 0; i < 14; i++) {
      const k = (t * 0.5 + rnd(i)) % 1;
      s += `<g transform="translate(${f(200 + rnd(i * 3) * 1520)} ${f(-60 + k * 1200)}) scale(${F2(Math.abs(Math.cos(t * 4 + i)))} 1)"><circle r="30" fill="#ffd21f" stroke="#c08a00" stroke-width="6"/><text y="11" text-anchor="middle" ${FONT} font-size="30" fill="#c08a00">$</text></g>`;
    }
    s +=
      `<g opacity="${F2(clamp(lt))}">` +
      placed(960, 1000, GRANDKID({ h: 520, expr: "smug", look: 0 })).svg +
      `</g>`;
    s += `<g transform="translate(960 160) scale(${F2(back(clamp(lt * 2)))})"><rect x="-280" y="-60" width="560" height="120" rx="60" fill="#e8283c"/><text y="22" text-anchor="middle" ${FONT} font-size="60" fill="#fff">SUBSCRIBE</text></g>`;
    s += popText(
      960,
      300,
      "NEXT WEEK: THE GOLD",
      (lt - 1.2) / 0.5,
      60,
      "#ffd21f",
      -2,
    );
    return { ov: s, fade: clamp((t - (TL.T - 1.6)) / 1.4) };
  });
}
SH.sort((a, b) => a.a - b.a);
