export const siteName = 'Directo';
export const homeTitle = 'Enviar WhatsApp sin guardar el número | Directo';
export const homeDescription = 'Envía un mensaje por WhatsApp sin guardar el número ni agregarlo a tus contactos. Elige el país, pega el teléfono y abre el chat gratis, sin registro.';
export const socialImagePath = '/social-card.png';
export const socialImageAlt = 'Directo. Escribe por WhatsApp sin guardar el número.';

export function siteHome(site: URL | undefined): URL {
  if (!site) throw new Error('Configure the production site URL in astro.config.mjs');
  return new URL('/', site);
}

export function homeSeo(site: URL | undefined) {
  const canonical = siteHome(site).href;
  const image = new URL(socialImagePath, canonical).href;
  const websiteId = `${canonical}#website`;
  const appId = `${canonical}#app`;
  return {
    canonical,
    image,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', '@id': websiteId, name: siteName, alternateName: 'directo.', url: canonical, inLanguage: 'es' },
        { '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: homeTitle, description: homeDescription, inLanguage: 'es', isPartOf: { '@id': websiteId }, mainEntity: { '@id': appId } },
        { '@type': 'WebApplication', '@id': appId, name: siteName, url: canonical, description: homeDescription, image, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', browserRequirements: 'Requiere JavaScript', isAccessibleForFree: true, inLanguage: 'es' },
      ],
    },
  };
}

export function robotsText(site: URL | undefined): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', siteHome(site)).href}\n`;
}

export function sitemapXml(site: URL | undefined): string {
  const url = siteHome(site).href.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}</loc></url>\n</urlset>\n`;
}
