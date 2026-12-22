// 两种语言的首页和隐私政策，每条都列出另一种语言的版本（hreflang）
import type { APIRoute } from 'astro';
import { href, langs, locales, type Page } from '../content';

const pages: Page[] = ['home', 'privacy'];

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const body = pages
    .map((page) => {
      const alternates = [
        ...langs.map((l) => `<xhtml:link rel="alternate" hreflang="${locales[l].hreflang}" href="${url(href(l, page))}"/>`),
        `<xhtml:link rel="alternate" hreflang="x-default" href="${url(href('en', page))}"/>`,
      ].join('');
      return langs.map((l) => `<url><loc>${url(href(l, page))}</loc>${alternates}</url>`).join('');
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${body}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
