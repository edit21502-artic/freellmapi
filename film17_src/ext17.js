// ext17: vampire story BGs, looks, Varek wrapper
LOOK.varek = {
  skin: "#e6dcd8",
  top: "#1c1626",
  bot: "#221a2e",
  hair: "#15101c",
  hs: "slick",
  tie: "#a3141f",
  vest: "#2a1f38",
};
LOOK.mira = {
  skin: "#f4c9a3",
  top: "#e88fb0",
  bot: "#6a4a8a",
  hair: "#8a5a3a",
  hs: "long",
};
LOOK.grandpa = {
  skin: "#e8bf9a",
  top: "#7a5a3a",
  bot: "#3a3a48",
  hair: "#d8d8d8",
  hs: "bald",
  beard: 1,
  glasses: 1,
};
var _ch17 = ch;
ch = function (o) {
  if (o.k !== "varek") return _ch17(o);
  var s = o.s,
    f = o.f || 1;
  ctx.save();
  ctx.translate(o.x, o.y);
  // cape behind
  po(
    [-0.3 * s, -1.0 * s, 0.3 * s, -1.0 * s, 0.55 * s, 0, -0.55 * s, 0],
    "#7a0f1c",
    OUT,
    4,
  );
  po(
    [
      -0.3 * s,
      -1.0 * s,
      0.3 * s,
      -1.0 * s,
      0.2 * s,
      -0.4 * s,
      -0.2 * s,
      -0.4 * s,
    ],
    "#a3141f",
    null,
    0,
  );
  ctx.restore();
  _ch17(o);
  ctx.save();
  ctx.translate(o.x, o.y);
  var hx = f * 0.03 * s,
    hy = -1.3 * s,
    ex = f * 0.07 * s,
    eo = 0.135 * s;
  for (var sd = -1; sd <= 1; sd += 2) {
    glow(hx + ex + sd * eo, hy - 0.02 * s, 0.12 * s, "rgba(255,40,40,.6)", 1);
    ci(hx + ex + sd * eo, hy - 0.01 * s, 0.045 * s, "#ff2a2a");
  }
  var mx = hx + f * 0.09 * s,
    my = hy + 0.17 * s;
  for (var sd2 = -1; sd2 <= 1; sd2 += 2)
    po(
      [
        mx + sd2 * 0.04 * s,
        my - 0.02 * s,
        mx + sd2 * 0.07 * s,
        my - 0.02 * s,
        mx + sd2 * 0.055 * s,
        my + 0.07 * s,
      ],
      "#fff",
      OUT,
      2,
    );
  ctx.restore();
};
function bat(x, y, sc, t) {
  var fl = Math.sin(t * 14 + x * 0.1) * 0.5;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  po(
    [0, 0, -34, -14 - fl * 26, -52, 4 - fl * 10, -34, 0, -22, 10, -10, 2],
    "#14101c",
    OUT,
    3,
  );
  po(
    [0, 0, 34, -14 - fl * 26, 52, 4 - fl * 10, 34, 0, 22, 10, 10, 2],
    "#14101c",
    OUT,
    3,
  );
  el(0, 0, 9, 12, "#1c1626", OUT, 3);
  ci(-3, -3, 1.8, "#ff3030");
  ci(3, -3, 1.8, "#ff3030");
  ctx.restore();
}
function pines(y, n, c, h0, seed) {
  for (var i = 0; i < n; i++) {
    var x = i * (W / (n - 1)) + (hash(i + seed) - 0.5) * 60,
      h = h0 * (0.7 + hash(i * 3 + seed) * 0.6);
    po([x - h * 0.28, y, x, y - h, x + h * 0.28, y], c, OUT, 3);
    po(
      [x - h * 0.22, y - h * 0.35, x, y - h * 1.05, x + h * 0.22, y - h * 0.35],
      c,
      null,
      0,
    );
  }
}
function moon17(x, y, r) {
  glow(x, y, r * 3, "rgba(200,220,255,.25)", 1);
  ci(x, y, r, "#f2f0dc", OUT, 4);
  ci(x - r * 0.3, y - r * 0.2, r * 0.2, "#dcd8c0");
  ci(x + r * 0.35, y + r * 0.3, r * 0.14, "#dcd8c0");
}
function stars17(n, seed, t) {
  for (var i = 0; i < n; i++) {
    var tw = 0.5 + 0.5 * Math.sin(t * 2 + i);
    ctx.globalAlpha = 0.4 + 0.5 * tw;
    ci(
      hash(i + seed) * W,
      hash(i * 5 + seed) * 360,
      1.5 + hash(i) * 1.5,
      "#fff",
    );
  }
  ctx.globalAlpha = 1;
}
function skyN(a, b) {
  gr(-80, -80, W + 160, 800, a, b);
}
function ground(y, c1, c2) {
  gr(-80, y, W + 160, 760 - y, c1, c2);
  ln([-80, y, W + 80, y], 5, OUT);
}
function house(x, y, w, h, wall, roof, lit, doorc) {
  rr(x, y - h, w, h, 3, wall, OUT, 4);
  po(
    [x - 12, y - h, x + w / 2, y - h - w * 0.4, x + w + 12, y - h],
    roof,
    OUT,
    4,
  );
  rr(
    x + w * 0.12,
    y - h * 0.62,
    w * 0.26,
    h * 0.3,
    3,
    lit ? "#ffd88a" : "#2b3350",
    OUT,
    3,
  );
  rr(
    x + w * 0.62,
    y - h * 0.62,
    w * 0.26,
    h * 0.3,
    3,
    lit ? "#ffd88a" : "#2b3350",
    OUT,
    3,
  );
  rr(
    x + w * 0.42,
    y - h * 0.42,
    w * 0.16,
    h * 0.42,
    3,
    doorc || "#4a2e22",
    OUT,
    3,
  );
  rr(x + w * 0.7, y - h - w * 0.25, w * 0.1, w * 0.2, 2, "#5a4a5a", OUT, 3);
}
function candle(x, y, t) {
  rr(x - 6, y - 34, 12, 34, 2, "#f2e8d0", OUT, 3);
  var fl = 1 + 0.2 * Math.sin(t * 11 + x);
  po([x, y - 62 * fl, x - 7, y - 40, x + 7, y - 40], "#ffb32e", OUT, 2);
  glow(x, y - 46, 70, "rgba(255,170,60,.5)", 1);
}
function castleSil(x, y, s, litWin, t) {
  var c = "#241c34";
  rr(x - 120 * s, y - 200 * s, 240 * s, 200 * s, 3, c, OUT, 4);
  rr(x - 190 * s, y - 290 * s, 70 * s, 290 * s, 3, c, OUT, 4);
  rr(x + 120 * s, y - 340 * s, 74 * s, 340 * s, 3, c, OUT, 4);
  rr(x - 34 * s, y - 370 * s, 68 * s, 370 * s, 3, c, OUT, 4);
  po(
    [
      x - 200 * s,
      y - 290 * s,
      x - 155 * s,
      y - 390 * s,
      x - 110 * s,
      y - 290 * s,
    ],
    "#2c2242",
    OUT,
    4,
  );
  po(
    [
      x + 110 * s,
      y - 340 * s,
      x + 157 * s,
      y - 460 * s,
      x + 204 * s,
      y - 340 * s,
    ],
    "#2c2242",
    OUT,
    4,
  );
  po(
    [x - 44 * s, y - 370 * s, x, y - 480 * s, x + 44 * s, y - 370 * s],
    "#2c2242",
    OUT,
    4,
  );
  // black-tooth battlements
  for (var i = -3; i <= 3; i++)
    po(
      [
        x + i * 34 * s - 14 * s,
        y - 200 * s,
        x + i * 34 * s,
        y - 232 * s,
        x + i * 34 * s + 14 * s,
        y - 200 * s,
      ],
      c,
      OUT,
      3,
    );
  for (var j = 0; j < 3; j++) {
    rr(
      x - 90 * s + j * 70 * s,
      y - 150 * s,
      26 * s,
      44 * s,
      12 * s,
      "#0e0a16",
      OUT,
      3,
    );
  }
  rr(
    x - 8 * s,
    y - 300 * s,
    16 * s,
    36 * s,
    8 * s,
    litWin ? "#ffd070" : "#0e0a16",
    OUT,
    3,
  );
  if (litWin) glow(x, y - 282 * s, 60 * s, "rgba(255,200,90,.5)", 1);
  rr(x - 20 * s, y - 70 * s, 40 * s, 70 * s, 20 * s, "#0a0710", OUT, 4);
}
function fogBand(y, a, t) {
  for (var i = 0; i < 5; i++) {
    ctx.globalAlpha = a;
    el(
      ((i * 340 + t * 20) % (W + 400)) - 200,
      y + Math.sin(i) * 20,
      260,
      36,
      "#9aa4c8",
    );
  }
  ctx.globalAlpha = 1;
}
function nm(sh, lamps) {
  nightGrade(sh, lamps);
}

BG.village = function (sh, t, lt) {
  skyN("#1a2250", "#3a3f7a");
  stars17(40, 3, t);
  moon17(1020, 120, 52);
  pines(470, 9, "#1d3a3a", 190, 1);
  var xs = [40, 330, 690, 960];
  for (var i = 0; i < 4; i++)
    house(
      xs[i],
      560,
      190 + (i % 2) * 30,
      130 + (i % 3) * 20,
      ["#8a6a58", "#6a7a8a", "#9a7a60", "#7a6a8a"][i],
      ["#5a2e3a", "#3a4a5a", "#5a3a2a", "#3a2e4a"][i],
      i % 2 == 0,
    );
  ground(560, "#4a5a48", "#2a3a30");
  for (var k = 0; k < 7; k++)
    rr(k * 190 - 30, 640, 120, 8, 4, "rgba(0,0,0,.2)");
  fogBand(600, 0.12, t);
  nm(sh, [
    [110, 510, 150],
    [780, 520, 150],
  ]);
  return { gy: 690, s: 175 };
};
BG.church = function (sh, t, lt) {
  skyN("#14193e", "#2e3470");
  stars17(36, 9, t);
  moon17(240, 130, 46);
  pines(500, 8, "#17302f", 170, 5);
  rr(470, 250, 340, 310, 3, "#8a8296", OUT, 5);
  po([450, 250, 640, 110, 830, 250], "#4a3a5a", OUT, 5);
  rr(570, 20, 140, 240, 3, "#7e7690", OUT, 5);
  po([555, 30, 640, -90, 725, 30], "#4a3a5a", OUT, 5);
  rr(595, 70, 90, 110, 40, "#14101c", OUT, 4);
  var sw = Math.sin(t * (sh.o.ring ? 9 : 2)) * (sh.o.ring ? 0.4 : 0.1);
  ctx.save();
  ctx.translate(640, 85);
  ctx.rotate(sw);
  po([-26, 0, 26, 0, 34, 52, -34, 52], "#d8a830", OUT, 4);
  ci(0, 56, 8, "#d8a830", OUT, 3);
  ctx.restore();
  rr(605, 400, 70, 160, 35, "#3a2418", OUT, 5);
  for (var i = 0; i < 2; i++)
    rr(500 + i * 240, 330, 50, 110, 25, "#ffd88a", OUT, 4);
  ln([640, -90, 640, -130], 4, OUT);
  ln([626, -112, 654, -112], 4, OUT);
  ground(560, "#3d4a42", "#232e2c");
  for (var g = 0; g < 8; g++) {
    var gx = 60 + g * 150 + (g % 2) * 30;
    rr(gx, 580, 40, 60, 16, "#7a7a88", OUT, 3);
    ln([gx + 20, 592, gx + 20, 622], 3, OUT);
    ln([gx + 10, 602, gx + 30, 602], 3, OUT);
  }
  fogBand(620, 0.14, t);
  nm(sh, [[640, 420, 200]]);
  return { gy: 700, s: 175 };
};
BG.path = function (sh, t, lt) {
  skyN("#101638", "#2a2f66");
  stars17(50, 4, t);
  moon17(980, 110, 50);
  po(
    [-80, 520, 160, 260, 340, 420, 520, 200, 760, 440, 960, 240, 1360, 520],
    "#2a2e56",
    OUT,
    5,
  );
  po(
    [
      -80, 640, 200, 420, 420, 560, 700, 360, 980, 560, 1360, 420, 1360, 760,
      -80, 760,
    ],
    "#1c2040",
    OUT,
    5,
  );
  po(
    [480, 760, 600, 560, 680, 440, 700, 440, 720, 560, 960, 760],
    "#6a6070",
    OUT,
    4,
  );
  pines(640, 11, "#122a2c", 230, 8);
  castleSil(640, 330, 0.5, true, t);
  fogBand(600, 0.18, t);
  fogBand(680, 0.16, t * 1.3);
  nm(sh, []);
  return { gy: 700, s: 165 };
};
BG.castle = function (sh, t, lt) {
  skyN("#0e1232", "#262a5c");
  stars17(44, 6, t);
  moon17(220, 120, 56);
  castleSil(640, 620, 1.35, true, t);
  pines(690, 9, "#0c1a1c", 160, 2);
  ground(660, "#1c2230", "#0c101a");
  if (sh.o.bats)
    for (var i = 0; i < 7; i++)
      bat(
        ((t * 130 + i * 210) % 1500) - 100,
        110 + i * 38 + Math.sin(t + i) * 20,
        0.8 + i * 0.05,
        t + i,
      );
  fogBand(650, 0.16, t);
  nm(sh, [[640, 220, 150]]);
  return { gy: 700, s: 150 };
};
BG.gate = function (sh, t, lt) {
  skyN("#0e1232", "#262a5c");
  stars17(30, 11, t);
  rr(0, 0, 330, 680, 3, "#3a3350", OUT, 5);
  rr(950, 0, 330, 680, 3, "#3a3350", OUT, 5);
  for (var r = 0; r < 9; r++) {
    ln([0, r * 80, 330, r * 80], 2, "rgba(0,0,0,.35)");
    ln([950, r * 80, 1280, r * 80], 2, "rgba(0,0,0,.35)");
  }
  rr(330, 0, 620, 90, 3, "#2c2640", OUT, 5);
  rr(330, 90, 620, 590, 3, "#0c0a14", OUT, 4);
  var op = sh.o.open ? 1 : 0.2 + 0.0 * lt;
  for (var i = 0; i < 14; i++)
    rr(345 + i * 43, 100, 12, 580, 4, "#1c1c28", OUT, 3);
  rr(330, 300, 620, 12, 3, "#1c1c28", OUT, 3);
  ci(640, 300, 28, "#2c2640", OUT, 4);
  ground(660, "#242a38", "#10141e");
  if (sh.o.bats)
    for (var b = 0; b < 5; b++)
      bat(((t * 150 + b * 260) % 1500) - 100, 130 + b * 50, 0.9, t + b);
  fogBand(660, 0.18, t);
  nm(sh, [
    [170, 300, 120],
    [1110, 300, 120],
  ]);
  return { gy: 700, s: 175 };
};
BG.hall = function (sh, t, lt) {
  gr(-80, -80, W + 160, 700, "#3a2c46", "#241a30");
  for (var x = -80; x < W + 80; x += 130)
    ln([x, -80, x, 610], 3, "rgba(255,255,255,.05)");
  for (var i = 0; i < 3; i++) {
    rr(150 + i * 400, 90, 120, 270, 60, "#171234", OUT, 5);
    ln([210 + i * 400, 90, 210 + i * 400, 360], 3, OUT);
    ln([150 + i * 400, 225, 270 + i * 400, 225], 3, OUT);
  }
  for (var k = 0; k < 4; k++) {
    var cx = 80 + k * 370;
    rr(cx - 24, 130, 48, 280, 4, "#5a4a6a", OUT, 4);
    rr(cx - 34, 410, 68, 26, 3, "#4a3a5a", OUT, 4);
  }
  po([380, 0, 640, 70, 900, 0], "#5a1a2a", OUT, 4);
  ground(600, "#2a2236", "#1a1424");
  for (var f = 0; f < 8; f++)
    po(
      [
        f * 170 - 20,
        600,
        f * 170 + 85,
        600,
        f * 170 + 105,
        720,
        f * 170 - 40,
        720,
      ],
      f % 2 ? "#31283f" : "#241c30",
      null,
      0,
    );
  rr(300, 560, 680, 40, 4, "#7a1a2a", OUT, 4);
  for (var c = 0; c < 5; c++) candle(260 + c * 190, 560, t + c);
  nm(sh, [[640, 360, 260, "rgba(255,160,70,.2)"]]);
  return { gy: 686, s: 170 };
};
BG.stairs = function (sh, t, lt) {
  gr(-80, -80, W + 160, 800, "#241a30", "#150f20");
  for (var i = 0; i < 4; i++)
    rr(80 + i * 310, 60, 100, 250, 50, "#0e0a1c", OUT, 5);
  for (var s = 0; s < 8; s++) {
    var y = 330 + s * 50,
      x0 = 300 - s * 34;
    po(
      [x0, y, 980 + s * 34, y, 1010 + s * 34, y + 50, x0 - 30, y + 50],
      s % 2 ? "#5a4a6a" : "#4a3a5a",
      OUT,
      4,
    );
  }
  rr(150, 150, 130, 200, 4, "#4a1a2a", OUT, 4);
  rr(1000, 150, 130, 200, 4, "#4a1a2a", OUT, 4);
  for (var c = 0; c < 2; c++) candle(330 + c * 620, 330, t + c);
  nm(sh, [
    [330, 300, 200],
    [950, 300, 200],
  ]);
  return { gy: 640, s: 160 };
};
BG.crypt = function (sh, t, lt) {
  gr(-80, -80, W + 160, 800, "#1c2230", "#0c121a");
  for (var y = 0; y < 700; y += 70)
    for (var x = ((y / 70) % 2) * 60 - 60; x < W + 80; x += 120)
      rr(x, y, 118, 68, 3, null, "rgba(0,0,0,.4)", 3);
  for (var a = 0; a < 3; a++) {
    var cx = 200 + a * 440;
    po(
      [cx - 130, 560, cx - 100, 420, cx + 100, 420, cx + 130, 560],
      "#3a2a22",
      OUT,
      5,
    );
    po(
      [cx - 100, 420, cx + 100, 420, cx + 80, 470, cx - 80, 470],
      "#241812",
      OUT,
      4,
    );
    if (sh.o.open !== 0) {
      var lid = a * 0.2 + Math.sin(t * 1.2 + a) * 0.05;
      po(
        [cx - 96, 420, cx + 96, 420 - 18, cx + 120, 404 - 18, cx - 70, 404],
        "#5a3a2a",
        OUT,
        4,
      );
    }
  }
  ground(560, "#262e38", "#10161e");
  for (var c = 0; c < 4; c++) candle(120 + c * 360, 600, t + c);
  fogBand(640, 0.2, t);
  nm(sh, [[640, 500, 280, "rgba(120,200,160,.2)"]]);
  return { gy: 690, s: 165 };
};
BG.window = function (sh, t, lt) {
  gr(-80, -80, W + 160, 800, "#3a3358", "#241e3a");
  rr(420, 90, 440, 380, 6, "#0f1438", OUT, 7);
  skyN("#0f1438", "#2c3070"); // overwritten below by clip
  ctx.save();
  ctx.beginPath();
  ctx.rect(430, 100, 420, 360);
  ctx.clip();
  gr(430, 100, 420, 360, "#101640", "#2c3270");
  stars17(18, 2, t);
  moon17(700, 200, 44);
  castleSil(560, 460, 0.38, true, t);
  if (sh.o.bats)
    for (var i = 0; i < 3; i++)
      bat(((t * 90 + i * 160) % 520) + 380, 160 + i * 60, 0.9, t + i);
  ctx.restore();
  ln([640, 100, 640, 460], 8, OUT);
  ln([430, 280, 850, 280], 8, OUT);
  rr(404, 460, 472, 22, 4, "#6a5a7a", OUT, 5);
  var curt = Math.sin(t * 1.6) * 8;
  po([380, 70, 470, 70, 440 + curt, 500, 380, 500], "#7a2a3a", OUT, 4);
  po([810, 70, 900, 70, 900, 500, 840 - curt, 500], "#7a2a3a", OUT, 4);
  ground(640, "#3a2a3a", "#241a2a");
  rr(60, 450, 280, 190, 6, "#8aa0c8", OUT, 5);
  rr(60, 450, 280, 70, 6, "#e8e0f0", OUT, 4);
  nm(sh, [[640, 260, 260, "rgba(150,170,255,.18)"]]);
  return { gy: 690, s: 175 };
};
BG.fire = function (sh, t, lt) {
  BG.hall(sh, t, lt);
  for (var i = 0; i < 9; i++) {
    var x = i * 150 + 30,
      h = 170 + 60 * Math.abs(Math.sin(t * 5 + i));
    po(
      [
        x - 60,
        640,
        x - 20,
        640 - h * 0.7,
        x,
        640 - h,
        x + 25,
        640 - h * 0.6,
        x + 60,
        640,
      ],
      "#ff7a1a",
      null,
      0,
    );
    po([x - 34, 640, x, 640 - h * 0.6, x + 34, 640], "#ffd23a", null, 0);
  }
  glow(640, 480, 560, "rgba(255,110,30,.4)", 1);
  if (sh.o.flash) {
    ctx.fillStyle = "rgba(255,150,60," + (0.2 + 0.1 * Math.sin(t * 20)) + ")";
    ctx.fillRect(0, 0, W, H);
  }
  return { gy: 686, s: 170 };
};
BG.swarm = function (sh, t, lt) {
  skyN("#0a0c24", "#1c1f4a");
  moon17(640, 280, 110);
  for (var i = 0; i < 26; i++)
    bat(
      ((t * (160 + hash(i) * 160) + i * 140) % 1700) - 200,
      80 + hash(i * 3) * 520 + Math.sin(t * 3 + i) * 30,
      0.7 + hash(i * 7) * 1.0,
      t + i * 0.3,
    );
  nm(sh, []);
  return { gy: 700, s: 170 };
};
BG.sunray = function (sh, t, lt) {
  BG.crypt(sh, t, lt);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  po(
    [480, -40, 760, -40, 980, 720, 300, 720],
    "rgba(255,226,140,.38)",
    null,
    0,
  );
  po([560, -40, 700, -40, 800, 720, 460, 720], "rgba(255,240,190,.3)", null, 0);
  ctx.restore();
  rr(520, 0, 240, 56, 4, "#fff3c2", OUT, 4);
  return { gy: 690, s: 165 };
};
BG.dawn = function (sh, t, lt) {
  skyN("#f8a96a", "#5a6ab0");
  gr(-80, 380, W + 160, 340, "#fbd08a", "#e87a5a");
  ci(640, 520, 130, "#fff0b0");
  glow(640, 520, 380, "rgba(255,200,120,.5)", 1);
  po(
    [
      -80, 560, 220, 400, 460, 520, 720, 360, 1000, 500, 1360, 420, 1360, 760,
      -80, 760,
    ],
    "#4a3a5e",
    OUT,
    5,
  );
  pines(640, 10, "#2a2a44", 200, 7);
  ground(660, "#3a3050", "#241e38");
  return { gy: 700, s: 170 };
};
BG.ash = function (sh, t, lt) {
  gr(-80, -80, W + 160, 800, "#8aa0c0", "#d8d0c0");
  for (var i = 0; i < 30; i++) {
    var x = (hash(i) * W + t * 20 * (0.5 + hash(i + 4))) % W,
      y = (hash(i * 3) * 700 + t * 40 * (0.5 + hash(i))) % 700;
    ci(x, y, 2 + hash(i + 9) * 3, "#5a5a5a");
  }
  ground(620, "#9a9488", "#6a665e");
  po(
    [440, 660, 560, 610, 720, 640, 860, 600, 880, 680, 700, 700, 500, 700],
    "#3a3a40",
    OUT,
    4,
  );
  for (var f = 0; f < 6; f++)
    po(
      [480 + f * 60, 640 - (f % 2) * 20, 500 + f * 60, 610, 520 + f * 60, 640],
      "#6a6a70",
      OUT,
      2,
    );
  return { gy: 700, s: 170 };
};
BG.endcastle = function (sh, t, lt) {
  skyN("#f09a7a", "#58609e");
  gr(-80, 420, W + 160, 300, "#f6c08a", "#c87a6a");
  castleSil(640, 620, 1.2, false, t);
  pines(690, 9, "#1c1c30", 150, 3);
  return { gy: 700, s: 150 };
};
BG.rules = function (sh, t, lt) {
  gr(-80, -80, W + 160, 800, "#4a3524", "#2a1c12");
  for (var y = 0; y < 700; y += 44)
    ln([-80, y, W + 80, y], 2, "rgba(0,0,0,.25)");
  rr(240, 70, 800, 540, 8, "#f0e2c0", OUT, 6);
  rr(262, 92, 756, 496, 4, null, "#c8b890", 3);
  var ru = sh.o.rule || [
    "NEVER GO OUT AFTER DARK",
    "NEVER INVITE ANYONE IN",
    "NEVER LOOK IT IN THE EYES",
  ];
  tx("GRANDPA'S RULES", 640, 160, 44, "#5a1a1a", "center", 900);
  for (var i = 0; i < ru.length; i++) {
    var on = sh.o.hl == null || sh.o.hl === i;
    ctx.globalAlpha = on ? 1 : 0.3;
    tx(i + 1 + ".  " + ru[i], 640, 270 + i * 100, 36, "#1c1626", "center", 900);
    if (on && sh.o.hl === i)
      ln([300, 290 + i * 100, 980, 290 + i * 100], 5, "#c01a2a");
  }
  ctx.globalAlpha = 1;
  return { gy: 700, s: 150 };
};
// big close-up wrapper
["village","church","path","castle","gate","hall","stairs","crypt","window","fire","swarm","sunray","dawn","ash","endcastle"].forEach(function (k) {
  var f0 = BG[k];
  BG[k] = function (sh, t, lt) { var r = f0(sh, t, lt); return sh.o.big ? {gy: r.gy + 110, s: r.s * 1.75} : r; };
});
