import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { Lang } from './content';

const files = import.meta.glob<ImageMetadata>('./assets/media/*/*.webp', { eager: true, import: 'default' });

// 界面截图：原图直接用，另出一张一半宽的给普通屏和手机
export async function shot(lang: Lang, name: string) {
  const src = files[`./assets/media/${lang}/${name}.webp`];
  if (!src) throw new Error(`没有这张截图：${lang}/${name}.webp`);
  const half = await getImage({ src, width: Math.round(src.width / 2), format: 'webp', quality: 88 });
  return { src: src.src, srcset: `${half.src} ${half.attributes.width}w, ${src.src} ${src.width}w`, width: src.width, height: src.height };
}
