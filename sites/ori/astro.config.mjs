// @ts-check
import { defineConfig } from 'astro/config';

// Ori 官网：纯静态，单独部署到 ori.mameya.app。
export default defineConfig({
  site: 'https://ori.mameya.app',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  build: { format: 'preserve', inlineStylesheets: 'always' },
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
