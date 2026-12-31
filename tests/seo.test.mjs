import test from 'node:test';
import assert from 'node:assert/strict';
import { homeSeo, homeTitle, homeDescription, robotsText, sitemapXml, siteHome } from '../src/lib/seo.ts';

const site = new URL('https://example.com/');

test('SEO: canonical, title, description and social preview share a single production origin', () => {
  const seo = homeSeo(site);
  assert.equal(seo.canonical, 'https://example.com/');
  assert.equal(seo.image, 'https://example.com/social-card.png');
  assert.match(homeTitle, /WhatsApp sin guardar/i);
  assert.ok(homeDescription.length > 80 && homeDescription.length < 180);
});

test('SEO: sitemap contains the canonical home only and robots allows crawling', () => {
  assert.equal((sitemapXml(site).match(/<loc>/g) || []).length, 1);
  assert.match(sitemapXml(site), /<loc>https:\/\/example\.com\/<\/loc>/);
  assert.equal(robotsText(site), 'User-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap.xml\n');
});

test('SEO: structured data describes the free web application without invented reviews', () => {
  const graph = homeSeo(site).structuredData['@graph'];
  const website = graph.find(node => node['@type'] === 'WebSite');
  const app = graph.find(node => node['@type'] === 'WebApplication');
  const page = graph.find(node => node['@type'] === 'WebPage');
  assert.equal(website.name, 'Directo');
  assert.equal(website.url, 'https://example.com/');
  assert.equal(app.isAccessibleForFree, true);
  assert.equal(page.mainEntity['@id'], app['@id']);
  assert.ok(!('aggregateRating' in app) && !('review' in app));
});

test('SEO: a missing site URL fails the build instead of publishing a broken canonical', () => {
  assert.throws(() => siteHome(undefined));
});
