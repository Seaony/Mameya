// @ts-check
import { defineConfig } from 'astro/config';

// Airy 官网：纯静态，单独部署到 airy.mameya.app。
export default defineConfig({
  site: 'https://airy.mameya.app',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  build: { format: 'preserve', inlineStylesheets: 'always' },
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
