const envOrigin = (import.meta.env.PUBLIC_SITE_ORIGIN as string | undefined)?.trim();
if (envOrigin && envOrigin.includes('workers.dev')) {
  throw new Error(
    'PUBLIC_SITE_ORIGIN must not contain workers.dev. Use https://isle-hack.com for production origin.',
  );
}

export const SITE_DOMAIN = 'isle-hack.com';
export const SITE_URL = 'https://isle-hack.com';
/** Primary The Isle ESP product hub. */
export const PRODUCT_BASE = '/the-isle-esp-cheat/';
export const TITLE_PREFIX = 'The Isle';
