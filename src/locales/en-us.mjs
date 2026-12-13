/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/en-us.mjs
 * Property: https://valdaura.raggiesoft.com (American English `en-US` Edition)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Added at the personal request of Virginia Beach–born Cuont Benedìt Pier de
 *   Valbrun! Instead of duplicating 275 lines of English prose, this file
 *   calls `deriveRegionalLocale(EN_GB, EN_GB_TO_EN_US_SWAPS, overrides)` so
 *   every update in `en-gb.mjs` automatically flows into `en-us.mjs` with
 *   American spelling (*meters, kilometers, elevators, parking lot, program,
 *   center, honor, fall*) while keeping European measurements properly Metric!
 * ============================================================================
 */

import { EN_GB } from './en-gb.mjs';
import { deriveRegionalLocale, EN_GB_TO_EN_US_SWAPS } from './registry.mjs';

export const EN_US = deriveRegionalLocale(EN_GB, EN_GB_TO_EN_US_SWAPS, {
  meta: {
    countLocaleBadge:
      'U.S. English (EN-US), Canadian English (EN-CA), and Canadian French (FR-CA) editions are published at the personal request of Virginia Beach–born Cuont Benedìt Pier de Valbrun.'
  }
});
