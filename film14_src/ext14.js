// ===== film 14: Trapped inside an aquarium (S1E1) =====
LOOK.mia = {
  skin: "#c98a5e",
  top: "#e0503a",
  bot: "#2b3a5a",
  hair: "#2a1a10",
  hs: "long",
};
LOOK.reyes = {
  skin: "#d9a67c",
  top: "#2f8f9f",
  bot: "#3a3f5a",
  hair: "#1a1410",
  hs: "long",
  glasses: 1,
};
LOOK.hank = {
  skin: "#b98563",
  top: "#2a3448",
  bot: "#1c2230",
  hair: "#4a4a4a",
  hs: "buzz",
  badge: 1,
  wide: 1.2,
};
function fishAt(x, y, s, f, c, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(f * s, s);
  var w = Math.sin(t * 8) * 0.25;
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 10, 0, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.lineTo(-30, -9 + w * 10);
  ctx.lineTo(-30, 9 + w * 10);
  ctx.closePath();
  ctx.fill();
  ci(10, -3, 2.5, "#111");
  ctx.restore();
}
function sharkAt(x, y, s, f, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(f * s, s);
  var w = Math.sin(t * 3) * 0.12;
  var g = ctx.createLinearGradient(0, -30, 0, 30);
  g.addColorStop(0, "#6a7c90");
  g.addColorStop(0.55, "#8a9cb0");
  g.addColorStop(1, "#e8eef2");
  ctx.fillStyle = g;
  ctx.strokeStyle = "rgba(10,20,40,.7)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(110, 4);
  ctx.quadraticCurveTo(80, -28, 0, -26);
  ctx.quadraticCurveTo(-70, -22, -110, -2);
  ctx.quadraticCurveTo(-70, 22, 0, 24);
  ctx.quadraticCurveTo(80, 26, 110, 4);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-100, 0);
  ctx.lineTo(-150, -40 + w * 60);
  ctx.lineTo(-138, 0);
  ctx.lineTo(-150, 34 + w * 60);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-5, -24);
  ctx.lineTo(-30, -66);
  ctx.lineTo(-40, -22);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(20, 18);
  ctx.lineTo(-10, 50);
  ctx.lineTo(-20, 16);
  ctx.fill();
  ctx.stroke();
  ci(78, -6, 4, "#0a0c12");
  for (var k = 0; k < 4; k++)
    ln([50 - k * 9, -10, 46 - k * 9, 8], 2, "rgba(10,20,40,.5)");
  ctx.restore();
}
function water(x, y, w, h, t, deep) {
  var g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, deep ? "#0c3a5a" : "#2f8fb8");
  g.addColorStop(1, deep ? "#04101e" : "#0e4466");
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = deep ? 0.08 : 0.14;
  for (var i = 0; i < 9; i++) {
    var bx = x + ((i * 157 + t * 30) % (w + 200)) - 100;
    var g2 = ctx.createLinearGradient(bx, y, bx + 140, y + h);
    g2.addColorStop(0, "rgba(200,240,255,1)");
    g2.addColorStop(1, "rgba(200,240,255,0)");
    ctx.fillStyle = g2;
    ctx.beginPath();
    ctx.moveTo(bx, y);
    ctx.lineTo(bx + 50, y);
    ctx.lineTo(bx + 260, y + h);
    ctx.lineTo(bx + 160, y + h);
    ctx.fill();
  }
  ctx.restore();
  // sand
  gr(
    x,
    y + h - 70,
    w,
    70,
    deep ? "#3a3a2a" : "#c8b88a",
    deep ? "#1a1a12" : "#a89868",
  );
  // bubbles
  srand(77);
  ctx.strokeStyle = "rgba(220,245,255,.5)";
  ctx.lineWidth = 2;
  for (var i = 0; i < 26; i++) {
    var bx = x + rnd() * w,
      sp = 30 + rnd() * 50,
      by = y + h - ((t * sp + rnd() * 600) % h);
    ctx.beginPath();
    ctx.arc(bx + Math.sin(t * 2 + i) * 6, by, 2 + rnd() * 5, 0, 7);
    ctx.stroke();
  }
}
function sea(x, y, w, h, t, o) {
  water(x, y, w, h, t, sh_night());
  for (var i = 0; i < 14; i++) {
    var fx = x + ((i * 97 + t * (20 + i * 3)) % (w + 120)) - 60,
      fy = y + 60 + ((i * 53) % (h - 160));
    fishAt(
      fx,
      fy + Math.sin(t + i) * 8,
      0.8 + (i % 3) * 0.3,
      1,
      ["#f2c21a", "#ff7a3a", "#5fd0ff", "#e0e0e0"][i % 4],
      t + i,
    );
  }
  var ns = o.sharks == null ? 1 : o.sharks;
  for (var k = 0; k < ns; k++) {
    var dir = k % 2 ? -1 : 1,
      sx = o.hide
        ? x + w - 160 - k * 40
        : x +
          ((((t * 60 * dir + k * 500) % (w + 600)) + w + 600) % (w + 600)) -
          300;
    sharkAt(
      sx,
      y + 120 + k * 70 + (o.hide ? k * 10 : 0),
      o.hide ? 0.7 : 1.1,
      o.hide ? -1 : dir,
      t + k,
    );
  }
  var nz = o.zw || 0;
  if (nz) {
    ctx.save();
    for (var k = 0; k < nz; k++) {
      var zx =
          (nz === 1 ? 760 - 120 : x) +
          120 +
          (k * (w - 240)) / Math.max(1, nz - 1) +
          (o.zwalk ? Math.sin(t * 0.4 + k) * 40 : 0),
        zy = y + h - 40;
      ch({
        k: "zpax",
        x: zx,
        y: zy,
        s: (h > 600 ? 200 : 150) + (k % 2) * 30,
        f: k % 2 ? 1 : -1,
        walk: o.zwalk ? t * 2 + k : null,
        arm: "up",
        ci: k + 2,
        noglow: 1,
      });
    }
    ctx.restore();
    ctx.fillStyle = "rgba(10,60,100,.35)";
    ctx.fillRect(x, y, w, h);
  }
}
function sh_night() {
  return SH && SH.pal !== "day";
}
function cracks(cx, cy, n, lt) {
  ctx.save();
  ctx.strokeStyle = "rgba(240,250,255,.9)";
  ctx.lineWidth = 3;
  srand(4321);
  var u = clamp(lt / 1.2, 0, 1) * n;
  for (var k = 0; k < 9; k++) {
    var a = rnd() * 6.28,
      L = (80 + rnd() * 160) * Math.min(1, u);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    var px = cx,
      py = cy;
    for (var j = 1; j <= 4; j++) {
      px = cx + (Math.cos(a + (rnd() - 0.5) * 0.5) * L * j) / 4;
      py = cy + (Math.sin(a + (rnd() - 0.5) * 0.5) * L * j) / 4;
      ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  if (u > 1) {
    ctx.beginPath();
    for (var r = 40; r < 40 + 60 * (u - 1); r += 30) {
      ctx.moveTo(cx + r, cy);
      ctx.arc(cx, cy, r, 0, 6.3);
    }
    ctx.stroke();
  }
  ctx.restore();
}
PRESET.spray = function () {
  var L = [];
  for (var i = 0; i < 50; i++)
    L.push({
      id: i,
      k: "peanut",
      c: "rgba(180,225,255,.85)",
      x: 640,
      y: 260,
      vx: (hash(i) - 0.5) * 900,
      vy: -200 + hash(i + 3) * 300,
      t0: hash(i * 5) * 3,
      floor: 640 + hash(i * 7) * 60,
      e: 0.1,
      sz: 4 + hash(i * 9) * 5,
    });
  return L;
};
BG.tunnel = function (sh, t, lt) {
  var o = sh.o;
  ctx.fillStyle = "#04101e";
  ctx.fillRect(-80, -80, W + 160, H + 160);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-80, 640);
  ctx.lineTo(-80, 200);
  ctx.quadraticCurveTo(640, -260, W + 80, 200);
  ctx.lineTo(W + 80, 640);
  ctx.closePath();
  ctx.clip();
  sea(-80, -80, W + 160, 700, t, o);
  ctx.restore();
  // tunnel ribs
  for (var k = 0; k < 6; k++) {
    var x = 80 + k * 230;
    ctx.strokeStyle = "rgba(20,40,60,.8)";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(x, 640);
    ctx.quadraticCurveTo(
      x + (640 - x) * 0.25,
      150 - 40,
      640 + (x - 640) * 0.2,
      -10,
    );
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(200,240,255,.18)";
  ctx.lineWidth = 30;
  ctx.beginPath();
  ctx.moveTo(60, 500);
  ctx.quadraticCurveTo(300, 40, 640, 20);
  ctx.stroke();
  if (o.crack) cracks(760, 300, o.crack, lt);
  if (o.leak) {
    ctx.save();
    ctx.strokeStyle = "rgba(190,230,255,.7)";
    ctx.lineWidth = 4;
    for (var k = 0; k < 8; k++) {
      ctx.beginPath();
      ctx.moveTo(760, 300);
      ctx.quadraticCurveTo(760 + (k - 4) * 60, 260, 760 + (k - 4) * 120, 640);
      ctx.stroke();
    }
    ctx.restore();
    var fl = clamp(lt / 6, 0, 1) * 60;
    ctx.fillStyle = "rgba(60,140,200,.45)";
    ctx.fillRect(-80, 680 - fl, W + 160, fl + 100);
  }
  // walkway
  gr(-80, 620, W + 160, 200, "#1c2430", "#0c1018");
  for (var k = 0; k < 12; k++)
    ln([k * 120 - 40, 640, k * 120 - 80, 780], 2, "rgba(120,200,255,.15)");
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  glow(
    640,
    200,
    700,
    sh.pal === "day" ? "rgba(80,180,255,.18)" : "rgba(40,120,200,.12)",
    1,
  );
  ctx.restore();
  physDraw(sh, lt);
  sh._L = { x: 640, y: 100, c: "rgba(90,190,255,.35)" };
  return { gy: 686, s: 170 };
};
BG.bigtank = function (sh, t, lt) {
  var o = sh.o;
  gr(-80, -80, W + 160, 760, "#0a1420", "#05080e");
  ctx.save();
  rr(60, 40, 1160, 520, 30, null);
  ctx.beginPath();
  ctx.roundRect(60, 40, 1160, 520, 30);
  ctx.clip();
  sea(60, 40, 1160, 520, t, o);
  ctx.restore();
  rr(60, 40, 1160, 520, 30, null, "#1a2230", 16);
  ctx.strokeStyle = "rgba(220,245,255,.12)";
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.moveTo(140, 120);
  ctx.lineTo(360, 80);
  ctx.stroke();
  gr(-80, 560, W + 160, 260, "#141c26", "#080c12");
  for (var b = 0; b < 3; b++)
    rr(160 + b * 360, 600, 260, 30, 8, "#2a3444", OUT, 4);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  glow(640, 300, 760, "rgba(60,170,255,.22)", 1);
  ctx.restore();
  sh._L = { x: 640, y: 300, c: "rgba(90,190,255,.4)" };
  return { gy: 686, s: 170 };
};
BG.lobby = function (sh, t, lt) {
  var o = sh.o,
    night = sh.pal !== "day";
  gr(-80, -80, W + 160, 700, "#2a5a7a", "#183a52");
  for (var x = -80; x < W + 80; x += 120)
    ln([x, -80, x, 600], 3, "rgba(255,255,255,.05)");
  // whale skeleton hanging
  ctx.save();
  ctx.translate(640, 120);
  ctx.strokeStyle = "#e8e2d2";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(-420, 20);
  ctx.quadraticCurveTo(0, -40, 420, 30);
  ctx.stroke();
  for (var k = -16; k <= 16; k++) {
    var x = k * 24,
      y0 = 10 - Math.cos((k / 16) * 1.4) * 30 + 30;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x, y0 - 20);
    ctx.quadraticCurveTo(x + 10, y0 + 30, x - 4, y0 + 60 - Math.abs(k) * 2);
    ctx.stroke();
  }
  el(-440, 30, 60, 34, "#e8e2d2", OUT, 4);
  ln([-200, -40, -200, -200], 3, "#888");
  ln([200, -30, 200, -200], 3, "#888");
  ctx.restore();
  // front doors / shutters
  rr(380, 260, 520, 340, 4, "#9fd0e8", OUT, 6);
  for (var k = 1; k < 4; k++)
    ln([380 + k * 130, 260, 380 + k * 130, 600], 5, OUT);
  ctx.save();
  ctx.beginPath();
  ctx.rect(380, 260, 520, 340);
  ctx.clip();
  gr(
    380,
    260,
    520,
    340,
    night ? "#0a1430" : "#8fc8f0",
    night ? "#1a2450" : "#cfe7f5",
  );
  if (night || o.shutter === 0)
    for (var k = 0; k < 7; k++)
      ch({
        k: "zpax",
        x: 410 + k * 75,
        y: 610,
        s: 90,
        f: 1,
        arm: "up",
        ci: k,
        noglow: 1,
      });
  var sd = o.shutter === "down" ? clamp(lt / 1.2, 0, 1) : o.shutter ? 1 : 0;
  if (sd > 0) {
    ctx.fillStyle = "#7a8088";
    ctx.fillRect(380, 260, 520, 340 * sd);
    for (var y = 260; y < 260 + 340 * sd; y += 22)
      ln([380, y, 900, y], 3, "rgba(0,0,0,.35)");
  }
  ctx.restore();
  rr(360, 230, 560, 30, 4, "#2a3444", OUT, 4);
  tx("HARBOR CITY AQUARIUM", 640, 245, 18, "#bfefff");
  if (o.flood) {
    rr(1000, 250, 200, 350, 6, "#6a7380", OUT, 6);
    ci(1100, 430, 34, null, "#2a2f3a", 8);
    rr(1060, 290, 80, 80, 40, "#0a2a40", OUT, 4);
    if (o.window) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(1100, 330, 38, 0, 7);
      ctx.clip();
      water(1060, 290, 80, 80, t, 1);
      ch({ k: "zpax", x: 1100, y: 420, s: 70, f: -1, arm: "up", noglow: 1 });
      ctx.restore();
    }
  }
  gr(-80, 600, W + 160, 220, "#3a4a5a", "#22303e");
  if (o.kids) kidsRow(9, 632, 82, 5);
  if (o.phone) {
    rr(560, 300, 160, 260, 20, "#16181f", OUT, 5);
    rr(574, 320, 132, 220, 10, "#1e2a3a");
    tx("NO SERVICE", 640, 430, 18, "#ff6a5a");
  }
  nightGrade(sh, [[640, 120, 480, "rgba(120,220,255,.25)"]]);
  sh._L = { x: 640, y: 120, c: "rgba(120,210,255,.28)" };
  return { gy: 686, s: 170 };
};
BG.aqext = function (sh, t, lt) {
  var o = sh.o,
    night = sh.pal === "night";
  gr(
    -80,
    -80,
    W + 160,
    520,
    night ? "#050818" : "#6fb2e8",
    night ? "#1a2350" : "#d4ecf8",
  );
  // harbor water
  water(-80, 420, W + 160, 400, t, night);
  // building: curved glass dome
  ctx.fillStyle = night ? "#2a3a4a" : "#d8e4ea";
  ctx.beginPath();
  ctx.moveTo(240, 430);
  ctx.quadraticCurveTo(640, -40, 1040, 430);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = OUT;
  ctx.stroke();
  for (var k = 1; k < 8; k++) {
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(22,24,39,.4)";
    ctx.beginPath();
    ctx.moveTo(240 + k * 100, 430);
    ctx.quadraticCurveTo(640, 80 + Math.abs(k - 4) * 20, 640, 90);
    ctx.stroke();
  }
  rr(420, 330, 440, 34, 4, "#1a4a6a", OUT, 4);
  tx("HARBOR CITY AQUARIUM", 640, 347, 20, "#fff");
  if (night) glow(640, 300, 300, "rgba(80,200,255,.3)", 1);
  // pier
  if (o.pier) {
    gr(-80, 560, 700, 40, "#6a5038", "#4a3420");
    for (var k = 0; k < 8; k++)
      ln([k * 90 - 60, 600, k * 90 - 60, 720], 10, "#4a3420");
  }
  if (o.bus) {
    var bx = 860;
    rr(bx, 460, 330, 120, 16, "#f2c21a", OUT, 6);
    for (var k = 0; k < 5; k++)
      rr(bx + 20 + k * 60, 480, 46, 40, 4, "#9fd6ff", OUT, 3);
    ci(bx + 70, 585, 28, "#22252c", OUT, 5);
    ci(bx + 260, 585, 28, "#22252c", OUT, 5);
    tx("SCHOOL BUS", bx + 165, 545, 18, "#1a1a1a");
  }
  if (night) {
    ctx.fillStyle = "rgba(6,10,30,.3)";
    ctx.fillRect(-80, -80, W + 160, H + 160);
  }
  sh._L = { x: 640, y: 100, c: "rgba(255,240,210,.2)" };
  return { gy: 686, s: 170 };
};
BG.cafe2 = function (sh, t, lt) {
  var o = sh.o;
  schoolWall("#e8f0f2", "#cfdde2");
  floorTiles("#cfd8dc", "#a8b4b8");
  rr(80, 200, 500, 220, 6, "#f4f0e6", OUT, 5);
  rr(80, 180, 500, 30, 4, "#2f8f9f", OUT, 4);
  tx("REEF CAFE", 330, 195, 22, "#fff");
  for (var i = 0; i < 4; i++)
    rr(
      110 + i * 120,
      260,
      100,
      90,
      4,
      ["#f2c21a", "#e0503a", "#3fa0d0", "#7b5fd0"][i],
      OUT,
      3,
    );
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(700, 120, 480, 300, 20);
  ctx.clip();
  sea(700, 120, 480, 300, t, { sharks: 0 });
  ctx.restore();
  rr(700, 120, 480, 300, 20, null, "#1a2230", 10);
  if (o.tap) {
    rr(620, 330, 20, 60, 4, "#c9ced4", OUT, 3);
    tx("NO WATER", 630, 420, 16, "#c0392b");
  }
  for (var i = 0; i < 3; i++) {
    rr(160 + i * 360, 560, 220, 20, 6, "#e8e4da", OUT, 4);
    ln([270 + i * 360, 580, 270 + i * 360, 640], 8, "#6a6f78");
  }
  nightGrade(sh, [[640, 30, 560, "rgba(255,240,200,.3)"]]);
  sh._L = { x: 900, y: 260, c: "rgba(90,190,255,.25)" };
  return { gy: 686, s: 170 };
};
BG.jelly = function (sh, t, lt) {
  var o = sh.o;
  ctx.fillStyle = "#04060e";
  ctx.fillRect(-80, -80, W + 160, H + 160);
  var cols = ["rgba(120,200,255,", "rgba(255,140,220,", "rgba(180,140,255,"];
  for (var k = 0; k < 4; k++) {
    var cx = 160 + k * 320;
    rr(cx - 110, 80, 220, 500, 110, "#0a1a30", "#2a4a6a", 6);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(cx - 104, 86, 208, 488, 104);
    ctx.clip();
    if (o.spill && k === 2) {
      ctx.restore();
      continue;
    }
    for (var j = 0; j < 4; j++) {
      var jx = cx + Math.sin(t * 0.5 + j * 2 + k) * 50,
        jy =
          140 + ((((j * 120 + t * 14 * (j % 2 ? 1 : -1)) % 420) + 420) % 420),
        c = cols[(j + k) % 3];
      ctx.globalCompositeOperation = "lighter";
      glow(jx, jy, 60, c + ".5)", 1);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = c + ".7)";
      ctx.beginPath();
      ctx.ellipse(jx, jy, 26, 18 + Math.sin(t * 3 + j) * 4, 0, PI, 0);
      ctx.fill();
      ctx.strokeStyle = c + ".6)";
      ctx.lineWidth = 2;
      for (var q = -2; q <= 2; q++) {
        ctx.beginPath();
        ctx.moveTo(jx + q * 8, jy);
        ctx.quadraticCurveTo(
          jx + q * 8 + Math.sin(t * 2 + q) * 10,
          jy + 30,
          jx + q * 6,
          jy + 60,
        );
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  if (o.spill) {
    ln([760, 300, 860, 560], 4, "rgba(200,230,255,.6)");
    el(800, 640, 220, 26, "rgba(90,160,220,.35)");
    ctx.fillStyle = "rgba(255,140,220,.7)";
    ctx.beginPath();
    ctx.ellipse(780, 638, 20, 8, 0, 0, 7);
    ctx.fill();
  }
  gr(-80, 600, W + 160, 220, "#0a0e1a", "#04060c");
  sh._L = { x: 640, y: 300, c: "rgba(200,140,255,.35)" };
  return { gy: 686, s: 170 };
};
BG.pump = function (sh, t, lt) {
  var o = sh.o;
  BG.boiler(Object.assign({}, sh, { o: Object.assign({}, sh.o, { zoomx: null, heater: null }), dur: 0 }), t, lt);
  // generator + fuel gauge
  rr(120, 380, 300, 210, 10, "#c9a020", OUT, 6);
  tx("DIESEL", 270, 420, 26, "#2a2f3a");
  for (var k = 0; k < 6; k++)
    ln([150 + k * 44, 450, 150 + k * 44, 560], 6, "rgba(0,0,0,.3)");
  var fv =
    o.fuel === "drop"
      ? 0.9 - clamp(lt / sh.dur, 0, 1) * 0.5
      : o.fuel != null
        ? o.fuel
        : 0.9;
  ci(270, 300, 60, "#f4f0e6", OUT, 6);
  ctx.save();
  ctx.translate(270, 300);
  ctx.rotate(-2.2 + fv * 2.6);
  ln([0, 0, 0, -48], 6, "#c0392b");
  ctx.restore();
  tx("FUEL", 270, 330, 16, "#2a2f3a");
  tx("E", 225, 300, 14, "#2a2f3a");
  tx("F", 315, 300, 14, "#2a2f3a");
  if (o.valve) {
    ci(440, 560, 22, "#c0392b", OUT, 4);
    el(420, 650, 160, 18, "rgba(200,180,60,.45)");
  }
  if (o.map) {
    rr(760, 220, 320, 220, 4, "#fbf6e8", OUT, 4);
    ctx.strokeStyle = "#2a5a8a";
    ctx.lineWidth = 4;
    ctx.strokeRect(800, 260, 120, 80);
    ctx.strokeRect(940, 270, 100, 60);
    ln([860, 340, 860, 420], 6, "#c0392b");
    tx("MAIN TANK", 860, 300, 14, "#2a5a8a");
    tx("HARBOR INTAKE", 920, 425, 13, "#c0392b");
  }
  if (o.radio) {
    rr(560, 430, 90, 50, 6, "#2a2f3a", OUT, 3);
    ln([630, 430, 650, 380], 4, OUT);
    ci(580, 455, 6, "#4be37a");
  }
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  glow(1180, 120, 140, "rgba(255,40,40,.4)", 0.5 + 0.5 * Math.sin(t * 4));
  ctx.restore();
  ci(1180, 120, 14, "#ff3a3a", OUT, 3);
  sh._L = { x: 640, y: 30, c: "rgba(255,200,120,.3)" };
  return { gy: 686, s: 170 };
};
BG.touch = function (sh, t, lt) {
  var o = sh.o;
  schoolWall("#d8eef2", "#b8d8e0");
  floorTiles("#9ab8c0", "#7898a0");
  rr(140, 440, 1000, 160, 30, "#6a8a90", OUT, 6);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(160, 450, 960, 60, 20);
  ctx.clip();
  water(160, 450, 960, 120, t, 0);
  ctx.restore();
  for (var k = 0; k < 5; k++) {
    var sx = 260 + k * 190;
    ctx.save();
    ctx.translate(sx, 485);
    ctx.fillStyle = ["#e07b39", "#c0392b", "#7b5fd0", "#e8b84a", "#e07b39"][k];
    for (var a = 0; a < 5; a++) {
      if (o.star && k === 2 && a === 4) continue;
      ctx.rotate(1.2566);
      ctx.beginPath();
      ctx.ellipse(0, -12, 6, 14, 0, 0, 7);
      ctx.fill();
    }
    ctx.restore();
  }
  rr(400, 120, 480, 220, 6, "#f4f0e6", OUT, 4);
  tx("TOUCH POOL", 640, 160, 34, "#2f8f9f");
  tx("Two fingers. Be gentle.", 640, 220, 24, "#3a3e4a", "center", "600");
  nightGrade(sh, [[640, 30, 560, "rgba(255,240,200,.3)"]]);
  sh._L = { x: 640, y: 200, c: "rgba(255,250,235,.22)" };
  return { gy: 686, s: 170 };
};
BG.penguin = function (sh, t, lt) {
  var o = sh.o;
  gr(-80, -80, W + 160, 700, "#cfe8f4", "#a8cce0");
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(60, 100, 1160, 480, 20);
  ctx.clip();
  gr(60, 100, 1160, 480, "#e8f4fa", "#cfe4f0");
  water(60, 430, 1160, 150, t, 0);
  po([500, 430, 640, 240, 820, 250, 960, 430], "#eef4f8", OUT, 5);
  po([700, 260, 760, 180, 840, 250], "#f8fbfd", OUT, 4);
  for (var k = 0; k < 7; k++) {
    var px = o.peng ? 640 + k * 30 - 80 : 200 + k * 130,
      py = o.peng ? 250 - (k % 3) * 20 : 420;
    ctx.save();
    ctx.translate(px, py);
    el(0, -30, 18, 30, "#1a1c24", OUT, 3);
    el(0, -24, 11, 22, "#f8f8f8");
    ci(0, -60, 13, "#1a1c24", OUT, 3);
    po([10, -60, 20, -56, 10, -54], "#f2a21a");
    ci(5, -63, 2.5, "#fff");
    ctx.restore();
  }
  ctx.restore();
  rr(60, 100, 1160, 480, 20, null, "#2a3444", 12);
  gr(-80, 600, W + 160, 220, "#3a4a5a", "#22303e");
  nightGrade(sh, [[640, 30, 560, "rgba(220,240,255,.3)"]]);
  sh._L = { x: 640, y: 200, c: "rgba(200,240,255,.25)" };
  return { gy: 686, s: 170 };
};
(function () {
  [
    "tunnel",
    "bigtank",
    "lobby",
    "aqext",
    "cafe2",
    "jelly",
    "pump",
    "touch",
    "penguin",
  ].forEach(function (k) {
    var f = BG[k];
    BG[k] = function (sh, t, lt) {
      EYEG = [];
      var zx = sh.o.zoomx,
        zs = sh.o.zooms || 1.5,
        zy = sh.o.zoomy || 470;
      if (sh.dur > 7.2 && lt > sh.dur * 0.5) {
        if (zx != null) zx = null;
        else {
          var xs = (sh.o.a || [])
            .map(function (a) {
              var m = a.match(/@(-?\d+)(?:>>?(-?\d+))?/);
              return m ? +(m[2] || m[1]) : null;
            })
            .filter(function (v) {
              return v != null;
            });
          zx = xs.length
            ? xs.reduce(function (p, c) {
                return p + c;
              }, 0) / xs.length
            : 640;
          zy = xs.length ? 470 : 400;
          zs = 1.45;
        }
      }
      if (zx != null) {
        ctx.translate(zx, zy);
        ctx.scale(zs, zs);
        ctx.translate(-zx, -zy);
      }
      return f(sh, t, lt);
    };
  });
})();
