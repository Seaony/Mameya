// 从 Daybie 仓库取素材：满版 App 图标生成页面图标、favicon 和苹果触屏图标，再取一只啾啾放在首页。
// 用法：node sites/daybie/scripts/prepare-assets.mjs（Daybie 仓库需要在 ~/code 下）
import sharp from 'sharp';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';

const repo = join(homedir(), 'code/Daybie');
const site = new URL('..', import.meta.url).pathname;
const root = new URL('../../..', import.meta.url).pathname;
mkdirSync(join(site, 'src/assets'), { recursive: true });
mkdirSync(join(site, 'public/fonts'), { recursive: true });

const icon = join(repo, 'iOS/Assets.xcassets/AppIcon.appiconset/Daybie.png');
await sharp(icon).resize(512, 512).png({ compressionLevel: 9 }).toFile(join(site, 'src/assets/icon.png'));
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

// 首页的啾啾：抱着带锁手帐那张，和 App 里隐私政策页同一只
await sharp(join(repo, 'iOS/Art/bird83.webp')).png({ compressionLevel: 9 }).toFile(join(site, 'src/assets/pip.png'));

for (const file of ['inter-latin.woff2', 'LICENSE-Inter.txt']) {
  copyFileSync(join(root, 'public/fonts', file), join(site, 'public/fonts', file));
}
