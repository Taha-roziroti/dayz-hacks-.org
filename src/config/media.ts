/**
 * The Isle product imagery under /images/isle/.
 * Each gallery file is used once site-wide (hero banner + 13 feature captures).
 */
const isle = '/images/isle';

const heroBanner = `${isle}/hero-banner.webp`;
const heroPoster = `${isle}/hero-banner-960.webp`;

function shot(name: string, alt: string) {
  return { src: `${isle}/${name}.webp`, alt } as const;
}

export const ISLE_IMAGES = {
  heroBanner,
  menuVisuals: `${isle}/menu-visuals.webp`,
  menuAimbot: `${isle}/menu-aimbot.webp`,
  menuExploits: `${isle}/menu-exploits.webp`,
  menuMiscCloud: `${isle}/menu-misc-cloud.webp`,
  menuWorld: `${isle}/menu-world.webp`,
  menuMiscKeys: `${isle}/menu-misc-keys.webp`,
  gameplayTracersA: `${isle}/gameplay-tracers-a.webp`,
  gameplayTracersB: `${isle}/gameplay-tracers-b.webp`,
  gameplayNightEsp: `${isle}/gameplay-night-esp.webp`,
  gameplayEntityOverlay: `${isle}/gameplay-entity-overlay.webp`,
  gameplayJungleRadar: `${isle}/gameplay-jungle-radar.webp`,
  gameplayValleyEsp: `${isle}/gameplay-valley-esp.webp`,
  gameplayCombatShowcase: `${isle}/gameplay-combat-showcase.webp`,
} as const;

export const ISLE_SHOTS = {
  heroCinematic: shot('hero-banner', 'The Isle Evrima gameplay showing raptors in a dark jungle river scene.'),
  menuVisuals: shot('menu-visuals', 'The Isle ESP cheat menu showing player, dinosaur and world visual panels.'),
  menuAimbot: shot('menu-aimbot', 'The Isle ESP cheat menu showing aimbot configuration sections.'),
  menuExploits: shot('menu-exploits', 'The Isle ESP cheat menu showing growth, movement and combat exploit toggles.'),
  menuMiscCloud: shot(
    'menu-misc-cloud',
    'Cloud DMA product interface showing connected Cloud DMA and AWS status indicators.',
  ),
  menuWorld: shot('menu-world', 'The Isle ESP cheat menu showing corpse, loot and world distance settings.'),
  menuMiscKeys: shot(
    'menu-misc-keys',
    'The Isle ESP cheat menu showing menu key, panic key and stream-proof options.',
  ),
  tracersA: shot(
    'gameplay-tracers-a',
    'The Isle Evrima gameplay showing player ESP snaplines and distance labels in the jungle.',
  ),
  tracersB: shot(
    'gameplay-tracers-b',
    'The Isle Evrima gameplay showing ESP tracer lines toward distant targets in tall grass.',
  ),
  nightEsp: shot(
    'gameplay-night-esp',
    'The Isle ESP cheat showing night-time player boxes and health bars in Evrima gameplay.',
  ),
  entityOverlay: shot(
    'gameplay-entity-overlay',
    'The Isle ESP example showing species, growth and distance indicators over a dinosaur.',
  ),
  jungleRadar: shot(
    'gameplay-jungle-radar',
    'The Isle Evrima gameplay showing radar and ESP labels while positioned near jungle cover.',
  ),
  valleyEsp: shot(
    'gameplay-valley-esp',
    'The Isle Evrima gameplay showing ESP overlays across an open valley with distant markers.',
  ),
  combatShowcase: shot(
    'gameplay-combat-showcase',
    'The Isle Evrima gameplay showing combat ESP highlights during a player encounter.',
  ),
} as const;

/** @deprecated Alias for existing imports */
export const TARKOV_IMAGES = {
  heroRaid: heroBanner,
  espPlayer: ISLE_IMAGES.gameplayEntityOverlay,
  espLoot: ISLE_IMAGES.menuWorld,
  espRadar: ISLE_IMAGES.gameplayJungleRadar,
  menuAimbot: ISLE_IMAGES.menuAimbot,
  menuWorld: ISLE_IMAGES.menuWorld,
  menuWeapon: ISLE_IMAGES.menuMiscKeys,
  menuMisc: ISLE_IMAGES.menuExploits,
  gameplayEsp: ISLE_IMAGES.gameplayValleyEsp,
  gameplayMenu: ISLE_IMAGES.menuVisuals,
  gameplayScope: ISLE_IMAGES.gameplayNightEsp,
  raidCorridor: ISLE_IMAGES.gameplayJungleRadar,
  raidWarehouse: ISLE_IMAGES.gameplayCombatShowcase,
} as const;

export const SEO_MEDIA = {
  heroArt: heroBanner,
  heroPoster,
  heroOperations: ISLE_IMAGES.gameplayValleyEsp,
  espTactical: ISLE_IMAGES.gameplayEntityOverlay,
  aimbotHud: ISLE_IMAGES.menuAimbot,
  wallhackLayout: ISLE_IMAGES.menuWorld,
  lootIntel: ISLE_IMAGES.menuWorld,
  nightRaid: ISLE_IMAGES.gameplayNightEsp,
  chamsPreview: ISLE_IMAGES.gameplayCombatShowcase,
  chamsAlt: ISLE_IMAGES.gameplayTracersA,
  dmaSetup: ISLE_IMAGES.menuMiscCloud,
  mwTitle6: ISLE_IMAGES.menuVisuals,
  mwTitle3: ISLE_IMAGES.menuWorld,
  mwTitle2: ISLE_IMAGES.menuAimbot,
  mwTitle1: ISLE_IMAGES.menuMiscKeys,
  gameplayEsp: ISLE_IMAGES.gameplayValleyEsp,
  gameplayScope: ISLE_IMAGES.gameplayNightEsp,
} as const;

export const TARKOV_PRODUCT_IMAGES = {
  heroArt: ISLE_SHOTS.heroCinematic,
  menuVisuals: ISLE_SHOTS.menuVisuals,
  menuWorld: ISLE_SHOTS.menuWorld,
  menuAimbot: ISLE_SHOTS.menuAimbot,
  menuMisc: ISLE_SHOTS.menuExploits,
  menuWeapon: ISLE_SHOTS.menuMiscKeys,
  gameplayAimbot: ISLE_SHOTS.nightEsp,
  gameplayScope: ISLE_SHOTS.nightEsp,
  gameplayEsp: ISLE_SHOTS.valleyEsp,
  espRadar: ISLE_SHOTS.jungleRadar,
  raidCorridor: ISLE_SHOTS.jungleRadar,
  raidWarehouse: ISLE_SHOTS.combatShowcase,
  gameplayMenu: ISLE_SHOTS.menuVisuals,
} as const;

export const DESTINY_PRODUCT_IMAGES = TARKOV_PRODUCT_IMAGES;
export const FRAGPUNK_PRODUCT_IMAGES = TARKOV_PRODUCT_IMAGES;
export const BODYCAM_PRODUCT_IMAGES = {
  espBoxWarehouse: TARKOV_PRODUCT_IMAGES.raidWarehouse,
  hallwayFlashlight: TARKOV_PRODUCT_IMAGES.raidCorridor,
  espSkeletonFov: TARKOV_PRODUCT_IMAGES.menuVisuals,
  espSnaplinesRadar: TARKOV_PRODUCT_IMAGES.espRadar,
  aimbotForest: TARKOV_PRODUCT_IMAGES.menuAimbot,
  espNamesCourtyard: TARKOV_PRODUCT_IMAGES.menuWorld,
  menuOverlay: TARKOV_PRODUCT_IMAGES.gameplayMenu,
  menuTactical: TARKOV_PRODUCT_IMAGES.menuAimbot,
  scopeEsp: TARKOV_PRODUCT_IMAGES.gameplayScope,
} as const;

export const HERO_VIDEO = { src: '', poster: heroPoster } as const;
export const SEO_MEDIA_LEGACY = { opsWide: SEO_MEDIA.heroOperations, raidLane: SEO_MEDIA.nightRaid } as const;
export const DEFAULT_OG_IMAGE_ABSOLUTE = heroPoster;

export const BLOG_FEATURE_IMAGES = [
  ISLE_IMAGES.gameplayNightEsp,
  ISLE_IMAGES.menuVisuals,
  ISLE_IMAGES.gameplayTracersA,
  ISLE_IMAGES.gameplayJungleRadar,
] as const;

export function blogFeatureImage(index: number): string {
  return BLOG_FEATURE_IMAGES[index % BLOG_FEATURE_IMAGES.length]!;
}