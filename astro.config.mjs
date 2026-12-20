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
    '/products/call-of-duty-cheats': '/pubg-mobile-cheats/',
    '/products/escape-from-tarkov-cheats': '/pubg-mobile-cheats/',
    '/best-bodycam-cheats': '/',
    '/bodycam-aimbot': '/',
    '/bodycam-esp': '/',
    '/bodycam-cheats-price': '/products/escape-from-tarkov-cheats/',
    '/fragpunk-cheats-price': '/products/escape-from-tarkov-cheats/',
    '/destiny-cheats-price': '/products/escape-from-tarkov-cheats/',
    '/destiny-2-cheats-price': '/products/escape-from-tarkov-cheats/',
    '/products/cloud-dma': '/cloud-dma/',
    '/cloud-dma-for-destiny-2': '/cloud-dma/',
    '/cloud-dma-requirements': '/cloud-dma/',
    '/destiny-2-cheat-system-requirements': '/products/escape-from-tarkov-cheats/',
    '/destiny-2-cheat-setup': '/products/escape-from-tarkov-cheats/',
    '/destiny-2-cheats-review': '/blog/',
    '/destiny-2-cheat-ban-policy': '/blog/tarkov-raids-vs-arena/',
    '/bodycam-cloud-dma': '/cloud-dma/',
    '/the-isle-esp-cheat': '/pubg-mobile-cheats/',
    '/pubg-esp-cheat': '/pubg-mobile-cheats/',
    '/cloud-dma-for-the-isle': '/cloud-dma/',
    '/cloud-dma-for-pubg': '/cloud-dma/',
    '/blog/what-is-the-isle-esp': '/blog/what-is-pubg-mobile-esp/',
    '/blog/the-isle-esp-vs-radar': '/blog/pubg-esp-vs-radar/',
    '/blog/the-isle-evrima-compatibility': '/blog/pubg-mobile-emulator-compatibility/',
    '/blog/the-isle-esp-setup': '/blog/pubg-settings-tour/',
    '/blog/what-is-tarkov-esp': '/blog/what-is-pubg-mobile-esp/',
    '/blog/tarkov-esp-vs-radar': '/blog/pubg-esp-vs-radar/',
    '/blog/tarkov-raids-vs-arena': '/blog/pubg-modes-overview/',
    '/blog/tarkov-cheat-features-explained': '/blog/pubg-settings-tour/',
    '/blog/what-is-pubg-esp': '/blog/what-is-pubg-mobile-esp/',
    '/blog/pubg-modes-overview': '/blog/pubg-mobile-emulator-compatibility/',
    '/blog/pubg-esp-vs-radar': '/blog/what-is-pubg-mobile-esp/',
    '/blog/pubg-settings-tour': '/blog/pubg-mobile-aimbot-explained/',
    '/blog/can-pubg-mobile-cheats-get-you-banned': '/blog/pubg-mobile-cheat-ban-risk/',
    '/blog/what-is-pubg-mobile-aimbot': '/blog/pubg-mobile-aimbot-explained/',
    '/blog/pubg-mobile-vs-pubg-pc-cheats': '/blog/pubg-mobile-on-pc-vs-mobile/',
    '/blog/pubg-anti-cheat-updates': '/blog/pubg-mobile-cheat-ban-risk/',
    '/forum/the-isle-cheat-ban-risk': '/forum/pubg-mobile-cheats-detected/',
    '/forum/the-isle-hacks-after-update': '/forum/pubg-mobile-cheat-update-issues/',
    '/forum/esp-not-working': '/forum/pubg-mobile-esp-not-showing/',
    '/forum/pubg-mobile-cheat-not-working': '/forum/pubg-mobile-cheat-update-issues/',
    '/forum/pubg-mobile-emulator-issues': '/forum/pubg-mobile-cheats-on-phone/',
    '/forum/cloud-dma-pubg-mobile-questions': '/forum/cloud-dma-activation-issues/',
    '/forum/threads/pubg-ban-risk': '/forum/pubg-mobile-cheats-detected/',
    '/forum/threads/pubg-after-update': '/forum/pubg-mobile-cheat-update-issues/',
    '/forum/threads/esp-not-working': '/forum/pubg-mobile-esp-not-showing/',
    '/forum/threads/tarkov-raid-vs-arena-key': '/forum/cloud-dma-activation-issues/',
    '/forum/threads/tarkov-windows-requirements': '/forum/pubg-mobile-cheats-on-phone/',
    '/forum/threads/tarkov-delivery-support': '/forum/pubg-mobile-cheat-update-issues/',
    '/forum/threads/cloud-dma-single-pc': '/forum/cloud-dma-activation-issues/',
    '/forum/threads/pubg-access-keys': '/forum/',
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
