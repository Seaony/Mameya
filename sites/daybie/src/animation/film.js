import {
  start,
  at,
  alpha,
  paint,
  line,
  oval,
  heart,
  sparks,
  scribble,
  star,
  pencil,
  label,
  stamp,
  envelope,
  suitcase,
  feet,
  wing,
  bird,
  surface,
  shoreBird,
  red,
  ink,
  gold,
  mix,
  smooth,
  range,
  random,
} from './draw.js';
import { drawShore } from './shore.js';

const { cos, sin, PI } = Math;
let c, t, mobile;
const lead = '#765844',
  test = '#a97f59',
  edge = '#81451e';
const face = (time, blink) => Math.max(0, 1 - Math.abs(time - blink) / 0.119);
const arc = (t, a, b) => 4 * range(t, a, b) * (1 - range(t, a, b));
function scratch(x, y, k = 1, r = 0, col = '#be795c') {
  at(x, y, r, k, () => {
    line(
      'M-47 15Q-54 2 -31 -18L-39 17L-11 -19L-20 17L1 -16L-5 17L20 -19L6 15L35 -19L28 13L49 -14L45 8',
      col,
      2.6,
      2.5,
    );
    line('M-48 8L-14 -14L-36 3L15 -15L-31 6L31 -11L-21 10L39 -7L5 11L48 -3', col, 1.6, 2.5);
  });
}
function spiral() {
  line(
    'M-65 5C-18 -57 55 -39 57 -6C61 29 -19 51 -39 19C-60 -18 35 -40 33 -9C30 7 -6 26 -17 8Q-24 -2 9 -9',
    lead,
    2.3,
    2.5,
  );
}
function oldMarks(t) {
  const exit = 1 - smooth(t, 14.18, 15.55);
  if (!exit) return;
  alpha(0.65 * exit, () => {
    at(mobile ? -210 : -298, -170, -0.21, 0.82, () => {
      line('M-58 -16Q-9 -37 20 -17Q49 -2 42 12M22 9L42 16L46 -8', lead, 2.1, 2);
      line('M-21 -29L17 -22M54 26l-4 5M63 27l-2 9', test, 1.1);
    });
    scratch(mobile ? 195 : 265, 136, 0.82, -0.3, '#c28a5c');
    at(mobile ? 176 : 239, -92, 0.21, 0.65, () => {
      line('M-50 0Q-40 21 -15 2Q4 27 24 1Q39 15 55 2M-16 28Q-8 40 2 30', '#60a9b1', 4);
      line('M-12 -11L8 -52L8 -11L-12 -11M9 -41L34 -16L12 -12M-23 -4L29 -6L19 6L-13 4Z', '#397b91', 2);
    });
    at(mobile ? -249 : -325, 148, -0.2, 0.57, spiral);
    for (let j = 0; j < 7; j++) {
      let x = -259 + sin(j * 138) * 36,
        y = 179 + cos(j * 78) * 16;
      line('M' + x + ' ' + y + 'l' + (5 + j * 0.4) + ' -3', lead, 2);
    }
  });
  alpha(exit, () => {
    star(-166, -177, 0.57, t * 0.15);
    star(188, -171, 0.82, -0.2);
    star(215, -146, 0.36, 0.18);
    at(-279, -14, -0.39, 0.6, () => {
      line('M-11 0H10M0 -12V13', '#d96048', 4);
      oval(30, 14, 3, 3, gold);
    });
  });
}
function margins(w, h) {
  const rand = random(82);
  const small = mobile;
  // 只在空白处留下试色、碎屑和涂鸦。
  at(-w * 0.408, -h * 0.34, -0.28, small ? 0.56 : 0.86, () => {
    for (let j = 0; j < 3; j++) {
      const col = ['#e17750', '#ffc144', '#529f9c'][j];
      alpha(0.8, () => {
        scribble(j * 3, j * 23, 75, 16, col + '55', j);
        scratch(j * 7, j * 24, 0.56, -0.13, col);
      });
    }
  });
  at(small ? w * 0.34 : w * 0.372, small ? -h * 0.31 : -h * 0.29, 0.1, small ? 0.63 : 0.94, () => {
    line('M-35 -2L45 -29L11 36L-5 17L-20 27L-17 7Z M-17 7L45 -29L-5 17M-20 27L-11 11', '#6a8c99', 2.3);
    line('M-36 -6L45 -31L34 -12M-8 17L11 33', '#8197a4a6', 1);
    c.save();
    c.setLineDash([5, 8]);
    line('M-25 26C-46 70 -136 9 -85 -9Q-39 -19 -66 17Q-87 50 -143 33', '#739199', 1.75);
    c.restore();
  });
  at(-w * 0.32, h * 0.32, -0.31, small ? 0.68 : 1, () => {
    for (let j = 0; j < 10; j++) {
      const x = rand() * 86,
        y = rand() * 24;
      line('M' + x + ' ' + y + 'l' + (4 + rand() * 3) + ' ' + (1 + rand() * 4), '#b77848', 1.9);
    }
    paint('M-11 8Q-44 27 -62 -5L-41 -21L-37 -13L-28 -16L-18 -3L-9 -4Z', '#ffe2b0', '#975b2e', 2);
    line('M-55 0L-43 -10M-45 8L-34 -6M-32 11L-27 2M-63 -3L-43 -22', '#d45c44', 2.3);
  });
  at(w * 0.384, h * 0.31, -0.37, 0.76, () => {
    line('M-38 -4Q-55 -39 -82 -27Q-95 -5 -40 25Q16 0 -2 -26Q-18 -40 -38 -4M-54 19L-38 30L-16 17', '#e27763', 3, 2);
    scratch(-38, -4, 0.62, -0.35, '#f5aa96');
    line('M1 16L13 25M10 6L30 9M15 -12L28 -18', '#da9026', 3);
  });
}
function board() {
  paint('M-116 54Q-124 -25 -114 -70 Q-44 -88 39 -82 Q85 -84 122 -71 L120 57Z', '#ffc773', edge, 5, 2.1);
  line('M-107 -62Q-58 -76 46 -73M-103 -39L-102 19', '#fff0aa', 4, 1.8);
  line('M-121 33Q-126 -39 -118 -77L-81 -83', '#9854258c', 1.9, 2);
}
function table() {
  for (const d of [-1, 1])
    at(
      d < 0 ? -217 : 132,
      0,
      0,
      d,
      () => {
        paint('M-14 98L14 91L20 199Q13 206 -6 204Z', '#ecaa54', edge, 5.3, 2);
        line('M-6 115L0 188', '#ffdd90', 4, 1.6);
        line('M10 169L13 206L2 209M-9 131L-7 156', '#91552f98', 2.3, 2);
      },
      1,
    );
  paint('M-247 87L163 86L166 111Q100 116 -86 112L-245 116Z', '#e59a4c', edge, 4.5, 2);
  paint('M-215 31Q-47 21 132 29L167 94Q77 101 -59 96L-253 101Z', '#ffd27f', edge, 5, 2.1);
  line('M-256 95L-220 28L-119 25M80 22L136 27L164 79M-185 103L-128 102M40 101L169 94', '#9c5226a3', 2, 2.2);
  line('M-227 89L-123 91M89 86L146 85', '#fff2c0', 5, 2);
  alpha(0.49, () => {
    scribble(106, 54, 43, 16, '#dc894a85', 2);
    line('M80 64L140 59M105 71L131 69M-124 44L-87 40', '#bc722f', 2.1, 2);
  });
}
function ground(x, y, w) {
  alpha(0.65, () => {
    scribble(x, y, w, 17, '#af734225', 12);
    scribble(x + 12, y - 6, w * 0.8, 10, '#75523535', 15);
  });
}
function chair() {
  writingLight();
  ground(-42, 205, 426);
  board();
}
function postbox() {
  ground(0, 209, 216);
  paint('M-71 -90 L68 -87Q77 -10 75 176L-74 179Z', '#d9422a', ink, 6, 1.5);
  line('M-48 -62L-49 40M-43 56L-44 86', '#ff946c', 6, 2);
  line('M66 -62Q78 58 66 112M-75 94L-81 157', '#993621aa', 2.6, 2.2);
  paint('M-87 162 Q-18 153 84 162L88 197Q48 212 -88 200Z', '#d85034', ink, 5);
  line('M-73 171Q2 165 64 171', '#ff9960', 4);
  paint('M-83 -94Q-75 -153 -4 -153Q67 -154 83 -96Z', '#e84b2a', ink, 6);
  line('M-59 -116Q-44 -137 -16 -138', '#ff976c', 6);
  oval(-1, -159, 15, 13, red, ink, 5);
  paint('M-91 -104Q-10 -115 90 -103L91 -79L-92 -80Z', '#f76840', ink, 5.5);
  line('M-79 -97Q-4 -101 67 -96', '#ffbc74', 4);
  paint('M-56 -53L56 -53L57 -8L-56 -6Z', '#ff9562', ink, 4.7);
  paint('M-49 -45L49 -45L49 -15L-49 -15Z', '#843d22', ink, 3, 0);
  at(0, 75, -0.075, 0.38, () => envelope(0, 0, 0, 1));
  line('M-38 112Q-4 119 30 109M-30 120L1 117', '#ffdb80', 3, 2);
}
function glow(x, y, rx, ry, center, edge) {
  at(
    x,
    y,
    0,
    rx,
    () => {
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, center);
      g.addColorStop(0.52, edge);
      g.addColorStop(1, '#ffae4400');
      c.fillStyle = g;
      c.fillRect(-1, -1, 2, 2);
    },
    ry,
  );
}
function writingLight() {
  glow(-56, -6, 434, 345, '#ffab4bda', '#ff944666');
  glow(-108, -18, 227, 199, '#fff6acdf', '#ffcf6f84');
}
// 灯泡先透出暖光，再沿桌面向四周显影。纸纹最后统一覆盖，过渡中不闪白。
function lamplight(width, height) {
  const elapsed = t - startTime;
  const spread = smooth(elapsed, 0, 1.28);
  const veil = c.createRadialGradient(-106, -79, 0, -106, -79, 530);
  for (let i = 0; i <= 8; i++) {
    const distance = i / 8;
    const opacity = 1 - smooth(elapsed, 0.33 + 0.94 * distance, 1.26 + 1.06 * distance);
    veil.addColorStop(distance, `rgba(255,250,240,${opacity})`);
  }
  c.fillStyle = veil;
  c.fillRect(-width / 2 - 1, -height / 2 - 1, width + 2, height + 2);
  alpha(spread * (1 - smooth(elapsed, 0.86, 2.12)), () => {
    const radius = 80 + spread * 225;
    glow(-106 + 55 * spread, -79 + 48 * spread, radius, radius * 0.82, '#ffb34eab', '#ffcb794d');
    glow(-106, -79, 107, 92, '#fffcd3da', '#ffe48258');
  });
}
function lamp() {
  // 留一笔弯曲的灯颈和没涂满的红灯罩。
  at(-202, 55, 0, 1, () => {
    line('M-4 -1C-46 -93 -23 -195 35 -158', ink, 9, 1.3);
    line('M-7 -4C-41 -99 -19 -191 33 -158', '#eea742', 3.6, 2);
    line('M-30 -58Q-44 -146 10 -171', '#92522a97', 1.9, 2);
    paint('M-35 4Q-29 -12 -5 -13Q20 -15 36 5Q-1 12 -35 4Z', '#ed7040', ink, 4.5, 2.1);
    line('M-28 -3Q-12 -12 -1 -9', '#ffcb77', 4, 2);
    at(37, -160, -0.5, 1, () => {
      oval(-1, 32, 15, 15, '#fff8b9', '#e79226', 3);
      paint('M-46 29Q-28 -11 2 -9Q29 -12 46 26Q-1 22 -46 29Z', '#f0683f', ink, 5, 2.1);
      alpha(0.6, () => scribble(-3, 11, 58, 25, '#ffc859ad', 6));
      line('M-33 13Q-13 -14 11 -12M-47 34L4 28L48 29', '#a74d29b0', 2.3, 2);
      line('M-23 11L-14 4M-17 12L-7 4', '#ffe299', 4, 1.9);
      line('M-30 44l-10 12M-8 57l-2 12M21 47l9 13', '#ffac25', 4, 2);
    });
  });
  at(-145, -77, -0.58, 1, () => {
    glow(0, 48, 55, 91, '#fffbd3aa', '#ffed9963');
    glow(0, 108, 108, 97, '#fff9c991', '#ffea995e');
  });
  glow(-148, -79, 78, 71, '#fffdd5a8', '#ffdb6c2d');
  glow(-42, 64, 148, 36, '#fffcbded', '#fff6976a');
}

// 墨迹和笔尖取同一条曲线。换行时只移动笔，不再延长墨迹。
const rows = [
  [5.24, 5.88, 61],
  [6.32, 6.92, 49],
  [7.1, 7.63, 41],
  [7.81, 8.12, 0],
];
function strokePoint(i, u) {
  if (i === 3) {
    const a = 2 * PI * u;
    return [32 - 9 * sin(a) ** 3, 69 + 7 * cos(a) - 3 * cos(2 * a) + cos(3 * a) + 0.6 * cos(4 * a)];
  }
  return [-42 + rows[i][2] * u, 51 + i * 11 + 2.1 * sin(24 * u + i) + 1.2 * cos(46 * u)];
}
function handwriting() {
  let tip = strokePoint(0, 0);
  for (const [i, [from, to]] of rows.entries()) {
    if (t < from) break;
    const fraction = smooth(t, from, to);
    c.beginPath();
    for (let j = 0; j <= Math.ceil(64 * fraction); j++) {
      tip = strokePoint(i, Math.min(j / 64, fraction));
      c.lineTo(...tip);
    }
    c.strokeStyle = i === 3 ? red : '#794a35';
    c.lineWidth = 2.6;
    c.stroke();
    if (i === 3) alpha(smooth(t, 8.03, 8.14), () => heart(32, 69, 0.5));
    else if (t > to && t < rows[i + 1][0]) {
      const ret = smooth(t, to, rows[i + 1][0]);
      const next = strokePoint(i + 1, 0);
      tip = [mix(tip[0], next[0], ret), mix(tip[1], next[1], ret) - sin(PI * ret) * (i === 0 ? 21 : 10)];
    }
  }
  return tip;
}
function point(x, y, a, w, h, dx, dy) {
  return [x + cos(a) * w * dx - sin(a) * h * dy, y + sin(a) * w * dx + cos(a) * h * dy];
}
const parkedPen = [-83, 80, -2.985, 0.54];
function write(tip, hover) {
  const release = smooth(t, 8.13, 8.44);
  const angle = mix(-2.14 - 0.14 * hover + 0.08 * sin(5 * t) + 0.026 * sin(t * 17), parkedPen[2], release);
  const size = mix(0.65, parkedPen[3], release);
  const x = mix(tip[0] - 9 * hover, parkedPen[0], release);
  const y = mix(tip[1] - 17 * hover, parkedPen[1], release) - sin(PI * release) * 26;
  const grip = point(x, y, angle, size, size, 66 - 28 * release, 0);
  alpha(0.26 * smooth(t, 8.32, 8.44), () => line('M-83 85L-165 72', '#975621', 6));
  pencil(x, y, angle, size);
  return [...grip, angle + PI / 2];
}
function seatedFeet(t) {
  for (const side of [-1, 1]) line(`M${side * 30} 79v83`, ink, 5, 0.25);
  feet(162, t * 4.6);
}
function sitting() {
  chair();
  const hover = 1 - smooth(t, 4.52, rows[0][0]);
  const thought = arc(t, 5.85, 6.39);
  const release = smooth(t, 8.13, 8.44);
  const flap = smooth(t, 13, 13.31),
    seal = smooth(t, 13.22, 13.39);
  const press = arc(t, 13.26, 13.52),
    lift = smooth(t, 13.72, 14.13);
  const read = smooth(t, 8.78, 9.36) - smooth(t, 11.82, 12.33);
  const daydream = smooth(t, 9.98, 10.6) - smooth(t, 11.49, 12.07);
  const reread = sin(PI * smooth(t, 9.18, 10.02));
  const sway = read * (2 * sin(4 * t) - 7 * daydream);
  const bob =
    (sin(t * 3.7) * 1.7 +
      press * 6 -
      thought * 4 +
      4 * reread -
      daydream * 7 -
      hover * 5 +
      9 * arc(t, 8.15, 8.8)) *
    (1 - lift);
  at(0, -48 + bob * (1 - lift), 0, 1, () => {
    seatedFeet(t);
    bird({
      look:
        -0.45 +
        0.21 * sin((t - 5.5) * 6) * (1 - release) * (1 - hover) +
        0.42 * thought +
        0.45 * release -
        0.34 * reread +
        0.99 * daydream,
      gaze: 0.64 - 0.44 * hover - 1.05 * thought - 0.37 * lift - 1.4 * daydream,
      tilt:
        -0.06 -
        0.088 * arc(t, 8.18, 8.84) +
        0.025 * sin(t * 3) +
        0.17 * thought +
        0.09 * lift -
        0.15 * daydream -
        0.09 * reread,
      follow: 0.12 * sin(t * 4) + press * 0.22,
      flap: 0.055 * sin(t * 4),
      blink: Math.max(face(t, 4.51), face(t, 6.23), face(t, 8.37), face(t, 9.93), face(t, 11.56), face(t, 12.75)),
      smile: (t > 11.65 && t < 12.01) || (t > 13.35 && t < 13.97),
    });
  });
  table();
  lamp();
  const pack = smooth(t, 12.34, 12.76);
  const slip = smooth(t, 12.76, 13.06);
  const readY = 65 - 50 * read + sway - 40 * pack + 40 * slip;
  const readA = (-0.045 + 0.072 * daydream) * read;
  const pageWidth = 1 - 0.3 * pack,
    pageHeight = 1 + 0.63 * read - 0.35 * pack;
  const sheet = (x, y) => point(0, readY, readA, pageWidth, pageHeight, x, y - 65);
  let tip;
  const page = () =>
    at(
      0,
      readY,
      readA,
      pageWidth,
      () => {
        c.translate(0, -65);
        paint('M-64 40L55 40L74 90L-76 90Z', '#fffdf0', '#8c653e', 3);
        tip = handwriting();
      },
      pageHeight,
    );
  const ey = 65 - 32 * lift,
    ea = -0.085 * lift,
    eh = 0.395 + 0.265 * lift;
  const lip = (x, y) => point(0, ey, ea, 0.66, eh, x, y);
  // 在信纸下沿越过袋口的一刻切换前后遮挡，两边沿用同一张纸的姿势。
  const insert = slip > 0 && slip < 1;
  at(
    0,
    ey,
    ea,
    0.66,
    () => {
      pocket(
        1 - flap,
        0,
        undefined,
        insert
          ? () => {
              c.save();
              c.scale(1 / 0.66, 1 / eh);
              c.translate(0, -ey);
              page();
              c.restore();
            }
          : null,
      );
      if (seal) heart(0, 6, seal * (1.2 + 0.12 * press));
    },
    eh,
  );
  if (!slip) page();
  glow(-47, 52, 119, 63, '#ffdc714d', '#ffc86a14');
  const grip = write(tip ?? parkedPen, hover);
  const free = smooth(t, 8.47, 8.78);
  const left = sheet(-56, 64);
  const right = sheet(58, 55);
  const returnGrip = smooth(t, 13.47, 13.87);
  const foldOver = smooth(t, 12.63, 13.02);
  const [lx, ly] = lip(-74, 3);
  const [rx, ry] = lip(mix(8, 74, returnGrip), mix(-52 + 62 * cos((1 - flap) * PI), 3, returnGrip));
  const leftPin = smooth(t, 12.39, 12.71);
  const gx = mix(grip[0], mix(left[0], lx, leftPin), free);
  const gy = mix(grip[1], mix(left[1], ly, leftPin), free) - 6 * free - 19 * sin(PI * free);
  const ga = mix(grip[2] + 0.43 * release, -1.09 - 0.17 * read + 0.26 * lift, free);
  at(gx, gy, ga, 1, () => {
    wing(-6 + 34 * release * (1 - free) + 14 * free, 0, 0, 31 + 17 * release * (1 - free) - 3 * read, 21);
    alpha(1 - free, () => line('M7 17Q15 12 13 6', '#ad7551', 2, 0.4));
  });
  const farX = mix(right[0], rx, foldOver),
    farY = mix(right[1], ry, foldOver) + 4 * press - 9 * sin(PI * returnGrip);
  const farAngle = 1.04 - 0.65 * read - 0.39 * foldOver + 0.29 * lift;
  wing(farX + 8 * cos(farAngle), farY - 8 * sin(farAngle), PI - farAngle, 29, 18 - 2 * read);
  if (t > 13.29 && t < 14.13) sparks(132, -84, 1.72, arc(t, 13.29, 14.13));
  alpha(daydream, () => {
    // 视线落到草稿里的小帆船，蓝色慢慢洇开。
    at(mobile ? 176 : 239, -92, 0.21, 0.65, () => {
      paint('M-21 -4L26 -6L17 6L-11 4Z', '#f59968', '#457784', 2);
      paint('M-12 -11L8 -52L8 -11Z M12 -41L34 -16L12 -12Z', '#fffbde', '#457784', 2);
      line('M-50 0Q-40 21 -15 2Q4 27 24 1Q39 15 55 2M-16 28Q-8 40 2 30', '#59afb6', 3.5);
      star(52, -45, 0.82);
      star(69, -27, 0.5);
    });
    for (let j = 0; j < 3; j++)
      alpha(smooth(t, 10 + j * 0.112, 10.36 + j * 0.112), () =>
        oval(119 + j * (mobile ? 15 : 24), -63 - j * 8, 3 + 2 * j, 3 + 2 * j, '#fffdf7', '#bb8854', 1.5),
      );
  });
}
// 相机和信共用同一条轨迹。进投信口时只放大筒壁，里面的空间透过开口可见。
function walk(camera, zoom) {
  const turn = smooth(t, 14.15, 14.65);
  const a = range(t, 14.58, 15.24),
    b = range(t, 15.59, 16.1);
  const first = 4 * a * (1 - a),
    second = 4 * b * (1 - b);
  const gather = sin(PI * smooth(t, 14.16, 14.58)) + 0.63 * sin(PI * smooth(t, 15.41, 15.59));
  const squash = sin(PI * smooth(t, 15.24, 15.45)) + sin(PI * smooth(t, 16.1, 16.37));
  const spring = first + 0.72 * second;
  const reach = smooth(t, 16.28, 17.33);
  const stride = 308 * a + 176 * b;
  const x = stride + 29 * reach;
  // 脚掌落地后固定在地面上，身体围绕脚踝缓冲。第一跳提前收脚让出桌沿。
  const footY = mix(136, 205, a) - 177 * first - 85 * second;
  const tuck = smooth(t, 14.51, 14.76);
  const squashY = 1 - 0.085 * squash - 0.054 * gather + 0.025 * spring;
  const y = footY - (184 - 60 * tuck) * squashY - 28 * reach + 14 * spring;
  const tail = sin((t - 14.58) * 8) * spring * 0.74 + 0.34 * squash + 0.12 * sin(t * 4) * (1 - turn);
  const rise = smooth(t, 16.51, 17.34);
  const align = smooth(t, 16.68, 17.31);
  const stampSlot = 694;
  const ex = mix(x + 48 * turn, stampSlot, reach);
  const ey = mix(y + 81 - 30 * turn + 6 * first, -30, rise);
  const letterAngle = (-0.085 - 0.145 * turn - 0.12 * spring + 0.068 * squash) * (1 - align);
  const thickness = mix(0.66, 0.16, align);
  const breadth = mix(0.66, 0.54, align);
  const desk = 1 - smooth(t, 14.88, 15.77);
  at(-camera * zoom, 30 * (zoom - 1), 0, zoom, () => {
    alpha(desk, () => {
      oldMarks(t);
      chair();
    });
    alpha(smooth(t, 14.46, 15.32), () => at(stampSlot, 0, 0, 1.18, postbox, 1));
    if (t > 14.61) {
      alpha(1 - smooth(t, 15.84, 16.57), () => {
        c.save();
        c.setLineDash([6, 13]);
        c.beginPath();
        c.moveTo(128, 47);
        const line1 = smooth(t, 14.86, 15.48);
        for (let n = 1; n <= 28 * line1; n++) {
          const f = n / 28;
          c.lineTo(128 + 185 * f, 47 + 135 * f - 87 * sin(f * PI));
        }
        const line2 = smooth(t, 15.59, 16.18);
        for (let n = 1; n <= 24 * line2; n++) {
          const f = n / 24;
          c.lineTo(313 + 171 * f, 182 - 55 * sin(f * PI));
        }
        c.strokeStyle = '#935334b5';
        c.lineWidth = 3;
        c.stroke();
        c.restore();
      });
      alpha(smooth(t, 14.72, 15.08), () => ground(stride, 205, 158 - 89 * spring));
      if (first > 0.04) star(234, -78, 0.85 * first, -first * 0.53);
      if (squash > 0.01) sparks(x - 88, 183, -0.48, squash * 0.62);
    }
    // 两脚在空中交错，伸手投递时向前倾身但脚趾不跟着滑。
    for (const side of [-1, 1]) {
      const fx = side * 30 - 29 * reach + side * 12 * spring - 6 * spring;
      const fy = footY - y - 22 - 8 * spring * (1 - side);
      const angle = sin(t * 4.6 + side * 1.3) * 0.28 * (1 - tuck) + spring * (0.17 - side * 0.36);
      at(x + fx, y + fy, 0, 1, () => {
        line(`M${side * 30 - fx} ${72 - fy}Q${12 * reach - 6 * spring} -12 0 3`, ink, 5, 0.28);
        at(0, 0, angle, 1, () => line('M0 -2L0 14M-10 17L0 8L10 16M0 10L-1 22', ink, 5, 0.25));
      });
    }
    at(
      x,
      y,
      0,
      1 + 0.048 * squash + 0.035 * gather,
      () => {
        bird({
          look: turn * 0.91,
          facing: mix(-1, 1, turn),
          tilt: mix(0.03 + 0.025 * sin(t * 3), -0.11, turn) - 0.105 * reach - 0.1 * spring + 0.07 * squash,
          gaze: 0.27 - 0.81 * reach - 0.4 * spring + 0.19 * squash,
          blink: Math.max(face(t, 14.31), face(t, 15.32), face(t, 16.19)),
          smile: t > 14.77 && t < 15.12,
          follow: tail,
          flap: mix(0.055 * sin(t * 4), 0.08 * sin(t * 6), turn) + spring * 0.35,
        });
      },
      squashY,
    );
    alpha(desk, () => {
      table();
      lamp();
      line('M-83 85L-165 72', '#97562142', 6);
      pencil(...parkedPen);
    });
    alpha(smooth(t, 15.38, 15.92) * 0.66, () => {
      scratch(856, 182, 0.7, -0.2, '#d87948');
      line('M426 -100Q468 -144 528 -130M502 -147L530 -128L503 -117', lead, 2);
      star(816, -109, 0.64);
    });
  });
  return { ex, ey, letterAngle, thickness, breadth, x, y, turn, reach };
}

// 只在折角压几笔色，墙面和底板共用网页的纸白。
function inside() {
  const open = smooth(t, 23.02, 24.37);
  const lift = smooth(t, 24.52, 25.89);
  const land = smooth(t, 18.18, 19.89);
  const fade = 1 - smooth(t, 24.17, 25.57);
  if (!fade) return;
  at(0, 18 * land + 45 * lift, 0, (mobile ? 0.89 : 1) * (1.11 - 0.11 * land + 0.12 * lift), () => {
    alpha(fade, () => {
      // 门沿向上滑开，铅笔勾的导轨最后留在两侧。
      alpha(1 - open, () =>
        at(0, -122 * open, 0, 1, () => {
          line('M-252 -91 Q-243 -203 -91 -224 Q147 -256 232 -141 L248 -103', '#a7603f', 4, 2);
          line('M-240 -116 Q-208 -201 -93 -217 M72 -225 Q177 -213 221 -150', '#e87c4d', 6, 2);
          line('M-214 -154 Q-167 -214 -87 -211 M58 -230 Q168 -228 196 -187', '#bc77557a', 2, 3);
          paint('M-100 -164Q5 -169 99 -162L94 -147L-94 -145Z', '#d8784f', '#985236', 3, 2);
          line('M-87 -157L77 -156', '#a04e33', 4, 1.6);
          for (const d of [-1, 1]) oval(d * 132, -154, 4, 4, '#cf7652');
        }),
      );
      for (const d of [-1, 1]) {
        at(
          d * 248,
          0,
          0,
          d,
          () => {
            const side = d * 9;
            alpha(0.86, () => {
              at(19, -35 + side, -1.43, 0.95, () => scribble(0, 0, 199, 56, '#f3a9619e', 12 + d));
              at(24, -9, -1.28, 0.86, () => scratch(0, 0, 1.27, 0.03, '#e4895d'));
              at(61, 51 + side, 0.81, 1, () => scribble(0, 0, 143, 38, '#e795509a', 32 + d));
            });
            line('M-3 -112 Q4 -63 1 8 L122 153', '#9e5d41', 4, 2);
            line('M4 -131L9 -9 M32 36L117 145M22 -10L68 -91', '#aa654488', 2.3, 2.5);
            line('M17 -120L68 -175M35 -114L54 -139 M1 7L-78 5', '#c27750', 3.2, 1.8);
            line('M30 0L57 -35M42 1L88 -70M110 123L132 142', '#d97a4c', 2.3, 2);
            oval(24, -74 + side, 7, 9, '#ffe4aa', '#a85938', 2, 0.22);
            line(`M21 ${-70 + side}l6 -9`, '#9e5a38', 2);
          },
          1,
        );
      }
      line('M-263 8Q-155 1 9 7M37 5L255 9M-227 22L-196 24M185 27L215 24', '#ad79558f', 2.6, 2);
      line('M-145 18L-186 73M-219 121L-270 201M152 21L204 81M247 156L275 186', '#c78d60ac', 2.6, 2);
      line('M-308 171Q-197 160 -106 168 M45 162L269 158M-112 199L182 201', '#bf844f73', 2, 2.4);
      scribble(-103, 140, 321, 54, '#f7b45460', 29);
      scribble(109, 129, 274, 46, '#f4a55456', 88);
    });
  });
}
const restingY = 78;
function paperShadow(x, amount) {
  alpha(amount, () => {
    oval(x + 5, restingY + 60, 173, 18, '#af632320', null, 0, -0.055);
    scribble(x, restingY + 61, 290, 23, '#ad633537', 33);
  });
}

function followLetter(w, h) {
  const push = smooth(t, 16.35, 18.58);
  const zoom = 1 + push * push * 3.21;
  const camera =
    42 * (smooth(t, 14.55, 15.35) - smooth(t, 15.36, 16.24)) -
    42 * (1 - smooth(t, 14.15, 15.3)) +
    310 * smooth(t, 14.59, 15.47) +
    279 * smooth(t, 15.26, 16.32) +
    105 * smooth(t, 16.44, 18.05);
  const slotX = (694 - camera) * zoom;
  const slotY = -30;
  const cross = smooth(t, 17.37, 18.73);
  // 镜头靠近投信口，窗口边缘沿视线向外移出画面。
  const aperture = 56 * zoom + cross * cross * w * 1.3,
    slotH = 15 * zoom + cross * cross * h * 1.3;
  const fade = smooth(t, 17.65, 18.18);
  c.save();
  const exterior = t < 18.73 ? walk(camera, zoom) : null;
  if (fade && exterior) {
    c.globalCompositeOperation = 'destination-out';
    c.globalAlpha = fade;
    c.fillStyle = ink;
    c.fillRect(-w, -h, 2 * w, 2 * h);
  }
  c.restore();
  c.save();
  const opening = new Path2D();
  opening.roundRect(
    slotX - aperture,
    slotY - slotH,
    aperture * 2,
    slotH * 2,
    Math.min(slotH, zoom * (1 + 28 * cross)),
  );
  c.clip(opening);
  if (t < 17.38) {
    c.fillStyle = '#7d422a';
    c.fillRect(slotX - aperture, slotY - slotH, 2 * aperture, 2 * slotH);
  } else {
    c.clearRect(-w, -h, w * 2, h * 2);
    const enter = smooth(t, 17.7, 18.43);
    at(0, -30 * (1 - enter), 0, 0.74 + 0.26 * enter, inside, 0.12 + 0.88 * enter);
    alpha(1 - smooth(t, 17.38, 18.12), () => {
      c.fillStyle = '#7d422a';
      c.fillRect(-w, -h, w * 2, h * 2);
    });
  }
  c.restore();
  if (exterior) {
    c.save();
    c.globalAlpha *= 1 - fade;
    c.strokeStyle = ink;
    c.lineWidth = zoom * 3.3;
    c.stroke(opening);
    c.restore();
  }
  letterFlight(exterior, camera, zoom, fade);
}

function letterFlight(pose, camera, zoom, fade) {
  const fall = range(t, 18.46, 19.85),
    settle = arc(t, 19.85, 20.14);

  const shake = arc(t, 20.38, 20.66);
  const bank = sin(fall * PI);
  let x = 47 * sin(fall * PI * 2) * bank,
    y = -30 + (restingY + 30) * fall * fall - 10 * settle + 6 * shake;
  let a = -0.08 * fall + 0.21 * bank * sin(fall * 8) - 0.021 * settle;
  let sx = 1.47 + 0.61 * fall + 0.05 * settle;
  let sy = 0.22 + smooth(t, 18.17, 19.32) * 1.24 - 0.21 * fall * fall;

  if (pose) {
    const handoff = smooth(t, 17.37, 18.46);
    x += mix((pose.ex - camera) * zoom, 0, handoff);
    y += mix((pose.ey + 30) * zoom, 0, handoff);
    a += pose.letterAngle;
    sx = mix(pose.breadth * zoom, sx, handoff);
    sy = mix(pose.thickness * zoom, sy, handoff);
  }
  if (t >= 23.75) return receive(x, y, a, sx, sy);
  paperShadow(x, smooth(t, 18.6, 19.85));
  const mark = smooth(t, 20.43, 20.49);
  const f = smooth(t, 20.95, 22.43);
  const day = Math.round(91 * (1 - f));
  const d = new Date(Date.UTC(2027, 3, 18) + (91 - day) * 864e5);
  const date = [d.getUTCMonth() + 1, d.getUTCDate()].map((n) => String(n).padStart(2, '0')).join('.');
  at(
    x,
    y,
    a,
    sx,
    () => {
      pocket(0, mark, date);
      heart(0, 6, 1.2);
    },
    sy,
  );
  if (pose) {
    const { x: bx, y: by, turn, reach } = pose;
    const release = smooth(t, 17.4, 18.04);
    const withdraw = smooth(t, 16.34, 16.97);
    // 用最终画出的信封反算握点，包含缩放、旋转和插进投信口的透视。
    const corner = (side, dy) =>
      point(x / zoom + camera, (y + 30) / zoom - 30, a, sx / zoom, sy / zoom, side * 74, dy);
    const [lx, ly] = corner(-1, 3 - 40 * sin(PI * reach));
    const [rx, ry] = corner(1, 3);
    at(-camera * zoom, 30 * (zoom - 1), 0, zoom, () => {
      c.globalAlpha *= 1 - fade;
      const farX = mix(rx, bx + 39, withdraw) - 8 * sin(PI * withdraw),
        farY = mix(ry, by + 60, withdraw) + 33 * sin(PI * withdraw);
      const farAngle = mix(-0.94, -0.34, turn) - 0.32 * withdraw + 0.23 * sin(PI * withdraw);
      wing(farX + 8 * cos(farAngle), farY + 8 * sin(farAngle), farAngle + PI, 29, 18);
      const gx = mix(lx, bx + 76, release),
        gy = mix(ly - 6 + turn * 6, by + 11, release);
      const dx = gx - bx - 53,
        dy = gy - by + 11;
      const span = 31 + reach * (1 - release) * Math.max(0, Math.hypot(dx, dy) / 2 - 14);
      const angle = mix(-0.83, -0.63, turn) - 0.31 * reach + 0.16 * release;
      wing(
        gx + (8 - (span - 14 + 8) * turn) * cos(angle),
        gy + (8 - (span - 14 + 8) * turn) * sin(angle),
        angle,
        span,
        21,
      );
    });
  }
  if (t > 19.92 && t < 20.86) {
    const down = smooth(t, 19.92, 20.44) - smooth(t, 20.47, 20.83);
    const [stampX, stampY] = point(x, y, a, sx, sy, 31, -22);
    at(stampX, mix(-viewH - 240, stampY, down), a - 0.08 * (1 - down), 1, () => {
      paint(
        'M-67 -25Q-72 -55 -44 -60Q-9 -83 -24 -107C-82 -147 -4 -203 37 -159Q59 -129 26 -106Q7 -71 53 -54Q76 -48 70 -23Z',
        '#c37238',
        ink,
        5,
      );
      line('M-40 -127Q-48 -145 -12 -159M-43 -43Q-8 -74 0 -102', '#ffd097', 5);
      paint('M-77 -31H77V-3Q5 7 -77 -4Z', '#d74d32', ink, 4);
      line('M-71 -8Q1 0 72 -8', '#893426', 6);
    });
  }
  if (shake > 0.04) sparks(145, -42, 1.56, shake);
  const show = smooth(t, 20.62, 20.95) * (1 - smooth(t, 23.07, 23.64));
  alpha(show, () => {
    label(
      day === 1 ? copy.oneDay : day ? copy.days.replace('{n}', day) : copy.today,
      0,
      -75,
      mobile ? 49 : 43,
      '#733a23',
    );
    line('M-94 -39Q-24 -45 92 -41', '#efb65e', 5);
    line('M-58 -34L68 -38', '#ee805e83', 2.5, 2);
    star(-168, -109, 0.71, -0.12);
    star(161, -55, 0.51, 0.2);
  });
}
// 封口绕同一条折痕掀起。信纸夹在袋底和前片之间。
function pocket(flap, mark = 0, date, insert) {
  const projection = cos(flap * PI);
  paint('M-91 -53Q-20 -57 89 -54Q93 3 91 51Q58 54 -91 53Z', '#f6c988', ink, 4, 0.55);
  const lid = () =>
    at(
      0,
      -52,
      0,
      1,
      () => {
        const flapPath = 'M-90 0Q-36 -3 89 0Q51 33 2 62Q-18 55 -90 0Z';
        paint(flapPath, projection < 0 ? '#ffe6b7' : '#fff6db', '#ae7542', 2.4, 0.38);
        c.clip(new Path2D(flapPath));
        if (projection > 0) alpha(mark, () => stamp(31, 30, 0.43, date));
      },
      projection,
    );
  if (projection < 0) lid();
  if (insert) insert();
  paint('M-91 -52L1 9L90 -53L91 51Q58 54 -91 53Z', '#ffebbb', ink, 3.6, 0.45);
  paint('M-87 47L-5 -11L86 47', '#fff2d0', '#d9aa6b', 2.3, 0.4);
  if (projection >= 0) lid();
  alpha(mark, () => {
    c.save();
    c.clip(new Path2D('M-89 -52L1 10L90 -53L91 51H-91Z'));
    stamp(31, -22, 0.43, date);
    c.restore();
  });
}

function paperText() {
  paint('M-94 -65Q-31 -69 94 -64L96 64Q19 67 -94 63Z', '#fff9e9', '#875231', 2.1, 0.48);
  alpha(0.68, () => {
    c.fillStyle = '#fff8ed';
    c.fill(new Path2D('M-93 -64Q-30 -68 93 -63L95 63Q19 66 -93 62Z'));
  });
  line('M-88 4Q-12 2 90 3', '#e8d0a5', 0.6, 0.25);
  line('M-88 6L91 5', '#fffef6', 1);

  label(copy.hello, -66, -40, 12, '#935937', 'left');
  label(copy.headingLine, -66, -13, 14.5, ink, 'left');
  label(copy.sea, -66, 18, 16, '#ae4028', 'left');
  line('M-62 32Q-49 28 -20 31', '#eeb642', 1.5, 0.3);
  line('M25 36q6 5 12 0q7 5 14 0M41 33l6 -15l0 14Z', '#5b9b9f', 1.3, 0.3);
  heart(56, 39, 0.34);
}
// 翅尖保留圆弧，末端分成几束长短不一的蜡笔笔触。
function feather(x, y, tilt, width, length) {
  at(x, y, tilt, width, () => {
    c.translate(-23, -16);
    const l = length / width;
    const outline = `M-3 ${l * 0.76}Q-16 ${l * 0.46} -4 35C-1 -2 24 -12 45 8Q78 32 62 ${l * 0.79}`;
    paint(outline + `Q41 ${l * 0.89} 17 ${l * 0.83}L-3 ${l * 0.76}Z`, '#70402c', null);
    line(outline, ink, 3.5, 0.8);
    const rand = random(379);
    // 顺着翅膀弧度短短地横涂，露出纸纹。
    for (let i = 0; i < 35; i++) {
      const p = i / 35;
      const y = l * (0.75 + 0.25 * p);
      const x = -2 + p * p * 21 + rand() * 10 - 6;
      const end = 60 - p * p * 19 + rand() * 12 - 5;
      alpha(1 - p * p, () =>
        line(`M${x} ${y - 5}Q27 ${y + 5} ${end} ${y - 3}`, i % 3 ? '#70402c' : '#865133', rand() * 3 + 1.6, 0.8),
      );
    }
    line('M8 37Q9 17 22 12M26 12L31 15', '#ad7351', 3, 0.6);
    line('M46 37L51 48M47 44L49 52', '#4d2c22', 1.8, 0.5);
  });
}
function receive(x = 0, y = restingY, a = -0.08, sx = 2.08, sy = 1.25) {
  const u = t - delivery;
  const reach = smooth(t, 23.82, 24.61);
  const assist = smooth(t, 24.4, 25.24);
  const pickup = smooth(t, 24.65, 26.31);
  const touch = smooth(u, 0, 0.37);
  const flap = 0.13 * smooth(u, 0.37, 0.65) + 0.87 * smooth(u, 0.65, 1.38);
  const take = smooth(u, 1.02, 1.55);
  const pull = smooth(u, 1.55, 2.57);
  const drop = smooth(u, 2.05, 3.08);
  const study = smooth(u, 2.45, 3.55);
  const read = sin(PI * smooth(u, 3.57, 5.65));
  const breath = sin(breathTime * 1.94);
  const size = mobile ? 2.63 : 2.84;
  const dim = mobile ? 0.81 : 0.92;
  const level = -29 + 3 * breath + size * 35 * flap;
  const ex = x + pickup * (5 * sin(breathTime * 1.3) - 55 * drop);
  const ey = mix(y, level + size * 68 * pull + (viewH + 95 * size) * drop, pickup);
  const angle = mix(a, -0.041 + 0.009 * breath + 0.087 * flap - 0.21 * drop, pickup) + 0.092 * sin(PI * pickup);
  const k = mix(sx, size, pickup),
    h = mix(sy, size, pickup);
  const onEnvelope = (dx, dy) => point(ex, ey, angle, k, h, dx, dy);
  paperShadow(0, 1 - smooth(t, 24.65, 25.28));

  // 抽信时信纸先沿袋口移动，完全脱离后再举到眼前。
  const scale = mix(0.73 * size, mobile ? 3.31 : 3.72, study);
  const px = mix(5 * sin(breathTime * 1.3), 4 * breath - 8 * read, pull);
  const py = mix(level + size * (1 - 43 * pull), -6 + 3 * breath + 6 * read, study);
  const pa = mix(angle, -0.045 + 0.008 * breath + 0.034 * read, pull) + 0.033 * sin(PI * pull);
  const paper = retreat(px, py, pa, scale, u);
  const shoulder = paper.shoulder;
  const onPaper = (dx, dy) => point(paper.x, paper.y, paper.a, paper.s, paper.s, dx, dy);
  const sheet = () => at(paper.x, paper.y, paper.a, paper.s, paperText);
  const sealY = -52 + 58 * cos(flap * PI);
  if (drop < 1)
    at(
      ex,
      ey,
      angle,
      k,
      () => {
        pocket(flap, 1, '07.18', () => {
          if (!flap || pull === 1) return;
          c.save();
          c.scale(1 / k, 1 / h);
          c.rotate(-angle);
          c.translate(-ex, -ey);
          sheet();
          c.restore();
        });
        if (flap < 0.5) at(0, sealY, 0, 1, () => heart(0, 0, 1.2), cos(PI * flap));
      },
      h,
    );
  paper.drawCase();
  if (pull === 1 && !paper.seated) sheet();

  // 翅尖而非外接矩形的左上角对准握点。
  const hand = mix(dim * (1.45 + 0.36 * study), paper.s * 0.86, shoulder);
  const length = mix(mix(mobile ? 252 : 288, mobile ? 173 : 212, study), 98 * paper.s, smooth(u, 6.84, 7.61));
  const outside = viewH + 160;
  const transfer = smooth(u, 2.01, 2.31);
  const [lx, ly] = onEnvelope(-79, 15 - 58 * smooth(u, 1.79, 2.29));
  const [leftX, leftY] = onPaper(-82 + 35 * shoulder, 50 - 35 * study - 9 * shoulder);
  const [rightX, rightY] = onPaper(85 + study, -40 + 55 * study);
  const [rx, ry] = onEnvelope(mix(78, 2, touch), mix(7, sealY, touch));
  const bank = smooth(u, 6.78, 7.77);
  if (assist && !paper.seated)
    at(
      mix(-395, mix(lx, leftX, transfer), assist),
      mix(outside, mix(ly, leftY, transfer), assist),
      0,
      -1,
      () => {
        feather(
          0,
          0,
          -0.58 - 0.08 * transfer + 2.49 * bank,
          hand * (1 - 0.22 * bank),
          mix(length, 137 * paper.s, bank),
        );
      },
      1,
    );
  if (reach && !paper.seated)
    feather(
      mix(420, mix(rx, rightX, take), reach),
      mix(outside, mix(ry, rightY, take), reach),
      -0.55 - 0.33 * touch + 0.33 * take - 0.82 * shoulder,
      hand,
      length + (touch - take) * 170,
    );
  paper.drawBack();
}
// 信纸降到视野下方后，相机越过帽檐退到啾啾身后。两只翅膀和信始终在身体远侧。
function retreat(px, py, pa, scale, u) {
  const coast = smooth(u, 5.42, 6.94);
  const lower = smooth(u, 5.5, 7.2);
  const wide = smooth(u, 6.96, 10.4);
  const home = smooth(u, 17.4, finished - delivery);
  const seaScale = mix(1.15 - 0.15 * wide, mobile ? 1 : 1.22, home);
  const shoulder = smooth(u, 7.05, 8.25);
  const pullback = Math.pow(4.85 * Math.max(1, viewH / 500), 1 - wide);
  // 沙滩落点沿用原来的推镜；坐上旅行箱后画面要多容下箱子，啾啾放大得少一些。
  const camera = mix(0.83 * seaScale, 1.41, home) * pullback;
  const zoom = camera * mix(1, mobile ? 0.66 : 0.8, home);
  // 相机越过帽子后，脚印、脚尖与影子共用沙滩上的同一落点。
  const pitch = (viewH + 154 * zoom) * (1 - smooth(u, 6.93, 8.48));
  const footY = pitch + 8 * (1 - home) + 118 * camera;
  const by = footY - 118 * zoom;
  alpha(coast, () => at(0, 0, 0, seaScale, () => drawShore(c, u - 0.4, mobile, home, footY / seaScale, pullback)));
  const hug = smooth(u, 12.63, 13.56);
  const dip = smooth(u, 12.33, 12.95) - smooth(u, 13.11, 13.94);
  const turn = smooth(u, 13.63, 14.69);
  const crouch = smooth(u, 15.5, takeoff);
  const blink =
    u < finished - delivery ? Math.max(face(u, 15.23), face(u, 16.95)) : face((u + delivery - finished) % 3.8, 2.71);
  const seated = u >= takeoff;
  // 旅行箱立在啾啾和大海之间，镜头推近时落到定格画面的位置。
  const caseY = footY + mix(-20, 12, home) * zoom;
  const x = mix(px, (-109 + 27 * hug + 5 * turn) * zoom, shoulder);
  const y = mix(py + lower * (viewH + 86), by + (19 - 26 * dip - 2 * hug) * zoom, shoulder);
  const s = mix(scale * (1 - 0.23 * lower), zoom * 0.58, shoulder);
  const a = mix(pa - 0.13 * lower, -0.35 + 0.025 * sin(t * 2) + 0.25 * hug, shoulder);
  return {
    x,
    y,
    s,
    a,
    shoulder,
    seated,
    drawCase() {
      if (u > 7.02) at(0, caseY, 0, zoom, suitcase);
    },
    drawBack() {
      if (u <= 7.02) return;
      if (seated) at(0, caseY, 0, zoom, () => perch(u, hoverTurn, blink));
      else
        at(0, footY, 0, zoom, () => {
          // 起跳前蹲一下，脚掌留在沙上。
          c.scale(1 + 0.05 * crouch, 1 - 0.08 * crouch);
          c.translate(0, -118);
          shoreBird(u, turn, dip, hug, blink);
        });
    },
  };
}
// 起跳时换成正面画法。转身后的侧脸与 look=-1 的正脸位置接近，动起来看不出切换。
const takeoff = 15.85;
// 往后跳上旅行箱坐好，再抬头看海鸥；鼠标靠近时转过来看你。原点在箱底中央。
function perch(u, meet, blink) {
  const jump = range(u, takeoff, takeoff + 0.5);
  const sit = smooth(u, takeoff + 0.42, takeoff + 0.52);
  const stretch = arc(u, takeoff, takeoff + 0.32);
  const land = arc(u, takeoff + 0.45, takeoff + 0.85);
  const settle = smooth(u, takeoff, takeoff + 0.6);
  const up = smooth(u, 17.1, 17.75);
  const breath = sin(u * 2.05) * sit;
  // 起跳点是站在箱前沙上时的身体中心，抛物线最高处略高于座位再落下。
  const y = mix(-98, -236, jump) - 70 * arc(jump, 0, 1) + 1.5 * breath;
  const px = mix(-77, -128, settle),
    py = mix(17, 40, settle) - 0.5 * breath;
  at(0, y + 100, 0, 1, () => {
    c.scale(1 - 0.05 * stretch + 0.07 * land, 1 + 0.07 * stretch - 0.1 * land);
    c.translate(0, -100);
    at(px, py, mix(-0.1, -0.3, settle), mix(0.58, 0.6, settle), paperText);
    bird({
      look: mix(mix(mix(-1, 0, settle), -0.85, up), 0, meet),
      gaze: mix(mix(-0.3 * stretch, -1.5, up), 0, meet),
      tilt: mix(mix(0.03, -0.12, up), 0.03, meet),
      blink,
      flap: 0.06 * sin(u * 2.4) + 0.5 * arc(u, takeoff, takeoff + 0.6),
    });
    wing(mix(-102, -92, settle), mix(52, 36, settle), 2.3, 34, 20);
    if (sit < 0.5) feet(90, u * 9);
    else for (const x of [-36, 32]) at(x, 89, 0, 1, () => line('M-10 5L0 -6L10 5M0 -6L-1 8', '#603523', 5));
  });
}

// 缓存一圈参差的干笔边，只在镜头碰到画幅时留下纸白。
let edgeMask;
function brushEdge(width, height) {
  if (!edgeMask || edgeMask.width !== width) {
    edgeMask = document.createElement('canvas');
    edgeMask.width = width;
    edgeMask.height = height;
    const m = edgeMask.getContext('2d');
    const rand = random(7398);
    const rx = width / 2,
      ry = height / 2;
    m.translate(rx, ry);
    m.lineCap = 'round';
    const core = new Path2D();
    for (let i = 0; i < 1400; i++) {
      const a = (2 * PI * i) / 1400,
        s = sin(a),
        k = cos(a);
      const r = (k ** 6 + s ** 6) ** (-1 / 6);
      const grain = sin(a * 13) * 7 + cos(a * 21) * 5 + rand() * 9;
      const x = (rx - 55 + grain) * k * r,
        y = (ry - 53 + grain) * s * r;
      core.lineTo(x, y);
      const u = rand() * 14 + 4,
        v = rand() * 19;
      m.beginPath();
      m.moveTo(x - s * 29 - k * 2, y + k * 29 - s * 2);
      m.lineTo(x + k * u + s * v, y + s * u - k * v);
      m.globalAlpha = 0.16 + 0.57 * rand();
      m.lineWidth = 1 + 6 * rand();
      m.stroke();
    }
    m.globalAlpha = 1;
    m.fill(core);
  }
  c.save();
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(edgeMask, 0, 0, width, height);
  c.restore();
}

// 画幅沿用写信时的大小，镜头运动只改变画幅内部的构图。
export function filmFrame(w, h) {
  const narrow = w / h < 0.92;
  const unit = Math.min(w / (narrow ? 604 : 1110), h / 681) * (narrow ? 0.4435 : 0.4035);
  return { narrow, unit, width: narrow ? 888 : 1130, height: narrow ? 904 : 764 };
}

let hoverTurn, copy, breathTime, viewH;
export const startTime = 2.45;
export const delivery = 26.6;
export const finished = delivery + 19.4;
export function paintFilm(ctx, frame, time, words, idle = 0, turn = 0) {
  hoverTurn = turn;
  c = ctx;
  t = time;
  copy = words;
  mobile = frame.narrow;
  breathTime = t + idle;
  start(c, words.post);
  const { width, height } = frame;
  viewH = height / 2;
  c.save();
  c.scale(c.canvas.width / width, c.canvas.height / height);
  c.clearRect(0, 0, width, height);
  const deskScale = (mobile ? 0.82 : 0.74) + 0.042 * smooth(t, startTime, 7.3) + 0.025 * smooth(t, 8.5, 9.85);
  const zoom = deskScale / (mobile ? 0.887 : 0.807);
  at(width / 2, viewH, 0, zoom, () => {
    alpha(0.44 * (1 - smooth(t, 14.2, 15.8)), () => margins(mobile ? 740 : 1130, mobile ? 1150 : 764));
    if (t < 14.14) {
      at(42, 0, 0, 1, () => {
        oldMarks(t);
        sitting();
      });
      if (t < startTime + 2.32) lamplight(width / zoom, height / zoom);
    } else if (t < delivery) followLetter(width / 2, viewH);
    else receive();
    const appear = smooth(t, 26.19, 26.58) * (1 - smooth(t, delivery, delivery + 0.29));
    alpha(appear, () => {
      label(words.tap, 0, 223, mobile ? 43 : 31, '#953c25');
      line('M-68 256Q4 249 73 254', '#cd5937', 2);
    });
  });
  if (t >= 14.14) brushEdge(width, height);
  c.restore();
  c.save();
  c.globalCompositeOperation = 'source-atop';
  alpha(0.34, () => surface(c.canvas.width, c.canvas.height));
  c.restore();
}
