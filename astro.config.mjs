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
    '/pubg-mobile-cheats': '/',
    '/products/call-of-duty-cheats': '/',
    '/products/escape-from-tarkov-cheats': '/',
    '/products/hwid-spoofer': '/hwid-spoofer/',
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
    '/the-isle-esp-cheat': '/',
    '/pubg-esp-cheat': '/',
    '/cloud-dma-for-the-isle': '/cloud-dma/',
    '/cloud-dma-for-pubg': '/cloud-dma/',
    '/blog/what-is-the-isle-esp': '/blog/what-is-dayz-esp/',
    '/blog/the-isle-esp-vs-radar': '/blog/dayz-esp-vs-radar/',
    '/blog/the-isle-evrima-compatibility': '/blog/dayz-cheat-setup-guide/',
    '/blog/the-isle-esp-setup': '/blog/dayz-cheat-setup-guide/',
    '/blog/what-is-tarkov-esp': '/blog/what-is-dayz-esp/',
    '/blog/tarkov-esp-vs-radar': '/blog/dayz-esp-vs-radar/',
    '/blog/tarkov-raids-vs-arena': '/blog/dayz-cheat-setup-guide/',
    '/blog/tarkov-cheat-features-explained': '/blog/dayz-esp-vs-aimbot/',
    '/blog/what-is-pubg-esp': '/blog/what-is-dayz-esp/',
    '/blog/what-is-pubg-mobile-esp': '/blog/what-is-dayz-esp/',
    '/blog/pubg-modes-overview': '/blog/dayz-cheat-setup-guide/',
    '/blog/pubg-esp-vs-radar': '/blog/dayz-esp-vs-radar/',
    '/blog/pubg-settings-tour': '/blog/dayz-esp-vs-aimbot/',
    '/blog/can-pubg-mobile-cheats-get-you-banned': '/blog/dayz-battleye-ban-risk/',
    '/blog/what-is-pubg-mobile-aimbot': '/blog/dayz-esp-vs-aimbot/',
    '/blog/pubg-mobile-vs-pubg-pc-cheats': '/blog/dayz-cheat-setup-guide/',
    '/blog/pubg-anti-cheat-updates': '/blog/dayz-battleye-ban-risk/',
    '/blog/pubg-mobile-emulator-compatibility': '/blog/dayz-cheat-setup-guide/',
    '/blog/pubg-mobile-aimbot-explained': '/blog/dayz-esp-vs-aimbot/',
    '/blog/pubg-mobile-cheat-ban-risk': '/blog/dayz-battleye-ban-risk/',
    '/blog/pubg-mobile-on-pc-vs-mobile': '/blog/dayz-cheat-setup-guide/',
    '/blog/what-is-cloud-dma': '/cloud-dma/',
    '/forum/the-isle-cheat-ban-risk': '/forum/dayz-cheat-detection-reports/',
    '/forum/the-isle-hacks-after-update': '/forum/dayz-cheat-update-reports/',
    '/forum/esp-not-working': '/forum/dayz-esp-not-working/',
    '/forum/pubg-mobile-cheat-not-working': '/forum/dayz-cheat-update-reports/',
    '/forum/pubg-mobile-emulator-issues': '/forum/dayz-cheat-compatibility/',
    '/forum/cloud-dma-pubg-mobile-questions': '/forum/dayz-cheat-setup-help/',
    '/forum/pubg-mobile-cheats-detected': '/forum/dayz-cheat-detection-reports/',
    '/forum/pubg-mobile-cheat-update-issues': '/forum/dayz-cheat-update-reports/',
    '/forum/pubg-mobile-esp-not-showing': '/forum/dayz-esp-not-working/',
    '/forum/pubg-mobile-cheats-on-phone': '/forum/dayz-cheat-compatibility/',
    '/forum/cloud-dma-activation-issues': '/forum/dayz-cheat-setup-help/',
    '/forum/threads/pubg-ban-risk': '/forum/dayz-cheat-detection-reports/',
    '/forum/threads/pubg-after-update': '/forum/dayz-cheat-update-reports/',
    '/forum/threads/esp-not-working': '/forum/dayz-esp-not-working/',
    '/forum/threads/tarkov-raid-vs-arena-key': '/forum/dayz-cheat-setup-help/',
    '/forum/threads/tarkov-windows-requirements': '/forum/dayz-cheat-compatibility/',
    '/forum/threads/tarkov-delivery-support': '/forum/dayz-cheat-update-reports/',
    '/forum/threads/cloud-dma-single-pc': '/forum/dayz-cheat-setup-help/',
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
