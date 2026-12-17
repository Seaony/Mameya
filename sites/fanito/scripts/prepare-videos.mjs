// 用面板实录生成首页的视频：整块面板（首屏）和三段放大切片（功能段），外加各自的首帧海报。
// 用法（在 Mameya 根目录）：node sites/fanito/scripts/prepare-videos.mjs <中文录像> <英文录像>
// 录法见 README：面板要在前台打开（失焦会变成不透明的深色底），按面板窗口的位置和大小区域录屏，得到 800×1606 的 2 倍画面。
// 每段视频出两份：AV1（同画质下体积约为 H.264 的一半，Chrome、Firefox 和 M3 以后的 Safari 用）和 H.264（其余浏览器的后备）。
// 输出到 src/assets/media，构建时 Vite 会加上哈希文件名，可以长期缓存。
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [zh, en] = process.argv.slice(2);
if (!zh || !en) {
  console.error('用法：node sites/fanito/scripts/prepare-videos.mjs <中文录像> <英文录像>');
  process.exit(1);
}
const out = fileURLToPath(new URL('../src/assets/media', import.meta.url));
mkdirSync(out, { recursive: true });

// 切片位置按 800×1606 的面板量出（宽:高:x:y）：风扇转速、温度历史、系统六区块；模式切换条只要静图
const clips = { fans: '776:208:12:96', history: '776:416:12:456', system: '776:456:12:900' };
const presets = '776:136:12:300';

// SVT_LOG=1：AV1 编码器只输出错误，不刷配置信息
const run = (args) =>
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...args], { maxBuffer: 64 << 20, env: { ...process.env, SVT_LOG: '1' } });
// 画质按 VMAF 对齐：首屏 H.264 CRF 18 约 96.8，AV1 CRF 42 约 96.9
const encode = (input, crop, name, crf) => {
  const vf = ['-vf', (crop ? `crop=${crop},` : '') + 'fps=60', '-an', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
  run(['-i', input, ...vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', crf, join(out, `${name}.mp4`)]);
  run(['-i', input, ...vf, '-c:v', 'libsvtav1', '-preset', '4', '-crf', '42', join(out, `${name}-av1.mp4`)]);
};
const poster = (input, at, crop, file) =>
  sharp(run(['-ss', at, '-i', input, '-frames:v', '1', ...(crop ? ['-vf', `crop=${crop}`] : []), '-f', 'image2pipe', '-c:v', 'png', '-']))
    .webp({ quality: 92 })
    .toFile(file);

for (const [lang, input] of [['zh', zh], ['en', en]]) {
  encode(input, null, `panel-${lang}`, '18');
  await poster(input, '0', null, join(out, `panel-${lang}.webp`));
  for (const [name, crop] of Object.entries(clips)) {
    encode(input, crop, `ui-${name}-${lang}`, '19');
    await poster(input, '0', crop, join(out, `ui-${name}-${lang}.webp`));
  }
  await poster(input, '6', presets, join(out, `ui-presets-${lang}.webp`));
}
