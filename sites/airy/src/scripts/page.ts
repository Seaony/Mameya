// 首页的全部交互
export {}; // 标成模块，变量不和别的站点重名

const $ = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector)!;
const $$ = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) => [...root.querySelectorAll<T>(selector)];
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, calm ? 0 : ms));

// 把第 i 张截图提到最上面，只淡入新的、旧的留在底下，换图时不会闪白
const tops = new WeakMap<HTMLElement, { at: number; z: number }>();
const show = (stack: HTMLElement, i: number, ms = 260) => {
  const now = tops.get(stack) ?? { at: 0, z: 1 };
  if (now.at === i) return;
  tops.set(stack, { at: i, z: now.z + 1 });
  const img = stack.children[i] as HTMLImageElement;
  img.loading = 'eager';
  img.style.zIndex = String(now.z + 1);
  img.style.visibility = 'visible';
  if (!calm && ms) img.animate([{ opacity: 0 }, { opacity: 1 }], ms);
};

// 第一次滚到时执行一次
const seen = (elements: HTMLElement[], run: (el: HTMLElement) => void, threshold = 0.15) => {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        run(entry.target as HTMLElement);
      }),
    { threshold },
  );
  elements.forEach((el) => observer.observe(el));
};

// 积木滚到时转着落位；鼠标碰到哪块，哪块再转四分之一圈
seen($$('.set, .join'), (el) => el.classList.add('in'));
$$('.b').forEach((block) => {
  let turns = 0;
  block.addEventListener('pointerenter', () => {
    block.style.setProperty('--i', '0');
    block.style.setProperty('--r', String(++turns));
  });
});

// 页头：读过的章节，那块积木就填上颜色
{
  const bar = $('.top');
  const links = $$<HTMLAnchorElement>('.top nav a');
  const update = () => {
    bar.classList.toggle('on', scrollY > 12);
    bar.classList.toggle('go', scrollY > 560);
    let current: HTMLAnchorElement | undefined;
    links.forEach((link) => {
      const y = $(link.hash).getBoundingClientRect().top;
      link.classList.toggle('seen', y < innerHeight * 0.55);
      if (y < innerHeight * 0.4) current = link;
    });
    links.forEach((link) => link.classList.toggle('at', link === current));
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

// 首屏窗口：下面的标签，或者窗口侧栏里的菜单，都能切换
{
  const tour = $('.tour');
  const tabs = $$('.tabs button');
  $$('[data-go]').forEach((button) =>
    button.addEventListener('click', () => {
      const i = Number(button.dataset.go);
      tour.dataset.on = String(i);
      show($('.shot .stack'), i);
      tabs.forEach((tab, k) => tab.setAttribute('aria-selected', String(k === i)));
    }),
  );
}

// 分组前后
{
  const pile = $('.pile');
  const switches = $$('.seg button');
  const heaps = $$('.heaps button');
  const group = (on: boolean) => {
    show($('.stack', pile), Number(on), 420);
    switches.forEach((button, k) => button.setAttribute('aria-pressed', String(k === Number(on))));
    pile.classList.toggle('raw', !on);
    if (!on) delete pile.dataset.g;
  };
  switches.forEach((button, k) => button.addEventListener('click', () => group(k === 1)));
  heaps.forEach((heap) => {
    const focus = () => {
      group(true);
      pile.dataset.g = heap.dataset.g;
      heaps.forEach((other) => other.classList.toggle('at', other === heap));
    };
    ['pointerenter', 'focus', 'click'].forEach((type) => heap.addEventListener(type, focus));
  });
  $('.heaps').addEventListener('pointerleave', () => {
    delete pile.dataset.g;
    heaps.forEach((heap) => heap.classList.remove('at'));
  });
  if (calm) group(true);
  else {
    pile.classList.add('raw');
    switches.forEach((button, k) => button.setAttribute('aria-pressed', String(k === 0)));
  }
  seen([pile], () => wait(900).then(() => group(true)), 0.35);
}

// 提问演示：划选五行、打字提问、追问
{
  const desk = $('.desk');
  const code = $('.sel');
  const chat = $('.chat');
  const steps = $$('.steps button');
  let run = 0;
  const type = (i: number) => {
    show(chat, i, 0);
    if (!calm) chat.children[i].animate([{ clipPath: 'inset(0 98% 0 0)' }, { clipPath: 'inset(0 62% 0 0)' }], { duration: 900, easing: 'steps(13)' });
  };
  const play = async (from: number) => {
    const mine = ++run;
    // 中途又点了别的步骤，这一遍就不再往下演
    const rest = async (ms: number) => {
      await wait(ms);
      if (mine !== run) throw run;
    };
    const step = (i: number) => steps.forEach((button, k) => button.classList.toggle('at', k === i));
    try {
      if (from < 1) {
        step(0);
        desk.classList.add('quiet');
        show(code, 0, 0);
        show(chat, 0, 0);
        await rest(650);
        for (let i = 1; i < 6; i++) {
          show(code, i, 0);
          await rest(120);
        }
        await rest(700);
      }
      show(code, 5, 0);
      if (from < 2) {
        step(1);
        show(chat, 0, 0);
        desk.classList.remove('quiet');
        await rest(800);
        type(1);
        await rest(1400);
        show(chat, 2);
        await rest(2600);
      }
      step(2);
      desk.classList.remove('quiet');
      show(chat, 2);
      await rest(from === 2 ? 700 : 0);
      type(3);
      await rest(1300);
      show(chat, 4);
    } catch (stopped) {
      if (typeof stopped !== 'number') throw stopped;
    }
  };
  steps.forEach((button, i) => button.addEventListener('click', () => play(i)));
  $('.again').addEventListener('click', () => play(0));
  desk.classList.add('quiet');
  steps[0].classList.add('at');
  seen([desk], () => play(0), 0.45);
}

// 项目面板：和 App 里一样，点谁谁就排到第一行
{
  const panel = $('.panel');
  const rows = $$('.row', panel);
  const notes = $$('.now p');
  let order = rows.map((_, i) => i);
  const pick = (i: number) => {
    order = [i, ...rows.map((_, k) => k).filter((k) => k !== i)];
    show($('.stack', panel), i, 160);
    show($('.live .stack'), i);
    rows.forEach((row, k) => row.setAttribute('aria-label', panel.dataset.label!.replace('%', notes[order[k]].dataset.name!)));
    notes.forEach((note, k) => (note.hidden = k !== i));
  };
  rows.forEach((row, k) => row.addEventListener('click', () => pick(order[k])));
}

// 收下改动：能点的三格
{
  const tile = $('.t-stage');
  const stage = $('.stack', tile);
  $('.spot').addEventListener('click', () => {
    show(stage, 1);
    tile.classList.add('done');
    setTimeout(() => {
      show(stage, 0);
      tile.classList.remove('done');
    }, 4200);
  });

  const note = $('.t-note .stack');
  seen(
    [note],
    async () => {
      await wait(700);
      show(note, 1, 0);
      if (!calm) note.children[1].animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 700, easing: EASE });
    },
    0.6,
  );

  // 两张卡片至少选一张：取消唯一选中的那张，就换成另一张
  const sides = $$('.side');
  sides.forEach((side, k) =>
    side.addEventListener('click', () => {
      const on = sides.map((s) => s.getAttribute('aria-pressed') === 'true');
      on[k] = !on[k];
      if (!on[0] && !on[1]) on[1 - k] = true;
      sides.forEach((s, i) => s.setAttribute('aria-pressed', String(on[i])));
      show($('.t-conf .stack'), on[0] && on[1] ? 1 : on[0] ? 0 : 2);
    }),
  );
}

// 配色：整屏换底色，窗口截图等下载好再淡入
{
  const look = $('.look');
  const scene = $('.scene');
  const chips = $$('.pick button');
  const [name, tone] = $$('.pick .name > *');
  let wanted = '';
  chips.forEach((chip) =>
    chip.addEventListener('click', async () => {
      ['--tb', '--tf'].forEach((key) => look.style.setProperty(key, chip.style.getPropertyValue(key)));
      chips.forEach((other) => other.setAttribute('aria-pressed', String(other === chip)));
      name.textContent = chip.getAttribute('aria-label');
      tone.textContent = chip.dataset.tone!;
      const src = (wanted = chip.dataset.src!);
      const old = scene.lastElementChild as HTMLImageElement;
      if (old.getAttribute('src') === src) return;
      const img = old.cloneNode() as HTMLImageElement;
      img.loading = 'eager';
      img.srcset = chip.dataset.srcset!;
      img.src = src;
      await img.decode();
      if (wanted !== src) return;
      scene.append(img);
      if (!calm) await img.animate([{ opacity: 0 }, { opacity: 1 }], 320).finished;
      while (scene.contains(img) && scene.firstElementChild !== img) scene.firstElementChild!.remove();
    }),
  );
}

// 10,001 格：按 47 毫秒的真实速度铺满
{
  const canvas = $<HTMLCanvasElement>('.fast canvas');
  const ctx = canvas.getContext('2d')!;
  const TOTAL = 10001;
  const COLS = 224;
  // 同一个文件夹的格子同色；长短用固定种子算，每次都一样
  const tones: string[] = [];
  for (let folder = 0, seed = 7; tones.length < TOTAL; folder++) {
    seed = (seed * 16807) % 2147483647;
    for (let left = 18 + (seed % 210); left > 0 && tones.length < TOTAL; left--) tones.push(['#1b5cf6', '#8accff', '#4b86ff', '#c3defd'][folder % 4]);
  }
  const draw = (done: number) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < TOTAL; i++) {
      ctx.fillStyle = i >= done ? '#edf2fb' : i === TOTAL - 1 ? '#ffc93c' : tones[i];
      ctx.fillRect((i % COLS) * 10, Math.floor(i / COLS) * 10, 8, 8);
    }
  };
  const fill = async () => {
    draw(0);
    await wait(700);
    const start = performance.now();
    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / 47);
      draw(TOTAL * progress);
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  draw(calm ? TOTAL : 0);
  if (!calm) seen([canvas], fill, 0.6);
  $('.fast .link').addEventListener('click', fill);
}
