/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/index.mjs
 * Property: https://valdaura.raggiesoft.com (8-Locale Aggregator & Validator)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Imports all 8 locale dictionaries (including Classical Roman Latin `la`),
 *   runs our two automatic compile-time safety gates (`assertCompleteKeyParity`
 *   across all 8 languages + `validateValdauranStrings` on `x-valdauran`), and
 *   exports a single ready-to-render `LOCALES_BY_CODE` map for `scripts/build.mjs`!
 * ============================================================================
 */

import { validateValdauranStrings } from '../data/valdauran-compiler.mjs';
import { DE } from './de.mjs';
import { EN_CA } from './en-ca.mjs';
import { EN_GB } from './en-gb.mjs';
import { EN_US } from './en-us.mjs';
import { FR_CA } from './fr-ca.mjs';
import { FR_FR } from './fr.mjs';
import { LA } from './la.mjs';
import {
  assertCompleteKeyParity,
  FLAG_SVGS,
  flattenLocaleTree,
  LOCALE_DEFINITIONS
} from './registry.mjs';
import { X_VALDAURAN } from './x-valdauran.mjs';

export const LOCALES_BY_CODE = {
  'x-valdauran': X_VALDAURAN,
  'en-gb': EN_GB,
  'en-us': EN_US,
  'en-ca': EN_CA,
  de: DE,
  fr: FR_FR,
  'fr-ca': FR_CA,
  la: LA
};

// Gate 1: Verify every locale has 100% of the keys defined in `en-gb.mjs`.
assertCompleteKeyParity(LOCALES_BY_CODE);

// Gate 2: Verify `x-valdauran` obeys all 6 deterministic sound-shift & grave-accent laws.
validateValdauranStrings(flattenLocaleTree(X_VALDAURAN));

export { FLAG_SVGS, flattenLocaleTree, LOCALE_DEFINITIONS };
