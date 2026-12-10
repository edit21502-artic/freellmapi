// ===== Goku 10 years - shot list part A (s00-s13) =====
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
const S = (i, fn, o = 0.1) => shot(T0(i) - o, fn);
const SS = (ids, fn) => ids.forEach((i) => S(i, (t, lt) => fn(t, lt, i)));
const seg = () => window.SEG || 0;
const V = (cx, cy, z, m = 0, zoom = 0.05) => [cx, cy, z, m, zoom];
function zapYear(t) {
  let k = 0;
  for (let q = 0; q < TLINES.length; q++) if (TLINES[q].t0 - 0.3 <= t) k = q;
  const lab = (typeof LAB !== "undefined" && LAB[TLINES[k].sec]) || "DAY 1";
  const n = parseFloat(lab.split(" ")[1]) || 0;
  return lab.startsWith("YEAR") ? n : lab.startsWith("MONTH") ? n / 12 : 0;
}
function zapBuild(y) {
  const b = clamp(y / 10);
  return { buff: b, wide: 0.82 + 0.75 * b, armW: 0.75 + 1.45 * b, legW: 0.85 + 2.0 * b, h: 320 + 30 * b, legC: b > 0.3 ? "#1d2440" : "#0d0b12" };
}
function zap(t, x, y, o = {}) {
  if (!t && typeof window !== "undefined" && window.__T) t = window.__T;
  const yr = o.year !== undefined ? o.year : zapYear(t);
  return placed(x, y, ZAP(Object.assign(zapBuild(yr), { blink: idleBlink(t, 1), talk: talkAmt(t, "Z"), expr: "happy" }, o)));
}

// ---- power level over time ----
const PW = [
  [63, 6],
  [80, 30],
  [92, 500],
  [110, 2000],
  [130, 100000],
  [155, 5000000],
  [165, 30000000],
  [169, 50000000],
];
function power(t) {
  let p = 5;
  for (const [i, v] of PW) {
    const ts = T0(i) + 0.4;
    if (t > ts) p = t > ts + 1.2 ? v : lerp(p, v, eo((t - ts) / 1.2));
  }
  return p;
}
const popAt = (t) => {
  for (const [i] of PW) {
    const k = (t - T0(i) - 0.4) / 1.2;
    if (k > 0 && k < 1) return Math.sin(k * Math.PI);
  }
  return 0;
};
const LAB = {
  s00: "DAY 1",
  s01: "DAY 1",
  s02: "DAY 1",
  s03: "DAY 1",
  s04: "DAY 1",
  s05: "DAY 1",
  s06: "DAY 2",
  s07: "DAY 3",
  s08: "DAY 14",
  s09: "MONTH 1",
  s10: "MONTH 3",
  s11: "MONTH 3",
  s12: "YEAR 1",
  s13: "YEAR 1",
  s14: "YEAR 2",
  s15: "YEAR 2",
  s16: "YEAR 2",
  s17: "YEAR 4",
  s18: "YEAR 5",
  s19: "YEAR 6",
  s20: "YEAR 7",
  s21: "YEAR 7",
  s22: "YEAR 9",
  s23: "YEAR 10",
  s24: "YEAR 10",
  s25: "YEAR 10",
  s26: "YEAR 10",
  s27: "YEAR 10",
};
const HU6 = (t, i) => HP(LAB[TLINES[i].sec], power(t), popAt(t));
// ---- shared pieces ----
function speedBg(t, col = "#ffd25a", c2 = "#ff7a3a") {
  let s = `<rect x="-800" y="-400" width="3520" height="1840" fill="${col}"/>`;
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * 6.283 + t * 0.3;
    s += `<path d="M960 540 L${F1(960 + Math.cos(a) * 2200)} ${F1(540 + Math.sin(a) * 2200)} L${F1(960 + Math.cos(a + 0.06) * 2200)} ${F1(540 + Math.sin(a + 0.06) * 2200)}Z" fill="${c2}" opacity=".35"/>`;
  }
  return s;
}
// push-up figure (side view). ph 0 = down, 1 = up
function pushup(x, y, h, ph, o = {}) {
  const top = o.top || "#2fbfb0",
    L = h * 0.75,
    up = 0.15 + ph * 0.85;
  const hy = y - h * 0.32 * up,
    hx = x + L * 0.5;
  let s = `<ellipse cx="${F1(x)}" cy="${F1(y + 4)}" rx="${F1(h * 0.5)}" ry="${F1(h * 0.04)}" fill="#2a1230" opacity=".25"/>`;
  s += `<path d="M${F1(x - L * 0.5)} ${F1(y - 6)} L${F1(x + L * 0.15)} ${F1(hy + h * 0.06)}" stroke="${o.legC || "#0d0b12"}" stroke-width="${F1(h * 0.03 * (o.legW || 1))}" stroke-linecap="round"/>`;
  s += `<path d="M${F1(x - L * 0.05)} ${F1(hy + h * 0.1 + (1 - up) * 10)} L${F1(hx - h * 0.04)} ${F1(hy + h * 0.02)}" stroke="${top}" stroke-width="${F1(h * 0.14 * (o.wide || 1))}" stroke-linecap="round"/>`;
  const ex = hx - h * 0.02 + (1 - up) * h * 0.12,
    ey = (hy + y) / 2 + (1 - up) * h * 0.04;
  s += `<path d="M${F1(hx - h * 0.05)} ${F1(hy + h * 0.04)} L${F1(ex)} ${F1(ey)} L${F1(hx)} ${F1(y - 4)}" stroke="${o.arm || top}" stroke-width="${F1(h * 0.035 * (o.armW || 1))}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<ellipse cx="${F1(x - L * 0.52)}" cy="${F1(y - 6)}" rx="${F1(h * 0.04)}" ry="${F1(h * 0.02)}" fill="${o.shoe || "#ffd21f"}"/>`;
  const r = h * 0.15,
    cx = hx + h * 0.1,
    cy = hy - h * 0.06;
  s += `<g transform="translate(${F1(cx)} ${F1(cy)})">${o.hair ? o.hair(r) : ""}<circle r="${F1(r)}" fill="${o.skin || "url(#headG)"}"/>`;
  if (o.tuft)
    s += `<path d="M${F1(-r * 0.1)} ${F1(-r * 0.9)} l${F1(r * 0.3)} ${F1(-r * 0.45)} l${F1(-r * 0.15)} 0 l${F1(r * 0.3)} ${F1(-r * 0.5)} l${F1(-r * 0.55)} ${F1(r * 0.6)} l${F1(r * 0.2)} 0 l${F1(-r * 0.2)} ${F1(r * 0.4)}Z" fill="#ffd21f"/>`;
  const sh = o.strain;
  s += `<ellipse cx="${F1(r * 0.35)}" cy="${F1(-r * 0.05)}" rx="${F1(r * 0.2)}" ry="${F1(sh ? r * 0.06 : r * 0.26)}" fill="#fffaf0"/><ellipse cx="${F1(r * 0.75)}" cy="${F1(-r * 0.05)}" rx="${F1(r * 0.16)}" ry="${F1(sh ? r * 0.06 : r * 0.24)}" fill="#fffaf0"/>`;
  if (!sh)
    s += `<circle cx="${F1(r * 0.42)}" cy="${F1(-r * 0.02)}" r="${F1(r * 0.1)}" fill="#111"/><circle cx="${F1(r * 0.8)}" cy="${F1(-r * 0.02)}" r="${F1(r * 0.09)}" fill="#111"/>`;
  s += sh
    ? `<path d="M${F1(r * 0.3)} ${F1(r * 0.45)} q${F1(r * 0.12)} ${F1(-r * 0.12)} ${F1(r * 0.24)} 0 t${F1(r * 0.24)} 0" stroke="#fff" stroke-width="${F1(r * 0.07)}" fill="none"/><path d="M${F1(-r * 0.6)} ${F1(-r * 0.5)} q${F1(r * 0.1)} ${F1(r * 0.2)} 0 ${F1(r * 0.3)} q${F1(-r * 0.1)} ${F1(-r * 0.1)} 0 ${F1(-r * 0.3)}Z" fill="#9fdcff"/>`
    : `<path d="M${F1(r * 0.3)} ${F1(r * 0.4)} q${F1(r * 0.25)} ${F1(r * 0.25)} ${F1(r * 0.5)} 0" stroke="#fff" stroke-width="${F1(r * 0.07)}" fill="none"/>`;
  return s + `</g>`;
}
// generic duel: two fighters trading hits. A=left char fn, B=right char fn (fn(x,y,pose,extra)). k = intensity
function duel(t, lt, A, B, o = {}) {
  const ph = (lt * (o.spd || 2.2)) % 1,
    beat = Math.floor(lt * (o.spd || 2.2));
  const atk = beat % 2 === 0; // A attacks on even beats
  const gap = o.gap || 300,
    cx = o.cx || 960,
    y = o.y || 860;
  const lunge = Math.sin(ph * Math.PI) * 90;
  const ax = cx - gap / 2 + (atk ? lunge : -lunge * 0.4),
    bx = cx + gap / 2 - (atk ? -lunge * 0.4 : lunge);
  const jump = o.air ? -120 - Math.sin(lt * 2) * 40 : 0;
  let s = "";
  s += A(
    ax,
    y + jump,
    atk && ph > 0.25 && ph < 0.7
      ? beat % 4 === 0
        ? POSE.punch
        : { aR: 1.4, eR: 0.3, aL: 2.4, eL: 1.5 }
      : POSE.guard,
    !atk && ph > 0.45 && ph < 0.7 ? { tilt: -12 } : {},
  );
  s += B(
    bx,
    y + jump,
    !atk && ph > 0.25 && ph < 0.7 ? POSE.punch : POSE.guard,
    atk && ph > 0.45 && ph < 0.7 ? { tilt: 12 } : {},
  );
  if (ph > 0.45 && ph < 0.6)
    s += impact(
      atk ? bx - 70 : ax + 70,
      y + jump - 230,
      t,
      t - (ph - 0.45) / (o.spd || 2.2),
      0.8,
    );
  if (o.dust) s += dust(cx, y, t, lt - (lt % 0.45), 6);
  return s;
}
const cfn =
  (who, extra = {}) =>
  (x, y, pose, more) =>
    who(0, x, y, Object.assign({}, extra, pose, more)).svg;
const zapC =
  (extra = {}) =>
  (x, y, pose, more) =>
    zap(0, x, y, Object.assign({ expr: "angry" }, extra, pose, more)).svg;

// ================= s00 hook =================
S(0, (t, lt) => {
  let w, views, ov = "", shake = 0, flash = 0;
  if (lt < 1.9) {
    // tiny thin Zap in the city, giant POWER 5
    w = city(t) + zap(t, 960, 880, { expr: "worried", year: 0 }).svg;
    views = [V(960, 640, 1.9 - lt * 0.25, 0, 0)];
    ov += popText(960, 300, "POWER: 5", (lt - 0.15) / 2.2, 150, "#ffd21f", -3);
  } else {
    // Goku splits a mountain with one punch
    const k = lt - 1.9;
    w = canyon(t) + mesa(1050, 760, 600, 360, "#d98a5a", "#a85a3a");
    if (k > 0.5) w += `<path d="M1340 400 L1300 560 L1360 620 L1310 760" stroke="#5a3020" stroke-width="16" fill="none"/>`;
    w += aura(720, 880, 380, t, "#ffd84a", 0.9) + goku(t, lerp(560, 760, clamp(k / 0.4)), 880, Object.assign({ expr: "angry", ss: true }, k > 0.35 ? POSE.punch : POSE.guard)).svg;
    w += impact(1050, 560, t, T0(0) + 1.9 + 0.45, 1.8) + rocksFly(1150, 700, t, T0(0) + 2.35, 16);
    views = [k < 0.9 ? V(760, 600, 1.7, 0, 0) : V(960, 540, 1, 0, 0.06)];
    ov += popText(1350, 260, "GOKU", (k - 0.2) / 2, 120, "#ff9a3a", 4) + popText(1350, 400, "10 YEARS", (t - WT(0, /ten/i)) / 1.8, 100, "#fff", -3);
    shake = k > 0.45 && k < 1.2 ? 9 : 0;
    flash = flashK(t, T0(0) + 2.35) * 0.6;
  }
  return { w, views: [views[0]], hud: HP(lt < 1.9 ? "DAY 1" : "YEAR 10", lt < 1.9 ? 5 : 50000000), ov, shake, flash };
});
S(1, (t, lt) => {
  let w, views, ov = "";
  if (lt < 1.1) {
    w = gravityRoom(t, 10) + zap(t, 900, 880, { sq: 0.4, expr: "strain", year: 0 }).svg + goku(t, 1130, 880, POSE.cheer).svg;
    views = [V(1000, 720, 1.9, 0, 0.1)];
    ov += popText(900, 380, "10x GRAVITY", lt / 1.2, 90, "#ff6a6a", -4);
  } else {
    w = trainField(t, "sunset") + zap(t, 900, 820, { sit: true, expr: "sad", tear: true, year: 0, aR: 1.3, eR: 0.5 }).svg + `<g transform="translate(1080 890)"><rect x="-55" y="-70" width="110" height="90" rx="20" fill="#e0703a"/><rect x="-35" y="-90" width="70" height="30" rx="12" fill="none" stroke="#b04a2a" stroke-width="10"/></g>`;
    views = [V(960, 660, 1.9, 0, 0.08)];
    ov += popText(1250, 330, "DAY 3: QUIT?", (lt - 1.1) / 1.6, 120, "#ff6a6a", 3);
  }
  return { w, views, hud: HP(lt < 1.1 ? "YEAR 1" : "DAY 3", 5), ov };
});
S(2, (t, lt) => {
  const j = seg(),
    ts = T0(2);
  let w = city(t, "dusk", 0.6);
  const run = clamp(lt / 1.5);
  w +=
    zap(t, lerp(300, 820, run), 870, {
      run: 1,
      walk: lt * 14,
      expr: "angry",
      tuftC: "#ffe25a", year: 10,
    }).svg + aura(lerp(300, 820, run), 870, 330, t, "#ffe25a", 0.7);
  w +=
    aura(lerp(1620, 1100, run), 870, 380, t, "#ffd84a", 0.9) +
    goku(
      t,
      lerp(1620, 1100, run),
      870,
      Object.assign(
        { ss: true, run: 1, walk: lt * 14, dir: -1, flip: true, expr: "angry" },
        {},
      ),
    ).svg;
  const frz = lt > 1.5;
  let ov = "";
  if (frz)
    ov +=
      `<rect width="1920" height="1080" fill="#fff" opacity=".12"/>` +
      popText(
        960,
        330,
        "WHAT HAPPENS?",
        (t - ts - 1.6) / 3,
        140,
        "#ffd21f",
        -3,
      );
  return {
    w,
    views: [V(960, 600, 1.1), V(960, 640, 1.6), V(960, 600, 1.1, 1)],
    hud: HP("YEAR 10", 50000000),
    ov,
    flash: flashK(t, ts + 1.5) * 0.7,
    shake: frz ? 0 : 3,
  };
});
// ================= s01 the shortcut =================
SS([3, 4, 5, 6, 7, 8], (t, lt, i) => {
  const j = seg();
  let w = city(t);
  const walk = i === 3;
  const zx = walk ? 600 + lt * 40 : 760;
  const quake =
    i === 4 ? (Math.abs(Math.sin(lt * 4)) > 0.8 ? 8 : 0) : i >= 6 ? 3 : 0;
  const mon = i >= 5;
  const rise = i === 5 ? eo(lt / 2.5) : 1;
  if (mon)
    w += monster(1350, 860 + (1 - rise) * 600, 0.95, t, {
      raise: i === 8 ? eo(lt / 1.5) * 200 : 0,
      blink: idleBlink(t, 5) > 0.5,
    });
  if (i === 5)
    w += `<rect x="-800" y="-400" width="3520" height="1840" fill="#2a1a4a" opacity="${F2(0.25 * rise)}"/>`;
  const sandwich = `<g transform="rotate(-10)"><rect x="-34" y="-22" width="68" height="16" rx="6" fill="#e8b46a"/><rect x="-36" y="-8" width="72" height="8" fill="#5cc05a"/><rect x="-34" y="0" width="68" height="16" rx="6" fill="#e8b46a"/></g>`;
  const zo = {
    walk: walk ? lt * 8 : 0,
    walkA: walk ? 1 : 0,
    holdR: sandwich,
    aR: i === 7 ? 1.9 : undefined,
    eR: i === 7 ? 0.4 : undefined,
    expr: i <= 4 ? "happy" : i === 6 ? "shock" : "worried",
    look: mon ? 0.7 : 0,
    lookY: i === 6 ? -1 : 0,
  };
  w += zap(t, zx, 870 + (quake ? Math.sin(t * 60) * 3 : 0), zo).svg;
  if (i === 4)
    for (let k = 0; k < 6; k++)
      w += `<circle cx="${400 + k * 180}" cy="${F1(880 - Math.abs(Math.sin(lt * 4 + k)) * 40)}" r="10" fill="#a07a58"/>`;
  const views =
    i === 3
      ? [V(960, 540, 1), V(zx, 640, 1.7)]
      : i === 4
        ? [V(760, 650, 1.5), V(960, 540, 1)]
        : i === 5
          ? [V(760, 650, 1.6), V(1350, 300, 1.2), V(960, 500, 0.9)]
          : i === 6
            ? [V(1350, 320, 1.3), V(760, 640, 1.8)]
            : i === 7
              ? [V(760, 640, 1.8), V(1050, 520, 1)]
              : [V(1300, 380, 1.1), V(760, 640, 1.9), V(960, 520, 0.95)];
  let ov = "";
  if (i === 3)
    ov += popText(
      1300,
      260,
      "TUESDAY",
      (t - WT(3, /tuesday/i)) / 1.8,
      100,
      "#fff",
      3,
    );
  if (i === 4)
    ov +=
      popText(960, 250, "BOOM", (lt - 0.6) / 1.2, 140, "#ffd21f", -6) +
      popText(960, 420, "BOOM", (t - WT(4, /twice/i)) / 1.2, 160, "#ff7a3a", 5);
  if (i === 6)
    ov += popText(
      1300,
      200,
      "3 STORIES",
      (t - WT(6, /three/i)) / 2,
      100,
      "#ffd21f",
      4,
    );
  if (i === 7) ov += bubble(760, 330, "TAKE IT!", clamp(lt / 0.4), 52, 1);
  return { w, views, hud: HU6(t, i), ov, shake: quake };
});
// ================= s02 three seconds =================
SS([9, 10, 11, 12, 13, 14, 15, 16, 17], (t, lt, i) => {
  const j = seg();
  let w = city(t);
  const gx = 1000,
    gy = 870;
  let gp = POSE.stand,
    ge = "happy",
    mon = 1,
    mx = 1450,
    mrot = 0,
    extra = "",
    ov = "";
  if (i === 9) {
    const k = clamp(lt / 0.5);
    extra += crater(gx, gy, 380 * k);
    w += k < 1 ? "" : "";
  }
  if (i === 12) {
    gp = { aR: 2.9, eR: 0.2 };
  }
  if (i === 13) {
    gp = POSE.point;
    const k = clamp((lt - 0.5) / 1.2);
    mx = 1450 + k * 900;
    mrot = k * 60;
  }
  if (i === 14 || i === 15) {
    gp = POSE.kame;
    ge = "angry";
    extra += kiBall(gx - 95, gy - 220, 30 + lt * 8, t);
  }
  if (i === 16) {
    gp = POSE.beam;
    ge = "angry";
    const k = clamp(lt / 0.6);
    extra += beam(gx + 60, gy - 225, gx + 60 + k * 1600, gy - 300, t);
    mx = 1450 + clamp((lt - 0.5) / 2) * 1400;
    mrot = 20;
  }
  if (i === 17) {
    mon = 0;
    gp = POSE.thumb;
  }
  if (i >= 9 && i <= 11) w += crater(gx, gy + 5, 380);
  if (i >= 12 && i < 17) w += crater(gx, gy + 5, 380);
  if (mon && i !== 17)
    w += monster(mx, 870, 0.9, t, {
      fist: i === 12 ? -120 : 0,
      raise: i === 12 ? 160 : 0,
    });
  if (i === 16)
    w +=
      `<g opacity="${F2(clamp((lt - 2) / 0.5))}"><circle cx="1700" cy="150" r="12" fill="#8a3ad0"/></g>` +
      sparkle(1700, 150, t, T0(16) + 2.5, "#fff", 8, 50);
  const gj = i === 9 ? -Math.max(0, 600 * (1 - lt / 0.45)) : 0;
  w += goku(t, gx, gy + gj, Object.assign({ expr: ge }, gp)).svg + extra;
  w += zap(t, 420, 880, {
    expr: i === 17 ? "happy" : "shock",
    look: 1,
    holdR:
      i === 17
        ? `<rect x="-34" y="-20" width="68" height="34" rx="8" fill="#e8b46a"/>`
        : "",
  }).svg;
  if (i === 9)
    ov +=
      impact(gx, gy - 40, t, T0(9) + 0.45, 1.4) +
      popText(960, 250, "BOOM!", (lt - 0.45) / 1.6, 150, "#ffd21f", -5);
  if (i === 10) ov += popText(gx, 230, "WHO?!", lt / 2, 110, "#fff", 4);
  if (i === 12)
    ov +=
      impact(gx + 130, gy - 380, t, T0(12) + 0.8, 0.9) +
      popText(
        1300,
        230,
        "1 FINGER",
        (t - WT(12, /finger/)) / 2,
        110,
        "#ffd21f",
        4,
      );
  if (i === 13) ov += popText(960, 220, "1 SEC", lt / 2, 120, "#7ff6ff", -4);
  if (i === 14) ov += popText(960, 220, "2 SEC", lt / 2, 120, "#7ff6ff", 4);
  if (i === 15)
    ov += popText(
      960,
      200,
      ["KA", "ME", "HA", "ME", "HA!"]
        .slice(0, 1 + Math.floor(lt * 1.3))
        .join("-"),
      0.5,
      110,
      "#7fd8ff",
      -3,
    );
  if (i === 16) ov += popText(960, 220, "3 SEC", lt / 2, 120, "#7ff6ff", -4);
  if (i === 17)
    ov += popText(1300, 260, "STILL WARM", lt / 2.5, 90, "#ffd21f", 4);
  const views = {
    9: [V(960, 540, 1), V(gx, 650, 1.6)],
    10: [V(gx, 610, 2.0), V(gx, 680, 1.4, 1)],
    11: [V(1200, 560, 1.1), V(gx, 620, 1.9)],
    12: [V(1250, 450, 1.3), V(960, 540, 1, 1)],
    13: [V(1300, 540, 0.95), V(gx, 620, 1.8)],
    14: [V(gx - 60, 640, 2.2), V(960, 560, 1.1, 1)],
    15: [V(gx - 60, 640, 2.4), V(gx, 600, 1.5), V(960, 540, 1)],
    16: [V(1300, 450, 0.85), V(gx, 620, 1.6), V(1500, 300, 1.2)],
    17: [V(420, 650, 1.9), V(700, 560, 1.15)],
  }[i];
  return {
    w,
    views,
    hud: HU6(t, i),
    ov,
    shake: i === 16 || i === 9 ? 6 : 0,
    flash: i === 16 ? flashK(t, T0(16) + 0.1) * 0.5 : 0,
  };
});
// ================= s03 the ask =================
SS([18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30], (t, lt, i) => {
  if (i === 25) {
    // blueprint: chickens
    let w = blueprint(t);
    const n = Math.min(5, Math.floor(lt * 2.5));
    for (let k = 0; k < n; k++) w += chicken(560 + k * 200, 760, 1.3);
    w += `<text x="960" y="360" text-anchor="middle" ${FONT} font-size="120" fill="#ffd21f">POWER 5</text><text x="960" y="470" text-anchor="middle" ${FONT} font-size="64" fill="#fff">= 5 CHICKENS</text>`;
    return { w, views: [V(960, 540, 1, 0, 0.03)], hud: HU6(t, i) };
  }
  let w = city(t) + crater(1000, 875, 380);
  const gx = 1080,
    zx = 760;
  const scan = i === 23 || i === 24;
  const gp = scan
    ? { aR: 1.5, eR: 0.2, holdR: scouter(30, 0, 0.6) }
    : i === 20 || i === 28
      ? POSE.thumb
      : i === 26
        ? POSE.cheer
        : i === 30
          ? POSE.arms
          : POSE.stand;
  const ge = i === 30 ? "smug" : "happy";
  w += goku(
    t,
    gx,
    870,
    Object.assign(
      { expr: ge, flip: true, look: -0.6, tilt: i === 23 ? -10 : 0 },
      gp,
    ),
  ).svg;
  const ze =
    i === 19
      ? "shock"
      : i === 21
        ? "wow"
        : i === 22
          ? "happy"
          : i === 27
            ? "shock"
            : i === 29
              ? "worried"
              : i === 24
                ? "worried"
                : "happy";
  const zp =
    i === 22
      ? { aL: 2.6, eL: 1.8, aR: -2.6, eR: -1.8 }
      : i === 19
        ? POSE.point
        : {};
  w += zap(t, zx, 875, Object.assign({ expr: ze, look: 0.8 }, zp)).svg;
  let ov = "";
  if (scan)
    ov += popText(
      gx - 80,
      280,
      "BEEP!",
      (t - T0(23) - 1) / 1.2,
      80,
      "#7fffb0",
      4,
    );
  if (i === 24)
    ov += popText(960, 260, "POWER: 5", lt / 2.5, 130, "#ffd21f", -3);
  if (i === 22)
    ov += popText(960, 220, "TRAIN ME!", lt / 2.2, 120, "#ffd21f", -3);
  if (i === 28)
    ov +=
      popText(
        960,
        230,
        "5 A.M.",
        (t - WT(28, /five/i)) / 2,
        110,
        "#7ff6ff",
        -3,
      ) +
      popText(
        1350,
        380,
        "10 YEARS",
        (t - WT(28, /ten/i)) / 2,
        100,
        "#ffd21f",
        4,
      );
  if (i === 29)
    ov += popText(960, 250, "10 YEARS?!", lt / 2, 120, "#ff6a6a", 3);
  const views = [
    V(920, 600, 1.35),
    V(zx, 640, 2.0),
    V(gx, 600, 1.9),
    V(920, 620, 1.5, 1),
  ];
  const off = i % 4;
  return {
    w,
    views: [views[off], views[(off + 1) % 4], views[(off + 2) % 4]],
    hud: HU6(t, i),
    ov,
  };
});
// ================= s04 quick question =================
SS([31, 32], (t, lt, i) => {
  let w = blueprint(t);
  const p = clamp(lt / 3);
  w += `<rect x="360" y="520" width="1200" height="70" rx="35" fill="#1e2e6a" stroke="#7fa8ff" stroke-width="4"/><rect x="368" y="528" width="${F1(60 + p * 1100 * (0.5 + 0.5 * Math.sin(t * 3)))}" height="54" rx="27" fill="#ffd21f"/>`;
  w += `<text x="380" y="480" ${FONT} font-size="60" fill="#fff">5</text><text x="1540" y="480" text-anchor="end" ${FONT} font-size="80" fill="#ffd21f">???</text>`;
  w += `<text x="960" y="330" text-anchor="middle" ${FONT} font-size="90" fill="#fff">10 YEARS WITH GOKU =</text>`;
  if (i === 32)
    w += `<g transform="translate(960 760)"><rect x="-260" y="-70" width="520" height="140" rx="40" fill="#fff"/><path d="M-120 70 l-30 60 l90 -60Z" fill="#fff"/><text y="25" text-anchor="middle" ${FONT} font-size="64" fill="#14101f">YOUR GUESS?</text></g>`;
  return {
    w,
    views: [V(960, 540, 1, 0, 0.03), V(960, 560, 1.15, 0, 0.03)],
    hud: HU6(t, i),
  };
});
// ================= s05 day one =================
SS([33, 34, 35, 36, 37, 38, 39, 40, 41], (t, lt, i) => {
  const j = seg();
  let w = trainField(t, "dawn");
  let ov = "";
  const gpu = (x, y, h) =>
    pushup(x, y, h, 0.5 + 0.5 * Math.sin(lt * 7), {
      top: "#ff8a1c",
      shoe: "#2a56c8",
      hair: hairGoku(false), skin: SKIN, wide: 1.5, legW: 2.6, legC: "#ff8a1c",
      armW: 1.8,
    });
  if (i === 33) {
    w +=
      zap(t, 500, 880, { expr: "wow", walk: lt * 8, walkA: clamp(1 - lt / 2) })
        .svg + gpu(1200, 880, 360);
    ov +=
      popText(
        1250,
        380,
        String(900 + Math.floor(lt * 5)),
        0.6,
        100,
        "#ffd21f",
        4,
      ) + popText(400, 220, "5 A.M.", lt / 2.2, 100, "#7ff6ff", -3);
    return {
      w,
      views: [V(960, 560, 1), V(1200, 700, 1.9), V(500, 640, 1.8)],
      hud: HU6(t, i),
      ov,
    };
  }
  const tries = i <= 36 ? 0 : 1;
  const zph =
    i === 35
      ? 0.15 + 0.12 * Math.abs(Math.sin(lt * 25))
      : i === 36
        ? 0
        : i === 39
          ? clamp(0.4 * Math.abs(Math.sin(lt * 3)))
          : 0.1;
  const zd = pushup(860, 900, 330, zph, {
    tuft: true,
    strain: i === 35 || i === 39,
  });
  const gs = goku(
    t,
    1350,
    880,
    Object.assign(
      { expr: "happy", flip: true, look: -0.5 },
      i === 38 || i === 41 ? POSE.cheer : i === 34 ? POSE.point : POSE.stand,
    ),
  );
  w += zd + gs.svg;
  if (i === 35)
    for (let k = 0; k < 3; k++)
      w += `<path d="M${780 + k * 40} 760 q10 -20 0 -40" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>`;
  if (i === 36) ov += popText(860, 380, "SPLAT", lt / 1.5, 100, "#fff", -6);
  if (i === 37)
    ov += bubble(
      760,
      420,
      "GRAVITY IS EXTRA STRONG TODAY",
      clamp(lt / 0.4),
      40,
      1,
    );
  if (i === 39)
    ov +=
      popText(
        1450,
        250,
        `TRIES: ${Math.min(40, Math.floor(lt * 12))}`,
        0.6,
        80,
        "#fff",
        0,
      ) + popText(1450, 360, "PUSH-UPS: 0", 0.6, 80, "#ff6a6a", 0);
  if (i === 34)
    ov += popText(
      1350,
      280,
      "10 PUSH-UPS",
      (t - WT(34, /ten/i)) / 2,
      90,
      "#ffd21f",
      4,
    );
  if (i === 41) ov += popText(960, 220, "AGAIN!", lt / 2, 130, "#ffd21f", -4);
  const views =
    i === 38 || i === 41
      ? [V(1350, 600, 1.9), V(1100, 600, 1.2, 1)]
      : [
          V(1100, 600, 1.1),
          V(860, 760, 2.2),
          V(1350, 600, 1.8),
          V(1050, 640, 1.4, 1),
        ];
  return {
    w,
    views: i % 2 ? views : views.slice(1).concat(views[0]),
    hud: HU6(t, i),
    ov,
  };
});
// ================= s06 day two =================
SS([42, 43, 44, 45, 46, 47, 48], (t, lt, i) => {
  let w,
    ov = "",
    views;
  if (i === 42 || i === 43) {
    w =
      trainField(t, "day") +
      goku(
        t,
        1250,
        870,
        Object.assign(
          { flip: true, expr: "happy" },
          i === 42 ? POSE.hold : POSE.point,
        ),
      ).svg;
    const z = zap(t, 750, 870 + (i === 43 ? 0 : 0), {
      load: i === 42 ? clamp(lt / 2) : 1,
      sq: i === 42 ? 1 - 0.25 * clamp(lt / 2) : 0.8,
      expr: "strain",
    });
    w += z.svg + shell(680, 700, i === 42 ? 0.9 : 0.9);
    if (i === 42)
      ov += popText(
        700,
        300,
        "40 LB",
        (t - WT(42, /forty/i)) / 2,
        110,
        "#ffd21f",
        -4,
      );
    if (i === 43)
      ov += popText(
        960,
        230,
        "EVEN ASLEEP",
        (t - WT(43, /sleep/i)) / 2,
        100,
        "#fff",
        3,
      );
    views = [V(960, 600, 1.15), V(720, 640, 1.9), V(1250, 600, 1.8)];
  } else if (i === 44) {
    w =
      trainField(t, "day") +
      `<path d="M-800 860 L2720 360 V1440 H-800Z" fill="#7cb86a"/>`;
    const gx = 400 + lt * 260;
    w +=
      goku(t, gx + 500, 860 - (gx + 500 - 400) * 0.14, {
        run: 1,
        walk: lt * 16,
        expr: "happy",
      }).svg +
      `<circle cx="${F1(gx + 380)}" cy="${F1(830 - (gx + 380 - 400) * 0.14)}" r="40" fill="#e8d0a8" opacity=".6"/>`;
    w +=
      zap(t, gx, 860 - (gx - 400) * 0.14, {
        run: 1,
        walk: lt * 12,
        expr: "strain",
      }).svg + shell(gx - 60, 690 - (gx - 400) * 0.14, 0.7);
    views = [
      V(gx + 250, 700 - (gx - 400) * 0.14, 1.1),
      V(gx, 640 - (gx - 400) * 0.14, 1.9),
    ];
  } else if (i === 45) {
    w = trainField(t, i === 45 && seg() > 1 ? "sunset" : "day");
    const j = seg();
    if (j === 0) {
      w +=
        zap(t, 900, 880, { walk: lt * 6, walkA: 0.5, expr: "strain", load: 1 })
          .svg + shell(830, 720, 0.8);
      ov += popText(960, 220, "NOON", 0.6, 100, "#fff", 0);
    } else if (j === 1) {
      w +=
        pushup(900, 900, 330, 0, { tuft: true, strain: true }) +
        shell(870, 780, 0.7);
      ov += popText(960, 220, "2 P.M.", 0.6, 100, "#fff", 0);
    } else {
      w +=
        `<ellipse cx="960" cy="860" rx="200" ry="110" fill="#3a8a3a"/><ellipse cx="900" cy="820" rx="120" ry="80" fill="#4aa04a"/>` +
        `<g transform="translate(1040 790)">${placed(0, 0, ZAP({ h: 200, blink: 1, expr: "happy", noShadow: true })).svg}</g>`;
      ov +=
        popText(960, 220, "SUNSET", 0.6, 100, "#ffd21f", 0) +
        popText(1150, 640, "Zzz", (lt % 1.2) / 1.2, 70, "#fff", 0);
    }
    views = [V(900, 640, 1.5), V(900, 760, 2.0), V(960, 640, 1.3)];
  } else {
    w = trainField(t, "sunset");
    const gx = i === 46 ? 500 + lt * 120 : 960;
    w += goku(t, gx, 870, {
      walk: lt * 7,
      walkA: i === 46 ? 1 : 0,
      aR: 3.0,
      eR: 0.6,
      flip: false,
      expr: "happy",
    }).svg;
    w +=
      `<g transform="translate(${gx + 60} 520) rotate(80)">${placed(0, 0, ZAP({ h: 260, expr: i === 47 ? "worried" : "happy", blink: i === 46 ? 1 : 0, noShadow: true, talk: talkAmt(t, "Z") })).svg}</g>` +
      shell(gx - 20, 470, 0.55);
    if (i === 48)
      ov += popText(
        960,
        230,
        "TWICE!",
        (t - WT(48, /twice/i)) / 2,
        130,
        "#ffd21f",
        -3,
      );
    views = [V(gx, 560, 1.4), V(gx + 40, 520, 2.0), V(960, 540, 1, 1)];
  }
  return { w, views, hud: HU6(t, i), ov };
});
// ================= s07 day three =================
SS([49, 50, 51, 52, 53, 54, 55, 56, 57, 58], (t, lt, i) => {
  let w = trainField(t, "sunset");
  w += `<path d="M640 880 Q700 760 860 770 Q980 780 1000 880Z" fill="#b8805a"/>`;
  const sitZ = (o) =>
    zap(t, 820, 800, Object.assign({ sit: true, dir: 1 }, o)).svg;
  const bag = (x, y, open) =>
    `<g transform="translate(${x} ${y})"><rect x="-55" y="-70" width="110" height="90" rx="20" fill="#e0703a"/><rect x="-35" y="-90" width="70" height="30" rx="12" fill="none" stroke="#b04a2a" stroke-width="10"/>${open ? `<rect x="-50" y="-70" width="100" height="20" fill="#7a3a1a"/>` : ""}</g>`;
  let ov = "",
    views;
  const goku_in = i >= 52;
  if (i === 49) {
    w += sitZ({ expr: "sad", tear: true });
    ov += popText(
      960,
      240,
      "OUCH",
      (t - WT(49, /hurts/i, 1)) / 1.5,
      110,
      "#ff6a6a",
      4,
    );
    views = [V(820, 620, 2.0), V(960, 560, 1.1)];
  } else if (i === 50 || i === 51) {
    w += sitZ({ expr: "sad", aR: 1.2, eR: 0.6 }) + bag(980, 890, false);
    if (i === 51)
      ov += popText(960, 240, "THE MOMENT", lt / 2.5, 100, "#ffd21f", -3);
    views = [V(900, 640, 1.6), V(960, 560, 1.05), V(980, 760, 2.4)];
  } else {
    w += bag(640, 890, i >= 57);
    w += sitZ({
      expr: i === 54 ? "shock" : i >= 57 ? "happy" : "sad",
      look: 1,
      talk: talkAmt(t, "Z"),
    });
    const nRice = i === 52 ? Math.min(13, 1 + Math.floor(lt * 2.5)) : 13;
    w += goku(
      t,
      1080,
      800,
      Object.assign(
        { sit: true, flip: true, look: -0.6, expr: "happy" },
        i === 52 ? { aR: 2.4, eR: 1.4, holdR: riceBall(0, -10, 0.8) } : {},
      ),
    ).svg;
    for (let k = 0; k < (i === 52 ? nRice - 1 : 0); k++)
      w += riceBall(1250 + (k % 4) * 40, 880 - Math.floor(k / 4) * 40, 0.7);
    if (i === 52)
      ov += popText(1350, 260, `RICE BALLS: ${nRice}`, 0.6, 80, "#fff", 3);
    if (i === 53) {
      // flashback panel: tiny kid goku knocked over
      const p = clamp(lt / 0.5);
      ov += `<g transform="translate(1400 380) scale(${F2(back(p))})"><rect x="-300" y="-220" width="600" height="440" rx="30" fill="#ffe8c8" stroke="#fff" stroke-width="10"/><g transform="translate(-60 170) rotate(${F1(-70 * clamp((lt - 0.8) / 0.4))})">${placed(0, 0, GOKU({ h: 200, wide: 1, armW: 1, expr: "worried", noShadow: true })).svg}</g>${placed(150, 170, BROCK({ h: 300, expr: "smug" })).svg}<text x="0" y="-170" text-anchor="middle" ${FONT} font-size="44" fill="#a0502a">LITTLE GOKU</text></g>`;
    }
    if (i === 55)
      ov += popText(960, 240, "LEARN 1 THING", lt / 2.5, 100, "#ffd21f", -3);
    if (i === 56)
      ov += popText(
        960,
        230,
        "GET UP 1 MORE TIME",
        (t - WT(56, /getting/i)) / 3,
        90,
        "#ffd21f",
        -2,
      );
    if (i === 58) ov += sparkle(640, 800, t, T0(58) + 0.5, "#ffe680", 10, 90);
    views =
      i === 53
        ? [V(960, 540, 1, 0, 0.02)]
        : i === 56
          ? [V(1080, 600, 2.1), V(950, 620, 1.4), V(820, 620, 2.1)]
          : [
              V(950, 640, 1.4),
              V(820, 620, 2.1),
              V(1080, 600, 2.0),
              V(950, 640, 1.2, 1),
            ];
  }
  return { w, views, hud: HU6(t, i), ov };
});
// ================= s08 one push-up =================
SS([59, 60, 61, 62, 63, 64], (t, lt, i) => {
  let w = trainField(t, "dawn"),
    ov = "",
    views;
  if (i <= 61) {
    const ph =
      i === 59
        ? 0
        : i === 60
          ? 0.15 + 0.1 * Math.abs(Math.sin(lt * 22))
          : clamp(lt / 1.6);
    w +=
      pushup(900, 900, 340, ph, { tuft: true, strain: i !== 61 || lt < 1.6 }) +
      goku(t, 1350, 880, {
        flip: true,
        look: -0.6,
        expr: i === 61 ? "wow" : "happy",
        aL: 2.2,
        eL: 1.6,
        aR: -2.2,
        eR: -1.6,
      }).svg;
    if (i === 59) ov += popText(960, 230, "DAY 14", lt / 2, 120, "#7ff6ff", -3);
    if (i === 61)
      ov += popText(
        900,
        330,
        "1 PUSH-UP!",
        (lt - 1.6) / 2.2,
        130,
        "#ffd21f",
        -4,
      );
    views =
      i === 61
        ? [V(900, 760, 2.4), V(1000, 640, 1.4)]
        : [V(900, 760, 2.3), V(1050, 640, 1.3, 1), V(1350, 600, 1.9)];
  } else {
    const spin = lt * 400;
    w += `<g transform="translate(960 860) rotate(${F1(Math.sin(lt * 3) * 6)})">${goku(t, 0, 0, Object.assign({ expr: "wow" }, POSE.cheer)).svg}</g>`;
    w += `<g transform="translate(${F1(960 + Math.cos(lt * 6) * 140)} ${F1(480 + Math.sin(lt * 6) * 30)}) rotate(${F1(spin)})">${placed(0, 120, ZAP({ h: 240, expr: "wow", noShadow: true })).svg}</g>`;
    for (let k = 0; k < 24; k++) {
      const ph = (lt * 0.5 + rnd(k)) % 1;
      w += `<rect x="${F1(rnd(k + 5) * 1600 + 160)}" y="${F1(ph * 900 - 100)}" width="18" height="10" fill="${["#ff6a6a", "#ffd21f", "#7ff6ff", "#9aff7a"][k % 4]}" transform="rotate(${F1(ph * 700 + k * 30)} ${F1(rnd(k + 5) * 1600 + 160)} ${F1(ph * 900 - 100)})"/>`;
    }
    if (i === 63)
      ov += popText(960, 230, "WORLD CHAMPION?!", lt / 2.5, 90, "#ffd21f", -3);
    if (i === 64)
      ov += popText(1400, 300, "+1", (lt - 0.3) / 2, 160, "#7dff8a", 6);
    views = [V(960, 560, 1.2), V(960, 500, 1.8), V(960, 540, 1, 1)];
  }
  return { w, views, hud: HU6(t, i), ov };
});
// ================= s09 krillin =================
SS([65, 66, 67, 68, 69, 70, 71, 72, 73], (t, lt, i) => {
  let w = trainField(t, "day"),
    ov = "",
    views;
  const kx = i === 65 ? lerp(1700, 1250, clamp(lt / 3)) : 1250;
  if (i === 70) {
    // flick -> zap flies into lake
    w += `<ellipse cx="300" cy="930" rx="380" ry="70" fill="#5ab0e0"/>`;
    const k = clamp((lt - 0.8) / 1.2);
    const zx = lerp(950, 300, k),
      zy = 880 - Math.sin(k * Math.PI) * 400;
    w += krillin(
      t,
      1080,
      880,
      Object.assign(
        { flip: true, expr: "happy" },
        lt > 0.6 ? POSE.point : POSE.stand,
      ),
    ).svg;
    if (k < 1)
      w += `<g transform="translate(${F1(zx)} ${F1(zy)}) rotate(${F1(-k * 720)})">${placed(0, 0, ZAP({ h: 300, expr: "shock", noShadow: true })).svg}</g>`;
    else {
      for (let q = 0; q < 10; q++)
        w += `<circle cx="${F1(300 + Math.cos(q) * (40 + (lt - 2) * 200))}" cy="${F1(900 - Math.abs(Math.sin(q * 3)) * 160 * clamp(1 - (lt - 2) / 1.2))}" r="16" fill="#bfe8ff"/>`;
    }
    ov +=
      impact(1000, 600, t, T0(70) + 0.8, 0.7) +
      popText(600, 260, "60 FEET", (lt - 1) / 2, 110, "#ffd21f", -4) +
      (k >= 1
        ? popText(300, 640, "SPLASH!", (lt - 2) / 1.5, 100, "#7fd8ff", 5)
        : "");
    views = [V(700, 600, 0.95), V(950, 620, 1.7), V(400, 700, 1.4)];
  } else if (i === 72 || i === 73) {
    w += mesa(1300, 780, 700, 460, "#9aa0b8", "#7a8098");
    const cut = i === 73 ? 1 : clamp((lt - 1.2) / 0.8);
    w +=
      krillin(
        t,
        700,
        880,
        Object.assign({ expr: "happy" }, { aR: 3.0, eR: 0.1 }),
      ).svg +
      disc(
        i === 72 && lt < 1.2 ? 760 : lerp(760, 1700, clamp((lt - 1.2) / 0.8)),
        i === 72 && lt < 1.2 ? 520 : 420,
        110,
        t,
      );
    if (cut >= 1)
      w += `<path d="M1384 320 L2000 320 L1960 380 L1390 400Z" fill="#9aa0b8" transform="translate(${F1(clamp((lt - (i === 72 ? 2 : -1)) / 1.5) * 400)} ${F1(clamp((lt - (i === 72 ? 2 : -1)) / 1.5) * 500)}) rotate(${F1(clamp((lt - 2) / 1.5) * 20)} 1700 360)"/>`;
    w += zap(t, 450, 880, { expr: "shock", look: 1, tear: false }).svg;
    if (i === 72)
      ov += popText(
        960,
        220,
        "DESTRUCTO DISC",
        (lt - 0.8) / 2.5,
        100,
        "#ffd21f",
        -3,
      );
    if (i === 73)
      ov += bubble(700, 400, "DON'T TRY AT HOME", clamp(lt / 0.4), 44, 1);
    views = [V(1000, 560, 0.95), V(700, 620, 1.8), V(1500, 420, 1.2)];
  } else {
    w += krillin(
      t,
      kx,
      880,
      Object.assign(
        {
          flip: true,
          walk: i === 65 ? lt * 8 : 0,
          walkA: i === 65 ? 1 : 0,
          expr: "happy",
          look: -0.5,
          holdL:
            i <= 66
              ? `<rect x="-30" y="-20" width="60" height="70" rx="10" fill="#ffb02a"/>`
              : "",
        },
        i === 66 ? POSE.wave : i === 68 ? POSE.thumb : {},
      ),
    ).svg;
    w += zap(t, 820, 880, {
      expr: i === 68 ? "worried" : "happy",
      look: 0.7,
    }).svg;
    if (i === 65)
      ov += popText(
        kx,
        360,
        "6 DOTS",
        (t - WT(65, /six/i)) / 2,
        80,
        "#ffd21f",
        4,
      );
    if (i === 68)
      ov +=
        popText(
          1250,
          280,
          "STRONGEST HUMAN",
          (t - WT(68, /strongest/i)) / 2.5,
          80,
          "#ffd21f",
          3,
        ) +
        popText(
          1250,
          420,
          "= SNACK",
          (t - WT(68, /snack/i)) / 2,
          90,
          "#ff6a6a",
          -3,
        );
    if (i === 69)
      ov += popText(960, 240, "A LIGHT ONE", lt / 2.2, 100, "#fff", -3);
    views = [
      V(1030, 600, 1.3),
      V(kx, 640, 2.0),
      V(820, 640, 2.0),
      V(1030, 620, 1.4, 1),
    ];
    const o = i % 4;
    views.push(views.shift());
    if (o) views.reverse();
  }
  return { w, views, hud: HU6(t, i), ov };
});
// ================= s10 energy =================
SS([74, 75, 76, 77, 78, 79, 80], (t, lt, i) => {
  let w = trainField(t, "day");
  w += `<rect x="1500" y="200" width="160" height="600" fill="#9adcff" opacity=".8"/><path d="M1460 200 h240 v40 h-240Z" fill="#9aa0b8"/>`;
  for (let k = 0; k < 6; k++)
    w += `<rect x="${1510 + k * 25}" y="${F1(200 + ((t * 300 + k * 90) % 600))}" width="8" height="60" fill="#fff" opacity=".6"/>`;
  w += `<path d="M560 900 Q600 780 760 780 Q900 780 940 900Z" fill="#9aa0b8"/>`;
  const spark = i >= 77 ? (i === 77 ? clamp((lt - 1.5) / 1.5) : 1) : 0;
  const z = zap(
    t,
    750,
    800,
    Object.assign(
      {
        sit: true,
        blink: i === 76 || (i === 77 && lt < 1.5) ? 1 : 0,
        expr: i === 78 ? "wow" : "happy",
      },
      POSE.meditate,
    ),
  );
  w += z.svg;
  if (i <= 76)
    w += goku(
      t,
      1150,
      880,
      Object.assign(
        { flip: true, expr: "happy" },
        i === 75 ? POSE.meditate : POSE.stand,
      ),
    ).svg;
  else
    w += goku(
      t,
      1150,
      880,
      Object.assign(
        { flip: true, expr: "wow" },
        i === 79 ? POSE.thumb : POSE.stand,
      ),
    ).svg;
  if (spark > 0)
    w +=
      `<circle cx="750" cy="${F1(640 - spark * 40)}" r="${F1(6 + spark * 18)}" fill="#ffe25a" filter="url(#glowS)"/><circle cx="750" cy="${F1(640 - spark * 40)}" r="${F1(40 * spark)}" fill="#ffe25a" opacity=".25"/>` +
      (i >= 80 ? aura(750, 800, 320, t, "#ffe25a", 0.5) : "");
  let ov = "";
  if (i === 74)
    ov += popText(
      960,
      230,
      "BREATHING",
      (t - WT(74, /breathing/i)) / 2,
      110,
      "#7ff6ff",
      -3,
    );
  if (i === 76)
    ov += popText(
      760,
      400,
      "GRRRUMBLE",
      (t - WT(76, /stomach/i)) / 1.5,
      70,
      "#fff",
      6,
    );
  if (i === 80)
    ov += `<g transform="translate(1450 330)"><rect x="-230" y="-120" width="460" height="240" rx="30" fill="#0f1d4a" opacity=".9"/>${pony(0, 90, 0.9)}<text y="-60" text-anchor="middle" ${FONT} font-size="44" fill="#ffd21f">30 &lt; 1 PONY</text></g>`;
  const views = [
    V(950, 600, 1.2),
    V(750, 600, 2.2),
    V(1150, 600, 1.9),
    V(750, 640, 1.5, 1),
  ];
  return {
    w,
    views: i % 2 ? views : [views[1], views[2], views[0]],
    hud: HU6(t, i),
    ov,
  };
});
// ================= s11 quick question two =================
SS([81, 82], (t, lt, i) => {
  let w = blueprint(t);
  const cards = [
    ["BEAM", "#7fd8ff"],
    ["FLYING", "#ffd21f"],
    ["13 RICE BALLS", "#ff9ab8"],
  ];
  cards.forEach(([txt, col], k) => {
    const p = back(clamp((lt - k * 0.5) / 0.4));
    w += `<g transform="translate(${480 + k * 480} 560) scale(${F2(p)})"><rect x="-200" y="-150" width="400" height="300" rx="34" fill="#1e2e6a" stroke="${col}" stroke-width="8"/>${k === 0 ? `<rect x="-140" y="-40" width="280" height="40" rx="20" fill="${col}"/>` : k === 1 ? cloud(0, -20, 0.6) : riceBall(0, -20, 1.6)}<text y="110" text-anchor="middle" ${FONT} font-size="${txt.length > 8 ? 38 : 54}" fill="#fff">${txt}</text></g>`;
  });
  w += `<text x="960" y="250" text-anchor="middle" ${FONT} font-size="80" fill="#fff">ONE MOVE?</text>`;
  return {
    w,
    views: [
      V(960, 540, 1, 0, 0.03),
      V(480, 540, 1.6, 0, 0.03),
      V(1440, 540, 1.6, 0, 0.03),
    ],
    hud: HU6(t, i),
  };
});
// ================= s12 gravity =================
SS([83, 84, 85, 86, 87, 88, 89, 90, 91, 92], (t, lt, i) => {
  let w,
    ov = "",
    views;
  if (i <= 84) {
    w =
      trainField(t, "day") +
      capsuleShip(1250, 840, 1) +
      zap(t, 560, 880, { expr: "wow", look: 1 }).svg +
      goku(
        t,
        820,
        880,
        Object.assign({ expr: "happy" }, i === 84 ? POSE.point : POSE.stand),
      ).svg;
    if (i === 84)
      ov += popText(
        1250,
        330,
        "GRAVITY ROOM",
        (t - WT(84, /gravity/i)) / 2.5,
        100,
        "#ffd21f",
        3,
      );
    views = [V(960, 560, 1), V(1250, 560, 1.5), V(700, 620, 1.7)];
  } else if (i === 88) {
    w = blueprint(t);
    w += `<g transform="translate(560 640)">${placed(0, 0, ZAP({ h: 260, expr: "happy" })).svg}<text y="80" text-anchor="middle" ${FONT} font-size="56" fill="#fff">80 LB</text></g><text x="960" y="560" text-anchor="middle" ${FONT} font-size="120" fill="#ffd21f">→</text><g transform="translate(1360 640)">${placed(0, 0, ZAP({ h: 260, sq: 0.4, expr: "strain" })).svg}<text y="80" text-anchor="middle" ${FONT} font-size="56" fill="#ff6a6a">800 LB</text></g>`;
    w += `<text x="960" y="300" text-anchor="middle" ${FONT} font-size="80" fill="#fff">10x GRAVITY</text>`;
    if (lt > 3)
      w += `<rect x="-800" y="-400" width="3520" height="1840" fill="#0f1d4a" opacity=".9"/><text x="960" y="520" text-anchor="middle" ${FONT} font-size="90" fill="#fff">FIGHTER PILOTS</text><text x="960" y="660" text-anchor="middle" ${FONT} font-size="120" fill="#ff6a6a">PASS OUT AT ~9G</text>`;
    views = [V(960, 540, 1, 0, 0.03)];
  } else {
    const g =
      i === 85
        ? lerp(1, 10, clamp(lt / 2))
        : i <= 88
          ? 10
          : i === 89 || i === 90
            ? 100
            : 15;
    w = gravityRoom(t, g);
    const flat =
      i === 86 || i === 87
        ? 0.32
        : i === 85
          ? 1 - 0.68 * clamp((lt - 1.5) / 0.3)
          : i === 90
            ? 0.32
            : i === 91
              ? 0.4 + 0.6 * clamp(lt / 4)
              : 1;
    w += zap(t, 760, 880, {
      sq: flat,
      expr: flat < 0.5 ? "strain" : i === 92 ? "happy" : "worried",
      walk: i === 91 ? lt * 5 : 0,
      walkA: i === 91 ? clamp((lt - 2) / 1) : 0,
    }).svg;
    if (i >= 89 && i <= 90) {
      const jj = Math.abs(Math.sin(lt * 5));
      w += goku(
        t,
        1200,
        880 - jj * 140,
        Object.assign({ expr: "happy" }, jj > 0.5 ? POSE.cheer : POSE.stand),
      ).svg;
    } else
      w += goku(
        t,
        1200,
        880,
        Object.assign(
          { expr: "happy", flip: true },
          i === 85 ? POSE.point : POSE.arms,
        ),
      ).svg;
    if (i === 86)
      ov += popText(760, 420, "PANCAKE", lt / 2, 100, "#ffd21f", -4);
    if (i === 89)
      ov += popText(
        1250,
        260,
        "100x!",
        (t - WT(89, /hundred/i)) / 2,
        140,
        "#ff6a6a",
        4,
      );
    if (i === 90)
      ov += bubble(760, 540, "I CAN'T FEEL MY FACE", clamp(lt / 0.4), 40, 1);
    if (i === 91)
      ov += popText(960, 230, "3 WEEKS", lt / 2.5, 100, "#7ff6ff", -3);
    views = [
      V(960, 560, 1),
      V(760, 760, 2.2),
      V(1620, 380, 1.8),
      V(1200, 600, 1.8),
      V(960, 600, 1.2, 1),
    ];
    const o = i % 5;
    views = views.slice(o).concat(views.slice(0, o));
  }
  return {
    w,
    views,
    hud: HU6(t, i),
    ov,
    shake: i === 85 && lt > 1.5 && lt < 1.9 ? 10 : 0,
  };
});
// ================= s13 vegeta =================
SS([93, 94, 95, 96, 97, 98, 99, 100, 101], (t, lt, i) => {
  const g = i === 97 ? 150 : 15;
  let w = gravityRoom(t, g),
    ov = "",
    views;
  if (i === 93) {
    const d = clamp(lt / 1.2);
    w += `<rect x="1580" y="300" width="${F1(260 * (1 - d))}" height="580" fill="#c4c9da"/><rect x="1580" y="300" width="260" height="580" fill="#fff" opacity="${F2(0.4 * d)}"/>`;
    w += vegeta(t, 1710, 880, Object.assign({ flip: true }, POSE.arms)).svg;
    w +=
      zap(t, 700, 880, { expr: "shock", look: 1 }).svg +
      goku(t, 1000, 880, { expr: "happy", look: 1 }).svg;
    views = [V(1710, 600, 2.0), V(1200, 600, 1.05), V(1710, 520, 2.6)];
  } else if (i === 97 || i === 98) {
    w += pushup(1100, 900, 340, 0.5 + 0.5 * Math.sin(lt * 8), {
      top: "#2a4fc0",
      shoe: "#f6f3ea",
      hair: hairVeg, skin: SKIN, wide: 1.4, legW: 2.4, legC: "#2a4fc0",
      armW: 1.5,
    });
    w += zap(t, 600, 880, { sq: 0.85, expr: "shock" }).svg;
    if (i === 97)
      ov +=
        popText(
          1600,
          250,
          "150x",
          (t - WT(97, /hundred/i)) / 2,
          130,
          "#ff6a6a",
          4,
        ) +
        popText(
          1100,
          520,
          "THUMBS",
          (t - WT(97, /thumbs/i)) / 2,
          90,
          "#ffd21f",
          -3,
        );
    else
      w =
        w.replace(
          pushup(1100, 900, 340, 0.5 + 0.5 * Math.sin(lt * 8), {
            top: "#2a4fc0",
            shoe: "#f6f3ea",
            hair: hairVeg, skin: SKIN, wide: 1.4, legW: 2.4, legC: "#2a4fc0",
            armW: 1.5,
          }),
          "",
        ) + vegeta(t, 1200, 880, Object.assign({ flip: true }, POSE.point)).svg;
    views = [V(1100, 700, 1.9), V(960, 600, 1.1), V(1620, 380, 1.7)];
  } else {
    w += vegeta(
      t,
      1350,
      880,
      Object.assign({ flip: true }, i === 96 ? POSE.point : POSE.arms),
    ).svg;
    w += zap(t, 650, 880, {
      expr: i === 100 ? "worried" : "shock",
      look: 1,
    }).svg;
    w += goku(
      t,
      950,
      880,
      Object.assign(
        { expr: "happy", look: i === 95 ? 1 : 0 },
        i === 95 ? POSE.wave : i === 101 ? POSE.thumb : {},
      ),
    ).svg;
    if (i === 94)
      ov += popText(
        1350,
        260,
        "INSECT",
        (t - WT(94, /insect/i)) / 2,
        120,
        "#ff6a6a",
        4,
      );
    if (i === 96)
      ov += popText(
        960,
        230,
        "A JOKE",
        (t - WT(96, /joke/i)) / 2,
        110,
        "#ff6a6a",
        -3,
      );
    if (i === 99)
      ov += popText(
        1350,
        280,
        "PROUDEST MAN",
        (t - WT(99, /proudest/i)) / 2.5,
        90,
        "#ffd21f",
        3,
      );
    if (i === 101)
      ov += popText(
        960,
        260,
        "REALLY DEEP DOWN",
        (t - WT(101, /really/i)) / 2.5,
        90,
        "#fff",
        -3,
      );
    views = [
      V(1000, 600, 1.15),
      V(1350, 600, 2.0),
      V(650, 640, 2.0),
      V(950, 620, 1.9),
      V(1000, 600, 1.3, 1),
    ];
    const o = i % 5;
    views = views.slice(o).concat(views.slice(0, o));
  }
  return { w, views, hud: HU6(t, i), ov };
});
