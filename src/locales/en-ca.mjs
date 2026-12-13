/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/en-ca.mjs
 * Property: https://valdaura.raggiesoft.com (Canadian English `en-CA` Edition)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Added at the personal request of Cuont Benedìt Pier de Valbrun in honour
 *   of Valdaura's Canadian Armed Forces neighbours and visitors! Inherits from
 *   `en-gb.mjs`—preserving Canadian `-our` (`honour`, `colour`, `neighbour`)
 *   and `-re` (`centre`, `metres`, `kilometres`) orthography while applying
 *   Canadian everyday vocabulary (`elevators`, `parking lot`, `washrooms`).
 * ============================================================================
 */

import { EN_GB } from './en-gb.mjs';
import { deriveRegionalLocale, EN_GB_TO_EN_CA_SWAPS } from './registry.mjs';

export const EN_CA = deriveRegionalLocale(EN_GB, EN_GB_TO_EN_CA_SWAPS, {
  meta: {
    countLocaleBadge:
      'Canadian English (EN-CA), Canadian French (FR-CA), and U.S. English (EN-US) editions are published at the personal request of Cuont Benedìt Pier de Valbrun in honour of his Canadian and American family circle.'
  }
});
