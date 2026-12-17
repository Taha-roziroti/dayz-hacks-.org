import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { resolveSiteOrigin } from './scripts/site-origin.mjs';

/** Production origin only — previews use Workers host but must not affect sitemap/SEO output. */
const site = resolveSiteOrigin();

export default defineConfig({
  site,
  trailingSlash: 'always',
  redirects: {
    '/blogs': '/blog/',
    '/reviews': '/blog/',
    '/products/call-of-duty-cheats': '/products/escape-from-tarkov-cheats/',
    '/best-bodycam-cheats': '/',
    '/bodycam-aimbot': '/',
    '/bodycam-esp': '/',
    '/bodycam-cheats-price': '/products/escape-from-tarkov-cheats/',
    '/fragpunk-cheats-price': '/products/escape-from-tarkov-cheats/',
    '/destiny-cheats-price': '/products/escape-from-tarkov-cheats/',
    '/destiny-2-cheats-price': '/products/escape-from-tarkov-cheats/',
    '/cloud-dma': '/products/cloud-dma/',
    '/cloud-dma-for-destiny-2': '/products/cloud-dma/',
    '/cloud-dma-requirements': '/products/cloud-dma/',
    '/destiny-2-cheat-system-requirements': '/products/escape-from-tarkov-cheats/',
    '/destiny-2-cheat-setup': '/products/escape-from-tarkov-cheats/',
    '/destiny-2-cheats-review': '/blog/',
    '/destiny-2-cheat-ban-policy': '/blog/tarkov-raids-vs-arena/',
    '/bodycam-cloud-dma': '/products/cloud-dma/',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/go/') &&
        !page.includes('/cheats/') &&
        !page.includes('/contact/') &&
        !page.includes('/blogs/') &&
        !page.includes('/reviews/') &&
        !page.includes('/bodycam-') &&
        !page.includes('/best-bodycam-cheats') &&
        !page.includes('/destiny-2-') &&
        !page.includes('/skin-changer-cheats') &&
        !page.includes('/game-accounts'),
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
      minify: 'esbuild',
      target: 'es2022',
      modulePreload: { polyfill: false },
    },
  },
  build: {
    inlineStylesheets: 'never',
  },
});
