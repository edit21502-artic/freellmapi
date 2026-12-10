// ===== Goku 10 years - shot list part B (s14-s27) =====
const rot4 = (v, i) => {
  const o = i % v.length;
  return v.slice(o).concat(v.slice(0, o));
};
// ================= s14 piccolo =================
SS([102, 103, 104, 105, 106, 107, 108, 109, 110, 111], (t, lt, i) => {
  let w,
    ov = "",
    views;
  if (i <= 107) {
    w = trainField(t, "day");
    w += piccolo(
      t,
      1250,
      880,
      Object.assign(
        { flip: true },
        i === 105 || i === 107 ? POSE.point : POSE.arms,
      ),
    ).svg;
    w += zap(t, 720, 880, {
      expr: i === 106 ? "shock" : i === 104 ? "worried" : "happy",
      look: 0.8,
    }).svg;
    if (i === 102)
      w += goku(t, 420, 880, Object.assign({ expr: "happy" }, POSE.point)).svg;
    if (i === 104)
      ov += popText(
        1250,
        250,
        "NEVER SMILES",
        (t - WT(104, /smile/i)) / 2.2,
        90,
        "#ffd21f",
        4,
      );
    if (i === 105)
      ov += popText(
        960,
        230,
        "6 MONTHS. ALONE.",
        (t - WT(105, /six/i)) / 3,
        100,
        "#ff6a6a",
        -3,
      );
    if (i === 107)
      ov += bubble(1250, 330, "FIGURE IT OUT.", clamp(lt / 0.4), 50, 1);
    views = rot4(
      [
        V(980, 600, 1.15),
        V(1250, 560, 2.0),
        V(720, 640, 2.0),
        V(980, 620, 1.3, 1),
      ],
      i,
    );
  } else if (i === 108 || i === 109) {
    const j = seg();
    const storm = i === 108 && j === 1;
    w = wilderness(t, storm ? 1 : 0);
    if (storm)
      w += `<g opacity="${F2(Math.abs(Math.sin(t * 7)) > 0.95 ? 1 : 0)}">${bolt(1300, -200, 1200, 700, 3, 18)}</g>`;
    const zx = 500 + Math.sin(lt * 2) * 200;
    if ((i === 108 && j === 0) || i === 109)
      w +=
        dino(zx + 600, 880, 0.9, t, -1) +
        zap(t, zx, 880, { run: 1, walk: lt * 16, expr: "shock" }).svg;
    else
      w += zap(t, 800, 880, {
        expr: "worried",
        aL: -2.6,
        eL: -0.6,
        aR: 2.6,
        eR: 0.6,
      }).svg;
    if (i === 108 && j >= 2) {
      const px = 1600 - lt * 120;
      w += `<g transform="translate(${F1(px)} ${F1(400 + Math.sin(lt * 5) * 30)})"><path d="M-120 0 L0 -30 L120 0 L0 20Z" fill="#c86a4a"/><path d="M0 -30 L-60 -90 M0 -30 L60 -90" stroke="#c86a4a" stroke-width="30" stroke-linecap="round"/><path d="M90 -10 l60 -10" stroke="#e0a030" stroke-width="10"/><g transform="translate(0 40)"><path d="M-30 0 Q0 -20 30 0 Q0 20 -30 0Z" fill="#7ad0ff"/></g></g>`;
      ov += popText(1300, 260, "RUDE.", (lt - SEGU) / 2, 110, "#ff6a6a", 4);
    }
    if (i === 109)
      ov += popText(
        960,
        230,
        "DODGE. HIDE. DON'T POKE.",
        lt / 3,
        80,
        "#ffd21f",
        -3,
      );
    views = [V(900, 600, 1.1), V(zx, 640, 1.8), V(1100, 500, 1.2, 1)];
  } else {
    w = wilderness(t);
    w += zap(t, i === 110 ? lerp(300, 900, clamp(lt / 3)) : 820, 880, {
      h: 350,
      walk: lt * 8,
      walkA: i === 110 ? 1 : 0,
      expr: "smug",
    }).svg;
    w += piccolo(t, 1300, 880, Object.assign({ flip: true }, POSE.arms)).svg;
    if (i === 110)
      ov += popText(960, 230, "6 MONTHS LATER", lt / 2.5, 100, "#7ff6ff", -3);
    if (i === 111)
      ov += popText(1300, 250, "NOT BAD.", lt / 2, 110, "#b8f0a8", 3);
    views = [V(960, 600, 1.05), V(820, 640, 1.8), V(1300, 560, 1.9)];
  }
  return { w, views, hud: HU6(t, i), ov };
});
// ================= s15 gohan =================
SS([112, 113, 114, 115, 116, 117, 118, 119], (t, lt, i) => {
  let w,
    ov = "",
    views;
  if (i <= 116) {
    w = trainField(t, i >= 115 ? "sunset" : "day");
    w += gohan(
      t,
      1200,
      880,
      Object.assign(
        {
          flip: true,
          holdL: `<rect x="-26" y="-34" width="52" height="68" rx="6" fill="#c84a4a"/>`,
        },
        i === 114 ? POSE.wave : {},
      ),
    ).svg;
    w += zap(t, 780, 880, { expr: "happy", look: 0.8 }).svg;
    if (i === 112)
      w += piccolo(t, 1550, 880, Object.assign({ flip: true }, POSE.arms)).svg;
    if (i === 113)
      ov += popText(
        1200,
        260,
        "SECRETLY STRONG",
        (t - WT(113, /secretly/i)) / 2.5,
        90,
        "#ffd21f",
        4,
      );
    if (i === 116)
      ov += popText(
        960,
        230,
        "PROTECT SOMEONE",
        (t - WT(116, /protect/i)) / 2.5,
        100,
        "#ffd21f",
        -3,
      );
    views = rot4(
      [
        V(1000, 600, 1.15),
        V(1200, 600, 2.0),
        V(780, 640, 2.0),
        V(1000, 620, 1.3, 1),
      ],
      i,
    );
  } else {
    w = campfire(t).replace(
      /<g transform="translate\(960 860\)">[\s\S]*?<\/g><circle cx="960" cy="800" r="420"[^>]*\/>/,
      "",
    );
    w +=
      zap(t, 820, 820, {
        sit: true,
        expr: i === 119 ? "angry" : "worried",
        lookY: -1,
      }).svg +
      gohan(t, 1100, 820, { sit: true, flip: true, expr: "happy" }).svg;
    if (i === 118) {
      const p = (k) => back(clamp((lt - k * 0.7) / 0.4));
      ov += [
        ["MOM", MOM({ h: 200, expr: "happy" })],
        ["BEST FRIEND", LEO({ h: 200, expr: "happy" })],
        ["THE KID", KIKI({ h: 160, expr: "worried" })],
      ]
        .map(
          ([n, o], k) =>
            `<g transform="translate(${500 + k * 460} 360) scale(${F2(p(k))})"><ellipse rx="190" ry="150" fill="#fff"/><g transform="translate(0 100)">${placed(0, 0, o).svg}</g><text y="-110" text-anchor="middle" ${FONT} font-size="34" fill="#14101f">${n}</text></g>`,
        )
        .join("");
    }
    if (i === 119)
      ov += popText(
        960,
        230,
        "FOR THEM",
        (t - WT(119, /them/i)) / 2,
        130,
        "#ffd21f",
        -3,
      );
    views = [V(960, 560, 1.2), V(820, 600, 2.1), V(960, 400, 1, 1)];
  }
  return { w, views, hud: HU6(t, i), ov };
});
// ================= s16 quick question three =================
SS([120, 121], (t, lt, i) => {
  let w = blueprint(t);
  const cs = [
    ["GOKU", GOKU],
    ["KRILLIN", KRILLIN],
    ["VEGETA", VEGETA],
    ["PICCOLO", PICCOLO],
    ["GOHAN", GOHAN],
  ];
  cs.forEach(([n, P], k) => {
    const x = 260 + k * 350,
      p = back(clamp((lt - k * 0.25) / 0.4));
    const vote =
      i === 121 ? (k === 2 ? clamp(lt / 2) * 0.95 : 0.2 + rnd(k) * 0.3) : 0.1;
    w += `<g transform="translate(${x} 540) scale(${F2(p)})"><rect x="-150" y="-280" width="300" height="520" rx="30" fill="#1e2e6a" stroke="#7fa8ff" stroke-width="6"/><g transform="translate(0 70)">${placed(0, 0, P({ h: 250, expr: n === "VEGETA" ? "angry" : "happy" })).svg}</g><text y="140" text-anchor="middle" ${FONT} font-size="38" fill="#fff">${n}</text><rect x="-120" y="170" width="240" height="30" rx="15" fill="#0f1d4a"/><rect x="-120" y="170" width="${F1(240 * vote)}" height="30" rx="15" fill="#ffd21f"/></g>`;
  });
  return {
    w,
    views: [V(960, 540, 1, 0, 0.03), V(960, 500, 1.15, 0, 0.03)],
    hud: HU6(t, i),
  };
});
// ================= s17 trunks =================
SS([122, 123, 124, 125, 126, 127, 128, 129, 130], (t, lt, i) => {
  let w = trainField(t, "day"),
    ov = "",
    views;
  if (i === 122) {
    const p = clamp(lt / 1.5);
    w +=
      timeMachine(1200, lerp(-200, 360, eo(p)), 1) +
      sparkle(1200, 360, t, T0(122) + 1.5, "#fff", 12, 160);
    if (lt > 3) w += trunks(t, 1250, 880, { flip: true }).svg;
    w += zap(t, 600, 880, { expr: "shock", look: 1, lookY: -0.5 }).svg;
    ov += popText(1200, 200, "POP!", (lt - 1.5) / 1.2, 120, "#ffd21f", 5);
    views = [V(960, 500, 1), V(1200, 400, 1.6), V(1250, 600, 1.9)];
  } else if (i === 126 || i === 127) {
    const sw = Math.sin(lt * 6),
      tx = 1150;
    const blade = `<path d="M0 0 L${F1(Math.cos(sw) * 220)} ${F1(-Math.sin(sw) * 220)}" stroke="#e8eef8" stroke-width="12" stroke-linecap="round"/>`;
    w += trunks(t, tx, 880, {
      flip: true,
      aR: 1.5 + sw * 0.6,
      eR: 0,
      holdR: blade,
      expr: "angry",
    }).svg;
    w += zap(t, 820 - Math.abs(sw) * 60, 880 + (Math.abs(sw) > 0.8 ? -40 : 0), {
      expr: "shock",
      tilt: sw * 15,
    }).svg;
    w += speedLines(t, 600, 500, 700, 300, 10, "#fff", 0.6, -1);
    if (i === 127) {
      ov += popText(820, 330, "SNIP!", (lt - 0.8) / 1.5, 110, "#fff", -6);
      w += `<path d="M780 640 l-20 60 M800 640 l30 70" stroke="#fff" stroke-width="6"/>`;
    }
    views = rot4(
      [
        V(980, 600, 1.2),
        V(820, 620, 2.2),
        V(1150, 600, 2.0, 1),
        V(980, 620, 1.5, 1),
      ],
      i,
    );
  } else {
    w +=
      timeMachine(1650, 820, 0.6) +
      trunks(
        t,
        1250,
        880,
        Object.assign({ flip: true }, i === 128 ? POSE.point : POSE.stand),
      ).svg +
      zap(t, 800, 880, { expr: i === 129 ? "worried" : "happy", look: 0.8 })
        .svg;
    if (i === 124)
      ov += popText(
        1250,
        250,
        "FROM THE FUTURE",
        (t - WT(124, /future/i)) / 2.5,
        90,
        "#d8c4ff",
        3,
      );
    if (i === 125)
      w += `<rect x="-800" y="-400" width="3520" height="1840" fill="#3a2a4a" opacity=".35"/>`;
    if (i === 130)
      ov += popText(960, 300, "100,000", (lt - 0.3) / 2.2, 140, "#ffd21f", -3);
    views = rot4([V(1030, 600, 1.15), V(1250, 600, 2.0), V(800, 640, 2.0)], i);
  }
  return { w, views, hud: HU6(t, i), ov };
});
// ================= s18 one punch =================
SS([131, 132, 133, 134, 135, 136, 137, 138, 139, 140], (t, lt, i) => {
  let w = gravityRoom(t, 50),
    ov = "",
    views;
  const vx = 1150,
    zx = 780;
  if (i === 131) {
    w += zap(t, 400 + lt * 200, 880, {
      run: 1,
      walk: lt * 16,
      expr: "happy",
    }).svg;
    ov += popText(1600, 250, "50x", lt / 2, 120, "#ffd21f", 4);
    views = [V(900, 600, 1.1), V(500 + lt * 200, 640, 1.9)];
  } else if (i === 132 || i === 133) {
    w +=
      vegeta(
        t,
        vx,
        880,
        Object.assign({ flip: true }, i === 133 ? POSE.point : POSE.arms),
      ).svg + zap(t, zx, 880, { expr: "shock", look: 1 }).svg;
    views = rot4([V(vx, 580, 2.1), V(960, 600, 1.2), V(zx, 640, 2.0)], i);
  } else if (i === 134 || i === 135) {
    w += duel(t, lt, zapC({ expr: "strain" }), cfn(vegeta, { flip: true }), {
      spd: 2.6,
      gap: 320,
    });
    if (i === 135) {
      const n = Math.min(10, 1 + Math.floor(lt * 3));
      ov += popText(1500, 250, `DOWN x${n}`, 0.6, 100, "#ff6a6a", 4);
      w += `<rect x="-800" y="-400" width="3520" height="1840" fill="#fff" opacity="${F2(0.15 * Math.abs(Math.sin(lt * 9)))}"/>`;
    }
    views = [
      V(960, 620, 1.3),
      V(800, 620, 2.2),
      V(1120, 620, 2.2, 1),
      V(960, 600, 1.1, 1),
    ];
  } else if (i === 136) {
    w +=
      zap(t, zx, 880 + Math.max(0, 200 - lt * 200) * 0, {
        expr: "angry",
        tilt: -8 * (1 - clamp(lt)),
      }).svg + vegeta(t, vx, 880, { flip: true, expr: "smug" }).svg;
    ov += popText(960, 230, "UP x11", (lt - 0.3) / 2, 130, "#7dff8a", -3);
    views = [V(zx, 640, 2.2), V(960, 600, 1.2)];
  } else if (i === 137 || i === 138) {
    const k = i === 138 ? 1 : clamp((lt - 1.2) / 0.4);
    w += vegeta(
      t,
      vx,
      880,
      Object.assign(
        { flip: true, tilt: k >= 1 ? 14 : 0, expr: k >= 1 ? "shock" : "angry" },
        POSE.guard,
      ),
    ).svg;
    w += zap(
      t,
      lerp(zx, 950, k),
      880,
      Object.assign({ expr: "angry" }, k > 0 ? POSE.punch : POSE.guard),
    ).svg;
    if (i === 137)
      w += `<circle cx="1080" cy="560" r="${F1(30 + 20 * Math.sin(lt * 10))}" fill="none" stroke="#ffd21f" stroke-width="6" opacity="${F2(1 - k)}"/>`;
    if (k >= 1)
      ov +=
        impact(1100, 590, t, i === 137 ? T0(137) + 1.6 : T0(138), 0.9) +
        popText(
          1100,
          300,
          "TOUCH!",
          i === 137 ? (lt - 1.6) / 1.5 : lt / 2,
          120,
          "#ffd21f",
          5,
        );
    views =
      i === 137
        ? [V(1000, 600, 1.5), V(1080, 580, 3.0), V(960, 600, 1.15, 1)]
        : [V(1080, 580, 2.6), V(960, 600, 1.2)];
  } else {
    w +=
      vegeta(t, vx, 880, { flip: true, expr: i === 139 ? "smug" : "smug" })
        .svg + zap(t, zx, 880, { expr: "wow" }).svg;
    w += goku(t, 420, 880, { expr: "shock", mouthOpen: 1.4 }).svg;
    if (i === 139)
      ov += popText(vx, 280, "NOT BAD... INSECT", lt / 3, 80, "#a8c4ff", 3);
    if (i === 140)
      ov += popText(
        960,
        250,
        "= A HUG",
        (t - WT(140, /hug/i)) / 2,
        120,
        "#ff9ab8",
        -3,
      );
    views = rot4([V(vx, 580, 2.2), V(420, 600, 2.0), V(960, 600, 1.05)], i);
  }
  return { w, views, hud: HU6(t, i), ov, shake: i === 135 ? 6 : 0 };
});
// ================= s19 the setback =================
SS([141, 142, 143, 144, 145, 146, 147], (t, lt, i) => {
  let w,
    ov = "",
    views;
  if (i <= 142) {
    w =
      gravityRoom(t, 200, 1) +
      zap(t, 900, 880, {
        sq: i === 142 ? 0.5 : 0.75,
        expr: "strain",
        tilt: i === 142 ? -20 : 0,
      }).svg;
    if (i === 141)
      ov += popText(
        1300,
        250,
        "200x",
        (t - WT(141, /hundred/i)) / 2,
        140,
        "#ff3a3a",
        4,
      );
    if (i === 142)
      ov +=
        impact(900, 760, t, WT(142, /pop/i), 0.9, "#ffb0b0") +
        popText(
          900,
          400,
          "POP",
          (t - WT(142, /pop/i)) / 1.5,
          130,
          "#ff3a3a",
          -6,
        );
    views = [V(960, 560, 1.1), V(900, 720, 2.2), V(1620, 380, 1.7)];
  } else {
    w = bedroom(t, "night") + rainDrops(t, 40, 0.25);
    w += `<rect x="560" y="700" width="700" height="160" rx="30" fill="#7fa8d8"/><rect x="560" y="640" width="200" height="90" rx="30" fill="#fff"/>`;
    w += `<g transform="translate(700 690) rotate(-80)">${placed(0, 0, ZAP({ ...zapBuild(6), h: 260, expr: i === 147 ? "happy" : "sad", talk: talkAmt(t, "Z"), noShadow: true })).svg}</g><rect x="900" y="720" width="260" height="70" rx="30" fill="#fff" stroke="#ddd" stroke-width="6"/>`;
    if (i === 145) {
      const j = seg();
      w +=
        j === 0
          ? krillin(t, 1450, 880, {
              flip: true,
              holdR: `<rect x="-30" y="-20" width="60" height="70" rx="10" fill="#ffb02a"/>`,
            }).svg
          : j === 1
            ? gohan(t, 1450, 880, {
                flip: true,
                holdR: `<rect x="-26" y="-34" width="52" height="68" rx="6" fill="#c84a4a"/>`,
              }).svg
            : piccolo(t, 1500, 880, Object.assign({ flip: true }, POSE.arms))
                .svg;
    }
    if (i === 146 || i === 147)
      w += goku(
        t,
        1450,
        880,
        Object.assign({ flip: true }, i === 146 ? POSE.thumb : POSE.cheer),
      ).svg;
    if (i === 143)
      ov += popText(
        960,
        230,
        "3 MONTHS",
        (t - WT(143, /three/i)) / 2,
        110,
        "#7ff6ff",
        -3,
      );
    if (i === 146)
      ov += popText(
        1200,
        250,
        "REST = TRAINING",
        (t - WT(146, /resting/i)) / 3,
        90,
        "#ffd21f",
        3,
      );
    if (i === 147)
      ov += popText(
        900,
        250,
        "CAST OFF!",
        (t - WT(147, /cast/i)) / 2,
        110,
        "#7dff8a",
        -4,
      );
    views = rot4(
      [
        V(960, 600, 1.05),
        V(760, 680, 2.0),
        V(1400, 620, 1.8),
        V(960, 620, 1.2, 1),
      ],
      i,
    );
  }
  return { w, views, hud: HU6(t, i), ov };
});
// ================= s20 your own move =================
SS([148, 149, 150, 151, 152, 153, 154, 155], (t, lt, i) => {
  let w = trainField(t, "day"),
    ov = "",
    views;
  const boulder = (cut) =>
    cut
      ? `<path d="M1300 880 Q1300 700 1440 690 L1420 880Z" fill="#9aa0b8" transform="translate(${F1(-cut * 80)} 0) rotate(${F1(-cut * 12)} 1360 880)"/><path d="M1460 690 Q1600 700 1600 880 L1440 880Z" fill="#8a90a8" transform="translate(${F1(cut * 90)} 0) rotate(${F1(cut * 14)} 1540 880)"/>`
      : `<path d="M1300 880 Q1300 690 1450 690 Q1600 690 1600 880Z" fill="#9aa0b8"/>`;
  if (i <= 150) {
    const ch = i === 150 ? clamp(lt / 3) : i === 149 ? 0.3 : 0;
    w += boulder(0) + goku(t, 350, 880, { expr: "happy" }).svg;
    w +=
      zap(
        t,
        860,
        880,
        Object.assign(
          { expr: ch > 0.1 ? "angry" : "happy" },
          i === 150 ? POSE.kame : POSE.stand,
        ),
      ).svg + (ch > 0 ? aura(860, 880, 330, t, "#ffe25a", ch) : "");
    if (i === 150) w += kiBall(780, 660, 10 + ch * 30, t, "#ffe25a");
    if (i === 149)
      ov += popText(960, 240, "MONTH 3 SPARK", lt / 2.5, 90, "#ffd21f", -3);
    views = rot4(
      [
        V(860, 620, 2.1),
        V(960, 600, 1.1),
        V(780, 660, 3.0),
        V(960, 600, 1.2, 1),
      ],
      i,
    );
  } else if (i === 151) {
    const k = clamp(lt / 0.6);
    w +=
      boulder(clamp((lt - 0.6) / 0.6)) +
      zap(t, 700, 880, Object.assign({ expr: "angry" }, POSE.beam)).svg +
      aura(700, 880, 330, t, "#ffe25a", 1) +
      beam(780, 660, 780 + k * 1700, 640, t, "#ffe25a", "#fff", 60, 1);
    ov += popText(960, 230, "ZAP!", lt / 1.5, 150, "#ffe25a", -5);
    views = [V(960, 600, 1), V(700, 640, 2.0), V(1450, 700, 1.6)];
  } else {
    w +=
      boulder(1) +
      goku(
        t,
        1100,
        880 - (i === 152 ? Math.abs(Math.sin(lt * 6)) * 100 : 0),
        Object.assign({ flip: true, expr: "wow" }, POSE.cheer),
      ).svg +
      zap(
        t,
        760,
        880,
        Object.assign(
          { expr: i === 153 ? "worried" : "happy" },
          i === 154 ? POSE.thumb : {},
        ),
      ).svg;
    if (i === 153)
      ov += popText(760, 300, "ZAP BEAM?", lt / 2, 110, "#ffe25a", -3);
    if (i === 155)
      ov += popText(
        960,
        280,
        "5,000,000",
        (lt - 0.3) / 2.2,
        140,
        "#ffd21f",
        -3,
      );
    views = rot4([V(930, 620, 1.3), V(1100, 580, 2.0), V(760, 640, 2.0)], i);
  }
  return {
    w,
    views,
    hud: HU6(t, i),
    ov,
    shake: i === 151 ? 7 : 0,
    flash: i === 151 ? flashK(t, T0(151) + 0.1) * 0.5 : 0,
  };
});
// ================= s21 quick question four =================
SS([156, 157], (t, lt, i) => {
  let w = blueprint(t);
  const er = clamp((lt - 1) / 1.5);
  w += `<g transform="translate(960 480)"><rect x="-420" y="-110" width="840" height="220" rx="40" fill="#1e2e6a" stroke="#ffe25a" stroke-width="8"/><text y="40" text-anchor="middle" ${FONT} font-size="120" fill="#ffe25a" opacity="${F2(1 - er)}">ZAP BEAM</text><text y="40" text-anchor="middle" ${FONT} font-size="120" fill="#fff" opacity="${F2(er)}">_______</text></g>`;
  w += `<g transform="translate(${F1(560 + er * 800)} 420) rotate(-20)"><rect x="-80" y="-40" width="160" height="80" rx="14" fill="#ff9ab8"/><rect x="-80" y="-40" width="60" height="80" rx="14" fill="#5a7ad8"/></g>`;
  if (i === 157)
    w += `<g transform="translate(960 800)"><rect x="-330" y="-70" width="660" height="140" rx="40" fill="#fff"/><text y="25" text-anchor="middle" ${FONT} font-size="54" fill="#14101f">BEST NAME → PART 2</text></g>`;
  return {
    w,
    views: [V(960, 540, 1, 0, 0.03), V(960, 520, 1.2, 0, 0.03)],
    hud: HU6(t, i),
  };
});
// ================= s22 the tournament =================
SS([158, 159, 160, 161, 162, 163, 164, 165], (t, lt, i) => {
  let w = arena(t),
    ov = "",
    views;
  if (i === 158) {
    w += zap(t, 960, 870, { h: 260, expr: "wow", lookY: -1 }).svg;
    ov += popText(960, 230, "WORLD TOURNAMENT", lt / 3, 100, "#ffd21f", -3);
    views = [V(960, 590, 0.9), V(960, 690, 1.6), V(400, 590, 1.4, 1)];
  } else if (i === 159) {
    const j = seg();
    const foe = generic(t, 1150, 870, 7 + j, { h: 280, expr: "shock" });
    const k = clamp((lt - j * 2) / 0.5);
    w += zap(
      t,
      800,
      760,
      Object.assign(
        { h: 260, expr: "angry" },
        k > 0.3 ? POSE.punch : POSE.guard,
      ),
    ).svg;
    w += `<g transform="translate(${F1(k * 700)} ${F1(-Math.sin(k * Math.PI) * 300)}) rotate(${F1(k * 400)} 1150 620)">${typeof foe === "string" ? foe : foe.svg}</g>`;
    ov +=
      popText(
        1300,
        250,
        j === 0 ? "2 SEC" : "4 SEC",
        (lt % 2) / 1.5,
        110,
        "#ffd21f",
        4,
      ) + popText(960, 400, "ZAP! ZAP!", (lt - 2) / 2, 90, "#fff", -3);
    views = [V(960, 650, 1.2), V(1000, 610, 1.0, 1), V(900, 690, 1.6)];
  } else if (i === 160 || i === 161) {
    w +=
      krillin(
        t,
        i === 160 ? lerp(1700, 1150, clamp(lt / 2)) : 1150,
        760,
        Object.assign(
          {
            h: 230,
            flip: true,
            walk: lt * 8,
            walkA: i === 160 ? 1 : 0,
            expr: "happy",
          },
          i === 161 ? POSE.wave : {},
        ),
      ).svg + zap(t, 780, 870, { h: 260, expr: "shock", look: 0.8 }).svg;
    if (i === 160)
      ov += popText(1300, 260, "SEMIFINAL", lt / 2.5, 100, "#ffd21f", 4);
    views = rot4([V(960, 650, 1.2), V(1150, 650, 2.1), V(780, 650, 2.1)], i);
  } else if (i === 162) {
    const j = seg();
    w += duel(t, lt, zapC({ h: 260 }), cfn(krillin, { h: 230, flip: true }), {
      spd: 3,
      gap: 300,
      y: 870,
      air: j === 2,
    });
    if (j === 1)
      w +=
        disc(1000, 560, 90, t) +
        `<g opacity=".8">${speedLines(t, 500, 400, 900, 300, 10, "#fff", 0.6)}</g>`;
    if (j >= 3)
      w +=
        beam(760, 560, 1050, 560, t, "#ffe25a", "#fff", 40, 1) +
        beam(1250, 560, 1050, 560, t, "#ffb02a", "#fff", 40, 0);
    ov += popText(
      1500,
      230,
      `${Math.min(9, 1 + Math.floor(lt * 1.2))} MIN`,
      0.6,
      90,
      "#fff",
      0,
    );
    views = [
      V(960, 650, 1.2),
      V(820, 650, 2.2),
      V(960, 540, 1.3, 1),
      V(1050, 650, 1.8),
      V(960, 650, 1, 1),
    ];
  } else {
    const k = i === 163 ? clamp((lt - 0.5) / 1.2) : 1;
    w += `<g transform="translate(${F1(-k * 260)} ${F1(k * 120)}) rotate(${F1(-k * 80)} 700 870)">${zap(t, 700, 870, { h: 260, expr: i === 164 ? "happy" : "shock" }).svg}</g>`;
    w += `<g transform="translate(${F1(k * 260)} ${F1(k * 130)}) rotate(${F1(k * 80)} 1220 870)">${krillin(t, 1220, 870, { h: 230, flip: true, expr: i === 164 ? "happy" : "shock" }).svg}</g>`;
    if (i === 163)
      ov +=
        popText(960, 250, "RING OUT x2", (lt - 1.5) / 2, 110, "#ff6a6a", -3) +
        dust(450, 880, t, T0(163) + 1.7, 8) +
        dust(1480, 880, t, T0(163) + 1.7, 8, -1);
    if (i === 164) {
      w +=
        generic(t, 960, 640, 31, {
          h: 220,
          cap: "#ffd21f",
          aL: -2.4,
          eL: -0.6,
          aR: 2.4,
          eR: 0.6,
          expr: "worried",
        });
      ov +=
        popText(
          960,
          250,
          "BOTH LOSE",
          (t - WT(164, /lose/i)) / 2,
          110,
          "#ffd21f",
          -3,
        ) +
        popText(960, 420, "HAHAHA", (t - WT(164, /laugh/i)) / 2, 90, "#fff", 4);
    }
    if (i === 165)
      ov += popText(
        960,
        300,
        "30,000,000",
        (lt - 0.3) / 2.2,
        140,
        "#ffd21f",
        -3,
      );
    views = rot4([V(960, 690, 1.05), V(960, 700, 1.6), V(960, 650, 1.2, 1)], i);
  }
  return { w, views, hud: HU6(t, i), ov, shake: i === 162 ? 4 : 0 };
});
