const envOrigin = (import.meta.env.PUBLIC_SITE_ORIGIN as string | undefined)?.trim();
if (envOrigin && envOrigin.includes('workers.dev')) {
  throw new Error(
    'PUBLIC_SITE_ORIGIN must not contain workers.dev. Use https://tarkov-hacks.org for production origin.',
  );
}

export const SITE_DOMAIN = 'tarkov-hacks.org';
export const SITE_URL = 'https://tarkov-hacks.org';
/** Primary Escape from Tarkov product hub. */
export const PRODUCT_BASE = '/products/escape-from-tarkov-cheats/';
export const TITLE_PREFIX = 'Tarkov';
