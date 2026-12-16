// 首页的视频和封面放在 src/assets/media（由 scripts/prepare-videos.mjs 生成），构建时输出成带哈希的文件名，
// 走 _headers 里 /_astro/* 的一年缓存；重录后文件名跟着变，不会读到旧缓存。
const files = import.meta.glob<string>('./assets/media/*', { query: '?url', import: 'default', eager: true });

export function media(file: string) {
  const url = files[`./assets/media/${file}`];
  if (!url) throw new Error(`找不到首页素材 ${file}，先运行 scripts/prepare-videos.mjs`);
  return url;
}

// AV1 放前面，浏览器解不了就跳到 H.264；codecs 要和 prepare-videos.mjs 的编码一致（Main 档，4.0 级，8 位）
export const AV1 = 'video/mp4; codecs="av01.0.08M.08"';
