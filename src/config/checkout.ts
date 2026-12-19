import { CHECKOUT_URLS } from './checkout-redirects.mjs';

export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  tarkov: 'the-isle-esp-cheat',
  destiny: 'the-isle-esp-cheat',
  fragpunk: 'the-isle-esp-cheat',
  bodycam: 'the-isle-esp-cheat',
  'call-of-duty': 'the-isle-esp-cheat',
  'cloud-dma': 'cloud-dma-for-the-isle',
  'hwid-spoofer': 'hwid-spoofer',
  'skin-changer': 'skin-changer',
  ugc: 'ugc',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

export function checkoutPath(product: CheckoutProduct = 'tarkov'): string {
  return `/go/${CHECKOUT_SLUGS[product]}/`;
}

export const PRIMARY_CHECKOUT_PATH = checkoutPath('tarkov');

export function checkoutForSlug(slug: string): string {
  if (slug === 'cloud-dma') return checkoutPath('cloud-dma');
  if (slug === 'hwid-spoofer') return checkoutPath('hwid-spoofer');
  if (slug.includes('skin-changer')) return checkoutPath('skin-changer');
  if (slug === 'ugc' || slug.includes('/ugc')) return checkoutPath('ugc');
  return checkoutPath('tarkov');
}

export function resolveCheckoutHref(href: string): string {
  if (!href.startsWith('http')) {
    return href.startsWith('/') ? href : `/${href}`;
  }

  for (const [product, url] of Object.entries(CHECKOUT) as [CheckoutProduct, string][]) {
    if (href === url || href.startsWith(`${url}?`) || href.startsWith(`${url}/`)) {
      return checkoutPath(product);
    }
  }

  return href;
}
