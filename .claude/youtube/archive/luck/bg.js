// ===== backgrounds (world 1920x1080, floor ~ y 840) =====
function skyRect(x, y, w, h, mode, t) {
  const g = {
    dawn: "skyDawn",
    day: "skyDay",
    set: "skySet",
    night: "skyNight",
  }[mode];
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>`;
  if (mode === "night") {
    for (let i = 0; i < 40; i++)
      s += `<circle cx="${f(x + rnd(i) * w)}" cy="${f(y + rnd(i + 7) * h * 0.7)}" r="${f(1 + rnd(i + 3) * 1.8)}" fill="#fff" opacity="${F2(0.4 + 0.5 * Math.abs(Math.sin(t * 1.5 + i)))}"/>`;
    s += `<circle cx="${f(x + w * 0.72)}" cy="${f(y + h * 0.28)}" r="${f(h * 0.5)}" fill="url(#moonG)"/><circle cx="${f(x + w * 0.72)}" cy="${f(y + h * 0.28)}" r="${f(h * 0.09)}" fill="#f4f2ff"/><circle cx="${f(x + w * 0.735)}" cy="${f(y + h * 0.26)}" r="${f(h * 0.02)}" fill="#d8d6ea"/>`;
  } else {
    const sx = x + w * (mode === "set" ? 0.6 : 0.68),
      sy = y + h * (mode === "set" ? 0.78 : mode === "dawn" ? 0.75 : 0.22);
    s += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(h * 0.6)}" fill="url(#sunG)" opacity="${mode === "day" ? 0.5 : 1}"/><circle cx="${f(sx)}" cy="${f(sy)}" r="${f(h * 0.1)}" fill="#fff6d0"/>`;
    for (const [cx, cy, sc] of [
      [0.2, 0.25, 1],
      [0.5, 0.18, 0.8],
      [0.85, 0.35, 0.7],
    ]) {
      const dx = (t * 5) % 60;
      s += `<g transform="translate(${f(x + cx * w + dx)} ${f(y + cy * h)}) scale(${(sc * h) / 360})" fill="${mode === "day" ? "#ffffff" : mode === "set" ? "#ffb0b8" : "#ffd6c0"}" opacity=".85"><ellipse rx="60" ry="16"/><ellipse cx="-30" cy="-10" rx="30" ry="18"/><ellipse cx="18" cy="-14" rx="34" ry="20"/></g>`;
    }
  }
  return s;
}
function cityLayer(x0, x1, base, hmin, hmax, col, winCol, seed, winP = 0.5) {
  let s = "",
    x = x0,
    k = seed;
  while (x < x1) {
    const w = 50 + rnd(k) * 70,
      h = hmin + rnd(k + 1) * (hmax - hmin);
    s += `<rect x="${f(x)}" y="${f(base - h)}" width="${f(w)}" height="${f(h + 4)}" fill="${col}"/>`;
    if (winCol)
      for (let wy = base - h + 12; wy < base - 10; wy += 20)
        for (let wx = x + 8; wx < x + w - 10; wx += 15)
          if (rnd(wx * 3 + wy + seed) > winP)
            s += `<rect x="${f(wx)}" y="${f(wy)}" width="7" height="10" fill="${winCol}" opacity=".9"/>`;
    x += w + 3;
    k++;
  }
  return s;
}
function windowFrame(x, y, w, h, mode, t, cross = true) {
  let s =
    `<g>` +
    `<clipPath id="wc${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#wc${x}${y})">` +
    skyRect(x, y, w, h, mode, t);
  const nightW =
    mode === "night" ? "#ffd36a" : mode === "set" ? "#ffe08a" : null;
  s += cityLayer(
    x - 20,
    x + w + 20,
    y + h * 0.92,
    h * 0.15,
    h * 0.42,
    mode === "night"
      ? "#2a2860"
      : mode === "set"
        ? "#b45a86"
        : mode === "dawn"
          ? "#d77d9a"
          : "#8fb4d8",
    null,
    x,
    0.6,
  );
  s += cityLayer(
    x - 20,
    x + w + 20,
    y + h * 1.0,
    h * 0.1,
    h * 0.3,
    mode === "night"
      ? "#1c1a48"
      : mode === "set"
        ? "#7a3a6e"
        : mode === "dawn"
          ? "#a8507e"
          : "#6f93ba",
    nightW || "#ffe9a8",
    x + 50,
    mode === "day" ? 0.9 : 0.55,
  );
  for (let i = 0; i < 8; i++)
    s += `<circle cx="${f(x + (i + 0.5) * (w / 8))}" cy="${f(y + h * 0.98 - rnd(i + x) * 18)}" r="${f(h * 0.08 + rnd(i + 9) * h * 0.03)}" fill="${mode === "night" ? "#1d3a3a" : i % 2 ? "#3f7a4e" : "#356b47"}"/>`;
  s += `</g>`;
  s += `<g fill="#fff4e6"><rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="18" rx="6"/><rect x="${x - 14}" y="${y + h - 4}" width="${w + 28}" height="20" rx="6"/><rect x="${x - 14}" y="${y - 14}" width="16" height="${h + 28}"/><rect x="${x + w - 2}" y="${y - 14}" width="16" height="${h + 28}"/>${cross ? `<rect x="${x + w / 2 - 6}" y="${y}" width="12" height="${h}"/><rect x="${x}" y="${y + h * 0.48}" width="${w}" height="10"/>` : ""}</g>`;
  s += `<rect x="${x + 6}" y="${y + 6}" width="${w * 0.18}" height="${h - 12}" fill="#fff" opacity=".08"/>`;
  return s + `</g>`;
}
function rays(x, y, dx, n, w, len, t, grad = "ray", op = 0.5) {
  let s = `<g style="mix-blend-mode:screen">`;
  for (let i = 0; i < n; i++) {
    const a = 0.75 + 0.25 * Math.sin(t * 0.7 + i * 1.7);
    s += `<path d="M${f(x + i * w)} ${f(y)} L${f(x + i * w + w * 0.7)} ${f(y)} L${f(x + i * w * 1.3 + dx + w)} ${f(y + len)} L${f(x + i * w * 1.3 + dx - w * 0.3)} ${f(y + len)}Z" fill="url(#${grad})" opacity="${F2(op * a)}" filter="url(#blur16)"/>`;
  }
  return s + `</g>`;
}
function motes(x, y, w, h, t, n = 40, col = "#fff4c8") {
  let s = "";
  for (let i = 0; i < n; i++) {
    const px = x + rnd(i) * w + Math.sin(t * 0.4 + i) * 30,
      py = y + ((rnd(i + 3) * h + t * (8 + rnd(i + 5) * 14)) % h);
    s += `<circle cx="${f(px)}" cy="${f(py)}" r="${f(1.5 + rnd(i + 7) * 2.5)}" fill="${col}" opacity="${F2(0.3 + 0.35 * Math.sin(t * 2 + i))}"/>`;
  }
  return s;
}
function woodFloor(y, col1 = "#c07a52", col2 = "#6e3f45") {
  let s = `<linearGradient id="fl${y}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col1}"/><stop offset="1" stop-color="${col2}"/></linearGradient><rect x="-600" y="${y}" width="3120" height="700" fill="url(#fl${y})"/>`;
  for (let yy = y + 24, k = 0; yy < y + 600; yy += 30 + (yy - y) * 0.15, k++) {
    s += `<rect x="-600" y="${f(yy)}" width="3120" height="3" fill="#4a2228" opacity=".25"/>`;
    for (let j = 0; j < 7; j++)
      s += `<rect x="${f(-600 + ((rnd(k * 9 + j) * 3120) | 0))}" y="${f(yy - 30 - (yy - y) * 0.15)}" width="3" height="${f(30 + (yy - y) * 0.15)}" fill="#4a2228" opacity=".18"/>`;
  }
  s += `<rect x="-600" y="${y}" width="3120" height="16" fill="#3a1c2c" opacity=".35" filter="url(#blur8)"/>`;
  return s;
}
function wallpaper(col1, col2, stripe = 0.05) {
  return (
    `<linearGradient id="wp${col1.slice(1)}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${col2}"/><stop offset=".55" stop-color="${col1}"/><stop offset="1" stop-color="${col2}"/></linearGradient><rect x="-600" y="-300" width="3120" height="1200" fill="url(#wp${col1.slice(1)})"/>` +
    Array.from(
      { length: 36 },
      (_, i) =>
        `<rect x="${-600 + i * 90}" y="-300" width="40" height="1200" fill="#fff" opacity="${stripe}"/>`,
    ).join("")
  );
}

// ---- Zap's bedroom ----
function bedroom(t, mode = "dawn") {
  const night = mode === "night";
  let s = wallpaper(
    night ? "#3d3a78" : "#a8d4e6",
    night ? "#232258" : "#6fa0c0",
    0.05,
  );
  s += `<rect x="-600" y="700" width="3120" height="140" fill="${night ? "#2c2a66" : "#5f93b4"}"/><rect x="-600" y="696" width="3120" height="12" fill="${night ? "#4a4890" : "#eaf6ff"}"/>`;
  s += windowFrame(
    760,
    170,
    460,
    400,
    night ? "night" : mode === "day" ? "day" : "dawn",
    t,
  );
  // curtains
  for (const [x, d] of [
    [700, 1],
    [1280, -1],
  ])
    s += `<path d="M${x} 130 Q${x + d * 40} 360 ${x + d * 20} 640 L${x + d * 70} 640 Q${x + d * 90} 380 ${x + d * 70} 130Z" fill="${night ? "#7a3a7a" : "#ffb35c"}"/><path d="M${x} 130 Q${x + d * 40} 360 ${x + d * 20} 640 L${x + d * 34} 640 Q${x + d * 50} 380 ${x + d * 22} 130Z" fill="#000" opacity=".15"/>`;
  s += `<rect x="660" y="118" width="660" height="16" rx="8" fill="#6a4a3a"/>`;
  // posters
  s += `<g transform="translate(1480 250) rotate(-3)"><rect x="-90" y="-120" width="180" height="240" rx="6" fill="#1d2a6b"/><path d="M0 -80 l26 70 h-52z" fill="#e8e8f8"/><rect x="-14" y="-10" width="28" height="60" fill="#e8e8f8"/><path d="M-14 50 l-22 26 h22z M14 50 l22 26 h-22z" fill="#ff5a5a"/><path d="M-10 52 q10 40 20 0" fill="#ffb02e"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${f(-80 + rnd(i) * 160)}" cy="${f(-110 + rnd(i + 4) * 220)}" r="2" fill="#fff"/>`).join("")}<text y="100" text-anchor="middle" ${FONT} font-size="22" fill="#ffd21f">TO THE MOON</text></g>`;
  s += `<g transform="translate(1720 280) rotate(4)"><rect x="-70" y="-90" width="140" height="180" rx="6" fill="#ffd21f"/><circle cx="0" cy="-10" r="44" fill="#111"/><circle cx="-14" cy="-16" r="10" fill="#fff"/><circle cx="14" cy="-16" r="10" fill="#fff"/><path d="M-4 -56 l14 -22 h-8 l12 -18" stroke="#ffd21f" stroke-width="6" fill="none"/><text y="76" text-anchor="middle" ${FONT} font-size="20" fill="#14101f">ZAP</text></g>`;
  // shelf with toys
  s += `<rect x="200" y="380" width="260" height="14" rx="4" fill="#8a5a3a"/><rect x="220" y="330" width="40" height="50" rx="6" fill="#ff5a5a"/><rect x="270" y="310" width="34" height="70" rx="6" fill="#3a8cff"/><circle cx="350" cy="352" r="28" fill="#ffb02e"/><path d="M330 352 h40 M350 332 v40" stroke="#e08a00" stroke-width="3"/><rect x="390" y="340" width="50" height="40" rx="4" fill="#7dd87d"/>`;
  // bed
  s += `<g><rect x="80" y="610" width="620" height="230" rx="18" fill="#8a5a3a"/><rect x="60" y="520" width="40" height="320" rx="14" fill="#6a4228"/><rect x="680" y="600" width="36" height="240" rx="12" fill="#6a4228"/>
  <rect x="96" y="600" width="590" height="80" rx="28" fill="#f4f0ff"/><rect x="110" y="570" width="170" height="70" rx="30" fill="#ffffff"/><rect x="300" y="640" width="390" height="120" rx="34" fill="${night ? "#2a6f8a" : "#2fbfb0"}"/><path d="M300 690 Q490 660 690 700" stroke="#ffffff" stroke-width="6" opacity=".3" fill="none"/><rect x="300" y="740" width="390" height="18" rx="9" fill="#000" opacity=".12"/></g>`;
  // nightstand + lamp + clock
  s += `<rect x="760" y="700" width="160" height="140" rx="10" fill="#a0683e"/><rect x="772" y="740" width="136" height="6" fill="#7a4a28"/><circle cx="840" cy="770" r="8" fill="#ffd21f"/><path d="M800 700 l10 -80 h60 l10 80z" fill="${night ? "#ffd98a" : "#ffe9b0"}"/><rect x="836" y="640" width="8" height="60" fill="#5a3a2a"/>`;
  s += `<g transform="translate(880 680)"><rect x="-26" y="-22" width="52" height="34" rx="8" fill="#ff5a5a"/><text y="2" text-anchor="middle" ${FONT} font-size="16" fill="#fff">7:00</text></g>`;
  s += woodFloor(
    840,
    night ? "#5a4a7a" : "#c98e5e",
    night ? "#2a2048" : "#7a4a48",
  );
  s += `<ellipse cx="1150" cy="960" rx="380" ry="60" fill="${night ? "#5a3a8a" : "#ff8fb0"}"/><ellipse cx="1150" cy="960" rx="320" ry="46" fill="none" stroke="${night ? "#8a6ac0" : "#ffd0de"}" stroke-width="8"/>`;
  // light patch
  s += `<path d="M760 850 L1220 850 L1080 1150 L480 1150Z" fill="url(#patch)" style="mix-blend-mode:screen" opacity="${night ? 0.25 : 0.9}"/>`;
  return s;
}
function bedroomLight(t, mode = "dawn") {
  if (mode === "night")
    return (
      rays(770, 180, -260, 4, 110, 920, t, "rayB", 0.35) +
      `<rect x="-600" y="-300" width="3120" height="1600" fill="#101040" opacity=".35"/><circle cx="840" cy="640" r="260" fill="url(#lampG)" opacity=".55"/>`
    );
  return (
    rays(770, 180, -300, 4, 110, 920, t, "ray", 0.55) +
    motes(900, 250, 700, 700, t)
  );
}

// ---- kitchen (morning) ----
function kitchen(t) {
  let s = wallpaper("#f7cf9e", "#c9877a", 0.04);
  s += windowFrame(1000, 190, 460, 360, "dawn", t);
  s += `<path d="M930 150 Q960 360 945 600 L1000 600 Q1015 380 990 150Z" fill="#ff8fa0"/><path d="M1470 150 Q1445 380 1460 600 L1515 600 Q1530 360 1530 150Z" fill="#ff8fa0"/><rect x="900" y="140" width="660" height="16" rx="8" fill="#8a5a3a"/>`;
  for (const [x, w] of [
    [520, 190],
    [720, 190],
    [1560, 170],
  ])
    s += `<rect x="${x}" y="150" width="${w}" height="240" rx="10" fill="#2fb3a2"/><rect x="${x + 14}" y="166" width="${w - 28}" height="208" rx="8" fill="none" stroke="#1f8a80" stroke-width="5"/><rect x="${x + w - 40}" y="330" width="10" height="34" rx="5" fill="#fbf2df"/><rect x="${x}" y="384" width="${w}" height="10" rx="4" fill="#176d66"/>`;
  s += `<rect x="500" y="520" width="1260" height="130" fill="#d7f0e8"/>`;
  for (let y = 520; y < 650; y += 32)
    for (let x = 500 + ((y / 32) % 2) * 30; x < 1760; x += 60)
      s += `<rect x="${x}" y="${y}" width="58" height="30" rx="3" fill="none" stroke="#b5d9cf" stroke-width="3"/>`;
  s += `<rect x="490" y="640" width="1260" height="26" rx="8" fill="#fff6ea"/><rect x="505" y="668" width="1230" height="160" fill="#25998e"/>`;
  for (let x = 505; x < 1735; x += 205)
    s += `<rect x="${x + 10}" y="680" width="185" height="136" rx="8" fill="none" stroke="#1c7672" stroke-width="5"/><rect x="${x + 82}" y="696" width="40" height="9" rx="4" fill="#fbf2df"/>`;
  s += `<rect x="1290" y="632" width="230" height="12" rx="4" fill="#2b2735"/><rect x="1290" y="606" width="120" height="22" rx="10" fill="#e2584f"/><rect x="1405" y="612" width="90" height="10" rx="5" fill="#3a2a2a"/>`;
  for (const i of [0, 1])
    s += `<path d="M${1330 + i * 40} 600 q-14 -30 0 -60 q14 -30 0 -60" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="${F2(0.25 + 0.15 * Math.sin(t * 2 + i))}" transform="translate(${f(Math.sin(t * 1.5 + i) * 6)} ${f(-((t * 30 + i * 40) % 40))})" filter="url(#blur2)"/>`;
  s += `<rect x="640" y="582" width="110" height="60" rx="18" fill="#ff9a3c"/><path d="M880 640 l-10 -50 h60 l-10 50z" fill="#e07a4f"/>`;
  for (let i = 0; i < 7; i++)
    s += `<ellipse cx="${900 + (i - 3) * 9}" cy="${560 - rnd(i) * 20}" rx="10" ry="34" fill="${i % 2 ? "#4caf50" : "#3d9a46"}" transform="rotate(${(i - 3) * 14} ${900 + (i - 3) * 9} 590)"/>`;
  s += `<rect x="1760" y="300" width="230" height="530" rx="22" fill="#e8ecfa"/><rect x="1760" y="480" width="230" height="6" fill="#9aa5c8"/><rect x="1778" y="360" width="10" height="90" rx="5" fill="#8f99bd"/><rect x="1778" y="520" width="10" height="120" rx="5" fill="#8f99bd"/>`;
  s += `<circle cx="400" cy="250" r="56" fill="#fff8ef" stroke="#e2584f" stroke-width="10"/><path d="M400 250 v-32 M400 250 l24 10" stroke="#222" stroke-width="6" stroke-linecap="round"/>`;
  s += woodFloor(826);
  s += `<path d="M990 840 L1480 840 L1300 1180 L700 1180Z" fill="url(#patch)" style="mix-blend-mode:screen"/>`;
  // table with red envelope
  s += `<g><rect x="330" y="760" width="12" height="150" fill="#7a4526"/><rect x="600" y="760" width="12" height="150" fill="#7a4526"/><rect x="300" y="742" width="340" height="24" rx="8" fill="#c98a4a"/><rect x="300" y="760" width="340" height="8" fill="#9a6235"/>
  <g transform="translate(540 735) rotate(-6)"><rect x="-44" y="-16" width="88" height="34" rx="3" fill="#e84a4a"/><path d="M-44 -16 L0 6 L44 -16" stroke="#a82a2a" stroke-width="3" fill="none"/><text y="30" text-anchor="middle" ${FONT} font-size="11" fill="#fff" opacity="0">.</text></g>
  <ellipse cx="420" cy="732" rx="56" ry="18" fill="#7ec8e3"/><circle cx="405" cy="720" r="15" fill="#ff4d4d"/><circle cx="432" cy="716" r="15" fill="#ffcf3a"/></g>`;
  s += `<rect x="468" y="-300" width="4" height="430" fill="#2a2030"/><path d="M420 160 L520 160 L500 128 L440 128Z" fill="#2f2f3a"/><ellipse cx="470" cy="166" rx="16" ry="10" fill="#fff3c0"/><circle cx="470" cy="300" r="260" fill="url(#lampG)" opacity=".45"/>`;
  return s;
}
const kitchenLight = (t) =>
  rays(1010, 200, -300, 4, 110, 900, t) + motes(900, 300, 560, 700, t);

// ---- corner store (evening) ----
function store(t) {
  let s = wallpaper("#f3e3c4", "#b88a7a", 0.03);
  // back shelves full of snacks
  const cols = [
    "#ff5a5a",
    "#ffb02e",
    "#3a8cff",
    "#7dd87d",
    "#ff7fc0",
    "#a070ff",
    "#ffe14a",
    "#2fbfb0",
  ];
  for (let r = 0; r < 4; r++) {
    const y = 230 + r * 130;
    s += `<rect x="140" y="${y + 96}" width="1000" height="16" rx="4" fill="#8a5a3a"/>`;
    for (let i = 0; i < 18; i++) {
      const x = 150 + i * 55 + rnd(i + r * 20) * 6,
        hh = 60 + rnd(i * 3 + r) * 30,
        c = cols[(i + r * 3) % 8];
      s += `<rect x="${f(x)}" y="${f(y + 96 - hh)}" width="46" height="${f(hh)}" rx="6" fill="${c}"/><rect x="${f(x + 6)}" y="${f(y + 96 - hh + 12)}" width="34" height="12" rx="3" fill="#fff" opacity=".7"/>`;
    }
  }
  // drinks fridge glowing
  s += `<rect x="1220" y="170" width="380" height="670" rx="16" fill="#3a3f5a"/><rect x="1240" y="190" width="160" height="630" rx="8" fill="#bfeaff" opacity=".9"/><rect x="1420" y="190" width="160" height="630" rx="8" fill="#bfeaff" opacity=".9"/>`;
  for (let r = 0; r < 5; r++)
    for (let i = 0; i < 8; i++) {
      const x = 1250 + i * 42 + (i > 3 ? 20 : 0),
        y = 230 + r * 120;
      s += `<rect x="${x}" y="${y}" width="26" height="80" rx="10" fill="${cols[(i + r) % 8]}"/><rect x="${x + 6}" y="${y + 24}" width="14" height="22" fill="#fff" opacity=".6"/>`;
    }
  s += `<rect x="1240" y="190" width="340" height="630" fill="#fff" opacity=".12"/><circle cx="1410" cy="500" r="380" fill="url(#cyanG)" opacity=".25"/>`;
  // neon sign
  const nf = 0.85 + 0.15 * Math.sin(t * 13) * (Math.sin(t * 2.3) > 0.9 ? 1 : 0);
  s += `<g filter="url(#glow)" opacity="${F2(nf)}"><text x="640" y="150" text-anchor="middle" ${FONT} font-size="70" fill="none" stroke="#ff4fa8" stroke-width="6">OPEN 24/7</text></g>`;
  // counter + register

  s += `<g transform="translate(1680 560)"><rect x="-80" y="0" width="160" height="62" rx="10" fill="#2b2735"/><rect x="-60" y="-70" width="120" height="70" rx="8" fill="#3a3550"/><rect x="-50" y="-62" width="100" height="40" rx="4" fill="#5fe08a"/><text y="-34" text-anchor="middle" ${FONT} font-size="24" fill="#0a3a1a">$20.00</text></g>`;
  // gum rack / candy
  s += `<rect x="1110" y="560" width="140" height="62" rx="8" fill="#ffb02e"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${1118 + i * 22}" y="568" width="16" height="46" rx="3" fill="${cols[i]}"/>`).join("")}`;
  // floor checkers
  s += `<rect x="-600" y="840" width="3120" height="500" fill="#d8d2e8"/>`;
  for (let r = 0; r < 6; r++)
    for (let i = -8; i < 30; i++)
      if ((i + r) % 2)
        s += `<rect x="${i * 100}" y="${840 + r * 50}" width="100" height="50" fill="#a89ec8" opacity=".55"/>`;
  s += `<rect x="-600" y="840" width="3120" height="16" fill="#3a1c2c" opacity=".3" filter="url(#blur8)"/>`;
  // hanging lamps
  for (const x of [400, 800, 1500])
    s += `<rect x="${x - 2}" y="-300" width="4" height="380" fill="#222"/><path d="M${x - 50} 110 L${x + 50} 110 L${x + 30} 78 L${x - 30} 78Z" fill="#2a8a7a"/><circle cx="${x}" cy="260" r="200" fill="url(#lampG)" opacity=".35"/>`;
  return s;
}

// ---- school hallway ----
function hallway(t) {
  let s = `<rect x="-600" y="-300" width="3120" height="1200" fill="#f1e6d6"/><rect x="-600" y="560" width="3120" height="290" fill="#e0cfb8"/>`;
  // tall windows with light
  for (const x of [-300, 760, 1820])
    s += windowFrame(x, 110, 300, 380, "day", t, true);
  // lockers rows
  const lc = ["#2f7fd6", "#2f9fd6"];
  for (let i = -6; i < 32; i++) {
    const x = i * 84;
    if ((x > 720 && x < 1120) || (x > 1780 && x < 2180) || (x > -340 && x < 60))
      continue;
    s += `<rect x="${x}" y="300" width="80" height="540" rx="4" fill="${lc[i & 1]}"/><rect x="${x + 6}" y="306" width="68" height="250" rx="3" fill="none" stroke="#1d5fa8" stroke-width="3"/><rect x="${x + 6}" y="566" width="68" height="268" rx="3" fill="none" stroke="#1d5fa8" stroke-width="3"/>`;
    for (let v = 0; v < 4; v++)
      s += `<rect x="${x + 22}" y="${330 + v * 12}" width="36" height="4" rx="2" fill="#1d5fa8"/>`;
    s += `<rect x="${x + 60}" y="420" width="8" height="40" rx="3" fill="#cfd8e8"/><rect x="${x + 4}" y="300" width="10" height="540" fill="#fff" opacity=".12"/>`;
  }
  // posters / banner
  s += `<g transform="translate(1250 200) rotate(-2)"><rect x="-150" y="-50" width="300" height="100" rx="10" fill="#ffd21f"/><text y="16" text-anchor="middle" ${FONT} font-size="44" fill="#d6343c">GO TIGERS!</text></g>`;
  s += `<g transform="translate(160 240) rotate(3)"><rect x="-80" y="-60" width="160" height="120" rx="6" fill="#ff7fc0"/><text y="-12" text-anchor="middle" ${FONT} font-size="22" fill="#fff">SCIENCE</text><text y="20" text-anchor="middle" ${FONT} font-size="22" fill="#fff">FAIR</text></g>`;
  // floor glossy
  s += `<linearGradient id="hfl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8cde0"/><stop offset="1" stop-color="#9a8eb0"/></linearGradient><rect x="-600" y="840" width="3120" height="500" fill="url(#hfl)"/>`;
  for (let i = -8; i < 30; i++)
    s += `<rect x="${i * 120}" y="840" width="3" height="400" fill="#8a7ea0" opacity=".35" transform="skewX(${(i * 120 - 960) / 40})"/>`;
  for (const x of [-300, 760, 1820])
    s += `<rect x="${x}" y="850" width="300" height="160" fill="#fff" opacity=".18" filter="url(#blur16)"/>`;
  s += `<rect x="-600" y="840" width="3120" height="14" fill="#3a1c2c" opacity=".3" filter="url(#blur8)"/>`;
  return s;
}
const hallLight = (t) =>
  rays(770, 120, -200, 3, 100, 900, t, "ray", 0.45) +
  rays(1830, 120, -200, 3, 100, 900, t, "ray", 0.45) +
  motes(700, 200, 1200, 700, t, 30);

// ---- bathroom mirror ----
function bathroom(t) {
  let s = `<rect x="-600" y="-300" width="3120" height="1700" fill="#cfeef0"/>`;
  for (let y = -300; y < 1300; y += 60)
    for (let x = -600 + ((y / 60) & 1) * 30; x < 2520; x += 60)
      s += `<rect x="${x}" y="${y}" width="58" height="58" rx="4" fill="none" stroke="#a9d8dc" stroke-width="3"/>`;
  s += `<rect x="560" y="120" width="800" height="560" rx="30" fill="#e8f6ff" stroke="#c4a878" stroke-width="18"/><rect x="580" y="140" width="760" height="520" rx="22" fill="#bfe2ef"/><path d="M640 160 L760 160 L620 400 L600 300Z" fill="#fff" opacity=".35"/><path d="M800 160 L840 160 L640 520 L620 470Z" fill="#fff" opacity=".25"/>`;
  s += `<rect x="620" y="80" width="680" height="34" rx="17" fill="#fff6d0"/><circle cx="960" cy="100" r="420" fill="url(#lampG)" opacity=".4"/>`;
  s += `<rect x="520" y="720" width="880" height="40" rx="14" fill="#ffffff"/><ellipse cx="960" cy="740" rx="160" ry="16" fill="#b6d8e6"/><rect x="940" y="690" width="16" height="40" rx="6" fill="#c8ccd8"/><path d="M948 690 q0 -24 30 -24" stroke="#c8ccd8" stroke-width="10" fill="none"/>`;
  s += `<rect x="560" y="760" width="800" height="200" fill="#e8eef8"/><rect x="1560" y="300" width="20" height="300" fill="#c8a878"/><rect x="1500" y="320" width="140" height="300" rx="12" fill="#ff8fa0"/>`;
  s += `<rect x="-600" y="960" width="3120" height="300" fill="#9fc8d0"/>`;
  return s;
}

// ---- suburban street ----
function street(t, mode = "day", o = {}) {
  let s = skyRect(-600, -300, 3120, 1000, mode, t);
  const night = mode === "night";
  s += cityLayer(
    -600,
    2520,
    560,
    120,
    300,
    mode === "set" ? "#9a4a7a" : mode === "day" ? "#9fbfe0" : "#d77d9a",
    mode === "set" ? "#ffe08a" : null,
    3,
    0.6,
  );
  // trees back
  for (let i = 0; i < 22; i++) {
    const x = -560 + i * 150 + rnd(i) * 40;
    s += `<circle cx="${f(x)}" cy="${f(560 - rnd(i + 3) * 40)}" r="${f(70 + rnd(i + 5) * 40)}" fill="${mode === "set" ? "#5a3a6a" : "#3f8a5a"}"/>`;
  }
  // houses
  const hc = ["#ffcf8a", "#9fd0ff", "#ffb0c0", "#c8f0b0", "#e0c0ff"];
  for (let i = 0; i < 7; i++) {
    const x = -500 + i * 420,
      w = 340,
      base = 830,
      hh = 300 + rnd(i) * 60,
      c = hc[i % 5];
    if (o.home && i === 3) continue;
    s += `<rect x="${x}" y="${f(base - hh)}" width="${w}" height="${f(hh)}" fill="${c}"/><path d="M${x - 30} ${f(base - hh)} L${x + w / 2} ${f(base - hh - 140)} L${x + w + 30} ${f(base - hh)}Z" fill="${["#c0504a", "#5a6aa0", "#8a5a3a"][i % 3]}"/>`;
    s += `<rect x="${x + 40}" y="${f(base - hh + 50)}" width="90" height="80" rx="6" fill="${mode === "set" ? "#ffe08a" : "#bfe4ff"}"/><rect x="${x + 200}" y="${f(base - hh + 50)}" width="90" height="80" rx="6" fill="${mode === "set" ? "#ffd06a" : "#bfe4ff"}"/><rect x="${x + 140}" y="${f(base - 160)}" width="70" height="160" rx="6" fill="#8a4f2b"/>`;
    s += `<rect x="${x}" y="${f(base - hh)}" width="${w}" height="${f(hh)}" fill="url(#shadeL)" opacity=".6"/>`;
  }
  if (o.home) {
    const x = 760,
      w = 400,
      base = 830,
      hh = 360;
    s += `<rect x="${x}" y="${base - hh}" width="${w}" height="${hh}" fill="#ffe0a8"/><path d="M${x - 40} ${base - hh} L${x + w / 2} ${base - hh - 170} L${x + w + 40} ${base - hh}Z" fill="#c0504a"/>`;
    s += `<rect x="${x + 30}" y="${base - hh + 60}" width="110" height="100" rx="6" fill="#bfe4ff"/><rect x="${x + 260}" y="${base - hh + 60}" width="110" height="100" rx="6" fill="#bfe4ff"/>`;
    s += `<rect x="${x + 140}" y="${base - 230}" width="120" height="230" rx="8" fill="#6a3a20"/><rect x="${x + 150}" y="${base - 222}" width="100" height="214" rx="6" fill="#2a1410"/><circle cx="${x + 240}" cy="${base - 110}" r="8" fill="#ffd21f"/><rect x="${x + 120}" y="${base - 10}" width="160" height="14" rx="4" fill="#8a7a70"/>`;
  }
  // sidewalk + road
  s += `<rect x="-600" y="830" width="3120" height="70" fill="#cfc6d6"/>`;
  for (let i = -6; i < 26; i++)
    s += `<rect x="${i * 110}" y="830" width="3" height="70" fill="#a89eb6"/>`;
  s += `<rect x="-600" y="900" width="3120" height="12" fill="#8a8098"/><rect x="-600" y="912" width="3120" height="400" fill="${mode === "set" ? "#4a3a5a" : "#5a5a6e"}"/>`;
  for (let i = -6; i < 26; i++)
    s += `<rect x="${i * 160 + 40}" y="1010" width="80" height="10" rx="5" fill="#f0e6a0" opacity=".8"/>`;
  // lamp posts
  for (const x of [-200, 620, 1460, 2300])
    s += `<rect x="${x}" y="560" width="10" height="290" fill="#2a2a3a"/><path d="M${x + 5} 560 q40 -10 60 10" stroke="#2a2a3a" stroke-width="8" fill="none"/><ellipse cx="${x + 62}" cy="576" rx="16" ry="8" fill="${mode === "set" || night ? "#fff2b0" : "#e8e8f0"}"/>${mode === "set" ? `<circle cx="${x + 62}" cy="600" r="80" fill="url(#lampG)" opacity=".6"/>` : ""}`;
  if (mode === "set")
    s += `<rect x="-600" y="-300" width="3120" height="1600" fill="#ff8a40" opacity=".08" style="mix-blend-mode:screen"/>`;
  return s;
}

// ---- mom's room at night ----
function momRoom(t, lampOn = true) {
  let s = wallpaper("#5a4a8a", "#2a2050", 0.04);
  s += windowFrame(1250, 200, 360, 340, "night", t);
  s += `<path d="M1190 160 Q1220 360 1205 600 L1250 600 Q1265 380 1240 160Z" fill="#6a3a6a"/><path d="M1670 160 Q1645 380 1660 600 L1705 600 Q1720 360 1700 160Z" fill="#6a3a6a"/>`;
  // bed
  s += `<rect x="300" y="560" width="760" height="280" rx="20" fill="#6a4a3a"/><rect x="280" y="440" width="44" height="400" rx="14" fill="#4a3022"/><rect x="320" y="620" width="720" height="90" rx="30" fill="#efe6ff"/><rect x="340" y="590" width="200" height="70" rx="30" fill="#ffffff"/><rect x="560" y="690" width="480" height="120" rx="34" fill="#8e5bd6"/>`;
  // photo frames
  s += `<g transform="translate(700 330)"><rect x="-90" y="-70" width="180" height="140" rx="6" fill="#c8a878"/><rect x="-78" y="-58" width="156" height="116" fill="#ffe0b0"/><circle cx="-30" cy="0" r="26" fill="#111"/><circle cx="30" cy="-8" r="30" fill="#111"/><circle cx="30" cy="-44" r="12" fill="#7a3f17"/></g>`;
  // nightstand + lamp
  s += `<rect x="1100" y="690" width="150" height="150" rx="10" fill="#7a4a28"/><path d="M1130 690 l10 -90 h70 l10 90z" fill="${lampOn ? "#ffd98a" : "#7a6a5a"}"/>`;
  s += `<g transform="translate(1180 680) rotate(-8)"><rect x="-40" y="-14" width="80" height="30" rx="3" fill="#e84a4a"/><path d="M-40 -14 L0 6 L40 -14" stroke="#a82a2a" stroke-width="3" fill="none"/></g>`;
  s += woodFloor(840, "#4a3a6a", "#221838");
  s += `<rect x="-600" y="-300" width="3120" height="1600" fill="#0a0a30" opacity=".35"/>`;
  if (lampOn)
    s += `<circle cx="1175" cy="640" r="420" fill="url(#lampG)" opacity=".75"/>`;
  return s;
}

// ---- golden hour corner: bus stop, violinist, library ----
function corner(t) {
  let s = street(t, "set");
  // bus stop shelter
  s += `<g transform="translate(560 0)"><rect x="0" y="560" width="12" height="290" fill="#3a3a4a"/><rect x="300" y="560" width="12" height="290" fill="#3a3a4a"/><rect x="-20" y="540" width="352" height="26" rx="6" fill="#3a3a4a"/><rect x="12" y="566" width="288" height="200" fill="#bfe4ff" opacity=".35"/><rect x="40" y="760" width="230" height="18" rx="6" fill="#8a5a3a"/><rect x="50" y="778" width="10" height="60" fill="#5a3a2a"/><rect x="250" y="778" width="10" height="60" fill="#5a3a2a"/><g transform="translate(-60 480)"><rect x="-4" y="0" width="8" height="360" fill="#3a3a4a"/><circle cx="0" cy="0" r="34" fill="#2f6fe0"/><text y="10" text-anchor="middle" ${FONT} font-size="30" fill="#fff">B</text></g></g>`;
  // library facade on the right
  s += `<g transform="translate(1500 0)"><rect x="0" y="440" width="560" height="400" fill="#e8d8c0"/><path d="M-30 440 L280 320 L590 440Z" fill="#c8b090"/>${[60, 180, 300, 420].map((x) => `<rect x="${x}" y="470" width="40" height="370" fill="#f4ead8"/><rect x="${x - 6}" y="466" width="52" height="14" fill="#d8c8a8"/>`).join("")}<text x="280" y="420" text-anchor="middle" ${FONT} font-size="34" fill="#7a5a3a">LIBRARY</text></g>`;
  return s;
}

// ---- schoolyard at sunset ----
function schoolyard(t) {
  let s = skyRect(-600, -300, 3120, 1040, "set", t);
  s += `<rect x="-200" y="420" width="1400" height="420" fill="#6a3a5a"/><path d="M-240 420 L500 300 L1240 420Z" fill="#4a2a4a"/>`;
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < 9; i++)
      s += `<rect x="${-140 + i * 150}" y="${470 + r * 110}" width="90" height="70" rx="4" fill="${rnd(i + r * 9) > 0.4 ? "#ffd06a" : "#3a2040"}" opacity=".9"/>`;
  s += `<rect x="400" y="660" width="200" height="180" fill="#3a2040"/><text x="500" y="400" text-anchor="middle" ${FONT} font-size="40" fill="#ffd06a" opacity=".7">SCHOOL</text>`;
  // fence
  for (let i = -6; i < 26; i++)
    s += `<rect x="${i * 100}" y="700" width="8" height="140" fill="#2a1a30"/>`;
  s += `<rect x="-600" y="710" width="3120" height="8" fill="#2a1a30"/><rect x="-600" y="780" width="3120" height="8" fill="#2a1a30"/>`;
  // hoop
  s += `<rect x="1600" y="420" width="14" height="420" fill="#2a1a30"/><rect x="1560" y="400" width="140" height="90" rx="6" fill="#f4eaff" opacity=".85"/><ellipse cx="1630" cy="500" rx="40" ry="10" fill="none" stroke="#ff6a3a" stroke-width="6"/>`;
  s += `<linearGradient id="yard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0607a"/><stop offset="1" stop-color="#4a2a4a"/></linearGradient><rect x="-600" y="840" width="3120" height="500" fill="url(#yard)"/>`;
  s += `<path d="M1000 840 L1500 840 L2400 1300 L400 1300Z" fill="#ffb070" opacity=".18"/>`;
  return s;
}
const sunsetLight = (t) =>
  rays(1100, 300, -900, 5, 140, 900, t, "ray", 0.35) +
  motes(400, 300, 1400, 600, t, 30, "#ffe0b0");

// ---- blueprint board for math/graphics ----
function board(t) {
  let s = `<rect x="-600" y="-300" width="3120" height="1700" fill="url(#bp)"/>`;
  for (let x = -600; x < 2520; x += 60)
    s += `<rect x="${x}" y="-300" width="2" height="1700" fill="#5f8fff" opacity=".18"/>`;
  for (let y = -300; y < 1400; y += 60)
    s += `<rect x="-600" y="${y}" width="3120" height="2" fill="#5f8fff" opacity=".18"/>`;
  s += `<circle cx="960" cy="540" r="700" fill="url(#cyanG)" opacity=".08"/>`;
  return s;
}

function storeFront(t) {
  return `<rect x="1000" y="640" width="900" height="210" rx="14" fill="#c4473f"/><rect x="990" y="620" width="920" height="30" rx="10" fill="#f6e8d8"/><rect x="1060" y="660" width="780" height="10" fill="#000" opacity=".15"/><g transform="translate(1680 560)"><rect x="-80" y="0" width="160" height="62" rx="10" fill="#2b2735"/><rect x="-60" y="-70" width="120" height="70" rx="8" fill="#3a3550"/><rect x="-50" y="-62" width="100" height="40" rx="4" fill="#5fe08a"/><text y="-34" text-anchor="middle" ${FONT} font-size="24" fill="#0a3a1a">$20.00</text></g><rect x="1110" y="560" width="140" height="62" rx="8" fill="#ffb02e"/>`;
}
function lockerDent(x, y) { return `<ellipse cx="${x}" cy="${y}" rx="70" ry="90" fill="#123a70" opacity=".55"/><ellipse cx="${x - 8}" cy="${y - 10}" rx="50" ry="66" fill="#2a6ac0" opacity=".6"/><path d="M${x - 30} ${y - 40} q20 30 0 70 M${x + 25} ${y - 50} q-15 40 5 80" stroke="#0d2a50" stroke-width="5" fill="none" opacity=".6"/>`; }
