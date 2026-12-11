// Style test still: cinematic muted 3D-ish environment + DOF + big pale heads (competitor look)
const L = "#1d1826";
function hallwayBG() {
  // one-point perspective hallway, vanishing point VP
  const VX = 1180,
    VY = 470;
  let s = `<rect width="1920" height="1080" fill="#6f6488"/>`;
  // ceiling
  s += `<path d="M0 0 H1920 L${VX + 260} ${VY - 170} H${VX - 260}Z" fill="#7c7196"/>`;
  for (let i = 0; i < 4; i++) {
    const k = 0.25 + i * 0.22,
      w = 300 * (1 - k * 0.8);
    const y = lerp(40, VY - 165, k);
    s += `<path d="M${F(VX - w)} ${F(y)} h${F(2 * w)} l${F(-w * 0.15)} ${F(18 * (1 - k))} h${F(-1.7 * w)}Z" fill="#e8e2f4" opacity=".85" stroke="${L}" stroke-width="2"/>`;
  }
  // far wall with door
  s += `<rect x="${VX - 260}" y="${VY - 170}" width="520" height="380" fill="#5d5478" stroke="${L}" stroke-width="2"/><rect x="${VX - 70}" y="${VY - 60}" width="140" height="270" fill="#46405e" stroke="${L}" stroke-width="2"/><rect x="${VX - 50}" y="${VY - 40}" width="100" height="90" fill="#a9b8e0" opacity=".7"/>`;
  // left wall with lockers receding
  s += `<path d="M0 0 L${VX - 260} ${VY - 170} V${VY + 210} L0 1080Z" fill="#665c84"/>`;
  for (let i = 0; i < 9; i++) {
    const k0 = i / 9,
      k1 = (i + 0.92) / 9;
    const x0 = lerp(-40, VX - 260, Math.pow(k0, 0.7)),
      x1 = lerp(-40, VX - 260, Math.pow(k1, 0.7));
    const t0 = lerp(120, VY - 120, Math.pow(k0, 0.7)),
      t1 = lerp(120, VY - 120, Math.pow(k1, 0.7));
    const b0 = lerp(980, VY + 200, Math.pow(k0, 0.7)),
      b1 = lerp(980, VY + 200, Math.pow(k1, 0.7));
    s += `<path d="M${F(x0)} ${F(t0)} L${F(x1)} ${F(t1)} L${F(x1)} ${F(b1)} L${F(x0)} ${F(b0)}Z" fill="${i % 4 === 2 ? "#8a5f74" : "#4f6584"}" stroke="${L}" stroke-width="2"/>`;
    for (let v = 0; v < 3; v++) {
      const yy0 = lerp(t0, b0, 0.08 + v * 0.03),
        yy1 = lerp(t1, b1, 0.08 + v * 0.03);
      s += `<path d="M${F(lerp(x0, x1, 0.2))} ${F(lerp(yy0, yy1, 0.2))} L${F(lerp(x0, x1, 0.8))} ${F(lerp(yy0, yy1, 0.8))}" stroke="${L}" stroke-width="2" opacity=".6"/>`;
    }
  }
  // right wall with windows + light shafts
  s += `<path d="M1920 0 L${VX + 260} ${VY - 170} V${VY + 210} L1920 1080Z" fill="#7a6f94"/>`;
  for (let i = 0; i < 3; i++) {
    const k = 0.15 + i * 0.25;
    const x = lerp(1920, VX + 260, k),
      w = 120 * (1 - k);
    s += `<path d="M${F(x)} ${F(lerp(160, VY - 100, k))} l${F(-w)} ${F(30 * (1 - k))} v${F(260 * (1 - k * 0.7))} l${F(w)} ${F(-10)}Z" fill="#c9d4f0" stroke="${L}" stroke-width="2"/>`;
  }
  // floor
  s += `<path d="M0 1080 L${VX - 260} ${VY + 210} H${VX + 260} L1920 1080Z" fill="#5a5070"/>`;
  for (let i = -8; i <= 8; i++)
    s += `<path d="M${VX + i * 60} ${VY + 210} L${VX + i * 330} 1080" stroke="${L}" stroke-width="1.5" opacity=".45"/>`;
  for (let k = 1; k < 6; k++) {
    const y = VY + 210 + Math.pow(k / 6, 1.8) * 400;
    s += `<path d="M0 ${F(y)} H1920" stroke="${L}" stroke-width="1.5" opacity=".4"/>`;
  }
  // sunlight shafts from right windows
  s += `<path d="M1920 120 L1500 300 L700 1080 L1500 1080Z" fill="#ffe3c0" opacity=".14"/><path d="M1920 320 L1600 430 L1100 1080 L1700 1080Z" fill="#ffe3c0" opacity=".12"/>`;
  return s;
}
const F = (n) => (+n).toFixed(1),
  lerp = (a, b, k) => a + (b - a) * k;
function headDefs() {
  return `<radialGradient id="hd" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fbfaff"/><stop offset=".6" stop-color="#eae6f3"/><stop offset="1" stop-color="#bdb5d0"/></radialGradient>
  <radialGradient id="hdW" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#ece8f2"/><stop offset="1" stop-color="#c4bcd4"/></radialGradient>
  <filter id="dof"><feGaussianBlur stdDeviation="5"/></filter><filter id="dof2"><feGaussianBlur stdDeviation="12"/></filter>
  <filter id="glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="soft"><feGaussianBlur stdDeviation="3"/></filter>
  <radialGradient id="vig" cx=".5" cy=".5" r=".7"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  <path id="ringF" d="M560 330 A190 50 0 0 0 940 330"/><path id="ringB" d="M940 330 A190 50 0 0 0 560 330"/>`;
}
function kid(x, y, s, top, hair) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-55 0 Q-60 -120 0 -125 Q60 -120 55 0Z" fill="${top}" stroke="${L}" stroke-width="4"/><circle cy="-190" r="70" fill="url(#hd)" stroke="${L}" stroke-width="4"/>${hair}<ellipse cx="-18" cy="-190" rx="6" ry="9" fill="${L}"/><ellipse cx="18" cy="-190" rx="6" ry="9" fill="${L}"/><path d="M-12 -160 q12 8 24 0" stroke="${L}" stroke-width="4" fill="none"/></g>`;
}
function render() {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs>${headDefs()}</defs>`;
  // background: hallway with depth of field
  s +=
    `<g filter="url(#dof)">${hallwayBG()}` +
    kid(
      1320,
      760,
      0.9,
      "#7a6a50",
      `<path d="M-68 -205 Q-60 -268 0 -262 Q60 -268 68 -205 Q30 -235 0 -228 Q-30 -235 -68 -205Z" fill="#4a3424" stroke="${L}" stroke-width="4"/>`,
    ) +
    kid(
      1470,
      760,
      0.85,
      "#5f7a5a",
      `<path d="M-70 -200 Q-75 -275 0 -265 Q75 -275 70 -200 Q72 -150 60 -120 Q40 -220 -40 -215 Q-60 -170 -62 -120 Q-75 -160 -70 -200Z" fill="#c9a24a" stroke="${L}" stroke-width="4"/>`,
    ) +
    `</g>`;
  // ---- Zap (left, medium close-up, 3/4 facing right) ----
  const zx = 730,
    zy = 470,
    zr = 175;
  // infinity aura glow around Zap
  s += `<g opacity=".9"><circle cx="${zx}" cy="${zy + 40}" r="${zr + 60}" fill="#7fe0ff" opacity=".10"/><circle cx="${zx}" cy="${zy + 40}" r="${zr + 60}" fill="none" stroke="#a8ecff" stroke-width="3" stroke-dasharray="4 18" opacity=".7"/></g>`;
  // text ring BACK half (behind head)
  s += `<text ${'font-family="Inter, Arial" font-weight="900"'} font-size="34" fill="#ffd98a" opacity=".55" letter-spacing="3"><textPath href="#ringB">CAN'T TOUCH ME · CAN'T TOUCH ME ·</textPath></text>`;
  // body (hoodie)
  s += `<path d="M${zx - 210} 1080 Q${zx - 200} 760 ${zx - 120} 700 Q${zx} 670 ${zx + 120} 700 Q${zx + 205} 760 ${zx + 215} 1080Z" fill="#3c7f80" stroke="${L}" stroke-width="5"/>`;
  s += `<path d="M${zx - 150} 1080 Q${zx - 150} 860 ${zx - 110} 760" stroke="#2c5f61" stroke-width="14" fill="none" opacity=".7"/><path d="M${zx + 120} 760 Q${zx + 160} 880 ${zx + 150} 1080" stroke="#56a3a2" stroke-width="12" fill="none" opacity=".6"/>`;
  s += `<path d="M${zx - 110} 705 Q${zx} 790 ${zx + 115} 705" fill="#336f70" stroke="${L}" stroke-width="5"/><path d="M${zx - 30} 760 v90 M${zx + 30} 760 v105" stroke="#eef" stroke-width="6" stroke-linecap="round"/><circle cx="${zx - 30}" cy="855" r="6" fill="#ccd"/><circle cx="${zx + 30}" cy="870" r="6" fill="#ccd"/>`;
  s += `<text x="${zx + 10}" y="900" text-anchor="middle" font-family="Inter, Arial" font-weight="900" font-size="90" fill="#e8c23a" stroke="${L}" stroke-width="5" paint-order="stroke" opacity=".95">?</text>`;
  // neck
  s += `<path d="M${zx + 5} ${zy + zr - 5} V705" stroke="${L}" stroke-width="10"/>`;
  // lightning tuft
  s += `<path d="M${zx - 10} ${zy - zr + 8} l48 -70 l-26 0 l52 -76 l-92 92 l30 0 l-36 58Z" fill="#f2cc3a" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>`;
  // head
  s += `<circle cx="${zx}" cy="${zy}" r="${zr}" fill="url(#hd)" stroke="${L}" stroke-width="6"/>`;
  // face (looking right, calm smirk)
  const fx = zx + 45;
  s += `<path d="M${fx - 95} ${zy - 70} q35 -16 70 -6" stroke="${L}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${fx + 15} ${zy - 76} q38 -12 72 2" stroke="#d9a91c" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="${fx - 60}" cy="${zy - 20}" rx="12" ry="18" fill="${L}"/><circle cx="${fx - 56}" cy="${zy - 27}" r="4" fill="#fff"/><path d="M${fx - 78} ${zy - 34} q18 -8 36 0" stroke="${L}" stroke-width="5" fill="none"/>`;
  s += `<ellipse cx="${fx + 50}" cy="${zy - 20}" rx="12" ry="18" fill="${L}"/><circle cx="${fx + 54}" cy="${zy - 27}" r="4" fill="#fff"/><path d="M${fx + 32} ${zy - 34} q18 -8 36 0" stroke="${L}" stroke-width="5" fill="none"/>`;
  s += `<path d="M${fx - 40} ${zy + 60} q40 6 78 -6" stroke="${L}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${fx - 6} ${zy + 70} q6 5 12 0" stroke="${L}" stroke-width="3" fill="none"/>`;
  // text ring FRONT half (in front of head), glowing
  s += `<g filter="url(#glow)"><text font-family="Inter, Arial" font-weight="900" font-size="40" fill="#ffd36a" stroke="#7a4a00" stroke-width="2" letter-spacing="3"><textPath href="#ringF">CAN'T TOUCH ME · CAN'T TOUCH</textPath></text></g>`;
  s += `<path d="M560 330 A190 50 0 0 0 940 330" stroke="#ffcf5a" stroke-width="3" fill="none" opacity=".8" filter="url(#glow)"/>`;
  // ---- Bully (right, close, slightly blurred edges) ----
  const bx = 1390,
    by = 360,
    br = 200;
  // arm reaching left to fist
  s += `<path d="M${bx - 120} 800 Q${bx - 300} 640 1060 560" stroke="${L}" stroke-width="124" fill="none" stroke-linecap="round"/><path d="M${bx - 120} 800 Q${bx - 300} 640 1060 560" stroke="#8c3c46" stroke-width="112" fill="none" stroke-linecap="round"/><path d="M${bx - 150} 760 Q${bx - 300} 640 1020 585" stroke="#6e2c36" stroke-width="30" fill="none" opacity=".6"/>`;
  s += `<path d="M1010 600 L1050 520" stroke="${L}" stroke-width="6"/>`;
  // fist (detailed)
  const fx2 = 1000,
    fy2 = 545;
  s += `<g transform="translate(${fx2} ${fy2})"><path d="M-40 -55 Q-62 -50 -62 -20 L-62 30 Q-60 62 -28 66 L40 66 Q70 62 72 30 L72 -40 Q66 -64 36 -62Z" fill="url(#hdW)" stroke="${L}" stroke-width="6"/>`;
  for (let i = 0; i < 3; i++)
    s += `<path d="M-60 ${-26 + i * 28} Q-36 ${-34 + i * 28} -10 ${-26 + i * 28}" stroke="${L}" stroke-width="4" fill="none"/><path d="M-58 ${-14 + i * 28} q8 -6 14 0" stroke="#b9b1c9" stroke-width="3" fill="none"/>`;
  s += `<path d="M10 -58 Q40 -40 36 0 Q30 16 0 14" stroke="${L}" stroke-width="5" fill="#f1eef6"/><path d="M50 66 L60 110 L130 110 L120 60" fill="#8c3c46" stroke="${L}" stroke-width="5"/></g>`;
  // impact gap: ripples + frozen dust between fist and face
  const gx = 935;
  for (let i = 0; i < 4; i++)
    s += `<ellipse cx="${gx}" cy="${fy2}" rx="${10 + i * 22}" ry="${24 + i * 44}" fill="none" stroke="#a8ecff" stroke-width="${6 - i}" opacity="${(0.9 - i * 0.2).toFixed(2)}" filter="url(#glow)"/>`;
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4,
      r = 40 + (i % 5) * 22;
    s += `<circle cx="${F(gx + 30 + Math.cos(a) * r)}" cy="${F(fy2 + Math.sin(a) * r * 1.4)}" r="${2 + (i % 3)}" fill="#e6f8ff" opacity=".85"/>`;
  }
  // bully torso + head (shoulder), angry & strained
  s += `<path d="M${bx - 260} 1080 Q${bx - 240} 700 ${bx - 60} 640 Q${bx + 160} 620 ${bx + 330} 760 L${bx + 400} 1080Z" fill="#8c3c46" stroke="${L}" stroke-width="6"/>`;
  s += `<path d="M${bx - 60} 650 L${bx + 10} 720 L${bx + 90} 640" fill="#e8e4ee" stroke="${L}" stroke-width="5"/>`;
  s += `<path d="M${bx + 10} ${by + br - 6} V650" stroke="${L}" stroke-width="12"/>`;
  s += `<circle cx="${bx}" cy="${by}" r="${br}" fill="url(#hd)" stroke="${L}" stroke-width="6"/>`;
  s += `<path d="M${bx - 200} ${by - 30} Q${bx - 210} ${by - 230} ${bx} ${by - 225} Q${bx + 210} ${by - 230} ${bx + 200} ${by - 30} Q${bx + 120} ${by - 120} ${bx} ${by - 118} Q${bx - 130} ${by - 120} ${bx - 200} ${by - 30}Z" fill="#2f4c8c" stroke="${L}" stroke-width="6"/><path d="M${bx - 120} ${by - 70} Q${bx - 270} ${by - 80} ${bx - 330} ${by - 20} L${bx - 170} ${by - 35}Z" fill="#26407a" stroke="${L}" stroke-width="6" stroke-linejoin="round"/>`;
  const ex = bx - 80;
  s += `<path d="M${ex - 60} ${by - 20} l60 22" stroke="${L}" stroke-width="12" stroke-linecap="round"/><path d="M${ex + 40} ${by + 2} l62 -22" stroke="${L}" stroke-width="12" stroke-linecap="round"/>`;
  s += `<ellipse cx="${ex - 22}" cy="${by + 30}" rx="11" ry="15" fill="${L}"/><ellipse cx="${ex + 62}" cy="${by + 30}" rx="11" ry="15" fill="${L}"/>`;
  s += `<path d="M${ex - 20} ${by + 105} q40 -18 80 0" stroke="${L}" stroke-width="7" fill="none"/><path d="M${ex - 10} ${by + 100} h60" stroke="#fff" stroke-width="5"/>`;
  s += `<path d="M${bx + 120} ${by - 10} q16 30 0 44 q-14 -12 0 -44Z" fill="#9fd8ff" stroke="${L}" stroke-width="4"/>`;
  // foreground blur element (locker edge + another kid)
  s += `<g filter="url(#dof2)"><rect x="-40" y="120" width="150" height="1000" fill="#3e4f6c"/><circle cx="1830" cy="1010" r="150" fill="#e6e2ee"/><path d="M1680 1080 Q1700 980 1830 960 Q1960 980 1980 1080Z" fill="#5a6a4a"/></g>`;
  // grade + vignette + letterbox
  s += `<rect width="1920" height="1080" fill="#4a2f6a" opacity=".16" style="mix-blend-mode:multiply"/><rect width="1920" height="1080" fill="url(#vig)"/>`;
  s += `<rect width="1920" height="64" fill="#000"/><rect y="1016" width="1920" height="64" fill="#000"/>`;
  s += `<text x="960" y="960" text-anchor="middle" font-family="Inter, Arial" font-weight="600" font-size="50" fill="#fff">His fist just... stops. One centimeter away.</text>`;
  return s + `</svg>`;
}
window.renderAt = () => {
  document.getElementById("st").innerHTML = render();
  return true;
};
window.ready = true;
