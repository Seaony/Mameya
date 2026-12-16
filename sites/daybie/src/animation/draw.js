const PI = Math.PI,
  TAU = 2 * PI,
  sin = Math.sin,
  cos = Math.cos;
const ink = '#603623',
  cream = '#fffcf3',
  red = '#e35439',
  gold = '#ffb534',
  brown = '#6b4030';
const sat = (x) => Math.max(0, Math.min(1, x)),
  mix = (a, b, f) => a + (b - a) * f,
  range = (v, a, b) => sat((v - a) / (b - a)),
  ease = (t) => t * t * (3 - 2 * t),
  smooth = (v, a, b) => ease(range(v, a, b));
let c, grain, chalk, prev, post;
function random(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
}
// 纸纹和蜡笔颗粒只生成一次，手绘抖动只改变路径。
function texture(paper) {
  const src = document.createElement('canvas'),
    L = 384;
  src.width = src.height = L;
  const q = src.getContext('2d'),
    rand = random(98968);
  const im = q.createImageData(L, L);
  for (let i = 0; i < im.data.length; i += 4) {
    const white = rand() < (paper ? 0.49 : 0.72),
      r = rand();
    im.data[i] = white ? 255 : 100;
    im.data[i + 1] = white ? 255 : 55;
    im.data[i + 2] = white ? 245 : 28;
    im.data[i + 3] = paper ? 5 + r * r * 42 : 3 + r ** 5 * 80;
  }
  q.putImageData(im, 0, 0);
  q.lineCap = 'round';
  for (let i = 0; i < (paper ? 2600 : 4600); i++) {
    const x = rand() * L,
      y = rand() * L,
      a = paper ? rand() * Math.PI : -0.68 + rand() * 0.3,
      len = paper ? 1 + rand() * 7 : 1 + rand() ** 4 * 15;
    q.strokeStyle = rand() < 0.6 ? '#fffadded' : '#914819';
    q.globalAlpha = rand() * (paper ? 0.11 : 0.22);
    q.lineWidth = 0.3 + rand() * (paper ? 0.78 : 1.55);
    q.beginPath();
    q.moveTo(x, y);
    q.lineTo(x + len * cos(a), y + len * sin(a));
    q.stroke();
  }
  return c.createPattern(src, 'repeat');
}
function start(ctx, postName) {
  post = postName;
  c = ctx;
  c.lineJoin = 'round';
  c.lineCap = 'round';
  if (prev !== ctx) {
    grain = texture(true);
    chalk = texture(false);
    chalk.setTransform({ a: 0.52, b: 0, c: 0, d: 0.52, e: 0, f: 0 });
    prev = ctx;
  }
}
function at(x, y, a, s, fn, sy = s) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(s, sy);
  fn();
  c.restore();
}
function alpha(a, fn) {
  if (a <= 0) return;
  c.save();
  c.globalAlpha *= sat(a);
  fn();
  c.restore();
}
function wobble(d, amp = 1, extra = 0) {
  // 坐标小数位随动画变化，笔触偏移只跟路径指令有关，避免特写中边线跳动。
  const rand = random((d.match(/[MLHVCSQTAZ]/gi)?.length || 1) * 715 + 20292 + extra);
  return new Path2D(
    d.replace(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi, (m) =>
      String(Math.round((Number(m) + (rand() - 0.5) * amp * 2) * 100) / 100),
    ),
  );
}
function paint(d, fill = null, stroke = ink, width = 5, rough = 1) {
  let path = typeof d === 'string' ? wobble(d, Math.min(rough, 0.9)) : d;
  if (fill) {
    c.fillStyle = fill;
    c.fill(path);
    c.fillStyle = chalk;
    c.fill(path);
  }
  if (stroke && width) {
    c.lineWidth = width;
    c.strokeStyle = stroke;
    c.stroke(path);
    if (width >= 2.5 && rough) {
      if (typeof d === 'string') {
        const second = wobble(d, rough * 1.95, 971);
        alpha(0.35, () => {
          c.lineWidth = width * 0.68;
          c.stroke(second);
        });
        alpha(0.22, () => {
          c.lineWidth = width + 1.9;
          c.stroke(second);
        });
      }
      c.strokeStyle = chalk;
      c.lineWidth = width + 1.25;
      c.stroke(path);
      if (width > 4 && typeof d === 'string')
        alpha(0.31, () => {
          c.lineWidth = 1.1;
          c.strokeStyle = stroke;
          c.stroke(wobble(d, rough * 3.7, 42));
        });
    }
  }
}
const line = (d, col = ink, w = 3, r = 1) => paint(d, null, col, w, r);
function oval(x, y, rx, ry, fill, col = null, w = 3, a = 0) {
  const d = new Path2D();
  d.ellipse(x, y, rx, ry, a, 0, TAU);
  paint(d, fill, col, w);
}
function scribble(x, y, w, h, col, seed = 1) {
  const rand = random(seed * 873 + 12);
  c.save();
  c.translate(x, y);
  c.strokeStyle = col;
  for (let i = 0; i < 38; i++) {
    const dy = rand() * h - h / 2,
      px = (rand() - 0.5) * w * Math.sqrt(1 - ((2 * dy) / h) ** 2);
    c.lineWidth = 0.6 + rand() * 2.9;
    c.beginPath();
    c.moveTo(px - w * 0.16, dy + 2);
    c.lineTo(px + rand() * w * 0.32, dy - 3);
    c.stroke();
  }
  c.restore();
}
function heart(x, y, s, a = -0.08) {
  at(x, y, a, s, () =>
    paint('M0 13C-7 8 -24 -4 -14 -12Q-6 -17 0 -8C7 -18 21 -15 16 -4Q13 5 0 13Z', '#e24932', '#c73b28', 1.8),
  );
}
function sparks(x, y, rot, k = 1, color = '#f3ac25') {
  if (k <= 0.02) return;
  at(x, y, rot, k, () => {
    line('M-13 -11L-31 -28M1 -21L-4 -46M-22 5L-44 1', color, 7, 1.5);
    line('M-17 -11L-30 -24M-20 9L-39 5', '#ffdb86', 1);
  });
}
function star(x, y, s, a = 0) {
  at(x, y, a, s, () => paint('M1 -18Q3 -2 15 0Q3 2 0 17Q-1 4 -13 0Q-1 -3 1 -18Z', '#ffce4b', '#ce842c', 2));
}
function pencil(x, y, a, k) {
  at(x, y, a, k, () => {
    paint('M0 0L29 -11L154 -9L153 11L31 9Z', '#ffc249', ink, 4, 1.6);
    line('M28 -9L33 9M35 4L124 6', '#d7782b', 3, 2);
    paint('M129 -10L154 -10L154 11L128 9Z', '#f49077', ink, 3, 1.5);
    paint('M-1 0L12 -4L12 4Z', '#503327', ink, 1.3);
  });
}
function label(txt, x, y, size, col = ink, align = 'center') {
  c.font = '700 ' + size + 'px Daybie, sans-serif';
  c.fillStyle = col;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(txt, x, y);
}
function stamp(x, y, k, txt = '07.18', angle = -0.21) {
  at(x, y, angle, k, () => {
    const col = '#ba432d';
    c.save();
    c.globalAlpha *= 0.89;
    oval(0, 0, 61, 60, null, col, 3.2);
    c.setLineDash([1, 5]);
    oval(0, 0, 55, 55, null, col, 1.6);
    c.setLineDash([]);
    line('M-55 -19L56 -19M-56 19L56 19', col, 2);
    for (let j = -1; j < 2; j++) at(0, j * 13, 0, 1, () => line('M-126 3C-106 -15 -90 15 -61 0', col, 2.5));
    label(post, 0, -34, post.length > 6 ? 11 : 15, col);
    label(txt, 0, 1, 30, col);
    label('Daybie', 0, 34, 17, col);
    c.restore();
  });
}
function envelope(x, y, angle, scale, posted = false, seal = 1) {
  at(x, y, angle, scale, () => {
    paint('M-91 -53 Q-20 -57 89 -54 Q93 3 91 51 Q58 54 -91 53Z', '#ffebbb', ink, 5, 1.6);
    paint('M-86 46L-6 -13L86 47', '#fff2d0', '#d9aa6b', 3);
    paint('M-89 -50Q-36 -54 89 -51Q51 -19 2 10Q-18 3 -89 -50Z', '#fff6db', '#ae7542', 3.4);
    if (posted) stamp(31, -22, 0.43);
    if (seal > 0) heart(0, 6, 1.2 * seal);
  });
}
const torso =
  'M-104 24 C-118 -37 -64 -101 -8 -108 C53 -119 112 -54 106 14 C105 78 61 102 -8 103 C-64 104 -94 82 -104 24Z';
const cap = 'M-50 -14Q-34 -51 14 -46 Q54 -40 53 -8 Q49 6 41 10 Q-4 -7 -50 -14Z';
function feet(y, swing = 0) {
  for (let d of [-1, 1])
    at(d * 30, y, Math.sin(swing + d * 1.3) * 0.28, 1, () => {
      line('M0 -8L0 14M-10 17L0 8L10 16M0 10L-1 22', '#603523', 5);
    });
}
function wing(x, y, angle, w = 36, h = 21) {
  at(
    x,
    y,
    angle,
    w / 36,
    () => {
      paint('M-36 -2 C-31 -25 4 -26 29 -13 Q44 -1 24 13 Q3 23 -18 18 Q-36 13 -36 -2Z', brown, ink, 4);
      line('M-26 0Q-21 -12 -10 -12', '#996042', 2);
    },
    h / 21,
  );
}
function plumage() {
  paint(torso, cream, ink, 6.6, 1.85);
  line('M-89 41Q-69 90 4 89M-68 69L-53 74M61 66Q78 54 87 38', '#f6dfc7', 7);
  line('M-103 12C-119 -57 -38 -135 31 -105M103 -9Q128 95 12 107', '#86482379', 1.55, 2.5);
  line('M-97 -34l-5 -1M-95 -40l-6 -1M97 46l7 2M92 56l5 3M-69 89l-1 4', '#814a30', 2.4);
  line('M-76 57l-4 7M-68 66l-3 6M-60 71l-4 8M-53 77l-3 6M-46 79l-3 8M-37 82l-2 6', '#c4855eae', 1.85);
}
function postbag() {
  paint('M-33 -18Q-31 -28 -21 -28L23 -28Q36 -26 34 -10L32 19Q28 33 11 32L-20 31Q-35 29 -34 14Z', red, ink, 4.8);
  paint('M-16 -11L18 -11L17 10L-16 11Z', '#fff0cf', null);
  line('M-15 -10L0 0L15 -10', '#bd763e', 2);
}
// 芥末黄旅行箱，原点在箱底中央。贴纸压在皮带上。
function suitcase() {
  oval(0, 2, 178, 13, '#a26a3021');
  scribble(0, 2, 240, 14, '#b577441c', 31);
  paint(
    'M-155 -18Q-158 -136 -141 -145Q-6 -151 141 -146Q158 -139 155 -18Q153 -1 138 0L-138 1Q-153 0 -155 -18Z',
    '#f3b23e',
    ink,
    6,
    1.4,
  );
  line('M-142 -19Q0 -10 142 -19', '#e0912e', 10, 1.2);
  line('M-138 -131Q0 -139 138 -132', '#ffd77c', 5, 1.2);
  line('M-153 -111Q0 -117 153 -111', ink, 3.4);
  for (const x of [-88, 66]) {
    paint(`M${x - 10} -148L${x + 10} -148L${x + 10} 1L${x - 10} 1Z`, '#8d5434', ink, 3.4, 0.8);
    line(`M${x - 4} -140L${x - 4} -6`, '#b37a4b', 1.6);
  }
  for (const side of [-1, 1])
    at(0, 0, 0, side, () => {
      paint('M-155 -42Q-156 -2 -128 0L-127 -11Q-144 -12 -145 -42Z', '#7d4a2f', ink, 3, 0.6);
      paint('M-155 -118Q-157 -144 -128 -146L-127 -136Q-145 -134 -146 -118Z', '#7d4a2f', ink, 3, 0.6);
    }, 1);
  at(-92, -60, -0.06, 1, () => {
    paint('M-41 -31L42 -32L43 29L-40 31Z', '#fff5dc', '#9a6a45', 2.6);
    paint('M-33 -24L34 -25L35 21L-32 23Z', '#93c8dc', null);
    paint('M-32 22L-9 -5Q0 -12 9 -5L35 21Z', '#4f7fa6', '#35597a', 2);
    paint('M-14 0L-9 -5Q0 -12 9 -5L14 -1Q7 4 3 -2Q-3 4 -14 0Z', '#fffef6', null);
  });
  at(66, -62, 0.1, 1, () => {
    oval(0, 0, 27, 27, '#fff5dc', '#9a6a45', 2.6);
    paint('M0 -19L-12 -3L-6 -3L-15 10L15 10L6 -3L12 -3Z', '#4e9a57', '#2f6b3c', 2);
    line('M0 10L0 17', '#7a4a2f', 3.5);
  });
}
function hat() {
  paint(cap, red, ink, 5.6, 1.35);
  paint('M-52 -13Q-28 -29 41 1L37 15Q10 -4 -39 -4Z', '#e86842', ink, 4);
  line('M-30 -33Q-11 -48 10 -41', '#ff9e6e', 4);
  oval(37, 5, 11.8, 12, '#ffce48', ink, 4.5);
  line('M-31 -45L-34 -49M-27 -47L-27 -51', '#944226', 1.6);
}
function bird(opt = {}) {
  const { look = 0, tilt = 0, blink = 0, smile = false, flap = 0, gaze = 0, facing = -1, follow = 0 } = opt;
  at(0, 0, tilt, 1, () => {
    at(
      0,
      0,
      0,
      -facing,
      () => {
        at(84, 53, flap - follow * 0.5, 1, () => {
          paint('M-11 7Q53 -60 59 -31Q63 -17 45 -4Q80 -25 72 -1Q66 18 -6 28Z', brown, ink, 5);
          line('M33 4L50 -6', '#a46d4c', 2);
        });
      },
      1,
    );
    plumage();
    {
      const x = -87 * facing;
      // 转身时背带从肩头滑向另一侧，始终落在邮包后方。
      const packY = 40 + 28 * (1 - facing * facing) + follow * 10;
      const back = 1 - facing * facing;
      const strap = `M${x * 0.78} -86Q${x * 1.04 + follow * 9} ${-16 + 52 * back} ${x + follow * 9} ${packY}`;
      c.save();
      c.clip(new Path2D(torso));
      c.globalAlpha *= smooth(Math.abs(facing), 0.68, 0.97);
      line(strap, '#693520', 16);
      line(strap, red, 9);
      c.restore();
      at(x + follow * 9, packY, facing * 0.16 + follow * 0.44, 1, postbag);
    }
    at(look * 22, -1 + gaze * 12, look * 0.04, 1, () => {
      for (let d of [-1, 1]) {
        const x = d * 37 + look * 10;
        alpha(0.83, () => {
          oval(x + d * 16, 2, 16, 12, '#ffbca0');
          scribble(x + d * 16, 2, 23, 14, '#f588684a', d + 4);
        });
        if (smile) at(x, -18, 0, 1, () => line('M-9 2Q-1 -13 9 1', '#4e281c', 5));
        else if (blink < 0.86) oval(x, -21, 8.3, 9.3 * (1 - blink), '#4d291d');
        else line('M' + (x - 8) + ' -21q8 4 16 0', '#4d291d', 4);
      }
      paint('M-10 -12L0 -18L11 -12L0 -5Z', '#512817', '#4b291b', 2, 0.6);
    });
    at(
      -44 * facing + follow * 4,
      -89 - (1 - facing * facing) * 9 + follow * 9,
      -facing * 0.35 + follow * 0.24,
      1,
      hat,
      1,
    );
  });
}
// 眼睛和腮红沿头部的弧面转入视野，远侧的眼睛稍晚出现。
function glance(turn, blink) {
  const angle = 2.58 - 2.28 * turn;
  const front = smooth(turn, 0.34, 0.66);
  if (!turn) return;
  c.save();
  c.clip(new Path2D(torso));
  for (const side of [-1, 1]) {
    const eye = angle - side * 0.39;
    const cheek = angle - side * 0.57;
    const x = -94 * sin(eye);
    const cx = -97 * sin(cheek);
    const y = -20 - side * 4 * turn;
    alpha(0.84 * smooth(cos(cheek), 0, 0.52), () => {
      oval(cx, y + 23, 16, 12, '#ffbca0');
      scribble(cx, y + 23, 23, 14, '#f588684a', side + 4);
    });
    const visible = smooth(cos(eye), 0, 0.42);
    if (visible)
      at(
        x,
        y,
        0,
        visible,
        () => {
          if (blink < 0.86) oval(0, 0, 8.2, 9.3 * (1 - blink), '#4d291d');
          else line('M-8 0Q0 4 8 0', ink, 3.8);
        },
        1,
      );
  }
  c.restore();
  if (front) {
    const x = -106 * sin(Math.min(angle, PI / 2));
    const side = sin(angle);
    at(x, -12, 0, front, () => {
      paint(`M-10 0L1 -7L${11 - 6 * side} 0L1 7Z`, '#512817', '#4b291b', 2, 0.4);
    });
  }
}

function shoreBird(time, turn, dip, hug, blink) {
  const wind = sin(time * 2.6) + 0.43 * sin(time * 4.2);
  const body = smooth(turn, 0.16, 1);
  const lift = sin(time * 2.05) * 1.45 - 4 * dip;
  oval(0, 118, 96, 10, '#a26a3021');
  scribble(0, 118, 136, 12, '#b577441c', 22);
  feet(97);
  at(0, -lift, -0.023 * dip + 0.013 * sin(time * 1.54), 1, () => {
    wing(97, 21 - 13 * hug, -1.22 + 0.1 * wind, 36, 19);
    plumage();
    line('M-78 -21l-2 7M-72 -19l-2 6M54 57l3 6', '#dab896', 1.5);
    // 背带在肩上滑动，邮包和尾羽跟着身体转动。
    const strap = `M${-57 + 118 * body} ${-84 - 20 * sin(PI * body)}Q${-37 + 119 * body} -31 ${68 + 18 * body} 42`;
    line(strap, ink, 16, 0.5);
    line(strap, red, 9, 0.5);
    line(strap, '#ff9160', 2, 0.45);
    at(51 * body - 4, 65, -0.25 - 0.74 * body + 0.082 * wind, 1, () => {
      paint('M-22 -4Q-2 -13 14 -6C28 -1 36 28 22 30Q12 34 3 17C12 42 -6 45 -13 32Q-22 19 -22 -4Z', brown, ink, 4);
      line('M3 18L-2 6M-14 10L-10 21', '#aa6c4b', 2);
    });
    at(67 + 19 * body, 43 + 4 * hug + wind * 0.7, 0.21 - 0.4 * body + 0.03 * wind, 1.02, postbag);
    at(0, -2 + 7 * dip, -0.06 * turn, 1, () => glance(turn, blink));
    const hatSide = 2 * turn - 1;
    at(
      40 * hatSide + 1.4 * wind,
      -98 + 10 * hatSide ** 2 + 10 * dip + wind,
      0.35 * hatSide + 0.035 * wind,
      1,
      hat,
    );
  });
}

function surface(w, h) {
  c.save();
  c.fillStyle = grain;
  c.fillRect(0, 0, w, h);
  c.restore();
}
export {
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
  shoreBird,
  surface,
  red,
  ink,
  gold,
  mix,
  smooth,
  sat,
  range,
  random,
};
