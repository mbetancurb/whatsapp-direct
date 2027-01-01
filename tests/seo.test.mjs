import test from 'node:test';
import assert from 'node:assert/strict';
import { homeSeo, seoCopy, robotsText, sitemapXml, siteHome } from '../src/lib/seo.ts';
import { locales } from '../src/browser/i18n.ts';

const site = new URL('https://example.com/');

test('SEO: each language has a self-canonical, localized metadata and share preview', () => {
  const es = homeSeo(site, 'es');
  const en = homeSeo(site, 'en');
  assert.equal(es.canonical, 'https://example.com/');
  assert.equal(en.canonical, 'https://example.com/en/');
  assert.equal(es.image, 'https://example.com/social-card.png');
  assert.equal(en.image, 'https://example.com/social-card-en.png');
  assert.match(es.title, /WhatsApp sin guardar/i);
  assert.match(en.title, /WhatsApp messages without saving/i);
  for (const locale of locales) {
    assert.ok(seoCopy[locale].description.length > 80 && seoCopy[locale].description.length < 180);
    assert.notEqual(homeSeo(site, locale).ogLocale, homeSeo(site, locale).alternateOgLocale);
  }
});

test('SEO: both localized pages expose reciprocal hreflang and x-default links', () => {
  const expected = [
    { language: 'es', url: 'https://example.com/' },
    { language: 'en', url: 'https://example.com/en/' },
    { language: 'x-default', url: 'https://example.com/' },
  ];
  assert.deepEqual(homeSeo(site, 'es').alternates, expected);
  assert.deepEqual(homeSeo(site, 'en').alternates, expected);
});

test('SEO: sitemap contains both canonical pages and reciprocal language alternates', () => {
  const sitemap = sitemapXml(site);
  assert.equal((sitemap.match(/<loc>/g) || []).length, 2);
  assert.match(sitemap, /<loc>https:\/\/example\.com\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/example\.com\/en\/<\/loc>/);
  for (const language of ['es', 'en', 'x-default']) {
    assert.equal((sitemap.match(new RegExp(`hreflang="${language}"`, 'g')) || []).length, 2);
  }
  assert.equal(robotsText(site), 'User-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap.xml\n');
});

test('SEO: structured data describes the same website and localized pages without invented reviews', () => {
  for (const locale of locales) {
    const seo = homeSeo(site, locale);
    const graph = seo.structuredData['@graph'];
    const website = graph.find(node => node['@type'] === 'WebSite');
    const app = graph.find(node => node['@type'] === 'WebApplication');
    const page = graph.find(node => node['@type'] === 'WebPage');
    assert.equal(website.name, 'Directo');
    assert.equal(website.url, 'https://example.com/');
    assert.deepEqual(website.inLanguage, locales);
    assert.equal(app.isAccessibleForFree, true);
    assert.equal(app.inLanguage, locale);
    assert.equal(page.inLanguage, locale);
    assert.equal(page.url, seo.canonical);
    assert.equal(page.name, seo.title);
    assert.equal(page.mainEntity['@id'], app['@id']);
    assert.equal(page.isPartOf['@id'], website['@id']);
    assert.ok(!('aggregateRating' in app) && !('review' in app));
  }
});

test('SEO: a missing site URL fails the build instead of publishing a broken canonical', () => {
  assert.throws(() => siteHome(undefined));
});
