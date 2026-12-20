/**
 * PUBG product imagery under /images/pubg/.
 */
const pubg = '/images/pubg';

const heroBanner = `${pubg}/hero-banner.webp`;
const heroPoster = `${pubg}/hero-banner-960.webp`;

function shot(name: string, alt: string) {
  return { src: `${pubg}/${name}.webp`, alt } as const;
}

export const PUBG_IMAGES = {
  heroBanner,
  menuVisuals: `${pubg}/menu-visuals.webp`,
  menuAimbot: `${pubg}/menu-aimbot.webp`,
  menuExploits: `${pubg}/menu-exploits.webp`,
  menuMiscCloud: `${pubg}/menu-misc-cloud.webp`,
  menuWorld: `${pubg}/menu-world.webp`,
  menuMiscKeys: `${pubg}/menu-misc-keys.webp`,
  gameplayTracersA: `${pubg}/gameplay-tracers-a.webp`,
  gameplayTracersB: `${pubg}/gameplay-tracers-b.webp`,
  gameplayNightEsp: `${pubg}/gameplay-night-esp.webp`,
  gameplayEntityOverlay: `${pubg}/gameplay-entity-overlay.webp`,
  gameplayJungleRadar: `${pubg}/gameplay-jungle-radar.webp`,
  gameplayValleyEsp: `${pubg}/gameplay-valley-esp.webp`,
  gameplayCombatShowcase: `${pubg}/gameplay-combat-showcase.webp`,
} as const;

export const PUBG_SHOTS = {
  heroCinematic: shot(
    'hero-banner',
    'PUBG Mobile gameplay showcase with ESP overlays on players and loot.',
  ),
  menuVisuals: shot(
    'menu-visuals',
    'PUBG Mobile product interface showing Visuals tab with Player ESP, radar, and World loot settings.',
  ),
  menuAimbot: shot(
    'menu-aimbot',
    'PUBG Mobile product interface showing Aimbot tab with aim settings.',
  ),
  menuExploits: shot(
    'menu-exploits',
    'PUBG Mobile product interface showing Misc tab with speed, Magic, and Windows security requirements.',
  ),
  menuMiscCloud: shot(
    'menu-misc-cloud',
    'PUBG Mobile product Misc panel listing HVCI, Core Isolation, TPM, and Secure Boot requirements.',
  ),
  menuWorld: shot(
    'menu-world',
    'PUBG Mobile Visuals menu showing World loot ESP, vehicles, and loot distance slider.',
  ),
  menuMiscKeys: shot('menu-misc-keys', 'PUBG Mobile product interface showing configuration controls.'),
  tracersA: shot(
    'gameplay-tracers-a',
    'PUBG Mobile gameplay with player ESP boxes and distance labels.',
  ),
  tracersB: shot(
    'gameplay-tracers-b',
    'PUBG Mobile gameplay showcasing ESP lines toward distant targets.',
  ),
  nightEsp: shot('gameplay-night-esp', 'PUBG Mobile match view with ESP overlays on players.'),
  entityOverlay: shot(
    'gameplay-entity-overlay',
    'PUBG Mobile gameplay highlight showing player and item ESP overlays.',
  ),
  jungleRadar: shot(
    'gameplay-jungle-radar',
    'PUBG Mobile product interface showing 2D radar and Blue Zone radar options.',
  ),
  valleyEsp: shot('gameplay-valley-esp', 'PUBG Mobile open terrain view with ESP markers.'),
  combatShowcase: shot(
    'gameplay-combat-showcase',
    'PUBG Mobile gameplay showcase demonstrating listed cheat features in match.',
  ),
} as const;

/** @deprecated Use PUBG_SHOTS — kept for existing page imports. */
export const ISLE_IMAGES = PUBG_IMAGES;
/** @deprecated Use PUBG_SHOTS */
export const ISLE_SHOTS = PUBG_SHOTS;

export const TARKOV_IMAGES = {
  heroRaid: heroBanner,
  espPlayer: PUBG_IMAGES.gameplayEntityOverlay,
  espLoot: PUBG_IMAGES.menuWorld,
  espRadar: PUBG_IMAGES.gameplayJungleRadar,
  menuAimbot: PUBG_IMAGES.menuAimbot,
  menuWorld: PUBG_IMAGES.menuWorld,
  menuWeapon: PUBG_IMAGES.menuMiscKeys,
  menuMisc: PUBG_IMAGES.menuExploits,
  gameplayEsp: PUBG_IMAGES.gameplayValleyEsp,
  gameplayMenu: PUBG_IMAGES.menuVisuals,
  gameplayScope: PUBG_IMAGES.gameplayNightEsp,
  raidCorridor: PUBG_IMAGES.gameplayJungleRadar,
  raidWarehouse: PUBG_IMAGES.gameplayCombatShowcase,
} as const;

export const SEO_MEDIA = {
  heroArt: heroBanner,
  heroPoster,
  heroOperations: PUBG_IMAGES.gameplayValleyEsp,
  espTactical: PUBG_IMAGES.gameplayEntityOverlay,
  aimbotHud: PUBG_IMAGES.menuAimbot,
  wallhackLayout: PUBG_IMAGES.menuWorld,
  lootIntel: PUBG_IMAGES.menuWorld,
  nightRaid: PUBG_IMAGES.gameplayNightEsp,
  chamsPreview: PUBG_IMAGES.gameplayCombatShowcase,
  chamsAlt: PUBG_IMAGES.gameplayTracersA,
  dmaSetup: PUBG_IMAGES.menuMiscCloud,
  mwTitle6: PUBG_IMAGES.menuVisuals,
  mwTitle3: PUBG_IMAGES.menuWorld,
  mwTitle2: PUBG_IMAGES.menuAimbot,
  mwTitle1: PUBG_IMAGES.menuMiscKeys,
  gameplayEsp: PUBG_IMAGES.gameplayValleyEsp,
  gameplayScope: PUBG_IMAGES.gameplayNightEsp,
} as const;

export const TARKOV_PRODUCT_IMAGES = {
  heroArt: PUBG_SHOTS.heroCinematic,
  menuVisuals: PUBG_SHOTS.menuVisuals,
  menuWorld: PUBG_SHOTS.menuWorld,
  menuAimbot: PUBG_SHOTS.menuAimbot,
  menuMisc: PUBG_SHOTS.menuExploits,
  menuWeapon: PUBG_SHOTS.menuMiscKeys,
  gameplayAimbot: PUBG_SHOTS.nightEsp,
  gameplayScope: PUBG_SHOTS.nightEsp,
  gameplayEsp: PUBG_SHOTS.valleyEsp,
  espRadar: PUBG_SHOTS.jungleRadar,
  raidCorridor: PUBG_SHOTS.jungleRadar,
  raidWarehouse: PUBG_SHOTS.combatShowcase,
  gameplayMenu: PUBG_SHOTS.menuVisuals,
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
  PUBG_IMAGES.gameplayNightEsp,
  PUBG_IMAGES.menuVisuals,
  PUBG_IMAGES.gameplayTracersA,
  PUBG_IMAGES.gameplayJungleRadar,
] as const;

export function blogFeatureImage(index: number): string {
  return BLOG_FEATURE_IMAGES[index % BLOG_FEATURE_IMAGES.length]!;
}