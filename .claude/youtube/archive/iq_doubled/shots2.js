// ===== shot list part 2 (s07-s13) =====
const tableK2 = `<rect x="460" y="700" width="900" height="30" rx="8" fill="#b0784a"/><rect x="500" y="730" width="20" height="200" fill="#7a4a2a"/><rect x="1300" y="730" width="20" height="200" fill="#7a4a2a"/>`;
const pancakes = (x, y, n) => {
  let s = `<ellipse cx="${x}" cy="${y + 6}" rx="110" ry="22" fill="#fff"/>`;
  for (let i = 0; i < n; i++)
    s += `<ellipse cx="${x}" cy="${y - i * 16}" rx="86" ry="20" fill="${i % 2 ? "#e8a858" : "#f0b868"}"/>`;
  return (
    s +
    `<rect x="${x - 20}" y="${y - n * 16 - 12}" width="40" height="18" rx="4" fill="#fff6b0"/><path d="M${x + 10} ${y - n * 16} q20 30 6 60" stroke="#c87a20" stroke-width="10" fill="none"/>`
  );
};
const sandw = (x, y) =>
  `<g transform="translate(${x} ${y})"><path d="M-60 0 h120 l-60 -70Z" fill="#e8b868"/><rect x="-56" y="-6" width="112" height="8" fill="#7ac46a"/><rect x="-54" y="2" width="108" height="8" fill="#e05a5a"/><rect x="-58" y="10" width="116" height="12" fill="#e8b868"/></g>`;
const pizza = (x, y) =>
  `<g transform="translate(${x} ${y})"><ellipse rx="130" ry="44" fill="#e8a040"/><ellipse rx="116" ry="36" fill="#f0c040"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${f(Math.cos(i) * 70)}" cy="${f(Math.sin(i) * 20)}" r="13" fill="#d84a3a"/>`).join("")}</g>`;
const couch = `<g transform="translate(1460 930)"><rect x="-260" y="-200" width="520" height="120" rx="40" fill="#8a6ad8"/><rect x="-300" y="-110" width="600" height="80" rx="30" fill="#7a5ac8"/><rect x="-280" y="-30" width="20" height="30" fill="#4a3a7a"/><rect x="260" y="-30" width="20" height="30" fill="#4a3a7a"/></g>`;

// ---------------- s07 HUNGRY + SCIENCE ----------------
{
  const flip = T0(47) + 0.5;
  const H10 = (t) => HD(10, t);
  shot(T0(47) - 0.1, (t, lt) => ({
    w:
      kitchen(t) +
      tableK2 +
      Zs(t, 960, 930, {
        expr: "strain",
        aL: 0.6,
        eL: -1.6,
        aR: 0.6,
        eR: 1.6,
        tilt: Math.sin(t * 6) * 0.04,
      }) +
      kitchenLight(t),
    cam: [960, 620, lerp(1.4, 1.8, eo(lt / 5))],
    hud: HD(10, t, flip),
    ov:
      popText(
        1300,
        420,
        "GRRRR",
        (t - WT(47, /starving/i)) / 0.3,
        90,
        "#ff8a3c",
        6,
      ) +
      popText(
        620,
        420,
        "STARVING",
        (t - WT(47, /starving/i) - 0.2) / 0.4,
        80,
        "#fff",
        -4,
      ),
  }));
  shot(T0(48) - 0.1, (t, lt) => {
    const tp = WT(48, /pancakes/i),
      ts = WT(48, /sandwiches/i),
      tz = WT(48, /pizza/i);
    let w = kitchen(t) + tableK2;
    if (t > tp - 0.2)
      w += pancakes(620, 690, Math.min(6, Math.floor((t - tp + 0.2) * 12)));
    for (let i = 0; i < 4; i++)
      if (t > ts + i * 0.15 - 0.1)
        w += sandw(860 + (i % 2) * 120, 690 - Math.floor(i / 2) * 40);
    if (t > tz - 0.1) w += pizza(1180, 690 - ei(1 - clamp((t - tz) * 3)) * 300);
    w +=
      Zs(t, 960, 1000, {
        h: 360,
        expr: "wow",
        aR: 1.2,
        eR: 1.6,
        holdR: `<path d="M0 0 v-40 M-8 -40 v-16 M8 -40 v-16" stroke="#aaa" stroke-width="5"/>`,
        look: Math.sin(t * 3) * 0.6,
      }) + kitchenLight(t);
    return {
      w,
      cam: [960, 640, 1.3],
      hud: H10(t),
      ov:
        popText(620, 330, "6 PANCAKES", (t - tp) / 0.4, 60, "#fff", -3) +
        popText(960, 280, "4 SANDWICHES", (t - ts) / 0.4, 60, "#fff", 3) +
        popText(1260, 330, "1 PIZZA", (t - tz) / 0.4, 60, "#ffd21f", -3),
    };
  });
  shot(T0(49) - 0.1, (t, lt) => {
    const tg = WT(49, /growls/i);
    const hide = clamp((t - tg - 0.3) * 2);
    let w =
      momRoom(t) +
      couch +
      dogSvg(
        lerp(1100, 1460, eo(hide)),
        lerp(930, 940, hide),
        1.1,
        t,
        hide > 0.9,
      ) +
      Zs(t, 620, 930, { expr: "worried", aL: 0.6, eL: -1.6, aR: 0.6, eR: 1.6 });
    return {
      w,
      cam: [1000, 620, 1.25],
      hud: H10(t),
      ov: popText(620, 320, "GRRRRRRR", (t - tg) / 0.3, 100, "#ff8a3c", -5),
      shake: t > tg && t < tg + 0.5 ? 9 : 0,
    };
  });
  shot(T0(50) - 0.1, (t, lt) => {
    let w = kitchen(t) + kitchenLight(t);
    w += `<g transform="translate(1250 930)"><rect x="-150" y="-560" width="300" height="560" rx="18" fill="#f4f6fa" stroke="#c8ced8" stroke-width="6"/><rect x="-140" y="-550" width="280" height="540" rx="12" fill="#e0f0ff"/>${[0, 1, 2].map((i) => `<rect x="-130" y="${-420 + i * 150}" width="260" height="8" fill="#c8d8ea"/>`).join("")}<text x="0" y="-250" text-anchor="middle" ${FONT} font-size="44" fill="#9ab0c8">EMPTY</text></g>`;
    w +=
      Ms(t, 820, 930, {
        expr: "angry",
        look: -0.6,
        aL: -0.7,
        eL: 0.6,
        aR: 0.7,
        eR: -0.6,
      }) +
      Zs(t, 1520, 930, {
        flip: true,
        expr: "worried",
        look: 1,
        holdR: sandw(0, 0).replace(
          "translate(0 0)",
          "translate(0 0) scale(.5)",
        ),
      });
    return {
      w,
      cam: [1100, 600, 1.35],
      hud: H10(t),
      ov: popText(
        820,
        280,
        "3RD TIME!",
        (t - WT(50, /third/i)) / 0.4,
        80,
        "#ff5a5a",
        -4,
      ),
    };
  });
  shot(T0(51) - 0.2, (t, lt) => ({
    ov:
      board(t) +
      brainSvg(960, 520, 190, 0.6) +
      `<g transform="translate(960 220) scale(${F2(back(clamp(lt * 2.5)))})"><rect x="-300" y="-60" width="600" height="120" rx="30" fill="#ffd21f"/><text y="22" text-anchor="middle" ${FONT} font-size="64" fill="#140c24">REAL SCIENCE</text></g>`,
  }));
  shot(T0(52) - 0.1, (t, lt) => {
    let s = board(t);
    s +=
      `<g transform="translate(360 1000)">${placed(0, 0, ZAP({ h: 640, top: "#3a5a9a", dark: "#2a4070", q: false, expr: "happy", blink: idleBlink(t, 3) })).svg}</g>` +
      brainSvg(360, 470, 60, 0.6 + 0.4 * Math.sin(t * 6));
    const bar = (y, label, pct, t0, col) => {
      const p = eo((t - t0) * 1.3);
      if (t < t0) return "";
      const wv = Math.max(60, 1000 * (pct / 25) * p);
      return `<text x="760" y="${y - 30}" ${FONT} font-size="50" fill="#fff">${label}</text><rect x="760" y="${y}" width="1000" height="80" rx="40" fill="#fff" opacity=".12"/><rect x="760" y="${y}" width="${f(wv)}" height="80" rx="40" fill="${col}"/><text x="${f(760 + wv + 30)}" y="${y + 60}" ${FONT} font-size="72" fill="${col}" stroke="#14101f" stroke-width="8" paint-order="stroke">${Math.round(pct * p)}%</text>`;
    };
    s += bar(
      380,
      "BRAIN = BODY WEIGHT",
      2,
      WT(52, /2%|two|2/i) - 0.2,
      "#7cc8f5",
    );
    s += bar(
      680,
      "BRAIN = ENERGY USED",
      20,
      WT(52, /20%|twenty|20/i) - 0.2,
      "#ffd21f",
    );
    return { ov: s };
  });
  shot(T0(53) - 0.1, (t, lt) => {
    const ws = [WT(53, /Every/i), WT(53, /Single/i), WT(53, /Night/i)];
    const n = ws.filter((w) => t > w).length;
    let s =
      board(t) +
      `<rect width="1920" height="1080" fill="#ff2040" opacity="${F2(n * 0.06 + 0.04 * Math.sin(t * 9))}"/>` +
      brainSvg(
        960,
        560,
        120 * Math.pow(1.3, n) * (1 + 0.03 * Math.sin(t * 12)),
        0.4 + n * 0.2,
      );
    ws.forEach(
      (w, i) =>
        (s += popText(
          560 + i * 400,
          200 + (i % 2) * 60,
          "×2",
          (t - w) / 0.3,
          130,
          "#ffd21f",
          (i - 1) * 8,
        )),
    );
    s += popText(
      960,
      900,
      "NORMAL BRAIN: 20%",
      (lt - 0.2) / 0.4,
      60,
      "#7cc8f5",
      -2,
    );
    return { ov: s, shake: ws.some((w) => t > w && t < w + 0.18) ? 12 : 0 };
  });
  shot(T0(54) - 0.1, (t, lt) => {
    let s =
      board(t) +
      qq(t, T0(54)) +
      popText(
        960,
        330,
        "WHAT RUNS OUT FIRST?",
        (t - WT(54, /runs/i)) / 0.4,
        80,
        "#fff",
        -2,
      );
    s += iconCard(
      480,
      640,
      (t - WT(54, /runs/i) - 0.3) * 1.5,
      "FOOD",
      ICON.food,
      "#ff8a3c",
    );
    s += iconCard(
      960,
      640,
      (t - WT(54, /runs/i) - 0.5) * 1.5,
      "ENERGY",
      ICON.battery,
      "#ff5a5a",
    );
    s += iconCard(
      1440,
      640,
      (t - WT(54, /runs/i) - 0.7) * 1.5,
      "SPACE?",
      ICON.brain,
      "#c8a0ff",
    );
    s += guess(t, WT(54, /Guess/i), 1560, 900, "COMMENTS ↓");
    return { ov: s, hud: H10(t) };
  });
}

// ---------------- s08 INVENTIONS ----------------
{
  const flip = T0(55) + 0.5;
  const H12 = (t) => HD(12, t);
  shot(T0(55) - 0.1, (t, lt) => {
    const tc = WT(55, /Class/i, 0);
    let w =
      garage(t, "day") +
      Zs(t, 1300, 930, { expr: "smug", look: -0.8, aR: 1.0, eR: 1.4 });
    if (t > tc)
      for (let i = 0; i < 5; i++) {
        const W = walkP(t, tc + i * 0.25, 1.4, -200, 200 + i * 180, 7);
        w += generic(
          t,
          W.x,
          940,
          90 + i,
          Object.assign(W.p, { h: 300, expr: "wow", look: 0.8 }),
        );
      }
    return {
      w:
        w +
        `<rect x="-600" y="-300" width="3120" height="1300" fill="#fff" opacity=".05"/>`,
      cam: [960, 600, 1.1],
      hud: HD(12, t, flip),
      ov: popText(
        960,
        260,
        "CLASS COMES TO YOU",
        (t - tc) / 0.4,
        76,
        "#ffd21f",
        -3,
      ),
    };
  });
  shot(T0(56) - 0.1, (t, lt) => {
    let w = garage(t, "day");
    for (let i = 0; i < 4; i++)
      w += placed(
        260 + i * 230,
        930,
        PROF(i, {
          h: 340,
          look: 0.9,
          aR: 1.4,
          eR: 1.6,
          holdR: `<rect x="-24" y="-36" width="48" height="60" rx="4" fill="#fff" stroke="#999" stroke-width="3"/>`,
          blink: idleBlink(t, 30 + i),
        }),
      ).svg;
    w += Zs(t, 1420, 930, {
      flip: true,
      look: 1,
      expr: "smug",
      aR: 1.2,
      eR: 1.7,
      holdR: `<g transform="rotate(-15)"><rect x="-50" y="-70" width="100" height="90" fill="#fff" stroke="#999" stroke-width="3"/>${[0, 1, 2, 3].map((k) => `<rect x="${-40 + k * 22}" y="-60" width="18" height="18" fill="none" stroke="#333" stroke-width="2"/>`).join("")}</g>`,
    });
    return {
      w,
      cam: [900, 600, 1.15],
      hud: H12(t),
      ov: popText(
        1420,
        330,
        "IN PEN",
        (t - WT(56, /pen/i)) / 0.4,
        80,
        "#ffd21f",
        4,
      ),
    };
  });
  shot(T0(57) - 0.1, (t, lt) => {
    let s = board(t);
    s += iconCard(
      440,
      470,
      (t - WT(57, /pencil/i)) * 1.5,
      "NEVER BREAKS",
      ICON.pencil,
      "#ffd21f",
    );
    s += iconCard(
      960,
      470,
      (t - WT(57, /backpack/i)) * 1.5,
      "DOES HOMEWORK",
      ICON.backpack,
      "#3a8cff",
    );
    s += iconCard(
      1480,
      470,
      (t - WT(57, /shoes/i)) * 1.5,
      "SELF-TYING",
      ICON.shoes,
      "#7dff8a",
    );
    s += popText(960, 150, "ZAP INVENTIONS", (lt - 0.1) / 0.4, 80, "#fff", -2);
    return { ov: s, hud: H12(t) };
  });
  shot(T0(58) - 0.1, (t, lt) => {
    const tl = WT(58, /lunch/i);
    const rev = t > tl;
    const x = lerp(200, 1700, clamp(lt / 4.2));
    let w = street(t, "day");
    if (!rev)
      w +=
        robotSvg(x, 960, 1, t) +
        `<path d="M${f(x + 50)} 830 Q${f(x + 120)} 900 ${f(x + 170)} 890" stroke="#e04a4a" stroke-width="5" fill="none"/>` +
        dogSvg(x + 200, 965, 0.9, t);
    else
      w +=
        dogSvg(x + 200, 965, 0.9, t) +
        `<path d="M${f(x + 220)} 900 Q${f(x + 120)} 880 ${f(x + 50)} 830" stroke="#e04a4a" stroke-width="5" fill="none"/>` +
        `<g transform="rotate(-14 ${f(x)} 960)">${robotSvg(x, 960, 1, t * 2)}</g>`;
    return {
      w,
      cam: [x + 100, 680, 1.25],
      hud: H12(t),
      ov: rev
        ? popText(
            960,
            260,
            "DOG WALKS ROBOT",
            (t - tl) / 0.4,
            76,
            "#ffd21f",
            -3,
          )
        : "",
    };
  });
  shot(T0(59) - 0.1, (t, lt) => ({
    w:
      garage(t, "day") +
      Zs(t, 960, 930, { expr: "worried", look: 0, lookY: 0.9, aR: 0.4 }) +
      `<path d="M920 925 q40 -30 80 0" stroke="#fff" stroke-width="6" fill="none"/>`,
    cam: [960, 760, 1.9],
    hud: H12(t),
  }));
  shot(T0(60) - 0.1, (t, lt) => {
    const fall = eo(clamp((lt - 0.3) / 0.5));
    return {
      w:
        garage(t, "day") +
        `<g transform="rotate(${f(-88 * fall)} 960 930)">${Zs(t, 960, 930, { expr: fall > 0.9 ? "shock" : "worried", aL: -2.4, aR: 2.4 })}</g>` +
        `<path d="M930 925 c20 -20 40 -20 60 0" stroke="#fff" stroke-width="7" fill="none"/>`,
      cam: [900, 760, 1.6],
      hud: H12(t),
      ov: popText(960, 340, "THUD", (lt - 0.8) / 0.3, 120, "#ffd21f", -6),
      shake: lt > 0.8 && lt < 1.1 ? 14 : 0,
    };
  });
  shot(T0(61) - 0.1, (t, lt) => {
    const W = walkP(t, T0(61) - 0.1, 1.2, -150, 560, 7);
    return {
      w:
        garage(t, "day") +
        Bs(
          t,
          W.x,
          930,
          Object.assign(W.p, { expr: "worried", look: 0.8, h: 380 }),
        ) +
        Zs(t, 1250, 930, { flip: true, look: 1, expr: "wow" }),
      cam: [900, 600, 1.3],
      hud: H12(t),
    };
  });
  shot(T0(62) - 0.1, (t, lt) => ({
    w:
      garage(t, "day") +
      Bs(t, 560, 930, { expr: "worried", look: 0.8 }) +
      Zs(t, 1250, 930, { flip: true, look: 1, expr: "sad" }),
    cam: [1150, 580, 2.0],
    hud: H12(t),
  }));
  shot(T0(63) - 0.1, (t, lt) => ({
    w:
      garage(t, "night") +
      machine(1500, 930, t, 0, 0.2, 0.6) +
      Zs(t, 900, 930, { expr: "sad", lookY: 0.6, h: 300 }),
    cam: [960, 560, lerp(1.6, 1.0, eio(lt / 5))],
    hud: H12(t),
    grade: "#203060",
  }));
}

// ---------------- s09 PREDICT EVERYTHING ----------------
{
  const flip = T0(64) + 0.5;
  const H14 = (t) => HD(14, t);
  shot(T0(64) - 0.1, (t, lt) => {
    let w = hallway(t);
    [
      [300, 1],
      [1600, -1],
      [650, 1],
    ].forEach(([x0, d], i) => {
      const x = x0 + d * lt * 70;
      for (let g = 3; g >= 1; g--)
        w += `<g opacity="${F2(0.12 * (4 - g))}">${generic(t + g * 0.3, x + d * g * 110, 950, 110 + i, { h: 300, top: "#9fc8ff", walk: (t + g * 0.3) * 7, walkA: 1, dir: d })}</g>`;
      w += generic(t, x, 950, 110 + i, {
        h: 300,
        walk: t * 7,
        walkA: 1,
        dir: d,
      });
    });
    w +=
      Zs(t, 960, 980, { expr: "smug", look: 0 }) +
      `<circle cx="960" cy="${980 - 330 * 0.66}" r="140" fill="#ffd21f" opacity="${F2(0.15 + 0.1 * Math.sin(t * 6))}"/>` +
      hallLight(t);
    return {
      w,
      cam: [960, 620, lerp(1.0, 1.15, eo(lt / 6))],
      hud: HD(14, t, flip),
      grade: "#1a3a8a",
    };
  });
  shot(T0(65) - 0.1, (t, lt) => {
    const tsn = WT(65, /sneeze/i),
      tcat = WT(65, /cat/i),
      tmov = WT(65, /movie/i);
    if (t < tcat - 0.1) {
      const ach = t > tsn + 1.0;
      return {
        w:
          hallway(t) +
          generic(t, 760, 950, 7, {
            h: 320,
            expr: ach ? "shock" : "neutral",
            tilt: ach ? 0.2 : -0.05,
            look: 0.6,
          }) +
          Zs(t, 1200, 950, { flip: true, look: 1, expr: "smug" }) +
          hallLight(t),
        cam: [960, 600, 1.5],
        hud: H14(t),
        ov:
          popText(
            760,
            330,
            "SNEEZE IN 2s",
            (t - tsn) / 0.4,
            54,
            "#7cc8f5",
            -3,
          ) + popText(760, 450, "ACHOO!", (t - tsn - 1.0) / 0.3, 90, "#fff", 5),
      };
    }
    if (t < tmov - 0.1) {
      const k = clamp((t - tcat - 0.6) / 0.6);
      return {
        w:
          street(t, "day") +
          catSvg(
            lerp(800, 1150, k),
            960 - Math.sin(k * Math.PI) * 260,
            1.3,
            -20 * Math.sin(k * Math.PI),
          ) +
          Zs(t, 560, 960, { look: 1, expr: "smug" }) +
          `<path d="M800 930 Q975 600 1150 930" stroke="#ffd21f" stroke-width="7" stroke-dasharray="20 14" fill="none" opacity="${F2(1 - k)}"/>`,
        cam: [900, 680, 1.4],
        hud: H14(t),
      };
    }
    return {
      w:
        momRoom(t) +
        tvSet(1200, 640, t, t > tmov + 0.6 ? "THE END" : "SCENE 1") +
        Zs(t, 560, 930, { look: 1, expr: "smug" }),
      cam: [960, 600, 1.3],
      hud: H14(t),
      ov: popText(
        1200,
        330,
        "SPOILER",
        (t - tmov - 0.6) / 0.3,
        80,
        "#ff5a5a",
        -4,
      ),
    };
  });
  shot(T0(66) - 0.1, (t, lt) => ({
    w:
      momRoom(t) +
      tvSet(1250, 640, t, "GAME OVER") +
      Zs(t, 700, 930, {
        expr: "neutral",
        look: 0.6,
        blink: 0.5,
        aR: 0.9,
        eR: 1.4,
        holdR: `<rect x="-40" y="-20" width="80" height="40" rx="16" fill="#333"/>`,
      }),
    cam: [800, 600, 1.7],
    hud: H14(t),
    ov: popText(800, 280, "BORING", (lt - 1.0) / 0.4, 100, "#aaaaaa", -3),
    grade: "#304060",
  }));
  const benchG = (t, leo, zap, extra = "") =>
    porch(t) +
    extra +
    Ls(t, 360, 900, Object.assign({ sit: true, look: 0.8 }, leo)) +
    Zs(t, 600, 900, Object.assign({ sit: true, flip: true, look: 1 }, zap));
  shot(T0(67) - 0.1, (t, lt) => ({
    w:
      benchG(
        t,
        {
          expr: "wow",
          aR: 2.4,
          eR: 0.4,
          jump: -Math.abs(Math.sin(lt * 6)) * 12,
        },
        { expr: "neutral", blink: 0.4 },
      ) + penguinSvg(480, 600, back(clamp(lt * 2.5)) * 1.2),
    cam: [480, 640, 1.7],
    hud: H14(t),
    grade: "#4a5a7a",
  }));
  shot(T0(68) - 0.1, (t, lt) => ({
    w: benchG(t, { expr: "neutral" }, { expr: "neutral", blink: 0.4 }),
    cam: [600, 640, 2.2],
    hud: H14(t),
    grade: "#4a5a7a",
    ov:
      `<g transform="translate(1250 330) scale(${F2(back(clamp(lt * 3)))})"><rect x="-330" y="-100" width="660" height="200" rx="40" fill="#fff"/><path d="M-200 100 l-50 70 l120 -70z" fill="#fff"/>${penguinSvg(-230, 70, 0.9)}<text x="60" y="20" text-anchor="middle" ${FONT} font-size="56" fill="#14101f">ICE TO MEET YOU</text></g>` +
      popText(1500, 180, "✗", (lt - 2.2) / 0.3, 140, "#ff3b3b", 0),
  }));
  shot(T0(69) - 0.1, (t, lt) => ({
    w: benchG(t, { expr: "sad", look: 0.6 }, { expr: "neutral" }),
    cam: [380, 640, 2.4],
    hud: H14(t),
    grade: "#4a5a7a",
  }));
  shot(T0(70) - 0.1, (t, lt) => ({
    w: benchG(t, { expr: "happy", look: 0.3, lookY: 0.5 }, { expr: "neutral" }),
    cam: [480, 620, lerp(1.6, 1.2, eio(lt / 4))],
    hud: H14(t),
    grade: "#4a5a7a",
    ov: popText(380, 300, "ha...", (lt - 0.8) / 0.4, 70, "#cccccc", -3),
  }));
}

// ---------------- s10 ALONE ----------------
{
  shot(T0(71) - 0.1, (t, lt) => {
    let w =
      classroom(t) +
      `<rect x="80" y="760" width="700" height="30" rx="8" fill="#c98a4a"/><rect x="1140" y="760" width="700" height="30" rx="8" fill="#c98a4a"/>`;
    for (let i = 0; i < 3; i++)
      w += generic(t, 1260 + i * 220, 940, 130 + i, {
        h: 300,
        expr: "happy",
        look: -0.4,
      });
    w +=
      Ls(t, 1260 + 3 * 160, 940, { h: 300, expr: "happy", look: 0.6 }) +
      Zs(t, 430, 940, { h: 300, expr: "sad", look: 1 });
    return {
      w,
      cam: [960, 600, 1.05],
      hud: HD(15, t, T0(71) + 0.3),
      grade: "#304060",
    };
  });
  shot(T0(72) - 0.1, (t, lt) => ({
    w: bedroom(t, "night") + bedroomLight(t, "night"),
    cam: [960, 540, 1.0],
    hud: HD(16, t, T0(72) + 0.3),
    ov:
      `<rect width="1920" height="1080" fill="#000" opacity=".45"/>` +
      phoneBig(
        960,
        560,
        [
          { txt: "wanna hang?", me: true, note: "DAY 15", t: T0(72) - 0.1 },
          { txt: "leo??", me: true, note: "seen", t: T0(72) + 0.4 },
          { txt: "you there?", me: true, note: "delivered", t: T0(72) + 0.9 },
        ],
        t,
      ) +
      popText(960, 1000, "0 NEW MESSAGES", (lt - 1.6) / 0.4, 70, "#fff", -2),
  }));
  shot(T0(73) - 0.1, (t, lt) => {
    let w = schoolyard(t);
    for (let i = 0; i < 6; i++)
      w += generic(t, 260 + i * 290 + (i > 2 ? 200 : 0), 990, 140 + i, {
        h: 310,
        expr: "wow",
        look: i > 2 ? -0.8 : 0.8,
        aR: 1.5,
        eR: 1.6,
        holdR: phoneHeld(),
      });
    w += Zs(t, 960, 1000, { expr: "sad", look: 0 }) + sunsetLight(t);
    for (let i = 0; i < 6; i++)
      if ((t * 3 + i * 0.37) % 1 < 0.08)
        w += `<circle cx="${260 + i * 290 + (i > 2 ? 200 : 0)}" cy="740" r="60" fill="#fff" opacity=".8"/>`;
    return { w, cam: [960, 620, 1.1], hud: HD(16, t) };
  });
  shot(T0(74) - 0.1, (t, lt) => {
    let w = porch(t) + Zs(t, 470, 900, { sit: true, expr: "sad", lookY: 0.7 });
    for (let i = 0; i < 70; i++) {
      const x = ((rnd(i) * 2600 - 400 + t * 120) % 2400) - 300,
        y = ((rnd(i + 5) * 1200 + t * 900) % 1300) - 200;
      w += `<path d="M${f(x)} ${f(y)} l-8 30" stroke="#cfe0ff" stroke-width="3" opacity=".5"/>`;
    }
    return {
      w,
      cam: [480, 620, lerp(1.2, 1.7, eio(lt / 4))],
      hud: HD(16, t),
      grade: "#1a2a5a",
    };
  });
  shot(T0(75) - 0.1, (t, lt) => ({
    w:
      porch(t) +
      Zs(t, 470, 900, {
        sit: true,
        expr: "sad",
        aR: 1.6,
        eR: 1.6,
        holdR: phoneHeld(),
        look: 0.4,
      }),
    cam: [480, 600, 2.3],
    hud: HD(16, t),
    grade: "#1a2a5a",
  }));
  const room = (t, mom, zap, extra = "") =>
    bedroom(t, "night") +
    `<rect x="0" y="0" width="1920" height="1080" fill="#000" opacity=".1"/>` +
    Ms(t, 1340, 930, Object.assign({ flip: true, look: 1 }, mom)) +
    Zs(t, 760, 930, Object.assign({ look: 0.8 }, zap)) +
    extra +
    bedroomLight(t, "night");
  shot(T0(76) - 0.1, (t, lt) => ({
    w: room(t, { expr: "worried" }, { expr: "sad", lookY: 0.5 }),
    cam: [1050, 600, 1.4],
    hud: HD(16, t),
  }));
  shot(T0(77) - 0.1, (t, lt) => ({
    w: room(t, { expr: "worried" }, { expr: "neutral" }),
    cam: [760, 580, 2.1],
    hud: HD(16, t),
  }));
  shot(T0(78) - 0.1, (t, lt) => ({
    w: room(t, { expr: "happy" }, { expr: "wow" }),
    cam: [1340, 560, 2.1],
    hud: HD(16, t),
  }));
  shot(T0(79) - 0.1, (t, lt) => {
    const k = eo(clamp(lt / 1.2));
    return {
      w:
        bedroom(t, "night") +
        Ms(t, lerp(1340, 1020, k), 930, {
          flip: true,
          look: 1,
          expr: "happy",
          aL: -1.2,
          eL: -0.8,
          aR: 1.2,
          eR: 0.8,
        }) +
        Zs(t, 860, 930, {
          look: 0.8,
          expr: "happy",
          tear: true,
          aR: 1.0,
          eR: 0.6,
        }) +
        bedroomLight(t, "night"),
      cam: [940, 600, lerp(1.3, 1.6, eio(lt / 4))],
      hud: HD(16, t),
    };
  });
}

// ---------------- s11 THE MATH ----------------
{
  const H17 = (t) => HD(17, t);
  shot(T0(80) - 0.1, (t, lt) => {
    let w =
      bedroom(t, "night") +
      sleepHead(250, 815, t).replace(/q12 8 24 0/g, "q12 -2 24 0") +
      `<rect x="300" y="790" width="330" height="90" rx="34" fill="#1d6a64"/>` +
      bedroomLight(t, "night");
    ["2²⁰", "E(t) = E₀·2ᵗ", "÷", "∑", "kcal"].forEach((s, i) => {
      const a = t * 0.9 + i * 1.3;
      w += `<text x="${f(300 + Math.cos(a) * 260)}" y="${f(600 + Math.sin(a) * 120)}" text-anchor="middle" ${FONT} font-size="46" fill="#fff" opacity=".85">${s}</text>`;
    });
    return { w, cam: [400, 700, 2.0], hud: HD(17, t, T0(80) + 0.5) };
  });
  shot(T0(81) - 0.1, (t, lt) => ({
    ov: board(t) + graph(t, clamp(lt / 3) * 0.75, { limit: false }),
    hud: H17(t),
  }));
  shot(T0(82) - 0.1, (t, lt) => {
    let s = board(t);
    for (let i = 0; i < 14; i++) {
      const p = clamp(lt * 2.5 - i * 0.25);
      if (p > 0)
        s += `<g transform="translate(${f(300 + rnd(i) * 1300)} ${f(200 + rnd(i + 2) * 600)}) rotate(${f((rnd(i + 4) - 0.5) * 30)}) scale(${F2(back(p))})"><rect x="-110" y="-70" width="220" height="140" fill="#fff"/><text y="10" text-anchor="middle" ${FONT7} font-size="30" fill="#2a3a8a">DAY 30 ✗</text></g>`;
    }
    const n = Math.floor(Math.pow(10, clamp(lt / 4.5) * 6));
    s += `<g transform="translate(960 900)"><rect x="-380" y="-70" width="760" height="120" rx="30" fill="#140c24"/><text y="12" text-anchor="middle" ${FONT} font-size="60" fill="#ffd21f">CHECK #${fmtN(n)}</text></g>`;
    return { ov: s, hud: H17(t) };
  });
  shot(T0(83) - 0.1, (t, lt) => ({
    ov:
      board(t) +
      graph(t, 0.75 + clamp(lt / 2.5) * 0.25) +
      (lt > 2.4
        ? `<circle cx="1640" cy="413" r="${f(50 + 8 * Math.sin(t * 9))}" fill="none" stroke="#ff3b3b" stroke-width="10"/>`
        : "") +
      popText(1500, 300, "DAY 30", (lt - 2.4) / 0.4, 90, "#ff5a5a", -4),
    hud: H17(t),
    shake: lt > 2.4 && lt < 2.7 ? 8 : 0,
  }));
  shot(T0(84) - 0.1, (t, lt) => ({
    w:
      bedroom(t, "night") +
      Zs(t, 960, 930, {
        expr: "worried",
        aL: -2.3,
        eL: -1.3,
        aR: 2.3,
        eR: 1.3,
      }) +
      bedroomLight(t, "night"),
    cam: [960, 600, lerp(2.0, 2.6, eio(lt / 5))],
    hud: H17(t),
    grade: "#4a0a1a",
  }));
  shot(T0(85) - 0.1, (t, lt) => ({
    ov:
      board(t) +
      `<rect width="1920" height="1080" fill="#ff0020" opacity="${F2(0.12 + 0.06 * Math.sin(t * 8))}"/>` +
      popText(960, 470, "13 DAYS", (lt - 0.1) / 0.3, 240, "#ff4a4a", -3) +
      popText(960, 720, "LEFT", (lt - 0.4) / 0.3, 110, "#fff", 2),
    hud: H17(t),
  }));
  shot(T0(86) - 0.1, (t, lt) => {
    let w =
      bedroom(t, "day") +
      Zs(t, 960, 930, {
        expr: "strain",
        aL: -2.3,
        eL: -1.3,
        aR: 2.3,
        eR: 1.3,
        red: true,
      }) +
      bedroomLight(t);
    for (let i = 0; i < 4; i++) {
      const p = (t * 0.7 + i / 4) % 1;
      w += `<path d="M${880 + i * 50} ${f(640 - p * 180)} q15 -20 0 -40 q-15 -20 0 -40" stroke="#ff8a5a" stroke-width="7" fill="none" opacity="${F2(Math.sin(p * Math.PI))}"/>`;
    }
    return {
      w,
      cam: [960, 580, 1.8],
      hud: HD(18, t, T0(86) + 0.4),
      grade: "#5a1a10",
    };
  });
  shot(T0(87) - 0.1, (t, lt) => {
    const tc = WT(87, /can't/i),
      td = WT(87, /doubles/i);
    let w =
      bedroom(t, "night") +
      Zs(t, 960, 930, {
        expr: "strain",
        blink: t > tc ? 1 : 0.55 + 0.2 * Math.sin(t * 4),
        tilt: t > tc ? 0.3 : 0.05 * Math.sin(t * 3),
        aR: 1.3,
        eR: 1.6,
        holdR: `<rect x="-22" y="-50" width="44" height="54" rx="8" fill="#fff"/><path d="M22 -36 q16 4 0 22" stroke="#fff" stroke-width="6" fill="none"/>`,
      }) +
      bedroomLight(t, "night");
    if (t > tc) w += zzz(1020, 600, t);
    return {
      w,
      cam: [960, 620, 1.7],
      hud: Object.assign(HD(19, t, td), { lab: "DAY 19" }),
      ov: popText(960, 280, "×2", (t - td) / 0.3, 160, "#ffd21f", 6),
    };
  });
}

// ---------------- s12 THE MACHINE ----------------
{
  const H20 = (t) => ({ lab: "DAY 19", iq: iqAt(19) });
  shot(T0(88) - 0.1, (t, lt) => {
    let s = board(t);
    const parts = [
      [
        /toaster/i,
        "TOASTER",
        420,
        `<rect x="-90" y="-60" width="180" height="120" rx="30" fill="#c8ccd6" stroke="#14101f" stroke-width="6"/><rect x="-60" y="-80" width="40" height="24" fill="#333"/><rect x="20" y="-80" width="40" height="24" fill="#333"/>`,
      ],
      [
        /TVs/i,
        "2 OLD TVs",
        960,
        `<rect x="-90" y="-70" width="180" height="130" rx="14" fill="#2a2f45" stroke="#14101f" stroke-width="6"/><rect x="-70" y="-52" width="140" height="94" fill="#5ad0ff"/>`,
      ],
      [
        /dryer/i,
        "MOM'S HAIR DRYER",
        1500,
        `<circle cx="-20" cy="-20" r="50" fill="#ff8fb8" stroke="#14101f" stroke-width="6"/><rect x="20" y="-46" width="80" height="50" rx="16" fill="#ff8fb8" stroke="#14101f" stroke-width="6"/><rect x="-36" y="20" width="32" height="70" rx="10" fill="#ff8fb8" stroke="#14101f" stroke-width="6"/>`,
      ],
    ];
    s += popText(960, 640, "BUILD A MACHINE", (lt - 0.1) / 0.4, 110, "#ffd21f", -3) + popText(960, 780, "IN THE GARAGE", (t - WT(88, /garage/i)) / 0.4, 70, "#fff", 2);
    for (const [re, lab, x, ic] of parts)
      s += iconCard(x, 330, (t - WT(88, re)) * 1.5, lab, ic, "#ffd21f");
    s += `<g opacity="${F2(clamp((lt - 2.5) * 0.8))}" transform="translate(960 1010) scale(.55)">${machine(0, 0, t)}</g>`;
    return { ov: s, hud: H20(t) };
  });
  shot(T0(89) - 0.1, (t, lt) => ({
    w:
      garage(t, "night") +
      machine(1300, 930, t, 0, 0.6, 0.85) +
      Ms(t, 380, 930, { expr: "worried", look: 0.9, hairC: "#3a2a1a" }) +
      Zs(t, 900, 930, { flip: true, look: -0.5, expr: "worried" }),
    cam: [640, 600, 1.6],
    hud: H20(t),
  }));
  shot(T0(90) - 0.1, (t, lt) => ({
    w:
      garage(t, "night") +
      machine(1300, 930, t, 0, 0.6, 0.85) +
      Zs(t, 900, 930, {
        expr: "smug",
        look: -0.8,
        aR: 0.6,
        eR: -1.2,
        holdR: `<circle r="22" fill="#ff8fb8"/>`,
      }),
    cam: [900, 600, 2.3],
    hud: H20(t),
    ov: popText(1200, 300, "NOPE!", (lt - 0.05) / 0.3, 110, "#ffd21f", 5),
  }));
  shot(T0(91) - 0.1, (t, lt) => ({
    w: garage(t, "night") + machine(960, 1000, t, 0, 1, 1.25),
    cam: [960, 760, lerp(1.4, 1.75, eio(lt / 8))],
    hud: H20(t),
    grade: "#200a2a",
    ov:
      popText(960, 220, "ONE RED BUTTON", (lt - 0.1) / 0.4, 80, "#fff", -3) +
      popText(
        960,
        340,
        "IQ → 100",
        (t - WT(91, /100/)) / 0.4,
        100,
        "#7dff8a",
        3,
      ) +
      popText(
        960,
        460,
        "FOREVER",
        (t - WT(91, /Forever/i)) / 0.4,
        110,
        "#ff4a4a",
        -4,
      ),
  }));
  shot(T0(92) - 0.1, (t, lt) => {
    let s =
      board(t) +
      qq(t, T0(92)) +
      popText(
        960,
        330,
        "WOULD YOU PRESS IT?",
        (t - WT(92, /Would/i)) / 0.4,
        90,
        "#fff",
        -2,
      );
    [
      ["YES", 640, "#e04a4a"],
      ["NO", 1280, "#18a050"],
    ].forEach(([l, x, c], i) => {
      const p = clamp((t - WT(92, /Would/i) - 0.5 - i * 0.2) * 3);
      if (p > 0)
        s += `<g transform="translate(${x} 640) scale(${F2(back(p) * (1 + 0.04 * Math.sin(t * 6 + i)))})"><rect x="-200" y="-100" width="400" height="200" rx="50" fill="${c}" stroke="#140c24" stroke-width="10"/><text y="34" text-anchor="middle" ${FONT} font-size="110" fill="#fff">${l}</text></g>`;
    });
    if (t > WT(92, /day/i))
      s +=
        `<rect width="1920" height="1080" fill="#000" opacity="${F2(clamp((t - WT(92, /day/i)) * 1.5) * 0.7)}"/>` +
        popText(
          960,
          880,
          "DAY 20",
          (t - WT(92, /day/i)) / 0.4,
          140,
          "#ff4a4a",
          -3,
        );
    return { ov: s };
  });
  const H20b = (t) => ({ lab: "DAY 20", iq: iqAt(20) });
  shot(T0(93) - 0.1, (t, lt) => {
    let w =
      garage(t, "night") +
      machine(1350, 930, t, 0, 1, 0.9) +
      Zs(t, 800, 930, { expr: "neutral", look: 0.9 });
    w += iconCard(
      560,
      330,
      (t - WT(93, /cure/i)) * 1.5,
      "CURE DISEASES",
      ICON.heart,
      "#e04a4a",
    );
    w += iconCard(
      1060,
      300,
      (t - WT(93, /rocket/i)) * 1.5,
      "ROCKET TO MARS",
      ICON.rocket,
      "#3a8cff",
    );
    return { w, cam: [960, 560, 1.05], hud: H20b(t), grade: "#200a3a" };
  });
  shot(T0(94) - 0.1, (t, lt) => ({
    w:
      garage(t, "night") +
      machine(1300, 930, t, 0, 1, 1) +
      Zs(t, 1000, 930, { expr: "sad", look: 1, lookY: 0.6, aR: 1.1, eR: 1.0 }),
    cam: [1150, 640, lerp(1.4, 2.0, eio(lt / 5))],
    hud: H20b(t),
    grade: "#200a3a",
    ov: `<text x="1700" y="1000" text-anchor="end" ${FONT} font-size="50" fill="#fff" opacity="${F2(0.4 + 0.4 * (Math.floor(t * 2) % 2))}">tick... tock...</text>`,
  }));
  shot(T0(95) - 0.1, (t, lt) => {
    const tp = T1(95) + 0.15,
      p = clamp((t - tp) / 0.12);
    return {
      w:
        garage(t, "night") +
        machine(1300, 930, t, p, 1, 1) +
        Zs(t, 1050, 930, {
          expr: p > 0 ? "sad" : "sad",
          look: 1,
          lookY: 0.7,
          aR: lerp(1.3, 1.6, p),
          eR: lerp(0.9, 1.4, p),
          tear: true,
          blink: p > 0 ? 1 : idleBlink(t, 1),
        }),
      cam: [1170, 720, lerp(2.0, 2.4, eio(lt / 2))],
      hud: H20b(t),
      grade: "#200a3a",
      flash: t > tp && t < tp + 0.5,
      fade: t > tp + 0.4 ? clamp((t - tp - 0.4) / 0.8) : 0,
      shake: t > tp && t < tp + 0.4 ? 18 : 0,
    };
  });
}

// ---------------- s13 ENDING ----------------
{
  const H21 = (t) => ({ lab: "DAY 21", iq: 100, col: "#7dff8a" });
  shot(T0(96) - 0.5, (t, lt) => {
    const tq = WT(96, /100/);
    return {
      w:
        bedroom(t, "dawn") +
        Zs(t, 960, 930, {
          expr: t > tq ? "wow" : "neutral",
          blink: lt < 1.2 ? 1 : blinkAt(t, [WT(96, /blink/i)]),
          aL: t > tq + 0.6 ? -2.6 : -0.15,
          aR: t > tq + 0.6 ? 2.6 : 0.15,
        }) +
        bedroomLight(t),
      cam: [960, 620, 1.7],
      hud: H21(t),
      ov:
        `<g opacity="${F2(clamp(1 - (t - tq - 0.6) * 2))}">${popText(1350, 300, "×2 ?", (t - tq + 0.6) / 0.4, 100, "#999999", 4)}</g>` +
        popText(560, 330, "IQ 100", (t - tq) / 0.4, 120, "#7dff8a", -4),
    };
  });
  shot(T0(97) - 0.1, (t, lt) => {
    const k = clamp((lt - 0.2) / 1.0);
    let w =
      kitchen(t) +
      `<rect x="560" y="690" width="800" height="30" rx="8" fill="#b0784a"/><g transform="translate(960 690)"><path d="M-90 -10 q90 80 180 0Z" fill="#fff" stroke="#ccc" stroke-width="5"/></g>` +
      Zs(t, 1180, 930, {
        expr: lt > 2 ? "happy" : "wow",
        look: -0.8,
        aR: 1.3,
        eR: 1.0,
        blink: lt > 2 ? 0.7 : 0,
      }) +
      kitchenLight(t);
    w += `<path d="M1050 520 q-30 80 -60 160" stroke="#ffa020" stroke-width="${f(16 * k * (1 - clamp(lt - 1.6)))}" fill="none"/>`;
    return {
      w,
      cam: [1060, 580, 2.0],
      hud: H21(t),
      ov:
        popText(760, 330, "DELICIOUS", (lt - 2.2) / 0.4, 80, "#ffd21f", -4) +
        sparkle(1180, 600, t, T0(97) + 2.0),
    };
  });
  shot(T0(98) - 0.1, (t, lt) => {
    const W = walkP(t, T0(98) - 0.1, 2.6, -200, 760, 12);
    return {
      w:
        porch(t) +
        Ls(t, 360, 900, { sit: true, look: 0.8, expr: "neutral" }) +
        Zs(t, W.x, 950, Object.assign(W.p, { expr: "happy" })),
      cam: [500, 620, 1.2],
      hud: H21(t),
    };
  });
  const benchH = (t, leo, zap, extra = "") =>
    porch(t) +
    extra +
    Ls(t, 360, 900, Object.assign({ sit: true, look: 0.8 }, leo)) +
    Zs(t, 600, 900, Object.assign({ sit: true, flip: true, look: 1 }, zap));
  shot(T0(99) - 0.1, (t, lt) => ({
    w: benchH(t, { expr: "wow" }, { expr: "happy", aR: 2.4, eR: 0.4 }),
    cam: [600, 620, 2.0],
    hud: H21(t),
  }));
  shot(T0(100) - 0.1, (t, lt) => ({
    w:
      benchH(t, { expr: "smug", aR: 2.3, eR: 0.4 }, { expr: "wow" }) +
      chickenSvg(470, 560, 1.0, t),
    cam: [420, 640, 1.9],
    hud: H21(t),
  }));
  shot(T0(101) - 0.1, (t, lt) => ({
    w: benchH(
      t,
      { expr: "smug" },
      { expr: "wow", aL: -1.0, eL: -1.4, aR: 1.0, eR: 1.4 },
    ),
    cam: [600, 620, 2.2],
    hud: H21(t),
  }));
  shot(T0(102) - 0.1, (t, lt) => ({
    w:
      benchH(t, { expr: "wow", aL: -2.6, aR: 2.6 }, { expr: "wow" }) +
      chickenSvg(lerp(900, 1800, clamp(lt / 2.5)), 1010, 0.9, t, 1),
    cam: [900, 680, 1.05],
    hud: H21(t),
  }));
  shot(T0(103) - 0.1, (t, lt) => {
    const fall = eo(clamp((lt - 2.2) / 0.5));
    const hop = (i) => -Math.abs(Math.sin(t * 9 + i)) * 14;
    let w =
      porch(t) +
      Ls(t, 360, 900 + hop(0), {
        sit: true,
        look: 0.8,
        expr: "happy",
        blink: 0.9,
        aL: -2.4,
        aR: 2.4,
      });
    w +=
      fall > 0
        ? `<g transform="rotate(${f(70 * fall)} 600 900) translate(0 ${f(60 * fall)})">${Zs(t, 600, 900, { sit: true, flip: true, expr: "happy", blink: 0.9, aL: -2.4, aR: 2.4 })}</g>`
        : Zs(t, 600, 900 + hop(1), {
            sit: true,
            flip: true,
            expr: "happy",
            blink: 0.9,
            aL: -2.4,
            aR: 2.4,
          });
    return {
      w,
      cam: [520, 620, 1.5],
      hud: H21(t),
      ov:
        ["HA", "HA", "HA!"]
          .map((h, i) =>
            popText(
              380 + i * 520,
              260 + (i % 2) * 60,
              h,
              (lt - 0.2 - i * 0.25) / 0.3,
              120,
              "#ffd21f",
              (i - 1) * 10,
            ),
          )
          .join("") +
        popText(960, 820, "THUMP", (lt - 2.7) / 0.3, 80, "#fff", -3),
      shake: lt > 2.6 && lt < 2.9 ? 10 : 0,
    };
  });
  shot(T0(104) - 0.1, (t, lt) => ({
    w: benchH(
      t,
      {
        expr: "neutral",
        lookY: lt < 2 ? 1 : -1,
        aR: 1.1,
        eR: 1.5,
        aL: -1.1,
        eL: -1.5,
      },
      { expr: "happy" },
    ),
    cam: [360, 600, lerp(1.6, 2.1, eio(lt / 4))],
    hud: H21(t),
  }));
  shot(T0(105) - 0.1, (t, lt) => ({
    w:
      benchH(t, { expr: "wow", look: 0.6 }, { expr: "neutral" }) +
      sparkle(360, 640, t, T0(105) + 1.4, "#ffe680", 10, 100),
    cam: [420, 620, 2.2],
    hud: H21(t),
  }));
  shot(T0(106) - 0.1, (t, lt) => {
    const tb = WT(106, /200/);
    const k = back(clamp((t - tb + 0.4) * 2.5));
    let w = benchH(t, { expr: "smug", look: 0.6 }, { expr: "wow" });
    if (t > tb - 0.4)
      w += `<g transform="translate(360 380) scale(${F2(k)})"><rect x="-150" y="-50" width="300" height="100" rx="30" fill="#140c24" stroke="#ffd21f" stroke-width="6"/>${brainSvg(-95, 0, 28, 0.6)}<text x="40" y="20" text-anchor="middle" ${FONT} font-size="52" fill="#ffd21f">IQ 200</text></g>`;
    return {
      w,
      cam: [420, 560, lerp(1.4, 1.8, eio(lt / 5))],
      hud: H21(t),
      ov: t > tb ? sparkle(960, 300, t, tb, "#ffe680", 12, 160) : "",
    };
  });
  shot(T0(107) - 0.15, (t, lt) => ({
    w: benchH(t, { expr: "smug" }, { expr: "shock", mouthOpen: 1.2 }),
    cam: [600, 620, lerp(2.4, 2.9, eo(lt / 1.5))],
    hud: H21(t),
    grade: "#6a0010",
    shake: lt < 0.3 ? 12 : 0,
    ov: popText(1300, 300, "OH NO", (lt - 0.4) / 0.3, 130, "#ff3b3b", -5),
  }));
  shot(T0(108) - 0.2, (t, lt) => {
    let s =
      board(t) +
      `<g transform="translate(560 1010) scale(.8)">${machine(0, 0, t)}</g>` +
      popText(
        1220,
        220,
        "WOULD YOU PRESS IT?",
        (lt - 0.1) / 0.4,
        84,
        "#fff",
        -2,
      );
    [
      ["YES", 1000, "#e04a4a"],
      ["NO", 1440, "#18a050"],
    ].forEach(([l, x, c], i) => {
      const p = clamp((lt - 0.6 - i * 0.2) * 3);
      if (p > 0)
        s += `<g transform="translate(${x} 520) scale(${F2(back(p) * (1 + 0.04 * Math.sin(t * 6 + i)))})"><rect x="-180" y="-90" width="360" height="180" rx="44" fill="${c}" stroke="#140c24" stroke-width="10"/><text y="32" text-anchor="middle" ${FONT} font-size="100" fill="#fff">${l}</text></g>`;
    });
    s += popText(
      1220,
      760,
      "COMMENT ↓",
      (t - WT(108, /comments/i)) / 0.4,
      70,
      "#ffd21f",
      0,
    );
    return { ov: s };
  });
  shot(T0(109) - 0.1, (t, lt) => {
    let s =
      board(t) +
      `<g transform="translate(700 1000)">${placed(0, 0, LEO({ h: 520, expr: "smug", blink: idleBlink(t, 4), aR: 2.4, eR: 0.4 })).svg}</g>` +
      brainSvg(700, 300, 70, 0.8);
    s +=
      popText(1320, 360, "PART 2", (lt - 0.1) / 0.4, 140, "#ffd21f", -4) +
      popText(1320, 520, "LEO'S TURN", (lt - 0.5) / 0.4, 90, "#fff", 3);
    const p = clamp((t - WT(109, /subscribe/i)) * 3);
    if (p > 0)
      s += `<g transform="translate(1320 720) scale(${F2(back(p))})"><rect x="-230" y="-60" width="460" height="120" rx="24" fill="#e0202a"/><text y="20" text-anchor="middle" ${FONT} font-size="56" fill="#fff">SUBSCRIBE</text></g>`;
    return { ov: s, fade: clamp((t - T1(109) - 1.6) / 1.2) };
  });
}
