/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/corpus/grammar-reference.mjs
 * Property: https://valdaura.raggiesoft.com & Lexicòn Valdauràn (All Platforms)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (FOR 100-LEVEL READERS):
 *   A proper dictionary does more than translate isolated words—it shows
 *   learners how to put words together into grammatical sentences!
 *
 *   This file defines the canonical **Valdauràn Grammar & Verb Conjugation
 *   Reference** published by *Institut Nacionàld de la Lengua Valdaurana*:
 *     1. `PRONOUN_PERSONS`: The 6 grammatical persons (`ieu, tu, el/ela,
 *        nosautres, vos, els/elas`).
 *     2. `VERB_PARADIGMS`: Complete conjugation tables across Present,
 *        Compound Past, Imperfect, and Future for all 3 regular Valdauràn
 *        conjugation classes (`-àr` `parlàr`, `-èr` `ledzèr`, `-ìr` `bastìr`)
 *        plus the 5 core irregular verbs (`èsser`, `avèr`, `anàr`, `podèr`,
 *        `volèr`), with translations across all partner languages.
 *     3. `ARTICLE_AND_NOUN_RULES`: Definite/indefinite articles, pluralization,
 *        and adjective gender agreement.
 * ============================================================================
 */

export const PRONOUN_PERSONS = [
  { key: '1sg', valdauran: 'ieu', en: 'I', de: 'ich', fr: 'je', cs: 'já', la: 'ego' },
  { key: '2sg', valdauran: 'tu', en: 'you (sg.)', de: 'du', fr: 'tu', cs: 'ty', la: 'tu' },
  { key: '3sg', valdauran: 'el / ela', en: 'he / she', de: 'er / sie', fr: 'il / elle', cs: 'on / ona', la: 'is / ea' },
  { key: '1pl', valdauran: 'nosautres', en: 'we', de: 'wir', fr: 'nous', cs: 'my', la: 'nos' },
  { key: '2pl', valdauran: 'vos', en: 'you (pl. / formal)', de: 'Sie / ihr', fr: 'vous', cs: 'vy', la: 'vos' },
  { key: '3pl', valdauran: 'els / elas', en: 'they', de: 'sie (pl.)', fr: 'ils / elles', cs: 'oni / ony', la: 'ii / eae' }
];

export const VERB_PARADIGMS = [
  {
    id: 'parlar-1st-conj',
    infinitive: 'parlàr',
    groupLabel: '1st Conjugation (-àr · Regular)',
    latinEtymon: 'Parabolare (R1 + R6)',
    glosses: {
      'en-us': 'to speak',
      'en-gb': 'to speak',
      'en-ca': 'to speak',
      de: 'sprechen',
      fr: 'parler',
      'fr-ca': 'parler',
      cs: 'mluvit',
      la: 'loqui / fabulari'
    },
    tenses: {
      present: ['parli', 'parlas', 'parla', 'parlàm', 'parlàtz', 'parlàn'],
      past: ['ai parlàld', 'as parlàld', 'a parlàld', 'avèm parlàld', 'avètz parlàld', 'an parlàld'],
      imperfect: ['parlava', 'parlavas', 'parlava', 'parlavam', 'parlavatz', 'parlavan'],
      future: ['parlarai', 'parlaràs', 'parlarà', 'parlarèm', 'parlarètz', 'parlaràn']
    }
  },
  {
    id: 'ledzer-2nd-conj',
    infinitive: 'ledzèr',
    groupLabel: '2nd Conjugation (-èr / -re · Regular)',
    latinEtymon: 'Legere (R1 + R6)',
    glosses: {
      'en-us': 'to read',
      'en-gb': 'to read',
      'en-ca': 'to read',
      de: 'lesen',
      fr: 'lire',
      'fr-ca': 'lire',
      cs: 'číst',
      la: 'legere'
    },
    tenses: {
      present: ['ledzi', 'ledzes', 'lèdz', 'ledzèm', 'ledzètz', 'ledzòn'],
      past: ['ai ledzùd', 'as ledzùd', 'a ledzùd', 'avèm ledzùd', 'avètz ledzùd', 'an ledzùd'],
      imperfect: ['ledzia', 'ledzias', 'ledzia', 'ledziam', 'ledziatz', 'ledzian'],
      future: ['ledzirai', 'ledziràs', 'ledzirà', 'ledzirèm', 'ledzirètz', 'ledziràn']
    }
  },
  {
    id: 'bastir-3rd-conj',
    infinitive: 'bastìr',
    groupLabel: '3rd Conjugation (-ìr · Inchoative -iss-)',
    latinEtymon: '*Bastire (R1 + R6)',
    glosses: {
      'en-us': 'to build',
      'en-gb': 'to build',
      'en-ca': 'to build',
      de: 'bauen',
      fr: 'bâtir',
      'fr-ca': 'bâtir',
      cs: 'stavět',
      la: 'aedificare'
    },
    tenses: {
      present: ['bastissi', 'bastisses', 'bastìs', 'bastissèm', 'bastissètz', 'bastissòn'],
      past: ['ai bastìd', 'as bastìd', 'a bastìd', 'avèm bastìd', 'avètz bastìd', 'an bastìd'],
      imperfect: ['bastia', 'bastias', 'bastia', 'bastiam', 'bastiatz', 'bastian'],
      future: ['bastirai', 'bastiràs', 'bastirà', 'bastirèm', 'bastirètz', 'bastiràn']
    }
  },
  {
    id: 'esser-irregular',
    infinitive: 'èsser',
    groupLabel: 'Core Irregular Verb',
    latinEtymon: '*Essere (R1)',
    glosses: {
      'en-us': 'to be',
      'en-gb': 'to be',
      'en-ca': 'to be',
      de: 'sein',
      fr: 'être',
      'fr-ca': 'être',
      cs: 'být',
      la: 'esse'
    },
    tenses: {
      present: ['suoi', 'èst', 'ès', 'sèm', 'sètz', 'sòn'],
      past: ['suoi estàld', 'èst estàld', 'ès estàld', 'sèm estàlds', 'sètz estàlds', 'sòn estàlds'],
      imperfect: ['èri', 'èras', 'èra', 'èram', 'èratz', 'èran'],
      future: ['serai', 'seràs', 'serà', 'serèm', 'serètz', 'seràn']
    }
  },
  {
    id: 'aver-irregular',
    infinitive: 'avèr',
    groupLabel: 'Core Irregular & Auxiliary Verb',
    latinEtymon: 'Habere (R1 + R5 + R6)',
    glosses: {
      'en-us': 'to have',
      'en-gb': 'to have',
      'en-ca': 'to have',
      de: 'haben',
      fr: 'avoir',
      'fr-ca': 'avoir',
      cs: 'mít',
      la: 'habere'
    },
    tenses: {
      present: ['ai', 'as', 'a', 'avèm', 'avètz', 'an'],
      past: ['ai agùd', 'as agùd', 'a agùd', 'avèm agùd', 'avètz agùd', 'an agùd'],
      imperfect: ['avia', 'avias', 'avia', 'aviam', 'aviatz', 'avian'],
      future: ['aurai', 'auràs', 'aurà', 'aurèm', 'aurètz', 'auràn']
    }
  },
  {
    id: 'anar-irregular',
    infinitive: 'anàr',
    groupLabel: 'Core Irregular Motion Verb',
    latinEtymon: 'Ambulare / Vadere (R1 + R6)',
    glosses: {
      'en-us': 'to go',
      'en-gb': 'to go',
      'en-ca': 'to go',
      de: 'gehen / fahren',
      fr: 'aller',
      'fr-ca': 'aller',
      cs: 'jít / jet',
      la: 'ire / vadere'
    },
    tenses: {
      present: ['vau', 'vas', 'va', 'anàm', 'anàtz', 'van'],
      past: ['suoi anàld', 'èst anàld', 'ès anàld', 'sèm anàlds', 'sètz anàlds', 'sòn anàlds'],
      imperfect: ['anava', 'anavas', 'anava', 'anavam', 'anavatz', 'anavan'],
      future: ['anirai', 'aniràs', 'anirà', 'anirèm', 'anirètz', 'aniràn']
    }
  },
  {
    id: 'poder-irregular',
    infinitive: 'podèr',
    groupLabel: 'Core Modal Verb (Rule 4 O -> UO in stressed forms)',
    latinEtymon: '*Potere (R1 + R4 + R5 + R6)',
    glosses: {
      'en-us': 'can / to be able to',
      'en-gb': 'can / to be able to',
      'en-ca': 'can / to be able to',
      de: 'können',
      fr: 'pouvoir',
      'fr-ca': 'pouvoir',
      cs: 'moci',
      la: 'posse'
    },
    tenses: {
      present: ['puodi', 'puodes', 'puod', 'podèm', 'podètz', 'puodòn'],
      past: ['ai pogùd', 'as pogùd', 'a pogùd', 'avèm pogùd', 'avètz pogùd', 'an pogùd'],
      imperfect: ['podia', 'podias', 'podia', 'podiam', 'podiatz', 'podian'],
      future: ['poirai', 'poiràs', 'poirà', 'poirèm', 'poirètz', 'poiràn']
    }
  },
  {
    id: 'voler-irregular',
    infinitive: 'volèr',
    groupLabel: 'Core Modal Verb (Rule 4 O -> UO in stressed forms)',
    latinEtymon: '*Volere (R1 + R4 + R6)',
    glosses: {
      'en-us': 'to want / to wish',
      'en-gb': 'to want / to wish',
      'en-ca': 'to want / to wish',
      de: 'wollen',
      fr: 'vouloir',
      'fr-ca': 'vouloir',
      cs: 'chtít',
      la: 'velle'
    },
    tenses: {
      present: ['vuoli', 'vuoles', 'vuol', 'volèm', 'volètz', 'vuolòn'],
      past: ['ai volgùd', 'as volgùd', 'a volgùd', 'avèm volgùd', 'avètz volgùd', 'an volgùd'],
      imperfect: ['volia', 'volias', 'volia', 'voliam', 'voliatz', 'volian'],
      future: ['voldrai', 'voldràs', 'voldrà', 'voldrèm', 'voldrètz', 'voldràn']
    }
  }
];

export const ARTICLE_AND_NOUN_SUMMARY = [
  {
    form: 'el / l’ (masc. sg.) · els (masc. pl.)',
    contractions: 'de + el -> del · de + els -> dels · a + el -> al · a + els -> als',
    examples: 'el castèld -> els castèlds · del Cuont · al puont'
  },
  {
    form: 'la / l’ (fem. sg.) · las (fem. pl.)',
    contractions: 'de + la -> de la · a + la -> a la',
    examples: 'la sorèlda -> las sorèldas · la puorta avièrta -> las puortas avièrtas'
  },
  {
    form: 'un (masc. sg.) · una (fem. sg.)',
    contractions: 'Partitive plural uses bare « de / d’ » before plural nouns',
    examples: 'un tren gratuìt · una biblioteca · d’aigua clara'
  }
];
