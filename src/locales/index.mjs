/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/index.mjs
 * Property: https://valdaura.raggiesoft.com (2-Way `en-US` <-> `Valdauràn` Aggregator)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Aggregates the primary `en-US` and opt-in worldbuilding `x-valdauran`
 *   site chrome dictionaries and runs `assertCompleteKeyParity` plus
 *   `validateValdauranStrings` at build time.
 *   (Note: On `valdaura.raggiesoft.com`, the in-universe 9-language Learners'
 *   Lexicon & Etymology Dictionary in `src/data/learner-dictionary.mjs` and
 *   `src/data/corpus/*` remains 100% preserved.)
 * ============================================================================
 */

import { validateValdauranStrings } from '../data/valdauran-compiler.mjs';
import { EN_US } from './en-us.mjs';
import {
  assertCompleteKeyParity,
  FLAG_SVGS,
  flattenLocaleTree,
  LOCALE_DEFINITIONS
} from './registry.mjs';
import { X_VALDAURAN } from './x-valdauran.mjs';

export const LOCALES_BY_CODE = {
  'en-us': EN_US,
  'x-valdauran': X_VALDAURAN
};

assertCompleteKeyParity(LOCALES_BY_CODE);
validateValdauranStrings(flattenLocaleTree(X_VALDAURAN));

export { FLAG_SVGS, flattenLocaleTree, LOCALE_DEFINITIONS };
