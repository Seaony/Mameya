const { sin, cos } = Math;
let plate, water, hills, tower, seed;
const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const wiggle = (n) => (rand() - 0.5) * n;
const cliff = '#865936',
  roof = '#a2422d',
  seaInk = '#32738b',
  white = '#fffbee';
function path(c, d, fill, stroke, width = 2) {
  const p = new Path2D(d);
  if (fill) {
    c.fillStyle = fill;
    c.fill(p);
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = width;
    c.stroke(p);
  }
}
function line(c, x, y, X, Y, color, width) {
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo((x + X) / 2 + wiggle(1.4), (y + Y) / 2 + wiggle(2), X, Y);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function sandLine(x) {
  return 68 + 26 * sin(0.009 * x - 1) + 58 * Math.pow(x / 685, 2) + 6 * sin(x * 0.026);
}
function scribble(c, x, y, len, tone, angle) {
  const h = rand() * 6 + 3;
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  for (let i = 0; i < 6; i++) {
    const dx = wiggle(5),
      Y = h * rand();
    line(c, dx, Y, len + wiggle(9), Y - wiggle(3), tone, 0.4 + rand() * 1.2);
  }
  c.restore();
}
function lighthouse(c) {
  c.save();
  c.translate(-279, -96);
  // 左侧薄薄的铅笔起形线，保留超出塔顶、基座的两笔。
  line(c, -23, -98, -38, 69, '#80543652', 1.1);
  line(c, 26, -75, 30, 54, '#80543644', 1.3);
  line(c, -55, -80, 45, -78, '#80543633', 1.3);
  path(c, 'M-30 51L-22-49L21-50L30 51Z', '#fff6da', cliff, 3.3);
  path(c, 'M-25-23Q1-22 24-26L26-2L-27 2Z M-28 25L28 21L30 51L-30 51Z', '#ed6050');
  path(c, 'M8-47L21-49L29 46L10 46Z', '#93594832');
  for (let i = 0; i < 36; i++) {
    const y = rand() * 90 - 45;
    line(c, -20, y, -6, y - 6, '#ffffef7a', 1 + rand() * 3);
    line(c, 14, y, 23, y - 3, '#96533456', 1.3);
  }
  path(c, 'M-5 15l.1-8Q-2 1 3 7v9z M-6-30l-1-10Q-4-45 1-42v11Z', '#33556b', cliff, 1);
  path(c, 'M-18-56l1-21L16-78L17-56Z', '#ffd16b', cliff, 3);
  path(c, 'M-15-74L-5-75L-15-60Z M-5-68L4-74L-4-59Z', white);
  path(c, 'M-26-76Q-18-87 0-92L26-78Z', '#e74b37', roof, 3);
  path(c, 'M-17-80l12-6 M-1-93v-8', null, cliff, 2.7);
  path(c, 'M-6-57v-17 M6-58l1-17 M-28-53l-1-11 58-1-1 12 M-24-63v9 M22-54l1-10', null, cliff, 2.6);
  path(c, 'M-31-54L31-56L30-50Q2-46-31-48Z', '#f26143', roof, 2.7);
  path(c, 'M-91 50L-90 28L-66 12L-28 26L-25 52Z', white, cliff);
  path(c, 'M-98 31L-79 12L-41 10L-21 27L-59 30L-77 19L-89 32Z', '#ef7250', roof, 2.3);
  path(c, 'M-68 39l-.5-5L-63 34l.5 5Z M-55 34h9v5h-9Z M-78 48V35H-84v13Z', '#356778', cliff, 1.2);
  c.restore();
  // 灯塔边的柏树与海岬。
  for (const [x, y, h] of [
    [-207, -40, 57],
    [-184, -30, 39],
    [-386, -40, 31],
    [-369, -45, 43],
  ]) {
    path(c, `M${x - 10} ${y} q-6 -7 10 -${h} q25 ${h + 22} -10 ${h}Z`, '#599867', '#477454', 2.3);
    for (let i = 0; i < 18; i++) {
      const Y = y - rand() * (h - 7);
      line(c, x - 6, Y + 4, x, Y, '#daea8899', 1 + rand() * 3);
    }
  }
  path(c, 'M-420 -23Q-397-52-331-56Q-268-62-221-50Q-174-43-141-22Q-199 -16-260-21Z', '#e7b57d');
  path(c, 'M-424-28 Q-398-62-337-53Q-300-63-243-58Q-190-54-158-34 Q-226-41-262-31 Q-336-27-424-28Z', '#9aba58');
  path(c, 'M-341-49Q-270-46-278-38Q-280-31-314-27L-279-30Q-230-44-341-49', '#ffe283');
  for (let i = 0; i < 230; i++) {
    const x = rand() * 222 - 401,
      y = -33 - rand() * (17 + 3 * sin(x / 39));
    line(c, x, y, x + rand() * 7, y - rand() * 5, rand() < 0.55 ? '#d6e761b0' : '#50833778', rand() * 4 + 1);
  }
  path(c, 'M-262-22l19-16 15-1 12 14 8-9 19 2 12 9 10-4 17 7', '#bf8961', '#976947', 2.2);
  path(c, 'M-245-36l4 10M-234-38l-4 10M-189-31l-5 8', null, '#906442', 2);
  line(c, -401, -22, -132, -19, '#fff9cd', 2);
  for (let i = 0; i < 30; i++) {
    const x = wiggle(220) - 270;
    line(c, x, -21, x + rand() * 12, -13 + rand() * 12, '#f9b44732', rand() * 5 + 1);
  }
  for (let i = 0; i < 23; i++) {
    const x = -397 + rand() * 188,
      y = -46 + rand() * 13;
    line(c, x, y, x + 1, y + 1, i % 3 ? '#fffed3' : '#e98130', rand() * 3 + 1);
  }
}
function shell(c) {
  c.save();
  c.translate(187, 124);
  c.rotate(-0.23);
  for (let i = 0; i < 16; i++) {
    let x = wiggle(52),
      y = wiggle(11) + 18;
    line(c, x, y, x + 12, y - 1, '#d2915478', 3.8);
  }
  path(
    c,
    'M-12 18Q-48 -4-30-11Q-29-29-15-23Q-3-39 10-25Q23-30 29-14Q46-12 31 6L13 18Q0 23-12 18Z',
    '#ffc2a5',
    '#b95c45',
    3.6,
  );
  path(c, 'M-29-10L-7 15M-15-22Q-4-7-2 13M8-25L3 14M28-13L9 14M-12 17Q-4 12 13 17', null, '#e27461', 3.4);
  for (let i = -2; i <= 2; i++) line(c, 11 * i - 2, -19 + 2 * i * i, 4 * i - 2, 7, '#fff4c4', 3);
  c.restore();
}
function sketchPlate(w, h, x, y, scale, draw) {
  const a = document.createElement('canvas');
  a.width = w * scale;
  a.height = h * scale;
  const c = a.getContext('2d');
  c.setTransform(scale, 0, 0, scale, x * scale, y * scale);
  c.lineCap = c.lineJoin = 'round';
  draw(c);
  // 纸张凹处接触不到蜡笔，留白只在第一次绘制时计算。
  const pixels = c.getImageData(0, 0, a.width, a.height);
  const data = pixels.data;
  for (let i = 3; i < data.length; i += 4) {
    if (!data[i]) continue;
    const tooth = rand();
    data[i] *= tooth < 0.056 ? rand() * 0.62 : 0.78 + 0.22 * tooth;
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.putImageData(pixels, 0, 0);
  return a;
}

function cape(c) {
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side * 0.87, 1);
    c.translate(side === 1 ? 12 : 30, 0);
    // 两层淡色远岬之间留出水道。
    for (let i = 0; i < 2; i++) {
      const start = 122 + i * 196;
      const y = (x) =>
        -92 -
        Math.max(0, Math.min(1, (654 - x) / 70)) *
          (1 - Math.exp((start - x) / 161)) *
          (46 + sin(x * 0.017 + 2 * i) * 21 + 8 * sin(x * 0.05) + 13 * cos(x * 0.028) - i * 17);
      c.beginPath();
      c.moveTo(start, -91);
      for (let x = start; x < 652; x += 5) c.lineTo(x, y(x) + wiggle(4));
      c.lineTo(655, -91);
      c.fillStyle = i ? '#93bfb4' : '#adcace';
      c.fill();
      for (let j = 0; j < 224; j++) {
        const x = start + rand() * (646 - start);
        line(c, x, y(x), x + rand() * 11, y(x) + rand() * 10, i ? '#709d8d6e' : '#ffffef87', rand() * 4);
      }
    }
    c.restore();
  }
}
function tracks(c, mobile, home) {
  // 小脚印沿弧线走向啾啾，交替错开。
  for (let i = 0; i < 8; i++) {
    c.save();
    c.translate(
      (-47 - i * (mobile ? 21 : 28)) * (1 - 0.447 * home),
      (123 + i * 13 + 15 * sin(i * 0.76) + (i % 2 ? 11 : -10)) * (1 - 0.24 * home),
    );
    c.rotate(0.84 + 0.29 * sin(i * 0.67));
    const k = (0.66 + 0.05 * i) * (1 - 0.19 * home);
    c.scale(k, k * 0.8);
    path(c, 'M-10-4Q-2 6 1 8L11-5M1 7L-2-10', null, '#fff3c5', 9);
    path(c, 'M-11-6Q-3 4 1 6L11-6M1 6L-2-11', null, '#cb884e', 6);
    path(c, 'M-10-6L1 4M1 5L-1-10', null, '#b9682e8e', 2);
    c.restore();
  }
}
function dunes(c) {
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    for (let i = 0; i < 3; i++) {
      const center = 438 + i * 58 + side * 14;
      const foot = 211 - 19 * i + side * 5;
      for (let j = 0; j < 25; j++) {
        const x = center + wiggle(82),
          y = foot + wiggle(28);
        const dx = wiggle(53),
          dy = rand() * 39 + i * 4;
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x + dx * 0.32, y - dy * 0.74, x + dx, y - dy);
        c.lineWidth = 2 + rand() * 5;
        c.strokeStyle = ['#80964a', '#83a75a', '#c4cb51', '#e3b84e'][j % 4];
        c.stroke();
      }
      for (let j = 0; j < 5; j++) {
        const x = center + wiggle(74),
          y = foot - rand() * 26;
        if (j % 3) {
          for (let k = 0; k < 5; k++) {
            line(c, x, y, x + 7 * cos(k * 1.257), y + 7 * sin(k * 1.257), white, 5);
          }
        }
        line(c, x - 1, y, x + 1, y - 1, j % 3 ? '#ffc023' : '#ed8762', 6);
      }
    }
    c.restore();
  }
}
// 用分段长短不一的横涂表现纸边，颜色止于最后一支笔的落点。
function reach(y) {
  return (
    608 + 30 * sin(y * 0.035) + 20 * cos(y * 0.069) + 10 * sin(y * 0.22) - 64 * Math.max(0, 1 - (y + 82) / 140)
  );
}
function ocean(c) {
  seed = 561;
  const paints = ['#328ebc', '#319fce', '#259fc6', '#24afcc', '#2cb7c1', '#40cec3', '#6bd9c5', '#91dbc7'];
  for (let i = 0; i < 5600; i++) {
    const u = rand(),
      y = -88 + 595 * u,
      x = wiggle(2 * reach(y));
    const hue = paints[Math.min(7, Math.max(0, Math.floor(u * 10 + wiggle(1.35))))];
    const end = Math.abs(x) > 528;
    line(
      c,
      x - 44 - rand() * 40,
      y,
      x + rand() * 42 + 38,
      y + wiggle(5 + u * 12),
      hue + (end ? '86' : 'cc'),
      rand() * 8 + (end ? 2 : 7),
    );
  }
  for (let j = 0; j < 255; j++) {
    const y = rand() * 588 - 86,
      x = wiggle(2 * reach(y));
    scribble(c, x, y, rand() * 32 + 16, rand() < 0.42 ? '#188bbe68' : '#daf8df74', wiggle(0.31) - 0.12);
  }
  for (let i = 0; i < 2850; i++) {
    const y = -87 + 588 * rand(),
      x = wiggle(2 * reach(y));
    line(c, x - 18, y + 3, x + rand() * 52, y - 1, rand() < 0.7 ? '#fff9e550' : '#176fa54a', rand() * 4 + 0.6);
  }
  for (let j = 0; j < 352; j++) {
    const y = rand() * 581 - 86,
      side = j % 2 ? -1 : 1;
    const x = side * (reach(y) + wiggle(62));
    line(
      c,
      x,
      y,
      x + side * (15 + rand() * 69),
      y + wiggle(11) - 5,
      y < 136 ? '#2186baae' : '#319eaa9d',
      0.6 + rand() * 2.3,
    );
  }
  for (let i = 0; i < 5; i++) {
    line(c, wiggle(176) - 222, -92 + wiggle(4), 402 + wiggle(251), -92 + wiggle(5), '#5295ae8b', rand() * 2 + 1);
  }
}
function coast(c) {
  seed = 422;
  const edge = (x) => 267 - 115 * (x / 665) ** 2 + sin(x * 0.014) * 13 + 7 * cos(x * 0.045);
  for (let j = 0; j < 3600; j++) {
    const x = wiggle(1176),
      start = sandLine(x),
      u = rand();
    const y = start + u * (edge(x) - start + wiggle(35));
    const tone = u < 0.12 ? '#efbc77b5' : rand() < 0.45 ? '#ffd48496' : '#ffe9b5aa';
    const dry = u > 0.73 || Math.abs(x) > 529;
    line(
      c,
      x - 20 - rand() * 25,
      y + 4,
      x + rand() * (dry ? 57 : 38),
      y - 3 + wiggle(6),
      tone,
      (dry ? 1 : 5) + rand() * 7,
    );
  }
  for (let j = 0; j < 335; j++) {
    const x = wiggle(1210),
      y = edge(x) + wiggle(39) - 8;
    line(
      c,
      x - 23,
      y + 5,
      x + rand() * 76,
      y - 5 + wiggle(8),
      j % 3 ? '#f3bd7774' : '#fada899b',
      rand() * 2 + 1.3,
    );
  }
  for (let j = 0; j < 127; j++) {
    const x = wiggle(1222),
      y = sandLine(x) + 10 + rand() * (edge(x) - sandLine(x) - 15);
    scribble(c, x, y, rand() * 20 + 9, rand() < 0.42 ? '#fdaa445e' : '#fffcdf97', wiggle(0.35) - 0.2);
  }
  for (let i = 0; i < 590; i++) {
    const x = wiggle(1195),
      y = sandLine(x) + 15 + rand() * (edge(x) - sandLine(x) - 15);
    line(c, x, y, x + rand() * 9, y - rand() * 3, rand() < 0.4 ? '#da8a3f7c' : '#fffdebc7', rand() * 2.8 + 1);
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 37; j++) {
      const x = side * (586 + wiggle(93));
      const y = sandLine(x) + 4 + rand() * (edge(x) - sandLine(x) + 6);
      scribble(c, x, y, side * (3 + rand() * 48), j % 3 ? '#f6c6788e' : '#ffe1a8ba', wiggle(0.25) - 0.12);
    }
  }
  dunes(c);
  for (const [x, y] of [
    [-181, 120],
    [-217, 139],
    [233, 157],
    [259, 141],
    [-133, 212],
    [84, 243],
    [398, 180],
    [355, 201],
    [-340, 172],
    [-361, 154],
  ]) {
    line(c, x - 5, y, x + 4, y - 2, '#ce8e54', 5);
    line(c, x - 4, y - 2, x + 1, y - 3, white, 2.1);
  }
}
function boat(c, t) {
  c.save();

  for (let j = 0; j < 14; j++) {
    const y = 18 + rand() * 19,
      x = wiggle(53) + 6 * cos(3 * t + j * 0.3);
    line(c, x, y, x + rand() * 15 + 4, y, '#fff1ad92', rand() * 2.4 + 0.5);
  }
  c.rotate(0.035 + sin(t * 3.8) * 0.072);
  path(c, 'M-45 0Q-6 3 41-2L31 13Q5 16-31 14Z', '#e8a255', cliff, 2.5);
  path(c, 'M-35 5L35 4', null, white, 3);
  path(c, 'M-3 0Q-5-47-3-77', null, cliff, 3.2);
  path(c, 'M-8-65Q-16-34-41-7L-8-6Z M1-71Q9-37 42-9Q10-8 1-4Z', white, seaInk, 2.3);
  path(c, 'M-11-44L-26-12 M9-31L11-9L25-12', null, '#ffdc8c', 2.6);
  path(c, 'M-4-77l-24 4 24 10Z', '#e95138', roof, 1.6);
  line(c, -40, -4, -11, -60, '#347c88aa', 1);
  line(c, 5, -73, 37, -12, '#347c887d', 1);
  line(c, -42, 3, 45, 1, '#a670454a', 1);
  c.restore();
}
function surf(ctx, t) {
  for (let i = 0; i < 54; i++) {
    const x = wiggle(1188) + 10 * sin(t * 1.9 + i),
      y = rand() * (sandLine(x) + 69) - 79 + 2 * sin(i + t * 2);
    line(ctx, x, y, x + rand() * 22 + 4, y + wiggle(3), '#ffffedc9', rand() * 2 + 1);
  }
  for (let layer = 0; layer < 3; layer++) {
    const y = (u) =>
      sandLine(u) * [0.22, 0.68, 1][layer] -
      [53, 18, 0][layer] +
      sin(0.044 * u - 2.7 * t + layer) * 3 +
      sin(t * 2 + u * 0.02) * 4 +
      sin(u * 0.16 + t * 2) * 1.4;
    for (let x = -547; x < 524;) {
      const n = 15 + rand() * 29;
      if (layer === 2 || rand() > 0.37) {
        const y0 = y(x),
          y1 = y(x + n);
        ctx.beginPath();
        ctx.moveTo(x, y0);
        ctx.quadraticCurveTo(x + n * 0.45, y0 + wiggle(9), x + n, y1);
        ctx.lineWidth = layer === 2 ? 4.6 : 1.3 + layer;
        ctx.strokeStyle = layer === 2 ? '#fffef8' : '#fffef2dd';
        ctx.stroke();
      }
      if (layer === 2) {
        for (let i = 0; i < 4; i++) {
          const xx = x + rand() * n;
          line(ctx, xx, y(xx) + wiggle(13), xx + rand() * 7, y(xx) + wiggle(8), '#fffdf4af', rand() * 2 + 1);
        }
      }
      x += n;
    }
  }
}
export function prepareShore() {
  if (!plate) {
    water = sketchPlate(1560, 710, 780, 188, 1, ocean);
    hills = sketchPlate(1250, 120, 625, 190, 1.5, cape);
    plate = sketchPlate(1560, 392, 780, 0, 1.5, coast);
    tower = sketchPlate(302, 244, 432, 214, 2, lighthouse);
  }
}
// 近岸和啾啾使用相同的世界坐标，只有远处的水面随视角改变纵深。
export function drawShore(ctx, t, mobile, home, footY, groundZoom) {
  prepareShore();
  const far = 1 - home;
  ctx.save();
  ctx.lineJoin = ctx.lineCap = 'round';
  const horizon = -90 + 35 * home;

  const span = (mobile ? 0.553 : 0.698) * (1 - 0.18 * home);
  const width = groundZoom * span;
  const height = groundZoom * (1 - 0.24 * home);
  const groundY = footY - 106 * height;
  const seaHeight = groundY - horizon;
  // 岸边保留手绘的不规则轮廓，海面在地平线和浪边之间铺开。
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-800 * width, -500);
  for (let x = -800; x <= 800; x += 10) ctx.lineTo(x * width, groundY + (sandLine(x) + 7) * height);
  ctx.lineTo(800 * width, -500);
  ctx.closePath();
  ctx.clip();
  const waterWidth = span * Math.pow(groundZoom, 0.23);
  const waterHeight = (seaHeight + height * 167) / 600;
  const hillHeight = 0.66 + 0.34 * (1 - 1 / groundZoom);
  ctx.drawImage(hills, -625 * waterWidth, horizon - 98 * hillHeight, 1250 * waterWidth, 120 * hillHeight);
  ctx.drawImage(water, -780 * waterWidth, horizon - 98 * waterHeight, 1560 * waterWidth, 710 * waterHeight);
  // 主观镜头看不到沙滩，独立的波纹沿水面起伏，不随脚印一起贴到近景。
  seed = 240;
  for (let i = 0; i < 75; i++) {
    const u = rand(),
      x = (wiggle(1118) + 9 * sin(t * 1.4 + i)) * waterWidth;
    const y = horizon + waterHeight * (19 + 451 * u + 5 * sin(2.3 * t + 3 * i));
    const len = (7 + rand() * 25) * (0.8 + 0.35 * cos(3 * t + i));
    line(
      ctx,
      x,
      y,
      x + len * waterWidth,
      y + wiggle(2),
      '#fffee7a8',
      (0.9 + u * 2.4) * Math.min(1.1, waterHeight),
    );
  }
  ctx.restore();
  ctx.save();
  ctx.translate(0, groundY);
  ctx.scale(width, height);
  ctx.drawImage(plate, -780, 0, 1560, 392);
  ctx.beginPath();
  ctx.rect(-790, -seaHeight / height, 1580, seaHeight / height + 350);
  ctx.clip();
  seed = 463;
  surf(ctx, t);
  ctx.restore();
  ctx.save();
  ctx.translate(0, groundY);
  ctx.scale(groundZoom, groundZoom);
  tracks(ctx, mobile, home);
  ctx.translate(0, -23 * home);
  ctx.translate((mobile ? -12 : 29) * far + (mobile ? -15 : 11) * home, 18 * far);
  ctx.translate(180, 120);
  ctx.scale(1 - 0.12 * home, 1 - 0.12 * home);
  ctx.translate(-180, -120);
  shell(ctx);
  ctx.restore();

  // 天际线和地面一起收拢，灯塔、帆船各自保持原来的比例。
  const tx = mobile ? -208 - 15 * far : -260 - 42 * far,
    ty = -44 - 34 * far;
  const scale = mobile ? 0.66 + far * 0.025 : 0.8 + far * 0.145;
  ctx.drawImage(tower, tx - 153 * scale, ty - 192 * scale, 302 * scale, 244 * scale);
  ctx.save();
  ctx.translate(
    (mobile ? 207 : 266) + (mobile ? -15 : 15) * far + 15 * cos(t * 0.5),
    -27 - 10 * far + sin(t * 3.8) * 3,
  );
  const k = mobile ? 0.73 : 0.79 + 0.18 * far;
  ctx.scale(k, k);
  boat(ctx, t);
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    const x = -162 + 42 * i + 31 * sin(0.38 * t + i * 0.04) - far * (mobile ? -35 : 16);
    const y = -202 - 24 * sin(i * 1.25) + sin(i + t * 3) * 6 - 10 * sin(t * 0.71) - far * 46;
    const span = (14 - 1.8 * i) * (1 + 0.12 * far);
    const flap = 8 * sin(t * 6.3 + i * 3);
    path(
      ctx,
      `M${x - span} ${y - flap} Q${x - 4} ${y - 7} ${x} ${y + 1}Q${x + 6} ${y - 7} ${x + span} ${y - flap - 4}`,
      null,
      '#52718a',
      2.9,
    );
  }
  ctx.restore();
}
