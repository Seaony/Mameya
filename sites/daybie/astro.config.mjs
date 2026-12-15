// @ts-check
import { defineConfig } from 'astro/config';

// 啾啾倒数日（Daybie）官网：纯静态，单独部署到 daybie.mameya.app。
export default defineConfig({
  site: 'https://daybie.mameya.app',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  build: { format: 'preserve', inlineStylesheets: 'always' },
  i18n: {
    locales: ['en', 'zh', 'ja'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
