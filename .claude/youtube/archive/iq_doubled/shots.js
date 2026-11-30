// ===== "What If Your IQ Doubled Every Night?" shot list, part 1 (s00-s06) =====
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
// HUD for a day; flip = time the IQ doubles on screen
function HD(day, t, flip, extra = {}) {
  const a = iqAt(day - 1),
    b = iqAt(day);
  return Object.assign(
    {
      lab: "DAY " + day,
      iq: flip == null ? b : rollIQ(t, a, b, flip, 0.7),
      pop: flip == null ? 0 : pulse(t, flip + 0.2, 0.9),
    },
    extra,
  );
}
const sleepHead = (x, y, t) =>
  `<g transform="translate(${x} ${y}) rotate(-80)"><circle r="62" fill="url(#headG)"/><path d="M-30 -8 q12 8 24 0 M10 -8 q12 8 24 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-4 -60 l14 -38 l-8 2 l14 -32 l-26 40 l8 -2 l-12 30Z" fill="#ffd21f"/></g>`;
function zzz(x, y, t) {
  let s = "";
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.55 + i / 3) % 1;
    s += `<text x="${f(x + p * 90 + i * 12)}" y="${f(y - p * 170)}" ${FONT} font-size="${f(40 + p * 40)}" fill="#fff" opacity="${F2(Math.sin(p * Math.PI))}">Z</text>`;
  }
  return s;
}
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

// ---------------- s00 HOOK ----------------
{
  const td = WT(0, /Day/);
  shot(0, (t, lt) => {
    const sec = clamp(lt / 0.9) * 4;
    let w =
      classroom(t) +
      
      Zs(t, 960, 1080, {
        h: 300,
        expr: lt > 0.9 ? "smug" : "strain",
        aR: 0.9,
        eR: 1.2,
        look: 0.2,
        lookY: 0.6,
      });
    w += desks([960], 1080, t) + paperStack(960, 905, 6);
    return {
      w,
      cam: [960, 760, 1.6],
      ov:
        stopwatch(1450, 330, 1.1, sec, sec >= 4 ? "#e04a4a" : "#14101f") +
        popText(1450, 560, "4 SECONDS", (lt - 0.9) / 0.4, 70, "#ffd21f", 3),
      hud: { lab: "DAY 2", iq: 200 },
    };
  });
  shot(td - 0.12, (t, lt) => {
    const w =
      garage(t, "night") +
      machine(1300, 930, t) +
      Zs(t, 760, 930, { h: 360, expr: "worried", look: 0.9, aR: 0.5, eR: 0.6 });
    const iq = rollIQ(t, 1e5, 52428800, td, 2.2);
    return {
      w,
      cam: [lerp(1000, 1050, eo(lt / 4)), 620, lerp(1.15, 1.35, eo(lt / 4))],
      hud: { lab: "DAY 20", iq, pop: pulse(t, td + 2.1, 0.8) },
      grade: "#20104a",
    };
  });
  const tdie = WT(1, /die/i),
    tunless = WT(1, /Unless/i),
    twhy = WT(1, /Why/i);
  shot(T0(1) - 0.1, (t, lt) => {
    const red = clamp((t - tdie) * 2);
    let s =
      board(t) +
      brainSvg(
        960,
        470,
        190 * (1 + 0.04 * Math.sin(t * 9)),
        0.4,
        red > 0 ? "#ff6a7a" : "#ff8fb8",
      );
    s += popText(
      960,
      200,
      "DAY 30",
      (t - WT(1, /30/)) / 0.5,
      120,
      "#ff5a5a",
      -3,
    );
    if (t > tdie)
      s += `<rect width="1920" height="1080" fill="#ff0000" opacity="${F2(0.12 + 0.08 * Math.sin(t * 10))}"/>`;
    return { ov: s, shake: t > tdie && t < tdie + 0.4 ? 10 : 0 };
  });
  shot(tunless - 0.05, (t, lt) => {
    const w = garage(t, "night") + machine(960, 1000, t, 0, 1, 1.3);
    return {
      w,
      cam: [960, 760, lerp(1.6, 1.9, eo(lt / 2))],
      grade: "#300a2a",
      ov: popText(960, 880, "WHY?", (t - twhy) / 0.4, 190, "#ffd21f", -6),
      flash: t > twhy && t < twhy + 0.07,
      shake: t > twhy && t < twhy + 0.3 ? 12 : 0,
    };
  });
}

// ---------------- s01 DAY ONE ----------------
{
  shot(T0(2) - 0.4, (t, lt) => ({
    w:
      bedroom(t, "dawn") +
      Zs(t, 960, 930, { expr: "happy", aL: -0.2, aR: 0.25 }) +
      bedroomLight(t),
    cam: [960, 650, lerp(1.25, 1.5, eio(lt / 5))],
    hud: HD(1, t),
    ov:
      popText(
        1350,
        380,
        "EXACTLY AVERAGE",
        (t - WT(2, /average/i)) / 0.4,
        70,
        "#ffffff",
        4,
      ) +
      popText(560, 330, "IQ 100", (t - WT(2, /100/)) / 0.4, 110, "#7dff8a", -4),
  }));
  const tchess = WT(3, /lose/i),
    toj = WT(3, /pour/i);
  shot(T0(3), (t, lt) => ({
    w:
      bedroom(t, "day") +
      Zs(t, 900, 930, {
        expr: "worried",
        aL: -2.2,
        eL: -0.6,
        aR: 2.2,
        eR: 0.6,
        lookY: 0.6,
      }) +
      `<g transform="translate(1180 900)"><rect x="-90" y="-120" width="180" height="140" rx="30" fill="#e04a4a"/><path d="M-60 -120 q60 -60 120 0" stroke="#7a1a1a" stroke-width="12" fill="none"/></g>` +
      bedroomLight(t),
    cam: [1000, 700, 1.6],
    hud: HD(1, t),
    ov: popText(1200, 520, "HOMEWORK? ✗", lt / 0.4, 74, "#ff5a5a", -3),
  }));
  shot(tchess - 0.1, (t, lt) => {
    const oj = t > toj;
    let w = kitchen(t) + kitchenLight(t);
    w += `<rect x="560" y="690" width="800" height="30" rx="8" fill="#b0784a"/><rect x="600" y="720" width="20" height="210" fill="#7a4a2a"/><rect x="1300" y="720" width="20" height="210" fill="#7a4a2a"/>`;
    w += Ms(t, 470, 930, {
      expr: oj ? "happy" : "smug",
      look: 0.8,
      aR: 0.9,
      eR: 1.0,
    });
    if (!oj) {
      w += `<g transform="translate(860 690)"><rect x="-120" y="-24" width="240" height="24" fill="#14101f"/>`;
      for (let i = 0; i < 4; i++)
        for (let k = 0; k < 4; k++)
          if ((i + k) % 2)
            w += `<rect x="${-120 + i * 60}" y="-24" width="60" height="6" fill="#fff"/>`;
      w += `<path d="M-40 -24 l10 -60 h20 l10 60Z" fill="#fff"/><path d="M50 -24 l10 -50 h20 l10 50Z" fill="#14101f" transform="rotate(${f(lerp(0, 80, eo((t - tchess - 0.8) / 0.4)))} 70 -24)"/></g>`;
    } else {
      const p = clamp((t - toj) / 1.2);
      w += `<g transform="translate(1000 690)"><path d="M-80 -10 q80 70 160 0Z" fill="#fff" stroke="#ccc" stroke-width="5"/><circle cx="-30" cy="-14" r="10" fill="#e8b060"/><circle cx="10" cy="-18" r="10" fill="#e8b060"/><circle cx="40" cy="-12" r="10" fill="#e8b060"/></g>`;
      w += `<path d="M1060 520 q-20 80 -40 160" stroke="#ffa020" stroke-width="${f(16 * p)}" fill="none" opacity="${F2(p > 0 ? 0.9 : 0)}"/><rect x="1040" y="430" width="70" height="110" rx="10" fill="#ffb02e" transform="rotate(-50 1075 485)"/>`;
    }
    w += Zs(t, oj ? 1180 : 1200, 930, {
      expr: oj ? "happy" : "shock",
      look: -0.8,
      aL: oj ? -0.2 : -0.3,
      aR: oj ? 1.3 : 0.2,
      eR: oj ? 1.0 : 0.1,
    });
    return {
      w,
      cam: [900, 650, 1.35],
      hud: HD(1, t),
      ov:
        popText(
          860,
          400,
          "CHECKMATE",
          (t - tchess - 0.8) / 0.4,
          80,
          "#ff5a5a",
          -4,
        ) +
        popText(
          1000,
          380,
          "ORANGE JUICE?!",
          (t - toj - 0.3) / 0.4,
          74,
          "#ffb02e",
          3,
        ),
    };
  });
  shot(T0(4) - 0.1, (t, lt) => ({
    w:
      kitchen(t) +
      kitchenLight(t) +
      `<rect x="560" y="690" width="800" height="30" rx="8" fill="#b0784a"/>` +
      Zs(t, 1100, 930, {
        expr: "happy",
        aR: 1.1,
        eR: 1.5,
        look: 0.3,
        holdR: `<path d="M-10 0 h40" stroke="#ccc" stroke-width="8"/>`,
      }),
    cam: [1100, 560, 2.3],
    hud: HD(1, t),
  }));
  const tclick = WT(5, /click/i);
  shot(T0(5) - 0.1, (t, lt) => {
    let w =
      bedroom(t, "night") +
      sleepHead(250, 815, t) +
      `<rect x="300" y="790" width="330" height="90" rx="34" fill="#1d6a64"/>` +
      zzz(300, 740, t) +
      bedroomLight(t, "night");
    const g = clamp((t - tclick) * 2);
    w += brainSvg(250, 815, 40 + 14 * g, g, "#ff8fb8");
    if (t > tclick) w += sparkle(250, 815, t, tclick, "#ffe680", 12, 120);
    const k = eio(lt / (T1(5) - T0(5) + 0.6));
    return {
      w,
      cam: [lerp(960, 300, k), lerp(560, 800, k), lerp(1.0, 3.2, k)],
      hud: HD(1, t),
      ov: popText(960, 260, "CLICK", (t - tclick) / 0.3, 130, "#ffd21f", -6),
      flash: t > tclick && t < tclick + 0.06,
    };
  });
}

// ---------------- s02 DAY TWO ----------------
{
  const flip = T0(6) + 0.6;
  const hd = (t) => HD(2, t, flip);
  shot(T0(6) - 0.2, (t, lt) => ({
    w:
      bedroom(t, "dawn") +
      Zs(t, 960, 930, {
        expr: lt > 0.8 ? "wow" : "happy",
        blink: lt < 0.5 ? 1 : idleBlink(t, 1),
        aL: -0.3,
        aR: 0.3,
      }) +
      bedroomLight(t) +
      sparkle(960, 560, t, flip, "#ffe680", 12, 160),
    cam: [960, 620, lerp(1.4, 2.0, eo(lt / 5))],
    hud: hd(t),
  }));
  const clock = (t, slow) =>
    clockIcon(1460, 360, 90, t * (slow ? 1 : 1)) + (slow ? "" : "");
  shot(T0(7) - 0.1, (t, lt) => ({
    w:
      bedroom(t, "day") +
      clockIcon(1380, 430, 80, t) +
      Zs(t, 960, 930, {
        expr: "worried",
        look: 1,
        lookY: -1,
        aR: 2.3,
        eR: 0.4,
      }) +
      bedroomLight(t),
    cam: [1200, 560, 1.6],
    hud: hd(t),
    ov: popText(1460, 500, "-1 SEC", (lt - 1.6) / 0.4, 60, "#ff5a5a", 3),
  }));
  shot(T0(8) - 0.1, (t, lt) => ({
    w:
      bedroom(t, "day") +
      clockIcon(1380, 430, 80, t) +
      Zs(t, 1280, 930, {
        expr: "smug",
        look: 1,
        lookY: -1,
        aR: 2.6,
        eR: 0.3,
        jump: -Math.abs(Math.sin(lt * 4)) * 30,
      }) +
      bedroomLight(t) +
      sparkle(1380, 430, t, T0(8) + 0.5),
    cam: [1300, 560, 1.7],
    hud: hd(t),
    ov: popText(1460, 520, "FIXED ✓", (lt - 0.5) / 0.4, 64, "#7dff8a", -3),
  }));
  shot(T0(9) - 0.1, (t, lt) => ({
    w:
      bedroom(t, "day") +
      Zs(t, 960, 930, {
        expr: "wow",
        aL: -2.6,
        aR: 2.6,
        eL: -0.3,
        eR: 0.3,
        jump: -Math.abs(Math.sin(lt * 5)) * 40 * clamp(1 - lt / 2.5),
      }) +
      bedroomLight(t),
    cam: [960, 600, 1.7],
    hud: Object.assign(hd(t), { pop: pulse(t, T0(9) + 0.1, 1.2) }),
    ov:
      popText(560, 380, "IQ 200", (lt - 0.2) / 0.4, 130, "#7dff8a", -5) +
      popText(1380, 380, "×2", (lt - 0.6) / 0.4, 150, "#ffd21f", 6),
  }));
  shot(T0(10) - 0.1, (t, lt) => {
    let s = board(t) + brainSvg(330, 540, 140, 0.5);
    s += ruleCard(1150, 330, (t - WT(10, /Every/)) * 1.2, 1, "1 NIGHT = IQ ×2");
    s += ruleCard(
      1150,
      520,
      (t - WT(10, /skip/i)) * 1.2,
      2,
      "YOU CAN'T STOP IT",
      "#ff8a5c",
    );
    s += ruleCard(
      1150,
      710,
      (t - WT(10, /nobody/i)) * 1.2,
      3,
      "NOBODY KNOWS",
      "#7dff8a",
    );
    s += popText(960, 150, "THE RULES", (lt - 0.1) / 0.4, 90, "#fff", -2);
    return { ov: s };
  });
}

// ---------------- s03 SCHOOL ----------------
{
  const hd = (t) => HD(2, t);
  const kids = (t, done) => {
    let s = "";
    [300, 650, 1270, 1620].forEach(
      (x, i) =>
        (s += generic(t, x, 1080, 20 + i, {
          h: 290,
          expr: done ? "shock" : "neutral",
          look: x < 960 ? 0.8 : -0.8,
        })),
    );
    s += desks([300, 650, 1270, 1620], 1080, t);
    return s;
  };
  shot(T0(11) - 0.2, (t, lt) => ({
    w:
      classroom(t) +
      kids(t, false) +
      
      Zs(t, 960, 1080, { h: 300, expr: "worried", lookY: 0.5 }) +
      desks([960], 1080, t) + paperStack(960, 905, 3),
    cam: [960, 640, lerp(1.0, 1.15, eo(lt / 3))],
    hud: hd(t),
    ov:
      popText(960, 200, "SURPRISE TEST!", (lt - 0.2) / 0.4, 96, "#ff5a5a", -3) +
      popText(
        960,
        330,
        "40 QUESTIONS",
        (t - WT(11, /Forty/i)) / 0.4,
        76,
        "#fff",
        2,
      ),
  }));
  shot(T0(12) - 0.1, (t, lt) => {
    const sec = clamp(lt / 1.5) * 4;
    let w =
      classroom(t) +
      kids(t, sec >= 4) +
      
      Zs(t, 960, 1080, {
        h: 300,
        expr: sec >= 4 ? "smug" : "strain",
        aR: 0.9 + Math.sin(t * 40) * 0.15,
        eR: 1.2,
        lookY: 0.7,
      }) +
      desks([960], 1080, t) + paperStack(960, 905, 4);
    for (let i = 0; i < 6; i++) {
      const p = clamp(lt * 4 - i * 0.6);
      if (p > 0 && p < 1)
        w += `<rect x="${f(960 + i * 40 - 70)}" y="${f(890 - p * 260)}" width="140" height="18" fill="#fff" transform="rotate(${f(p * 200 * (i % 2 ? 1 : -1))} ${960 + i * 40} ${f(890 - p * 260)})"/>`;
    }
    return {
      w,
      cam: [960, 780, 1.7],
      hud: hd(t),
      ov:
        stopwatch(1460, 340, 1.1, sec, sec >= 4 ? "#e04a4a" : "#14101f") +
        popText(1460, 560, "DONE!", (lt - 1.6) / 0.3, 90, "#7dff8a", -4),
    };
  });
  const tfix = WT(13, /fix/i);
  shot(T0(13) - 0.1, (t, lt) => {
    let w =
      classroom(t) +
      kids(t, true) +
      
      Ts(t, 560, 900, {
        expr: t > tfix ? "shock" : "angry",
        look: 0.8,
        aR: 0.8,
        eR: 0.9,
      });
    w += Zs(t, 960, 1080, {
      h: 300,
      expr: "smug",
      aR: 0.8,
      eR: 1.3,
      holdR:
        t > tfix
          ? `<path d="M0 0 l26 -40" stroke="#e04a4a" stroke-width="8" stroke-linecap="round"/>`
          : "",
    });
    w += desks([960], 1080, t) + paperStack(960, 905, t > WT(13, /harder/i) ? 9 : 5);
    return {
      w,
      cam: [760, 650, 1.3],
      hud: hd(t),
      ov:
        popText(560, 300, "CHEATING?", (lt - 0.3) / 0.4, 74, "#ff5a5a", -4) +
        popText(
          1240,
          330,
          "HARDER TEST",
          (t - WT(13, /harder/i)) / 0.4,
          64,
          "#fff",
          3,
        ) +
        popText(
          1240,
          460,
          "DONE ✓",
          (t - WT(13, /finish/i)) / 0.4,
          64,
          "#7dff8a",
          -3,
        ),
    };
  });
  shot(T0(14) - 0.1, (t, lt) => ({
    w:
      classroom(t) +
      Ts(t, 640, 900, { expr: "shock", look: 0.8, mouthOpen: 1.2 }) +
      Zs(t, 1180, 930, {
        h: 330,
        expr: "smug",
        look: -0.8,
        aR: 1.5,
        eR: 0.3,
        holdR: `<g transform="rotate(-20)"><rect x="-40" y="-60" width="80" height="100" fill="#fff" stroke="#ccc" stroke-width="3"/><text x="0" y="0" text-anchor="middle" ${FONT} font-size="26" fill="#e04a4a">Q12 ✗</text></g>`,
      }),
    cam: [900, 620, 1.7],
    hud: hd(t),
  }));
  // hallway + Brock
  const P0 = [560, 560],
    P1 = [1190, 470],
    P2 = [1560, 420],
    P3 = [600, 600];
  const tthrow = T0(16) + 0.9,
    thit = WT(18, /smacks/i);
  const ballAt = (t) => {
    if (t < tthrow) return null;
    if (t < T0(17) + 0.3) {
      const u = clamp((t - tthrow) / 0.6) * 0.45;
      return [
        lerp(P0[0], P1[0], u),
        lerp(P0[1], P1[1], u) - Math.sin(u * Math.PI) * 90,
      ];
    }
    if (t < T0(18) + 1.5) {
      const u = 0.45 + clamp((t - T0(17)) / (T0(18) + 1.5 - T0(17))) * 0.15;
      return [
        lerp(P0[0], P1[0], u),
        lerp(P0[1], P1[1], u) - Math.sin(u * Math.PI) * 90,
      ];
    }
    const k = clamp((t - (T0(18) + 1.5)) / (thit - T0(18) - 1.5));
    if (k < 0.35) {
      const v = k / 0.35,
        a = [
          lerp(P0[0], P1[0], 0.6),
          lerp(P0[1], P1[1], 0.6) - Math.sin(0.6 * Math.PI) * 90,
        ];
      return [lerp(a[0], P2[0], v), lerp(a[1], P2[1], v)];
    }
    if (k < 1) {
      const v = (k - 0.35) / 0.65;
      return [
        lerp(P2[0], P3[0], v),
        lerp(P2[1], P3[1], v) - Math.sin(v * Math.PI) * 60,
      ];
    }
    return null;
  };
  const ball = (t) => {
    const b = ballAt(t);
    return b
      ? `<g transform="translate(${f(b[0])} ${f(b[1])}) rotate(${f(t * 400)})"><circle r="26" fill="#fff" stroke="#b8bfcc" stroke-width="4"/><path d="M-16 -6 q10 10 26 -2 M-12 12 q8 -6 20 4" stroke="#c8ced8" stroke-width="3" fill="none"/></g>`
      : "";
  };
  const hall = (t, brockP, zp, extra = "") =>
    hallway(t) +
    Bs(t, 520, 950, brockP) +
    Zs(t, 1260, 950, zp) +
    extra +
    ball(t) +
    hallLight(t);
  shot(T0(15) - 0.1, (t, lt) => {
    const W = walkP(t, T0(15) - 0.1, 1.6, -100, 520, 6);
    return {
      w:
        hallway(t) +
        Bs(t, W.x, 950, Object.assign(W.p, { look: 0.8 })) +
        Zs(t, 1260, 950, { flip: true, expr: "worried", look: 1 }) +
        hallLight(t),
      cam: [900, 620, 1.2],
      hud: hd(t),
    };
  });
  shot(T0(16) - 0.1, (t, lt) => {
    const wind = clamp((t - T0(16)) / 0.8);
    return {
      w: hall(
        t,
        {
          look: 0.8,
          aR:
            lerp(0.3, 2.8, wind) -
            (t > tthrow ? 2.2 * clamp((t - tthrow) * 6) : 0),
          eR: 0.3,
          holdR:
            t < tthrow
              ? `<circle r="24" fill="#fff" stroke="#b8bfcc" stroke-width="4"/>`
              : "",
        },
        { flip: true, expr: "worried", look: 1 },
      ),
      cam: [700, 600, 1.6],
      hud: hd(t),
    };
  });
  shot(T0(17) - 0.1, (t, lt) => {
    const words = [
      [/angle/i, "37°", 1450, 300],
      [/speed/i, "v = 4.2 m/s", 920, 330],
      [/bounce/i, "BOUNCE ↺", 1560, 560],
    ];
    let ov = "";
    const a0 = clamp((t - WT(17, /see/i)) * 2);
    if (a0 > 0) {
      const b = ballAt(t) || P1;
      ov += `<g opacity="${F2(a0)}"><path d="M${f(b[0])} ${f(b[1])} L${P2[0]} ${P2[1]} L${P3[0]} ${P3[1]}" stroke="#ffd21f" stroke-width="7" stroke-dasharray="22 16" fill="none"/><circle cx="${P3[0]}" cy="${P3[1]}" r="${f(56 + 6 * Math.sin(t * 8))}" fill="none" stroke="#ff4a4a" stroke-width="7"/></g>`;
    }
    for (const [re, txt, x, y] of words)
      ov += popText(x, y, txt, (t - WT(17, re)) / 0.4, 58, "#ffd21f", -3);
    return {
      w: hall(
        t,
        { look: 0.8, aR: 0.6, eR: 0.3 },
        { flip: true, expr: "smug", look: 1, browC: "#ffd21f" },
      ),
      cam: [1060, 520, lerp(1.2, 1.45, eo(lt / 6))],
      hud: hd(t),
      ov,
      grade: "#1a3a8a",
    };
  });
  shot(T0(18) - 0.1, (t, lt) => {
    const hit = t > thit,
      dodge = clamp((t - T0(18)) / 0.5);
    return {
      w: hall(
        t,
        {
          look: 0.8,
          expr: hit ? "shock" : "smug",
          tilt: hit ? -0.15 : 0,
          aL: hit ? -2.4 : -0.15,
          eL: hit ? -1.2 : -0.1,
          red: hit,
        },
        {
          flip: true,
          expr: hit ? "happy" : "smug",
          look: 1,
          tilt: -0.2 * dodge,
        },
      ),
      cam: hit ? [700, 600, 1.5] : [1000, 600, 1.15],
      hud: hd(t),
      ov:
        popText(620, 300, "BONK!", (t - thit) / 0.3, 140, "#ffd21f", -8) +
        (hit ? sparkle(600, 520, t, thit, "#fff", 10, 120) : ""),
      shake: hit && t < thit + 0.35 ? 16 : 0,
    };
  });
  shot(T0(19) - 0.1, (t, lt) => ({
    w:
      hallway(t) +
      Bs(t, 820, 950, {
        expr: "shock",
        aL: -2.4,
        eL: -1.2,
        aR: 2.4,
        eR: 1.2,
        red: true,
        tilt: Math.sin(t * 7) * 0.05,
      }) +
      hallLight(t),
    cam: [820, 560, 2.0],
    hud: hd(t),
  }));
  shot(T0(20) - 0.1, (t, lt) => ({
    w:
      hallway(t) +
      Ls(t, 760, 950, {
        expr: "wow",
        look: 0.8,
        aL: -2.6,
        aR: 2.6,
        eL: -0.3,
        eR: 0.3,
      }) +
      Zs(t, 1150, 950, { flip: true, expr: "smug", look: 1 }) +
      hallLight(t),
    cam: [950, 600, 1.55],
    hud: hd(t),
  }));
  shot(T0(21) - 0.1, (t, lt) => {
    let w = schoolyard(t);
    for (let i = 0; i < 7; i++)
      if (i !== 3)
        w += generic(t, 280 + i * 230, 960, 40 + i, {
          h: 290,
          expr: "wow",
          look: (960 - (280 + i * 230)) / 500,
          aL: -2.4,
          aR: 2.4,
        });
    w += Zs(t, 960, 980, { expr: "smug", aR: 2.6, eR: 0.3 }) + sunsetLight(t);
    return {
      w,
      cam: [960, 600, lerp(1.0, 1.15, eo(lt / 4))],
      hud: hd(t),
      ov:
        popText(
          960,
          230,
          "PROFESSOR ZAP",
          (t - WT(21, /Professor/i)) / 0.4,
          100,
          "#ffd21f",
          -3,
        ) +
        `<g opacity="${F2(clamp((t - WT(21, /teachers/i)) * 3))}">${popText(960, 360, "EVEN THE TEACHERS", (t - WT(21, /teachers/i)) / 0.4, 60, "#fff", 2)}</g>`,
    };
  });
}

// ---------------- s04 QUICK QUESTION + DAY 3 ----------------
{
  shot(T0(22) - 0.2, (t, lt) => {
    let s = board(t) + brainSvg(960, 520, 170, 0.3) + qq(t, T0(22));
    s += popText(
      960,
      790,
      "IQ 400 TOMORROW = ?",
      (t - WT(22, /400/)) / 0.4,
      74,
      "#fff",
      -2,
    );
    s += guess(t, WT(22, /comments/i) - 0.2, 1520, 420, "TELL ME ↓");
    return { ov: s };
  });
  const flip = T0(23) + 0.6;
  shot(T0(23) - 0.1, (t, lt) => ({
    w:
      bedroom(t, "dawn") +
      Zs(t, 960, 930, { expr: "wow", aL: -2.6, aR: 2.6 }) +
      bedroomLight(t) +
      sparkle(960, 560, t, flip),
    cam: [960, 620, 1.7],
    hud: HD(3, t, flip),
  }));
  const tpencil = WT(26, /pencil/i);
  const tableK = `<rect x="460" y="700" width="900" height="30" rx="8" fill="#b0784a"/><rect x="500" y="730" width="20" height="200" fill="#7a4a2a"/><rect x="1300" y="730" width="20" height="200" fill="#7a4a2a"/>`;
  const pile = (t, k) => {
    let s = "";
    for (let i = 0; i < 18; i++) {
      const tx = lerp(700 + (rnd(i) - 0.5) * 110, 1120, k),
        ty = lerp(690 - i * 7 - rnd(i + 3) * 20, 690 - i * 5, k),
        r = lerp((rnd(i + 7) - 0.5) * 60, 0, k);
      s += `<g transform="translate(${f(tx)} ${f(ty)}) rotate(${f(r)})"><rect x="-70" y="-14" width="140" height="22" rx="3" fill="#fff" stroke="#d0d6e2" stroke-width="2"/><text x="40" y="4" ${FONT} font-size="16" fill="#e04a4a">$$</text></g>`;
    }
    return s;
  };
  const kit3 = (t, k, mom, zap, zx = 1450) =>
    kitchen(t) +
    tableK +
    pile(t, k) +
    Ms(t, 640, 930, mom) +
    Zs(t, zx, 930, Object.assign({ flip: true, look: 1 }, zap)) +
    kitchenLight(t);
  const H3 = (t) => HD(3, t);
  shot(T0(24) - 0.1, (t, lt) => ({
    w: kit3(
      t,
      0,
      { expr: "worried", aL: -2.3, eL: -1.3, aR: 2.3, eR: 1.3, tilt: 0.05 },
      { expr: "happy" },
      lerp(2100, 1450, eo(lt / 1.6)),
    ),
    cam: [900, 620, 1.25],
    hud: H3(t),
    ov: popText(640, 380, "BILLS", (lt - 1.2) / 0.4, 90, "#ff5a5a", -4),
  }));
  shot(T0(25) - 0.1, (t, lt) => ({
    w: kit3(
      t,
      0,
      { expr: "worried", look: 0.3, aR: 1.0, eR: 1.0 },
      { expr: "worried" },
    ),
    cam: [700, 600, 1.9],
    hud: H3(t),
  }));
  shot(T0(26) - 0.1, (t, lt) => {
    const k = clamp((t - tpencil - 0.4) / 1.6);
    return {
      w: kit3(
        t,
        eio(k),
        { expr: k > 0 ? "shock" : "worried", look: 0.6 },
        {
          expr: "smug",
          aR: 1.0 + (k > 0 && k < 1 ? Math.sin(t * 40) * 0.2 : 0),
          eR: 1.4,
          holdR:
            t > tpencil
              ? `<rect x="-5" y="-50" width="10" height="60" fill="#ffd21f" transform="rotate(30)"/>`
              : "",
        },
        1340,
      ),
      cam: [1000, 600, 1.3],
      hud: H3(t),
      ov: popText(1340, 380, "10 SECONDS", (lt - 0.2) / 0.4, 70, "#fff", 3),
    };
  });
  shot(T0(27) - 0.1, (t, lt) => ({
    w: kit3(
      t,
      1,
      { expr: "shock", look: 0.8, mouthOpen: 1.1 },
      { expr: "smug" },
      1340,
    ),
    cam: [700, 560, 2.1],
    hud: H3(t),
  }));
  shot(T0(28) - 0.1, (t, lt) => {
    let w = kit3(
      t,
      1,
      { expr: "shock", look: 0.8 },
      { expr: "smug", aR: 2.4, eR: 0.3 },
      1340,
    );
    for (let i = 0; i < 10; i++)
      w += fallingBill(
        t,
        WT(28, /eight/i) + i * 0.12,
        700 + rnd(i) * 800,
        940,
        0.9,
        i,
        1.1,
        800,
      );
    return {
      w,
      cam: [1000, 600, 1.25],
      hud: H3(t),
      ov: popText(
        1000,
        300,
        "+$800",
        (t - WT(28, /eight/i)) / 0.4,
        150,
        "#7dff8a",
        -5,
      ),
    };
  });
  shot(T0(29) - 0.1, (t, lt) => ({
    w: kit3(
      t,
      1,
      {
        expr: "happy",
        aL: -1.0,
        eL: -1.4,
        aR: 1.0,
        eR: 1.4,
        jump: -Math.abs(Math.sin(lt * 6)) * 20,
        holdR: `<rect x="-90" y="-150" width="180" height="140" rx="6" fill="#ffd21f" stroke="#a07a10" stroke-width="10"/><rect x="-70" y="-130" width="140" height="100" fill="#fff"/><text y="-70" text-anchor="middle" ${FONT} font-size="24" fill="#2a3a8a">TAXES ✓</text>`,
      },
      { expr: "happy" },
      1340,
    ),
    cam: [740, 560, 1.9],
    hud: H3(t),
  }));
  shot(T0(30) - 0.1, (t, lt) => {
    const it = [
      [/sink/i, "SINK ✓", 400, 300],
      [/table/i, "TABLE ✓", 960, 240],
      [/Wi-Fi/i, "WI-FI ✓", 1500, 300],
    ];
    let ov = "";
    for (const [re, txt, x, y] of it)
      ov +=
        popText(x, y, txt, (t - WT(30, re)) / 0.4, 80, "#7dff8a", -3) +
        sparkle(x, y + 120, t, WT(30, re) + 0.1);
    return {
      w:
        kitchen(t) +
        tableK +
        Zs(t, 960, 930, {
          expr: "smug",
          aR: 1.3,
          eR: 0.3,
          holdR: `<rect x="-6" y="-60" width="12" height="70" rx="4" fill="#8a90a8"/><circle cy="-62" r="16" fill="none" stroke="#8a90a8" stroke-width="8"/>`,
          jump: -Math.abs(Math.sin(lt * 3)) * 20,
        }) +
        kitchenLight(t),
      cam: [960, 600, 1.2],
      hud: H3(t),
      ov,
    };
  });
}

// ---------------- s05 FAMOUS ----------------
{
  const flip = T0(31) + 0.5;
  shot(T0(31) - 0.1, (t, lt) => {
    const tn = WT(31, /napkin/i);
    if (t > tn - 0.3)
      return {
        ov:
          board(t) +
          napkin(960, 540, t, clamp((t - tn + 0.3) / 1.8)) +
          popText(
            960,
            880,
            "SOLVED!",
            (t - tn - 1.2) / 0.4,
            110,
            "#7dff8a",
            -4,
          ),
        hud: HD(5, t, flip),
      };
    return {
      w:
        classroom(t) +
        
        Zs(t, 960, 1080, {
          h: 300,
          expr: "worried",
          lookY: -0.6,
          look: 0.4,
          blink: 0.4,
        }) +
        desks([960], 1080, t) + `<text x="1150" y="760" ${FONT} font-size="60" fill="#fff" opacity=".8">z z z</text>`,
      cam: [960, 760, lerp(1.5, 1.8, eo(lt / 5))],
      hud: HD(5, t, flip),
    };
  });
  shot(T0(32) - 0.1, (t, lt) => {
    let w =
      studio(t, "news") +
      Rs(t, 580, 900, {
        look: 0.6,
        aR: 1.0,
        eR: 1.6,
        holdR: `<rect x="-8" y="-60" width="16" height="60" rx="6" fill="#222"/><circle cy="-66" r="18" fill="#444"/>`,
      });
    w += `<g transform="translate(1340 400)"><rect x="-330" y="-220" width="660" height="400" rx="16" fill="#000" stroke="#fff" stroke-width="10"/><g clip-path="inset(0)">${`<rect x="-320" y="-210" width="640" height="380" fill="#f3e2c2"/>`}</g>${`<g transform="translate(0 160) scale(.8)">${placed(0, 0, ZAP({ expr: "smug", aR: 2.6, eR: 0.3, blink: idleBlink(t, 1), holdR: `<rect x="-40" y="-60" width="80" height="60" fill="#fff" transform="rotate(-10)"/>` })).svg}</g>`}<text x="0" y="-160" text-anchor="middle" ${FONT} font-size="40" fill="#18a050">SOLVED ✓</text></g>`;
    return {
      w,
      cam: [960, 540, 1.0],
      ov: newsBanner(
        t,
        T0(32),
        "10-YEAR-OLD SOLVES IMPOSSIBLE MATH",
        "EXPERTS STUNNED  •  KID GENIUS SOLVES DECADES-OLD PROBLEM  •  SCHOOL SURROUNDED BY NEWS VANS",
      ),
    };
  });
  shot(T0(33) - 0.1, (t, lt) => {
    let w = schoolyard(t);
    for (let i = 0; i < 3; i++)
      w += `<g transform="translate(${f(lerp(2400 + i * 300, 500 + i * 520, eo((lt - i * 0.3) / 1.4)))} 980) scale(.9)">${newsVan(0, 0)}</g>`;
    for (let i = 0; i < 4; i++)
      w += generic(t, 700 + i * 260, 990, 60 + i, {
        h: 300,
        aR: 1.6,
        eR: 1.0,
        holdR: phoneHeld(),
        expr: "wow",
        look: -0.5,
      });
    return { w: w + sunsetLight(t), cam: [960, 640, 1.05], hud: HD(5, t) };
  });
  shot(T0(34) - 0.1, (t, lt) => {
    let s =
      board(t) +
      `<g transform="translate(960 1060)">${placed(0, 0, ZAP({ h: 360, expr: "shock", aR: 1.5, eR: 1.9, holdR: phoneHeld(), blink: idleBlink(t, 1), jump: Math.sin(t * 40) * 3 })).svg}</g>`;
    s += iconCard(
      440,
      330,
      (t - WT(34, /Universities/i)) * 1.2,
      "UNIVERSITIES",
      ICON.cap,
    );
    s += iconCard(
      960,
      290,
      (t - WT(34, /Space/i)) * 1.2,
      "SPACE AGENCIES",
      ICON.rocket,
      "#3a8cff",
    );
    s += iconCard(
      1480,
      330,
      (t - WT(34, /countries/i)) * 1.2,
      "3 COUNTRIES",
      ICON.flags,
      "#ff5a5a",
    );
    for (let i = 0; i < 5; i++)
      if (lt > 0.5 + i * 0.3)
        s += `<text x="${f(300 + rnd(i) * 1300)}" y="${f(650 + rnd(i + 4) * 200)}" ${FONT} font-size="54" fill="#ffd21f" transform="rotate(${f((rnd(i + 2) - 0.5) * 30)} ${f(300 + rnd(i) * 1300)} ${f(650 + rnd(i + 4) * 200)})" opacity="${F2(0.5 + 0.5 * Math.sin(t * 12 + i))}">RING!</text>`;
    return { ov: s, hud: HD(5, t) };
  });
  shot(T0(35) - 0.1, (t, lt) => ({
    w:
      kitchen(t) +
      Ms(t, 640, 930, { expr: "smug", look: 0.8, aL: -0.3 }) +
      Zs(t, 1250, 930, {
        flip: true,
        look: 1,
        expr: "worried",
        aR: 1.6,
        eR: 1.6,
        holdR: phoneHeld(),
      }) +
      kitchenLight(t),
    cam: [950, 600, 1.3],
    hud: HD(5, t),
    ov: popText(1250, 300, "THE PRESIDENT", (lt - 0.6) / 0.4, 64, "#fff", 3),
  }));
  shot(T0(36) - 0.1, (t, lt) => ({
    w:
      kitchen(t) +
      Ms(t, 640, 930, { expr: "smug", look: 0.8, aR: 0.6, eR: 1.3 }) +
      Zs(t, 1250, 930, {
        flip: true,
        look: 1,
        expr: "shock",
        aR: 1.6,
        eR: 1.6,
        holdR: phoneHeld(),
      }) +
      kitchenLight(t),
    cam: [700, 560, 2.0],
    hud: HD(5, t),
  }));
  const flip6 = T0(37) + 0.5;
  shot(T0(37) - 0.1, (t, lt) => {
    let w =
      skyRect(-600, -300, 3120, 1100, "day", t) +
      cityLayer(-600, 2520, 1000, 200, 620, "#5a7ab0", "#cfe4ff", 21, 0.4) +
      cityLayer(-600, 2520, 1080, 120, 420, "#3a5a90", "#ffe08a", 22, 0.5);
    const px = lerp(-300, 2200, clamp(lt / 5));
    w += `<g transform="translate(${f(px)} ${f(380 - lt * 20)}) rotate(-6)"><path d="M-160 0 q20 -36 160 -30 l120 0 q40 0 40 30 q0 30 -40 30 l-260 0 q-30 0 -20 -30Z" fill="#fff"/><path d="M-20 -10 l-80 -90 h40 l100 90Z M-20 30 l-60 70 h36 l80 -70Z" fill="#dfe6f2"/><path d="M-170 -10 l-30 -60 h30 l40 60Z" fill="#e04a4a"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="${-60 + i * 36}" cy="-6" r="8" fill="#7cc8f5"/>`).join("")}</g>`;
    return {
      w,
      cam: [960, 540, 1.0],
      hud: HD(6, t, flip6),
      ov: popText(
        960,
        840,
        "NEW YORK",
        (t - WT(37, /York/i)) / 0.4,
        110,
        "#fff",
        -3,
      ),
    };
  });
  shot(T0(38) - 0.1, (t, lt) => {
    const tb = WT(38, /behind/i),
      tf = WT(38, /feet/i);
    const cube = (x, y, s = 1, solved = false) => {
      const cols = solved
        ? ["#e04a4a", "#e04a4a", "#e04a4a"]
        : ["#e04a4a", "#3a8cff", "#ffd21f"];
      let c = `<g transform="translate(${f(x)} ${f(y)}) scale(${s}) rotate(${f(solved ? 0 : Math.sin(t * 20) * 8)})"><rect x="-45" y="-45" width="90" height="90" rx="10" fill="#14101f"/>`;
      for (let i = 0; i < 3; i++)
        for (let k = 0; k < 3; k++)
          c += `<rect x="${-40 + i * 28}" y="${-40 + k * 28}" width="24" height="24" rx="4" fill="${solved ? "#18a050" : cols[(i * 2 + k + Math.floor(t * 6)) % 3]}"/>`;
      return c + `</g>`;
    };
    let w = studio(t, "talk");
    w +=
      `<rect x="1180" y="760" width="300" height="40" rx="10" fill="#8a4a2a"/>` +
      placed(
        1330,
        930,
        HOST({
          sit: true,
          expr: t > tf ? "shock" : "happy",
          look: -0.8,
          blink: idleBlink(t, 9),
        }),
      ).svg;
    w += Zs(t, 760, 930, {
      expr: "smug",
      look: 0.6,
      aL: t > tb && t < tf ? -0.6 : -0.15,
      aR: t > tb && t < tf ? 0.6 : 0.15,
    });
    const solved = t > tf + 0.8;
    if (t < tb) w += cube(1180, 700, 1);
    else if (t < tf) w += cube(700, 760, 0.8);
    else
      w += cube(
        lerp(700, 790, clamp((t - tf) * 2)),
        lerp(900, 660, clamp((t - tf) * 2)),
        0.9,
        solved,
      );
    for (let i = 0; i < 9; i++)
      w += generic(t, 120 + i * 210, 1180, 80 + i, {
        h: 300,
        expr: solved ? "wow" : "happy",
        look: 0,
        aL: solved ? -2.5 : -0.2,
        aR: solved ? 2.5 : 0.2,
      });
    return {
      w,
      cam: [960, 680, lerp(1.15, 1.3, eo(lt / 5))],
      hud: HD(6, t),
      ov:
        popText(
          760,
          330,
          "WITH HIS FEET?!",
          (t - tf - 0.6) / 0.4,
          72,
          "#ffd21f",
          -3,
        ) + (solved ? sparkle(790, 660, t, tf + 0.8) : ""),
    };
  });
  shot(T0(39) - 0.1, (t, lt) => ({
    w:
      studio(t, "talk") +
      Zs(t, 960, 930, { expr: "worried", look: -0.2, aR: 0.4 }),
    cam: [960, 600, 2.1],
    hud: HD(6, t),
    ov: popText(
      1300,
      330,
      "SPELLING TEST",
      (t - WT(39, /spelling/i)) / 0.4,
      60,
      "#fff",
      4,
    ),
  }));
}

// ---------------- s06 THE JOKE ----------------
{
  const flip = T0(40) + 0.5;
  const H7 = (t) => HD(7, t);
  shot(T0(40) - 0.1, (t, lt) => {
    const W = walkP(t, T0(40), 6, 300, 1500, 7);
    let w =
      street(t, "day") +
      Zs(t, W.x, 960, Object.assign(W.p, { expr: "worried", look: 0.2 }));
    ["E=mc²", "∑", "π", "√2", "∞", "∫"].forEach((s, i) => {
      const a = t * 1.5 + i;
      w += `<text x="${f(W.x + Math.cos(a) * 200)}" y="${f(560 + Math.sin(a) * 80)}" text-anchor="middle" ${FONT} font-size="56" fill="#fff" stroke="#3a2a6a" stroke-width="6" paint-order="stroke">${s}</text>`;
    });
    return {
      w,
      cam: [W.x + 80, 640, 1.35],
      hud: HD(7, t, flip),
      ov: popText(
        960,
        250,
        "WEIRD...",
        (t - WT(40, /weird/i)) / 0.4,
        100,
        "#c8a0ff",
        -4,
      ),
    };
  });
  const bench = (t, leo, zap, extra = "") =>
    porch(t) +
    extra +
    Ls(t, 360, 900, Object.assign({ sit: true, look: 0.8 }, leo)) +
    Zs(t, 600, 900, Object.assign({ sit: true, flip: true, look: 1 }, zap));
  shot(T0(41) - 0.1, (t, lt) => ({
    w: bench(t, { expr: "happy" }, { expr: "happy" }),
    cam: [700, 600, lerp(1.0, 1.15, eo(lt / 3))],
    hud: H7(t),
    grade: null,
  }));
  shot(T0(42) - 0.1, (t, lt) => ({
    w:
      bench(t, { expr: "happy", aR: 2.4, eR: 0.4 }, { expr: "happy" }) +
      chickenSvg(470, 560, 1.1 * back(clamp(lt * 3)), t),
    cam: [480, 640, 1.8],
    hud: H7(t),
    ov: popText(470, 300, "?", (lt - 0.8) / 0.4, 140, "#ffd21f", 6),
  }));
  shot(T0(43) - 0.1, (t, lt) => {
    let w = bench(
      t,
      { expr: lt > 2 ? "worried" : "happy", look: 0.6 },
      { expr: "worried", aR: 1.0, eR: 2.4 },
    );
    const sy = [
      "P(food) = 0.73",
      "predators ↑",
      "Δv / Δt",
      "road = safest",
      "σ² = 0.04",
      "∴ cross",
    ];
    sy.forEach((s, i) => {
      const p = lt - i * 0.7;
      if (p > 0)
        w += `<text x="${f(600 + Math.cos(i * 1.4) * 320)}" y="${f(470 + Math.sin(i * 2.1) * 140 - p * 12)}" text-anchor="middle" ${FONT} font-size="44" fill="#fff" stroke="#14101f" stroke-width="7" paint-order="stroke" opacity="${F2(clamp(p * 3))}">${s}</text>`;
    });
    return {
      w,
      cam: [lerp(480, 600, eo(lt / 3)), 620, lerp(1.5, 2.1, eo(lt / 6))],
      hud: H7(t),
      shake: 2,
    };
  });
  shot(T0(44) - 0.1, (t, lt) => ({
    w: bench(t, { expr: "neutral", look: 0.8 }, { expr: "worried" }),
    cam: [380, 640, 2.4],
    hud: H7(t),
  }));
  shot(T0(45) - 0.1, (t, lt) => ({
    w: bench(t, { expr: "neutral" }, { expr: "worried", mouthOpen: 0.3 }),
    cam: [600, 640, 2.4],
    hud: H7(t),
    ov: popText(860, 360, "HA. HA.", (lt - 0.3) / 0.4, 80, "#bbbbbb", -3),
  }));
  shot(T0(46) - 0.2, (t, lt) => ({
    w:
      bench(t, { expr: "neutral" }, { expr: "worried" }) +
      chickenSvg(480, 560, 1.2, 0),
    cam: [480, 600, 1.6],
    sepia: true,
    ov:
      redCircle(960, 400, 230, lt * 1.6) +
      popText(960, 170, "REMEMBER THIS", (lt - 0.4) / 0.4, 110, "#ff4040", -3),
    hud: H7(t),
  }));
}
