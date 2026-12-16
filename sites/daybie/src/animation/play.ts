import { paintFilm, filmFrame, startTime, delivery, finished } from './film.js';
import { prepareShore } from './shore.js';
import before from '../assets/opening/before.mp3';
import after from '../assets/opening/after.mp3';

const root = document.documentElement;
const intro = document.querySelector<HTMLElement>('#intro')!;
const canvas = document.querySelector<HTMLCanvasElement>('#paper')!;
const ctx = canvas.getContext('2d');
const words = JSON.parse(canvas.dataset.words!);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const seal = document.querySelector<HTMLButtonElement>('#seal')!;
const sound = document.querySelector<HTMLButtonElement>('#sound')!;
// 默认静音，点开声音才下载配乐，不然每次打开都白下七百多 KB。
// 刚开始下载时还跳不到画面的进度，等能跳了再对齐一次。
const track = (src: string) => {
  const audio = Object.assign(new Audio(src), { preload: 'none' });
  audio.addEventListener('timeupdate', () => {
    const at = (performance.now() - since) / 1000;
    const { seekable } = audio;
    if (audio.paused || Math.abs(audio.currentTime - at) < 0.25) return;
    if (seekable.length && seekable.end(seekable.length - 1) >= at) audio.currentTime = at;
  });
  return audio;
};
const tracks = { intro: track(before), letter: track(after) };
let state: 'start' | 'intro' | 'wait' | 'letter' | 'read' = 'start';
let since = 0;
let hiddenAt = 0;
let enabled = false;
let last = -100;
let frame = 0;
let filmTime = startTime;
let idle = 0;
let inView = true;
let near = false;
let turn = 0;
let scene: ReturnType<typeof filmFrame>;
// 看完或跳过开场后记下日期，当天再来直接进首页。
const seenKey = 'daybie-opening';
const today = () => new Date().toDateString();
let seen = false;
try {
  seen = localStorage.getItem(seenKey) === today();
} catch {}

function draw(time: number) {
  filmTime = time;
  paintFilm(ctx, scene, time, words, idle, turn * turn * (3 - 2 * turn));
}

function resize() {
  const w = intro.clientWidth,
    h = intro.clientHeight;
  scene = filmFrame(w, h);
  const { narrow, unit, width, height } = scene;
  const scale = Math.min(3, devicePixelRatio, 1920 / (width * unit));
  canvas.width = Math.round(width * unit * scale);
  canvas.height = Math.round(height * unit * scale);
  canvas.style.width = width * unit + 'px';
  canvas.style.height = height * unit + 'px';
  root.classList.toggle('narrow', narrow);
  const zoom = narrow ? Math.min(w / 394, h / 764) : Math.min(w / 1180, h / 714);
  root.style.setProperty('--z', String(zoom));
  intro.style.setProperty('--unit', unit + 'px');
  draw(filmTime);
}

function updateSoundLabel() {
  sound.setAttribute('aria-pressed', String(enabled));
  sound.setAttribute('aria-label', enabled ? sound.dataset.off! : sound.dataset.on!);
}

function silence() {
  tracks.intro.pause();
  tracks.letter.pause();
}

function syncSound() {
  silence();
  if (!enabled || (state !== 'intro' && state !== 'letter')) return;
  const track = tracks[state];
  track.currentTime = (performance.now() - since) / 1000;
  track.play().catch((error) => {
    if (error.name === 'AbortError') return;
    enabled = false;
    updateSoundLabel();
  });
}

function reveal() {
  cancelAnimationFrame(frame);
  state = 'read';
  seal.hidden = true;
  draw(finished);
  root.classList.remove('opening');
  try {
    localStorage.setItem(seenKey, today());
  } catch {}
  resumeCoast();
}

// 正文出现后只在首屏可见时绘制。用同一条时间线继续海浪和呼吸。
function coast(now: number) {
  if (state !== 'read' || document.hidden || !inView || reduced.matches) return;
  const dt = (now - last) / 1000;
  const target = Number(near);
  if (dt >= (turn === target ? 1 / 16 : 1 / 40) - 0.001) {
    turn = near ? Math.min(1, turn + dt / 0.88) : Math.max(0, turn - dt / 1.03);
    draw(filmTime + dt);
    last = now;
  }
  frame = requestAnimationFrame(coast);
}

function resumeCoast() {
  if (state !== 'read') return;
  cancelAnimationFrame(frame);
  last = performance.now();
  coast(last);
}
intro.addEventListener('pointermove', (e) => {
  if (state !== 'read' || e.pointerType === 'touch' || reduced.matches) return;
  const bounds = canvas.getBoundingClientRect();
  near =
    Math.hypot(e.clientX - bounds.left - bounds.width / 2, e.clientY - bounds.top - bounds.height / 2) <
    200 * scene.unit;
});
intro.addEventListener('pointerleave', () => {
  near = false;
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  if (!inView) near = false;
  resumeCoast();
}).observe(canvas);
reduced.addEventListener('change', () => {
  if (state !== 'read') return;
  if (reduced.matches) {
    turn = 0;
    near = false;
    draw(filmTime);
  }
  resumeCoast();
});

function tick(now: number) {
  if (document.hidden || state === 'read') return;
  const elapsed = Math.max(0, (now - since) / 1000);
  if (state === 'intro' && elapsed >= delivery - startTime) {
    state = 'wait';
    seal.hidden = false;
    requestAnimationFrame(() => prepareShore());
  }
  if (state === 'letter' && elapsed >= finished - delivery) return reveal();

  // 等待期间的呼吸相位也带到拆信动作，避免点击时手和信封跳回原处。
  const gap = state === 'wait' ? 1000 / 15 : 1000 / 60;
  const delta = now - last;
  if (delta >= gap - 0.5) {
    const time = state === 'wait' ? delivery : state === 'letter' ? delivery + elapsed : startTime + elapsed;
    if (state === 'wait') idle = elapsed - (delivery - startTime);
    draw(time);
    // 保留不足一帧的余量，避免在 90 Hz 屏幕上长期退到 45 帧。
    last = delta >= 2 * gap ? now : last + gap;
  }
  frame = requestAnimationFrame(tick);
}

function run(which: 'intro' | 'letter') {
  cancelAnimationFrame(frame);
  state = which;
  since = performance.now();
  hiddenAt = document.hidden ? since : 0;
  last = -100;
  seal.hidden = true;
  if (which === 'intro') {
    idle = 0;
    turn = 0;
    near = false;
    // 页面开了平滑滚动，重播要直接回到顶部
    window.scrollTo({ top: 0, behavior: 'instant' });
    root.classList.add('opening');
  }
  syncSound();
  tick(since);
}

document.querySelector('#skip')!.addEventListener('click', () => {
  silence();
  reveal();
});
seal.onclick = () => run('letter');
sound.onclick = () => {
  enabled = !enabled;
  // 开声音时两段一起下，播到拆信那段不用再等；改 preload 浏览器就会接着加载，不用再调 load()
  for (const audio of Object.values(tracks)) audio.preload = 'auto';
  updateSoundLabel();
  syncSound();
};
document.querySelectorAll('[data-again]').forEach((button) => button.addEventListener('click', () => run('intro')));

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    hiddenAt = performance.now();
    cancelAnimationFrame(frame);
    silence();
  } else if (state === 'read') {
    resumeCoast();
  } else if (state !== 'start') {
    if (hiddenAt) since += performance.now() - hiddenAt;
    syncSound();
    tick(performance.now());
  }
});

// 先确认能绘制，脚本或画布不可用时仍能访问正文和支持邮箱。
if (ctx) {
  root.classList.add('playing');
  if (seen) filmTime = finished;
  resize();
  new ResizeObserver(resize).observe(intro);
  if (!seen) root.classList.add('opening');
  root.classList.remove('loading');
  // 字体按字符范围拆了两份，带上画布要写的字，中日文那份也一起等到
  document.fonts
    .load('700 26px Daybie', 'Daybie' + canvas.dataset.words)
    .catch(() => [])
    .then(() => {
      if (state !== 'start') return;
      if (reduced.matches || seen) reveal();
      else run('intro');
    });
}
