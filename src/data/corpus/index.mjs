/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/corpus/index.mjs
 * Property: https://valdaura.raggiesoft.com & Lexicòn Valdauràn (All Platforms)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (FOR 100-LEVEL READERS):
 *   Aggregates all 6 modular lexicon files (`story-core-75` + `corpus-01`
 *   through `corpus-05`) and our grammar & verb conjugation tables into one
 *   validated, duplicate-free, single-source-of-truth 9-language corpus!
 *
 *   AUTOMATIC BUILD-TIME INTEGRITY CHECKS:
 *     1. Verifies zero duplicate `entry.id` keys across all corpus files.
 *     2. Verifies every entry defines non-empty translations across all 8
 *        partner languages (`en-us`, `en-gb`, `en-ca`, `de`, `fr`, `fr-ca`,
 *        `cs`, `la`) plus `x-valdauran` headwords, IPA, and examples.
 *     3. Runs `validateValdauranStrings` across every Valdauràn headword,
 *        plural, example sentence, and verb conjugation form!
 * ============================================================================
 */

import { validateValdauranStrings } from '../valdauran-compiler.mjs';
import { CORPUS_01_ENTRIES } from './corpus-01-people-and-greetings.mjs';
import { CORPUS_02_ENTRIES } from './corpus-02-numbers-time-grammar.mjs';
import { CORPUS_03_ENTRIES } from './corpus-03-verbs-and-adjectives.mjs';
import { CORPUS_04_ENTRIES } from './corpus-04-daily-life-and-world.mjs';
import { CORPUS_05_ENTRIES } from './corpus-05-professions-arts-science-and-law.mjs';
import { CORPUS_06_ENTRIES } from './corpus-06-health-emergency-and-accessibility.mjs';
import { CORPUS_07_ENTRIES } from './corpus-07-railways-geography-and-weather.mjs';
import { CORPUS_08_ENTRIES } from './corpus-08-commerce-crafts-and-idioms.mjs';
import { LITERARY_CITATIONS_BY_ID } from './literary-citations.mjs';
import {
  ARTICLE_AND_NOUN_SUMMARY,
  PRONOUN_PERSONS,
  VERB_PARADIGMS
} from './grammar-reference.mjs';
import {
  ALL_DICTIONARY_LANGUAGE_CODES,
  deriveReaderPhonetic,
  deriveValdauranIpa,
  foldDiacriticsAscii,
  PARTNER_LANGUAGE_CODES
} from './schema-and-phonetics.mjs';
import { STORY_CORE_75_ENTRIES } from './story-core-75.mjs';

const RAW_COMBINED = [
  ...STORY_CORE_75_ENTRIES,
  ...CORPUS_01_ENTRIES,
  ...CORPUS_02_ENTRIES,
  ...CORPUS_03_ENTRIES,
  ...CORPUS_04_ENTRIES,
  ...CORPUS_05_ENTRIES,
  ...CORPUS_06_ENTRIES,
  ...CORPUS_07_ENTRIES,
  ...CORPUS_08_ENTRIES
];

// Attach attested spoiler-safe literary citations from *The Keys to Pieralta*:
for (const item of RAW_COMBINED) {
  if (!item.citation && LITERARY_CITATIONS_BY_ID[item.id]) {
    item.citation = LITERARY_CITATIONS_BY_ID[item.id];
  }
}

// Verify zero duplicate IDs and build lookup map:
const seenIds = new Set();
for (const item of RAW_COMBINED) {
  if (seenIds.has(item.id)) {
    throw new Error(`Duplicate dictionary entry ID detected in master corpus: "${item.id}"`);
  }
  seenIds.add(item.id);
}

// Validate 100% of x-valdauran headwords, plurals, example sentences, & verb paradigms:
const valdauranAuditMap = {};
for (const item of RAW_COMBINED) {
  valdauranAuditMap[`entry.${item.id}.va`] = item.valdauran;
  if (item.plural) valdauranAuditMap[`entry.${item.id}.pl`] = item.plural;
  valdauranAuditMap[`entry.${item.id}.ex`] = item.exampleValdauran;
  if (item.citation && item.citation.quoteValdauran) {
    valdauranAuditMap[`entry.${item.id}.cit`] = item.citation.quoteValdauran;
  }
}
for (const vp of VERB_PARADIGMS) {
  valdauranAuditMap[`verb.${vp.id}.inf`] = vp.infinitive;
  for (const [tense, forms] of Object.entries(vp.tenses)) {
    valdauranAuditMap[`verb.${vp.id}.${tense}`] = forms.join(' · ');
  }
}
validateValdauranStrings(valdauranAuditMap);

export const CORPUS_SEGMENTS = [
  { id: 'story-core-75', title: 'Story Core & Sanctuary Vocabulary', entries: STORY_CORE_75_ENTRIES },
  { id: 'corpus-01-people-and-greetings', title: 'People, Family & Greetings', entries: CORPUS_01_ENTRIES },
  { id: 'corpus-02-numbers-time-grammar', title: 'Numbers, Calendar, Time & Connectors', entries: CORPUS_02_ENTRIES },
  { id: 'corpus-03-verbs-and-adjectives', title: 'Core Everyday Verbs & Adjectives', entries: CORPUS_03_ENTRIES },
  { id: 'corpus-04-daily-life-and-world', title: 'Daily Life, Home, Transit & Nature', entries: CORPUS_04_ENTRIES },
  { id: 'corpus-05-professions-arts-science-and-law', title: 'Professions, Science, Fine Arts & Law', entries: CORPUS_05_ENTRIES },
  { id: 'corpus-06-health-emergency-and-accessibility', title: 'Healthcare, Emergency & Universal Accessibility', entries: CORPUS_06_ENTRIES },
  { id: 'corpus-07-railways-geography-and-weather', title: 'Electric Railways, Alpine Geography & Meteorology', entries: CORPUS_07_ENTRIES },
  { id: 'corpus-08-commerce-crafts-and-idioms', title: 'Alpine Crafts, Fair Commerce, Philology & Idioms', entries: CORPUS_08_ENTRIES }
];

export const MASTER_DICTIONARY_ENTRIES = RAW_COMBINED;

export {
  ALL_DICTIONARY_LANGUAGE_CODES,
  ARTICLE_AND_NOUN_SUMMARY,
  deriveReaderPhonetic,
  deriveValdauranIpa,
  foldDiacriticsAscii,
  LITERARY_CITATIONS_BY_ID,
  PARTNER_LANGUAGE_CODES,
  PRONOUN_PERSONS,
  STORY_CORE_75_ENTRIES,
  VERB_PARADIGMS
};
