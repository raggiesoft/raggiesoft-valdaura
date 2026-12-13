/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/facts.mjs
 * Property: https://valdaura.raggiesoft.com (Republica de Valdaura Civic Portal)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (WHY THIS FILE EXISTS):
 *   In a 7-language website (`Valdauràn`, `en-GB`, `en-US`, `en-CA`, `Deutsch`,
 *   `Français`, and `Français [CA]`), hardcoding numbers, timetables, prices,
 *   or image URLs inside seven separate translation files creates a classic
 *   maintenance trap: if a shuttle departure changes from `07:38` to `07:40`,
 *   an editor would have to hunt down and update seven different files!
 *
 *   This file solves that permanently by storing every **language-neutral fact**
 *   in ONE single JavaScript ES Module (`export const FACTS = { ... }`).
 *   Every translation string in `src/locales/*.mjs` references placeholders
 *   like `{population}`, `{euroParity}`, or `{checkpointDistanceKm}`, and our
 *   build script (`scripts/build.mjs`) substitutes these canonical values into
 *   all seven languages automatically at compile time!
 *
 * INPUTS & OUTPUTS:
 *   - Inputs: Canonical worldbuilding constants from *The Keys to Pieralta*.
 *   - Outputs: Exported `FACTS` and `IMAGES` objects imported by `scripts/build.mjs`
 *     and all page templates.
 * ============================================================================
 */

// Base URLs for sister RaggieSoft properties and our DigitalOcean Spaces asset host.
export const ORIGINS = {
  valdaura: 'https://valdaura.raggiesoft.com',
  pieralta: 'https://pieralta.raggiesoft.com',
  books: 'https://books.raggiesoft.com',
  backstage: 'https://backstage.raggiesoft.com',
  hub: 'https://raggiesoft.com',
  assets: 'https://assets.raggiesoft.com'
};

// Base folder holding verified 1200x675 hero plates, 1200x630 OpenGraph cards,
// and scalable vector (<svg>) flags and shields.
const IMG_BASE = `${ORIGINS.assets}/raggiesoft-valdaura/images`;

// Exported dictionary of verified visual plates used across valdaura.raggiesoft.com.
export const IMAGES = {
  nationalFlagSvg: `${IMG_BASE}/valdaura-national-flag.svg`,
  pieraltaShieldSvg: `${IMG_BASE}/pieralta-sanctuary-shield.svg`,
  puontAurelCentral: `${IMG_BASE}/puont-aurel-central-concourse.jpg`,
  casteldAerial: `${IMG_BASE}/casteld-de-pieralta-aerial.jpg`,
  memorialLanterns: `${IMG_BASE}/memoriald-de-las-lanternas-scuras.jpg`,
  checkpoint1988: `${IMG_BASE}/checkpoint-delta-1988-cold-war.jpg`,
  checkpoint2003: `${IMG_BASE}/checkpoint-delta-2003-preserved-museum.jpg`,
  renaissanceLibrary: `${IMG_BASE}/renaissance-archive-library.jpg`,
  ogHome: `${IMG_BASE}/og/valdaura-home.jpg`,
  ogCheckpoint: `${IMG_BASE}/og/checkpoint-delta.jpg`,
  bookCover2x3: `${ORIGINS.assets}/raggiesoft-books/images/covers/2x3/pieralta.jpg`
};

// Exported language-neutral numeric, historical, and transit constants.
// Updating any value here updates all 7 locales simultaneously during `npm run build`!
export const FACTS = {
  population: '140,000',
  capitalCity: 'Puont-Aurel',
  centralStation: 'Puont-Aurel Central',
  castleName: 'Castèld de Pieralta',
  countFullTitle: 'Cuont Benedìt Pier de Valbrun',
  parliamentSeats: '75',
  goldenBullYear: '1274',
  dictatorshipSpan: '1869–1888',
  revolutionYear: '1888',
  coinageActYear: '1889',
  martyrLanternCount: '46',
  shelteredChildrenCount: '214',
  lanternEyeLevelCm: '75–110 cm',
  galleryVitrineHeightCm: '75 cm',
  vaultSealedYear: '1938',
  vaultChestCount: '42',
  liberationYear: '1945',
  natoReferendumPct: '89%',
  chernobylDetectDate: '27–28 Apr 1986',
  euroCashDate: '1 Jan 2002',
  euroParity: '€1.00 = ₠1.95583',
  demPeg: '₠1.00 = 1.00 DEM',
  article7FineEur: '€500',
  tpvDomesticFareEur: '€0',
  remoteParkingEur: '€25',
  platformHeightMm: '550 mm',
  euroExpressSpeedKmh: '250 km/h',
  euroRapidSpeedKmh: '120 km/h',
  campusCommuteMin: '39 min',
  routeC1Hours: '05:30–00:45',
  routeC1WeekendEnd: '01:45',
  checkpointDistanceKm: '1.5 km',
  castleAreaHa: '7.2 ha',
  cliffHeightM: '70 m'
};
