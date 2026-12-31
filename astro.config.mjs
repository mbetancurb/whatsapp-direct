import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://whatsapp-direct.mbetancur.workers.dev',
  output: 'static',
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()] },
});
