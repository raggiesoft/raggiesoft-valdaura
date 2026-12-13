/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/learner-dictionary.mjs
 * Property: https://valdaura.raggiesoft.com (`/learn` & `/learn/lexicon` PWA)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (SINGLE-SOURCE 9-LANGUAGE DICTIONARY & GRAMMAR):
 *   This module connects the master 459-headword, 9-language corpus in
 *   `./corpus/index.mjs` (4,131 verified translations, IPA transcriptions,
 *   grammatical genders, plurals, inflected search aliases, and 8 full verb
 *   conjugation tables) to:
 *     1. The `/learn` Interactive Language Academy on `valdaura.raggiesoft.com`.
 *     2. The standalone offline-capable Progressive Web App at `/learn/lexicon`
 *        (and localized `/<locale>/learn/lexicon`).
 *     3. The public read-only JSON endpoint at `/api/lexicon.json`, which also
 *        feeds the Windows Desktop Edition (`desktop-apps/lexicon-valdauran`)
 *        and the Apple Multiplatform Edition (`macOS`, `iOS`, `iPadOS`, and
 *        `visionOS` inside `desktop-apps/mac/RaggieSoftApps/LexiconValdauran`).
 *
 *   All nine languages stay in 1:1 lockstep:
 *     - `x-valdauran` (`Valdauràn`)
 *     - `en-us` (`English US`), `en-gb` (`English UK`), `en-ca` (`English CA`)
 *     - `de` (`Deutsch`)
 *     - `fr` (`Français Europe`), `fr-ca` (`Français Québec`)
 *     - `cs` (`Čeština` — Czech across Puorta d’Orient / Svatý Brod)
 *     - `la` (`Latina Romana` — Classical Restored Roman Latin)
 * ============================================================================
 */

import {
  ARTICLE_AND_NOUN_SUMMARY,
  MASTER_DICTIONARY_ENTRIES,
  PRONOUN_PERSONS,
  VERB_PARADIGMS
} from './corpus/index.mjs';

export {
  ARTICLE_AND_NOUN_SUMMARY,
  MASTER_DICTIONARY_ENTRIES,
  PRONOUN_PERSONS,
  VERB_PARADIGMS
};

/**
 * Backward-compatible alias used by `/learn` and `/api/lexicon.json`.
 */
export const LEARNER_DICTIONARY_ENTRIES = MASTER_DICTIONARY_ENTRIES;

/**
 * Complete 9-language descriptor table for the any-to-any (`9 × 9`, 72-pair)
 * Lexicòn Valdauràn PWA, Windows Desktop App, and Apple Multiplatform App.
 */
export const ALL_NINE_DICTIONARY_LANGUAGES = [
  {
    code: 'x-valdauran',
    shortCode: 'VA',
    label: 'Valdauràn',
    nativeName: 'Valdauràn',
    speechBcp47: 'it-IT',
    regionNote: 'Alpine Romance · Golden Valley & Castèld de Pieralta'
  },
  {
    code: 'en-us',
    shortCode: 'EN-US',
    label: 'English (US)',
    nativeName: 'English (United States)',
    speechBcp47: 'en-US',
    regionNote: 'American English · Virginia Beach & NATO Air Base'
  },
  {
    code: 'en-gb',
    shortCode: 'EN-GB',
    label: 'English (UK)',
    nativeName: 'English (United Kingdom)',
    speechBcp47: 'en-GB',
    regionNote: 'British & European Commonwealth English'
  },
  {
    code: 'en-ca',
    shortCode: 'EN-CA',
    label: 'English (CA)',
    nativeName: 'English (Canada)',
    speechBcp47: 'en-CA',
    regionNote: 'Canadian English · CAF Families'
  },
  {
    code: 'de',
    shortCode: 'DE',
    label: 'Deutsch',
    nativeName: 'Deutsch',
    speechBcp47: 'de-DE',
    regionNote: 'Standard High German · Bavarian Pass'
  },
  {
    code: 'fr',
    shortCode: 'FR',
    label: 'Français (Europe)',
    nativeName: 'Français (Europe)',
    speechBcp47: 'fr-FR',
    regionNote: 'Metropolitan / European Civil-Code French'
  },
  {
    code: 'fr-ca',
    shortCode: 'FR-CA',
    label: 'Français (Québec)',
    nativeName: 'Français (Québec / Sherbrooke)',
    speechBcp47: 'fr-CA',
    regionNote: 'Sherbrooke / Eastern Townships Québécois French'
  },
  {
    code: 'cs',
    shortCode: 'CS',
    label: 'Čeština',
    nativeName: 'Čeština',
    speechBcp47: 'cs-CZ',
    regionNote: 'Bohemian Czech · Puorta d’Orient & Plzeň Rail Link'
  },
  {
    code: 'la',
    shortCode: 'LA',
    label: 'Latina (Romana)',
    nativeName: 'Lingua Latina (Romana Classica)',
    speechBcp47: 'it-IT',
    regionNote: 'Restored Classical Roman Pronunciation (Raetia)'
  }
];

/**
 * The 8 non-Valdauràn study languages selectable in the `/learn` "I speak:" bar.
 */
export const LEARNER_SOURCE_LANGUAGES = ALL_NINE_DICTIONARY_LANGUAGES.filter(
  (lang) => lang.code !== 'x-valdauran'
).map(({ code, shortCode, label }) => ({ code, shortCode, label }));

/**
 * Canonical 9-language Regional Vocabulary Chalkboard comparing everyday
 * North American vs. European lexical splits featured in *The Keys to Pieralta*.
 */
export const REGIONAL_CHALKBOARD_ROWS = [
  {
    conceptId: 'breakfast',
    'x-valdauran': 'Esmorzàr',
    'en-us': 'breakfast',
    'en-gb': 'breakfast',
    'en-ca': 'breakfast',
    de: 'Frühstück',
    fr: 'petit-déjeuner',
    'fr-ca': 'déjeuner',
    cs: 'snídaně',
    la: 'ientaculum'
  },
  {
    conceptId: 'lunch',
    'x-valdauran': 'Dinnàr',
    'en-us': 'lunch',
    'en-gb': 'lunch',
    'en-ca': 'lunch',
    de: 'Mittagessen',
    fr: 'déjeuner',
    'fr-ca': 'dîner (Sherbrooke!)',
    cs: 'oběd',
    la: 'prandium'
  },
  {
    conceptId: 'supper',
    'x-valdauran': 'Sopàr',
    'en-us': 'dinner / supper',
    'en-gb': 'supper / dinner',
    'en-ca': 'supper',
    de: 'Abendessen',
    fr: 'dîner',
    'fr-ca': 'souper',
    cs: 'večeře',
    la: 'cena'
  },
  {
    conceptId: 'sweater',
    'x-valdauran': 'Tricòt de lana',
    'en-us': 'sweater',
    'en-gb': 'jumper / pullover',
    'en-ca': 'sweater',
    de: 'Wollpullover',
    fr: 'un pull',
    'fr-ca': 'un chandail',
    cs: 'vlněný svetr',
    la: 'tunica lanea'
  },
  {
    conceptId: 'elevator',
    'x-valdauran': 'Ascensuor',
    'en-us': 'elevator',
    'en-gb': 'lift',
    'en-ca': 'elevator',
    de: 'Aufzug / Fahrstuhl',
    fr: 'ascenseur',
    'fr-ca': 'ascenseur',
    cs: 'výtah',
    la: 'pegma scansorium'
  },
  {
    conceptId: 'restroom',
    'x-valdauran': ' Sala de banh',
    'en-us': 'restroom',
    'en-gb': 'toilets / loo',
    'en-ca': 'washroom',
    de: 'Toilette / Waschraum',
    fr: 'toilettes',
    'fr-ca': 'salle de bain',
    cs: 'toalety / umývárna',
    la: 'balneum'
  },
  {
    conceptId: 'weekend',
    'x-valdauran': 'Fin de setmana',
    'en-us': 'weekend',
    'en-gb': 'weekend',
    'en-ca': 'weekend',
    de: 'Wochenende',
    fr: 'le week-end',
    'fr-ca': 'la fin de semaine',
    cs: 'víkend',
    la: 'exitus hebdomadis'
  }
];

/**
 * Localized UI copy for all 8 website locales across both `/learn` and the
 * standalone `/learn/lexicon` 9-language PWA Studio.
 */
export const DICTIONARY_UI_TEXT = {
  'x-valdauran': {
    eyebrow: 'Lexicòn Valdauràn Complèt · 9 Lengas e 16 Tèmas',
    title: 'Diccionari de Traducciòn en Nòu Lengas',
    lead: 'Cercàtz entre 459 mots e expressions de la vida vidanta (familha, sòr/sorèlda, fraire, vèrbs, nombres, cosina, escòla, trens TPV, natura alpina e castèld) amb transcripziòn fonetica IPA, genre, pluràld e exemples.',
    iSpeakLabel: 'Parli :',
    fromLangLabel: 'Lenga de partènza :',
    toLangLabel: 'Lenga d’arribada :',
    swapLangsLabel: 'Inversàr las lengas',
    directionLabel: 'Sens :',
    dirToValdauran: 'Ma lenga → Valdauràn',
    dirFromValdauran: 'Valdauràn → Ma lenga',
    searchLabel: 'Cercàtz un mot, un pluràld o una frasa',
    searchPlaceholder: 'Ex. : sister, sorèlda, fraire, elevator, lift, chandail, Aufzug, výtah, castèld…',
    categoryAll: 'Tots els tèmas',
    savedOnlyLabel: '★ Mots gardàlds',
    allLettersLabel: 'A–Z Tots',
    showMoreBtn: 'Afichàr mai d’entradas',
    openPwaCta: 'Dobrìr l’Aplicaziòn Web Lexicòn (9 × 9 Lengas, Fòra Linha)',
    installPwaBtn: 'Instalàr l’Aplicaziòn sul Vòstre Aparelh',
    tabDictionary: 'Diccionari 9 × 9',
    tabCompiler: 'Compiladuor e Glosaduor',
    tabGrammar: 'Gramatica e Vèrbs',
    tabChalkboard: ' Dos Franceses e Quiz',
    tabApps: 'Aplicaziòns Windows, Mac e iPad',
    glosserTitle: 'Glosaduor de Frasas Mot per Mot',
    glosserLead: 'Picàtz o pegàtz una frasa en valdauràn per analisàr cada mot, sa rasìtz latina e sa traducciòn :',
    glosserBtn: 'Analisàr la frasa',
    verbsTitle: 'Taulas de Conjugaziòn dels Vèrbs Valdauràns',
    verbsLead: 'Seleccionàtz un dels uèit vèrbs fondamentals (-àr, -èr, -ìr e irregulars) en quatre temps :',
    didYouMeanLabel: 'Voliatz dire :',
    latinFallbackLabel: 'Derivaziòn automatica per las 6 Règlas :',
    allNineMatrixLabel: 'Comparaziòn en las 9 lengas',
    categories: {
      greetings: 'Salutaziòns',
      family: 'Familha e Personas',
      meals: 'Repàs e Cosina',
      numbers: 'Nombres e Mesuras',
      time: 'Temps e Calendari',
      verbs: 'Vèrbs d’Acciòn',
      adjectives: 'Colòrs e Adjectìus',
      bakery: 'Forn e Cidre',
      home: 'Maison e Objèctes',
      access: 'Còs, Santàld e Accès',
      education: 'Escòla e Lengas',
      transit: 'Trens TPV e Viatges',
      nature: 'Natura Alpina e Animals',
      castle: 'Castèld e Piera',
      civic: 'Republica e Dignitàld',
      grammar: 'Pronòms e Mots-Claus'
    },
    hearWord: 'Escotàr',
    saveWord: 'Gardàr',
    latinRootLabel: 'Raiç latina :',
    pluralLabel: 'Pluràld :',
    exampleLabel: 'Exemple :',
    countSuffix: 'entradas trobadas',
    quizEyebrow: 'Pratica Interactiva · 8 Questions',
    quizTitle: 'Quiz de las 6 Règlas, de la Gramatica e dels Dos Franceses',
    quizLead: 'Verificàtz cossì las règlas del latìn alpin, els vèrbs e l’aurelha de Sherbrooke del Cuont Benedìt foncionan dins la vida vidanta.',
    quizCheckBtn: 'Verificàr',
    quizCorrect: 'Exacte !',
    quizTryAgain: 'Ensajàtz una autra responsa :'
  },
  'en-gb': {
    eyebrow: 'Complete 9-Language Reference Dictionary · 16 Everyday Topics',
    title: 'Learn & Translate Valdauràn Across Nine Languages',
    lead: 'Look up 459 everyday words and phrases — including family kinship (sister, brother, twin, cousin), verbs, numbers, time, food, school, step-free transit, Alpine nature, and castle life — with IPA pronunciation, plurals, inflected search matching, and full example sentences.',
    iSpeakLabel: 'I speak:',
    fromLangLabel: 'Translate from:',
    toLangLabel: 'Translate to:',
    swapLangsLabel: 'Swap languages',
    directionLabel: 'Direction:',
    dirToValdauran: 'My Language → Valdauràn',
    dirFromValdauran: 'Valdauràn → My Language',
    searchLabel: 'Search any word, plural, or phrase',
    searchPlaceholder: 'Try: sister, brother, lift, toilets, jumper, výtah, chandail, castèld…',
    categoryAll: 'All Topics',
    savedOnlyLabel: '★ Saved Words',
    allLettersLabel: 'All A–Z',
    showMoreBtn: 'Show more dictionary entries',
    openPwaCta: 'Launch Full 9×9 Lexicòn Web App (Works Offline)',
    installPwaBtn: 'Install Lexicòn App to Device',
    tabDictionary: '9×9 Dictionary',
    tabCompiler: '6-Rule Compiler & Glosser',
    tabGrammar: 'Grammar & Verb Tables',
    tabChalkboard: 'Regional Chalkboard & Quiz',
    tabApps: 'Windows, Mac, iPhone & iPad Apps',
    glosserTitle: 'Word-by-Word Valdauràn Sentence Glosser',
    glosserLead: 'Paste or type any Valdauràn sentence (such as an inscription or railway announcement) to inspect every word’s meaning and Latin origin:',
    glosserBtn: 'Gloss Sentence',
    verbsTitle: 'Valdauràn Verb Conjugation Tables',
    verbsLead: 'Choose any of the eight core verb paradigms (-àr, -èr, -ìr, and irregular auxiliaries) across Present, Imperfect, Past, and Future:',
    didYouMeanLabel: 'Closest dictionary matches:',
    latinFallbackLabel: 'Live 6-Rule Latin Root Derivation:',
    allNineMatrixLabel: 'All 9 languages side-by-side',
    categories: {
      greetings: 'Greetings & Courtesy',
      family: 'Family, Kinship & People',
      meals: 'Meals, Food & Drink',
      numbers: 'Numbers & Metric Units',
      time: 'Time, Days & Seasons',
      verbs: 'Core Everyday Verbs',
      adjectives: 'Colours & Adjectives',
      bakery: 'Bakery & Spiced Cider',
      home: 'Home, Rooms & Clothing',
      access: 'Body, Health & Step-Free Access',
      education: 'School, Books & Language',
      transit: 'Trains, Buses & Directions',
      nature: 'Alpine Nature & Animals',
      castle: 'Castle & Heritage',
      civic: 'Republic & Human Dignity',
      grammar: 'Pronouns & Connectors'
    },
    hearWord: 'Listen',
    saveWord: 'Save',
    latinRootLabel: 'Latin root:',
    pluralLabel: 'Plural:',
    exampleLabel: 'Example:',
    countSuffix: 'dictionary entries matched',
    quizEyebrow: 'Interactive Ear-Training · 8 Practice Questions',
    quizTitle: '6-Rule Compiler, Grammar & Two-French Practice Quiz',
    quizLead: 'Test your command of Valdauràn’s six Alpine sound laws, verb endings, and the Sherbrooke vs. Paris French contrasts that shaped Count Benedìt’s household.',
    quizCheckBtn: 'Check Answer',
    quizCorrect: 'Spot on!',
    quizTryAgain: 'Not quite — look closely at the sound rule:'
  },
  'en-us': {
    eyebrow: 'Complete 9-Language Reference Dictionary · 16 Everyday Topics',
    title: 'Translate Between American English, Valdauràn & 7 Other Languages',
    lead: 'Search 459 everyday words and phrases — from family words like sister (sorèlda), brother (fraire), and grandmother to verbs, numbers, school, elevator/restroom transit terms, Alpine nature, and castle life — complete with IPA phonetics, plurals, plural-aware search, and in-context sentences.',
    iSpeakLabel: 'I speak:',
    fromLangLabel: 'Translate from:',
    toLangLabel: 'Translate to:',
    swapLangsLabel: 'Swap languages',
    directionLabel: 'Direction:',
    dirToValdauran: 'My Language → Valdauràn',
    dirFromValdauran: 'Valdauràn → My Language',
    searchLabel: 'Translate a word, plural, or phrase',
    searchPlaceholder: 'Try: sister, sisters, brother, elevator, restroom, sweater, výtah, castèld…',
    categoryAll: 'All Topics',
    savedOnlyLabel: '★ Saved Words',
    allLettersLabel: 'All A–Z',
    showMoreBtn: 'Show more dictionary entries',
    openPwaCta: 'Launch Full 9×9 Lexicòn Web App (Works Offline)',
    installPwaBtn: 'Install Lexicòn App on This Device',
    tabDictionary: '9×9 Dictionary',
    tabCompiler: '6-Rule Compiler & Glosser',
    tabGrammar: 'Grammar & Verb Tables',
    tabChalkboard: 'Regional Chalkboard & Quiz',
    tabApps: 'Windows, Mac, iPhone, iPad & Vision Apps',
    glosserTitle: 'Word-by-Word Valdauràn Sentence Glosser',
    glosserLead: 'Type or paste any Valdauràn phrase or sentence to break down each word’s meaning, part of speech, and Roman Latin sound-law origin:',
    glosserBtn: 'Gloss Sentence',
    verbsTitle: 'Valdauràn Verb Conjugation Tables',
    verbsLead: 'Inspect full six-person conjugations for eight foundational Valdauràn verbs (-àr, -èr, -ìr, and key irregulars) across four tenses:',
    didYouMeanLabel: 'Closest dictionary matches:',
    latinFallbackLabel: 'Live 6-Rule Latin Root Derivation:',
    allNineMatrixLabel: 'Compare across all 9 languages',
    categories: {
      greetings: 'Greetings & Courtesy',
      family: 'Family, Kinship & People',
      meals: 'Meals, Food & Kitchen',
      numbers: 'Numbers & Measurements',
      time: 'Time, Days & Seasons',
      verbs: 'Core Everyday Verbs',
      adjectives: 'Colors & Adjectives',
      bakery: 'Bakery & Cider',
      home: 'Home, Rooms & Clothing',
      access: 'Body, Health & Accessibility',
      education: 'School, Books & Language',
      transit: 'Trains, Transit & Directions',
      nature: 'Alpine Nature & Animals',
      castle: 'Castle & Architecture',
      civic: 'Republic & Human Dignity',
      grammar: 'Pronouns & Prepositions'
    },
    hearWord: 'Listen',
    saveWord: 'Save',
    latinRootLabel: 'Latin root:',
    pluralLabel: 'Plural:',
    exampleLabel: 'Example:',
    countSuffix: 'dictionary entries matched',
    quizEyebrow: 'Interactive Ear-Training · 8 Practice Questions',
    quizTitle: '6-Rule Compiler, Grammar & Two-French Practice Quiz',
    quizLead: 'Test how Valdauràn’s six Vulgar Latin sound shifts and verb endings work alongside the Sherbrooke vs. Paris French differences from Morrison Middle School and Castèld de Pieralta.',
    quizCheckBtn: 'Check Answer',
    quizCorrect: 'Correct!',
    quizTryAgain: 'Not quite — check the sound-shift clue:'
  },
  'en-ca': {
    eyebrow: 'Complete 9-Language Reference Dictionary · 16 Everyday Topics',
    title: 'Translate Between Canadian English, Valdauràn & 7 Other Languages',
    lead: 'Look up 459 everyday words and phrases — including family kinship (sister, brother, Grand-maman), washroom/elevator/lineup travel vocabulary, verbs, numbers, school, Alpine nature, and castle life — with IPA pronunciation, plurals, and full example sentences.',
    iSpeakLabel: 'I speak:',
    fromLangLabel: 'Translate from:',
    toLangLabel: 'Translate to:',
    swapLangsLabel: 'Swap languages',
    directionLabel: 'Direction:',
    dirToValdauran: 'My Language → Valdauràn',
    dirFromValdauran: 'Valdauràn → My Language',
    searchLabel: 'Translate a word, plural, or phrase',
    searchPlaceholder: 'Try: sister, brother, washroom, elevator, sweater, chandail, výtah, castèld…',
    categoryAll: 'All Topics',
    savedOnlyLabel: '★ Saved Words',
    allLettersLabel: 'All A–Z',
    showMoreBtn: 'Show more dictionary entries',
    openPwaCta: 'Launch Full 9×9 Lexicòn Web App (Works Offline)',
    installPwaBtn: 'Install Lexicòn App on This Device',
    tabDictionary: '9×9 Dictionary',
    tabCompiler: '6-Rule Compiler & Glosser',
    tabGrammar: 'Grammar & Verb Tables',
    tabChalkboard: 'Regional Chalkboard & Quiz',
    tabApps: 'Windows, Mac, iPhone, iPad & Vision Apps',
    glosserTitle: 'Word-by-Word Valdauràn Sentence Glosser',
    glosserLead: 'Paste or type any Valdauràn sentence to inspect every word’s Canadian English translation and Roman Latin sound-law origin:',
    glosserBtn: 'Gloss Sentence',
    verbsTitle: 'Valdauràn Verb Conjugation Tables',
    verbsLead: 'Explore full conjugations for eight core Valdauràn verbs (-àr, -èr, -ìr, and irregulars) across Present, Imperfect, Past, and Future:',
    didYouMeanLabel: 'Closest dictionary matches:',
    latinFallbackLabel: 'Live 6-Rule Latin Root Derivation:',
    allNineMatrixLabel: 'Compare across all 9 languages',
    categories: {
      greetings: 'Greetings & Courtesy',
      family: 'Family, Kinship & People',
      meals: 'Meals, Food & Kitchen',
      numbers: 'Numbers & Metric Units',
      time: 'Time, Days & Seasons',
      verbs: 'Core Everyday Verbs',
      adjectives: 'Colours & Adjectives',
      bakery: 'Bakery & Cider',
      home: 'Home, Rooms & Clothing',
      access: 'Body, Health & Accessibility',
      education: 'School, Books & Language',
      transit: 'Trains, Transit & Directions',
      nature: 'Alpine Nature & Animals',
      castle: 'Castle & Architecture',
      civic: 'Republic & Human Dignity',
      grammar: 'Pronouns & Prepositions'
    },
    hearWord: 'Listen',
    saveWord: 'Save',
    latinRootLabel: 'Latin root:',
    pluralLabel: 'Plural:',
    exampleLabel: 'Example:',
    countSuffix: 'dictionary entries matched',
    quizEyebrow: 'Interactive Ear-Training · 8 Practice Questions',
    quizTitle: '6-Rule Compiler, Grammar & Two-French Practice Quiz',
    quizLead: 'Practice Valdauràn’s six deterministic sound shifts and verb forms alongside the Eastern Townships (Sherbrooke) vs. Parisian French contrasts honoured across Pieralta.',
    quizCheckBtn: 'Check Answer',
    quizCorrect: 'Right on!',
    quizTryAgain: 'Close — check the rule note:'
  },
  de: {
    eyebrow: 'Vollständiges Neunsprachiges Wörterbuch · 16 Themengebiete',
    title: 'Valdauràn in neun Sprachen nachschlagen & übersetzen',
    lead: 'Durchsuchen Sie 459 Wörter und Wendungen des Alltags — Familie (Schwester, Bruder, Großmutter), Verben, Zahlen, Zeit, Küche, Schule, barrierefreie Bahn, Alpennatur und Burg — mit IPA-Lautschrift, Pluralformen, Flexionssuche und Beispielsätzen.',
    iSpeakLabel: 'Ich spreche:',
    fromLangLabel: 'Ausgangssprache:',
    toLangLabel: 'Zielsprache:',
    swapLangsLabel: 'Sprachen tauschen',
    directionLabel: 'Richtung:',
    dirToValdauran: 'Meine Sprache → Valdauràn',
    dirFromValdauran: 'Valdauràn → Meine Sprache',
    searchLabel: 'Wort, Pluralform oder Wendung suchen',
    searchPlaceholder: 'z. B. Schwester, Bruder, Aufzug, Bahnhof, Rollstuhl, výtah, castèld…',
    categoryAll: 'Alle Themen',
    savedOnlyLabel: '★ Merkliste',
    allLettersLabel: 'Alle A–Z',
    showMoreBtn: 'Weitere Einträge anzeigen',
    openPwaCta: 'Vollständige 9×9-Lexicòn-Web-App öffnen (Offline nutzbar)',
    installPwaBtn: 'Lexicòn-App auf diesem Gerät installieren',
    tabDictionary: '9×9-Wörterbuch',
    tabCompiler: '6-Regeln-Compiler & Satzanalyse',
    tabGrammar: 'Grammatik & Verbtabellen',
    tabChalkboard: 'Sprachvergleich & Quiz',
    tabApps: 'Apps für Windows, Mac, iPhone & iPad',
    glosserTitle: 'Wort-für-Wort-Satzanalyse (Valdauràn)',
    glosserLead: 'Geben Sie einen valdaurischen Satz ein, um Wortart, Bedeutung und lateinischen Ursprung jedes einzelnen Wortes zu prüfen:',
    glosserBtn: 'Satz analysieren',
    verbsTitle: 'Valdaurische Verbkonjugation',
    verbsLead: 'Wählen Sie eines der acht Grundverben (-àr, -èr, -ìr sowie unregelmäßige Hilfsverben) in vier Zeitformen:',
    didYouMeanLabel: 'Ähnliche Wörterbucheinträge:',
    latinFallbackLabel: 'Direkte Ableitung nach den 6 Lautgesetzen:',
    allNineMatrixLabel: 'Vergleich in allen 9 Sprachen',
    categories: {
      greetings: 'Begrüßung & Höflichkeit',
      family: 'Familie & Verwandtschaft',
      meals: 'Mahlzeiten & Küche',
      numbers: 'Zahlen & Maßeinheiten',
      time: 'Zeit, Tage & Jahreszeiten',
      verbs: 'Wichtige Verben',
      adjectives: 'Farben & Eigenschaften',
      bakery: 'Backstube & Apfelmost',
      home: 'Haus, Räume & Kleidung',
      access: 'Körper, Gesundheit & Barrierefreiheit',
      education: 'Schule, Bücher & Sprache',
      transit: 'Bahn, Bus & Richtungen',
      nature: 'Alpennatur & Tiere',
      castle: 'Burg & Baukunst',
      civic: 'Republik & Menschenwürde',
      grammar: 'Pronomen & Strukturwörter'
    },
    hearWord: 'Anhören',
    saveWord: 'Merken',
    latinRootLabel: 'Lateinischer Stamm:',
    pluralLabel: 'Plural:',
    exampleLabel: 'Beispiel:',
    countSuffix: 'Wörterbucheinträge gefunden',
    quizEyebrow: 'Interaktives Sprachtraining · 8 Übungsfragen',
    quizTitle: 'Übungsquiz: Die 6 Lautgesetze, Grammatik & Zwei Französisch-Standards',
    quizLead: 'Prüfen Sie Ihr Wissen über die sechs alpin-romanischen Lautgesetze, Verbformen und die Unterschiede zwischen Québec- und Pariser Französisch.',
    quizCheckBtn: 'Prüfen',
    quizCorrect: 'Richtig!',
    quizTryAgain: 'Noch nicht ganz — beachten Sie die Lautregel:'
  },
  fr: {
    eyebrow: 'Dictionnaire de Référence en Neuf Langues · 16 Thèmes',
    title: 'Traduire et apprendre le Valdauràn en neuf langues',
    lead: 'Consultez 459 mots et expressions de la vie quotidienne — famille (sœur, frère, grand-mère), verbes, nombres, temps, repas, école, transports gratuits, nature alpine et château — avec prononciation API, genre, pluriel et phrases complètes.',
    iSpeakLabel: 'Je parle :',
    fromLangLabel: 'Traduire de :',
    toLangLabel: 'Vers :',
    swapLangsLabel: 'Inverser les langues',
    directionLabel: 'Sens :',
    dirToValdauran: 'Ma langue → Valdauràn',
    dirFromValdauran: 'Valdauràn → Ma langue',
    searchLabel: 'Rechercher un mot, un pluriel ou une expression',
    searchPlaceholder: 'Ex. : sœur, frère, ascenseur, petit-déjeuner, pull, výtah, castèld…',
    categoryAll: 'Tous les thèmes',
    savedOnlyLabel: '★ Mots favoris',
    allLettersLabel: 'Tout A–Z',
    showMoreBtn: 'Afficher davantage d’entrées',
    openPwaCta: 'Ouvrir l’Application Web Lexicòn 9×9 (Mode hors connexion)',
    installPwaBtn: 'Installer l’application sur cet appareil',
    tabDictionary: 'Dictionnaire 9×9',
    tabCompiler: 'Compilateur & Analyseur',
    tabGrammar: 'Grammaire & Conjugaison',
    tabChalkboard: 'Tableau régional & Quiz',
    tabApps: 'Applications Windows, Mac, iPhone & iPad',
    glosserTitle: 'Analyseur de phrases mot à mot',
    glosserLead: 'Saisissez une phrase en valdauran pour afficher la traduction et la racine latine de chaque mot :',
    glosserBtn: 'Analyser la phrase',
    verbsTitle: 'Tableaux de conjugaison valdaurane',
    verbsLead: 'Explorez huit verbes essentiels (-àr, -èr, -ìr et auxiliaires irréguliers) au présent, à l’imparfait, au passé et au futur :',
    didYouMeanLabel: 'Entrées les plus proches :',
    latinFallbackLabel: 'Dérivation directe selon les 6 lois phonétiques :',
    allNineMatrixLabel: 'Comparaison dans les 9 langues',
    categories: {
      greetings: 'Salutations & Politesse',
      family: 'Famille & Parenté',
      meals: 'Repas & Cuisine',
      numbers: 'Nombres & Mesures',
      time: 'Temps, Jours & Saisons',
      verbs: 'Verbes courants',
      adjectives: 'Couleurs & Adjectifs',
      bakery: 'Boulangerie & Cidre',
      home: 'Maison, Pièces & Vêtements',
      access: 'Corps, Santé & Accessibilité',
      education: 'École, Livres & Langues',
      transit: 'Trains, Autobus & Directions',
      nature: 'Nature alpine & Animaux',
      castle: 'Château & Architecture',
      civic: 'République & Dignité',
      grammar: 'Pronoms & Mots-outils'
    },
    hearWord: 'Écouter',
    saveWord: 'Favori',
    latinRootLabel: 'Racine latine :',
    pluralLabel: 'Pluriel :',
    exampleLabel: 'Exemple :',
    countSuffix: 'entrées correspondantes',
    quizEyebrow: 'Entraînement interactif · 8 questions',
    quizTitle: 'Quiz : Les 6 lois phonétiques, la grammaire & les deux français',
    quizLead: 'Testez les six règles d’évolution du latin alpin, la conjugaison et les contrastes entre français de Sherbrooke et français de Paris.',
    quizCheckBtn: 'Vérifier',
    quizCorrect: 'Exact !',
    quizTryAgain: 'Pas tout à fait — voyez l’indice :'
  },
  'fr-ca': {
    eyebrow: 'Dictionnaire Complet en Neuf Langues · 16 Sujets Courants',
    title: 'Traduire le Valdauràn à partir du français d’ici (et de 8 autres langues)',
    lead: 'Cherchez parmi 459 mots et expressions de tous les jours — famille (sœur, frère, grand-maman), déjeuner/dîner/souper, chandail, salle de bain, verbes, nombres, école, trains gratuits, nature alpine et château — avec prononciation API, pluriels et phrases d’exemple.',
    iSpeakLabel: 'Je parle :',
    fromLangLabel: 'Traduire de :',
    toLangLabel: 'Vers :',
    swapLangsLabel: 'Inverser les langues',
    directionLabel: 'Sens :',
    dirToValdauran: 'Ma langue → Valdauràn',
    dirFromValdauran: 'Valdauràn → Ma langue',
    searchLabel: 'Chercher un mot, un pluriel ou une expression',
    searchPlaceholder: 'Ex. : sœur, frère, chandail, dîner, fin de semaine, salle de bain, castèld…',
    categoryAll: 'Tous les sujets',
    savedOnlyLabel: '★ Mots gardés',
    allLettersLabel: 'Tout A–Z',
    showMoreBtn: 'Afficher plus d’entrées',
    openPwaCta: 'Ouvrir l’Application Web Lexicòn 9×9 (Fonctionne hors ligne)',
    installPwaBtn: 'Installer l’application sur cet appareil',
    tabDictionary: 'Dictionnaire 9×9',
    tabCompiler: 'Compilateur & Gloseur',
    tabGrammar: 'Grammaire & Verbes',
    tabChalkboard: 'Tableau Sherbrooke/Paris & Quiz',
    tabApps: 'Applications Windows, Mac, iPhone & iPad',
    glosserTitle: 'Gloseur de phrases mot à mot',
    glosserLead: 'Écrivez ou collez une phrase en valdauran pour voir le sens et la racine latine de chaque mot :',
    glosserBtn: 'Analyser la phrase',
    verbsTitle: 'Tableaux de conjugaison valdaurane',
    verbsLead: 'Consultez huit verbes fondamentaux (-àr, -èr, -ìr et irréguliers) conjugués aux quatre temps principaux :',
    didYouMeanLabel: 'Mots proches dans le dictionnaire :',
    latinFallbackLabel: 'Dérivation directe par les 6 règles :',
    allNineMatrixLabel: 'Comparer dans les 9 langues',
    categories: {
      greetings: 'Salutations & Politesse',
      family: 'Famille & Parenté',
      meals: 'Repas & Cuisine',
      numbers: 'Nombres & Mesures',
      time: 'Temps, Jours & Saisons',
      verbs: 'Verbes courants',
      adjectives: 'Couleurs & Adjectifs',
      bakery: 'Boulangerie & Cidre',
      home: 'Maison, Pièces & Vêtements',
      access: 'Corps, Santé & Sans marches',
      education: 'École, Livres & Langues',
      transit: 'Trains, Autobus & Directions',
      nature: 'Nature alpine & Animaux',
      castle: 'Château & Architecture',
      civic: 'République & Dignité',
      grammar: 'Pronoms & Mots-outils'
    },
    hearWord: 'Écouter',
    saveWord: 'Garder',
    latinRootLabel: 'Racine latine :',
    pluralLabel: 'Pluriel :',
    exampleLabel: 'Exemple :',
    countSuffix: 'entrées trouvées',
    quizEyebrow: 'Entraînement interactif · 8 questions',
    quizTitle: 'Quiz : Les 6 règles, la grammaire & l’oreille de Sherbrooke',
    quizLead: 'Mettez à l’épreuve les six lois phonétiques du valdauran, ses verbes et le passage éclair entre le français de l’Estrie et celui de Paris.',
    quizCheckBtn: 'Vérifier',
    quizCorrect: 'En plein dans le mille !',
    quizTryAgain: 'Pas tout à fait — regardez l’indice :'
  },
  la: {
    eyebrow: 'Lexicon Universale Novem Linguarum · XVI Capita',
    title: ' Lexicon Valdauranum ex Lingua Latina Romana et Octo Aliis Linguis',
    lead: 'Explora quadringenta quinquaginta novem (459) vocabula quotidiana — propinquitatem (soror -> sorèlda, frater -> fraire), verba, numeros, tempora, cibos, scholam, tramina gratuita, naturam Alpinam, et arcem — cum notis phoneticis IPA, pluralibus, et exemplis.',
    iSpeakLabel: 'Loquor:',
    fromLangLabel: 'Ex lingua:',
    toLangLabel: 'In linguam:',
    swapLangsLabel: 'Permuta linguas',
    directionLabel: 'Ordo:',
    dirToValdauran: 'Lingua Mea → Valdauràn',
    dirFromValdauran: 'Valdauràn → Lingua Mea',
    searchLabel: 'Quaere vocabulum, plurale, vel locutionem',
    searchPlaceholder: 'Exempli gratia: soror, frater, castellum, scutum, pegma, prandium, castèld…',
    categoryAll: 'Omnia Capita',
    savedOnlyLabel: '★ Vocabula Servata',
    allLettersLabel: 'Omnia A–Z',
    showMoreBtn: 'Plura lemmata ostende',
    openPwaCta: 'Aperi Instrumentum Web Lexicòn IX × IX (Sine Interreti)',
    installPwaBtn: ' Instrue Lexicòn in Hoc Instrumento',
    tabDictionary: 'Lexicon IX × IX',
    tabCompiler: 'Compilatrum & Glossa',
    tabGrammar: 'Grammatica & Verba',
    tabChalkboard: 'Tabula Sermonum & Certamen',
    tabApps: 'Editiones Windows, Mac, iPhone & iPad',
    glosserTitle: ' Explanatio Sententiarum Verbum pro Verbo',
    glosserLead: 'Scribe sententiam Valdauranam ut significationem et stirpem Latinam cuiusque vocis inspicias:',
    glosserBtn: 'Explana Sententiam',
    verbsTitle: 'Tabulae Coniugationis Verborum',
    verbsLead: 'Inspice octo verba primaria (-àr, -èr, -ìr et anomala) per quattuor tempora coniugata:',
    didYouMeanLabel: 'Lemmata proxima:',
    latinFallbackLabel: 'Derivatio per Sex Leges Sonorum:',
    allNineMatrixLabel: 'Collatio Novem Linguarum',
    categories: {
      greetings: 'Salutationes et Urbanitas',
      family: 'Familia et Propinquitas',
      meals: 'Epulae et Culina',
      numbers: 'Numeri et Mensurae',
      time: 'Tempora, Dies et Anni Partes',
      verbs: 'Verba Quotidiana',
      adjectives: 'Colores et Adiectiva',
      bakery: 'Pistrinum et Mustum',
      home: 'Domus, Conclavia et Vestitus',
      access: 'Corpus, Valetudo et Aditus Planus',
      education: 'Schola, Libri et Linguae',
      transit: 'Tramina, Autoraedae et Regiones',
      nature: 'Natura Alpina et Animalia',
      castle: 'Arx et Architectura',
      civic: 'Res Publica et Dignitas',
      grammar: 'Pronomina et Particulae'
    },
    hearWord: 'Audi',
    saveWord: 'Serva',
    latinRootLabel: 'Stirps Latina:',
    pluralLabel: 'Plurale:',
    exampleLabel: 'Exemplum:',
    countSuffix: 'lemmata inventa',
    quizEyebrow: 'Exercitatio Phonetica · VIII Quaestiones',
    quizTitle: 'Certamen Sex Legum Sonorum, Grammaticae et Sermonum',
    quizLead: 'Experire sex leges mutationum a Latina Romana ad Valdauranam, flexiones verborum, et discrimen inter Francogallicam Lutetianam et Canadensem.',
    quizCheckBtn: 'Proba',
    quizCorrect: 'Rectissime!',
    quizTryAgain: 'Nondum — respice legem phoneticam:'
  }
};

// ----------------------------------------------------------------------------
// INTERACTIVE 8-QUESTION EAR-TRAINING, GRAMMAR & SOUND-LAW PRACTICE QUIZ
// ----------------------------------------------------------------------------
export const VALDAURAN_QUIZ_ITEMS = [
  {
    id: 'q1',
    prompts: {
      'x-valdauran': '1. Per las Règlas 1, 2 e 6 (-um tomba, -LL -> -LD, accènt grèu finàld), cossì el latìn « Castellum » devèn en valdauràn?',
      'en-gb': '1. Applying Rules 1, 2, and 6 (drop -um, harden -LL to -LD, add final-stress grave accent), what does Latin "Castellum" become in Valdauràn?',
      'en-us': '1. Applying Rules 1, 2, and 6 (drop -um, turn -LL into -LD, add final-stress grave accent), how do you write "castle" (from Latin "Castellum") in Valdauràn?',
      'en-ca': '1. Using Rules 1, 2, and 6 (drop -um, -LL -> -LD, final-stress grave accent), what does Latin "Castellum" become in Valdauràn?',
      de: '1. Wie entwickelt sich lateinisch „Castellum“ nach den Regeln 1, 2 und 6 (-um entfällt, -LL -> -LD, Gravis auf betonter Endsilbe) im Valdaurischen?',
      fr: '1. En appliquant les règles 1, 2 et 6 (chute de -um, -LL -> -LD, accent grave final), comment le latin « Castellum » devient-il en valdauran ?',
      'fr-ca': '1. Avec les règles 1, 2 et 6 (-um tombe, -LL -> -LD, accent grave sur la finale), qu’est-ce que le latin « Castellum » donne en valdauran ?',
      la: '1. Secundum Regulas I, II et VI (-um cadit, -LL- in -LD induratur, accentus gravis in ultima), quid fit ex voce Latina Romana « Castellum » in sermone Valdaurano?'
    },
    options: ['Castello', 'Castèld', 'Château'],
    correctIndex: 1,
    explanations: {
      'x-valdauran': 'Castellum -> Castell- (R1) -> Castèld (R2: -LL -> -LD + R6: accènt grèu finàld).',
      'en-gb': 'Castellum -> Castell- (R1) -> Casteld (R2: -LL -> -LD) -> Castèld (R6: mandatory final-stress grave accent).',
      'en-us': 'Castellum -> Castell- (R1) -> Casteld (R2: -LL -> -LD) -> Castèld (R6: mandatory final-stress grave accent).',
      'en-ca': 'Castellum -> Castell- (R1) -> Casteld (R2: -LL -> -LD) -> Castèld (R6: final-stress grave accent).',
      de: 'Castellum -> Castell- (R1) -> Casteld (R2: -LL -> -LD) -> Castèld (R6: Gravis auf der betonten Endsilbe).',
      fr: 'Castellum -> Castell- (R1) -> Casteld (R2 : -LL -> -LD) -> Castèld (R6 : accent grave obligatoire).',
      'fr-ca': 'Castellum -> Castell- (R1) -> Casteld (R2 : -LL -> -LD) -> Castèld (R6 : accent grave obligatoire).',
      la: 'Castellum -> Castell- (R1) -> Casteld (R2: -LL -> -LD) -> Castèld (R6: accentus gravis in syllaba ultima).'
    }
  },
  {
    id: 'q2',
    prompts: {
      'x-valdauran': '2. En latìn « Benedictus », quin cambiament de la Règla 3 (-CT- -> -IT) balha el nom valdauràn del Cuont?',
      'en-gb': '2. Under Rule 3 (-CT- softens to -IT) plus Rule 6, how does Latin "Benedictus" evolve into the Count’s Valdauràn name?',
      'en-us': '2. Under Rule 3 (-CT- shifts to -IT) plus Rule 6, how does Ben’s full name "Benedictus" compile into Valdauràn?',
      'en-ca': '2. Under Rule 3 (-CT- shifts to -IT) plus Rule 6, what is Ben’s Valdauràn name from Latin "Benedictus"?',
      de: '2. Wie wird lateinisch „Benedictus“ durch Regel 3 (-CT- -> -IT) und Regel 6 zum valdaurischen Namen des Grafen?',
      fr: '2. Selon la Règle 3 (-CT- -> -IT) et la Règle 6, que devient le latin « Benedictus » en valdauran ?',
      'fr-ca': '2. Selon la Règle 3 (-CT- -> -IT) pis la Règle 6, comment « Benedictus » devient le prénom valdauran de Ben ?',
      la: '2. Secundum Regulam III (-CT- in -IT mollitur) et Regulam VI, quomodo nomen Latinum « Benedictus » in nomen Comitis Valdauranum mutatur?'
    },
    options: ['Benedìt', 'Benedicto', 'Benoît'],
    correctIndex: 0,
    explanations: {
      'x-valdauran': 'Benedictus -> Benedict- (R1) -> Benedìt (R3: -CT- -> -IT + R6: accènt grèu finàld).',
      'en-gb': 'Benedictus -> Benedict- (R1) -> Benedit (R3: -CT- -> -IT) -> Benedìt (R6 grave accent), just as Noctem -> Noit!',
      'en-us': 'Benedictus -> Benedict- (R1) -> Benedit (R3: -CT- -> -IT) -> Benedìt (R6 grave accent), matching Noctem -> Noit!',
      'en-ca': 'Benedictus -> Benedict- (R1) -> Benedit (R3: -CT- -> -IT) -> Benedìt (R6 grave accent), matching Noctem -> Noit!',
      de: 'Benedictus -> Benedict- (R1) -> Benedit (R3: -CT- -> -IT) -> Benedìt (R6), genau wie Noctem -> Noit!',
      fr: 'Benedictus -> Benedict- (R1) -> Benedit (R3 : -CT- -> -IT) -> Benedìt (R6), exactement comme Noctem -> Noit !',
      'fr-ca': 'Benedictus -> Benedict- (R1) -> Benedit (R3 : -CT- -> -IT) -> Benedìt (R6), pareil comme Noctem -> Noit !',
      la: 'Benedictus -> Benedict- (R1) -> Benedit (R3: -CT- -> -IT) -> Benedìt (R6), eodem modo quo Noctem -> Noit!'
    }
  },
  {
    id: 'q3',
    prompts: {
      'x-valdauran': '3. Cossì se ditz « sister » (sòr, del diminutìu latìn « Sororella » amb la Règla 2 -LL -> -LD) en valdauràn?',
      'en-gb': '3. How does Valdauràn form the everyday word for "sister" from Late Latin diminutive "Sororella" using Rule 2 (-LL- -> -LD)?',
      'en-us': '3. How do you say "sister" in Valdauràn (derived from Late Latin "Sororella" via Rule 2 -LL- -> -LD)?',
      'en-ca': '3. How do you say "sister" in Valdauràn (evolved from Late Latin "Sororella" via Rule 2 -LL- -> -LD)?',
      de: '3. Wie lautet das valdaurische Wort für „Schwester“ (aus spätlateinisch „Sororella“ mit Regel 2 -LL- -> -LD)?',
      fr: '3. Comment dit-on « sœur » en valdauran (issu du diminutif latin « Sororella » par la Règle 2 -LL- -> -LD) ?',
      'fr-ca': '3. Comment dit-on « sœur » en valdauran (venu du latin « Sororella » avec la Règle 2 -LL- -> -LD) ?',
      la: '3. Quomodo dicitur « soror » in sermone Valdaurano ex deminutivo Latino « Sororella » per Regulam II (-LL- -> -LD)?'
    },
    options: ['Sorella', 'Sorèlda', 'Hermana'],
    correctIndex: 1,
    explanations: {
      'x-valdauran': 'Sororella -> Sorella -> Sorèlda (pluràld: Sorèldas), amb la fortificaziòn alpina -LL- -> -LD!',
      'en-gb': 'Sororella -> Sorèlda (plural: Sorèldas) — where Italian kept -ll- (sorella), Alpine Valdauràn fortified -LL- into -LD!',
      'en-us': 'Sororella -> Sorèlda (plural: Sorèldas) — where Italian kept -ll- (sorella), Valdauràn’s signature Rule 2 hardened -LL- into -LD!',
      'en-ca': 'Sororella -> Sorèlda (plural: Sorèldas) — Rule 2 hardens geminate -LL- into crisp Alpine -LD!',
      de: 'Sororella -> Sorèlda (Plural: Sorèldas) — während Italienisch „sorella“ behielt, stärkte Regel 2 das -LL- zu -LD!',
      fr: 'Sororella -> Sorèlda (pluriel : Sorèldas) — là où l’italien garde -ll-, la Règle 2 durcit -LL- en -LD alpin !',
      'fr-ca': 'Sororella -> Sorèlda (pluriel : Sorèldas) — comme les quatre sœurs Thibault de Sherbrooke !',
      la: 'Sororella -> Sorèlda (plurale: Sorèldas), geminata -LL- in -LD secundum Regulam II indurata!'
    }
  },
  {
    id: 'q4',
    prompts: {
      'x-valdauran': '4. Se un american demanda l’« elevator » o un britanic el « lift », quin mot valdauràn (Règla 4: O -> UO) utiliza?',
      'en-gb': '4. Whether you call it a "lift" (en-GB) or an "elevator" (en-US / en-CA), which Rule 4 (O -> UO) Valdauràn word appears on TPV station signs?',
      'en-us': '4. If an American traveler asks for the step-free "elevator" (UK "lift", Czech "výtah"), which Rule 4 (O -> UO) Valdauràn word appears on TPV signs?',
      'en-ca': '4. When looking for the step-free "elevator" at Puont-Aurel Central, which Rule 4 (O -> UO) Valdauràn word is posted on the signs?',
      de: '4. Welches valdaurische Wort (Regel 4: betontes O -> UO) steht am Bahnhof Puont-Aurel Central für den stufenfreien „Aufzug“?',
      fr: '4. Quel mot valdauran formé par la Règle 4 (O tonique -> UO) désigne un « ascenseur » sur les panneaux TPV ?',
      'fr-ca': '4. Quel mot valdauran formé par la Règle 4 (O -> UO) désigne un « ascenseur » dans les gares TPV ?',
      la: '4. Quae vox Valdaurana Regula IV (Ŏ -> UO) ex stirpe « Ascensorem » ducta pegma scansorium in stationibus TPV significat?'
    },
    options: ['Ascensuor', 'Elevatòr', 'Escalier'],
    correctIndex: 0,
    explanations: {
      'x-valdauran': 'Latìn Ascensorem -> Ascensor (R1) -> Ascensuor (R4: O tònic -> UO, coma Porta -> Puorta e Comes -> Cuont).',
      'en-gb': 'Latin Ascensorem -> Ascensor (R1) -> Ascensuor (R4: stressed O -> UO, matching Porta -> Puorta and Comes -> Cuont).',
      'en-us': 'Latin Ascensorem -> Ascensor (R1) -> Ascensuor (R4: stressed O -> UO, matching Porta -> Puorta and Comes -> Cuont).',
      'en-ca': 'Latin Ascensorem -> Ascensor (R1) -> Ascensuor (R4: stressed O -> UO, matching Porta -> Puorta and Comes -> Cuont).',
      de: 'Lateinisch Ascensorem -> Ascensor (R1) -> Ascensuor (R4: betontes O -> UO, wie Porta -> Puorta und Comes -> Cuont).',
      fr: 'Du latin Ascensorem -> Ascensor (R1) -> Ascensuor (R4 : O tonique -> UO, comme Porta -> Puorta et Comes -> Cuont).',
      'fr-ca': 'Du latin Ascensorem -> Ascensor (R1) -> Ascensuor (R4 : O tonique -> UO, comme Porta -> Puorta pis Comes -> Cuont).',
      la: 'Ex Latino Ascensorem -> Ascensor (R1) -> Ascensuor (R4: Ŏ -> UO, sicut Porta -> Puorta et Comes -> Cuont).'
    }
  },
  {
    id: 'q5',
    prompts: {
      'x-valdauran': '5. Per las Règlas 1, 5 e 6 (-um tomba, -T- intervocalic -> -D-, accènt grèu), quin nom portava la moneda valdaurana (₠) abans l’èuro, del latìn « Scutum »?',
      'en-gb': '5. Applying Rules 1, 5 (-T- -> -D-), and 6 to Latin "Scutum" ("shield"), what was Valdaura’s sound pre-2002 currency (₠)?',
      'en-us': '5. Applying Rules 1, 5 (-T- -> -D-), and 6 to Latin "Scutum" ("shield"), what was Valdaura’s pre-Euro currency (₠)?',
      'en-ca': '5. Using Rules 1, 5 (-T- -> -D-), and 6 on Latin "Scutum" ("shield"), what was Valdaura’s 1889–2001 currency (₠)?',
      de: '5. Wie hieß Valdaurens stabile Währung vor 2002 (₠), abgeleitet aus lateinisch „Scutum“ („Schild“) nach den Regeln 1, 5 und 6?',
      fr: '5. En appliquant les règles 1, 5 (-T- -> -D-) et 6 au latin « Scutum » (« bouclier »), comment s’appelait la monnaie valdaurane avant 2002 (₠) ?',
      'fr-ca': '5. Avec les règles 1, 5 (-T- -> -D-) et 6 sur le latin « Scutum », comment s’appelait l’ancienne monnaie valdaurane (₠) ?',
      la: '5. Quod nomen habebat nummus Valdauranus (₠) ante annum MMII ex voce Latina « Scutum » per Regulas I, V et VI?'
    },
    options: ['Coròna', 'Escùd', 'Scudo'],
    correctIndex: 1,
    explanations: {
      'x-valdauran': 'Scutum -> Escut- (R1) -> Escùd (R5: -T- -> -D- + R6: accènt grèu finàld).',
      'en-gb': 'Scutum -> Escut- (R1) -> Escud (R5 voicing) -> Escùd (R6 grave accent), pegged 1:1 to the German Mark until the Euro!',
      'en-us': 'Scutum -> Escut- (R1) -> Escud (R5 voicing) -> Escùd (R6 grave accent), honoring Castèld de Pieralta as the Republic’s shield!',
      'en-ca': 'Scutum -> Escut- (R1) -> Escud (R5 voicing) -> Escùd (R6 grave accent)!',
      de: 'Scutum -> Escut- (R1) -> Escud (R5) -> Escùd (R6), bis Ende 2001 im Verhältnis 1:1 an die Deutsche Mark gekoppelt!',
      fr: 'Scutum -> Escut- (R1) -> Escud (R5) -> Escùd (R6 : accent grave final) !',
      'fr-ca': 'Scutum -> Escut- (R1) -> Escud (R5) -> Escùd (R6 : accent grave sur la finale) !',
      la: 'Scutum -> Escut- (R1) -> Escud (R5) -> Escùd (R6)!'
    }
  },
  {
    id: 'q6',
    prompts: {
      'x-valdauran': '6. Quina frasa muostra que dos locutòrs parlan francés québécois de Sherbrooke (fr-CA) e non francés de Parìs (fr-FR)?',
      'en-gb': '6. Which phonetic & vocabulary clues told Count Benedìt instantly that the two heritage inspectors were speaking Sherbrooke Québécois French (fr-CA) rather than Parisian French (fr-FR)?',
      'en-us': '6. Which clues told 18-year-old Ben instantly that the two heritage inspectors were speaking Sherbrooke Québécois French (fr-CA) rather than Parisian French (fr-FR)?',
      'en-ca': '6. Which clues let Ben and his cousins clock immediately that the two inspectors were from Sherbrooke (fr-CA) rather than Paris (fr-FR)?',
      de: '6. Woran erkannte Graf Benedìt sofort, dass die beiden Inspektoren Québec-Französisch aus Sherbrooke (fr-CA) statt Pariser Französisch sprachen?',
      fr: '6. Quels indices ont révélé immédiatement au Comte Benedìt que les deux inspecteurs parlaient le français québécois de Sherbrooke (fr-CA) et non le français de Paris ?',
      'fr-ca': '6. Quels indices ont permis à Ben de pogner tout de suite que les deux inspecteurs parlaient le français de Sherbrooke (fr-CA) plutôt que celui de Paris ?',
      la: '6. Quibus notis phoneticis Comes Benedictus statim agnovit duos inspectores Francogallice modo urbis Sherbrooke (fr-CA), non Lutetiae (fr-FR), loqui?'
    },
    options: [
      '« Le week-end, nous prenons le déjeuner avec un pull. »',
      'ts/dz affrication (« p’tsit », « dzire »), « y comprennent pas », « faque », « centre d’achats », « en fin de semaine »',
      'Using German nouns inside Spanish sentences'
    ],
    correctIndex: 1,
    explanations: {
      'x-valdauran': 'L’africaziòn laurentiana ts/dz davant i/u, la reducciòn d’« ils » en « y », « faque » e « fin de semaine » sòn pur francés de l’Estrie (Sherbrooke)!',
      'en-gb': 'Laurentian ts/dz affrication before i and u, dropping "il(s)" to "y", and idioms like "faque", "centre d’achats", and "en fin de semaine" are signature Québec / Eastern Townships French!',
      'en-us': 'Laurentian ts/dz affrication before i and u, dropping "il(s)" to "y", and idioms like "faque", "centre d’achats", and "en fin de semaine" are pure Sherbrooke / Québec French!',
      'en-ca': 'Laurentian ts/dz affrication before i/u, dropping "il(s)" to "y", and Eastern Townships staples like "faque", "centre d’achats", and "en fin de semaine" are pure Sherbrooke fr-CA!',
      de: 'Die laurentische Affrizierung ts/dz vor i und u, „y“ statt „ils“ sowie „faque“, „centre d’achats“ und „fin de semaine“ sind typisches Québec-Französisch aus der Estrie!',
      fr: 'L’affrication laurentienne ts/dz devant i et u, la réduction de « ils » en « y », « faque », « centre d’achats » et « fin de semaine » signent immédiatement le français de l’Estrie !',
      'fr-ca': 'L’affrication en ts/dz devant i et u, « y comprennent pas », « faque », « centre d’achats » pis « en fin de semaine », c’est 100 % la musique de Sherbrooke !',
      la: 'Affricatio Laurentiana ts/dz ante vocales i et u, syncope pronominis in « y », ac dictiones « faque » et « fin de semaine » sermonem provinciae Quebecensis declarant!'
    }
  },
  {
    id: 'q7',
    prompts: {
      'x-valdauran': '7. Dins la conjugaziòn del vèrb regular « parlàr » (parlàr), quina ès la fòrma del presènt per « nosautres » (1a persona del pluràld)?',
      'en-gb': '7. In regular -àr verb conjugation ("parlàr", to speak), which Present Indicative form matches "nosautres" ("we speak")?',
      'en-us': '7. In regular -àr verb conjugation ("parlàr", to speak), how do you say "we speak" ("nosautres ___") in Valdauràn?',
      'en-ca': '7. For a regular -àr verb like "parlàr" (to speak), what is the "nosautres" ("we speak") Present tense form?',
      de: '7. Wie lautet im Präsens die 1. Person Plural („nosautres“ — wir sprechen) des regelmäßigen Verbs „parlàr“?',
      fr: '7. Au présent de l’indicatif du verbe régulier « parlàr » (parler), quelle forme correspond à « nosautres » (nous parlons) ?',
      'fr-ca': '7. Au présent du verbe régulier « parlàr » (parler), comment dit-on « nous parlons » avec « nosautres » ?',
      la: '7. In coniugatione verbi regularis « parlàr » (loqui), quae est forma praesentis primae personae pluralis (« nosautres »)?'
    },
    options: ['nosautres parlava', 'nosautres parlàm', 'nosautres parli'],
    correctIndex: 1,
    explanations: {
      'x-valdauran': 'Ieu parli, tu parlas, el/ela parla, nosautres parlàm, vos parlàtz, els/elas parlàn (amb l’accènt grèu de la Règla 6 sus -àm, -àtz e -àn)!',
      'en-gb': 'Regular -àr present endings run: -i, -as, -a, -àm (nosautres parlàm), -àtz (vos parlàtz), -àn — carrying Rule 6 grave accents on final-stressed endings!',
      'en-us': 'Regular -àr present endings run: ieu parli, tu parlas, el/ela parla, nosautres parlàm, vos parlàtz, els/elas parlàn!',
      'en-ca': 'Nosautres parlàm ("we speak") and vos parlàtz ("you speak") carry Rule 6 final-stress grave accents!',
      de: 'Die Präsensformen lauten: ieu parli, tu parlas, el/ela parla, nosautres parlàm, vos parlàtz, els/elas parlàn!',
      fr: 'Les terminaisons en -àr donnent : ieu parli, tu parlas, el/ela parla, nosautres parlàm, vos parlàtz, els/elas parlàn !',
      'fr-ca': 'Ieu parli, tu parlas, el/ela parla, nosautres parlàm, vos parlàtz, els/elas parlàn !',
      la: 'Terminationes praesentis sunt: -i, -as, -a, -àm (nosautres parlàm), -àtz, -àn!'
    }
  },
  {
    id: 'q8',
    prompts: {
      'x-valdauran': '8. Quin trio nomena dins l’òrdre exacte els tres repàs del dzòrn (matìn, mièdz-dzòrn, sèr) en valdauràn — coma « déjeuner / dîner / souper » a Sherbrooke?',
      'en-gb': '8. Which trio names morning, midday, and evening meals in Valdauràn — aligning neatly with Sherbrooke’s "déjeuner / dîner / souper"?',
      'en-us': '8. Which trio names breakfast, lunch, and dinner/supper in Valdauràn — matching Sherbrooke’s "déjeuner / dîner / souper" rhythm?',
      'en-ca': '8. Which trio names breakfast, lunch, and supper in Valdauràn — matching Sherbrooke’s "déjeuner / dîner / souper"?',
      de: '8. Welche drei Wörter bezeichnen auf Valdauràn Frühstück, Mittagessen und Abendessen?',
      fr: '8. Quel trio désigne dans l’ordre les repas du matin, de midi et du soir en valdauran (comme « déjeuner / dîner / souper » à Sherbrooke) ?',
      'fr-ca': '8. Quel trio désigne dans l’ordre les repas du matin, du midi et du soir en valdauran — calqué sur notre « déjeuner / dîner / souper » ?',
      la: '8. Quae tria vocabula Valdaurana ientaculum, prandium et cenam recto ordine significant?'
    },
    options: [
      'Esmorzàr · Dinnàr · Sopàr',
      'Sopàr · Esmorzàr · Goitàr',
      'Petit-esmorzàr · Sopàr · Dinnàr'
    ],
    correctIndex: 0,
    explanations: {
      'x-valdauran': 'Esmorzàr (matìn), Dinnàr (mièdz-dzòrn, coma « dîner » al Quebèc!) e Sopàr (sèr, coma « souper »)!',
      'en-gb': 'Esmorzàr (breakfast), Dinnàr (midday lunch — cognate with Québécois "dîner"!), and Sopàr (evening supper — cognate with "souper")!',
      'en-us': 'Esmorzàr (breakfast), Dinnàr (lunch — matching Québécois "dîner"!), and Sopàr (dinner/supper — matching "souper")!',
      'en-ca': 'Esmorzàr (breakfast), Dinnàr (lunch — matching Sherbrooke "dîner"!), and Sopàr (supper — matching "souper")!',
      de: 'Esmorzàr (Frühstück), Dinnàr (Mittagessen) und Sopàr (Abendessen)!',
      fr: 'Esmorzàr (matin), Dinnàr (midi, comme « dîner » au Québec !) et Sopàr (soir, comme « souper ») !',
      'fr-ca': 'Esmorzàr (déjeuner), Dinnàr (dîner du midi) pis Sopàr (souper du soir) — pas moyen de se tromper d’heure !',
      la: 'Esmorzàr (ientaculum), Dinnàr (prandium meridianum), et Sopàr (cena vespertina)!'
    }
  }
];
