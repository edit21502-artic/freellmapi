// ===== film 15: Aquarium S1E2 =====
LOOK.walt = {
  skin: "#b98563",
  top: "#16181f",
  bot: "#16181f",
  hair: "#2a2a2a",
  hs: "buzz",
};
LOOK.noah = {
  skin: "#e2b08c",
  top: "#3f7fb5",
  bot: "#2b3a5a",
  hair: "#5a3a22",
  hs: "short",
};

function prints(x0, y0, x1, y1, n, sc, c) {
  for (var k = 0; k < n; k++) {
    var u = k / (n - 1),
      x = x0 + (x1 - x0) * u,
      y = y0 + (y1 - y0) * u + (k % 2 ? 10 : -10) * sc;
    el(x, y, 22 * sc, 9 * sc, c, null, 0, Math.atan2(y1 - y0, x1 - x0));
  }
}
function torch(x, y, dir, len, a) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  var g = ctx.createRadialGradient(x, y, 10, x, y, len);
  g.addColorStop(0, "rgba(255,240,200," + a + ")");
  g.addColorStop(1, "rgba(255,240,200,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + dir * len, y - len * 0.28);
  ctx.lineTo(x + dir * len, y + len * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
function octo(x, y, s, t, c) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = c;
  ctx.lineCap = "round";
  for (var k = 0; k < 8; k++) {
    var a = -0.2 + (k / 7) * (PI + 0.4);
    ctx.lineWidth = 12 - k * 0.3;
    ctx.beginPath();
    ctx.moveTo(0, 10);
    var mx = Math.cos(a) * 60,
      my = 30 + Math.sin(t * 2 + k) * 12;
    ctx.quadraticCurveTo(
      mx * 0.6,
      my,
      mx + Math.sin(t * 1.6 + k) * 14,
      34 + Math.cos(t + k) * 8,
    );
    ctx.stroke();
  }
  el(0, -18, 40, 44, c, OUT, 4);
  ci(-14, -4, 9, "#fff", OUT, 3);
  ci(14, -4, 9, "#fff", OUT, 3);
  ci(-13, -2, 4, "#111");
  ci(15, -2, 4, "#111");
  ctx.restore();
}

BG.dive = function (sh, t, lt) {
  var o = sh.o;
  schoolWall("#cfdfe0", "#a9c1c4");
  floorTiles("#8aa4a8", "#6c868a");
  rr(360, 60, 560, 50, 6, "#2a3444", OUT, 4);
  tx("STAFF ONLY · DIVE LOCKER", 640, 86, 24, "#ffd24a");
  ln([120, 210, 740, 210], 10, "#5a6470");
  for (var k = 0; k < 5; k++) {
    var hx = 170 + k * 130;
    ln([hx, 205, hx, 240], 6, "#3a3f4a");
    if (k === 4) {
      tx("?", hx, 300, 40, "rgba(192,57,43,.8)");
      continue;
    }
    var sw = Math.sin(t * 0.8 + k) * 0.03;
    ctx.save();
    ctx.translate(hx, 240);
    ctx.rotate(sw);
    rr(-34, 0, 68, 170, 20, "#1c1f28", OUT, 4);
    rr(-62, 10, 30, 120, 14, "#1c1f28", OUT, 4);
    rr(32, 10, 30, 120, 14, "#1c1f28", OUT, 4);
    rr(-30, 160, 26, 120, 10, "#1c1f28", OUT, 4);
    rr(4, 160, 26, 120, 10, "#1c1f28", OUT, 4);
    ln([-34, 40, 34, 40], 6, "#2f8f9f");
    ctx.restore();
  }
  // tanks
  for (var k = 0; k < 4; k++) {
    rr(1060 + k * 48, 420, 40, 170, 18, "#f2c21a", OUT, 4);
    rr(1072 + k * 48, 404, 16, 20, 4, "#3a3f4a", OUT, 3);
  }
  if (o.board) {
    rr(770, 200, 240, 250, 6, "#fbf6e8", OUT, 5);
    tx("DIVE ROSTER", 890, 236, 22, "#2a5a8a");
    tx("DAY  ·  KIM", 890, 290, 20, "#3a3e4a", "center", "700");
    tx("DAY  ·  ROSA", 890, 330, 20, "#3a3e4a", "center", "700");
    rr(790, 360, 200, 44, 6, "rgba(192,57,43,.15)", "#c0392b", 3);
    tx("NIGHT  ·  WALT", 890, 384, 22, "#c0392b");
  }
  gr(-80, 600, W + 160, 220, "#7a9498", "#5a7478");
  prints(1240, 660, 760, 640, 7, 1, "rgba(30,60,80,.35)");
  nightGrade(sh, [[640, 40, 520, "rgba(255,240,200,.3)"]]);
  sh._L = { x: 640, y: 40, c: "rgba(255,250,235,.22)" };
  return { gy: 686, s: 170 };
};

BG.lab = function (sh, t, lt) {
  var o = sh.o;
  schoolWall("#d8e4e8", "#b4c8d0");
  floorTiles("#9aacb4", "#7a8c94");
  rr(80, 470, 620, 40, 4, "#8a96a4", OUT, 5);
  rr(100, 510, 580, 110, 4, "#6a7684", OUT, 5);
  // octopus tank
  rr(150, 250, 340, 220, 8, "rgba(160,220,255,.25)", OUT, 6);
  ctx.save();
  ctx.beginPath();
  ctx.rect(156, 280, 328, 186);
  ctx.clip();
  water(156, 280, 328, 186, t, sh_night());
  if (!o.oct) octo(320, 400, 0.8, t, "#d9573a");
  ctx.restore();
  rr(150, 236, 340, 22, 4, "#3a3f4a", OUT, 4);
  rr(230, 180, 180, 44, 6, "#fbf6e8", OUT, 3);
  tx("PEARL", 320, 204, 22, "#d9573a");
  if (o.oct === "out") octo(440, 210, 0.55, t, "#d9573a");
  // floor drain hatch
  var hx = 980,
    hy = 560,
    bulge = 0;
  if (o.hatch === 1)
    bulge =
      Math.max(0, Math.sin(t * 9)) * (Math.floor(t * 1.4) % 2 ? 1 : 0) * 10;
  if (o.hatch === 2)
    bulge = 6 + Math.abs(Math.sin(lt * 5)) * 18 * clamp(1 - lt / 3, 0, 1);
  rr(hx - 150, hy - 150, 300, 300, 10, "#5a6470", OUT, 6);
  ci(hx, hy, 110 + bulge * 0.4, "#7a848f", OUT, 6);
  ci(hx, hy, 80 + bulge, "#6a737e", OUT, 4);
  for (var k = 0; k < 8; k++) {
    var a = (k / 8) * PI * 2;
    ci(hx + Math.cos(a) * 96, hy + Math.sin(a) * 96, 7, "#3a3f4a");
  }
  if (o.hatch === 3) {
    for (var k = 0; k < 4; k++) {
      var a = PI / 4 + (k / 4) * PI * 2;
      ci(hx + Math.cos(a) * 96, hy + Math.sin(a) * 96, 16, "#c9a020", OUT, 4);
    }
  }
  tx("DRAIN ACCESS · HARBOR", hx, hy - 170, 18, "#2a3444");
  if (o.oct === "drain") {
    el(760, 700, 80, 18, "#2a2f3a", OUT, 3);
    octo(760, 660, 0.6, t, "#d9573a");
  }
  if (o.hatch === 1 && bulge > 4) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    glow(hx, hy, 140, "rgba(255,255,255,.12)", 1);
    ctx.restore();
  }
  gr(-80, 620, W + 160, 200, "#8a9aa2", "#6a7a82");
  nightGrade(sh, [[640, 40, 520, "rgba(255,240,200,.3)"]]);
  if (o.blackout) {
    torch(430, 520, 1, 700, 0.35);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    glow(320, 360, 220, "rgba(120,255,170,.18)", 1);
    ctx.restore();
  }
  sh._L = { x: 640, y: 40, c: "rgba(255,250,235,.2)" };
  return { gy: 686, s: 170 };
};

BG.pipe = function (sh, t, lt) {
  ctx.fillStyle = "#05070c";
  ctx.fillRect(-80, -80, W + 160, H + 160);
  for (var k = 0; k < 9; k++) {
    var u = (k + ((t * 0.25) % 1)) / 9,
      r = 80 + Math.pow(u, 2) * 900;
    ctx.strokeStyle = "rgba(90,100,110," + (0.15 + u * 0.5) + ")";
    ctx.lineWidth = 4 + u * 26;
    ctx.beginPath();
    ctx.arc(640, 330, r, 0, PI * 2);
    ctx.stroke();
  }
  var g = ctx.createRadialGradient(640, 330, 20, 640, 330, 200);
  g.addColorStop(0, "rgba(0,0,0,1)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(-80, -80, W + 160, H + 160);
  sh._post = function () {
    var g2 = ctx.createLinearGradient(0, 600, 0, 760);
    g2.addColorStop(0, "rgba(20,60,80,.92)");
    g2.addColorStop(1, "rgba(5,20,30,1)");
    ctx.fillStyle = g2;
    ctx.fillRect(-80, 612, W + 160, 220);
    ctx.strokeStyle = "rgba(160,220,240,.35)";
    ctx.lineWidth = 2;
    for (var k = 0; k < 14; k++) {
      var x = ((k * 113 + t * 40) % (W + 200)) - 100;
      ctx.beginPath();
      ctx.moveTo(x, 618 + (k % 3) * 18);
      ctx.quadraticCurveTo(
        x + 30,
        612 + (k % 3) * 18 + Math.sin(t * 3 + k) * 4,
        x + 60,
        618 + (k % 3) * 18,
      );
      ctx.stroke();
    }
    torch(560, 470, 1, 760, 0.3);
  };
  sh._L = { x: 640, y: 330, c: "rgba(255,240,200,.12)" };
  return { gy: 686, s: 170 };
};

BG.dock = function (sh, t, lt) {
  var o = sh.o;
  gr(-80, -80, W + 160, 520, "#050818", "#1a2350");
  srand(31);
  for (var k = 0; k < 60; k++)
    ci(rnd() * W, rnd() * 300, 1 + rnd() * 1.5, "rgba(255,255,255,.7)");
  ci(1080, 110, 40, "#e8ecf0");
  glow(1080, 110, 160, "rgba(220,230,255,.25)", 1);
  // aquarium dome far right
  ctx.fillStyle = "#2a3a4a";
  ctx.beginPath();
  ctx.moveTo(900, 440);
  ctx.quadraticCurveTo(1150, 160, 1400, 440);
  ctx.fill();
  glow(1150, 360, 200, "rgba(80,200,255,.22)", 1);
  water(-80, 430, W + 160, 400, t, 1);
  if (o.under) {
    // under the pier: deck overhead, pilings, legs walking above
    gr(-80, -80, W + 160, 260, "#2a1e14", "#3a2a1c");
    for (var k = 0; k < 16; k++)
      ln([k * 90 - 60, 120, k * 90 - 20, 180], 3, "rgba(0,0,0,.5)");
    for (var k = 0; k < 7; k++)
      rr(k * 210 - 40, 170, 34, 600, 6, "#3a2a1c", OUT, 4);
    srand(9);
    for (var k = 0; k < 14; k++) {
      var lx = rnd() * W,
        ph = t * 2.2 + k;
      ctx.fillStyle = "rgba(10,10,14,.85)";
      ctx.fillRect(lx + Math.sin(ph) * 6, 70, 9, 60);
      ctx.fillRect(lx + 16 - Math.sin(ph) * 6, 70, 9, 60);
    }
    ctx.fillStyle = "rgba(255,255,255,.08)";
    for (var k = 0; k < 30; k++)
      ctx.fillRect((k * 47 + t * 9) % W, 180 + ((k * 31) % 60), 2, 2);
    sh._post = function () { var g2 = ctx.createLinearGradient(0, 600, 0, 760); g2.addColorStop(0, "rgba(10,40,70,.9)"); g2.addColorStop(1, "rgba(4,12,24,1)"); ctx.fillStyle = g2; ctx.fillRect(-80, 600, W + 160, 240); };
    sh._L = { x: 640, y: 200, c: "rgba(160,200,255,.12)" };
    return { gy: 686, s: 170 };
  }
  // pier on the right
  gr(820, 600, W + 160, 30, "#6a5038", "#4a3420");
  for (var k = 0; k < 6; k++)
    ln([860 + k * 90, 630, 860 + k * 90, 760], 10, "#4a3420");
  // research boat on the left
  var bob = Math.sin(t * 1.3) * 4;
  ctx.save();
  ctx.translate(0, bob);
  po([180, 640, 860, 640, 800, 720, 240, 720], "#e8ecf0", OUT, 6);
  ln([200, 660, 840, 660], 8, "#2f8f9f");
  rr(300, 470, 220, 170, 10, "#dfe6ea", OUT, 5);
  for (var k = 0; k < 3; k++)
    rr(320 + k * 66, 495, 50, 50, 6, "#1a2a40", OUT, 3);
  ln([410, 470, 410, 330], 6, OUT);
  tx("MARLIN", 680, 692, 26, "#1a4a6a");
  if (o.cans) {
    for (var k = 0; k < o.cans; k++) {
      rr(620 + k * 60, 590, 46, 54, 6, "#c0392b", OUT, 4);
      rr(630 + k * 60, 580, 22, 12, 3, "#2a2f3a");
    }
  }
  ctx.restore();
  ctx.fillStyle = "rgba(6,10,30,.35)";
  ctx.fillRect(-80, -80, W + 160, H + 160);
  sh._L = { x: 1080, y: 110, c: "rgba(200,220,255,.2)" };
  return { gy: 640, s: 150 };
};

// extras on existing scenes
(function () {
  var pump = BG.pump;
  BG.pump = function (sh, t, lt) {
    var r = pump(sh, t, lt);
    if (sh.o.prints) prints(600, 706, 1240, 690, 7, 1.2, "rgba(240,205,80,.6)");
    return r;
  };
  var lobby = BG.lobby;
  BG.lobby = function (sh, t, lt) {
    var r = lobby(sh, t, lt);
    if (sh.o.prints)
      prints(560, 708, 1060, 640, 8, 0.8, "rgba(150,220,255,.7)");
    if (sh.o.wheel) {
      ctx.save();
      ctx.translate(1100, 430);
      ctx.rotate(lt * 0.6);
      for (var k = 0; k < 4; k++) {
        ctx.rotate(PI / 2);
        ln([0, 0, 0, -40], 7, "#c9a020");
      }
      ctx.restore();
      ci(1100, 430, 40, null, "#c9a020", 7);
    }
    return r;
  };
  var aq = BG.aqext;
  BG.aqext = function (sh, t, lt) {
    var r = aq(sh, t, lt);
    if (sh.o.boat) {
      var b = Math.sin(t * 1.3) * 3;
      po(
        [30, 560 + b, 330, 560 + b, 300, 600 + b, 60, 600 + b],
        "#e8ecf0",
        OUT,
        4,
      );
      rr(90, 500 + b, 100, 60, 6, "#dfe6ea", OUT, 3);
      tx("MARLIN", 220, 584 + b, 16, "#1a4a6a");
      if (sh.pal !== "day") {
        ctx.fillStyle = "rgba(6,10,30,.3)";
        ctx.fillRect(0, 480, 360, 140);
      }
    }
    return r;
  };
  ["dive", "lab", "dock"].forEach(function (k) {
    var f = BG[k];
    BG[k] = function (sh, t, lt) {
      EYEG = [];
      var zx = sh.o.zoomx,
        zs = sh.o.zooms || 1.5,
        zy = sh.o.zoomy || 470;
      if (zx != null) {
        ctx.translate(zx, zy);
        ctx.scale(zs, zs);
        ctx.translate(-zx, -zy);
      }
      return f(sh, t, lt);
    };
  });
})();
