const envOrigin = (import.meta.env.PUBLIC_SITE_ORIGIN as string | undefined)?.trim();
if (envOrigin && envOrigin.includes('workers.dev')) {
  throw new Error(
    'PUBLIC_SITE_ORIGIN must not contain workers.dev. Use https://dayz-hacks.org for production origin.',
  );
}

export const SITE_DOMAIN = 'dayz-hacks.org';
export const SITE_URL = 'https://dayz-hacks.org';
/** Primary DayZ commercial landing page. */
export const PRODUCT_BASE = '/';
export const TITLE_PREFIX = 'DayZ';
