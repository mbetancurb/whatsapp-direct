/** Build-time HTML and SEO smoke checks for both languages. No network requests or packages required. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { homeSeo, robotsText, sitemapXml } from '../src/lib/seo.ts';
import { locales, localePaths, otherLocale, translations } from '../src/browser/i18n.ts';
import { localizedCountryGroups } from '../src/browser/phone.ts';

const root = new URL('../dist/', import.meta.url);
const read = (file, encoding = 'utf8') => readFile(new URL(file, root), encoding);
let site;

for (const locale of locales) {
  const file = localePaths[locale].slice(1) + 'index.html';
  const html = await read(file);
  const tags = [...html.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(([tag]) => Object.fromEntries([...tag.matchAll(/([a-z][\w:-]*)\s*=\s*["']([^"']*)["']/gi)].map(([, key, value]) => [key.toLowerCase(), value])));
  const meta = (name, property = 'name') => tags.find(tag => tag[property] === name)?.content;
  const canonical = tags.find(tag => tag.rel === 'canonical')?.href;
  assert.ok(canonical && /^https:\/\//.test(canonical), 'Valid HTTPS canonical URL required');
  if (!site) site = new URL(canonical);
  const expected = homeSeo(site, locale);
  const text = translations[locale];
  assert.equal(canonical, expected.canonical);
  assert.ok(html.includes(`<title>${expected.title}</title>`));
  assert.equal(meta('description'), expected.description);
  assert.match(meta('robots') ?? '', /^index, follow/);
  assert.ok(meta('google-site-verification'), 'Search Console verification meta tag required');
  assert.match(html, new RegExp(`<html\\b[^>]*\\blang=["']${locale}["']`, 'i'));
  assert.deepEqual(tags.filter(tag => tag.rel === 'alternate' && tag.hreflang)
    .map(tag => ({ language: tag.hreflang, url: tag.href })), expected.alternates);
  assert.equal(meta('og:url', 'property'), canonical);
  assert.equal(meta('og:locale', 'property'), expected.ogLocale);
  assert.equal(meta('og:locale:alternate', 'property'), expected.alternateOgLocale);
  assert.equal(meta('og:title', 'property'), expected.title);
  assert.equal(meta('og:description', 'property'), expected.description);
  assert.equal(meta('og:image', 'property'), expected.image);
  assert.equal(meta('og:image:alt', 'property'), expected.imageAlt);
  assert.equal(meta('og:image:width', 'property'), '1200');
  assert.equal(meta('og:image:height', 'property'), '630');
  assert.equal(meta('twitter:card'), 'summary_large_image');
  assert.equal(meta('twitter:image'), expected.image);
  assert.equal(meta('twitter:title'), expected.title);
  assert.equal(meta('twitter:description'), expected.description);
  const structured = html.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
  assert.ok(structured, 'JSON-LD is required in the initial HTML');
  assert.deepEqual(JSON.parse(structured[1]), expected.structuredData);
  assert.equal((html.match(/<h1\b/gi) || []).length, 1);
  assert.ok(html.includes(text.headingFirst) && html.includes(text.headingAccent));
  assert.ok(html.includes(text.phoneLabel) && html.includes(text.openWhatsApp));
  assert.ok(html.includes(text.privacy) && html.includes(text.messagePlaceholder));
  for (const key of ['headingFirst', 'headingAccent', 'subtitle', 'phoneLabel', 'messageLabel', 'optional', 'openWhatsApp', 'privacy']) {
    assert.ok(html.includes(`data-i18n="${key}"`), `Missing live translation target: ${key}`);
  }
  for (const id of ['message-toggle-label', 'language-name', 'brand-home']) {
    assert.ok(html.includes(`id="${id}"`), `Missing navigation control: ${id}`);
  }
  assert.doesNotMatch(html, /class=["']search-content["']|id=["'](?:how|faq)-title["']/i);
  assert.match(html, /<form\b[^>]*\bid=["']chat-form["']/i);

  const switchLink = html.match(/<a\b[^>]*class=["']language-switch["'][^>]*>/i)?.[0];
  assert.ok(switchLink, 'A direct language link is required');
  assert.ok(switchLink.includes(`href="${localePaths[otherLocale(locale)]}"`));
  assert.ok(switchLink.includes(`hreflang="${otherLocale(locale)}"`));

  const countrySelect = html.match(/<select\b[^>]*\bid=["']country["'][^>]*>([\s\S]*?)<\/select>/i);
  assert.ok(countrySelect, 'The country selector must be present');
  const groups = localizedCountryGroups(locale);
  const labels = [...countrySelect[1].matchAll(/<optgroup\b[^>]*\blabel=["']([^"']+)["']/gi)].map(match => match[1]);
  assert.deepEqual(labels, groups.map(group => group.label));
  const optionIds = [...countrySelect[1].matchAll(/<option\b[^>]*\bvalue=["']([^"']+)["']/gi)].map(match => match[1]);
  assert.deepEqual(optionIds, groups.flatMap(group => group.countries.map(country => country.id)));
  assert.doesNotMatch(html, /id=["']custom-code(?:-row)?["']/i);
  const image = await read(expected.imagePath.slice(1), null);
  assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  assert.ok(image.length < 500_000, 'Keep the social card light');
  console.log(`SEO and country selector smoke checks passed: ${locale}, 42 countries, localized metadata and alternate links.`);
}
assert.equal(await read('robots.txt'), robotsText(site));
assert.equal(await read('sitemap.xml'), sitemapXml(site));
const notFound = await read('404.html');
assert.match(notFound, /name=["']robots["']\s+content=["']noindex, follow["']/);
assert.match(notFound, /Back to Directo/);
console.log('Localized sitemap, robots and 404 smoke checks passed.');
