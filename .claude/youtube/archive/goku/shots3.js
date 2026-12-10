// ===== Goku 10 years - shot list part C (s23-s27): year ten + final fight =====
const gsvg = (x) => (typeof x === "string" ? x : x.svg);
// ================= s23 year ten =================
SS([166, 167, 168, 169, 170, 171, 172, 173], (t, lt, i) => {
  let w,
    ov = "",
    views;
  if (i === 166 || i === 167) {
    w = gravityRoom(t, 100);
    const ph = 0.5 + 0.5 * Math.sin(lt * 9);
    w += pushup(960, 900, 340, ph, Object.assign({ tuft: true }, zapBuild(10)));
    if (i === 167)
      ov +=
        popText(
          1350,
          280,
          String(Math.min(1000, Math.floor(lt * 280))),
          0.6,
          120,
          "#ffd21f",
          3,
        ) +
        popText(
          600,
          280,
          "1 FINGER",
          (t - WT(167, /finger/i)) / 2,
          90,
          "#fff",
          -3,
        );
    if (i === 166)
      ov += popText(
        960,
        230,
        "DAY 3,650",
        (t - WT(166, /day/i)) / 2.5,
        120,
        "#7ff6ff",
        -3,
      );
    views = [
      V(960, 760, 2.2),
      V(960, 600, 1.1),
      V(1620, 380, 1.8),
      V(960, 700, 1.5, 1),
    ];
  } else if (i === 168 || i === 169) {
    w =
      trainField(t, "dawn") +
      goku(t, 1200, 880, {
        flip: true,
        aR: 1.5,
        eR: 0.2,
        holdR: scouter(30, 0, 0.6, Math.abs(Math.sin(t * 8))),
        expr: i === 169 ? "wow" : "happy",
      }).svg +
      zap(t, 760, 880, { expr: "smug" }).svg +
      aura(760, 880, 330, t, "#ffe25a", 0.6);
    if (i === 168)
      ov += popText(
        1250,
        260,
        "BEEP BEEP BEEP",
        (lt % 1.2) / 1.2,
        70,
        "#7fffb0",
        4,
      );
    if (i === 169)
      ov += popText(960, 300, "50,000,000", lt / 2.5, 150, "#ffd21f", -3);
    views = rot4([V(1200, 600, 2.0), V(960, 600, 1.15), V(760, 640, 2.0)], i);
  } else if (i === 170) {
    w = blueprint(t);
    w += `<g transform="translate(560 700)">${[0, 1, 2, 3, 4].map((k) => chicken(-160 + k * 80, 0, 0.7)).join("")}<text y="90" text-anchor="middle" ${FONT} font-size="54" fill="#fff">YEAR 0</text></g><text x="960" y="620" text-anchor="middle" ${FONT} font-size="120" fill="#ffd21f">→</text><g transform="translate(1360 720)">${placed(-90, 0, ZAP({ ...zapBuild(10), h: 260, expr: "smug" })).svg}${placed(90, 0, KRILLIN({ h: 220, expr: "happy" })).svg}<text y="80" text-anchor="middle" ${FONT} font-size="54" fill="#fff">= KRILLIN</text></g>`;
    views = [V(960, 560, 1, 0, 0.03), V(1360, 600, 1.5, 0, 0.03)];
  } else {
    w =
      trainField(t, "dawn") +
      zap(
        t,
        760,
        880,
        Object.assign({ expr: "happy" }, i === 171 ? POSE.cheer : {}),
      ).svg;
    if (i === 171)
      w += krillin(t, 1000, 880, Object.assign({ flip: true }, POSE.cheer)).svg;
    w += goku(
      t,
      1300,
      880,
      Object.assign(
        { flip: true, expr: "smug" },
        i === 173 ? POSE.fist : POSE.stand,
      ),
    ).svg;
    if (i >= 172)
      for (let k = 0; k < 8; k++)
        w += `<path d="M${F1(((lt * 600 + k * 300) % 2600) - 400)} ${300 + k * 60} h120" stroke="#fff" stroke-width="5" opacity=".5"/>`;
    if (i === 173)
      ov += popText(
        960,
        240,
        "ONE LAST LESSON",
        (t - WT(173, /lesson/i)) / 2.5,
        100,
        "#ffd21f",
        -3,
      );
    views =
      i === 172
        ? [V(1300, 580, 2.6), V(1300, 600, 1.8)]
        : rot4([V(1030, 600, 1.15), V(1300, 580, 2.2), V(760, 640, 2.0)], i);
  }
  return { w, views, hud: HU6(t, i), ov };
});
// ================= s24 the final fight =================
const friendsCliff = (t) =>
  rooftop(t) +
  [
    ["K", 1620],
    ["H", 1720],
    ["P", 1830],
    ["V", 1950],
    ["T", 2060],
  ]
    .map(([c, x]) =>
      gsvg(
        { K: krillin, H: gohan, P: piccolo, V: vegeta, T: trunks }[c](
          t,
          x,
          420,
          Object.assign(
            { h: c === "K" ? 120 : c === "P" ? 170 : 145, flip: true },
            c === "V" || c === "P" ? POSE.arms : {},
          ),
        ),
      ),
    )
    .join("");
SS(
  [174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188],
  (t, lt, i) => {
    let w = city(t, "dusk", 0.6),
      ov = "",
      views,
      shake = 0,
      flash = 0;
    const j = seg();
    const ssOn = i >= 181 && i <= 188;
    const Gk = (x, y, o) =>
      goku(t, x, y, Object.assign({ ss: ssOn, expr: "angry" }, o));
    if (i === 174) {
      w +=
        crater(1000, 875, 380) + zap(t, 700, 880, { h: 350, expr: "smug" }).svg;
      ov += popText(960, 240, "10 YEARS LATER", lt / 2.5, 100, "#ffd21f", -3);
      views = [V(960, 540, 1), V(700, 620, 2.0)];
    } else if (i === 175 || i === 176) {
      w +=
        friendsCliff(t) +
        zap(t, 600, 880, Object.assign({ h: 350, expr: "angry" }, POSE.guard))
          .svg +
        Gk(
          1300,
          880,
          Object.assign(
            { flip: true, expr: i === 176 ? "smug" : "angry" },
            POSE.guard,
          ),
        ).svg;
      views =
        i === 175
          ? [V(960, 540, 0.85), V(1880, 420, 2.2), V(960, 600, 1.2, 1)]
          : [V(1300, 580, 2.3), V(600, 620, 2.3), V(960, 600, 1.1)];
    } else if (i === 177) {
      const k = clamp(lt / 1.2);
      w +=
        zap(t, lerp(600, 900, k), 880, {
          h: 350,
          run: 1,
          walk: lt * 18,
          expr: "angry",
        }).svg +
        aura(lerp(600, 900, k), 880, 350, t, "#ffe25a", 0.8) +
        Gk(1300, 880, Object.assign({ flip: true }, POSE.guard)).svg;
      for (let q = 0; q < 6; q++)
        w += `<path d="M${560 + q * 70} 885 l20 30 l-14 20" stroke="#6a4a3a" stroke-width="6" fill="none" opacity="${F2(clamp(k * 6 - q))}"/>`;
      ov += popText(800, 380, "CRACK", (lt - 0.4) / 1.4, 100, "#fff", -6);
      views = [V(700, 700, 1.8), V(960, 600, 1.1, 1), V(900, 800, 2.4)];
    } else if (i === 178) {
      // flurry: every 2-4 s a new angle; inside, hits trade fast
      const bgs = [
        city(t, "dusk", 0.6),
        speedBg(t, "#ffd25a", "#ff7a3a"),
        city(t, "dusk", 0.6),
        speedBg(t, "#7fd8ff", "#2a56c8"),
      ];
      w = bgs[j % 4];
      w += duel(
        t,
        lt,
        zapC({ h: 350 }),
        (x, y, p, m) => Gk(x, y, Object.assign({ flip: true }, p, m)).svg,
        { spd: 3.4, gap: 260, cx: 960, y: 880, air: j % 2 === 1, dust: 1 },
      );
      w +=
        rocksFly(600, 880, t, T0(178) + 0.5, 10, 4) +
        rocksFly(1300, 880, t, T0(178) + 1.7, 10, 9);
      for (const q of [0.9, 2.1, 3.3, 4.5])
        ov += popText(
          960 + (q > 2 ? 300 : -300),
          300,
          ["POW!", "WHAM!", "BAM!", "KRAK!"][Math.round(q) % 4],
          (t - T0(178) - q) / 0.9,
          110,
          "#ffd21f",
          q > 2 ? 6 : -6,
        );
      views = [
        V(960, 620, 1.2),
        V(830, 620, 2.4),
        V(960, 520, 1.3, 1),
        V(1100, 620, 2.4, 1),
      ];
      shake = 7;
    } else if (i === 179) {
      const k = clamp((lt - 0.4) / 0.5);
      w +=
        zap(t, 900, 880, {
          h: 350,
          expr: "angry",
          aR: 1.2,
          eR: -0.3,
          aL: 2.4,
          eL: 1.5,
          tilt: -15,
        }).svg +
        Gk(
          lerp(1100, 1500, eo(k)),
          880,
          Object.assign({ flip: true, expr: "shock" }, POSE.guard),
        ).svg;
      w +=
        `<path d="M1100 885 L${F1(lerp(1100, 1500, eo(k)))} 885" stroke="#8a5a3a" stroke-width="16" opacity=".6"/>` +
        dust(lerp(1100, 1500, eo(k)), 880, t, T0(179) + 0.4, 8, 1);
      ov +=
        impact(1080, 620, t, T0(179) + 0.4, 1.1) +
        popText(
          1300,
          300,
          "20 FEET",
          (t - WT(179, /twenty/i)) / 2,
          110,
          "#ffd21f",
          4,
        );
      views = [V(1000, 620, 1.5), V(1300, 650, 1.7, 1), V(960, 600, 1.05)];
      shake = lt < 1 ? 8 : 0;
    } else if (i === 180) {
      w +=
        Gk(1300, 880, Object.assign({ flip: true, expr: "wow" }, POSE.cheer))
          .svg + zap(t, 700, 880, { h: 350, expr: "smug" }).svg;
      views = [V(1300, 580, 2.4), V(960, 600, 1.2)];
    } else if (i === 181) {
      const k = clamp(lt / 2.5);
      w += `<rect x="-800" y="-400" width="3520" height="1840" fill="#ffd84a" opacity="${F2(0.15 * k)}"/>`;
      w +=
        aura(1300, 880, 420, t, "#ffd84a", k) +
        goku(
          t,
          1300,
          880,
          Object.assign(
            { ss: k > 0.5, flip: true, expr: "angry", red: false },
            POSE.fist,
          ),
        ).svg +
        zap(t, 700, 880, { h: 350, expr: "shock" }).svg;
      for (let q = 0; q < 10; q++)
        w += `<circle cx="${F1(1300 + Math.cos(q + t) * 220)}" cy="${F1(700 - ((t * 400 + q * 80) % 600))}" r="10" fill="#fff6b0"/>`;
      ov += popText(
        1300,
        250,
        "SUPER SAIYAN",
        (lt - 1.5) / 2.5,
        100,
        "#ffd84a",
        4,
      );
      views = [V(1300, 560, 2.4), V(1300, 520, 1.6), V(960, 600, 1.05, 1)];
      flash = flashK(t, T0(181) + 1.3) * 0.7;
      shake = 5;
    } else if (i === 182) {
      w += friendsCliff(t);
      views = [V(1950, 380, 3.0), V(1830, 400, 2.2)];
      w +=
        aura(1300, 880, 420, t, "#ffd84a", 0.9) +
        Gk(1300, 880, Object.assign({ flip: true }, POSE.fist)).svg +
        zap(t, 700, 880, { h: 350, expr: "angry" }).svg;
    } else if (i === 183) {
      w = j % 2 ? speedBg(t, "#ffe25a", "#ffb02a") : city(t, "dusk", 0.6);
      w +=
        aura(700, 880, 380, t, "#ffe25a", 1) +
        zap(t, 700, 880, Object.assign({ h: 350, expr: "angry" }, POSE.kame))
          .svg +
        kiBall(620, 660, 30 + lt * 6, t, "#ffe25a");
      const n = [
        "10 YEARS",
        "EVERY PUSH-UP",
        "EVERY FALL",
        "EVERY TIME YOU GOT UP",
      ];
      n.forEach((txt, q) => {
        ov += popText(
          960,
          220 + q * 0,
          txt,
          (lt - q * 1.3) / 1.3,
          90,
          "#ffd21f",
          q % 2 ? 3 : -3,
        );
      });
      views = [
        V(700, 620, 2.2),
        V(700, 560, 1.5, 1),
        V(620, 660, 3.2),
        V(960, 600, 1.1),
      ];
    } else if (i === 184 || i === 185) {
      w +=
        aura(600, 880, 380, t, "#ffe25a", 1) +
        zap(
          t,
          600,
          880,
          Object.assign(
            { h: 350, expr: "angry" },
            i === 184 && lt > 1.5 ? POSE.beam : POSE.kame,
          ),
        ).svg;
      w +=
        aura(1320, 880, 420, t, "#ffd84a", 1) +
        Gk(
          1320,
          880,
          Object.assign(
            { flip: true },
            i === 185 && lt > 2.5 ? POSE.beam : POSE.kame,
          ),
        ).svg;
      if (i === 184) w += kiBall(520, 660, 40, t, "#ffe25a");
      if (i === 185) w += kiBall(1400, 660, 20 + lt * 10, t, "#7fd8ff");
      if (i === 184 && lt > 1.5)
        w += beam(680, 650, 960, 640, t, "#ffe25a", "#fff", 70, 1);
      if (i === 185)
        w +=
          beam(680, 650, 960, 640, t, "#ffe25a", "#fff", 70, 1) +
          (lt > 2.5 ? beam(1240, 650, 960, 640, t, "#7fd8ff", "#fff", 80) : "");
      if (i === 184)
        ov += popText(600, 300, "ZAP... BEAM!", lt / 2.2, 110, "#ffe25a", -4);
      if (i === 185)
        ov += popText(
          1320,
          300,
          ["KA", "ME", "HA", "ME", "HA!"]
            .slice(0, 1 + Math.floor(lt * 1.4))
            .join("-"),
          0.5,
          100,
          "#7fd8ff",
          4,
        );
      views =
        i === 184
          ? [V(600, 620, 2.4), V(960, 600, 1.1), V(600, 560, 1.6, 1)]
          : [V(1320, 600, 2.4), V(960, 600, 1.1, 1), V(1320, 560, 1.6)];
      shake = 4;
    } else if (i === 186 || i === 187) {
      const push =
        i === 187
          ? Math.sin(clamp(lt / 2) * Math.PI) * 120
          : Math.sin(lt * 7) * 20;
      const mid = 960 + push;
      w = j % 3 === 2 ? speedBg(t, "#fff6c8", "#ffe25a") : city(t, "dusk", 0.6);
      w +=
        aura(600, 880, 380, t, "#ffe25a", 1) +
        zap(t, 600, 880, Object.assign({ h: 350, expr: "strain" }, POSE.beam))
          .svg;
      w +=
        aura(1320, 880, 420, t, "#ffd84a", 1) +
        Gk(1320, 880, Object.assign({ flip: true }, POSE.beam)).svg;
      w +=
        beam(680, 650, mid, 640, t, "#ffe25a", "#fff", 80, 1) +
        beam(1240, 650, mid, 640, t, "#7fd8ff", "#fff", 90);
      w +=
        `<circle cx="${F1(mid)}" cy="640" r="${F1(140 + 30 * Math.sin(t * 20))}" fill="#fff" opacity=".85" filter="url(#blur8)"/>` +
        sparkle(mid, 640, t, t - ((t * 3) % 1) * 0.7, "#fff", 12, 200);
      if (i === 186) flash = 0.3 + 0.3 * Math.abs(Math.sin(lt * 6));
      if (i === 187)
        ov += popText(
          960,
          250,
          "1 SECOND",
          (t - WT(187, /second/i)) / 2,
          120,
          "#ffe25a",
          -3,
        );
      views = [
        V(960, 600, 1.05),
        V(mid, 640, 2.2),
        V(600, 620, 2.0),
        V(1320, 600, 2.0, 1),
      ];
      shake = 9;
    } else {
      const k = clamp((lt - 1.4) / 1.8);
      w +=
        aura(1320, 880, 420, t, "#ffd84a", 1) +
        Gk(1320, 880, Object.assign({ flip: true }, POSE.beam)).svg;
      const front = lerp(800, 500, clamp(lt / 1.4));
      w += beam(
        1240,
        650,
        k > 0 ? 2400 : front,
        640,
        t,
        "#7fd8ff",
        "#fff",
        110 + clamp(lt / 1.4) * 60,
      );
      if (k > 0)
        w += `<g transform="translate(${F1(lerp(560, -400, k))} ${F1(860 - Math.sin(k * Math.PI) * 380)}) rotate(${F1(-k * 720)})">${placed(0, 0, ZAP({ ...zapBuild(10), h: 350, expr: "shock", noShadow: true })).svg}</g>`;
      else
        w += zap(
          t,
          600,
          880,
          Object.assign({ h: 350, expr: "shock" }, POSE.beam),
        ).svg;
      views = [V(960, 600, 1.05), V(700, 640, 1.7), V(700, 560, 0.9, 1)];
      flash = flashK(t, T0(188) + 1.4, 0.8) * 0.9;
      shake = 10;
    }
    return { w, views, hud: HU6(t, i), ov, shake, flash };
  },
);
// ================= s25 losing =================
SS([189, 190, 191, 192, 193, 194, 195, 196, 197, 198], (t, lt, i) => {
  let w = city(t, "dusk", 0.6) + crater(820, 885, 520),
    ov = "",
    views;
  for (let q = 0; q < 5; q++) {
    const ph = (lt * 0.4 + q / 5) % 1;
    w += `<circle cx="${F1(800 + Math.sin(q * 2) * 40)}" cy="${F1(820 - ph * 300)}" r="${F1(20 + ph * 40)}" fill="#6a6a7a" opacity="${F2(0.5 * (1 - ph))}"/>`;
  }
  const lying = i <= 191;
  if (lying)
    w += `<g transform="translate(820 860) rotate(-85)">${placed(0, 0, ZAP({ ...zapBuild(10), h: 350, expr: i === 189 ? "sad" : "sad", blink: i === 189 && lt < 1 ? 1 : 0, noShadow: true })).svg}</g>`;
  else
    w += zap(t, 820, 880, {
      h: 340,
      expr: i === 193 ? "sad" : i >= 196 ? "happy" : "worried",
      look: 0.6,
    }).svg;
  if (i >= 191)
    w += goku(
      t,
      1100,
      880,
      Object.assign(
        { flip: true, expr: "happy" },
        i === 191 ? { aR: 1.2, eR: 0.3 } : i === 194 ? POSE.thumb : POSE.stand,
      ),
    ).svg;
  if (i >= 196)
    w +=
      vegeta(t, 1700, 880, { expr: "smug" }).svg +
      piccolo(t, 1450, 880, Object.assign({ flip: true }, POSE.arms)).svg +
      krillin(t, 500, 880, {
        expr: "happy",
        tear: true,
        holdR: `<rect x="-30" y="-20" width="60" height="70" rx="10" fill="#ffb02a"/>`,
      }).svg +
      gohan(t, 300, 880, { expr: "happy" }).svg +
      trunks(t, 120, 880, { expr: "happy" }).svg;
  if (i === 190)
    ov += popText(
      960,
      250,
      "YOU LOST.",
      (t - WT(190, /lost/i)) / 2,
      120,
      "#ff6a6a",
      -3,
    );
  if (i === 195)
    ov += popText(
      960,
      240,
      "THAT'S WHY YOU'RE STRONG",
      lt / 3,
      80,
      "#ffd21f",
      -2,
    );
  if (i === 198)
    ov += popText(
      500,
      330,
      "HAPPY TEARS",
      (t - WT(198, /crying/i)) / 2.5,
      80,
      "#9fdcff",
      -4,
    );
  views =
    i === 191
      ? [V(1100, 560, 2.2), V(960, 620, 1.3)]
      : i === 196
        ? [V(1700, 580, 2.4), V(1200, 600, 1.2, 1)]
        : i === 198
          ? [V(500, 620, 2.4), V(900, 600, 0.95)]
          : rot4(
              [
                V(960, 620, 1.2),
                V(820, 700, 2.2),
                V(1100, 600, 2.1),
                V(960, 620, 1.3, 1),
              ],
              i,
            );
  return { w, views, hud: HU6(t, i), ov };
});
// ================= s26 the answer =================
SS([199, 200, 201, 202], (t, lt, i) => {
  let w = blueprint(t);
  const pts = [
    [5, "DAY 1"],
    [6, "1 PUSH-UP"],
    [2000, "PICCOLO"],
    [100000, "TRUNKS"],
    [5000000, "ZAP BEAM"],
    [30000000, "TOURNAMENT"],
    [50000000, "YEAR 10"],
  ];
  const p = i === 199 ? clamp(lt / 3) : 1;
  let d = "";
  pts.forEach(([v, n], k) => {
    const x = 260 + k * 240,
      y = 820 - (Math.log10(v) / Math.log10(5e7)) * 520;
    d += (k ? "L" : "M") + x + " " + F1(y);
    if (k / 6 <= p)
      w += `<circle cx="${x}" cy="${F1(y)}" r="16" fill="#ffd21f"/><text x="${x}" y="${F1(y - 34)}" text-anchor="middle" ${FONT} font-size="30" fill="#fff">${n}</text>`;
  });
  w += `<path d="${d}" stroke="#ffd21f" stroke-width="8" fill="none" stroke-dasharray="2400" stroke-dashoffset="${F1(2400 * (1 - p))}"/>`;
  w += `<text x="960" y="200" text-anchor="middle" ${FONT} font-size="80" fill="#fff">5 → 50,000,000</text>`;
  if (i === 201)
    w += `<g transform="translate(960 560)"><rect x="-460" y="-90" width="920" height="180" rx="40" fill="#140c24" opacity=".92"/><text y="30" text-anchor="middle" ${FONT} font-size="76" fill="#ffd21f">YOU LOSE. YOU GET UP.</text></g>`;
  if (i === 202)
    w += `<g transform="translate(960 560)"><rect x="-340" y="-80" width="680" height="160" rx="40" fill="#fff"/><text y="25" text-anchor="middle" ${FONT} font-size="64" fill="#14101f">YOUR GUESS?</text></g>`;
  return {
    w,
    views: [V(960, 540, 1, 0, 0.03), V(960, 520, 1.15, 0, 0.03)],
    hud: HU6(t, i),
  };
});
// ================= s27 cliffhanger =================
SS([203, 204, 205, 206, 207, 208], (t, lt, i) => {
  let w = campfire(t),
    ov = "",
    views;
  w +=
    goku(
      t,
      1150,
      830,
      Object.assign(
        { sit: true, flip: true, expr: "happy", lookY: i === 203 ? -1 : 0 },
        i === 204 || i === 206 ? { aR: 2.8, eR: 0.3 } : {},
      ),
    ).svg +
    zap(t, 780, 830, {
      sit: true,
      expr: i === 205 ? "shock" : i === 207 ? "worried" : "happy",
      look: 0.6,
      lookY: i === 207 ? -1 : 0,
    }).svg;
  if (i >= 206) {
    const k = clamp((lt - 0.5) / 1.5);
    w += `<g transform="translate(1500 120) scale(${F2(0.3 + k)})"><circle r="${F1(10 + 70 * k)}" fill="#fff6b0" opacity=".3"/><text y="40" text-anchor="middle" ${FONT} font-size="140" fill="#ffd21f" opacity="${F2(k)}">?</text></g>`;
  }
  if (i === 207)
    ov +=
      popText(960, 250, "10 MORE YEARS?", lt / 2.5, 100, "#ffd21f", -3) +
      popText(960, 400, "IN SPACE?", (lt - 1) / 2, 90, "#7ff6ff", 3);
  if (i === 208)
    ov +=
      popText(960, 260, "YES OR NO?", lt / 3, 120, "#ffd21f", -3) +
      popText(960, 430, "PART 2?", (lt - 2) / 2.5, 110, "#fff", 3);
  views =
    i >= 206
      ? [V(1300, 300, 1.3), V(960, 560, 1.1), V(780, 640, 2.0)]
      : rot4(
          [
            V(960, 600, 1.2),
            V(1150, 600, 2.1),
            V(780, 620, 2.1),
            V(960, 560, 1, 1),
          ],
          i,
        );
  const fade = i === 208 ? clamp((lt - (T1(208) - T0(208)) - 0.3) / 1.2) : 0;
  return { w, views, hud: HU6(t, i), ov, fade };
});
