const envOrigin = (import.meta.env.PUBLIC_SITE_ORIGIN as string | undefined)?.trim();
if (envOrigin && envOrigin.includes('workers.dev')) {
  throw new Error(
    'PUBLIC_SITE_ORIGIN must not contain workers.dev. Use https://pubg-hacks.org for production origin.',
  );
}

export const SITE_DOMAIN = 'pubg-hacks.org';
export const SITE_URL = 'https://pubg-hacks.org';
/** Primary PUBG ESP product hub. */
export const PRODUCT_BASE = '/pubg-mobile-cheats/';
export const TITLE_PREFIX = 'PUBG';
