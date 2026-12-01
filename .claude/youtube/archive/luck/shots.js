// ===== "What If You Were Born With Infinite Luck?" shot list, part 1 (s00-s06) =====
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
const SH = [];
const shot = (a, fn) => SH.push({ a, fn });
const mk =
  (fn, sp, seed) =>
  (t, x, y, p = {}) =>
    placed(
      x,
      y,
      fn(Object.assign({ talk: talkAmt(t, sp), blink: idleBlink(t, seed) }, p)),
    ).svg;
const Zs = mk(ZAP, "Z", 1),
  Ms = mk(MOM, "M", 2),
  Ls = mk(LEO, "L", 4),
  Bs = mk((p) => BROCK(Object.assign({ expr: "smug" }, p)), "B", 5),
  Rs = mk(REPORTER, "R", 6);
const TEACHER = (p) =>
  MOM(
    Object.assign(
      {
        top: "#4aa86a",
        dark: "#2a6a40",
        apron: false,
        glasses: true,
        browC: "#e8e8e8",
        h: 370,
      },
      p,
    ),
  );
const Ts = mk(TEACHER, "-", 8);
const HOST = (p) =>
  CASHIER(
    Object.assign(
      {
        top: "#2a2a3a",
        dark: "#14141f",
        jacket: true,
        hairShort: "#d0a040",
        h: 370,
      },
      p,
    ),
  );
const PROF = (seed, p = {}) =>
  OLDMAN(
    Object.assign(
      {
        hatOld: false,
        glasses: true,
        top: ["#6b5a8a", "#4a6a8a", "#8a5a4a", "#5a7a5a"][seed % 4],
        blink: 0,
        expr: "wow",
      },
      p,
    ),
  );
const qq = (t, t0, txt = "QUICK QUESTION") =>
  popText(960, 170, txt, (t - t0) / 0.5, 92, "#ffd21f", -2);
const guess = (t, t0, x = 1500, y = 780, txt = "YOUR GUESS?") =>
  t > t0
    ? `<g transform="translate(${x} ${y}) scale(${F2(back(clamp((t - t0) * 3)))})"><rect x="-200" y="-64" width="400" height="128" rx="28" fill="#fff"/><path d="M-110 64 l-14 46 l60 -46z" fill="#fff"/><text y="18" text-anchor="middle" ${FONT} font-size="46" fill="#14101f">${txt}</text></g>`
    : "";
const redCircle = (x, y, r, p) =>
  p > 0
    ? `<ellipse cx="${x}" cy="${y}" rx="${r * 1.15}" ry="${r}" fill="none" stroke="#ff3b3b" stroke-width="12" stroke-dasharray="${f(2 * Math.PI * r * 1.1 * clamp(p))} 4000" transform="rotate(-90 ${x} ${y})"/>`
    : "";
const stopwatch = (x, y, s, sec, col = "#14101f") =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-150" width="44" height="34" rx="8" fill="#14101f"/><circle r="120" fill="#fff" stroke="#14101f" stroke-width="12"/><path d="M0 0 L${f(Math.sin(sec * 1.5) * 80)} ${f(-Math.cos(sec * 1.5) * 80)}" stroke="#e04a4a" stroke-width="8" stroke-linecap="round"/><text y="70" text-anchor="middle" ${FONT} font-size="54" fill="${col}">0:0${Math.min(4, Math.floor(sec))}</text></g>`;
const paperStack = (x, y, n, rot = 0) => {
  let s = "";
  for (let i = 0; i < n; i++)
    s += `<rect x="${x - 70}" y="${y - 10 - i * 4}" width="140" height="18" rx="3" fill="#fff" stroke="#d0d6e2" stroke-width="2" transform="rotate(${f(rot + (rnd(i + x) - 0.5) * 6)} ${x} ${y})"/>`;
  return s;
};

// ---------- small props / helpers for luck ----------
const Cs = mk(CASHIER, "C", 7),
  Ks = mk((p) => MOM(Object.assign({ glasses: true, dress: true }, p)), "K", 8);
const S = (i, fn, o = 0.1) => shot(T0(i) - o, fn);
const pu = (t, t0, x, y, txt, size, col, rot) =>
  t < t0 ? "" : popText(x, y, txt, (t - t0) / 0.4, size, col, rot);
const drop = (t, t0, x, y1, inner, h = 700) => {
  if (t < t0) return "";
  const p = clamp((t - t0) / 0.45, 0, 1);
  let y = y1 - h * (1 - p * p);
  if (p >= 1) {
    const b = t - t0 - 0.45;
    y = y1 - Math.abs(Math.sin(b * 9)) * 60 * Math.exp(-b * 4);
  }
  return `<g transform="translate(${f(x)} ${f(y)})">${inner}</g>`;
};
const gull = (x, y, s = 1, fl = 0) => {
  const w = Math.sin(fl * 14) * 30;
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="M-10 0 q-70 ${-60 + w} -130 ${w * 0.5} q60 -10 130 20z" fill="#fff"/><path d="M10 0 q70 ${-60 - w} 130 ${-w * 0.5} q-60 -10 -130 20z" fill="#eef2f7"/><ellipse cx="0" cy="12" rx="48" ry="26" fill="#fff"/><circle cx="46" cy="2" r="17" fill="#fff"/><path d="M58 0 l26 6 l-26 8z" fill="#ffb02e"/><circle cx="50" cy="-2" r="4" fill="#111"/></g>`;
};
const goat = (x, y, s = 1, hop = 0) =>
  `<g transform="translate(${f(x)} ${f(y - Math.abs(Math.sin(hop * 8)) * 30)}) scale(${s})"><rect x="-60" y="-30" width="14" height="50" rx="6" fill="#eee"/><rect x="40" y="-30" width="14" height="50" rx="6" fill="#eee"/><ellipse cx="0" cy="-50" rx="70" ry="42" fill="#fff"/><ellipse cx="-30" cy="-55" rx="20" ry="14" fill="#e9eef5"/><ellipse cx="82" cy="-86" rx="28" ry="24" fill="#fff"/><path d="M76 -108 q-10 -40 14 -44 M92 -106 q10 -36 28 -34" stroke="#c9a56a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M96 -66 q8 24 -2 30" stroke="#ddd" stroke-width="8" fill="none"/><circle cx="92" cy="-90" r="4" fill="#111"/></g>`;
const icecream = (x, y, s = 1) =>
  `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="M-22 -10 L22 -10 L0 70z" fill="#e5a35a"/><circle cx="0" cy="-26" r="32" fill="#ff9ec9"/><circle cx="-14" cy="-52" r="22" fill="#fff0f6"/></g>`;
const balloon = (x, y, col = "#ff4d6d", s = 1) =>
  `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="M0 70 q-8 40 6 90" stroke="#999" stroke-width="3" fill="none"/><ellipse cx="0" cy="0" rx="46" ry="58" fill="${col}"/><ellipse cx="-14" cy="-20" rx="10" ry="18" fill="#fff" opacity="0.4"/></g>`;
const cloudDark = (x, y, s = 1, t = 0) =>
  `<g transform="translate(${f(x + Math.sin(t * 2) * 8)} ${f(y)}) scale(${s})" fill="#5d6678"><ellipse cx="0" cy="0" rx="140" ry="62"/><ellipse cx="-90" cy="20" rx="90" ry="48"/><ellipse cx="90" cy="20" rx="100" ry="50"/><ellipse cx="20" cy="-40" rx="90" ry="50"/></g>`;
const banana = (x, y, s = 1, rot = 0) =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})"><path d="M-70 0 q70 60 140 -10 q-20 40 -70 50 q-50 4 -70 -40z" fill="#ffd21f"/><path d="M70 -10 l12 -12" stroke="#7a5a1a" stroke-width="8" stroke-linecap="round"/></g>`;
const die = (x, y, s = 1, rot = 0, n = 6) => {
  const P = { 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] }[6];
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})"><rect x="-50" y="-50" width="100" height="100" rx="18" fill="#fff" stroke="#c43" stroke-width="5"/>${P.map((p) => `<circle cx="${p[0] * 24}" cy="${p[1] * 24}" r="8" fill="#c43"/>`).join("")}</g>`;
};
const pillow = (x, y, s = 1, op = 1) =>
  `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" opacity="${f(op)}"><rect x="-90" y="-28" width="180" height="56" rx="26" fill="#fff6c8"/><rect x="-80" y="-20" width="160" height="14" rx="7" fill="#fff" opacity="0.7"/></g>`;
const bikeSvg = (x, y, s = 1) =>
  `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" fill="none" stroke="#ff4d4d" stroke-width="10" stroke-linecap="round"><circle cx="-80" cy="0" r="52" stroke="#333"/><circle cx="80" cy="0" r="52" stroke="#333"/><path d="M-80 0 L-20 -70 L50 -70 L80 0 M-20 -70 L10 0 L-80 0 M50 -70 L40 -100 L70 -100"/></g>`;
const testPaper = (x, y, s, score, col) =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(-5) scale(${s})"><rect x="-130" y="-170" width="260" height="340" rx="10" fill="#fff"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="-100" y="${-130 + i * 34}" width="${160 + (i % 3) * 20}" height="10" rx="5" fill="#cfd6e4"/>`).join("")}<text x="40" y="120" font-family="${FONT}" font-weight="900" font-size="64" fill="${col}" text-anchor="middle" transform="rotate(-8 40 120)">${score}</text></g>`;
const spark = (x, y, t, n = 6, r = 130) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 6.283 + t * 2,
      d = r * (0.7 + 0.3 * Math.sin(t * 5 + i));
    return `<path d="M${f(x + Math.cos(a) * d)} ${f(y + Math.sin(a) * d - 14)} l5 14 l14 5 l-14 5 l-5 14 l-5 -14 l-14 -5 l14 -5z" fill="#ffe66b"/>`;
  }).join("");
const crowd = (t, xs, y, seed = 3, ex = {}) =>
  xs.map((x, i) => generic(t, x, y + (i % 2) * 30, seed + i, Object.assign({ h: 230 + (i % 3) * 25 }, ex))).join("");
const cuts = [0.06];
// ================= s00 HOOK =================
S(0, (t, lt) => ({
  w: street(t, "day") + raffleDrum(1380, 760, t, 1) + Zs(t, 760, 950, { h: 330, expr: "smug", aL: -2.2, eL: -0.5 }) +
    [0, 1, 2, 3, 4, 5, 6, 7].map((i) => drop(t, 0.35 + i * 0.13, 300 + i * 190, 880, ticket(0, 0, 0.8, i * 11 - 30, "WIN"), 900)).join("") + spark(760, 720, t, 6, 200),
  cam: [1000, 620, 1.35 + lt * 0.015],
  hud: HU("", t),
  ov: pu(t, WT(0, /1,?000/i), 960, 220, "1,000 WINS", 130, "#7dff8a", -4),
}), 0);
S(0, (t, lt) => ({
  w: street(t, "day") + Ls(t, 950, 950, { h: 340, expr: "sad", aL: 1.2, aR: -1.2, look: -0.5 }) +
    drop(t, WT(0, /loses/i), 760, 800, icecream(0, 0, 1.4)) + drop(t, WT(0, /loses/i) + 0.3, 1150, 760, balloon(0, 0, "#4da3ff", 1.2)) +
    drop(t, WT(0, /loses/i) + 0.6, 560, 830, bikeSvg(0, 0, 0.9)),
  cam: [950, 650, 1.5],
  hud: HU("", t),
  ov: pu(t, WT(0, /lose/i, 1), 960, 210, "1,000 LOSSES", 130, "#ff5a5a", 3),
}), 0);
SH[SH.length - 1].a = WT(0, /best/i) - 0.1;
S(0, (t, lt) => ({
  w: street(t, "dusk") + Zs(t, 650, 950, { h: 330, expr: "worried", aL: -2.2, aR: 2.2, look: 0.6 }) + Ls(t, 1350, 950, { h: 330, expr: "sad", flip: true, look: -0.5 }) +
    `<g opacity="${f(clamp(lt / 1.5, 0, 1))}"><path d="M860 640 l200 0" stroke="#fff" stroke-width="10" stroke-dasharray="14 18"/></g>`,
  cam: [1000, 640, 1.4],
  hud: HU("", t),
  ov: pu(t, WT(0, /stop/i), 960, 200, "CAN YOU STOP IT?", 100, "#ffd21f", -3) ,
}), 0);
SH[SH.length - 1].a = WT(0, /Can/i) - 0.1;
// ================= s01 BIRTH =================
S(1, (t, lt) => {
  const td = WT(1, /drops/i), fall = clamp((t - td) / 0.5, 0, 1);
  return {
    w: hospital(t) + Ts(t, 900, 950, { h: 340, expr: t > td ? "shock" : "happy", aL: -2.4, aR: -2.4 }) +
      bedBaby(1300, 880, 1, 0) +
      (t > td ? `<g transform="translate(0 ${f(fall * 140)})">${pillow(900, 800 - (1 - fall) * 0, 1, 0)}</g>` : "") +
      (t > WT(1, /pillow/i) ? pillow(1300, 930, 1.2, clamp((t - WT(1, /pillow/i)) / 0.3, 0, 1)) : ""),
    cam: [1100, 700, 1.45 + lt * 0.01],
    hud: HU("BORN 3:12 AM", t),
    ov: pu(t, td, 900, 280, "OOPS!", 110, "#ff5a5a", -6) + pu(t, WT(1, /pillow/i), 1300, 330, "SOFT LANDING", 70, "#fff", 3),
  };
});
S(2, (t, lt) => ({
  w: hospital(t) + Ms(t, 760, 960, { h: 350, expr: "worried", sit: false, aL: -1.5, eL: -0.5 }) + bedBaby(1250, 900, 0.9, 0),
  cam: [900, 720, 1.7],
  hud: HU("BORN 3:12 AM", t),
  ov: pu(t, T0(2) + 0.1, 700, 300, "IS HE OKAY?", 80, "#fff", -3),
}));
S(3, (t, lt) => ({
  w: hospital(t) + bedBaby(960, 860, 1.5, 0) + pillow(960, 960, 1.9) + spark(960, 640, t, 8, 230),
  cam: [960, 700, 1.5],
  hud: HU("BORN 3:12 AM", t),
  ov: pu(t, WT(3, /infinitely/i), 960, 220, "INFINITE LUCK", 130, "#ffe66b", -4),
}));
S(4, (t, lt) => {
  const tv = WT(4, /vanish/i), v = clamp((t - tv) / 0.4, 0, 1);
  return {
    w: hospital(t) + bedBaby(600, 880, 0.9, 0) + pillow(600, 950, 1.1, 1) + bedBaby(1350, 880, 0.9, 0.05 * Math.sin(t * 12) * v) + pillow(1350, 950, 1.1, 1 - v) +
      (t > tv ? `<circle cx="1350" cy="940" r="${f(30 + v * 80)}" fill="#fff" opacity="${f(0.8 - v * 0.8)}"/>` : "") + (t > tv + 0.3 ? popText(1350, 720, "WAAAH", clamp((t - tv - 0.3) / 0.3, 0, 1), 70, "#6ab0ff", 4) : ""),
    cam: [980, 700, 1.3 + lt * 0.015],
    hud: HU("BORN 3:12 AM", t),
  };
});
// ================= s02 PARK =================
S(5, (t, lt) => ({
  w: park(t, 1) + Zs(t, 700, 950, { h: 320, expr: "smug" }) + Ms(t, 1000, 950, { h: 340, expr: "worried", aL: -1.5 }) + rainDrops(t, 70, 0.5),
  cam: [950, 620, 1.5],
  hud: HU("AGE 4", t),
  ov: pu(t, WT(5, /storm/i), 960, 200, "STORM", 120, "#9ad", -3),
}));
S(6, (t, lt) => {
  const tl = WT(6, /lightning|hits/i), a = t - tl, fl = a > 0 && a < 0.15 ? 1 - a / 0.15 : 0;
  return {
    w: park(t, 1) + Zs(t, 820, 950, { h: 320, expr: "smug", look: 0.4 }) + (a > -0.1 && a < 0.3 ? bolt(1450, -100, 1450, 700, Math.floor(t * 20), 18) : "") + treeBig(1450, 940, 1.3, a > 0.1 ? 1 : 0) + rainDrops(t, 70, 0.5),
    cam: [1100, 560, 1.4 + lt * 0.015],
    hud: HU("AGE 4", t),
    flash: fl * 0.9,
    shake: fl * 14,
    ov: a > 0.6 ? popText(1100, 300, "1 INCH AWAY", clamp((a - 0.6) / 0.4, 0, 1), 100, "#ffe66b", -3) : "",
  };
});
S(7, (t, lt) => ({
  w: park(t, 1) + Zs(t, 960, 1080, { h: 340, expr: "smug", eL: 0.4, eR: 0.4 }) + rainDrops(t, 60, 0.4),
  cam: [960, 760, 1.6],
  hud: HU("AGE 4", t),
  ov: pu(t, T0(7) + 0.1, 1350, 330, "COOL.", 100, "#fff", 3),
}));
S(8, (t, lt) => {
  const ts = WT(8, /seagull|hit/i), p = clamp((t - ts) / 0.6, 0, 1);
  return {
    w: park(t, 0) + Bs(t, 960, 950, { h: 340, expr: p >= 1 ? "shock" : "smug" }) + gull(lerp(200, 930, eo(p)), lerp(150, 560, eo(p)), 1, t) +
      (p >= 1 ? `<ellipse cx="950" cy="590" rx="40" ry="22" fill="#fff"/><path d="M930 610 q20 80 10 120" stroke="#fff" stroke-width="12" fill="none"/>` : ""),
    cam: [960, 640, 1.55],
    hud: HU("AGE 4", t),
    ov: p >= 1 ? popText(1300, 300, "SPLAT", clamp((t - ts - 0.6) / 0.3, 0, 1), 110, "#fff", 5) : "",
  };
});
S(9, (t, lt) => ({
  w: park(t, 0) + Bs(t, 960, 1080, { h: 340, expr: "angry", aL: -2.5, aR: 2.5 }) + `<ellipse cx="960" cy="650" rx="44" ry="20" fill="#fff"/>`,
  cam: [960, 760, 1.6],
  hud: HU("AGE 4", t),
  ov: pu(t, T0(9) + 0.3, 960, 250, "WHY ME?!", 130, "#ff5a5a", -3),
}));
S(10, (t, lt) => {
  const wp = walkP(t, T0(10), 2.2, -150, 1250, 150);
  return {
    w: park(t, 0) + Zs(t, 650, 950, { h: 320, expr: "happy", flip: false }) + Ls(t, wp.x, 950, Object.assign({ h: 320, expr: "sad", look: 0.3 }, wp.p)),
    cam: [950, 620, 1.5],
    hud: HU("AGE 4", t),
    ov: pu(t, WT(10, /Leo/i), 1250, 280, "LEO", 110, "#ffb02e", 3),
  };
});
S(11, (t, lt) => {
  const ti = WT(11, /ice/i), tb = WT(11, /balloon/i), tp = WT(11, /pigeon/i);
  return {
    w: park(t, 0) + Ls(t, 760, 950, { h: 330, expr: t > tp ? "shock" : "worried", aL: -2 }) + Zs(t, 1250, 950, { h: 310, expr: "worried", look: -0.4 }) +
      drop(t, ti, 700, 930, icecream(0, 0, 1.3), 500) + (t < tb ? balloon(900, 600 - (t - T0(11)) * 14, "#4da3ff", 1) : t < tb + 0.3 ? popText(900, 520, "POP!", (t - tb) / 0.3, 100, "#fff", 4) : "") +
      (t > tp ? gull(lerp(1500, 700, clamp((t - tp) / 0.5, 0, 1)), 420, 0.9, t) : ""),
    cam: [1000, 620, 1.45],
    hud: HU("AGE 4", t),
  };
});
S(12, (t, lt) => ({
  w: park(t, 0) + Ls(t, 960, 1080, { h: 340, expr: "sad", tear: true }),
  cam: [960, 760, 1.6],
  hud: HU("AGE 4", t),
  ov: pu(t, T0(12) + 0.1, 1350, 340, "ROUGH DAY.", 90, "#fff", 3),
}));
S(13, (t, lt) => {
  const e = clamp(lt / 0.8, 0, 1);
  return {
    w: park(t, 0) + Zs(t, 700, 1050, { h: 320, expr: "happy", holdR: true }) + Ls(t, 1250, 1050, { h: 320, expr: t > T0(13) + 1.2 ? "happy" : "sad" }) + icecream(900 + e * 100, 760 - e * 30, 1.2),
    cam: [980, 740, 1.55],
    hud: HU("AGE 4", t),
    ov: pu(t, T0(13) + 0.1, 700, 320, "HALF?", 100, "#ff9ec9", -3),
  };
});
// ================= s03 RAFFLES =================
S(14, (t, lt) => ({
  w: storeFront(t) + sign(960, 250, "RAFFLE! FREE BIKE", 760, "#fff8e8", "#c0203a") + bikeSvg(1450, 900, 1.1) + Zs(t, 700, 950, { h: 270, expr: "happy" }) + Cs(t, 1050, 950, { h: 330, expr: "happy" }),
  cam: [1000, 620, 1.4 + lt * 0.01],
  hud: HU("AGE 8", t),
}));
S(15, (t, lt) => ({
  w: storeFront(t) + crowd(t, [200, 380, 560, 740, 920, 1100, 1280, 1460, 1640, 1820], 960, 3) + Cs(t, 960, 950, { h: 360, expr: "smug" }),
  cam: [960, 640, 1.2],
  hud: HU("AGE 8", t),
  ov: pu(t, WT(15, /Hundred/i), 960, 180, "100 KIDS. 1 BIKE.", 100, "#ffd21f", -3),
}));
S(16, (t, lt) => {
  const tw = WT(16, /win/i);
  return {
    w: storeFront(t) + raffleDrum(1250, 800, t, t < tw ? 1 : 0) + Zs(t, 700, 950, { h: 330, expr: t > tw ? "wow" : "smug", jump: t > tw ? Math.abs(Math.sin((t - tw) * 8)) * 0.5 : 0 }) +
      (t > tw ? ticket(1250, 560 - clamp((t - tw) * 120, 0, 150), 1.4, -6, "WIN") + bikeSvg(1650, 900, 1) : ""),
    cam: [1000, 640, 1.45],
    hud: HU("AGE 8", t),
    ov: pu(t, tw, 960, 220, "YOU WIN!", 140, "#7dff8a", -3),
  };
});
const prizeShot = (i, t0, mk2, lab) => S(i, (t, lt) => ({ w: street(t, "day") + mk2(t) , cam: [960, 640, 1.4], hud: HU("AGE 8", t), ov: lab(t) }), 0.1);
S(17, (t, lt) => {
  const a = WT(17, /skate/i), b = WT(17, /tramp/i), c = WT(17, /goat/i);
  const prize = t >= c ? goat(1100, 950, 1.9, t - c) : t >= b ? `<ellipse cx="1100" cy="930" rx="230" ry="40" fill="#222"/><ellipse cx="1100" cy="900" rx="220" ry="30" fill="#4da3ff"/>` : `<rect x="900" y="900" width="320" height="26" rx="13" fill="#ffb02e" transform="rotate(-4 1000 900)"/><circle cx="940" cy="940" r="22" fill="#333"/><circle cx="1180" cy="930" r="22" fill="#333"/>`;
  return {
    w: street(t, "day") + Zs(t, 560, 950, { h: 330, expr: "wow", jump: Math.abs(Math.sin((t - T0(17)) * 3)) * 0.2 }) + prize,
    cam: [960, 640, 1.4],
    hud: HU("AGE 8", t),
    ov: pu(t, t >= c ? c : t >= b ? b : a, 1450, 300, t >= c ? "GOAT!" : t >= b ? "TRAMPOLINE" : "SKATEBOARD", 90, "#ffd21f", -4),
  };
});
S(18, (t, lt) => ({
  w: kitchen(t) + Zs(t, 700, 950, { h: 320, expr: "happy" }) + goat(1100, 950, 1.8, t) + Ms(t, 1500, 950, { h: 350, expr: "shock", look: -0.6 }) + kitchenLight(t),
  cam: [1000, 640, 1.35],
  hud: HU("AGE 8", t),
  ov: pu(t, T0(18) + 0.1, 700, 300, "I WON A GOAT", 80, "#fff", -3),
}));
S(19, (t, lt) => ({
  w: kitchen(t) + Ms(t, 960, 1080, { h: 350, expr: "shock", aL: -2, aR: 2 }) + goat(1500, 1060, 1.5, t) + kitchenLight(t),
  cam: [1000, 780, 1.6],
  hud: HU("AGE 8", t),
  ov: pu(t, T0(19) + 0.2, 960, 280, "WHY IS THERE A GOAT?", 70, "#ff9a9a", -2),
}));
S(20, (t, lt) => {
  const d1 = WT(20, /Tuesday/i), d2 = WT(20, /Wednesday/i), d3 = WT(20, /Thursday/i);
  return {
    w: kitchen(t) + goat(400, 950, 1.3, t) + (t > d2 ? `<rect x="700" y="760" width="420" height="190" rx="14" fill="#2a2a38"/><rect x="700" y="740" width="420" height="40" rx="10" fill="#fff"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${730 + i * 62}" y="780" width="26" height="80" fill="#fff"/>`).join("")}` : "") + (t > d3 ? balloon(1450, 560, "#ff9f1c", 2.2) + `<rect x="1400" y="860" width="100" height="60" fill="#a0693a"/>` : "") + Zs(t, 1700, 950, { h: 300, expr: "smug" }) + kitchenLight(t),
    cam: [1000, 640, 1.3],
    hud: HU("AGE 8", t),
    ov: pu(t, d1, 400, 300, "TUESDAY: GOAT", 60, "#fff", -3) + pu(t, d2, 900, 260, "WEDNESDAY: PIANO", 60, "#fff", 2) + pu(t, d3, 1450, 280, "THURSDAY: BALLOON", 60, "#fff", -2),
  };
});
S(21, (t, lt) => ({
  w: kitchen(t) + Ms(t, 900, 1060, { h: 350, expr: "worried", aL: -1.8 }) + goat(1450, 1040, 1.5, t) + kitchenLight(t),
  cam: [1000, 780, 1.6],
  hud: HU("AGE 8", t),
  ov: pu(t, T0(21) + 0.1, 1100, 280, "WE LIVE ON THE 2ND FLOOR", 60, "#fff", -2),
}));
S(22, (t, lt) => ({
  w: kitchen(t) + Zs(t, 960, 1080, { h: 330, expr: "smug" }) + `<rect x="1300" y="800" width="420" height="190" rx="14" fill="#2a2a38"/>` + goat(1500, 800, 1.1, t * 1.5) + kitchenLight(t),
  cam: [1100, 780, 1.55],
  hud: HU("AGE 8", t),
  ov: pu(t, T0(22) + 0.2, 1000, 280, "THE GOAT LIKES THE PIANO", 60, "#fff", 2),
}));
S(23, (t, lt) => {
  const t1 = WT(23, /lunch/i), t2 = WT(23, /backpack/i), t3 = WT(23, /lunchbox/i, 1);
  return {
    w: schoolyard(t) + Ls(t, 800, 950, { h: 330, expr: t > t3 ? "shock" : "sad", aL: -1.5 }) + drop(t, t1, 600, 930, `<rect x="-50" y="-35" width="100" height="70" rx="12" fill="#ffd21f"/>`, 500) + drop(t, t2, 1000, 920, `<rect x="-55" y="-80" width="110" height="130" rx="20" fill="#4da3ff"/>`, 500) +
      (t > t3 ? gull(lerp(1500, 500, clamp((t - t3) / 0.8, 0, 1)), 420, 1, t) : ""),
    cam: [960, 640, 1.45],
    hud: HU("AGE 8", t),
  };
});
S(24, (t, lt) => ({
  w: schoolyard(t) + Ls(t, 960, 1080, { h: 340, expr: "worried", eL: 0.5, eR: 0.5, aR: -2.5 }) + gull(1500, 450, 1, t),
  cam: [1100, 760, 1.55],
  hud: HU("AGE 8", t),
  ov: pu(t, T0(24) + 0.2, 850, 300, "DID THAT SEAGULL WAVE?", 60, "#fff", -3),
}));
S(25, (t, lt) => ({
  w: storeFront(t) + Cs(t, 960, 1040, { h: 360, expr: "sad", tear: true }) + `<g transform="translate(1450 740)">${paperStack ? "" : ""}</g>` + ticket(500, 760, 1.2, -8, "217") + ticket(1450, 760, 1.2, 8, "217"),
  cam: [960, 740, 1.55],
  hud: HU("AGE 8", t),
  ov: pu(t, WT(25, /217/), 960, 220, "217 RAFFLES WON", 100, "#7dff8a", -3),
}));
S(26, (t, lt) => ({
  w: storeFront(t) + Cs(t, 960, 1100, { h: 380, expr: "sad", tear: true, aL: -2.5, aR: 2.5 }),
  cam: [960, 780, 1.65],
  hud: HU("AGE 8", t),
  ov: pu(t, T0(26) + 0.2, 960, 220, "LET SOMEBODY ELSE WIN", 70, "#fff", -2),
}));
// ================= s04 CLAW =================
S(27, (t, lt) => ({
  w: arcade(t) + clawMachine(1150, 960, t, 0, 12) + Zs(t, 600, 950, { h: 320, expr: "smug", look: 0.5 }),
  cam: [1000, 640, 1.35],
  hud: HU("AGE 10", t),
  ov: pu(t, WT(27, /nobody/i), 960, 150, "NOBODY HAS BEATEN IT", 70, "#ffd21f", -2),
}));
S(28, (t, lt) => {
  const g = clamp((t - WT(28, /twelve/i) + 1) / 3, 0, 1);
  return {
    w: arcade(t) + clawMachine(960, 1000, t, g, 12) + Zs(t, 420, 950, { h: 300, expr: "wow", look: 0.6 }),
    cam: [960, 620, 1.35],
    hud: HU("AGE 10", t),
    ov: pu(t, WT(28, /twelve/i), 1500, 300, "12 PLUSHIES", 90, "#ff9ec9", 4),
  };
});
S(29, (t, lt) => ({
  w: arcade(t) + clawMachine(960, 1000, t, 0, 0) + `<rect x="760" y="560" width="400" height="90" rx="12" fill="#220"/><text x="960" y="626" font-family="${FONT}" font-weight="900" font-size="64" fill="#ff4040" text-anchor="middle" opacity="${f(0.6 + 0.4 * Math.sin(t * 14))}">ERROR</text>` + Zs(t, 420, 950, { h: 300, expr: "wow" }),
  cam: [960, 640, 1.35],
  hud: HU("AGE 10", t),
  shake: 3,
}));
S(30, (t, lt) => ({
  w: arcade(t) + Ks(t, 960, 1060, { h: 340, expr: "smug" }),
  cam: [960, 760, 1.6],
  hud: HU("AGE 10", t),
  ov: pu(t, T0(30) + 0.2, 960, 230, "NEVER WON ANYTHING", 70, "#fff", -2),
}), 0.1);
S(31, (t, lt) => ({
  w: arcade(t) + crowd(t, [260, 460, 660, 860, 1060, 1260, 1460, 1660], 960, 5, { aL: Math.sin(t * 16) * 1.5 - 2.5, aR: -Math.sin(t * 16) * 1.5 + 2.5 }) + Ks(t, 960, 950, { h: 340, expr: "happy", aL: -2.5, aR: 2.5 }),
  cam: [960, 640, 1.2],
  hud: HU("AGE 10", t),
  ov: pu(t, WT(31, /whole/i), 960, 180, "CLAP CLAP CLAP", 100, "#ffd21f", -3),
}));
// ================= s05 LEO'S BAD LUCK =================
S(32, (t, lt) => {
  const wp = walkP(t, T0(32), 4.5, 100, 1500, 140);
  return {
    w: street(t, "day") + Ls(t, wp.x, 950, Object.assign({ h: 330, expr: "worried" }, wp.p)) + cloudDark(wp.x, 330, 1.2, t) + rainDrops(t, 40, 0.3).replace(/<g/, "<g opacity=\"0\"") ,
    cam: [wp.x * 0.5 + 500, 640, 1.4],
    hud: HU("AGE 12", t),
    ov: pu(t, WT(32, /stronger/i), 960, 220, "BAD LUCK: GROWING", 90, "#ff5a5a", -3),
  };
});
S(33, (t, lt) => {
  const a = WT(33, /chain/i), b = WT(33, /umbrella/i), c = WT(33, /rains|only/i);
  return {
    w: street(t, "day") + Zs(t, 560, 950, { h: 320, expr: "smug", look: 0.4 }) + Ls(t, 1150, 950, { h: 330, expr: t > c ? "sad" : "worried", aL: t > b ? -2.4 : -1 }) +
      (t > c ? cloudDark(1150, 330, 1.3, t) + rainDrops(t, 60, 0.7) : "") +
      (t > b ? `<path d="M1000 540 q150 -150 300 0 q-150 40 -300 0z" fill="#e04a6a" transform="rotate(${f(180 * clamp((t - b) / 0.2, 0, 1))} 1150 540)"/>` : "") +
      (t > a && t < b ? popText(1150, 360, "SNAP!", clamp((t - a) / 0.2, 0, 1), 100, "#fff", 4) : ""),
    cam: [900, 620, 1.45],
    hud: HU("AGE 12", t),
  };
});
S(34, (t, lt) => ({ w: street(t, "day") + Zs(t, 960, 1080, { h: 330, expr: "worried", look: 0.5 }), cam: [960, 760, 1.6], hud: HU("AGE 12", t), ov: pu(t, T0(34) + 0.1, 960, 250, "ROUGH DAY AGAIN.", 80, "#fff", -3) }));
S(35, (t, lt) => ({ w: street(t, "day") + Ls(t, 960, 1080, { h: 330, expr: "sad" }) + cloudDark(960, 330, 1.2, t) + rainDrops(t, 50, 0.6), cam: [960, 760, 1.6], hud: HU("AGE 12", t), ov: pu(t, T0(35) + 0.1, 960, 250, "EVERY DAY, MAN.", 80, "#fff", 3) }));
S(36, (t, lt) => {
  const a = WT(36, /sock/i), b = WT(36, /shoe/i), c = WT(36, /door/i);
  return {
    w: bedroom(t, "day") + Ls(t, 900, 950, { h: 330, expr: "worried", aL: -2 }) + drop(t, a, 600, 940, `<rect x="-20" y="-60" width="40" height="70" rx="12" fill="#bbb"/>`, 500) + drop(t, b, 1200, 940, `<path d="M-50 0 q0 -50 50 -50 l50 0 l0 50z" fill="#c0392b"/>`, 500) +
      (t > c ? `<rect x="${f(300 + clamp((t - c) * 700, 0, 600))}" y="300" width="200" height="600" fill="#a0693a" transform="rotate(${f(clamp((t - c) * 120, 0, 80))} 400 900)"/>` : ""),
    cam: [960, 640, 1.4],
    hud: HU("AGE 12", t),
  };
});
S(37, (t, lt) => ({
  w: hallway(t) + Ls(t, 760, 950, { h: 340, expr: "shock", look: 0.5 }) + `<rect x="1100" y="600" width="260" height="520" rx="10" fill="#a0693a" transform="rotate(75 1230 900)"/>`,
  cam: [950, 640, 1.5],
  hud: HU("AGE 12", t),
  ov: pu(t, T0(37) + 0.2, 1150, 330, "WHY IS THE DOOR IN THE HALLWAY?", 52, "#fff", -2),
}));
S(38, (t, lt) => {
  const n = Math.floor(clamp(lt / 3.5, 0, 1) * 14);
  return { w: `<rect width="1920" height="1080" fill="#16213e"/>` + lostWall(960, 540, n, t, 400), cam: [960, 540, 1], hud: HU("LEO'S LOST THINGS", t) };
}, 0.1);
S(39, (t, lt) => ({
  w: street(t, "dusk") + Zs(t, 700, 950, { h: 330, expr: "worried", look: 0.5 }) + Ls(t, 1250, 950, { h: 330, expr: "sad", flip: true }),
  cam: [960, 640, 1.45],
  hud: HU("AGE 12", t),
  ov: pu(t, WT(39, /coincidence/i), 960, 220, "NOT A COINCIDENCE", 100, "#ff5a5a", -3) + pu(t, T0(39) + 0.1, 700, 420, "?", 150, "#ffd21f", -6),
}));
// ================= s06 QUIZ / BANANA / DICE =================
S(40, (t, lt) => ({
  w: classroom(t) + Ts(t, 1500, 950) + Zs(t, 700, 1000, { h: 300, expr: "worried", sit: true }),
  cam: [1000, 640, 1.4],
  hud: HU("AGE 12", t),
  ov: pu(t, WT(40, /quiz/i), 960, 180, "POP QUIZ: 40 QUESTIONS", 90, "#ff5a5a", -3),
}));
S(41, (t, lt) => ({
  w: classroom(t) + Zs(t, 960, 1090, { h: 330, expr: "smug", sit: true, aR: Math.sin(t * 14) * 0.5 }) + `<rect x="760" y="760" width="400" height="22" rx="8" fill="#e6c88a"/>` +
    Array.from({ length: 12 }, (_, i) => (t - T0(41) > i * 0.35 ? `<circle cx="${800 + (i % 4) * 90}" cy="${800 + Math.floor(i / 4) * 10}" r="9" fill="#333"/>` : "")).join(""),
  cam: [960, 780, 1.6],
  hud: HU("AGE 12", t),
  ov: pu(t, WT(41, /40/), 1450, 300, "40 / 40", 130, "#7dff8a", -4),
}));
S(42, (t, lt) => ({ w: classroom(t) + Zs(t, 960, 1090, { h: 330, expr: "smug", sit: true }), cam: [960, 780, 1.6], hud: HU("AGE 12", t), ov: pu(t, T0(42) + 0.1, 1350, 340, "I GUESSED.", 100, "#fff", 3) }));
S(43, (t, lt) => ({
  w: classroom(t) + Ts(t, 960, 1060, { h: 380 }) + testPaper(1500, 800, 0.9, "40/40", "#2fbf5f"),
  cam: [1000, 760, 1.5],
  hud: HU("AGE 12", t),
  ov: pu(t, WT(43, /ten/i), 960, 200, "10 SECONDS...", 90, "#ffd21f", -3),
}));
S(44, (t, lt) => {
  const ts = WT(44, /slides|slide/i), p = clamp((t - ts) / 0.7, 0, 1);
  return {
    w: schoolyard(t) + banana(900, 940, 1, 10) + Bs(t, lerp(300, 1000, eio(clamp((t - T0(44)) / 4, 0, 1))), 950, { h: 330, expr: p > 0 ? "shock" : "smug", tilt: p * -50 }) +
      `<rect x="1300" y="720" width="200" height="230" rx="16" fill="#6d7b8a"/><rect x="1280" y="700" width="240" height="30" rx="10" fill="#8794a3"/>`,
    cam: [960, 640, 1.45],
    hud: HU("AGE 12", t),
  };
});
S(45, (t, lt) => ({ w: schoolyard(t) + Bs(t, 960, 1080, { h: 340, expr: "angry", tilt: -8 }) + `<rect x="1300" y="800" width="200" height="230" rx="16" fill="#6d7b8a"/>`, cam: [1050, 760, 1.6], hud: HU("AGE 12", t), ov: pu(t, T0(45) + 0.1, 900, 260, "WHY ME?!", 120, "#ff5a5a", -3) }));
S(46, (t, lt) => {
  const ds = [0, 1, 2, 3].map((i) => WT(46, /six/i, i));
  return {
    w: classroom(t) + Zs(t, 560, 950, { h: 320, expr: "smug" }) + ds.map((d, i) => (t > d ? die(900 + i * 130, 930 - Math.abs(Math.sin((t - d) * 8)) * 50 * Math.exp(-(t - d) * 3), 0.9, i * 20) : "")).join(""),
    cam: [980, 700, 1.5],
    hud: HU("AGE 12", t),
    ov: ds.map((d, i) => pu(t, d, 900 + i * 130, 560 - i * 20, "6", 90, "#ff5a5a", i * 5 - 8)).join(""),
  };
});
S(47, (t, lt) => {
  const tf = WT(47, /faints/i), p = clamp((t - tf) / 0.7, 0, 1);
  return {
    w: classroom(t) + die(900, 940, 1.2, 12) + Ts(t, 1300, 950, { tilt: p * 80, expr: "shock" }) + Zs(t, 560, 950, { h: 300, expr: "smug" }),
    cam: [1000, 700, 1.45],
    hud: HU("AGE 12", t),
    ov: pu(t, tf, 1300, 300, "THUD", 100, "#fff", 4),
  };
});
S(48, (t, lt) => ({ w: classroom(t) + Ls(t, 760, 1000, { h: 320, expr: "sad", sit: true }) + testPaper(1350, 780, 1, "0/40", "#e04a4a"), cam: [1050, 700, 1.5], hud: HU("AGE 12", t), ov: pu(t, WT(48, /studied/i), 960, 200, "STUDIED ALL NIGHT", 80, "#ffd21f", -3) }));
S(49, (t, lt) => ({ w: classroom(t) + Ls(t, 960, 1090, { h: 340, expr: "sad", sit: true, tear: true }), cam: [960, 780, 1.6], hud: HU("AGE 12", t), ov: pu(t, T0(49) + 0.2, 960, 250, "ZERO. OUT OF FORTY.", 80, "#fff", -3) }));
