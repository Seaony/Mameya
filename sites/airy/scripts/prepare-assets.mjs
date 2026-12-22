// 从 Airy 仓库取图标，生成页面图标、favicon 和触屏图标。
// 用法：node sites/airy/scripts/prepare-assets.mjs（Airy 仓库需要在 ~/code 下）
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('..', import.meta.url));
const design = join(homedir(), 'code/Airy/design/app-icon');
const full = join(design, '正式资源/Airy.png');

await sharp(join(design, 'AppIcon-1024.png')).resize(512).png({ compressionLevel: 9 }).toFile(join(site, 'src/assets/icon.png'));
await sharp(full).resize(180, 180).png({ compressionLevel: 9 }).toFile(join(site, 'public/apple-touch-icon.png'));

// 网站图标切成圆角，浏览器标签页里不是一块方砖
const rounded = (size) =>
  sharp(full)
    .resize(size, size)
    .composite([{ input: Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * 0.225}" fill="#fff"/></svg>`), blend: 'dest-in' }])
    .png({ compressionLevel: 9 })
    .toBuffer();
writeFileSync(join(site, 'public/favicon.png'), await rounded(96));

const png = await rounded(32);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
writeFileSync(join(site, 'public/favicon.ico'), Buffer.concat([header, png]));
