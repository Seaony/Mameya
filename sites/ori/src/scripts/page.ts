// 首页的动效：滚动出现、打字、首屏底纹
export {}; // 标成模块，变量不和别的站点重名

const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => [...root.querySelectorAll<T>(selector)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const nap = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

const reveal = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      reveal.unobserve(entry.target);
    }
  },
  { threshold: 0.1 },
);
$$<Element>('.rv, .map').forEach((el) => reveal.observe(el));

// 输入框里一个字一个字打出来，看得见才打，滚走就停在原处
const box = document.querySelector<HTMLElement>('#type');
if (box && !still) {
  const lines: string[] = JSON.parse(box.dataset.lines!);
  let visible = false;
  let resume = () => {};
  const seen = () => (visible ? Promise.resolve() : new Promise<void>((done) => (resume = done)));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) resume();
  }).observe(box);
  void (async () => {
    for (let i = 0; ; i = (i + 1) % lines.length) {
      await seen();
      box.textContent = '';
      await nap(700);
      for (const ch of lines[i]) {
        await seen();
        box.textContent += ch;
        await nap(ch === '，' ? 420 : 70 + Math.random() * 90);
      }
      await nap(3200);
    }
  })();
}

// 首屏底纹：热力图的小格子排成远山
const canvas = document.querySelector<HTMLCanvasElement>('#sky canvas');
if (canvas) {
  const cx = canvas.getContext('2d')!;
  const SIZE = 13;
  const STEP = SIZE + 4;
  const COLORS = ['#edf2f8', '#e3eefb', '#d3e7fd', '#c3dffd', '#aed5fd'];
  const noise = (x: number, y: number) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };
  const draw = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w) return;
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    cx.scale(dpr, dpr);
    const cols = Math.ceil(w / STEP);
    const rows = Math.ceil(h / STEP);
    const ridge = (x: number, k: number) => {
      const v = Math.abs((x / cols - 0.5) * 2);
      const wave = Math.sin(x * 0.13 + k * 2.1) * 22 + Math.sin(x * 0.29 + k * 5) * 11;
      return h * (0.62 + k * 0.09) - v ** 1.5 * h * (0.42 - k * 0.09) - wave * (0.35 + v);
    };
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const py = y * STEP;
        let level = -1;
        for (let k = 0; k < 4; k++) if (py > ridge(x, k)) level = k;
        const r = noise(x, y);
        if (level < 0 || r < 0.16) continue;
        const top = py - ridge(x, level) < STEP * 1.6;
        const shade = level + (top ? 1 : 0) + (r > 0.86 ? 1 : r < 0.42 ? -1 : 0);
        cx.fillStyle = COLORS[Math.max(0, Math.min(4, shade))];
        cx.beginPath();
        cx.roundRect(x * STEP, py, SIZE, SIZE, 4);
        cx.fill();
      }
    }
  };
  let timer = 0;
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = window.setTimeout(draw, 120);
  });
  draw();
}
