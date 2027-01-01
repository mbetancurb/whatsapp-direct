import { localePaths, locales, otherLocale, type Locale } from '../browser/i18n.ts';

export const siteName = 'Directo';

export const seoCopy = {
  es: {
    title: 'Enviar WhatsApp sin guardar el número | Directo',
    description: 'Envía un mensaje por WhatsApp sin guardar el número ni agregarlo a tus contactos. Elige el país, pega el teléfono y abre el chat gratis, sin registro.',
    imagePath: '/social-card.png',
    imageAlt: 'Directo. Escribe por WhatsApp sin guardar el número.',
    ogLocale: 'es_CO',
    browserRequirements: 'Requiere JavaScript',
  },
  en: {
    title: 'Send WhatsApp messages without saving a number | Directo',
    description: 'Send a WhatsApp message without saving the phone number or adding a contact. Choose the country, paste the number and open a chat for free, no sign-up.',
    imagePath: '/social-card-en.png',
    imageAlt: 'Directo. Chat on WhatsApp without saving the number.',
    ogLocale: 'en_US',
    browserRequirements: 'Requires JavaScript',
  },
} as const;

export function siteHome(site: URL | undefined, locale: Locale = 'es'): URL {
  if (!site) throw new Error('Configure the production site URL in astro.config.mjs');
  return new URL(localePaths[locale], site);
}

export function languageAlternates(site: URL | undefined) {
  return [
    ...locales.map(language => ({ language, url: siteHome(site, language).href })),
    { language: 'x-default', url: siteHome(site).href },
  ];
}

export function homeSeo(site: URL | undefined, locale: Locale = 'es') {
  const canonical = siteHome(site, locale).href;
  const root = siteHome(site).href;
  const copy = seoCopy[locale];
  const image = new URL(copy.imagePath, canonical).href;
  const websiteId = `${root}#website`;
  const appId = `${canonical}#app`;
  return {
    ...copy,
    canonical,
    image,
    alternateOgLocale: seoCopy[otherLocale(locale)].ogLocale,
    alternates: languageAlternates(site),
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', '@id': websiteId, name: siteName, alternateName: 'directo.', url: root, inLanguage: locales },
        { '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: copy.title, description: copy.description, inLanguage: locale, isPartOf: { '@id': websiteId }, mainEntity: { '@id': appId } },
        { '@type': 'WebApplication', '@id': appId, name: siteName, url: canonical, description: copy.description, image, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', browserRequirements: copy.browserRequirements, isAccessibleForFree: true, inLanguage: locale },
      ],
    },
  };
}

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
