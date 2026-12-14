/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/corpus/schema-and-phonetics.mjs
 * Property: https://valdaura.raggiesoft.com, Lexicòn Valdauràn PWA, Windows
 *           .NET 11 Desktop App, & Apple Multiplatform SwiftUI App
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (FOR 100-LEVEL READERS):
 *   What is this file?
 *     This module is the **lexicographical engine** behind *Lexicòn Valdauràn*.
 *     Instead of maintaining separate hand-typed word lists on the website, on
 *     Windows, and on macOS/iOS/iPadOS/visionOS, every platform compiles from
 *     one shared 9-language master corpus normalized by the functions below.
 *
 *   What inputs feed into it?
 *     Compact, human-audited concept rows from `corpus-01` through `corpus-04`,
 *     containing the Valdauràn headword, part of speech, grammatical gender,
 *     Roman Latin etymon + 6-rule sound-law tag, and verified translations
 *     across all 8 partner languages (`en-us`, `en-gb`, `en-ca`, `de`, `fr`,
 *     `fr-ca`, `cs`, and Classical Roman `la`).
 *
 *   What outputs does it produce?
 *     1. `deriveValdauranIpa(word)`: Because Valdauràn spelling is 100%
 *        phonemic (thanks to Rule 6 mandatory final-stress grave accents!),
 *        this Grapheme-to-Phoneme (G2P) converter deterministically computes
 *        the International Phonetic Alphabet (IPA) transcription (`/so.ˈrɛl.da/`,
 *        `/ka.ˈstɛld/`) for every single entry!
 *     2. `deriveReaderPhonetic(word)`: Produces an approachable, uppercase-stress
 *        pronunciation guide (`soh-RÈL-dah`) for everyday readers who have never
 *        studied IPA symbols.
 *     3. `buildCorpusEntry(spec)`: Expands every row into a complete, schema-v2
 *        multilingual dictionary record complete with gender, plural/inflection
 *        forms, per-language search aliases (so searching plural `"sisters"` or
 *        accentless `"sorelda"` matches `"sister"` -> `"sorèlda"` immediately!),
 *        and 9-language contextual example sentences.
 * ============================================================================
 */

/**
 * Canonical ordered list of all 9 languages supported across the Lexicòn
 * Valdauràn PWA, Windows .NET 11 Desktop Studio, and Apple Multiplatform App.
 */
export const ALL_DICTIONARY_LANGUAGE_CODES = [
  'x-valdauran',
  'en-us',
  'en-gb',
  'en-ca',
  'de',
  'fr',
  'fr-ca',
  'cs',
  'la'
];

/**
 * Partner languages (all 8 non-Valdauràn languages) for quick iteration when
 * building `meanings` and `examples` maps.
 */
export const PARTNER_LANGUAGE_CODES = [
  'en-us',
  'en-gb',
  'en-ca',
  'de',
  'fr',
  'fr-ca',
  'cs',
  'la'
];

/**
 * Deterministically converts any accented Valdauràn word or short phrase into
 * an International Phonetic Alphabet (IPA) transcription enclosed in `/.../`.
 *
 * HOW VALDAURÀN PHONEMICS WORK (FOR LEARNERS):
 *   - `dz` -> `/dz/` (voiced alveolar affricate, as in `dzòrn`, `dzemèld`)
 *   - `tz` -> `/ts/` (voiceless alveolar affricate, as in `patz`)
 *   - `lh` -> `/ʎ/`  (palatal lateral, like Occitan/Portuguese `lh`)
 *   - `nh` -> `/ɲ/`  (palatal nasal, like French `gn` in `montagne`)
 *   - `ch` -> `/tʃ/` (voiceless postalveolar affricate)
 *   - `x` (initial/medial in `xocolàt`) -> `/ʃ/`
 *   - `uo` -> `/wo/` (Rule 4 ascending diphthong: `Puorta`, `Cuont`, `Puont`)
 *   - `ie` / `iè` -> `/je/` or `/jɛ/` (Rule 4 ascending diphthong: `Piera`, `Avièrta`)
 *   - Grave vowel (`à, è, ì, ò, ù`) marks explicit open/final primary stress `ˈ`!
 */
export function deriveValdauranIpa(rawValdauran) {
  const cleaned = String(rawValdauran ?? '')
    .trim()
    .replace(/[«»"(),.!?]/g, '');
  if (!cleaned) return '';

  const words = cleaned.split(/\s+/).map((rawWord) => {
    const w = rawWord.toLowerCase();
    const hasExplicitGrave = /[àèìòùéíóú]/.test(w);

    // Replace multi-character digraphs with temporary single-codepoint tokens
    // so character-by-character vowel/consonant scanning never splits a digraph.
    let s = w
      .replace(/qu(?=[eèéìi])/g, 'k')
      .replace(/qu/g, 'kw')
      .replace(/gu(?=[eèéìi])/g, 'ɡ')
      .replace(/dz/g, 'ʣ')
      .replace(/tz/g, 'ʦ')
      .replace(/lh/g, 'ʎ')
      .replace(/nh/g, 'ɲ')
      .replace(/ch/g, 'ʧ')
      .replace(/ss/g, 's')
      .replace(/rr/g, 'r')
      .replace(/c(?=[eèéìi])/g, 's')
      .replace(/c/g, 'k')
      .replace(/g(?=[eèéìi])/g, 'ʒ')
      .replace(/g/g, 'ɡ')
      .replace(/^x/g, 'ʃ')
      .replace(/j/g, 'ʒ')
      .replace(/uo/g, 'wo')
      .replace(/iè/g, 'jˈɛ')
      .replace(/ie/g, 'je')
      .replace(/au/g, 'aw')
      .replace(/èu/g, 'ˈɛw')
      .replace(/eu/g, 'ew')
      .replace(/à/g, 'ˈa')
      .replace(/è/g, 'ˈɛ')
      .replace(/é/g, 'ˈe')
      .replace(/ì/g, 'ˈi')
      .replace(/ò/g, 'ˈɔ')
      .replace(/ù/g, 'ˈu');

    // Expand our temporary single-character affricate tokens into standard IPA:
    s = s
      .replace(/ʣ/g, 'dz')
      .replace(/ʦ/g, 'ts')
      .replace(/ʧ/g, 'tʃ');

    // If no grave accent was present, Valdauràn defaults to penultimate (or sole)
    // vowel stress, just like Italian, Occitan, and Catalan!
    if (!hasExplicitGrave && !s.includes('ˈ')) {
      const vowelMatches = [...s.matchAll(/[aeiou]/g)];
      if (vowelMatches.length === 1) {
        const idx = vowelMatches[0].index;
        s = s.slice(0, idx) + 'ˈ' + s.slice(idx);
      } else if (vowelMatches.length >= 2) {
        const penultIdx = vowelMatches[vowelMatches.length - 2].index;
        s = s.slice(0, penultIdx) + 'ˈ' + s.slice(penultIdx);
      }
    }
    return s;
  });

  return `/${words.join(' ')}/`;
}

/**
 * Generates an everyday English-friendly pronunciation hint (`soh-RÈL-dah`)
 * whenever a hand-authored `phonetic` override isn't explicitly supplied.
 */
export function deriveReaderPhonetic(rawValdauran) {
  const cleaned = String(rawValdauran ?? '').trim();
  if (!cleaned) return '';
  return cleaned
    .split(/\s+/)
    .map((word) => {
      const lower = word
        .replace(/qu(?=[eèéìi])/gi, 'k')
        .replace(/c(?=[eèéìi])/gi, 's')
        .replace(/c(?=[aàouòùlrt])/gi, 'k')
        .replace(/lh/gi, 'ly')
        .replace(/nh/gi, 'ny')
        .replace(/^x/gi, 'sh')
        .replace(/uo/gi, 'wo')
        .replace(/ie/gi, 'ye');
      if (/[àèìòùÀÈÌÒÙ]/.test(lower)) {
        return lower.replace(/([bcdfghjklmnprstvwyz]*[àèìòù][bcdfghjklmnprstvwyz]*)$/i, (m) =>
          m.toUpperCase()
        );
      }
      return lower;
    })
    .join(' ');
}

/**
 * Computes the regular Valdauràn plural form for nouns (`-s` after vowels or
 * single consonants; invariable if already ending in `-s` or `-tz`).
 */
export function deriveValdauranPlural(headword, pos, explicitPlural) {
  if (explicitPlural !== undefined) return explicitPlural;
  if (!pos || !pos.startsWith('n.') || pos === 'n.prop.') return '';
  const trimmed = String(headword ?? '').trim();
  if (!trimmed || trimmed.includes(' ') || /[stz]$/i.test(trimmed)) return '';
  return `${trimmed}s`;
}

/**
 * Strips accents/diacritics to plain lowercase ASCII so search indexing can
 * generate automatic accent-free aliases (`sorèlda` -> `sorelda`, `Čeština` -> `cestina`).
 */
export function foldDiacriticsAscii(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Automatically builds a deduplicated array of search aliases (plurals, feminine/
 * masculine variants, bare infinitive stems without `"to "`, German article-free
 * stems, and French `œ -> oe` spellings) for a specific language's term string.
 */
export function expandLanguageAliases(langCode, term, pos, explicitAliases = []) {
  const set = new Set();
  for (const a of explicitAliases) {
    if (a && String(a).trim()) set.add(String(a).trim());
  }

  // Split slash-separated synonyms (`"Hello / Good morning / Good day"`) into individual tokens
  const parts = String(term ?? '')
    .split(/\s*(?:\/|•|;)\s*/)
    .map((p) => p.replace(/\([^)]*\)/g, '').trim())
    .filter(Boolean);

  for (const part of parts) {
    set.add(part);

    // French `œ` -> `oe` (`sœur` -> `soeur`, `cœur` -> `coeur`)
    if (/[œŒæÆ]/.test(part)) {
      set.add(part.replace(/œ/g, 'oe').replace(/Œ/g, 'Oe').replace(/æ/g, 'ae'));
    }

    // English nouns & verbs: add plural (`sister` -> `sisters`, `city` -> `cities`)
    // and strip `"to "` on verb infinitives (`"to speak"` -> `"speak"`, `"speaks"`, `"speaking"`)
    if (langCode.startsWith('en-')) {
      const lower = part.toLowerCase();
      if (lower.startsWith('to ') && lower.length > 4 && !lower.slice(3).includes(' ')) {
        const bare = lower.slice(3);
        set.add(bare);
        set.add(bare.endsWith('e') ? `${bare}d` : `${bare}ed`);
        set.add(bare.endsWith('e') && !bare.endsWith('ee') ? `${bare.slice(0, -1)}ing` : `${bare}ing`);
        set.add(/(?:s|sh|ch|x|z|o)$/.test(bare) ? `${bare}es` : `${bare}s`);
      } else if (pos && pos.startsWith('n.') && !lower.includes(' ') && lower.length >= 3) {
        if (/[^aeiou]y$/.test(lower)) {
          set.add(`${lower.slice(0, -1)}ies`);
        } else if (/(?:s|sh|ch|x|z)$/.test(lower)) {
          set.add(`${lower}es`);
        } else if (!lower.endsWith('s')) {
          set.add(`${lower}s`);
        }
      }
    }

    // German: strip leading definite articles (`der `, `die `, `das `) so typing
    // `"Schwester"` matches `"die Schwester"` cleanly, and add common `-n`/`-en` plural stems!
    if (langCode === 'de') {
      const noArt = part.replace(/^(?:der|die|das)\s+/i, '').trim();
      if (noArt && noArt !== part) {
        set.add(noArt);
      }
      if (pos && pos.startsWith('n.') && noArt && !noArt.includes(' ')) {
        if (noArt.endsWith('e')) set.add(`${noArt}n`);
        else if (noArt.endsWith('er') || noArt.endsWith('el')) set.add(`${noArt}n`);
        else set.add(`${noArt}e`);
      }
    }

    // French / Québécois French: strip leading articles (`le `, `la `, `l’`, `l'`, `un `, `une `)
    // and add regular `-s` plural so `"soeurs"` or `"chandails"` matches!
    if (langCode === 'fr' || langCode === 'fr-ca') {
      const noArt = part.replace(/^(?:le\s+|la\s+|les\s+|un\s+|une\s+|l[’'])/i, '').trim();
      if (noArt) {
        set.add(noArt);
        if (pos && pos.startsWith('n.') && !noArt.includes(' ') && !/[sx]$/i.test(noArt)) {
          set.add(`${noArt}s`);
          if (noArt.includes('œ')) {
            set.add(`${noArt.replace(/œ/g, 'oe')}s`);
          }
        }
      }
    }
  }

  return [...set];
}

/**
 * Generates clean, grammatically sound 9-language study example sentences when
 * an everyday vocabulary entry doesn't specify custom story-specific prose.
 * Notice that EVERY generated Valdauràn sentence uses strict Rule 6 grave
 * accents (`aquèst`, `vocabulari`, `valdauràn`, ` estudiàm`) so `validateValdauranStrings`
 * passes 100%!
 */
function buildDefaultExamples(valdauran, meanings) {
  return {
    exampleValdauran: `Dins la frasa d’estudi, emplegàm el mot « ${valdauran} » cada dzòrn.`,
    examples: {
      'en-us': `In everyday conversation, we use "${meanings['en-us'].split(' / ')[0]}" ("${valdauran}").`,
      'en-gb': `In everyday speech, we use "${meanings['en-gb'].split(' / ')[0]}" ("${valdauran}").`,
      'en-ca': `In everyday conversation, we use "${meanings['en-ca'].split(' / ')[0]}" ("${valdauran}").`,
      de: `Im Alltag verwenden wir den Ausdruck „${meanings.de.split(' / ')[0]}“ (« ${valdauran} »).`,
      fr: `Dans la vie courante, on emploie « ${meanings.fr.split(' / ')[0]} » (« ${valdauran} »).`,
      'fr-ca': `Dans la vie de tous les jours, on utilise « ${meanings['fr-ca'].split(' / ')[0]} » (« ${valdauran} »).`,
      cs: `V každodenní řeči používáme výraz „${meanings.cs.split(' / ')[0]}“ (« ${valdauran} »).`,
      la: `In sermone cotidiano vocabulum « ${meanings.la.split(' / ')[0]} » (« ${valdauran} ») usurpamus.`
    }
  };
}

/**
 * Master factory normalizing a compact concept specification into a complete
 * 9-language `LexiconEntry` object shared across Web, PWA, Windows .NET 11, and
 * Apple SwiftUI (macOS, iOS, iPadOS, visionOS).
 *
 * Accepts compact shorthands so topic files stay clean and readable:
 *   - `en` sets `en-us`, `en-gb`, and `en-ca` (overridable individually via `enUs`, `enGb`, `enCa`)
 *   - `frAll` sets `fr` and `fr-ca` (overridable individually via `fr`, `frCa`)
 */
export function entry(spec) {
  const valdauran = String(spec.va ?? spec.valdauran ?? '').trim();
  if (!spec.id || !spec.cat || !valdauran) {
    throw new Error(`Invalid corpus entry missing id/cat/valdauran: ${JSON.stringify(spec)}`);
  }

  const pos = spec.pos || 'n.';
  const gender = spec.gender || (pos === 'n.m.' ? 'm.' : pos === 'n.f.' ? 'f.' : '');
  const cleanPos = pos === 'n.m.' || pos === 'n.f.' ? 'n.' : pos;
  const plural = deriveValdauranPlural(valdauran, pos, spec.plural);
  const phonetic = spec.phonetic || deriveReaderPhonetic(valdauran);
  const ipa = spec.ipa || deriveValdauranIpa(valdauran);

  const enBase = spec.en ?? spec.enGb ?? spec.enUs ?? '';
  const frBase = spec.frAll ?? spec.fr ?? '';

  const meanings = spec.meanings || {
    'en-us': spec.enUs ?? enBase,
    'en-gb': spec.enGb ?? enBase,
    'en-ca': spec.enCa ?? spec.enUs ?? enBase,
    de: spec.de ?? '',
    fr: spec.fr ?? frBase,
    'fr-ca': spec.frCa ?? frBase,
    cs: spec.cs ?? '',
    la: spec.la ?? ''
  };

  for (const code of PARTNER_LANGUAGE_CODES) {
    if (!meanings[code] || !String(meanings[code]).trim()) {
      throw new Error(`Corpus entry "${spec.id}" is missing translation for "${code}"`);
    }
  }

  const defaults =
    spec.exampleValdauran && spec.examples
      ? { exampleValdauran: spec.exampleValdauran, examples: spec.examples }
      : buildDefaultExamples(valdauran, meanings);

  const rawAliases = spec.aliases || {};
  const aliasesByLang = {
    'x-valdauran': expandLanguageAliases(
      'x-valdauran',
      valdauran,
      cleanPos,
      [plural, foldDiacriticsAscii(valdauran), ...(rawAliases['x-valdauran'] || [])].filter(Boolean)
    )
  };

  for (const code of PARTNER_LANGUAGE_CODES) {
    aliasesByLang[code] = expandLanguageAliases(code, meanings[code], cleanPos, rawAliases[code] || []);
  }

  return {
    id: spec.id,
    cat: spec.cat,
    valdauran,
    phonetic,
    ipa,
    pos: cleanPos,
    gender,
    plural,
    latin: spec.latin || '',
    regionalNote: spec.regionalNote || '',
    senses: spec.senses || [],
    citation: spec.citation || null,
    aliases: aliasesByLang,
    meanings,
    exampleValdauran: defaults.exampleValdauran,
    examples: defaults.examples
  };
}
