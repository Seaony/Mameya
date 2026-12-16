import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('..', import.meta.url));
const repo = join(site, '../../../Fanito');
const assets = join(repo, 'Fanito/AppIcon.icon/Assets');
const icon = join(assets, 'AppIcon-light.png');
await sharp(join(assets, 'AppIcon-dark.png')).resize(512).png({ compressionLevel: 9 }).toFile(join(site, 'src/assets/icon-dark.png'));
await sharp(icon).resize(180, 180).png({ compressionLevel: 9 }).toFile(join(site, 'public/apple-touch-icon.png'));
// 网站图标切成圆角，浏览器标签页里不是一块方砖
const rounded = (size) =>
  sharp(icon)
    .resize(size, size)
    .composite([{ input: Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * 0.225}" fill="#fff"/></svg>`), blend: 'dest-in' }])
    .png({ compressionLevel: 9 })
    .toBuffer();
writeFileSync(join(site, 'public/favicon.png'), await rounded(96));
const png = await rounded(32);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
writeFileSync(join(site, 'public/favicon.ico'), Buffer.concat([header, png]));

for (const lang of ['en', 'zh']) {
  // 分享图保留风扇读数与温度曲线，避免把整个面板缩得太小。
  const caption = lang === 'zh' ? '在菜单栏看温度，调风扇。' : 'Fan control for your Mac.';
  const background = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="sky" cx="85%" cy="45%" r="69%">
        <stop stop-color="#7875f5"/><stop offset=".5" stop-color="#343866"/><stop offset="1" stop-color="#10111b"/>
      </radialGradient>
      <linearGradient id="line" x2="100%" y2="0">
        <stop stop-color="#41d9ff"/><stop offset=".5" stop-color="#8e83ff"/><stop offset="1" stop-color="#ff7598"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#sky)"/>
    <g font-family="Helvetica Neue, PingFang SC, sans-serif">
      <text x="82" y="337" font-size="106" font-weight="bold" letter-spacing="-4" fill="white">Fanito</text>
      <text x="86" y="409" font-size="39" fill="#d9dced">${caption}</text>
    </g>
    <path d="M88 478 H327" stroke="url(#line)" stroke-linecap="round" stroke-width="7"/>
  </svg>`);
  // 面板截图取自首页视频的首帧封面（prepare-videos.mjs 生成），按面板圆角裁掉上面两个角；下边贴着图片底边，不用圆角
  const [w, h, r] = [476, 553, 25];
  const shot = await sharp(join(site, 'src/assets/media', `panel-${lang}.webp`))
    .resize(w)
    .extract({ left: 0, top: 0, width: w, height: h })
    .composite([{ input: Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h + r}" rx="${r}" fill="#fff"/></svg>`), blend: 'dest-in' }])
    .png()
    .toBuffer();
  await sharp(background).composite([
    { input: await rounded(114), left: 88, top: 91 },
    { input: shot, left: 647, top: 77 },
  ]).png({ compressionLevel: 9 }).toFile(join(site, 'public/og', lang + '.png'));
}
