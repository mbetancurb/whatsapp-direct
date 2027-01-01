# directo. — whatsapp-direct

A small, static web tool to start a WhatsApp chat without adding a phone number to your contacts.

## Development

Requires Node.js 22.18+ (Node 24 recommended) and pnpm 11.9.0.

```sh
pnpm install
pnpm run dev
pnpm run check
pnpm run build
```

Astro, TypeScript, Tailwind CSS and Cloudflare Workers Static Assets. No backend, database, analytics, trackers, or third-party phone-number validation libraries.

## Deployment

The static build goes to `dist/`. The Cloudflare Worker is configured by `wrangler.jsonc` with static assets only. For manual deployment with an authenticated Wrangler session:

```sh
pnpm run deploy
```

Production is deployed automatically by Cloudflare Workers Builds on pushes to the `main` branch of this GitHub repository. The Git integration uses a Cloudflare-managed build token for this project; no GitHub deployment secrets are required.

- Build command: `pnpm run check && pnpm run build`
- Deploy command: `pnpm exec wrangler deploy`
- Preview builds are disabled.

## Validation and privacy

The validation functions in `src/browser/phone.ts` cover all 35 sovereign countries of the Americas plus Germany, Australia, Spain, France, Italy, Portugal and the United Kingdom. The selector has two groups and accepts only the listed country choices. Country codes and ordinary telephone lengths are based on [ITU national numbering plans](https://www.itu.int/ITU-T/inr/nnp/) and [NANPA area codes](https://www.nanpa.com/resources/area-code-map/territories). Shared +1 numbering zones are distinguished by area code where specified; a local subscriber number is expanded only when the area is unambiguous. UK domestic numbers may include the leading zero.

These are structural checks, not a complete allocation database, and enforce the 15-digit international limit. They cannot tell whether a number is assigned or has an active WhatsApp account. The country list can be extended without any dependency changes.

Only clicking “Abrir WhatsApp” navigates to the official `https://wa.me/` click-to-chat URL, with optional URL-encoded text. Phone numbers and messages are not persisted or sent to this website's server. Once users navigate to WhatsApp, WhatsApp receives and processes the number/message according to its own terms.

Security headers are declared in `public/_headers`. Scripts and styles are served from the same origin.

Unit tests use the built-in Node.js test runner.

## Search engine optimization

- Production origin: `https://whatsapp-direct.mbetancur.workers.dev/`. Change `site` in `astro.config.mjs` if the production domain changes; canonical URLs, share image URLs, structured data, robots.txt and the sitemap derive from that origin.
- `src/browser/seo.ts` centralizes the shared server/client home page metadata, and Schema.org WebSite/WebPage/WebApplication graph; `src/lib/seo.ts` generates crawler endpoints.
- Both localized home pages remain focused on the chat form, with translated headings, descriptions, and metadata in the initial HTML. The branded `404.html` is excluded from indexing.
- The build includes `pnpm run test:seo`, which checks the generated HTML in both languages, self-canonical URLs, reciprocal hreflang links, metadata, schema, robots.txt, sitemap.xml, 404, share images, and country selectors.
- Google Search Console: verify the production URL-prefix property with the HTML tag in the home page, submit `sitemap.xml` and inspect the canonical URL. If migrating domains, update the site origin, configure redirects and verify the new property. Indexing and ranking are at the discretion of search engines.


## Languages

- Spanish is the default at `/`; English is available at `/en/`. Both routes are fully rendered as static HTML. The real header language link is progressively enhanced with the History API: normal clicks update the locale, URL, localized text, validation messages, country labels and metadata without replacing the document; back/forward restore their locale, and modified clicks or unavailable JavaScript retain ordinary link navigation. The existing phone number, country selection, message and expanded state remain in memory; no form data goes into history, storage, cookies, or the language URL.
- Both static pages use the shared `src/components/HomePage.astro` component and `src/browser/i18n.ts` translations. Country names and error messages are localized while the same structural phone validation and country list apply in both languages. Colombia remains the default country.
- Each language has its own title, description, canonical URL, localized social image, and reciprocal `hreflang` URLs in HTML and the sitemap. The default fallback is Spanish; the static 404 page provides recovery instructions in both languages.
