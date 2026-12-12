// @ts-check
import { defineConfig } from 'astro/config';

// 啾啾倒数日（Daybie）官网：纯静态，单独部署到 daybie.mameya.app。
// 颜色、字体、图标组件直接引用主站（仓库根目录的 src/），两边风格保持一致。
export default defineConfig({
  site: 'https://daybie.mameya.app',
  trailingSlash: 'always',
  build: { format: 'preserve', inlineStylesheets: 'always' },
  i18n: {
    locales: ['en', 'zh', 'ja'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
