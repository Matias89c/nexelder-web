import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { keyLinks } from './src/lib/key-links.ts';

// One site in 7 languages; Spanish has no prefix (/), the rest live under /en/, /ca/…
export default defineConfig({
  site: 'https://nexelder.vercel.app',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [keyLinks] },
  // Routing is done by src/pages/[...path].astro from src/i18n, so Astro's own i18n is not needed.
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es-ES', en: 'en', ca: 'ca', it: 'it-IT', fr: 'fr-FR', de: 'de-DE', pt: 'pt-PT' },
      },
    }),
  ],
});
