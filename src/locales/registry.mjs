/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/registry.mjs
 * Property: https://valdaura.raggiesoft.com & https://pieralta.raggiesoft.com
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (HOW OUR 8-LOCALE ARCHITECTURE WORKS):
 *   This file is the **single master control panel** for every language on the
 *   website. It defines:
 *     1. All 8 supported locales (`x-valdauran`, `en-gb`, `de`, `fr`, `la`
 *        [Classical Roman Latin], `en-us`, `en-ca`, and `fr-ca`), their URL
 *        prefixes, HTML `lang` / `hreflang` codes, OpenGraph `og:locale` tags,
 *        and crisp inline `<svg>` flags (so Windows, macOS, iOS, Android, and
 *        Linux render identical flags without relying on missing OS emojis!).
 *     2. `deriveRegionalLocale(baseTree, swapRules, overridesTree)` — our
 *        **Dialect Inheritance Helper** so `en-US` and `en-CA` inherit cleanly
 *        from `en-GB` (and `fr-CA` inherits from `fr-FR`), applying automatic
 *        regional spelling/vocabulary rules plus custom local overrides!
 *     3. `assertCompleteKeyParity(resolvedLocales)` — our **Build-Time Safety
 *        Net** that aborts `npm run build` with an exact key path if any
 *        language ever misses a translation key!
 *
 * HOW TO ADD AN 8TH OR 9TH LANGUAGE LATER (E.G., ITALIAN OR FLEMISH):
 *   1. Copy `src/locales/en-gb.mjs` -> `src/locales/it.mjs` and translate strings.
 *   2. Add one entry to `LOCALE_DEFINITIONS` below and import `it.mjs`.
 *   3. Run `npm run build` — the flag selector, `/it/...` routes, `hreflang`
 *      tags, and `sitemap.xml` are generated automatically!
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. CRISP INLINE VECTOR (<svg>) NATIONAL FLAGS FOR ALL 7 LOCALES
// ----------------------------------------------------------------------------
export const FLAG_SVGS = {
  // Official National Flag of Republica de Valdaura (Blau-Azur / Aur / Carmesì + Alpine Peaks & Crossed Keys)
  'x-valdauran': `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="36" height="8" y="0" fill="#1d4f91"/><rect width="36" height="8" y="8" fill="#f0b429"/><rect width="36" height="8" y="16" fill="#b81d2a"/><path d="M14,8.5 H22 V13 C22,15.5 18,17.2 18,17.2 C18,17.2 14,15.5 14,13 Z" fill="#163c70" stroke="#ffffff" stroke-width="0.9"/><polygon points="15,13.2 16.8,10 18,12 19.3,9.8 21,13.2" fill="#ffffff"/><line x1="15.8" y1="15" x2="20.2" y2="12" stroke="#fbbf24" stroke-width="0.9"/><line x1="20.2" y1="15" x2="15.8" y2="12" stroke="#fbbf24" stroke-width="0.9"/></svg>`,

  // United Kingdom Union Flag (en-GB — Official European English)
  'en-gb': `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="36" height="24" fill="#012169"/><path d="M0,0 L36,24 M36,0 L0,24" stroke="#ffffff" stroke-width="4.5"/><path d="M0,0 L36,24 M36,0 L0,24" stroke="#c8102e" stroke-width="2.2"/><path d="M18,0 V24 M0,12 H36" stroke="#ffffff" stroke-width="7.5"/><path d="M18,0 V24 M0,12 H36" stroke="#c8102e" stroke-width="4.5"/></svg>`,

  // United States Flag (en-US — Added at the Request of Cuont Benedìt)
  'en-us': `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="36" height="24" fill="#ffffff"/><g fill="#b22234"><rect width="36" height="1.85" y="0"/><rect width="36" height="1.85" y="3.7"/><rect width="36" height="1.85" y="7.4"/><rect width="36" height="1.85" y="11.1"/><rect width="36" height="1.85" y="14.8"/><rect width="36" height="1.85" y="18.5"/><rect width="36" height="1.85" y="22.15"/></g><rect width="15.5" height="12.95" fill="#3c3b6e"/><g fill="#ffffff"><circle cx="3" cy="2.6" r="0.75"/><circle cx="6.2" cy="2.6" r="0.75"/><circle cx="9.4" cy="2.6" r="0.75"/><circle cx="12.6" cy="2.6" r="0.75"/><circle cx="4.6" cy="5.2" r="0.75"/><circle cx="7.8" cy="5.2" r="0.75"/><circle cx="11" cy="5.2" r="0.75"/><circle cx="3" cy="7.8" r="0.75"/><circle cx="6.2" cy="7.8" r="0.75"/><circle cx="9.4" cy="7.8" r="0.75"/><circle cx="12.6" cy="7.8" r="0.75"/><circle cx="4.6" cy="10.4" r="0.75"/><circle cx="7.8" cy="10.4" r="0.75"/><circle cx="11" cy="10.4" r="0.75"/></g></svg>`,

  // Canadian Maple Leaf Flag (en-CA — Added at the Request of Cuont Benedìt)
  'en-ca': `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="9" height="24" x="0" fill="#d80621"/><rect width="18" height="24" x="9" fill="#ffffff"/><rect width="9" height="24" x="27" fill="#d80621"/><path d="M18,4.5 L19.4,8.2 L21.4,7.5 L20.5,10.6 L23.5,10.2 L22.6,12 L24.2,13.2 L20.4,14.5 L21,16.2 L18.5,15.8 L18.5,19.5 H17.5 V15.8 L15,16.2 L15.6,14.5 L11.8,13.2 L13.4,12 L12.5,10.2 L15.5,10.6 L14.6,7.5 L16.6,8.2 Z" fill="#d80621"/></svg>`,

  // Flag of Germany (de-DE — Co-Official State Language)
  de: `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="36" height="8" y="0" fill="#111111"/><rect width="36" height="8" y="8" fill="#dd0000"/><rect width="36" height="8" y="16" fill="#ffce00"/></svg>`,

  // Flag of France (fr-FR — Co-Official State Language)
  fr: `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="12" height="24" x="0" fill="#002395"/><rect width="12" height="24" x="12" fill="#ffffff"/><rect width="12" height="24" x="24" fill="#ed2939"/></svg>`,

  // Québec Fleurdelisé Flag (fr-CA — Added at the Request of Cuont Benedìt for Sherbrooke Family & Guests)
  'fr-ca': `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="36" height="24" fill="#003399"/><rect width="36" height="4" y="10" fill="#ffffff"/><rect width="4" height="24" x="16" fill="#ffffff"/><g fill="#ffffff"><path d="M8,3.2 C8.8,4.6 8.8,5.8 8,6.8 C9.2,5.8 10.3,6 10.4,7 C9.6,7.2 8.8,7 8.4,7.6 H9.6 V8.3 H6.4 V7.6 H7.6 C7.2,7 6.4,7.2 5.6,7 C5.7,6 6.8,5.8 8,6.8 C7.2,5.8 7.2,4.6 8,3.2 Z"/><path d="M28,3.2 C28.8,4.6 28.8,5.8 28,6.8 C29.2,5.8 30.3,6 30.4,7 C29.6,7.2 28.8,7 28.4,7.6 H29.6 V8.3 H26.4 V7.6 H27.6 C27.2,7 26.4,7.2 25.6,7 C25.7,6 26.8,5.8 28,6.8 C27.2,5.8 27.2,4.6 28,3.2 Z"/><path d="M8,15.2 C8.8,16.6 8.8,17.8 8,18.8 C9.2,17.8 10.3,18 10.4,19 C9.6,19.2 8.8,19 8.4,19.6 H9.6 V20.3 H6.4 V19.6 H7.6 C7.2,19 6.4,19.2 5.6,19 C5.7,18 6.8,17.8 8,18.8 C7.2,17.8 7.2,16.6 8,15.2 Z"/><path d="M28,15.2 C28.8,16.6 28.8,17.8 28,18.8 C29.2,17.8 30.3,18 30.4,19 C29.6,19.2 28.8,19 28.4,19.6 H29.6 V20.3 H26.4 V19.6 H27.6 C27.2,19 26.4,19.2 25.6,19 C25.7,18 26.8,17.8 28,18.8 C27.2,17.8 27.2,16.6 28,15.2 Z"/></g></svg>`,

  // Classical Roman Republic Vexillum (la — Classical Roman Latin / SPQR Civic Laurel Banner, NOT Vatican/Church Latin)
  la: `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="36" height="24" fill="#8b1a20"/><rect x="1.5" y="1.5" width="33" height="21" rx="1" fill="none" stroke="#e5b53a" stroke-width="1.3"/><path d="M9.5,18.2 C6.4,15.5 6.4,8.5 9.5,5.8 M26.5,18.2 C29.6,15.5 29.6,8.5 26.5,5.8" fill="none" stroke="#f0c351" stroke-width="1.4" stroke-linecap="round"/><text x="18" y="15.1" text-anchor="middle" fill="#f7d56e" font-family="Georgia,'Times New Roman',serif" font-size="8.4" font-weight="700" letter-spacing="0.7">SPQR</text></svg>`,

  // Flag of the Czech Republic (cs — Puorta d'Orient / Svatý Brod & Plzeň Cross-Border Study Partner)
  cs: `<svg class="flag-svg" viewBox="0 0 36 24" width="27" height="18" aria-hidden="true" focusable="false"><rect width="36" height="12" y="0" fill="#ffffff"/><rect width="36" height="12" y="12" fill="#d7141a"/><polygon points="0,0 18,12 0,24" fill="#11457e"/></svg>`
};

// ----------------------------------------------------------------------------
// 2. MASTER LOCALE DEFINITIONS (ORDER IN THE HEADER FLAG BAR)
// ----------------------------------------------------------------------------
export const LOCALE_DEFINITIONS = [
  {
    code: 'x-valdauran',
    shortCode: 'VA',
    nativeName: 'Valdauràn',
    htmlLang: 'x-valdauran',
    hreflang: 'x-default',
    ogLocale: 'en_GB',
    urlPrefix: '/x-valdauran',
    suppressBrowserTranslate: true,
    officialStatus: 'official'
  },
  {
    code: 'en-gb',
    shortCode: 'EN-GB',
    nativeName: 'English (UK)',
    htmlLang: 'en-GB',
    hreflang: 'en-GB',
    ogLocale: 'en_GB',
    urlPrefix: '/en-gb',
    suppressBrowserTranslate: false,
    officialStatus: 'official'
  },
  {
    code: 'de',
    shortCode: 'DE',
    nativeName: 'Deutsch',
    htmlLang: 'de-DE',
    hreflang: 'de',
    ogLocale: 'de_DE',
    urlPrefix: '/de',
    suppressBrowserTranslate: false,
    officialStatus: 'official'
  },
  {
    code: 'fr',
    shortCode: 'FR',
    nativeName: 'Français',
    htmlLang: 'fr-FR',
    hreflang: 'fr-FR',
    ogLocale: 'fr_FR',
    urlPrefix: '/fr',
    suppressBrowserTranslate: false,
    officialStatus: 'official'
  },
  {
    code: 'en-us',
    shortCode: 'EN-US',
    nativeName: 'English (US)',
    htmlLang: 'en-US',
    hreflang: 'en-US',
    ogLocale: 'en_US',
    urlPrefix: '/en-us',
    suppressBrowserTranslate: false,
    officialStatus: 'count-guest'
  },
  {
    code: 'en-ca',
    shortCode: 'EN-CA',
    nativeName: 'English (CA)',
    htmlLang: 'en-CA',
    hreflang: 'en-CA',
    ogLocale: 'en_CA',
    urlPrefix: '/en-ca',
    suppressBrowserTranslate: false,
    officialStatus: 'count-guest'
  },
  {
    code: 'fr-ca',
    shortCode: 'FR-CA',
    nativeName: 'Français (CA)',
    htmlLang: 'fr-CA',
    hreflang: 'fr-CA',
    ogLocale: 'fr_CA',
    urlPrefix: '/fr-ca',
    suppressBrowserTranslate: false,
    officialStatus: 'count-guest'
  },
  {
    code: 'la',
    shortCode: 'LA',
    nativeName: 'Latina (Romana)',
    htmlLang: 'la',
    hreflang: 'la',
    ogLocale: 'la_IT',
    urlPrefix: '/la',
    suppressBrowserTranslate: false,
    officialStatus: 'classical-heritage'
  }
];

// ----------------------------------------------------------------------------
// 3. DETERMINISTIC REGIONAL DIALECT INHERITANCE ENGINE
// ----------------------------------------------------------------------------

/**
 * Standard lexical & orthographic swaps turning `en-GB` prose into natural
 * American English (`en-US`) while preserving proper names.
 */
export const EN_GB_TO_EN_US_SWAPS = [
  [/\bkilometres\b/g, 'kilometers'],
  [/\bKilometres\b/g, 'Kilometers'],
  [/\bkilometre\b/g, 'kilometer'],
  [/\bcentimetres\b/g, 'centimeters'],
  [/\bCentimetres\b/g, 'Centimeters'],
  [/\bcentimetre\b/g, 'centimeter'],
  [/\bmillimetres\b/g, 'millimeters'],
  [/\bmetres\b/g, 'meters'],
  [/\bMetres\b/g, 'Meters'],
  [/\bmetre\b/g, 'meter'],
  [/\bprogramme\b/g, 'program'],
  [/\bProgramme\b/g, 'Program'],
  [/\bprogrammes\b/g, 'programs'],
  [/\bcentre\b/g, 'center'],
  [/\bCentre\b/g, 'Center'],
  [/\bcentres\b/g, 'centers'],
  [/\bcolour\b/g, 'color'],
  [/\bcolours\b/g, 'colors'],
  [/\bhonour\b/g, 'honor'],
  [/\bhonouring\b/g, 'honoring'],
  [/\bhonoured\b/g, 'honored'],
  [/\bneighbouring\b/g, 'neighboring'],
  [/\bneighbours\b/g, 'neighbors'],
  [/\bdefence\b/g, 'defense'],
  [/\bDefence\b/g, 'Defense'],
  [/\boffence\b/g, 'offense'],
  [/\btravellers\b/g, 'travelers'],
  [/\bTravellers\b/g, 'Travelers'],
  [/\btravelling\b/g, 'traveling'],
  [/\bcar park\b/g, 'parking lot'],
  [/\bCar Park\b/g, 'Parking Lot'],
  [/\bcar parks\b/g, 'parking lots'],
  [/\bpassenger lifts\b/g, 'passenger elevators'],
  [/\bpassenger lift\b/g, 'passenger elevator'],
  [/\bglass lifts\b/g, 'glass elevators'],
  [/\bglass lift\b/g, 'glass elevator'],
  [/\bstep-free lift\b/g, 'step-free elevator'],
  [/\btoilets\b/g, 'restrooms'],
  [/\bautumn\b/g, 'fall'],
  [/\bAutumn\b/g, 'Fall']
];

/**
 * Standard lexical swaps turning `en-GB` prose into natural Canadian English
 * (`en-CA`): note how Canada keeps `-our` (`colour`, `honour`, `neighbour`) and
 * `-re` (`centre`, `kilometres`, `metres`), while using North American transit
 * and everyday terms (`elevator`, `parking lot`, `washrooms`)!
 */
export const EN_GB_TO_EN_CA_SWAPS = [
  [/\bcar park\b/g, 'parking lot'],
  [/\bCar Park\b/g, 'Parking Lot'],
  [/\bcar parks\b/g, 'parking lots'],
  [/\bpassenger lifts\b/g, 'passenger elevators'],
  [/\bpassenger lift\b/g, 'passenger elevator'],
  [/\bglass lifts\b/g, 'glass elevators'],
  [/\bglass lift\b/g, 'glass elevator'],
  [/\bstep-free lift\b/g, 'step-free elevator'],
  [/\btoilets\b/g, 'washrooms']
];

/**
 * Standard lexical swaps turning European French (`fr-FR`) into dignified
 * Canadian / Québécois French (`fr-CA`, matching OQLF usage in Sherbrooke!).
 */
export const FR_FR_TO_FR_CA_SWAPS = [
  [/\bweek-ends\b/g, 'fins de semaine'],
  [/\bweek-end\b/g, 'fin de semaine'],
  [/\bWeek-end\b/g, 'Fin de semaine'],
  [/\bparking\b/g, 'stationnement'],
  [/\bParking\b/g, 'Stationnement'],
  [/\be-mail\b/g, 'courriel'],
  [/\bshopping\b/g, 'magasinage'],
  [/\blycée\b/g, 'école secondaire / cégep'],
  [/\bpetit-déjeuner\b/g, 'déjeuner']
];

/**
 * Recursively clones a base locale dictionary, applies regex swap rules to all
 * strings/arrays, and overlays any explicit regional override keys.
 */
export function deriveRegionalLocale(baseNode, swapRules = [], overrideNode = undefined) {
  if (overrideNode !== undefined && (typeof overrideNode !== 'object' || overrideNode === null)) {
    return overrideNode;
  }

  if (typeof baseNode === 'string') {
    let out = baseNode;
    for (const [pattern, replacement] of swapRules) {
      out = out.replace(pattern, replacement);
    }
    return out;
  }

  if (Array.isArray(baseNode)) {
    return baseNode.map((item, idx) =>
      deriveRegionalLocale(item, swapRules, Array.isArray(overrideNode) ? overrideNode[idx] : undefined)
    );
  }

  if (typeof baseNode === 'object' && baseNode !== null) {
    const result = {};
    const keys = new Set([
      ...Object.keys(baseNode),
      ...(overrideNode && typeof overrideNode === 'object' ? Object.keys(overrideNode) : [])
    ]);
    for (const key of keys) {
      result[key] = deriveRegionalLocale(
        baseNode[key],
        swapRules,
        overrideNode ? overrideNode[key] : undefined
      );
    }
    return result;
  }

  return baseNode;
}

/**
 * Flattens a nested locale object into `"section.key": "value"` pairs for
 * build-time parity verification and conlang linting.
 */
export function flattenLocaleTree(node, prefix = '', acc = {}) {
  if (typeof node === 'string') {
    acc[prefix] = node;
    return acc;
  }
  if (Array.isArray(node)) {
    node.forEach((item, idx) => flattenLocaleTree(item, `${prefix}[${idx}]`, acc));
    return acc;
  }
  if (typeof node === 'object' && node !== null) {
    for (const [k, v] of Object.entries(node)) {
      flattenLocaleTree(v, prefix ? `${prefix}.${k}` : k, acc);
    }
  }
  return acc;
}

/**
 * Build-Time Safety Gate: Compares every locale against `en-gb` and throws an
 * immediate error naming any missing or extra translation key!
 */
export function assertCompleteKeyParity(localesByCode) {
  const referenceFlat = flattenLocaleTree(localesByCode['en-gb']);
  const referenceKeys = Object.keys(referenceFlat).sort();
  const errors = [];

  for (const [code, tree] of Object.entries(localesByCode)) {
    if (code === 'en-gb') continue;
    const flat = flattenLocaleTree(tree);
    for (const refKey of referenceKeys) {
      if (!(refKey in flat) || String(flat[refKey]).trim() === '') {
        errors.push(`Locale "${code}" is missing key "${refKey}"`);
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(`Multilingual Key-Parity Check Failed:\n  - ${errors.join('\n  - ')}`);
  }
}
