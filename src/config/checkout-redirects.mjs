import { affiliateLinks } from './affiliate-links.mjs';

/** Internal /go/ paths map to mandatory merchant destinations. */
export const CHECKOUT_URLS = {
  tarkov: affiliateLinks.tarkov,
  destiny: affiliateLinks.tarkov,
  fragpunk: affiliateLinks.tarkov,
  bodycam: affiliateLinks.tarkov,
  'call-of-duty': affiliateLinks.tarkov,
  'cloud-dma': affiliateLinks.cloudDMA,
  'hwid-spoofer': affiliateLinks.hwidSpoofer,
  'skin-changer': affiliateLinks.skinChanger,
  ugc: affiliateLinks.ugc,
};

export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/tarkov', CHECKOUT_URLS.tarkov],
  ['/go/tarkov/', CHECKOUT_URLS.tarkov],
  ['/go/escape-from-tarkov-cheats', CHECKOUT_URLS.tarkov],
  ['/go/escape-from-tarkov-cheats/', CHECKOUT_URLS.tarkov],
  ['/go/the-isle-esp-cheat', CHECKOUT_URLS.tarkov],
  ['/go/the-isle-esp-cheat/', CHECKOUT_URLS.tarkov],
  ['/go/pubg-esp-cheat', CHECKOUT_URLS.tarkov],
  ['/go/pubg-esp-cheat/', CHECKOUT_URLS.tarkov],
  ['/go/dayz', CHECKOUT_URLS.tarkov],
  ['/go/dayz/', CHECKOUT_URLS.tarkov],
  ['/go/pubg-mobile-cheats', CHECKOUT_URLS.tarkov],
  ['/go/pubg-mobile-cheats/', CHECKOUT_URLS.tarkov],
  ['/go/destiny', CHECKOUT_URLS.tarkov],
  ['/go/destiny/', CHECKOUT_URLS.tarkov],
  ['/go/destiny-2', CHECKOUT_URLS.tarkov],
  ['/go/destiny-2/', CHECKOUT_URLS.tarkov],
  ['/go/fragpunk', CHECKOUT_URLS.tarkov],
  ['/go/fragpunk/', CHECKOUT_URLS.tarkov],
  ['/go/bodycam', CHECKOUT_URLS.tarkov],
  ['/go/bodycam/', CHECKOUT_URLS.tarkov],
  ['/go/call-of-duty', CHECKOUT_URLS.tarkov],
  ['/go/call-of-duty/', CHECKOUT_URLS.tarkov],
  ['/go/store', CHECKOUT_URLS.tarkov],
  ['/go/store/', CHECKOUT_URLS.tarkov],
  ['/go/cloud-dma', CHECKOUT_URLS['cloud-dma']],
  ['/go/cloud-dma/', CHECKOUT_URLS['cloud-dma']],
  ['/go/cloud-dma-for-the-isle', CHECKOUT_URLS['cloud-dma']],
  ['/go/cloud-dma-for-the-isle/', CHECKOUT_URLS['cloud-dma']],
  ['/go/cloud-dma-for-pubg', CHECKOUT_URLS['cloud-dma']],
  ['/go/cloud-dma-for-pubg/', CHECKOUT_URLS['cloud-dma']],
  ['/go/hwid-spoofer', CHECKOUT_URLS['hwid-spoofer']],
  ['/go/hwid-spoofer/', CHECKOUT_URLS['hwid-spoofer']],
  ['/go/skin-changer-cheats', CHECKOUT_URLS['skin-changer']],
  ['/go/skin-changer-cheats/', CHECKOUT_URLS['skin-changer']],
  ['/go/skin-changer', CHECKOUT_URLS['skin-changer']],
  ['/go/skin-changer/', CHECKOUT_URLS['skin-changer']],
  ['/go/ugc', CHECKOUT_URLS.ugc],
  ['/go/ugc/', CHECKOUT_URLS.ugc],
]);

export const LEGACY_PRODUCT_REDIRECTS = new Map([
  ['/products/call-of-duty-cheats/', '/products/escape-from-tarkov-cheats/'],
  ['/products/call-of-duty-cheats', '/products/escape-from-tarkov-cheats/'],
  ['/products/call-of-duty-cheats/modules/', '/products/escape-from-tarkov-cheats/'],
  ['/products/call-of-duty-cheats/modules', '/products/escape-from-tarkov-cheats/'],
  ['/products/call-of-duty-cheats/cloud-dma/', '/products/cloud-dma/'],
  ['/products/call-of-duty-cheats/cloud-dma', '/products/cloud-dma/'],
  ['/products/call-of-duty-cheats/utilities/', '/products/escape-from-tarkov-cheats/'],
  ['/products/call-of-duty-cheats/utilities', '/products/escape-from-tarkov-cheats/'],
  ['/products/call-of-duty-cheats/hwid-spoofer/', '/products/hwid-spoofer/'],
  ['/products/call-of-duty-cheats/hwid-spoofer', '/products/hwid-spoofer/'],
  ['/products/call-of-duty-cheats/appeals/', '/support/'],
  ['/products/call-of-duty-cheats/appeals', '/support/'],
  ['/blogs/', '/blog/'],
  ['/blogs', '/blog/'],
  ['/reviews/', '/blog/'],
  ['/best-bodycam-cheats/', '/'],
  ['/bodycam-aimbot/', '/'],
  ['/bodycam-esp/', '/'],
  ['/bodycam-cheats-price/', '/products/escape-from-tarkov-cheats/'],
  ['/fragpunk-cheats-price/', '/products/escape-from-tarkov-cheats/'],
  ['/fragpunk-cheats-price', '/products/escape-from-tarkov-cheats/'],
  ['/destiny-cheats-price/', '/products/escape-from-tarkov-cheats/'],
  ['/destiny-cheats-price', '/products/escape-from-tarkov-cheats/'],
  ['/destiny-2-cheats-price/', '/products/escape-from-tarkov-cheats/'],
  ['/destiny-2-cheats-price', '/products/escape-from-tarkov-cheats/'],
  ['/cloud-dma/', '/products/cloud-dma/'],
  ['/cloud-dma', '/products/cloud-dma/'],
  ['/cloud-dma-for-destiny-2/', '/products/cloud-dma/'],
  ['/cloud-dma-for-destiny-2', '/products/cloud-dma/'],
  ['/cloud-dma-requirements/', '/products/cloud-dma/'],
  ['/cloud-dma-requirements', '/products/cloud-dma/'],
  ['/bodycam-cloud-dma/', '/products/cloud-dma/'],
  ['/destiny-2-cheat-system-requirements/', '/products/escape-from-tarkov-cheats/'],
  ['/destiny-2-cheat-setup/', '/products/escape-from-tarkov-cheats/'],
  ['/destiny-2-cheats-review/', '/blog/'],
  ['/destiny-2-cheat-ban-policy/', '/blog/tarkov-raids-vs-arena/'],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}

export function resolveLegacyProductRedirect(pathname) {
  const direct = LEGACY_PRODUCT_REDIRECTS.get(pathname);
  if (direct) return direct;
  if (pathname !== '/' && !pathname.endsWith('/')) {
    return LEGACY_PRODUCT_REDIRECTS.get(`${pathname}/`) ?? null;
  }
  return null;
}
