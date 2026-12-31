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

The validation functions in `src/browser/phone.ts` use a maintained list of common country codes and national-length rules, with a custom country-code option. They perform structural checks and enforce the 15-digit international limit. They cannot tell whether a number is assigned or has an active WhatsApp account. The country list can be extended without any dependency changes.

Only clicking “Abrir WhatsApp” navigates to the official `https://wa.me/` click-to-chat URL, with optional URL-encoded text. Phone numbers and messages are not persisted or sent to this website's server. Once users navigate to WhatsApp, WhatsApp receives and processes the number/message according to its own terms.

Security headers are declared in `public/_headers`. Scripts and styles are served from the same origin.

Unit tests use the built-in Node.js test runner.
