/**
 * DayZ product imagery under /images/dayz/.
 */
const pubg = '/images/dayz';

const heroBanner = `${pubg}/hero-banner.webp`;
const heroPoster = `${pubg}/hero-banner-960.webp`;

function shot(name: string, alt: string) {
  return { src: `${pubg}/${name}.webp`, alt } as const;
}

export const DAYZ_SHOTS = {
  heroCinematic: shot(
    'hero-banner',
    'Black-and-white DayZ landscape with survivor overlooking a field and the DayZ logo.',
  ),
  uiVisuals: shot(
    'menu-visuals',
    'DayZ hacks product interface — Visuals tab with player, world and loot ESP controls.',
  ),
  uiAimbot: shot('menu-aimbot', 'DayZ aimbot configuration interface with FOV, bones and filter options.'),
  uiMiscCloud: shot(
    'menu-misc-cloud',
    'DayZ cheat configuration menu — Misc tab with Cloud DMA and AWS connection status.',
  ),
  gameplayD5: shot('gameplay-d5', 'DayZ gameplay scene used to illustrate HWID and system compatibility context.'),
  gameplayTacticalHill: shot(
    'gameplay-tactical-hill',
    'DayZ tactical third-person view toward a rural building without cheat overlays.',
  ),
  gameplayTrainLoot: shot(
    'gameplay-train-loot',
    'DayZ loot ESP example at a train yard with item and player labels.',
  ),
  gameplayCabinEsp: shot(
    'gameplay-cabin-esp',
    'DayZ player ESP with skeleton, box and inventory readout inside a cabin.',
  ),
  gameplayForestScope: shot(
    'gameplay-forest-scope',
    'DayZ scoped view through forest with ESP distance tags on distant players.',
  ),
  gameplayBuildingWire: shot(
    'gameplay-building-wire',
    'DayZ player ESP wireframe boxes around survivors near a stone building.',
  ),
  gameplayCompoundEsp: shot(
    'gameplay-compound-esp',
    'DayZ compound area with red and green player ESP boxes through trees.',
  ),
  gameplayFieldTags: shot('gameplay-field-tags', 'DayZ open field with ESP name tags and loot highlights.'),
  gameplayVillageLoot: shot(
    'gameplay-village-loot',
    'DayZ village loot ESP showing clothing and item icons between houses.',
  ),
  gameplayIngameMenu: shot(
    'gameplay-ingame-menu',
    'In-game DayZ mod menu with ESP, aimbot and loot category toggles.',
  ),
  gameplayRailyardSkeleton: shot(
    'gameplay-railyard-skeleton',
    'DayZ railyard ESP with skeleton overlay and weapon labels on targets.',
  ),
  gameplayRailCarEsp: shot(
    'gameplay-rail-car-esp',
    'DayZ rail car ESP highlighting a player skeleton behind wooden panels.',
  ),
  /** Legacy shot ids (same assets). */
  menuVisuals: shot(
    'menu-visuals',
    'DayZ hacks product interface — Visuals tab with player, world and loot ESP controls.',
  ),
  menuAimbot: shot('menu-aimbot', 'DayZ aimbot configuration interface with FOV, bones and filter options.'),
  menuMiscCloud: shot(
    'menu-misc-cloud',
    'DayZ cheat configuration menu — Misc tab with Cloud DMA and AWS connection status.',
  ),
  menuWorld: shot(
    'gameplay-village-loot',
    'DayZ village loot ESP showing clothing and item icons between houses.',
  ),
  menuExploits: shot(
    'menu-misc-cloud',
    'DayZ cheat configuration menu — Misc tab with Cloud DMA and AWS connection status.',
  ),
  menuMiscKeys: shot('gameplay-d5', 'DayZ gameplay scene used to illustrate HWID and system compatibility context.'),
  combatShowcase: shot(
    'gameplay-building-wire',
    'DayZ player ESP wireframe boxes around survivors near a stone building.',
  ),
  entityOverlay: shot(
    'gameplay-cabin-esp',
    'DayZ player ESP with skeleton, box and inventory readout inside a cabin.',
  ),
  jungleRadar: shot(
    'gameplay-compound-esp',
    'DayZ compound area with red and green player ESP boxes through trees.',
  ),
  valleyEsp: shot('gameplay-field-tags', 'DayZ open field with ESP name tags and loot highlights.'),
  nightEsp: shot(
    'gameplay-forest-scope',
    'DayZ scoped view through forest with ESP distance tags on distant players.',
  ),
  tracersA: shot('gameplay-train-loot', 'DayZ loot ESP example at a train yard with item and player labels.'),
  tracersB: shot(
    'gameplay-rail-car-esp',
    'DayZ rail car ESP highlighting a player skeleton behind wooden panels.',
  ),
} as const;

/** @deprecated Import DAYZ_SHOTS — kept for existing page imports. */
export const PUBG_SHOTS = DAYZ_SHOTS;

export const PUBG_IMAGES = {
  heroBanner,
  menuVisuals: `${pubg}/menu-visuals.webp`,
  menuAimbot: `${pubg}/menu-aimbot.webp`,
  menuExploits: `${pubg}/menu-misc-cloud.webp`,
  menuMiscCloud: `${pubg}/menu-misc-cloud.webp`,
  menuWorld: `${pubg}/gameplay-village-loot.webp`,
  menuMiscKeys: `${pubg}/gameplay-d5.webp`,
  gameplayTracersA: `${pubg}/gameplay-train-loot.webp`,
  gameplayTracersB: `${pubg}/gameplay-rail-car-esp.webp`,
  gameplayNightEsp: `${pubg}/gameplay-forest-scope.webp`,
  gameplayEntityOverlay: `${pubg}/gameplay-cabin-esp.webp`,
  gameplayJungleRadar: `${pubg}/gameplay-compound-esp.webp`,
  gameplayValleyEsp: `${pubg}/gameplay-field-tags.webp`,
  gameplayCombatShowcase: `${pubg}/gameplay-building-wire.webp`,
} as const;

export const ISLE_IMAGES = PUBG_IMAGES;
export const ISLE_SHOTS = DAYZ_SHOTS;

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
  heroArt: DAYZ_SHOTS.heroCinematic,
  menuVisuals: DAYZ_SHOTS.uiVisuals,
  menuWorld: DAYZ_SHOTS.gameplayVillageLoot,
  menuAimbot: DAYZ_SHOTS.uiAimbot,
  menuMisc: DAYZ_SHOTS.uiMiscCloud,
  menuWeapon: DAYZ_SHOTS.gameplayD5,
  gameplayAimbot: DAYZ_SHOTS.gameplayForestScope,
  gameplayScope: DAYZ_SHOTS.gameplayForestScope,
  gameplayEsp: DAYZ_SHOTS.gameplayFieldTags,
  espRadar: DAYZ_SHOTS.gameplayCompoundEsp,
  raidCorridor: DAYZ_SHOTS.gameplayCompoundEsp,
  raidWarehouse: DAYZ_SHOTS.gameplayBuildingWire,
  gameplayMenu: DAYZ_SHOTS.uiVisuals,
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