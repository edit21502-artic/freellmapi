// ===== Last Man shot list (part A: lines 0-25) =====
const T0 = (i) => TLINES[i].t0, T1 = (i) => TLINES[i].t1;
const WT = (i, re, n = 0) => { let c = 0; for (const w of TLINES[i].words) if (re.test(w[0])) { if (c === n) return TLINES[i].t0 + w[1]; c++; } return TLINES[i].t0; };
const every = (a, b, p, off = 0) => { const r = []; for (let x = a + off; x < b; x += p) r.push(x); return r; };
const SH = [];
const shot = (a, fn) => SH.push({ a, fn });
const S = (i, fn, o = 0.1) => shot(T0(i) - o, fn);
function zap(t, x, y, o = {}) {
  return placed(x, y, ZAP(Object.assign({ h: 330, blink: idleBlink(t, 1), talk: talkAmt(t, "Z"), expr: "happy" }, o)));
}
// women only after "bam"
const FL = (t, x, y, seed, p = {}) => generic(t, x, y, seed, Object.assign({ dress: true, cap: undefined, hairShort: undefined, pigtails: seed % 2 ? true : undefined, bun: seed % 2 ? undefined : true }, p));
const navyBg = (t) => { let s = `<rect x="-600" y="-300" width="3120" height="1700" fill="#0f1d4a"/>`; for (let i = -6; i < 32; i++) s += `<rect x="${i * 100}" y="-300" width="2" height="1700" fill="#2b4aa0" opacity=".35"/>`; for (let j = -3; j < 14; j++) s += `<rect x="-600" y="${j * 100}" width="3120" height="2" fill="#2b4aa0" opacity=".35"/>`; return s; };
const K = (s) => s.toUpperCase();
function flashK(t, ts, d = 0.35) { const k = (t - ts) / d; return k < 0 || k > 1 ? 0 : 1 - k; }
function emptyShoes(x, y, s = 1) { return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><ellipse cx="-24" cy="-6" rx="30" ry="14" fill="#6a4a3a"/><ellipse cx="26" cy="-4" rx="30" ry="14" fill="#6a4a3a" transform="rotate(8 26 -4)"/><ellipse cx="-24" cy="-10" rx="18" ry="6" fill="#8a6a58"/><ellipse cx="26" cy="-8" rx="18" ry="6" fill="#8a6a58" transform="rotate(8 26 -8)"/></g>`; }
function poof(x, y, t, ts, s = 1) { const k = (t - ts) / 0.8; if (k < 0 || k > 1) return ""; let o = `<g opacity="${F2(1 - k)}">`; for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28, r = (30 + k * 120) * s; o += `<circle cx="${f(x + Math.cos(a) * r)}" cy="${f(y + Math.sin(a) * r * 0.8)}" r="${f((30 + rnd(i) * 30) * (1 - k * 0.4) * s)}" fill="#fff"/>`; } return o + `</g>`; }
function mower(x, y, t, roll = 0) { return `<g transform="translate(${f(x)} ${f(y)})"><rect x="-70" y="-60" width="140" height="46" rx="12" fill="#e04a4a"/><rect x="-60" y="-70" width="60" height="14" rx="6" fill="#b83030"/><path d="M60 -50 L130 -130" stroke="#333" stroke-width="10" stroke-linecap="round"/><circle cx="-40" cy="-14" r="18" fill="#222"/><circle cx="46" cy="-14" r="18" fill="#222"/></g>`; }
function phoneBurst(x, y, t, ts) { const k = (t - ts) / 0.5; if (k < 0 || k > 1) return ""; return `<g opacity="${F2(1 - k)}"><circle cx="${f(x)}" cy="${f(y)}" r="${f(12 + k * 50)}" fill="#fffbe0"/></g>`; }
function globe(cx, cy, r, t) { let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#2b6fd6"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#shadeL)" opacity=".3"/>`; s += `<path d="M${cx - r * 0.5} ${cy - r * 0.6} q${r * 0.3} ${-r * 0.1} ${r * 0.4} ${r * 0.2} q${-r * 0.1} ${r * 0.4} ${-r * 0.35} ${r * 0.3}Z M${cx + r * 0.1} ${cy + r * 0.1} q${r * 0.4} ${-r * 0.1} ${r * 0.5} ${r * 0.3} q${-r * 0.2} ${r * 0.4} ${-r * 0.5} ${r * 0.2}Z" fill="#6fd36f"/>`; for (let k = -2; k <= 2; k++) s += `<ellipse cx="${cx}" cy="${cy}" rx="${r * Math.abs(Math.cos(k * 0.5 + t * 0.5)) }" ry="${r}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>`; return s; }

// ---- s00 hook ----
S(0, (t, lt) => {
  let w = kitchen(t);
  const z = zap(t, 960, 830, { expr: "happy" });
  w += z.svg;
  const a = WT(0, /billion/), b = WT(0, /hour/);
  let ov = popText(960, 250, "4 BILLION WOMEN", (t - a) / 2.4, 118, "#ffd21f", -3) + popText(960, 450, "1 HOUR", (t - b) / 2.4, 150, "#7ff6ff", 3);
  const tk = (t - 9.0) / 2.1;
  if (tk > 0 && tk < 1) ov += `<g opacity="${F2(clamp(tk * 8) * clamp((1 - tk) * 6))}"><rect x="0" y="380" width="1920" height="260" fill="#140c24" opacity=".85"/><text x="960" y="560" text-anchor="middle" ${FONT} font-size="170" fill="#ffd21f" stroke="#140c24" stroke-width="18" paint-order="stroke">THE LAST MAN</text></g>`;
  return { w, cam: [960, 540, 1 + lt * 0.004], hud: { lab: "DAY 1 · 08:00" }, ov, flash: flashK(t, 9.0) * 0.6 };
});
S(1, (t, lt) => {
  let w = kitchen(t);
  const z = zap(t, 960 + Math.sin(lt * 2) * 6, 830, { expr: "happy", look: 0.3 });
  w += z.svg;
  const ov = popText(560, 300, "ZAP", (t - WT(1, /zap/)) / 2.0, 120, "#7ff6ff", -4) + popText(1400, 330, "AGE 22", (t - WT(1, /twenty/)) / 2.0, 100, "#ffd21f", 4) + popText(960, 150, "TUESDAY", (t - WT(1, /tuesday/)) / 2.0, 90, "#fff", -2);
  return { w, cam: [960, 600, 1.35 - clamp(lt / 6) * 0.1], hud: { lab: "DAY 1 · 08:00" }, ov };
});
// ---- s01 ordinary ----
S(2, (t, lt) => {
  let w = kitchen(t);
  const k = Math.floor(lt / 2.0) % 3;
  const zp = { expr: "happy", look: k === 1 ? 0.5 : 0 };
  const z = zap(t, 960 + (k === 2 ? 220 : 0), 830, zp);
  w += z.svg;
  // spoon of cereal / phone / toaster
  const tx = 1330;
  w += `<g transform="translate(${tx} 676)"><rect x="-70" y="-50" width="140" height="70" rx="14" fill="#c9ced6"/><rect x="-50" y="-58" width="30" height="10" rx="3" fill="#333"/><rect x="20" y="-58" width="30" height="10" rx="3" fill="#333"/></g>`;
  const ov = popText(960, 220, k === 0 ? "CEREAL" : k === 1 ? "SCROLLING" : "TOASTER WAR", ((lt % 2.0) / 1.6), 110, "#ffd21f", -3);
  return { w, cam: [960 + (k === 2 ? 120 : 0), 560, 1.1], hud: { lab: "DAY 1 · 08:05" }, ov };
});
S(3, (t, lt) => {
  let w = kitchen(t);
  w += `<g transform="translate(1330 676)"><rect x="-70" y="-50" width="140" height="70" rx="14" fill="#c9ced6"/><rect x="-50" y="-58" width="30" height="10" rx="3" fill="#333"/><rect x="20" y="-58" width="30" height="10" rx="3" fill="#333"/></g>`;
  for (let i = 0; i < 6; i++) { const ph = (lt * 0.9 + i * 0.17) % 1; w += `<circle cx="${f(1330 + Math.sin(ph * 6 + i) * 24)}" cy="${f(620 - ph * 250)}" r="${f(14 + ph * 36)}" fill="#555" opacity="${F2(0.6 * (1 - ph))}"/>`; }
  const z = zap(t, 1000, 830, { expr: "angry", look: 0.8 });
  w += z.svg;
  const ov = bubble(960, 330, "BURNT AGAIN!", clamp(lt / 0.5), 56, 1);
  return { w, cam: [1180, 560, 1.18], hud: { lab: "DAY 1 · 08:10" }, ov };
});
// ---- bam ----
S(4, (t, lt) => {
  const bam = WT(4, /bam/);
  let w = kitchen(t);
  const z = zap(t, 960, 830, { expr: t < bam ? "happy" : "shock", look: 0 });
  w += z.svg;
  const ov = popText(960, 420, "BAM!", (t - bam) / 1.8, 260, "#ff4a3a", -6) + (t < bam ? popText(960, 220, "08:15", (t - T0(4)) / 1.6, 130, "#fff", 0) : "");
  return { w, cam: [960, 560, 1.1 + clamp((t - bam) / 0.3) * 0.12], shake: clamp((t - bam) / 0.4) < 1 && t > bam ? 14 : 0, hud: { lab: t < bam ? "DAY 1 · 08:14" : "DAY 1 · 08:15" }, ov, flash: flashK(t, bam, 0.7) };
});
S(5, (t, lt) => {
  const gone = WT(5, /gone/);
  let w = street(t, "day");
  const lw = [[300, 0], [900, 3], [1500, 7]];
  // mower man and shoes
  w += mower(760 + (t > gone ? clamp((t - gone) * 40, 0, 120) * (1 - clamp((t - gone) / 2)) : lt * 8), 900, t);
  if (t < gone) w += generic(t, 640 + lt * 8, 900, 3, { walk: lt * 6, walkA: 1, hairShort: "#3a2414", expr: "happy" });
  else w += emptyShoes(640 + gone * 8 - T0(5) * 8, 900, 1.1) + poof(640 + (gone - T0(5)) * 8, 760, t, gone, 1.4);
  w += emptyShoes(1500, 912, 1.2) + emptyShoes(1900, 906, 1) + emptyShoes(220, 906, 1);
  const ov = popText(960, 260, "NO MEN LEFT", (t - WT(5, /men/)) / 2.5, 120, "#ffd21f", -3);
  return { w, cam: [1000 + lt * 8, 540, 1], hud: { lab: "DAY 1 · 08:16" }, ov };
});
S(6, (t, lt) => {
  let w = street(t, "day");
  w += emptyShoes(900, 912, 1.2) + emptyShoes(1700, 906, 1) + emptyShoes(300, 906, 1);
  const turn = Math.sin(lt * 2.2) * 0.9;
  const z = zap(t, 1100, 880, { expr: "worried", look: turn, walk: lt * 5, walkA: lt < 3 ? 1 : 0 });
  w += z.svg;
  const ov = bubble(1000, 380, "MR. JOHNSON?", clamp((lt - 0.2) / 0.5), 56, 1);
  return { w, cam: [1100, 560, 1.12], hud: { lab: "DAY 1 · 08:17" }, ov };
});
// ---- s02 breaking news ----
S(7, (t, lt) => {
  let w = kitchen(t);
  const z = zap(t, 700, 830, { expr: "shock", look: 0.9 });
  w += z.svg;
  w += breakingTV(t, "EVERY MAN ON EARTH HAS VANISHED", 1320, 500, 0.62);
  return { w, cam: [1000, 560, 1.12], hud: { lab: "DAY 1 · 08:20" } };
});
S(8, (t, lt) => {
  let w = navyBg(t);
  const pt = WT(8, /gray|building/);
  w += mapPins(t, [{ t: pt, x: 1100, y: 600, col: "#ff3a3a" }], {});
  w += `<text x="1100" y="500" text-anchor="middle" ${FONT} font-size="60" fill="#fff" stroke="#140c24" stroke-width="10" paint-order="stroke" opacity="${F2(clamp((t - pt) * 2))}">MAPLE STREET</text>`;
  return { w, cam: [960, 540, 1], hud: { lab: "DAY 1 · 08:21" } };
});
S(9, (t, lt) => {
  let w = kitchen(t);
  const z = zap(t, 900, 830, { expr: "shock", look: 0.9 });
  w += z.svg;
  const ov = bubble(900, 300, "THAT IS MY BUILDING!", clamp(lt / 0.5), 50, 1);
  return { w, cam: [900, 600, 1.4], hud: { lab: "DAY 1 · 08:22" }, ov };
});
S(10, (t, lt) => {
  let w = navyBg(t) + globe(960, 560, 380, t);
  for (let i = 0; i < 90; i++) { const a = rnd(i) * 6.28, r = Math.sqrt(rnd(i + 5)) * 360; const on = clamp((t - T0(10) - i * 0.04) * 3); w += `<g opacity="${F2(on)}"><rect x="${f(960 + Math.cos(a) * r - 7)}" y="${f(560 + Math.sin(a) * r * 0.94 - 12)}" width="14" height="24" rx="3" fill="#fffbe0"/></g>` + (on > 0 && on < 1 ? phoneBurst(960 + Math.cos(a) * r, 560 + Math.sin(a) * r, t, T0(10) + i * 0.04 + 0.2) : ""); }
  const ov = popText(960, 200, "4 BILLION PHONES", (t - T0(10) - 0.3) / 3.6, 100, "#ffd21f", -2);
  return { w, cam: [960, 540, 1 + lt * 0.01], hud: { lab: "DAY 1 · 08:23", fans: "4 BILLION", what: "FANS" }, ov };
});
// ---- s03 first chase ----
S(11, (t, lt) => {
  let w = navyBg(t) + clockIcon(960, 540, 260, t);
  const left = Math.max(0, 3600 - Math.round(lt * 45));
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  w += `<text x="960" y="900" text-anchor="middle" ${FONT} font-size="150" fill="#ff5a5a" stroke="#140c24" stroke-width="14" paint-order="stroke">${mm}:${ss}</text>`;
  return { w, cam: [960, 540, 1], hud: { lab: "DAY 1 · 08:24" } };
});
S(12, (t, lt) => {
  // stairs: diagonal descent
  let w = `<rect x="-600" y="-300" width="3120" height="1700" fill="#e9dcc8"/>`;
  for (let i = 0; i < 12; i++) w += `<path d="M${200 + i * 130} ${200 + i * 70} h130 v${1500} h-130Z" fill="${i % 2 ? '#b99a78' : '#c8a985'}"/><rect x="${200 + i * 130}" y="${200 + i * 70}" width="130" height="14" fill="#a07e5c"/>`;
  const k = clamp(lt / 4.6), n = 12 * k;
  const zx = 200 + n * 130 + 60 + Math.sin(lt * 12) * 0, zy = 200 + n * 70 - Math.abs(Math.sin(lt * 7)) * 50;
  const z = zap(t, zx, zy, { expr: "worried", run: 1, walk: lt * 14, walkA: 1, dir: 1, tilt: 8 });
  w += z.svg;
  const ov = popText(960, 220, "3 STEPS AT A TIME", (t - T0(12) - 1) / 2.4, 80, "#ffd21f", -3);
  return { w, cam: [zx + 120, zy - 100, 1.1], hud: { lab: "DAY 1 · 08:36" }, ov };
});
S(13, (t, lt) => {
  let w = hallway(t);
  const zx = lerp(200, 1700, clamp(lt / 2.0));
  w += FL(t, 1000, 880, 2, { expr: "shock" });
  const z = zap(t, zx, 880, { expr: "worried", run: 1, walk: lt * 14, walkA: 1, dir: 1 });
  w += z.svg;
  w += speedLines(t, zx - 700, 380, 600, 400, 8, "#fff", 0.5, 1);
  const ov = bubble(zx > 960 ? 700 : 700, 360, "EXCUSE ME!", clamp(lt / 0.3), 56, 1);
  return { w, cam: [zx, 560, 1], hud: { lab: "DAY 1 · 08:37" }, ov };
});
S(14, (t, lt) => {
  let w = street(t, "day");
  // door
  w += `<rect x="540" y="520" width="170" height="380" rx="10" fill="#7a5238"/><rect x="552" y="534" width="146" height="190" rx="6" fill="#9a6a48"/>`;
  const out = 0.6, k = clamp((lt - out) / 0.7);
  const zx = 625 + eo(k) * 520 + (lt > 2 ? (lt - 2) * 120 : 0);
  const turn = clamp((lt - 1.2) / 0.8);
  w += crowd(t, 1000, 2500, 890, 70, 230, false, turn > 0.5 ? -1 : 1, 4, 5);
  const z = zap(t, zx, 880, { expr: "shock", jump: -Math.abs(Math.sin(k * 3.14)) * 120, sq: lt < 0.6 ? 1 : 1, spin: k < 1 ? k * 360 : 0, jumpOnly: 1 });
  w += z.svg;
  const ov = popText(1100, 250, "!!!", turn, 220, "#ff3a3a", 0);
  return { w, cam: [1100 + lt * 20, 560, 1], hud: { lab: "DAY 1 · 08:38" }, ov, shake: lt > 1.4 && lt < 1.8 ? 10 : 0 };
});
S(15, (t, lt) => {
  let w = street(t, "day");
  const zx = 1000 + lt * 150;
  w += crowd(t, zx - 1700, zx - 100, 892, 80, 240, true, 1, 4, 11);
  for (let i = 0; i < 6; i++) w += phoneBurst(zx - 300 - i * 150, 600, t, T0(15) + 0.4 + i * 0.7);
  const z = zap(t, zx, 880, { expr: "worried", run: 1, walk: lt * 14, walkA: 1, dir: 1 });
  w += z.svg;
  w += speedLines(t, zx - 700, 380, 1400, 400, 10, "#fff", 0.4, 1);
  const ov = popText(960, 230, "SELFIE?!", (t - WT(15, /selfie/)) / 1.8, 130, "#ff7fb0", -4);
  return { w, cam: [zx, 560, 1], hud: { lab: "DAY 1 · 08:40", fans: "10 MILLION", what: "FANS" }, ov };
});
S(16, (t, lt) => {
  const hit = 1.0, bn = bonk(t, T0(16) + hit, -1, 220, 150);
  const rx = 1000;
  let zx = lt < hit ? rx - 380 + lt * 380 : rx + bn.dx;
  let p = lt < hit ? { h: 330, expr: "worried", run: 1, walk: lt * 14, walkA: 1, dir: 1 } : bn.p;
  let w = street(t, "day") + lampPost(rx + 30, 900, 1.2, 0);
  w += crowd(t, rx - 1700, rx - 260 + Math.max(0, lt - hit) * 30, 892, 80, 240, true, 1, 4, 11);
  const z = zap(t, zx, 880, p);
  w += z.svg + dust(zx, 880, t, T0(16) + hit, 8, 1) + stars(zx, 620, t, T0(16) + hit + 0.1, 5, 90);
  const ov = popText(960, 260, "BONK!", (t - T0(16) - hit) / 1.2, 200, "#ffd21f", -5);
  return { w, cam: [rx, 560, 1], hud: { lab: "DAY 1 · 08:42", fans: "10 MILLION", what: "FANS" }, ov, shake: lt > hit && lt < hit + 0.3 ? 14 : 0 };
});
// ===== part B: lines 17-40 =====
const crowdBack = (t, lt, x, y, n = 50, h = 230, side = -1, off = 7) => crowd(t, x - 1700, x - 150, y, n, h, true, 1, 4, off);
// ---- s04 rooftop run ----
S(17, (t, lt) => {
  let w = alley(t);
  const zx = lerp(300, 930, clamp(lt / 1.6));
  const stop = lt > 1.6;
  const z = zap(t, zx, 880, stop ? { expr: "shock", look: -0.5 } : { expr: "worried", run: 1, walk: lt * 14, walkA: 1, dir: 1 });
  w += z.svg;
  if (stop) w += popText(960, 300, "DEAD END!", (t - T0(17) - 1.6) / 1.5, 150, "#ff4a3a", -3);
  w += crowd(t, -500 + lt * 80, 100 + lt * 60, 892, 40, 240, true, 1, 3, 2);
  return { w, cam: [960 - (stop ? 0 : 0), 560, 1 + clamp((lt - 1.6) / 1) * 0.1], hud: { lab: "DAY 1 · 08:50", fans: "10 MILLION", what: "FANS" } };
});
S(18, (t, lt) => {
  let w = alley(t) + fireEscape(900, 880, 3, 230, 300);
  const legT = 4.2, p = clamp(lt / legT) * 3, i = Math.min(2, Math.floor(p)), fr = p - i;
  const xs = i % 2 === 0 ? [1200, 900] : [900, 1200];
  const zx = lerp(xs[0], xs[1], fr), zy = 880 - i * 230 - fr * 230;
  const z = zap(t, zx, zy, { expr: "worried", walk: lt * 10, walkA: 1, dir: xs[1] > xs[0] ? 1 : -1 });
  w += z.svg;
  w += crowd(t, 300, 1400, 892, 60, 240, true, 1, 3, 9);
  return { w, cam: [1050, zy - 120 < 560 ? 560 : zy - 120, 1], hud: { lab: "DAY 1 · 09:00", fans: "10 MILLION", what: "FANS" } };
});
S(19, (t, lt) => {
  // roof jump with squash and stretch
  let w = rooftopGap(t);
  const k = clamp((lt - 0.8) / 1.4);
  const zx = lt < 0.8 ? lerp(100, 270, lt / 0.8) : 270 + k * 960;
  const zy = lt < 0.8 ? 780 : 780 - Math.sin(k * 3.14159) * 300 + k * -(60);
  const air = lt > 0.8 && k < 1;
  const z = zap(t, zx, zy, { expr: air ? "shock" : "worried", run: lt < 0.8 ? 1 : 0, walk: lt * 14, walkA: 1, dir: 1, sq: air ? 1 : 1, jump: 0, tilt: air ? -10 : 0 });
  w += z.svg + (k >= 1 ? dust(zx, 720, t, T0(19) + 0.8 + 1.4, 8, 1) : "");
  const ov = bubble(zx, zy - 460, "NOT A PARKOUR GUY!", clamp((lt - 0.2) / 0.4), 50, 1);
  return { w, cam: [Math.min(zx + 200, 1000), 600, 1], hud: { lab: "DAY 1 · 09:03", fans: "10 MILLION", what: "FANS" }, ov };
});
S(20, (t, lt) => {
  let w = street(t, "day");
  const tl = 3.6;
  const hit1 = lt < 1.6;
  w += clothesline(500, 1100, 560, t, 40, hit1 ? 0.5 : 0);
  w += awning(1150, 640, 360, lt > 1.8 && lt < 2.4 ? 1 : 0);
  const k1 = clamp(lt / 1.6), k2 = clamp((lt - 1.6) / 1.4), k3 = clamp((lt - 3) / 0.8);
  let zx, zy;
  if (lt < 1.6) { zx = lerp(300, 800, k1); zy = 480 + Math.sin(k1 * 3.14) * -80 + k1 * 40; }
  else if (lt < 3.0) { zx = lerp(800, 1330, k2); zy = 620 - Math.sin(k2 * 3.14) * 160; }
  else { zx = lerp(1330, 1560, k3); zy = 880; }
  const z = zap(t, zx, zy, { expr: "shock", spin: lt * 300 % 360, jumpOnly: 1 });
  w += z.svg;
  w += pizzaBike(1560, 840, 1.2, t, 0, 1);
  return { w, cam: [1000, 560, 1], hud: { lab: "DAY 1 · 09:10", fans: "10 MILLION", what: "FANS" }, ov: popText(960, 220, "BOING!", (t - T0(20) - 1.7) / 1.1, 140, "#ffd21f", -4) };
});
S(21, (t, lt) => {
  let w = street(t, "day");
  const bx = 760 + lt * 120;
  w += crowd(t, bx - 1900, bx - 400, 892, 90, 240, true, 1, 4, 13);
  w += pizzaBike(bx, 840, 1.3, t, 1, 1);
  const z = zap(t, bx - 10, 760, { expr: "worried", sit: 1, walk: lt * 10, dir: 1, noShadow: 1 });
  w += z.svg + speedLines(t, bx - 900, 400, 800, 400, 10, "#fff", 0.5, 1);
  return { w, cam: [960, 560, 1], hud: { lab: "DAY 1 · 09:20", fans: "100 MILLION", what: "FANS" } };
});
// ---- s04b crowd gets creative ----
S(22, (t, lt) => {
  let w = hillPark(t);
  const ls = T0(22) + 2.4;
  const k = clamp((t - ls) / 2.2);
  // slingshot
  w += `<g transform="translate(400 800)"><path d="M-70 -300 L0 -120 L70 -300" stroke="#7a4a2a" stroke-width="22" fill="none" stroke-linecap="round"/><rect x="-14" y="-130" width="28" height="140" fill="#7a4a2a"/><path d="M-70 -300 Q${k < 0.01 ? -60 + Math.min(1, (t - T0(22)) / 2.2) * -120 : 0} -180 70 -300" stroke="#222" stroke-width="6" fill="none"/></g>`;
  const px = lerp(340, 1700, k), py = 640 - Math.sin(k * 3.14) * 360;
  if (t > ls) w += `<g transform="translate(${f(px)} ${f(py)}) rotate(${f(k * 540)})"><rect x="-50" y="-34" width="100" height="68" rx="26" fill="#ff7fb0"/><path d="M0 14 c-30 -22 -26 -44 0 -26 c26 -18 30 4 0 26Z" fill="#fff"/></g>`;
  for (let i = 0; i < 6; i++) { const q = ((t - T0(22) - 3 + i * 0.7) / 3.2); if (q > 0 && q < 1) w += `<g transform="translate(${f(1900 - q * 1800)} ${f(250 + i * 70 + Math.sin(q * 8 + i) * 20)}) rotate(-12)"><path d="M0 0 L60 -12 L16 14Z" fill="#fff"/><path d="M0 0 L16 14 L12 4Z" fill="#cde"/><text x="30" y="2" font-size="14" fill="#e33">♥</text></g>`; }
  const ang = 1;
  w += crowd(t, 100, 1000, 880, 60, 200, false, 1, 3, 5);
  return { w, cam: [960, 560, 1], hud: { lab: "DAY 1 · 09:40", fans: "300 MILLION", what: "FANS" }, ov: popText(960, 200, "LOVE SLINGSHOT", (t - T0(22) - 0.4) / 2.8, 110, "#ff7fb0", -3) };
});
S(23, (t, lt) => {
  let w = street(t, "day");
  const bx = 1000;
  const banana = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-60 -20 Q0 -110 60 -20 Q10 -70 -60 -20Z" fill="#ffd21f" stroke="#c9a000" stroke-width="4"/><circle cx="-60" cy="-20" r="6" fill="#5a4a10"/></g>`;
  w += FL(t, 1280, 892, 7, { top: "#ffd21f", h: 360, expr: "happy", talk: 0.5 + Math.sin(t * 12) * 0.2, jump: -Math.abs(Math.sin(lt * 5)) * 20 }) + banana(1280, 892 - 400);
  w += `<g transform="translate(${1100 + Math.sin(lt * 6) * 10} 760)">` + Array.from({ length: 5 }, (_, i) => `<path d="M${i * 22} 0 q20 -40 40 0 q-20 -10 -40 0Z" fill="#ffd21f"/>`).join("") + `</g>`;
  const z = zap(t, 760, 880, { expr: "worried", look: 0.9 });
  w += z.svg;
  return { w, cam: [1000, 560, 1.1], hud: { lab: "DAY 1 · 10:00", fans: "400 MILLION", what: "FANS" }, ov: popText(1000, 240, "FREE BANANAS FOR LIFE", (t - T0(23) - 2) / 3, 90, "#ffd21f", -2) };
});
S(24, (t, lt) => {
  let w = street(t, "day") + FL(t, 1500, 892, 7, { top: "#ffd21f", h: 360, expr: "happy" });
  const z = zap(t, 900, 880, { expr: "worried", look: 0.9, talk: talkAmt(t, "Z") });
  w += z.svg;
  return { w, cam: [1000, 600, 1.35], hud: { lab: "DAY 1 · 10:05", fans: "400 MILLION", what: "FANS" }, ov: bubble(900, 340, "NO BANANAS, SORRY!", clamp(lt / 0.4), 50, 1) };
});
S(25, (t, lt) => {
  let w = street(t, "day");
  const k = clamp(lt / 5.5);
  const n = lt < 1.8 ? "1K" : lt < 3.6 ? "1 MILLION" : "1 BILLION";
  const nn = Math.min(150, 30 + lt * 20);
  w += crowd(t, -300, 2300, 892, Math.round(nn), 240, true, 1, 5, 21);
  const z = zap(t, 960, 880, { expr: "worried", run: 1, walk: lt * 14, walkA: 1, dir: -1 });
  w += z.svg;
  const ph = (lt % 1.8) / 1.8;
  return { w, cam: [960, 560, 1], hud: { lab: "DAY 1 · 10:30", fans: n, what: "FANS" }, ov: popText(960, 250, "x2", ph, 200, "#ff3a3a", -4) };
});
// ---- s05 wall of fans ----
S(26, (t, lt) => {
  let w = roofs(t, "day");
  w += crowd(t, -500, 2400, 1040, 120, 200, false, 1, 4, 3);
  const z = zap(t, 900, 820, { expr: "shock", look: 0.6, jump: 0 });
  w += z.svg;
  return { w, cam: [960 + lt * 6, 620, 1], hud: { lab: "DAY 1 · 12:00", fans: "10 MILLION", what: "FANS" }, ov: popText(960, 250, "12:00 — 10 MILLION", (t - T0(26) - 0.6) / 3.5, 100, "#ffd21f", -2) };
});
S(27, (t, lt) => {
  let w = roofs(t, "day");
  w += crowd(t, -500, 2400, 1060, 90, 210, false, 1, 4, 17);
  const banner = (x, y, tx, c) => `<g transform="translate(${x} ${y + Math.sin(t * 2 + x) * 8})"><rect x="-170" y="-45" width="340" height="90" rx="12" fill="${c}"/><text x="0" y="14" text-anchor="middle" font-size="44" font-weight="900" fill="#fff" font-family="Arial Black,Impact,sans-serif">${tx}</text></g>`;
  w += banner(300, 900, "WE LOVE ZAP", "#ff5a8a") + banner(1500, 920, "MARRY ME", "#7a5aff");
  // drones
  for (let i = 0; i < 4; i++) w += `<g transform="translate(${f(300 + i * 450 + Math.sin(t * 2 + i) * 30)} ${f(300 + Math.sin(t * 3 + i) * 20)})"><rect x="-26" y="-8" width="52" height="16" rx="6" fill="#444"/><rect x="-44" y="-16" width="40" height="5" fill="#999" transform="rotate(${f(Math.sin(t * 40) * 4)})"/><rect x="4" y="-16" width="40" height="5" fill="#999"/></g>`;
  // cake
  w += `<g transform="translate(960 940)"><rect x="-130" y="-120" width="260" height="120" rx="14" fill="#fff0d8"/><rect x="-130" y="-140" width="260" height="36" rx="16" fill="#ff7fb0"/><circle cx="0" cy="-170" r="44" fill="#2b2b2b"/><circle cx="-14" cy="-176" r="10" fill="#fff"/><circle cx="14" cy="-176" r="10" fill="#fff"/></g>`;
  const z = zap(t, 1250, 820, { expr: "shock", look: -0.6 });
  w += z.svg;
  return { w, cam: [960, 600, 1], hud: { lab: "DAY 1 · 12:05", fans: "10 MILLION", what: "FANS" } };
});
S(28, (t, lt) => {
  let w = roofs(t, "day") + crowd(t, -500, 2400, 1060, 90, 210, false, 1, 4, 17);
  const z = zap(t, 960, 820, { expr: "worried", talk: talkAmt(t, "Z"), look: 0 });
  w += z.svg;
  return { w, cam: [960, 600, 1.45], hud: { lab: "DAY 1 · 12:10", fans: "10 MILLION", what: "FANS" }, ov: bubble(960, 340, "I JUST WOKE UP!", clamp(lt / 0.4), 54, 1) };
});
S(29, (t, lt) => {
  let w = roofs(t, "day");
  const k = clamp(lt / 3.5);
  const hy = lerp(-100, 700, eo(k)), hx = lerp(2300, 1200, eo(k));
  w += crowd(t, -500, 2400, 1060, 90, 210, false, 1, 4, 17);
  w += helicopter(hx, hy, 1.7, t);
  const z = zap(t, 700, 820, { expr: "shock", look: 0.8 });
  w += z.svg;
  const ov = popText(960, 220, "THE BIGGEST STAR!", (t - T0(29) - 1.2) / 2.8, 100, "#ff7fd0", -3);
  return { w, cam: [960, 560, 1], hud: { lab: "DAY 1 · 12:15", fans: "10 MILLION", what: "FANS" }, ov, shake: k > 0.7 ? 6 : 0 };
});
// ---- s05b hour one over ----
S(30, (t, lt) => {
  let w = navyBg(t) + clockIcon(960, 540, 300, t);
  w += `<text x="960" y="880" text-anchor="middle" ${FONT} font-size="200" fill="#ff3a3a" stroke="#140c24" stroke-width="16" paint-order="stroke">00:00</text>`;
  for (let i = 0; i < 8; i++) { const sh = Math.sin(t * 40 + i) * 5; w += `<g transform="translate(${f(180 + (i % 4) * 520 + (i > 3 ? 100 : 0))} ${f(220 + Math.floor(i / 4) * 640 + sh)}) rotate(${f(Math.sin(t * 30 + i) * 12)})"><rect x="-34" y="-60" width="68" height="120" rx="12" fill="#fffbe0"/><circle cx="0" cy="0" r="10" fill="#ff3a3a"/></g>`; }
  return { w, cam: [960, 540, 1 + lt * 0.01], hud: { lab: "DAY 1 · 12:23" }, flash: Math.floor(t * 4) % 2 ? 0.25 : 0 };
});
S(31, (t, lt) => {
  let w = kitchen(t);
  w += breakingTV(t, "STOP SENDING HIM CAKES", 1280, 520, 0.62);
  const z = zap(t, 560, 830, { expr: "worried", look: 0.9 });
  w += z.svg;
  return { w, cam: [960, 560, 1.12], hud: { lab: "DAY 1 · 12:24" } };
});
S(32, (t, lt) => {
  let w = kitchen(t);
  w += `<g transform="translate(1200 820)">` + Array.from({ length: 7 }, (_, i) => `<g transform="translate(${(i % 4) * 130 - 200} ${-Math.floor(i / 4) * 90})"><rect x="-55" y="-70" width="110" height="70" rx="12" fill="#fff0d8"/><rect x="-55" y="-84" width="110" height="26" rx="12" fill="${["#ff7fb0", "#7fd0ff", "#ffd21f"][i % 3]}"/></g>`).join("") + `</g>`;
  const z = zap(t, 800, 830, { expr: "happy", talk: talkAmt(t, "Z"), jump: -Math.abs(Math.sin(lt * 6)) * 14 });
  w += z.svg;
  return { w, cam: [960, 560, 1.2], hud: { lab: "DAY 1 · 12:30" }, ov: bubble(800, 320, "THE CAKES ARE GREAT", clamp(lt / 0.4), 50, 1) };
});
S(33, (t, lt) => {
  let w = street(t, "day") + crowd(t, 0, 2000, 892, 140, 240, true, 1, 5, 11);
  const z = zap(t, 960, 880, { expr: "worried", look: 0.9 });
  w += z.svg;
  return { w, cam: [960, 560, 1], hud: { lab: "DAY 1 · 12:40", fans: "100 MILLION", what: "FANS" }, ov: popText(960, 260, "EVERYBODY WANTS A PIECE", (t - T0(33) - 1.2) / 3, 90, "#ff7fb0", -2) };
});
// ===== part C: lines 34-60 =====
const card = (x, y, txt, col, p, sz = 54, w = 520) => { const k = back(clamp(p)); return `<g transform="translate(${x} ${y}) scale(${f(k)})"><rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="26" fill="${col}"/><rect x="${-w / 2 + 8}" y="-52" width="${w - 16}" height="104" rx="20" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/><text x="0" y="${sz * 0.35}" text-anchor="middle" ${FONT} font-size="${sz}" fill="#fff">${txt}</text></g>`; };
const hudD = (lab, fans = "4 BILLION") => ({ lab, fans, what: "FANS" });
const star = (t, x, y, seed, top, extra = {}) => FL(t, x, y, seed, Object.assign({ top, h: 340, expr: "happy", blink: idleBlink(t, seed) }, extra)) + sparkle(x - 60, y - 380, t, 0, 1);
// ---- s06 the stars ----
S(34, (t, lt) => {
  let w = roofs(t, "day");
  const hk = clamp(lt / 2);
  w += helicopter(lerp(2200, 1700, eo(hk)), lerp(200, 520, eo(hk)), 1.3, t);
  w += star(t, 1500, 820, 31, "#ff4fa8", { jump: -Math.abs(Math.sin(lt * 5)) * 16, talk: 0.5 + Math.sin(t * 12) * 0.2 });
  w += zap(t, 700, 820, { expr: "shock", look: 0.8 }).svg;
  return { w, cam: [1100, 600, 1.05], hud: hudD("DAY 1 · 13:00"), ov: popText(1500, 330, "LUNA STARR", clamp((t - T0(34) - 0.4) / 2), 80, "#ff4fa8", -3) + bubble(1480, 120, "COME LIVE WITH ME!", clamp((lt - 3.2) / 0.4), 46, 1) };
});
S(35, (t, lt) => {
  let w = roofs(t, "day") + fireEscape(1500, 880, 2, 220, 280);
  const mx = 1500 - Math.sin(clamp(lt / 3) * 3) * 40, my = 880 - clamp(lt / 3.2) * 330;
  w += star(t, mx, my, 33, "#7a5aff", { h: 300 });
  const jx = lerp(2300, 420, eo(clamp(lt / 3.4))), jy = 330 + Math.sin(lt * 3) * 30;
  w += star(t, jx, jy + 300, 35, "#2fd07a", { h: 300 }) + `<g transform="translate(${jx - 60} ${jy + 70})"><rect x="-26" y="0" width="52" height="110" rx="14" fill="#666"/><path d="M-16 112 q16 80 0 100 q-16 -20 0 -100Z" fill="#ff8a1f" opacity="${f(0.7 + Math.sin(t * 40) * 0.3)}"/></g>`;
  w += zap(t, 800, 820, { expr: "shock", look: 0.7 }).svg;
  return { w, cam: [1000, 560, 1], hud: hudD("DAY 1 · 13:10"), ov: popText(960, 200, "MOVIE STAR + TENNIS CHAMP", clamp((t - T0(35) - 0.8) / 3), 70, "#ffd21f", -2) };
});
S(36, (t, lt) => {
  let w = navyBg(t);
  w += card(480, 300, "MANSION", "#ff7fb0", (lt - 0.4) / 0.5) + card(1440, 300, "PRIVATE ISLAND", "#2fb8ff", (lt - 1.4) / 0.5, 50, 620) + card(960, 560, "OWN TV SHOW", "#7a5aff", (lt - 2.4) / 0.5);
  w += zap(t, 960, 940, { expr: "worried", look: 0 }).svg;
  return { w, cam: [960, 540, 1], hud: hudD("DAY 1 · 13:20") };
});
S(37, (t, lt) => {
  let w = street(t, "day") + zap(t, 960, 880, { expr: "shock", talk: talkAmt(t, "Z"), look: 0 }).svg;
  return { w, cam: [960, 620, 1.4], hud: hudD("DAY 1 · 13:30"), ov: bubble(960, 340, "SO MANY MANSIONS!", clamp(lt / 0.4), 50, 1) + heartsUp(t, 12, 300, 1600, 1100, 700) };
});
S(38, (t, lt) => {
  let w = navyBg(t);
  w += `<text x="960" y="220" text-anchor="middle" ${FONT} font-size="130" fill="#fff">WHO WOULD YOU PICK?</text>`;
  const a = [["#ff4fa8", "POP STAR"], ["#7a5aff", "MOVIE STAR"], ["#2fd07a", "CHAMPION"]];
  a.forEach(([c, n], i) => { const p = clamp((lt - 1 - i * 0.8) / 0.5); const x = 360 + i * 600; w += `<g transform="translate(${x} 640) scale(${f(back(p))})">` + FL(t, 0, 160, 40 + i, { top: c, h: 340, expr: "happy" }) + `</g>` + card(x, 860, n, c, (lt - 1.3 - i * 0.8) / 0.4, 44, 440); });
  return { w, cam: [960, 540, 1], hud: hudD("DAY 1 · 13:40") };
});
// ---- s06b more offers ----
S(39, (t, lt) => {
  let w = street(t, "dawn") + crowd(t, -300, 2300, 892, 150, 240, true, 1, 5, 41);
  w += zap(t, 960, 880, { expr: "worried", look: 0 }).svg;
  return { w, cam: [960, 560, 1], hud: hudD("DAY 2 · 07:00"), ov: popText(960, 230, "THE LINE IS LONGER", clamp((t - T0(39) - 0.4) / 2.6), 110, "#ffd21f", -2) };
});
S(40, (t, lt) => {
  let w = kitchen(t);
  w += star(t, 1050, 830, 51, "#fff", { h: 330 }) + `<path d="M980 520 q70 -60 140 0 l-14 70 h-112z" fill="#fff"/>` + star(t, 1500, 830, 52, "#222", { h: 330, glasses: true });
  w += zap(t, 460, 830, { expr: "worried", look: 0.9 }).svg;
  const k = lt < 3.2 ? 0 : 1;
  return { w, cam: [960, 560, 1.15], hud: hudD("DAY 2 · 08:00"), ov: bubble(1050, 260, "I'LL COOK FOR YOU!", clamp((lt - 0.4) / 0.4) * (1 - k), 44, 1) + bubble(1500, 260, "YOU WIN EVERY MATCH!", clamp((lt - 3.4) / 0.4), 44, 1) };
});
S(41, (t, lt) => {
  let w = kitchen(t);
  w += star(t, 1000, 830, 53, "#e8e8f0", { h: 330 }) + `<circle cx="1000" cy="440" r="60" fill="#bfe6ff" opacity=".5"/>`;
  w += `<g transform="translate(1520 830)">` + FL(t, 0, 0, 54, { top: "#7ccf3a", h: 330, hatOld: undefined, expr: "happy" }) + penguinSvg(150, 0, 1.3) + `</g>`;
  w += zap(t, 460, 830, { expr: "wow", look: 0.9 }).svg;
  return { w, cam: [960, 560, 1.15], hud: hudD("DAY 2 · 08:10"), ov: bubble(1000, 260, "I'LL TAKE YOU TO THE MOON!", clamp((lt - 0.4) / 0.4) * (lt < 3.4 ? 1 : 0), 44, 1) + bubble(1500, 260, "HAVE A PET PENGUIN!", clamp((lt - 3.5) / 0.4), 44, 1) };
});
S(42, (t, lt) => {
  let w = kitchen(t) + `<g transform="translate(1250 830)">` + penguinSvg(0, 0, 1.6) + `</g>`;
  w += zap(t, 760, 830, { expr: "wow", talk: talkAmt(t, "Z"), look: 0.8, jump: -Math.abs(Math.sin(lt * 7)) * 20 }).svg;
  return { w, cam: [1000, 600, 1.4], hud: hudD("DAY 2 · 08:15"), ov: popText(760, 250, "A PENGUIN?!", clamp(lt / 0.9), 130, "#ffd21f", -4) };
});
S(43, (t, lt) => {
  let w = kitchen(t);
  w += zap(t, 960, 830, { expr: "worried", look: 0 }).svg;
  const x = 960;
  return { w, cam: [960, 560, 1.3], hud: hudD("DAY 2 · 08:30"), ov: `<text x="1180" y="260" ${FONT} font-size="${f(180 + Math.sin(t * 4) * 8)}" fill="#ffd21f" text-anchor="middle">NO</text>` + heartsUp(t, 8, 400, 1500, 1100, 600) };
});
S(44, (t, lt) => {
  let w = navyBg(t) + bigEye(960, 520, 1.6, t);
  w += `<text x="960" y="900" text-anchor="middle" ${FONT} font-size="120" fill="#ffd21f">WHY HIM? WHY ONLY HIM?</text>`;
  w += `<text x="960" y="360" text-anchor="middle" ${FONT} font-size="${f(300 + Math.sin(t * 3) * 14)}" fill="#fff" opacity=".9">?</text>`;
  return { w, cam: [960, 540, 1 + lt * 0.01], hud: hudD("DAY 2 · 09:00") };
});
// ---- s07 everyone falls in love ----
S(45, (t, lt) => {
  let w = street(t, "day") + crowd(t, -300, 2300, 892, 170, 240, false, 1, 5, 45);
  w += zap(t, 960, 880, { expr: "happy", look: 0, jump: -Math.abs(Math.sin(lt * 4)) * 14 }).svg;
  return { w, cam: [960, 560, 1], hud: hudD("DAY 7 · 09:00"), ov: heartsUp(t, 24, 100, 1820, 1100, 900) + popText(960, 220, "EVERYBODY LOVES ZAP", clamp((t - T0(45) - 0.5) / 3), 100, "#ff5a8a", -2) };
});
S(46, (t, lt) => {
  let w = street(t, "day");
  w += FL(t, 1300, 892, 61, { top: "#ff8a3d", h: 330, expr: "happy", jump: -Math.abs(Math.sin(lt * 3)) * 10 });
  w += zap(t, 800, 880, { expr: "happy", look: 0.8, aR: -150 }).svg;
  return { w, cam: [1050, 600, 1.35], hud: hudD("DAY 7 · 10:00"), ov: heartsUp(t, 14, 700, 1500, 1000, 500) };
});
S(47, (t, lt) => {
  let w = kitchen(t) + letterPile(1350, 900, 1.5, 90, 4);
  w += FL(t, 1700, 900, 62, { top: "#3a7bd5", cap: "#3a7bd5", h: 330, expr: "happy" });
  w += zap(t, 560, 830, { expr: "worried", look: 0.8 }).svg;
  return { w, cam: [1000, 580, 1.1], hud: hudD("DAY 7 · 11:00"), ov: popText(960, 220, "1 BILLION LETTERS", clamp((t - T0(47) - 0.8) / 3), 110, "#ffd21f", -2) };
});
S(48, (t, lt) => {
  let w = kitchen(t) + letterPile(1350, 900, 1.5, 90, 4) + zap(t, 700, 830, { expr: "worried", talk: talkAmt(t, "Z"), look: 0.8 }).svg;
  return { w, cam: [1000, 600, 1.4], hud: hudD("DAY 7 · 11:30"), ov: bubble(700, 340, "CAN SOMEBODY RECYCLE THIS?", clamp(lt / 0.4), 48, 1) };
});
S(49, (t, lt) => {
  let w = street(t, "day");
  w += billboard(1100, 120, 560, 280, "ZAP", "#ffd21f") + statue(560, 892, 1.2, t) + statue(1850, 892, 1.0, t);
  return { w, cam: [960, 560, 1], hud: hudD("DAY 7 · 12:00"), ov: heartsUp(t, 20, 100, 1820, 1100, 900) };
});
// ---- s07b rules of being famous ----
S(50, (t, lt) => {
  let w = navyBg(t) + calendar(960, 540, clamp(lt / 1.2), 1.2);
  const rows = ["7:00  MEET THE PRESIDENT", "9:00  10,000 AUTOGRAPHS", "12:00  HAIRCUT", "15:00  SPEECH", "18:00  EVERY CAMERA ON EARTH"];
  rows.forEach((r, i) => { const p = clamp((lt - 0.8 - i * 1.1) / 0.4); w += `<g opacity="${f(p)}" transform="translate(${f(lerp(-200, 0, eo(p)))} 0)"><rect x="200" y="${200 + i * 130}" width="1100" height="100" rx="18" fill="#fff" opacity=".95"/><text x="240" y="${268 + i * 130}" ${FONT} font-size="48" fill="#2a2050">${r}</text></g>`; });
  w += zap(t, 1600, 900, { expr: "worried", look: -0.6 }).svg;
  return { w, cam: [960, 540, 1], hud: hudD("DAY 8 · 07:00") };
});
S(51, (t, lt) => {
  let w = kitchen(t);
  const flashes = Math.floor(t * 6) % 3 === 0;
  w += FL(t, 1500, 830, 63, { top: "#fff", h: 320 }) + `<path d="M1460 560 q40 -40 80 0z" fill="#ddd"/>`;
  w += zap(t, 760, 830, { expr: "wow", look: 0.9 }).svg;
  return { w, cam: [960, 560, 1.15], hud: hudD("DAY 8 · 12:00"), flash: flashes ? 1 : 0, ov: popText(960, 220, "SMILE!", (t - T0(51)) / 4, 130, "#ffd21f", -3) };
});
S(52, (t, lt) => {
  let w = street(t, "day") + zap(t, 960, 880, { expr: "worried", talk: talkAmt(t, "Z"), look: 0 }).svg;
  return { w, cam: [960, 620, 1.4], hud: hudD("DAY 8 · 15:00"), ov: bubble(960, 340, "JUST A SANDWICH, PLEASE?", clamp(lt / 0.4), 50, 1) };
});
S(53, (t, lt) => {
  let w = navyBg(t) + calendar(960, 540, 1, 1.2);
  w += `<g transform="translate(1260 760) scale(${f(1 + Math.sin(t * 4) * 0.05)})"><rect x="-90" y="-50" width="180" height="26" rx="10" fill="#e8b25c"/><rect x="-90" y="-24" width="180" height="16" fill="#7ccf3a"/><rect x="-90" y="-8" width="180" height="26" rx="10" fill="#e8b25c"/></g>`;
  w += popText(960, 200, "THURSDAY", clamp(lt / 1), 160, "#ff4a3a", -3);
  return { w, cam: [960, 540, 1], hud: hudD("DAY 8 · 18:00") };
});
S(54, (t, lt) => {
  let w = navyBg(t) + clockIcon(960, 460, 240, t);
  w += `<text x="960" y="860" text-anchor="middle" ${FONT} font-size="100" fill="#ffd21f">A VERY EXPENSIVE JOB</text>`;
  return { w, cam: [960, 540, 1], hud: hudD("DAY 8 · 21:00") };
});
// ---- s08 the golden cage ----
S(55, (t, lt) => {
  let w = street(t, "day") + FL(t, 1400, 892, 71, { top: "#2a2f55", h: 340, expr: "neutral", glasses: true });
  w += zap(t, 800, 880, { expr: "worried", look: 0.8 }).svg;
  return { w, cam: [1100, 600, 1.25], hud: hudD("DAY 9 · 08:00"), ov: popText(1400, 330, "MADAM PRESIDENT", clamp((t - T0(55) - 0.5) / 2.5), 76, "#ffd21f", -2) };
});
S(56, (t, lt) => {
  let w = palace(t);
  w += FL(t, 1100, 830, 71, { top: "#2a2f55", h: 330, expr: "neutral", talk: 0.4 + Math.sin(t * 12) * 0.2, glasses: true });
  w += zap(t, 760, 830, { expr: "wow", look: 0.9 }).svg;
  return { w, cam: [960, 600, 1.1], hud: hudD("DAY 9 · 09:00"), ov: popText(960, 200, "A PALACE FOR YOU", clamp((t - T0(56) - 0.4) / 3), 100, "#ffd21f", -2) };
});
S(57, (t, lt) => {
  let w = palace(t);
  for (let i = 0; i < 14; i++) w += guard(t, 80 + i * 150, 840, i + 3, 240, { dress: true, bun: i % 2 ? true : undefined });
  if (lt > 3) w = cinemaRoom(t) + zap(t, 900, 840, { expr: "happy", sit: 1 }).svg;
  else w += zap(t, 960, 830, { expr: "wow", look: 0.8 }).svg;
  return { w, cam: [960, 580, 1], hud: hudD("DAY 9 · 10:00"), ov: popText(960, 200, lt < 3 ? "POOL. FENCE. GUARDS." : "CINEMA. 100 CHEFS.", clamp(((lt % 3)) / 0.8), 100, "#ffd21f", -2) };
});
S(58, (t, lt) => {
  let w = palace(t) + zap(t, 700, 830, { expr: "happy", talk: talkAmt(t, "Z"), look: 0.9 }).svg;
  for (let i = 0; i < 6; i++) w += guard(t, 1100 + i * 140, 840, i + 9, 250, { dress: true });
  return { w, cam: [960, 600, 1.3], hud: hudD("DAY 9 · 11:00"), ov: bubble(700, 340, "CAN I GET TACOS REAL QUICK?", clamp(lt / 0.4), 46, 1) };
});
S(59, (t, lt) => {
  let w = palace(t) + zap(t, 700, 830, { expr: "sad", look: 0.9 }).svg;
  w += FL(t, 1150, 830, 71, { top: "#2a2f55", h: 330, expr: "angry", glasses: true });
  return { w, cam: [960, 600, 1.3], hud: hudD("DAY 9 · 11:05"), ov: popText(1150, 330, "ABSOLUTELY NOT", clamp(lt / 0.7), 76, "#ff4a3a", -3) };
});
S(60, (t, lt) => {
  const day = Math.min(30, 1 + Math.floor(lt / 5.2 * 29));
  let w = cinemaRoom(t) + zap(t, 960, 860, { expr: "sad", sit: 1 }).svg;
  w += calendar(300, 300, 1, 0.7);
  return { w, cam: [960, 540, 1], hud: hudD(`DAY ${day}`), ov: `<text x="960" y="200" text-anchor="middle" ${FONT} font-size="140" fill="#fff" stroke="#140c24" stroke-width="12" paint-order="stroke">DAY ${day}</text>` };
});
// ===== part D: lines 61-91 + tail =====
const hudE = (lab, fans = "1 BILLION") => ({ lab, fans, what: "FANS" });
const bubZ = (x, y, txt, lt, a = 0.4) => bubble(x, y, txt, clamp((lt - a) / 0.4), 46, 1);
// ---- s09 loneliest man ----
S(61, (t, lt) => {
  let w = balconySunset(t) + zap(t, 960, 860, { expr: "sad", look: 0.5 }).svg;
  return { w, cam: [960, 580, 1], hud: hudE("YEAR 1"), ov: popText(960, 200, "YEAR ONE", clamp(lt / 0.8), 130, "#ffd21f", -2) };
});
S(62, (t, lt) => {
  let w = balconySunset(t) + zap(t, 960, 860, { expr: "sad", look: 0.6 }).svg;
  return { w, cam: [960 + lt * 4, 600, 1.15 + lt * 0.01], hud: hudE("YEAR 1"), ov: popText(960, 220, "NOBODY KNOCKS", clamp((lt - 2) / 1), 110, "#fff", -2) };
});
S(63, (t, lt) => {
  let w = balconySunset(t) + zap(t, 960, 860, { expr: "sad", talk: talkAmt(t, "Z"), look: 0.6 }).svg;
  return { w, cam: [960, 640, 1.5], hud: hudE("YEAR 1"), ov: bubble(960, 360, "I MISS MY FRIENDS.", clamp(lt / 0.4), 52, 1) };
});
S(64, (t, lt) => {
  let w = kitchen(t) + zap(t, 560, 830, { expr: "sad", look: 0.8 }).svg;
  w += FL(t, 1250, 830, 81, { top: "#e86aa0", apron: true, bun: true, h: 330, expr: "happy", talk: talkAmt(t, "M") });
  return { w, cam: [960, 570, 1.15], hud: hudE("YEAR 1"), ov: bubble(1250, 270, "YOU'LL ALWAYS BE MY SON", clamp((lt - 0.8) / 0.4), 46, 1) + heartsUp(t, 8, 900, 1500, 1000, 500) };
});
S(65, (t, lt) => {
  let w = kitchen(t) + zap(t, 700, 830, { expr: "neutral", look: 0.8, walk: 0 }).svg;
  w += FL(t, 1250, 830, 81, { top: "#e86aa0", apron: true, bun: true, h: 330, expr: "smug" });
  w += `<g transform="translate(960 700)">` + [0, 1, 2, 3].map(i => `<ellipse cx="${i * 40 - 60}" cy="${-i * 14}" rx="60" ry="14" fill="#fff" stroke="#bbb" stroke-width="3"/>`).join("") + `</g>`;
  return { w, cam: [960, 570, 1.15], hud: hudE("YEAR 1"), ov: popText(960, 220, "STILL DISHES", clamp((lt - 1.5) / 1), 110, "#ffd21f", -2) };
});
S(66, (t, lt) => {
  let w = kitchen(t) + zap(t, 700, 830, { expr: "shock", talk: talkAmt(t, "Z"), look: 0.8 }).svg;
  w += FL(t, 1250, 830, 81, { top: "#e86aa0", apron: true, bun: true, h: 330, expr: "smug" });
  return { w, cam: [960, 570, 1.3], hud: hudE("YEAR 1"), ov: bubble(700, 290, "EVEN NOW, MOM?", clamp(lt / 0.4), 50, 1) };
});
S(67, (t, lt) => {
  let w = kitchen(t) + zap(t, 700, 830, { expr: "worried", look: 0.8 }).svg;
  w += FL(t, 1250, 830, 81, { top: "#e86aa0", apron: true, bun: true, h: 330, expr: "smug", talk: talkAmt(t, "M") });
  return { w, cam: [1100, 570, 1.3], hud: hudE("YEAR 1"), ov: bubble(1250, 290, "ESPECIALLY NOW.", clamp(lt / 0.4), 50, 1) };
});
// ---- s09b the plan ----
S(68, (t, lt) => {
  let w = navyBg(t);
  w += zap(t, 520, 900, { expr: "worried", look: 0.9 }).svg + FL(t, 1400, 900, 81, { top: "#e86aa0", apron: true, bun: true, h: 330, expr: "happy" });
  w += `<line x1="960" y1="0" x2="960" y2="1080" stroke="#fff" stroke-width="6" opacity=".4"/>` + phoneHeld(760, 640, 1) + phoneHeld(1160, 640, 1);
  return { w, cam: [960, 540, 1], hud: hudE("YEAR 1 · NIGHT"), ov: popText(960, 200, "THE PLAN", clamp(lt / 0.8), 120, "#ffd21f", -2) };
});
S(69, (t, lt) => {
  let w = navyBg(t) + FL(t, 1400, 900, 81, { top: "#e86aa0", apron: true, bun: true, h: 330, expr: "happy", talk: talkAmt(t, "M") }) + zap(t, 520, 900, { expr: "worried", look: 0.9 }).svg;
  return { w, cam: [960, 540, 1], hud: hudE("YEAR 1 · NIGHT"), ov: bubble(1400, 340, "WEAR A HAT!", clamp(lt / 0.4), 48, 1) };
});
S(70, (t, lt) => {
  let w = navyBg(t) + zap(t, 700, 900, { expr: "angry", talk: talkAmt(t, "Z"), look: 0.9 }).svg + FL(t, 1400, 900, 81, { top: "#e86aa0", apron: true, bun: true, h: 330 });
  return { w, cam: [960, 540, 1], hud: hudE("YEAR 1 · NIGHT"), ov: bubble(700, 330, "ESCAPING, NOT A PICNIC!", clamp(lt / 0.4), 46, 1) };
});
S(71, (t, lt) => {
  let w = navyBg(t) + zap(t, 700, 900, { expr: "worried", look: 0.9 }).svg + FL(t, 1400, 900, 81, { top: "#e86aa0", apron: true, bun: true, h: 330, expr: "smug", talk: talkAmt(t, "M") });
  return { w, cam: [960, 540, 1], hud: hudE("YEAR 1 · NIGHT"), ov: bubble(1400, 340, "TAKE THE JACKET.", clamp(lt / 0.4), 48, 1) };
});
S(72, (t, lt) => {
  let w = bedroom(t) + zap(t, 700, 860, { expr: "happy", look: 0.9 }).svg;
  const items = ["FLASHLIGHT", "MAP", "6 GRANOLA BARS", "FAKE MUSTACHE"];
  items.forEach((s, i) => { const p = clamp((lt - 0.8 - i * 1.4) / 0.4); w += card(1350, 300 + i * 150, s, ["#2fb8ff", "#2fd07a", "#ff8a1f", "#7a5aff"][i], p, 40, 560); });
  return { w, cam: [960, 540, 1], hud: hudE("YEAR 1 · NIGHT") };
});
// ---- s10 the great escape ----
S(73, (t, lt) => {
  let w = night(t) + palace(t);
  w += `<rect x="0" y="0" width="2400" height="1080" fill="#0a1030" opacity=".55"/>` + zap(t, 960, 830, { expr: "worried", look: 0.9 }).svg;
  return { w, cam: [960, 600, 1], hud: hudE("NIGHT"), ov: popText(960, 200, "A VERY BAD PLAN", clamp(lt / 0.8), 120, "#ffd21f", -2) };
});
S(74, (t, lt) => {
  let w = palace(t) + `<rect x="0" y="0" width="2400" height="1080" fill="#0a1030" opacity=".55"/>`;
  const mustache = lt < 4 ? true : false;
  w += zap(t, 960, 830, { expr: "worried", pigtails: true, glasses: true, mustache, look: 0.9 }).svg;
  if (lt >= 4) { const k = clamp((lt - 4) / 1.2); w += `<path d="M${950 + k * 60} ${650 + k * k * 170} q10 -12 22 0 q10 -12 22 0 q-22 14 -44 0z" fill="#3a2a1a"/>`; }
  return { w, cam: [960, 600, 1.2], hud: hudE("NIGHT"), ov: popText(960, 220, "WIG. SHADES. MUSTACHE.", clamp(lt / 0.8), 90, "#fff", -2) };
});
S(75, (t, lt) => {
  let w = palace(t) + `<rect x="0" y="0" width="2400" height="1080" fill="#0a1030" opacity=".55"/>`;
  w += zap(t, 800, 830, { expr: "worried", pigtails: true, glasses: true, talk: talkAmt(t, "Z"), look: 0.9 }).svg;
  return { w, cam: [960, 620, 1.35], hud: hudE("NIGHT"), ov: bubble(800, 330, "DO I LOOK LIKE A NORMAL WOMAN?", clamp(lt / 0.4), 44, 1) };
});
S(76, (t, lt) => {
  let w = palace(t) + `<rect x="0" y="0" width="2400" height="1080" fill="#0a1030" opacity=".55"/>`;
  for (let i = 0; i < 6; i++) w += guard(t, 1000 + i * 190, 840, i + 3, 250, { dress: true, bun: true });
  const x = 200 + lt * 160, trip = lt > 3.6, k = clamp((lt - 3.6) / 0.6);
  w += zap(t, trip ? 200 + 3.6 * 160 + k * 120 : x, 830 - (trip ? Math.sin(k * 3.14) * 80 : 0), { expr: trip ? "shock" : "worried", pigtails: true, glasses: true, walk: 1, jump: 0 }).svg;
  const bn = bonk(t, T0(76) + 6.2, -1, 4, 80);
  if (lt > 5.8) w += stars(1500, 700, t, 1);
  return { w, cam: [960 + lt * 18, 600, 1], hud: hudE("NIGHT"), ov: popText(960, 200, trip ? "BOING!" : "TIPTOE...", clamp((lt % 4) / 0.5), 110, "#ffd21f", -3) };
});
S(77, (t, lt) => {
  let w = palace(t) + `<rect x="0" y="0" width="2400" height="1080" fill="#0a1030" opacity=".4"/>`;
  w += zap(t, 760 + lt * 120, 830, { expr: "happy", run: 1, walk: 1, jump: -Math.abs(Math.sin(lt * 9)) * 22 }).svg;
  return { w, cam: [960 + lt * 60, 600, 1.05], hud: hudE("NIGHT"), ov: popText(960, 220, "FREE!", clamp(lt / 0.5), 160, "#2fd07a", -3) + heartsUp(t, 6, 200, 1700, 1100, 500) };
});
// ---- s10b the long walk ----
S(78, (t, lt) => {
  let w = busInterior(t, { dawn: false }) + zap(t, 1500, 820, { expr: "worried", cap: "#444", look: 0.4, sit: 1 }).svg;
  return { w, cam: [960, 560, 1.05], hud: hudE("1:00 AM"), ov: popText(960, 200, "THE FIRST BUS", clamp(lt / 0.8), 110, "#fff", -2) };
});
S(79, (t, lt) => {
  let w = street(t, "dawn");
  for (let i = 0; i < 6; i++) w += FL(t, 300 + i * 260, 892, 90 + i, { top: ["#ff8a3d", "#3a7bd5", "#2fd07a", "#ff4fa8", "#7a5aff", "#ffd21f"][i], h: 250, expr: "happy" });
  w += zap(t, 960, 880, { expr: "worried", cap: "#444", look: 0 }).svg;
  return { w, cam: [960, 560, 1], hud: hudE("3:00 AM"), ov: popText(960, 220, "A TINY CROWD", clamp(lt / 0.8), 110, "#ffd21f", -2) };
});
S(80, (t, lt) => {
  let w = street(t, "dawn") + zap(t, 960, 880, { expr: "worried", cap: "#444", talk: talkAmt(t, "Z"), look: 0 }).svg;
  return { w, cam: [960, 640, 1.5], hud: hudE("3:30 AM"), ov: bubble(960, 360, "NOBODY SCREAM...", clamp(lt / 0.4), 52, 1) };
});
S(81, (t, lt) => {
  let w = street(t, "dawn") + zap(t, 760, 880, { expr: "shock", cap: "#444", look: 0.9 }).svg;
  w += FL(t, lerp(1900, 1250, eo(clamp(lt / 3.5))), 892, 95, { top: "#b08ad8", bun: true, hairC: "#ddd", h: 280, expr: "happy", walk: 1 });
  return { w, cam: [1100, 600, 1.2], hud: hudE("4:00 AM") };
});
S(82, (t, lt) => {
  let w = street(t, "dawn") + zap(t, 760, 880, { expr: "worried", cap: "#444", look: 0.9 }).svg;
  w += FL(t, 1250, 892, 95, { top: "#b08ad8", bun: true, hairC: "#ddd", h: 280, expr: "happy", talk: talkAmt(t, "K") });
  return { w, cam: [1000, 620, 1.35], hud: hudE("4:05 AM"), ov: bubble(1250, 330, "WANT SOME TEA?", clamp(lt / 0.4), 48, 1) };
});
S(83, (t, lt) => {
  let w = busInterior(t, { dawn: true }) + zap(t, 1500, 820, { expr: "happy", cap: "#444", sit: 1 }).svg;
  w += `<g transform="translate(1380 700)"><rect x="-26" y="0" width="52" height="40" rx="8" fill="#fff"/><path d="M-10 -10 q10 -22 0 -40 M10 -10 q10 -22 0 -40" stroke="#fff" stroke-width="6" fill="none" opacity="${f(0.6 + Math.sin(t * 5) * 0.3)}"/></g>`;
  return { w, cam: [1300, 600, 1.2], hud: hudE("DAWN"), ov: popText(960, 200, "BEST TEA EVER", clamp((lt - 1.5) / 1), 110, "#ffd21f", -2) + heartsUp(t, 8, 900, 1700, 1000, 500) };
});
// ---- s11 the park bench ----
S(84, (t, lt) => {
  let w = hillPark(t) + zap(t, 300 + lt * 120, 840, { expr: "neutral", cap: "#444", walk: 1 }).svg;
  return { w, cam: [960, 560, 1], hud: hudE("DAWN"), ov: popText(960, 200, "WALKED ALL NIGHT", clamp(lt / 1), 110, "#fff", -2) };
});
S(85, (t, lt) => {
  let w = park(t, false) + `<rect x="1050" y="780" width="320" height="26" rx="8" fill="#8a5a2a"/><rect x="1070" y="700" width="280" height="22" rx="8" fill="#8a5a2a"/><rect x="1080" y="806" width="16" height="80" fill="#5a3a1a"/><rect x="1330" y="806" width="16" height="80" fill="#5a3a1a"/>`;
  w += `<g transform="translate(1210 765) rotate(${f(Math.sin(t * 30) * 4)})"><rect x="-22" y="-40" width="44" height="76" rx="8" fill="#222"/><rect x="-18" y="-34" width="36" height="62" rx="4" fill="#8be8ff"/></g>`;
  w += zap(t, 620, 860, { expr: "wow", cap: "#444", look: 0.9 }).svg;
  return { w, cam: [960, 580, 1.1], hud: hudE("DAWN") };
});
S(86, (t, lt) => {
  let w = park(t, false) + zap(t, 700, 860, { expr: "wow", cap: "#444", look: 0.9 }).svg;
  w += `<g transform="translate(1000 700) scale(${f(back(clamp(lt / 0.5)) * 1.6)})"><rect x="-90" y="-60" width="180" height="120" rx="26" fill="#2fb8ff"/><text x="0" y="12" text-anchor="middle" ${FONT} font-size="26" fill="#fff">1 MESSAGE</text></g>`;
  return { w, cam: [960, 580, 1.2], hud: hudE("DAWN") };
});
S(87, (t, lt) => {
  let w = navyBg(t);
  w += `<g transform="translate(960 540)"><rect x="-210" y="-380" width="420" height="760" rx="50" fill="#222" stroke="#8be8ff" stroke-width="8"/><text x="0" y="-300" text-anchor="middle" ${FONT} font-size="34" fill="#8be8ff">UNKNOWN NUMBER</text></g>`;
  w += bubble(960, 430, "ZAP? IS THAT YOU?", clamp((lt - 0.6) / 0.5), 44, 0) + bubble(960, 600, "I WOKE UP IN THE OCEAN.", clamp((lt - 2.6) / 0.5), 40, 0) + bubble(960, 770, "I'M NOT THE ONLY ONE LEFT.", clamp((lt - 4.2) / 0.5), 40, 0);
  return { w, cam: [960, 540, 1], hud: hudE("DAWN") };
});
S(88, (t, lt) => {
  let w = park(t, false) + zap(t, 960, 860, { expr: lt < 1.2 ? "wow" : "happy", cap: "#444", talk: talkAmt(t, "Z"), jump: -Math.abs(Math.sin(lt * 6)) * 24 }).svg;
  return { w, cam: [960, 600, 1.4], hud: hudE("DAWN"), ov: bubble(960, 340, "LEO? LEO!", clamp(lt / 0.3), 62, 1) + heartsUp(t, 10, 500, 1500, 1100, 600) };
});
// ---- s12 twist ----
S(89, (t, lt) => {
  let w = park(t, false) + zap(t, 960, 860, { expr: "worried", look: 0 }).svg;
  return { w, cam: [960, 640, 1.5], hud: hudE("DAWN"), ov: popText(960, 220, "NOT THE LAST MAN", clamp(lt / 0.8), 110, "#ffd21f", -2) };
});
S(90, (t, lt) => {
  let w = navyBg(t) + `<text x="960" y="520" text-anchor="middle" ${FONT} font-size="${f(380 + Math.sin(t * 3) * 14)}" fill="#fff" opacity=".9">?</text>`;
  w += `<text x="960" y="880" text-anchor="middle" ${FONT} font-size="110" fill="#ffd21f">WHO ELSE IS OUT THERE?</text>`;
  return { w, cam: [960, 540, 1], hud: hudE("DAWN") };
});
S(91, (t, lt) => {
  const end = T1(91) - T0(91);
  let w = navyBg(t) + mapPins(t, [{ t: T0(91) + 0.8, x: 700, y: 520, col: "#ff4a3a" }, { t: T0(91) + 2.2, x: 1250, y: 660, col: "#2fb8ff" }, { t: T0(91) + 4, x: 1650, y: 420, col: "#ffd21f" }], {});
  const late = lt > end - 0.5;
  let ov = "";
  if (lt > end - 1.2) ov += `<rect x="0" y="360" width="1920" height="320" fill="#000" opacity=".7"/><text x="960" y="560" text-anchor="middle" ${FONT} font-size="150" fill="#fff">TO BE CONTINUED</text>`;
  return { w, cam: [960, 540, 1], hud: hudE("DAWN"), ov };
});
