import { locales } from '../browser/i18n.ts';
import { siteHome, languageAlternates } from '../browser/seo.ts';

export { siteName, seoCopy, siteHome, languageAlternates, homeSeo } from '../browser/seo.ts';

export function robotsText(site: URL | undefined): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', siteHome(site)).href}\n`;
}

const escapeXml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function sitemapXml(site: URL | undefined): string {
  const alternateLinks = languageAlternates(site)
    .map(({ language, url }) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${escapeXml(url)}"/>`)
    .join('\n');
  const pages = locales.map(locale =>
    `  <url>\n    <loc>${escapeXml(siteHome(site, locale).href)}</loc>\n${alternateLinks}\n  </url>`
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages}\n</urlset>\n`;
}
