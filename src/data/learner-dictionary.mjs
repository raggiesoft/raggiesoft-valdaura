/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/learner-dictionary.mjs
 * Property: https://valdaura.raggiesoft.com (`/learn` Language Academy)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (WHY THIS MULTILINGUAL DICTIONARY EXISTS):
 *   While the 6-Rule Vulgar Latin Compiler shows *how* Valdauràn evolved from
 *   Roman Alpine Latin, everyday visitors want a practical **Language
 *   Translation Dictionary**:
 *     - "I speak American English (`en-US`) — how do I say *elevator*,
 *       *restroom*, *free train*, *hot chocolate*, or *thank you* in Valdauràn?"
 *     - "I speak British English (`en-GB`), Canadian English (`en-CA`),
 *       German (`de`), European French (`fr`), or Québécois French (`fr-CA`) —
 *       show me Valdauràn translations using MY everyday words!"
 *
 *   Notice why distinct regional columns (`en-us`, `en-gb`, `en-ca`, `de`,
 *   `fr`, `fr-ca`) matter so much in *The Keys to Pieralta*:
 *     - `en-US` says *elevator*, *restroom*, *freight truck*, *parking lot*,
 *       *flashlight*, *line*, and *fall* — whereas `en-GB` says *lift*,
 *       *toilets*, *lorry*, *car park*, *torch*, *queue*, and *autumn*, and
 *       `en-CA` says *elevator*, *washroom*, *transport truck*, and *lineup*!
 *     - `fr-CA` (Sherbrooke) says *déjeuner / dîner / souper*, *chandail*,
 *       *fin de semaine*, and *breuvage* — whereas `fr` (Paris) says
 *       *petit-déjeuner / déjeuner / dîner*, *un pull*, *le week-end*, and
 *       *boisson*!
 *
 *   Every Valdauràn headword and example sentence in this file is checked at
 *   build time against `validateValdauranStrings` so all 6 sound laws and
 *   Rule 6 final-stress grave accents stay 100% consistent.
 * ============================================================================
 */

export const LEARNER_SOURCE_LANGUAGES = [
  { code: 'en-us', shortCode: 'EN-US', label: 'English (US)' },
  { code: 'en-gb', shortCode: 'EN-GB', label: 'English (UK)' },
  { code: 'en-ca', shortCode: 'EN-CA', label: 'English (CA)' },
  { code: 'de', shortCode: 'DE', label: 'Deutsch' },
  { code: 'fr', shortCode: 'FR', label: 'Français (Europe)' },
  { code: 'fr-ca', shortCode: 'FR-CA', label: 'Français (Québec)' },
  { code: 'la', shortCode: 'LA', label: 'Latina (Romana)' }
];

export const DICTIONARY_UI_TEXT = {
  'x-valdauran': {
    eyebrow: 'Diccionari Bilingüe d’Aprendissatge · 6 Lengas',
    title: 'Diccionari de Traducciòn Valdauràn',
    lead: 'Causissètz la lenga que parlàtz cada dzòrn (en-US, en-GB, en-CA, de, fr o fr-CA) per aprèndre el vocabulari valdauràn amb prononciaciòn, etimologia latina e frasas d’exemple.',
    iSpeakLabel: 'Parli :',
    directionLabel: 'Sens :',
    dirToValdauran: 'Ma lenga → Valdauràn',
    dirFromValdauran: 'Valdauràn → Ma lenga',
    searchLabel: 'Cercàr un mot o una frasa',
    searchPlaceholder: 'Ex. : elevator, lift, washroom, chandail, Aufzug, castèld, mercì…',
    categoryAll: 'Tots',
    categories: {
      greetings: 'Salutaziòns',
      meals: 'Repàs e Nombres',
      family: 'Familha',
      transit: 'Trens e Autobùs',
      castle: 'Castèld e Piera',
      civic: 'Republica e Dignitàld',
      bakery: ' Forn e Cidre',
      access: 'Santàld e Accès'
    },
    hearWord: 'Escoltàr',
    latinRootLabel: 'Raiç latina :',
    exampleLabel: 'Exemple :',
    countSuffix: 'entradas afichadas',
    quizEyebrow: 'Pratica Interactiva · Valdauràn e Francés de Sherbrooke',
    quizTitle: 'Mini-Quiz de las 6 Règlas e dels Dos Franceses',
    quizLead: 'Verificàtz cossì las règlas del latin alpin e l’aurelha de Sherbrooke del Cuont Benedìt foncionan dins la vida vidanta.',
    quizCheckBtn: 'Verificàr',
    quizCorrect: 'Exacte !',
    quizTryAgain: 'Ensajàtz una autra responsa :'
  },
  'en-gb': {
    eyebrow: 'Interactive Learner’s Translation Dictionary · 6 Spoken Locales',
    title: 'Learn Valdauràn From Your Own Language',
    lead: 'Select the exact language variety you speak at home (British, American, or Canadian English, German, European French, or Québécois French) to translate everyday words and phrases into Valdauràn with pronunciation, Latin sound-law tags, and example sentences.',
    iSpeakLabel: 'I speak:',
    directionLabel: 'Direction:',
    dirToValdauran: 'My Language → Valdauràn',
    dirFromValdauran: 'Valdauràn → My Language',
    searchLabel: 'Search any word or phrase',
    searchPlaceholder: 'Try: lift, toilets, car park, castle, thank you, hot chocolate, castèld…',
    categoryAll: 'All Topics',
    categories: {
      greetings: 'Greetings & Courtesy',
      meals: 'Meals, Time & Numbers',
      family: 'Family & Household',
      transit: 'Trains & Buses',
      castle: 'Castle & Architecture',
      civic: 'Republic & Dignity',
      bakery: 'Bakery & Cider',
      access: 'Health & Step-Free Access'
    },
    hearWord: 'Listen',
    latinRootLabel: 'Latin root:',
    exampleLabel: 'Example:',
    countSuffix: 'dictionary entries shown',
    quizEyebrow: 'Interactive Ear-Training · Valdauràn & Sherbrooke French',
    quizTitle: '6-Rule Compiler & Two-French Practice Quiz',
    quizLead: 'Test your command of Valdauràn’s six Alpine sound laws alongside the Sherbrooke vs. Paris French contrasts that shaped Count Benedìt’s household.',
    quizCheckBtn: 'Check Answer',
    quizCorrect: 'Spot on!',
    quizTryAgain: 'Not quite — look closely at the sound rule:'
  },
  'en-us': {
    eyebrow: 'Interactive Learner’s Translation Dictionary · 6 Spoken Locales',
    title: 'Learn Valdauràn From American English (or 5 Other Languages)',
    lead: 'Starting from everyday American English (elevator, restroom, parking lot, freight truck, fall) — or switching to UK/Canadian English, German, Parisian French, or Québécois French — look up how to speak and read Valdauràn with clear phonetics and in-context sentences.',
    iSpeakLabel: 'I speak:',
    directionLabel: 'Direction:',
    dirToValdauran: 'My Language → Valdauràn',
    dirFromValdauran: 'Valdauràn → My Language',
    searchLabel: 'Translate a word or phrase',
    searchPlaceholder: 'Try: elevator, restroom, parking lot, flashlight, grandmother, hot chocolate, castèld…',
    categoryAll: 'All Topics',
    categories: {
      greetings: 'Greetings & Courtesy',
      meals: 'Meals, Time & Numbers',
      family: 'Family & Household',
      transit: 'Trains & Transit',
      castle: 'Castle & Architecture',
      civic: 'Republic & Dignity',
      bakery: 'Bakery & Cider',
      access: 'Health & Accessibility'
    },
    hearWord: 'Listen',
    latinRootLabel: 'Latin root:',
    exampleLabel: 'Example:',
    countSuffix: 'dictionary entries shown',
    quizEyebrow: 'Interactive Ear-Training · Valdauràn & Sherbrooke French',
    quizTitle: '6-Rule Compiler & Two-French Practice Quiz',
    quizLead: 'Test how Valdauràn’s six Vulgar Latin sound shifts work alongside the Sherbrooke vs. Paris French differences from Morrison Middle School and Castèld de Pieralta.',
    quizCheckBtn: 'Check Answer',
    quizCorrect: 'Correct!',
    quizTryAgain: 'Not quite — check the sound-shift clue:'
  },
  'en-ca': {
    eyebrow: 'Interactive Learner’s Translation Dictionary · 6 Spoken Locales',
    title: 'Learn Valdauràn From Canadian English (or 5 Other Languages)',
    lead: 'Translate everyday Canadian English (washroom, elevator, lineup, transport truck, fall) — or switch to Québécois French, US/UK English, German, or European French — straight into Valdauràn with phonetic guides and full example sentences.',
    iSpeakLabel: 'I speak:',
    directionLabel: 'Direction:',
    dirToValdauran: 'My Language → Valdauràn',
    dirFromValdauran: 'Valdauràn → My Language',
    searchLabel: 'Translate a word or phrase',
    searchPlaceholder: 'Try: washroom, elevator, lineup, grandmother, hot chocolate, free train, castèld…',
    categoryAll: 'All Topics',
    categories: {
      greetings: 'Greetings & Courtesy',
      meals: 'Meals, Time & Numbers',
      family: 'Family & Household',
      transit: 'Trains & Transit',
      castle: 'Castle & Architecture',
      civic: 'Republic & Dignity',
      bakery: 'Bakery & Cider',
      access: 'Health & Accessibility'
    },
    hearWord: 'Listen',
    latinRootLabel: 'Latin root:',
    exampleLabel: 'Example:',
    countSuffix: 'dictionary entries shown',
    quizEyebrow: 'Interactive Ear-Training · Valdauràn & Sherbrooke French',
    quizTitle: '6-Rule Compiler & Two-French Practice Quiz',
    quizLead: 'Practice Valdauràn’s six deterministic sound shifts alongside the Eastern Townships (Sherbrooke) vs. Parisian French contrasts honoured across Pieralta.',
    quizCheckBtn: 'Check Answer',
    quizCorrect: 'Right on!',
    quizTryAgain: 'Close — check the rule note:'
  },
  de: {
    eyebrow: 'Interaktives Lernwörterbuch · 6 Ausgangssprachen',
    title: 'Valdauràn aus Ihrer Muttersprache lernen',
    lead: 'Wählen Sie Deutsch (oder US-/UK-/kanadisches Englisch sowie europäisches oder Québec-Französisch), um Alltagswörter mit Lautschrift, lateinischen Lautgesetzen und Beispielsätzen ins Valdaurische zu übersetzen.',
    iSpeakLabel: 'Ich spreche:',
    directionLabel: 'Richtung:',
    dirToValdauran: 'Meine Sprache → Valdauràn',
    dirFromValdauran: 'Valdauràn → Meine Sprache',
    searchLabel: 'Wort oder Wendung suchen',
    searchPlaceholder: 'z. B. Aufzug, Bahnhof, Rollstuhl, Burg, Trinkschokolade, danke, castèld…',
    categoryAll: 'Alle Themen',
    categories: {
      greetings: 'Begrüßung & Höflichkeit',
      meals: 'Mahlzeiten, Zeit & Zahlen',
      family: 'Familie & Haushalt',
      transit: 'Bahn & Bus (TPV)',
      castle: 'Burg & Baukunst',
      civic: 'Republik & Menschenwürde',
      bakery: 'Backstube & Apfelmost',
      access: 'Gesundheit & Barrierefreiheit'
    },
    hearWord: 'Anhören',
    latinRootLabel: 'Lateinischer Stamm:',
    exampleLabel: 'Beispiel:',
    countSuffix: 'Wörterbucheinträge angezeigt',
    quizEyebrow: 'Interaktives Sprachtraining · Valdauràn & Sherbrooke-Französisch',
    quizTitle: 'Übungsquiz: Die 6 Lautgesetze & Zwei Französisch-Standards',
    quizLead: 'Prüfen Sie Ihr Wissen über die sechs alpin-romanischen Lautgesetze und die Unterschiede zwischen Québec- und Pariser Französisch.',
    quizCheckBtn: 'Prüfen',
    quizCorrect: 'Richtig!',
    quizTryAgain: 'Noch nicht ganz — beachten Sie die Lautregel:'
  },
  fr: {
    eyebrow: 'Dictionnaire d’apprentissage multilingue · 6 variétés linguistiques',
    title: 'Apprendre le Valdauràn depuis votre langue',
    lead: 'Choisissez le français d’Europe (petit-déjeuner, pull, week-end), le français du Québec (déjeuner, chandail, fin de semaine), l’allemand ou l’anglais (US, UK, CA) pour traduire mots et phrases courantes vers le valdauran.',
    iSpeakLabel: 'Je parle :',
    directionLabel: 'Sens :',
    dirToValdauran: 'Ma langue → Valdauràn',
    dirFromValdauran: 'Valdauràn → Ma langue',
    searchLabel: 'Rechercher un mot ou une expression',
    searchPlaceholder: 'Ex. : ascenseur, petit-déjeuner, pull, gratuit, château, chocolat chaud, castèld…',
    categoryAll: 'Tous les thèmes',
    categories: {
      greetings: 'Salutations & Politesse',
      meals: 'Repas, Heures & Nombres',
      family: 'Famille & Foyer',
      transit: 'Trains & Autobus',
      castle: 'Château & Architecture',
      civic: 'République & Dignité',
      bakery: 'Boulangerie & Cidre',
      access: 'Santé & Accessibilité'
    },
    hearWord: 'Écouter',
    latinRootLabel: 'Racine latine :',
    exampleLabel: 'Exemple :',
    countSuffix: 'entrées affichées',
    quizEyebrow: 'Entraînement interactif · Valdauràn & Français de Sherbrooke',
    quizTitle: 'Mini-Quiz : Les 6 lois phonétiques & les deux français',
    quizLead: 'Testez les six règles d’évolution du latin alpin ainsi que les contrastes entre français de Sherbrooke et français de Paris.',
    quizCheckBtn: 'Vérifier',
    quizCorrect: 'Exact !',
    quizTryAgain: 'Pas tout à fait — voyez l’indice :'
  },
  'fr-ca': {
    eyebrow: 'Dictionnaire d’apprentissage multilingue · 6 variétés linguistiques',
    title: 'Apprendre le Valdauràn à partir du français d’ici (ou de 5 autres langues)',
    lead: 'Partez directement du français québécois de Sherbrooke (déjeuner, dîner, souper, chandail, fin de semaine, breuvage, salle de bain) — ou basculez vers l’anglais américain, canadien ou britannique, l’allemand ou le français d’Europe — pour apprendre le valdauran.',
    iSpeakLabel: 'Je parle :',
    directionLabel: 'Sens :',
    dirToValdauran: 'Ma langue → Valdauràn',
    dirFromValdauran: 'Valdauràn → Ma langue',
    searchLabel: 'Chercher un mot ou une expression',
    searchPlaceholder: 'Ex. : chandail, dîner, fin de semaine, salle de bain, ascenseur, grand-maman, castèld…',
    categoryAll: 'Tous les sujets',
    categories: {
      greetings: 'Salutations & Politesse',
      meals: 'Repas, Heures & Nombres',
      family: 'Famille & Maison',
      transit: 'Trains & Autobus',
      castle: 'Château & Architecture',
      civic: 'République & Dignité',
      bakery: 'Boulangerie & Cidre',
      access: 'Santé & Sans marches'
    },
    hearWord: 'Écouter',
    latinRootLabel: 'Racine latine :',
    exampleLabel: 'Exemple :',
    countSuffix: 'entrées affichées',
    quizEyebrow: 'Entraînement interactif · Valdauràn & Français de Sherbrooke',
    quizTitle: 'Mini-Quiz : Les 6 règles & l’oreille de Sherbrooke',
    quizLead: 'Mettez à l’épreuve les six lois phonétiques du valdauran ainsi que le passage éclair entre le français de l’Estrie et le français de Paris.',
    quizCheckBtn: 'Vérifier',
    quizCorrect: 'En plein dans le mille !',
    quizTryAgain: 'Pas tout à fait — regardez l’indice :'
  },
  la: {
    eyebrow: 'Lexicon Tironum Septem Linguarum · Pronuntiatio Romana Restituta',
    title: 'Disce Valdauranam ex Lingua Latina Romana (vel Sex Aliis Linguis)',
    lead: 'Elige Linguam Latinam Romanam classicam (vel Anglicam, Germanicam, aut Francogallicam) ut vocabula quotidiana cum stirpibus phoneticis et sententiis integris in sermonem Valdauranum vertas.',
    iSpeakLabel: 'Loquor:',
    directionLabel: 'Ordo:',
    dirToValdauran: 'Lingua Mea → Valdauràn',
    dirFromValdauran: 'Valdauràn → Lingua Mea',
    searchLabel: 'Quaere vocabulum vel locutionem',
    searchPlaceholder: 'Exempli gratia: castellum, scutum, sella rotata, pegma, prandium, salve, castèld…',
    categoryAll: 'Omnia Capita',
    categories: {
      greetings: 'Salutationes et Urbanitas',
      meals: 'Epulae, Tempora et Numeri',
      family: 'Familia et Domus',
      transit: 'Tramina et Autoraedae',
      castle: 'Arx et Architectura',
      civic: 'Res Publica et Dignitas',
      bakery: 'Pistrinum et Mustum',
      access: 'Valetudo et Aditus Planus'
    },
    hearWord: 'Audi',
    latinRootLabel: 'Stirps Latina:',
    exampleLabel: 'Exemplum:',
    countSuffix: 'lemmata ostensa',
    quizEyebrow: 'Exercitatio Phonetica · Lingua Latina Alpina et Duplex Francogallica',
    quizTitle: 'Certamen Sex Legum Sonorum et Sermonum',
    quizLead: 'Experire sex leges mutationum a Latina Romana ad Valdauranam una cum discrimine inter Francogallicam Lutetianam et Canadensem.',
    quizCheckBtn: 'Proba',
    quizCorrect: 'Rectissime!',
    quizTryAgain: 'Nondum — respice legem phoneticam:'
  }
};

// ----------------------------------------------------------------------------
// 60 RICH REGIONAL-AWARE LEARNER DICTIONARY ENTRIES
// ----------------------------------------------------------------------------
export const LEARNER_DICTIONARY_ENTRIES = [
  // === 1. GREETINGS & COURTESY ===
  {
    id: 'good-day',
    cat: 'greetings',
    valdauran: 'Buon dzòrn',
    phonetic: 'BWON DZÒRN',
    pos: 'interj.',
    latin: 'Bonus Diurnus (R1 + R4 + R6)',
    meanings: {
      'en-us': 'Hello / Good morning / Good day',
      'en-gb': 'Good day / Good morning / Hello',
      'en-ca': 'Hello / Good morning / Good day',
      de: 'Guten Tag / Guten Morgen',
      fr: 'Bonjour',
      'fr-ca': 'Bonjour / Bon matin',
      la: 'Salve / Ave (salutatio diurna)'
    },
    exampleValdauran: 'Buon dzòrn, Cuont Benedìt! La puorta ès avièrta.',
    examples: {
      'en-us': 'Good morning, Count Benedìt! The gate is open.',
      'en-gb': 'Good day, Count Benedìt! The gate is open.',
      'en-ca': 'Good morning, Count Benedìt! The gate is open.',
      de: 'Guten Tag, Graf Benedìt! Das Tor steht offen.',
      fr: 'Bonjour, Comte Benedìt ! La porte est ouverte.',
      'fr-ca': 'Bonjour, Comte Benedìt ! La porte est ouverte.',
      la: 'Salve, Comes Benedicte! Porta patet.'
    }
  },
  {
    id: 'good-evening',
    cat: 'greetings',
    valdauran: 'Buona noit',
    phonetic: 'BWOH-nah NOYT',
    pos: 'interj.',
    latin: 'Bona Noctem (R1 + R3 + R4)',
    meanings: {
      'en-us': 'Good evening / Good night',
      'en-gb': 'Good evening / Good night',
      'en-ca': 'Good evening / Good night',
      de: 'Guten Abend / Gute Nacht',
      fr: 'Bonsoir / Bonne nuit',
      'fr-ca': 'Bonsoir / Bonne nuit',
      la: 'Vesper felix / Nox placida'
    },
    exampleValdauran: 'Buona noit, e laissàtz la lanterna d’ambra alucada.',
    examples: {
      'en-us': 'Good night, and leave the amber night-light switched on.',
      'en-gb': 'Good night, and leave the amber lantern switched on.',
      'en-ca': 'Good night, and leave the amber night-light on.',
      de: 'Gute Nacht, und lasst die bernsteinfarbene Laterne brennen.',
      fr: 'Bonne nuit, et laissez la veilleuse ambrée allumée.',
      'fr-ca': 'Bonne nuit, pis laissez la veilleuse ambrée allumée.',
      la: 'Nox placida sit, ac lucernam sucineam accensam relinquite.'
    }
  },
  {
    id: 'thank-you',
    cat: 'greetings',
    valdauran: 'Mercì plan',
    phonetic: 'mehr-SÌ PLAHN',
    pos: 'interj.',
    latin: 'Merces Plana (R1 + R6)',
    meanings: {
      'en-us': 'Thank you very much / Thanks a lot',
      'en-gb': 'Thank you very much / Many thanks',
      'en-ca': 'Thank you very much / Thanks so much',
      de: 'Herzlichen Dank / Vielen Dank',
      fr: 'Merci beaucoup',
      'fr-ca': 'Merci ben gros / Merci beaucoup',
      la: 'Gratias maximas ago / Multam gratiam habeo'
    },
    exampleValdauran: 'Mercì plan per el cidre caud sensa alcòl.',
    examples: {
      'en-us': 'Thank you very much for the warm alcohol-free apple cider.',
      'en-gb': 'Many thanks for the warm alcohol-free spiced cider.',
      'en-ca': 'Thank you so much for the warm alcohol-free apple cider.',
      de: 'Herzlichen Dank für den warmen alkoholfreien Apfelmost.',
      fr: 'Merci beaucoup pour le cidre chaud sans alcool.',
      'fr-ca': 'Merci beaucoup pour le cidre chaud sans alcool.',
      la: 'Gratias maximas pro musto malorum calido sine temeto ago.'
    }
  },
  {
    id: 'please',
    cat: 'greetings',
    valdauran: 'Per plazèr',
    phonetic: 'pehr plah-ZÈR',
    pos: 'phr.',
    latin: 'Per Placere (R1 + R6)',
    meanings: {
      'en-us': 'Please',
      'en-gb': 'Please',
      'en-ca': 'Please',
      de: 'Bitte',
      fr: 'S’il vous plaît',
      'fr-ca': 'S’il vous plaît / S’il te plaît',
      la: 'Quaeso / Sis (si vis)'
    },
    exampleValdauran: 'Dobrètz la puorta de l’ascensuor, per plazèr.',
    examples: {
      'en-us': 'Please open the elevator door.',
      'en-gb': 'Please open the lift door.',
      'en-ca': 'Please open the elevator door.',
      de: 'Öffnen Sie bitte die Aufzugstür.',
      fr: 'Ouvrez la porte de l’ascenseur, s’il vous plaît.',
      'fr-ca': 'Ouvrez la porte de l’ascenseur, s’il vous plaît.',
      la: 'Aperi ostium pegmatis scansorii, quaeso.'
    }
  },
  {
    id: 'welcome',
    cat: 'greetings',
    valdauran: 'Benvengùds',
    phonetic: 'behn-vehn-GÙDS',
    pos: 'interj.',
    latin: 'Bene Venutos (R1 + R5 + R6)',
    meanings: {
      'en-us': 'Welcome (to all)',
      'en-gb': 'Welcome (to all)',
      'en-ca': 'Welcome (everyone)',
      de: 'Herzlich willkommen',
      fr: 'Bienvenue à tous',
      'fr-ca': 'Bienvenue à tout le monde',
      la: 'Salvete omnes / Gratus est adventus vester'
    },
    exampleValdauran: 'Benvengùds a Castèld de Pieralta e a la Republica de Valdaura.',
    examples: {
      'en-us': 'Welcome to Castèld de Pieralta and the Republic of Valdaura.',
      'en-gb': 'Welcome to Castèld de Pieralta and the Republic of Valdaura.',
      'en-ca': 'Welcome to Castèld de Pieralta and the Republic of Valdaura.',
      de: 'Willkommen auf Castèld de Pieralta und in der Republik Valdauren.',
      fr: 'Bienvenue à Castèld de Pieralta et en République de Valdaure.',
      'fr-ca': 'Bienvenue à Castèld de Pieralta et en République de Valdaure.',
      la: 'Salvete ad Arcem Petrae Altae et ad Rem Publicam Vallis Aureliae.'
    }
  },
  {
    id: 'excuse-me',
    cat: 'greetings',
    valdauran: 'Perdonàtz',
    phonetic: 'pehr-doh-NÀTS',
    pos: 'interj.',
    latin: 'Perdonatis (R1 + R6)',
    meanings: {
      'en-us': 'Excuse me / Pardon me',
      'en-gb': 'Excuse me / Pardon me',
      'en-ca': 'Excuse me / Sorry',
      de: 'Entschuldigung / Verzeihung',
      fr: 'Excusez-moi / Pardon',
      'fr-ca': 'Excusez-moi / Pardon',
      la: 'Ignosce mihi / Da veniam'
    },
    exampleValdauran: 'Perdonàtz, ont ès el quai per Gara de Pieralta-Vald?',
    examples: {
      'en-us': 'Excuse me, where is the track for Pieralta-Vald Station?',
      'en-gb': 'Excuse me, where is the platform for Pieralta-Vald Station?',
      'en-ca': 'Excuse me, where is the platform for Pieralta-Vald Station?',
      de: 'Entschuldigung, wo ist der Bahnsteig nach Pieralta-Vald?',
      fr: 'Excusez-moi, où est le quai pour la gare de Pieralta-Vald ?',
      'fr-ca': 'Excusez-moi, où est le quai pour la gare de Pieralta-Vald ?',
      la: 'Ignoscite, ubi est crepido ad stationem Pieralta-Vald?'
    }
  },
  {
    id: 'silence-respect',
    cat: 'greetings',
    valdauran: 'Silenci e respèt',
    phonetic: 'see-LEHN-see eh reh-SPÈT',
    pos: 'phr.',
    latin: 'Silentium et Respectus (R1 + R3 + R6)',
    meanings: {
      'en-us': 'Silence and respect (sacred memorial decorum)',
      'en-gb': 'Silence and respect (sacred memorial decorum)',
      'en-ca': 'Silence and respect (sacred memorial decorum)',
      de: 'Stille und Respekt (Ehrenmal-Ordnung)',
      fr: 'Silence et respect (recueillement au mémorial)',
      'fr-ca': 'Silence et respect (recueillement au mémorial)',
      la: 'Silentium ac reverentia (mos sacrarii publici)'
    },
    exampleValdauran: 'Silenci e respèt davant el Memoriàld de las Lanternas Scuras.',
    examples: {
      'en-us': 'Silence and respect before the Memorial of the Darkened Lanterns.',
      'en-gb': 'Silence and respect before the Memorial of the Darkened Lanterns.',
      'en-ca': 'Silence and respect before the Memorial of the Darkened Lanterns.',
      de: 'Stille und Respekt vor dem Ehrenmal der Verdunkelten Laternen.',
      fr: 'Silence et respect devant le Mémorial des Lanternes Éteintes.',
      'fr-ca': 'Silence et respect devant le Mémorial des Lanternes Éteintes.',
      la: 'Silentium ac reverentia coram Sacrario Lucernarum Obscuratarum.'
    }
  },

  // === 2. MEALS, TIME & NUMBERS (HIGHLIGHTING FR-CA VS FR-FR & EN-US VS EN-GB) ===
  {
    id: 'breakfast',
    cat: 'meals',
    valdauran: 'Esmorzàr',
    phonetic: 'ehs-mor-ZÀR',
    pos: 'n.m.',
    latin: 'Admordere (R1 + R6)',
    meanings: {
      'en-us': 'breakfast',
      'en-gb': 'breakfast',
      'en-ca': 'breakfast',
      de: 'Frühstück',
      fr: 'petit-déjeuner (du matin)',
      'fr-ca': 'déjeuner (repas du matin)',
      la: 'ientaculum (cibus matutinus)'
    },
    exampleValdauran: 'Grand-maman verifica las redacciòns pendent l’esmorzàr.',
    examples: {
      'en-us': 'Grandma checks the school essays during breakfast.',
      'en-gb': 'Grandmother checks the school essays over breakfast.',
      'en-ca': 'Grand-maman checks the school essays over breakfast.',
      de: 'Die Großmutter prüft beim Frühstück die Schulaufsätze.',
      fr: 'Grand-maman relit les dissertations pendant le petit-déjeuner.',
      'fr-ca': 'Grand-maman corrige les rédactions pendant le déjeuner.',
      la: 'Avia commentationes scholares inter ientaculum recognoscit.'
    }
  },
  {
    id: 'lunch',
    cat: 'meals',
    valdauran: 'Dinnàr',
    phonetic: 'dee-NÀR',
    pos: 'n.m.',
    latin: 'Disjejunare (R1 + R6)',
    meanings: {
      'en-us': 'lunch (midday meal)',
      'en-gb': 'lunch (midday meal)',
      'en-ca': 'lunch (midday meal)',
      de: 'Mittagessen',
      fr: 'déjeuner (repas de midi)',
      'fr-ca': 'dîner (repas du midi — comme à Sherbrooke !)',
      la: 'prandium (cibus meridianus)'
    },
    exampleValdauran: 'A mièdz-dzòrn, prenem el dinnàr al campus de l’Universitàld.',
    examples: {
      'en-us': 'At noon, we eat lunch on the college quad.',
      'en-gb': 'At midday, we have lunch in the university courtyard.',
      'en-ca': 'At noon, we eat lunch on the university quad.',
      de: 'Um zwölf Uhr essen wir im Universitätshof zu Mittag.',
      fr: 'À midi, nous prenons le déjeuner sur le campus de l’Université.',
      'fr-ca': 'À midi, on prend notre dîner dans la cour de l’Université.',
      la: 'Meridie prandium in area Universitatis sumimus.'
    }
  },
  {
    id: 'supper',
    cat: 'meals',
    valdauran: 'Sopàr',
    phonetic: 'soh-PÀR',
    pos: 'n.m.',
    latin: 'Suppare (R1 + R6)',
    meanings: {
      'en-us': 'dinner / supper (evening meal)',
      'en-gb': 'supper / evening dinner',
      'en-ca': 'supper / dinner (evening meal)',
      de: 'Abendessen',
      fr: 'dîner (repas du soir)',
      'fr-ca': 'souper (repas du soir)',
      la: 'cena (epulae vespertinae)'
    },
    exampleValdauran: 'El sopàr familhàld ès prèst a la cozina a dètz-e-uèit oras.',
    examples: {
      'en-us': 'Family dinner is ready in the kitchen at 6:00 PM.',
      'en-gb': 'Family supper is ready in the kitchen at 18:00.',
      'en-ca': 'Family supper is ready in the kitchen at 6:00 PM.',
      de: 'Das gemeinsame Abendessen steht um achtzehn Uhr in der Küche bereit.',
      fr: 'Le dîner familial est prêt à la cuisine à dix-huit heures.',
      'fr-ca': 'Le souper en famille est prêt dans la cuisine à dix-huit heures.',
      la: 'Cena familiaris hora octava decima in culina parata est.'
    }
  },
  {
    id: 'weekend',
    cat: 'meals',
    valdauran: 'Fin de setmana',
    phonetic: 'FEEN deh seht-MAH-nah',
    pos: 'n.f.',
    latin: 'Finis Septimanae (R1)',
    meanings: {
      'en-us': 'weekend',
      'en-gb': 'weekend',
      'en-ca': 'weekend',
      de: 'Wochenende',
      fr: 'week-end / fin de semaine',
      'fr-ca': 'fin de semaine (jamais « le week-end » chez Grand-maman !)',
      la: 'exitus hebdomadis (dies Saturni et Solis)'
    },
    exampleValdauran: 'En fin de setmana, l’autobùs C1 circula fins a una ora quaranta-cinc.',
    examples: {
      'en-us': 'On weekends, the C1 shuttle bus runs until 1:45 AM.',
      'en-gb': 'At the weekend, Bus C1 runs until 01:45.',
      'en-ca': 'On weekends, the C1 bus runs until 1:45 AM.',
      de: 'Am Wochenende fährt die Buslinie C1 bis 01:45 Uhr.',
      fr: 'Le week-end, l’autobus C1 circule jusqu’à 01 h 45.',
      'fr-ca': 'En fin de semaine, l’autobus C1 roule jusqu’à 1 h 45.',
      la: 'Exitu hebdomadis autoraeda C1 usque ad horam 01:45 currit.'
    }
  },
  {
    id: 'autumn',
    cat: 'meals',
    valdauran: 'Autòn',
    phonetic: 'ow-TÒN',
    pos: 'n.m.',
    latin: 'Autumnus (R1 + R6)',
    meanings: {
      'en-us': 'fall / autumn',
      'en-gb': 'autumn',
      'en-ca': 'fall / autumn',
      de: 'Herbst',
      fr: 'automne',
      'fr-ca': 'automne',
      la: 'autumnus'
    },
    exampleValdauran: 'En autòn, els bòscs d’avèts dauran tota la vald.',
    examples: {
      'en-us': 'In the fall, the larch woods turn the whole valley gold.',
      'en-gb': 'In autumn, the larch woods turn the whole valley golden.',
      'en-ca': 'In the fall, the larch forests turn the whole valley gold.',
      de: 'Im Herbst färben die Lärchenwälder das ganze Tal golden.',
      fr: 'En automne, les mélèzes dorent toute la vallée.',
      'fr-ca': 'À l’automne, les forêts de mélèzes dorent toute la vallée.',
      la: 'Autumno silvae laricum totam vallem colore aureo vestiunt.'
    }
  },
  {
    id: 'monday',
    cat: 'meals',
    valdauran: 'Diluns',
    phonetic: 'dee-LOONS',
    pos: 'n.m.',
    latin: 'Dies Lunae (R1)',
    meanings: {
      'en-us': 'Monday',
      'en-gb': 'Monday',
      'en-ca': 'Monday',
      de: 'Montag',
      fr: 'lundi',
      'fr-ca': 'lundi',
      la: 'dies Lunae'
    },
    exampleValdauran: 'El primièr diluns del mes ès el Diluns Sensa Barreras.',
    examples: {
      'en-us': 'The first Monday of the month is Barrier-Free Sensory Monday.',
      'en-gb': 'The first Monday of the month is Barrier-Free Monday.',
      'en-ca': 'The first Monday of the month is Barrier-Free Sensory Monday.',
      de: 'Der erste Montag im Monat ist der Barrierefreie Montag.',
      fr: 'Le premier lundi du mois est le Lundi sans barrières.',
      'fr-ca': 'Le premier lundi du mois, c’est le Lundi sans barrières.',
      la: 'Primus dies Lunae cuiusque mensis est Dies Lunae Sine Clathris.'
    }
  },
  {
    id: 'numbers-1-10',
    cat: 'meals',
    valdauran: 'Un, dos, tres, quatre, cinc, sièis, sèt, uèit, nòu, dètz',
    phonetic: 'OON, DOHS, TREHS, KWAH-treh, SEENK, SYÈYS, SÈT, WÈYT, NÒW, DÈTS',
    pos: 'num.',
    latin: 'Unus..Decem (R1 + R3 + R4)',
    meanings: {
      'en-us': 'One, two, three, four, five, six, seven, eight, nine, ten',
      'en-gb': 'One, two, three, four, five, six, seven, eight, nine, ten',
      'en-ca': 'One, two, three, four, five, six, seven, eight, nine, ten',
      de: 'Eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn',
      fr: 'Un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix',
      'fr-ca': 'Un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix',
      la: 'Unus, duo, tres, quattuor, quinque, sex, septem, octo, novem, decem'
    },
    exampleValdauran: 'Quaranta-sièis lanternas scuras e quaranta-dos còfres romans.',
    examples: {
      'en-us': 'Forty-six darkened lanterns and forty-two Roman chests.',
      'en-gb': 'Forty-six darkened lanterns and forty-two Roman chests.',
      'en-ca': 'Forty-six darkened lanterns and forty-two Roman chests.',
      de: 'Sechsundvierzig verdunkelte Laternen und zweiundvierzig römische Truhen.',
      fr: 'Quarante-six lanternes éteintes et quarante-deux coffres romains.',
      'fr-ca': 'Quarante-six lanternes éteintes pis quarante-deux coffres romains.',
      la: 'Quadraginta sex lucernae obscuratae et quadraginta duae arcae Romanae.'
    }
  },

  // === 3. FAMILY & HOUSEHOLD ===
  {
    id: 'family',
    cat: 'family',
    valdauran: 'Familha',
    phonetic: 'fah-MEE-lyah',
    pos: 'n.f.',
    latin: 'Familia',
    meanings: {
      'en-us': 'family / united household',
      'en-gb': 'family / household',
      'en-ca': 'family / household',
      de: 'Familie / Hausgemeinschaft',
      fr: 'famille / maisonnée',
      'fr-ca': 'famille / maisonnée',
      la: 'familia / domus coniuncta'
    },
    exampleValdauran: 'Quatòrze personas, doas maisons, una sola familha.',
    examples: {
      'en-us': 'Fourteen people, two houses, one single family.',
      'en-gb': 'Fourteen people, two houses, one single family.',
      'en-ca': 'Fourteen people, two houses, one single family.',
      de: 'Vierzehn Menschen, zwei Häuser, eine einzige Familie.',
      fr: 'Quatorze personnes, deux maisons, une seule famille.',
      'fr-ca': 'Quatorze personnes, deux maisons, une seule famille.',
      la: 'Quattuordecim homines, duae domus, una familia.'
    }
  },
  {
    id: 'grandmother',
    cat: 'family',
    valdauran: 'Grand-màire',
    phonetic: 'grahnd-MÀY-reh',
    pos: 'n.f.',
    latin: 'Grandis Mater (R1 + R3)',
    meanings: {
      'en-us': 'grandmother / grandma',
      'en-gb': 'grandmother / gran',
      'en-ca': 'grandmother / Grand-maman',
      de: 'Großmutter / Oma',
      fr: 'grand-mère / mamie',
      'fr-ca': 'grand-maman',
      la: 'avia'
    },
    exampleValdauran: 'Tots els uèit enfants apèlan Colette lor Grand-maman.',
    examples: {
      'en-us': 'All eight kids call Colette their Grand-maman.',
      'en-gb': 'All eight children call Colette their Grand-maman.',
      'en-ca': 'All eight kids call Colette their Grand-maman.',
      de: 'Alle acht Kinder nennen Colette ihre Grand-maman.',
      fr: 'Les huit enfants appellent Colette leur Grand-maman.',
      'fr-ca': 'Les huit jeunes appellent tous Colette leur Grand-maman.',
      la: 'Omnes octo liberi Colettam aviam suam appellant.'
    }
  },
  {
    id: 'cousin',
    cat: 'family',
    valdauran: 'Cosìn / Cosina',
    phonetic: 'koh-ZÌN / koh-ZEE-nah',
    pos: 'n.',
    latin: 'Consobrinus (R1 + R6)',
    meanings: {
      'en-us': 'cousin (male / female)',
      'en-gb': 'cousin (male / female)',
      'en-ca': 'cousin (male / female)',
      de: 'Cousin / Cousine',
      fr: 'cousin / cousine',
      'fr-ca': 'cousin / cousine',
      la: 'consobrinus / consobrina (vel patruelis)'
    },
    exampleValdauran: 'Las tres cosinas de Benedìt velhan sus el cada dzòrn.',
    examples: {
      'en-us': 'Benedìt’s three female cousins look out for him every single day.',
      'en-gb': 'Benedìt’s three female cousins look after him every day.',
      'en-ca': 'Benedìt’s three female cousins watch out for him every day.',
      de: 'Benedìts drei Cousinen stehen ihm jeden Tag zur Seite.',
      fr: 'Les trois cousines de Benedìt veillent sur lui chaque jour.',
      'fr-ca': 'Les trois cousines à Benedìt veillent sur lui chaque jour.',
      la: 'Tres consobrinae Benedicti cotidie eum custodiunt.'
    }
  },
  {
    id: 'uncle',
    cat: 'family',
    valdauran: 'Oncle',
    phonetic: 'OHN-kleh',
    pos: 'n.m.',
    latin: 'Avunculus (R1)',
    meanings: {
      'en-us': 'uncle',
      'en-gb': 'uncle',
      'en-ca': 'uncle',
      de: 'Onkel',
      fr: 'oncle',
      'fr-ca': 'mononcle / oncle',
      la: 'avunculus (frater matris) / patruus (frater patris)'
    },
    exampleValdauran: 'Els tres oncles agìsson conjuntamènt e solidariamènt.',
    examples: {
      'en-us': 'The three uncles act jointly and severally as guardians.',
      'en-gb': 'The three uncles act jointly and severally as guardians.',
      'en-ca': 'The three uncles act jointly and severally as guardians.',
      de: 'Die drei Onkel handeln gemeinsam und einzeln als Vormünder.',
      fr: 'Les trois oncles agissent conjointement et solidairement.',
      'fr-ca': 'Les trois oncles agissent conjointement et solidairement.',
      la: 'Tres avunculi coniunctim et in solidum tutelam gerunt.'
    }
  },
  {
    id: 'sweater',
    cat: 'family',
    valdauran: 'Tricòt de lana',
    phonetic: 'tree-KÒT deh LAH-nah',
    pos: 'n.m.',
    latin: 'Tricotum Lanae (R1 + R6)',
    meanings: {
      'en-us': 'sweater / pullover',
      'en-gb': 'jumper / woollen pullover',
      'en-ca': 'sweater',
      de: 'Wollpullover',
      fr: 'pull / tricot de laine',
      'fr-ca': 'chandail de laine (le mot que Mme Garnier encerclait en rouge !)',
      la: 'tunica lanea densa'
    },
    exampleValdauran: 'Pòrta un tricòt de lana cauda sus la terrassa del castèld.',
    examples: {
      'en-us': 'Wear a warm wool sweater out on the castle terrace.',
      'en-gb': 'Wear a warm woollen jumper out on the castle terrace.',
      'en-ca': 'Wear a warm wool sweater out on the castle terrace.',
      de: 'Trag auf der Burgterrasse einen warmen Wollpullover.',
      fr: 'Porte un pull de laine bien chaud sur la terrasse du château.',
      'fr-ca': 'Mets un chandail de laine chaud sur la terrasse du château.',
      la: 'Indue tunicam laneam calidam in solario castelli.'
    }
  },
  {
    id: 'apartment-residence',
    cat: 'family',
    valdauran: 'Residéncia familhàlda',
    phonetic: 'reh-zee-DEHN-syah fah-mee-LYÀL-dah',
    pos: 'n.f.',
    latin: 'Residentia Familialis (R2 + R6)',
    meanings: {
      'en-us': 'family residence / four-story apartment wing',
      'en-gb': 'family residence / four-storey living quarters',
      'en-ca': 'family residence / four-storey home',
      de: 'Familienwohnhaus (viergeschossiger Kalksteinbau)',
      fr: 'résidence familiale (à quatre niveaux)',
      'fr-ca': 'résidence familiale (à quatre étages en pierre)',
      la: 'domus familiaris (quattuor tabulatorum ex lapide)'
    },
    exampleValdauran: 'La residéncia familhàlda a dos sossòls religàlds al castèld.',
    examples: {
      'en-us': 'The family residence has two basement levels linked straight to the castle.',
      'en-gb': 'The family residence has two basement storeys linked straight to the castle.',
      'en-ca': 'The family residence has two basement levels connected right to the castle.',
      de: 'Das Familienwohnhaus besitzt zwei direkt mit der Burg verbundene Untergeschosse.',
      fr: 'La résidence familiale compte deux sous-sols reliés directement au château.',
      'fr-ca': 'La résidence familiale a deux sous-sols reliés direct au château.',
      la: 'Domus familiaris duo tabulata subterranea cum castello coniuncta habet.'
    }
  },

  // === 4. TRAINS & TRANSIT (`TPV`) ===
  {
    id: 'elevator-lift',
    cat: 'transit',
    valdauran: 'Ascensuor',
    phonetic: 'ah-sehn-SWOR',
    pos: 'n.m.',
    latin: 'Ascensorem (R1 + R4)',
    meanings: {
      'en-us': 'elevator',
      'en-gb': 'lift (passenger lift)',
      'en-ca': 'elevator',
      de: 'Aufzug / Fahrstuhl',
      fr: 'ascenseur',
      'fr-ca': 'ascenseur',
      la: 'pegma scansorium (machina elevatoria)'
    },
    exampleValdauran: 'L’ascensuor d’alumini puja dètz-e-uèit mètres sensa tocàr la piera.',
    examples: {
      'en-us': 'The aluminum elevator rises 18 meters without touching the medieval stone.',
      'en-gb': 'The aluminium lift rises 18 metres without touching the medieval stonework.',
      'en-ca': 'The aluminum elevator rises 18 metres without touching the medieval stone.',
      de: 'Der Aluminiumaufzug steigt 18 Meter empor, ohne den mittelalterlichen Stein zu berühren.',
      fr: 'L’ascenseur en aluminium monte de 18 mètres sans toucher la pierre médiévale.',
      'fr-ca': 'L’ascenseur en aluminium monte de 18 mètres sans toucher une seule pierre.',
      la: 'Pegma scansorium octodecim metra surgit nullo saxo mediaevali perforato.'
    }
  },
  {
    id: 'train-station',
    cat: 'transit',
    valdauran: 'Gara / Estaziòn',
    phonetic: 'GAH-rah / eh-stah-ZYÒN',
    pos: 'n.f.',
    latin: 'Statio (R1 + R5 + R6)',
    meanings: {
      'en-us': 'train station / rail depot',
      'en-gb': 'railway station',
      'en-ca': 'train station',
      de: 'Bahnhof',
      fr: 'gare ferroviaire',
      'fr-ca': 'gare de train',
      la: 'statio ferriviaria'
    },
    exampleValdauran: 'Gara de Pieralta-Vald ès a sièis minùts del castèld en autobùs C1.',
    examples: {
      'en-us': 'Pieralta-Vald Station is six minutes from the castle on the C1 shuttle bus.',
      'en-gb': 'Pieralta-Vald railway station is six minutes from the castle by C1 bus.',
      'en-ca': 'Pieralta-Vald Station is six minutes from the castle on the C1 bus.',
      de: 'Der Bahnhof Pieralta-Vald liegt sechs Busminuten mit der Linie C1 von der Burg entfernt.',
      fr: 'La gare de Pieralta-Vald est à six minutes du château par l’autobus C1.',
      'fr-ca': 'La gare de Pieralta-Vald est à six minutes du château avec l’autobus C1.',
      la: 'Statio Pieralta-Vald sex minutis ab arce autoraeda C1 distat.'
    }
  },
  {
    id: 'subway-metro',
    cat: 'transit',
    valdauran: 'Metrò',
    phonetic: 'meh-TRÒ',
    pos: 'n.m.',
    latin: 'Via Metropolitana (R1 + R6)',
    meanings: {
      'en-us': 'subway / metro train',
      'en-gb': 'underground / metro',
      'en-ca': 'subway / metro',
      de: 'U-Bahn (Metrò M1 / M2)',
      fr: 'métro automatique',
      'fr-ca': 'métro',
      la: 'ferrivia subterranea urbana (Metrò)'
    },
    exampleValdauran: 'El Metrò M1 mena a l’Universitàld Nacionàld en cinc minùts.',
    examples: {
      'en-us': 'Subway Line M1 reaches the National University in five minutes.',
      'en-gb': 'Metrò Line M1 reaches the National University in five minutes.',
      'en-ca': 'Metrò Line M1 reaches the National University in five minutes.',
      de: 'Die U-Bahn-Linie M1 erreicht die Nationale Universität in fünf Minuten.',
      fr: 'Le Metrò M1 rejoint l’Université nationale en cinq minutes.',
      'fr-ca': 'Le Metrò M1 amène à l’Université nationale en cinq minutes.',
      la: 'Ferrivia subterranea M1 quinque minutis ad Universitatem Nationalem pervenit.'
    }
  },
  {
    id: 'fare-free',
    cat: 'transit',
    valdauran: 'Gratuìt (sensa bilhèt)',
    phonetic: 'grah-TWÌT',
    pos: 'adj.',
    latin: 'Gratuitus (R1 + R6)',
    meanings: {
      'en-us': 'fare-free / free of charge (zero ticket gates)',
      'en-gb': 'fare-free / complimentary (zero ticket barriers)',
      'en-ca': 'fare-free / no fare required',
      de: 'fahrscheinfrei / kostenlos (ohne Drehkreuze)',
      fr: 'gratuit / libre accès sans portillons',
      'fr-ca': 'gratuit / passage gratuit sans tourniquets',
      la: 'gratuitus / sine pretio et sine clathris'
    },
    exampleValdauran: 'Tot el malhùm TPV ès cent per cent gratuìt cada dzòrn.',
    examples: {
      'en-us': 'The entire TPV transit network is 100% fare-free every single day.',
      'en-gb': 'The entire TPV public transport network is 100% fare-free every day.',
      'en-ca': 'The entire TPV transit system is 100% fare-free every day.',
      de: 'Das gesamte TPV-Verkehrsnetz ist an jedem Tag zu 100 % fahrscheinfrei.',
      fr: 'Tout le réseau TPV est cent pour cent gratuit chaque jour.',
      'fr-ca': 'Tout le réseau TPV est cent pour cent gratuit à tous les jours.',
      la: 'Omnis cursus publicus TPV singulis diebus omnino gratuitus patet.'
    }
  },
  {
    id: 'parking-lot',
    cat: 'transit',
    valdauran: 'Parcatge de dissuasiòn',
    phonetic: 'pahr-KAH-djeh deh dee-swah-ZYÒN',
    pos: 'n.m.',
    latin: 'Parcus Dissuasionis (R1 + R6)',
    meanings: {
      'en-us': 'remote tourist parking lot (€25 car tariff)',
      'en-gb': 'remote tourist car park (€25 vehicle tariff)',
      'en-ca': 'remote tourist parking lot / parkade (€25 fee)',
      de: 'gebührenpflichtiger Außenparkplatz (25 € Schutzgebühr)',
      fr: 'parking de dissuasion en vallée (tarif 25 €)',
      'fr-ca': 'stationnement éloigné en vallée (tarif dissuasif de 25 €)',
      la: 'area stationis vehiculorum in valle (€25 portorium)'
    },
    exampleValdauran: 'Laissàtz l’auto: el parcatge còsta vint-e-cinc èuros, mas el tren ès gratuìt.',
    examples: {
      'en-us': 'Leave the car behind: the parking lot costs €25, while the train is free.',
      'en-gb': 'Leave the car behind: the car park costs €25, whereas the train is free.',
      'en-ca': 'Leave the car behind: the parking lot costs €25, while the train is free.',
      de: 'Lassen Sie das Auto stehen: Der Parkplatz kostet 25 €, die Bahn ist kostenlos.',
      fr: 'Laissez la voiture : le parking coûte 25 €, alors que le train est gratuit.',
      'fr-ca': 'Laissez l’char : le stationnement coûte 25 €, tandis que l’train est gratuit.',
      la: 'Relinque autocinetum: statio €25 constat, tramen vero gratuitum est.'
    }
  },
  {
    id: 'freight-truck',
    cat: 'transit',
    valdauran: 'Camiòn de mercaderias',
    phonetic: 'kah-MYÒN deh mehr-kah-deh-REE-ahs',
    pos: 'n.m.',
    latin: 'Carrus Mercatorius (R1 + R6)',
    meanings: {
      'en-us': 'semi-truck / freight truck (TIR)',
      'en-gb': 'heavy goods lorry (TIR)',
      'en-ca': 'transport truck / semi-trailer (TIR)',
      de: 'Fernlastzug / Lkw (TIR)',
      fr: 'poids lourd / camion de fret (TIR)',
      'fr-ca': 'gros camion lourd / semi-remorque (TIR)',
      la: 'carrus onerarius magnus (TIR)'
    },
    exampleValdauran: 'Tres camiòns TIR activèron els portàlds de radiaciòn el vint-e-sèt d’abrìld.',
    examples: {
      'en-us': 'Three TIR semi-trucks tripped the radiation portals on April 27, 1986.',
      'en-gb': 'Three TIR lorries triggered the radiation portals on 27 April 1986.',
      'en-ca': 'Three TIR transport trucks tripped the radiation portals on April 27, 1986.',
      de: 'Drei TIR-Lastzüge lösten am 27. April 1986 die Strahlungsmessportale aus.',
      fr: 'Trois poids lourds TIR ont déclenché les portiques de radiation le 27 avril 1986.',
      'fr-ca': 'Trois gros camions TIR ont fait sonner les portiques de radiation le 27 avril 1986.',
      la: 'Tres carri onerarii TIR die XXVII mensis Aprilis portas radiationis excitaverunt.'
    }
  },
  {
    id: 'queue-line',
    cat: 'transit',
    valdauran: 'Fila d’espèra',
    phonetic: 'FEE-lah deh-SPÈ-rah',
    pos: 'n.f.',
    latin: 'Fila Sperare',
    meanings: {
      'en-us': 'waiting line',
      'en-gb': 'queue',
      'en-ca': 'lineup',
      de: 'Warteschlange',
      fr: 'file d’attente',
      'fr-ca': 'file d’attente / ligne',
      la: 'ordo exspectantium'
    },
    exampleValdauran: 'Sensa torniquèts, i a zèro fila d’espèra a Puont-Aurel Central.',
    examples: {
      'en-us': 'With no fare turnstiles, there is zero waiting line at Puont-Aurel Central.',
      'en-gb': 'With no ticket barriers, there is zero queue at Puont-Aurel Central.',
      'en-ca': 'With no faregates, there is zero lineup at Puont-Aurel Central.',
      de: 'Ohne Drehkreuze gibt es in Puont-Aurel Central keinerlei Warteschlange.',
      fr: 'Sans portillons, il n’y a aucune file d’attente à Puont-Aurel Central.',
      'fr-ca': 'Sans tourniquets, y’a aucune file d’attente à Puont-Aurel Central.',
      la: 'Nullis clathris oppositis, nullus ordo exspectantium apud Puont-Aurel Central stat.'
    }
  },
  {
    id: 'level-platform',
    cat: 'transit',
    valdauran: 'Quai a nivèld',
    phonetic: 'KWAY ah nee-VÈLD',
    pos: 'n.m.',
    latin: 'Nivellus (R1 + R2 + R6)',
    meanings: {
      'en-us': 'level-boarding train platform (zero step)',
      'en-gb': 'step-free level railway platform (550 mm)',
      'en-ca': 'level-boarding platform (550 mm)',
      de: 'stufenfreier Niederflurbahnsteig (550 mm)',
      fr: 'quai de plain-pied sans marche (550 mm)',
      'fr-ca': 'quai à niveau sans aucune marche (550 mm)',
      la: 'crepido aequata sine gradibus (550 mm)'
    },
    exampleValdauran: 'Dos fautuèlhs rodants entran costàld a costàld pel quai a nivèld.',
    examples: {
      'en-us': 'Two wheelchairs roll in side by side from the level platform.',
      'en-gb': 'Two wheelchairs glide aboard side by side across the level platform.',
      'en-ca': 'Two wheelchairs roll aboard side by side from the level platform.',
      de: 'Zwei Rollstühle rollen nebeneinander stufenlos vom Bahnsteig in den Zug.',
      fr: 'Deux fauteuils roulants montent côte à côte depuis le quai de plain-pied.',
      'fr-ca': 'Deux fauteuils roulants embarquent côte à côte direct du quai à niveau.',
      la: 'Duae sellae rotatae pariter per crepidinem aequatam intrant.'
    }
  },

  // === 5. CASTLE & ARCHITECTURE ===
  {
    id: 'castle',
    cat: 'castle',
    valdauran: 'Castèld',
    phonetic: 'kah-STÈLD',
    pos: 'n.m.',
    latin: 'Castellum (R1 + R2 + R6)',
    meanings: {
      'en-us': 'castle / medieval fortress',
      'en-gb': 'castle / fortress',
      'en-ca': 'castle / fortress',
      de: 'Burg / Festung',
      fr: 'château fort / forteresse',
      'fr-ca': 'château fort / forteresse',
      la: 'castellum / arx munita'
    },
    exampleValdauran: 'Castèld de Pieralta ès el castèld mièlhs conservàld d’Euròpa.',
    examples: {
      'en-us': 'Castèld de Pieralta is the best-preserved castle in Europe.',
      'en-gb': 'Castèld de Pieralta is the best-preserved medieval castle in Europe.',
      'en-ca': 'Castèld de Pieralta is the best-preserved castle in Europe.',
      de: 'Castèld de Pieralta ist die am besten erhaltene Burg Europas.',
      fr: 'Castèld de Pieralta est le château le mieux préservé d’Europe.',
      'fr-ca': 'Castèld de Pieralta est le château le mieux préservé d’Europe.',
      la: 'Castèld de Pieralta est castellum omnium in Europa integerrime servatum.'
    }
  },
  {
    id: 'main-gate',
    cat: 'castle',
    valdauran: 'Puorta Principàld',
    phonetic: 'PWOR-tah preen-see-PÀLD',
    pos: 'n.f.',
    latin: 'Porta Principalis (R1 + R2 + R4 + R6)',
    meanings: {
      'en-us': 'Main Barbican Gatehouse',
      'en-gb': 'Principal Barbican Gatehouse',
      'en-ca': 'Main Barbican Gatehouse',
      de: 'Haupttor (Westliche Barbakane)',
      fr: 'Porte principale (Barbacane ouest)',
      'fr-ca': 'Porte principale (Barbacane ouest)',
      la: 'Porta Principalis (Propugnaculum occidentale)'
    },
    exampleValdauran: 'L’autobùs C1 arriba davant Puorta Principàld a uèit oras trenta.',
    examples: {
      'en-us': 'The C1 bus arrives outside the Main Gatehouse starting at 8:30 AM.',
      'en-gb': 'Bus C1 serves the Principal Gatehouse from 08:30.',
      'en-ca': 'The C1 bus serves the Main Gatehouse starting at 8:30 AM.',
      de: 'Der Bus C1 hält ab 08:30 Uhr direkt vor der Puorta Principàld.',
      fr: 'L’autobus C1 dessert la Porte principale à partir de 08 h 30.',
      'fr-ca': 'L’autobus C1 arrête devant la Porte principale à partir de 8 h 30.',
      la: 'Autoraeda C1 ab hora 08:30 ante Portam Principalem consistit.'
    }
  },
  {
    id: 'postern-gate',
    cat: 'castle',
    valdauran: 'Castèld Postèrna',
    phonetic: 'kah-STÈLD poh-STÈR-nah',
    pos: 'n.f.',
    latin: 'Castellum Posterula (R1 + R2 + R6)',
    meanings: {
      'en-us': 'Rear Orchard Postern Gate (residents & pre-08:30 staff stop)',
      'en-gb': 'Rear Orchard Postern Gate (residents & staff stop)',
      'en-ca': 'Rear Orchard Postern Gate (family & staff stop)',
      de: 'Hintere Obstgarten-Schlupfpforte (Bewohner- & Personalhalt)',
      fr: 'Poterne du verger (arrêt résidents & personnel avant 08 h 30)',
      'fr-ca': 'Poterne du verger (arrêt de la famille pis des boulangers avant 8 h 30)',
      la: 'Postica Pomarii (statio domestica ante horam 08:30)'
    },
    exampleValdauran: 'Abans uèit oras trenta, la linia C1 s’arrèsta a Castèld Postèrna.',
    examples: {
      'en-us': 'Before 8:30 AM, Route C1 stops at the rear orchard Postern Gate.',
      'en-gb': 'Before 08:30, Route C1 calls at the rear orchard Postern Gate.',
      'en-ca': 'Before 8:30 AM, Route C1 stops at the rear Postern Gate.',
      de: 'Vor 08:30 Uhr hält die Linie C1 an der hinteren Castèld Postèrna.',
      fr: 'Avant 08 h 30, la ligne C1 dessert uniquement Castèld Postèrna.',
      'fr-ca': 'Avant 8 h 30, la ligne C1 arrête juste à Castèld Postèrna.',
      la: 'Ante horam 08:30 linea C1 ad Posticam Castelli tantum consistit.'
    }
  },
  {
    id: 'high-keep',
    cat: 'castle',
    valdauran: 'Tor Granda',
    phonetic: 'TOR GRAHN-dah',
    pos: 'n.f.',
    latin: 'Turris Grandis (R1)',
    meanings: {
      'en-us': 'Great Keep / 11th-century Romanesque starter tower',
      'en-gb': 'Great Keep / 11th-century Romanesque donjon',
      'en-ca': 'Great Keep / 11th-century stone keep',
      de: 'Großer Bergfried (romanischer Hauptturm)',
      fr: 'Grand Donjon roman du XIe siècle',
      'fr-ca': 'Grand Donjon roman du XIe siècle',
      la: 'Turris Magna (arx primaria saeculi XI)'
    },
    exampleValdauran: 'La Sala de las Cartas de 1274 se tròba al pè de Tor Granda.',
    examples: {
      'en-us': 'The 1274 Charter Hall sits on the ground floor of the Great Keep.',
      'en-gb': 'The 1274 Charter Hall stands on the ground floor of the Great Keep.',
      'en-ca': 'The 1274 Charter Hall is on the ground floor of the Great Keep.',
      de: 'Die Urkundenhalle von 1274 liegt im Erdgeschoss der Tor Granda.',
      fr: 'La Salle des Chartes de 1274 se situe au rez-de-chaussée de Tor Granda.',
      'fr-ca': 'La Salle des Chartes de 1274 se trouve au rez-de-chaussée de Tor Granda.',
      la: 'Aula Chartarum anni MCCLXXIV in imo tabulato Turris Magnae sita est.'
    }
  },
  {
    id: 'treasure-gallery',
    cat: 'castle',
    valdauran: 'La Galaria del Tesòr',
    phonetic: 'lah gah-lah-REE-ah dehl teh-ZÒR',
    pos: 'n.f.',
    latin: 'Galeria Thesauri (R1 + R6)',
    meanings: {
      'en-us': 'The Treasury Gallery (75-cm wheelchair-eye-level cases)',
      'en-gb': 'The Treasury Gallery (75-cm seated-eye-level vitrines)',
      'en-ca': 'The Treasury Gallery (75-cm seated-eye-level display cases)',
      de: 'Die Schatzkammer-Galerie (75-cm-Sitzaugenhöhe-Vitrinen)',
      fr: 'La Galerie du Trésor (vitrines inclinées à 75 cm)',
      'fr-ca': 'La Galerie du Trésor (vitrines à 75 cm à hauteur de fauteuil)',
      la: 'Pinacotheca Thesauri (thecae vitreae 75 cm ad oculos sedentium)'
    },
    exampleValdauran: 'Cada vitrina de La Galaria del Tesòr ès fixada a setanta-cinc centimètres.',
    examples: {
      'en-us': 'Every display case in the Treasury Gallery is set at 75 centimeters.',
      'en-gb': 'Every vitrine in the Treasury Gallery is set at 75 centimetres.',
      'en-ca': 'Every display case in the Treasury Gallery is set at 75 centimetres.',
      de: 'Jede Vitrine der Schatzkammer ist auf 75 Zentimeter Höhe ausgerichtet.',
      fr: 'Chaque vitrine de la Galerie du Trésor est placée à 75 centimètres.',
      'fr-ca': 'Chaque vitrine d’la Galerie du Trésor est installée à 75 centimètres.',
      la: 'Quaeque theca vitrea in Pinacotheca Thesauri ad septuaginta quinque centimetra statuitur.'
    }
  },
  {
    id: 'flashlight-torch',
    cat: 'castle',
    valdauran: 'Lanterna de man',
    phonetic: 'lahn-TEHR-nah deh MAHN',
    pos: 'n.f.',
    latin: 'Lanterna Manus (R1)',
    meanings: {
      'en-us': 'flashlight / inspection light',
      'en-gb': 'hand torch / inspection lamp',
      'en-ca': 'flashlight',
      de: 'Taschenlampe / Prüflampe',
      fr: 'lampe de poche',
      'fr-ca': 'lampe de poche / flashlight',
      la: 'lucerna manualis'
    },
    exampleValdauran: 'Màster Caspar prèsta una lanterna de man per veire la piera romana.',
    examples: {
      'en-us': 'Master Caspar lends a flashlight to inspect the Roman stonework.',
      'en-gb': 'Master Caspar lends a hand torch to inspect the Roman masonry.',
      'en-ca': 'Master Caspar lends a flashlight to inspect the Roman stonework.',
      de: 'Meister Caspar reicht eine Taschenlampe, um das römische Mauerwerk zu prüfen.',
      fr: 'Maître Caspar prête une lampe de poche pour observer la pierre romaine.',
      'fr-ca': 'Maître Caspar prête une lampe de poche pour regarder la pierre romaine.',
      la: 'Magister Caspar lucernam manualem commodat ad opus quadratum Romanum inspiciendum.'
    }
  },
  {
    id: 'stonemason',
    cat: 'castle',
    valdauran: 'Picapieras',
    phonetic: 'pee-kah-PYEH-rahs',
    pos: 'n.m.',
    latin: 'Pica-Petras (R4)',
    meanings: {
      'en-us': 'master stonemason',
      'en-gb': 'master stonemason',
      'en-ca': 'master stonemason',
      de: 'Steinmetzmeister',
      fr: 'maître tailleur de pierre',
      'fr-ca': 'maître tailleur de pierre',
      la: 'faber lapidarius / magister structor'
    },
    exampleValdauran: 'Mateu Ròca èra picapieras, coma son rèire-nebòd Caspar.',
    examples: {
      'en-us': 'Mateu Ròca was a stonemason, just like his great-grandnephew Caspar.',
      'en-gb': 'Mateu Ròca was a stonemason, just like his great-grandnephew Caspar.',
      'en-ca': 'Mateu Ròca was a stonemason, just like his great-grandnephew Caspar.',
      de: 'Mateu Ròca war Steinmetz, genau wie sein Urgroßneffe Caspar.',
      fr: 'Mateu Ròca était tailleur de pierre, tout comme Caspar.',
      'fr-ca': 'Mateu Ròca était tailleur de pierre, exactement comme Caspar.',
      la: 'Matthaeus Ròca faber lapidarius fuit, sicut Caspar pronepos eius.'
    }
  },

  // === 6. CIVIC LIFE, REPUBLIC & DIGNITY ===
  {
    id: 'republic',
    cat: 'civic',
    valdauran: 'Republica Constitucionàld',
    phonetic: 'reh-poo-BLEE-kah kohn-stee-too-syoh-NÀLD',
    pos: 'n.f.',
    latin: 'Respublica Constitutionalis (R1 + R2 + R6)',
    meanings: {
      'en-us': 'Constitutional Republic (since 1888)',
      'en-gb': 'Constitutional Republic (since 1888)',
      'en-ca': 'Constitutional Republic (since 1888)',
      de: 'Verfassungsrepublik (seit 1888)',
      fr: 'République constitutionnelle (depuis 1888)',
      'fr-ca': 'République constitutionnelle (depuis 1888)',
      la: 'Res Publica Constitutionalis (ab anno MDCCCLXXXVIII)'
    },
    exampleValdauran: 'Valdaura aboliguèt la monarquia e fondèt una Republica Constitucionàld en 1888.',
    examples: {
      'en-us': 'Valdaura abolished monarchy and founded a Constitutional Republic in 1888.',
      'en-gb': 'Valdaura abolished monarchy and established a Constitutional Republic in 1888.',
      'en-ca': 'Valdaura abolished monarchy and founded a Constitutional Republic in 1888.',
      de: 'Valdauren schaffte die Monarchie ab und gründete 1888 eine Verfassungsrepublik.',
      fr: 'La Valdaure a aboli la monarchie et fondé une République constitutionnelle en 1888.',
      'fr-ca': 'La Valdaure a aboli la monarchie pis fondé une République constitutionnelle en 1888.',
      la: 'Valdaura regnum sustulit et Rem Publicam Constitutionalem anno MDCCCLXXXVIII condidit.'
    }
  },
  {
    id: 'human-dignity',
    cat: 'civic',
    valdauran: 'Dignitàld umana',
    phonetic: 'deeg-nee-TÀLD oo-MAH-nah',
    pos: 'n.f.',
    latin: 'Dignitas Humana (R1 + R2 + R6)',
    meanings: {
      'en-us': 'human dignity (Article 7 constitutional protection)',
      'en-gb': 'human dignity (Article 7 constitutional guarantee)',
      'en-ca': 'human dignity (Article 7 charter guarantee)',
      de: 'Menschenwürde (Verfassungsgarantie nach Artikel 7)',
      fr: 'dignité humaine (garantie par l’Article 7)',
      'fr-ca': 'dignité humaine (protégée par l’Article 7 d’la Charte)',
      la: 'dignitas humana (Capite VII Constitutionis munita)'
    },
    exampleValdauran: 'L’Article Sèt protegìs la dignitàld umana sensa cap d’immunitàld.',
    examples: {
      'en-us': 'Article Seven protects human dignity with zero government immunity.',
      'en-gb': 'Article Seven upholds human dignity with zero official immunity.',
      'en-ca': 'Article Seven protects human dignity with zero sovereign immunity.',
      de: 'Artikel Sieben schützt die Menschenwürde ohne jede Amtsimmunität.',
      fr: 'L’Article Sept protège la dignité humaine sans aucune immunité d’État.',
      'fr-ca': 'L’Article Sept protège la dignité humaine sans aucune immunité.',
      la: 'Caput Septimum dignitatem humanam sine ulla magistratuum immunitate tuetur.'
    }
  },
  {
    id: 'count',
    cat: 'civic',
    valdauran: 'Cuont',
    phonetic: 'KWONT',
    pos: 'n.m.',
    latin: 'Comes / Comitem (R1 + R4)',
    meanings: {
      'en-us': 'Count (sole ceremonial sanctuary title in the Republic)',
      'en-gb': 'Count (sole ceremonial civic title in the Republic)',
      'en-ca': 'Count (sole ceremonial sanctuary title in the Republic)',
      de: 'Graf (einziger zeremonieller Zufluchtstitel der Republik)',
      fr: 'Comte (unique titre cérémoniel civique de la République)',
      'fr-ca': 'Comte (seul titre cérémoniel gardé en remerciement au sanctuaire)',
      la: 'Comes (unicus titulus honorarius civilis Rei Publicae)'
    },
    exampleValdauran: 'Cuont Benedìt Pier de Valbrun garda la puorta del santuari.',
    examples: {
      'en-us': 'Count Benedìt Pier de Valbrun guards the sanctuary gate.',
      'en-gb': 'Count Benedìt Pier de Valbrun keeps the sanctuary gate.',
      'en-ca': 'Count Benedìt Pier de Valbrun guards the sanctuary gate.',
      de: 'Graf Benedìt Pier de Valbrun hütet das Tor der Zufluchtsburg.',
      fr: 'Le Comte Benedìt Pier de Valbrun veille sur la porte du sanctuaire.',
      'fr-ca': 'Le Comte Benedìt Pier de Valbrun garde la porte du sanctuaire.',
      la: 'Comes Benedictus Petrus de Valbrun portam perfugii custodit.'
    }
  },
  {
    id: 'escud-currency',
    cat: 'civic',
    valdauran: 'Escùd Valdauràn (₠)',
    phonetic: 'eh-SKÙD vahl-dow-RÀN',
    pos: 'n.m.',
    latin: 'Scutum Valdauranum (R1 + R5 + R6)',
    meanings: {
      'en-us': 'Valdauran Escùd ("Shield" — 1889–2001 pre-Euro currency)',
      'en-gb': 'Valdauran Escùd ("Shield" — 1889–2001 pre-Euro currency)',
      'en-ca': 'Valdauran Escùd ("Shield" — 1889–2001 pre-Euro currency)',
      de: 'Valdaurer Schild (₠ — Währung von 1889 bis 2001 vor dem Euro)',
      fr: 'Écu valdauran (₠ — monnaie nationale de 1889 à 2001 avant l’euro)',
      'fr-ca': 'Écu valdauran (₠ — monnaie d’avant l’euro, de 1889 à 2001)',
      la: 'Scutum Valdauranum (₠ — moneta Rei Publicae 1889–2001 ante Euronem)'
    },
    exampleValdauran: 'Cap persona viva figurava sus els bilhèts de l’Escùd Valdauràn.',
    examples: {
      'en-us': 'No living person ever appeared on Valdauran Escùd banknotes.',
      'en-gb': 'No living person was ever depicted on Valdauran Escùd banknotes.',
      'en-ca': 'No living person ever appeared on Valdauran Escùd banknotes.',
      de: 'Keine lebende Person durfte je auf Banknoten des Valdaurer Schilds abgebildet werden.',
      fr: 'Aucune personne vivante ne figurait sur les billets de l’Écu valdauran.',
      'fr-ca': 'Aucune personne vivante avait l’droit d’être sur les billets d’Écu valdauran.',
      la: 'Nulla persona viva umquam in chartis Scuti Valdaurani depicta est.'
    }
  },
  {
    id: 'university-college',
    cat: 'civic',
    valdauran: 'Universitàld Nacionàld',
    phonetic: 'oo-nee-vehr-see-TÀLD nah-syoh-NÀLD',
    pos: 'n.f.',
    latin: 'Universitas Nationalis (R1 + R2 + R6)',
    meanings: {
      'en-us': 'National University / tuition-free public college (UNV)',
      'en-gb': 'National University (tuition-free UNV)',
      'en-ca': 'National University (tuition-free UNV)',
      de: 'Nationale Universität (gebührenfreie UNV)',
      fr: 'Université nationale (enseignement gratuit UNV)',
      'fr-ca': 'Université nationale (études universitaires sans frais de scolarité)',
      la: 'Universitas Nationalis (academia publica gratuita UNV)'
    },
    exampleValdauran: 'Els estudis a l’Universitàld Nacionàld sòn gratuìts.',
    examples: {
      'en-us': 'College tuition at the National University is completely free.',
      'en-gb': 'University tuition at the National University is completely free.',
      'en-ca': 'University tuition at the National University is completely free.',
      de: 'Das Studium an der Nationalen Universität ist vollständig gebührenfrei.',
      fr: 'Les études à l’Université nationale sont entièrement gratuites.',
      'fr-ca': 'Les études à l’Université nationale coûtent zéro frais de scolarité.',
      la: 'Studia apud Universitatem Nationalem omnino gratuita sunt.'
    }
  },
  {
    id: 'high-school',
    cat: 'civic',
    valdauran: 'Liceu Internacionàld',
    phonetic: 'lee-SEH-oo een-tehr-nah-syoh-NÀLD',
    pos: 'n.m.',
    latin: 'Lyceum Internationale (R1 + R2 + R6)',
    meanings: {
      'en-us': 'International High School (quadrilingual secondary school)',
      'en-gb': 'International Secondary School / Lycée',
      'en-ca': 'International High School (Grades 10–12 / IB)',
      de: 'Internationales Gymnasium (viersprachig)',
      fr: 'Lycée international quadrilingue',
      'fr-ca': 'École secondaire / Lycée international quadrilingue',
      la: 'Lyceum Internationale (schola superior quattuor linguarum)'
    },
    exampleValdauran: 'Maude pren el Metrò M1 fins al Liceu Internacionàld.',
    examples: {
      'en-us': 'Maude rides Subway Line M1 to the International High School.',
      'en-gb': 'Maude takes Metrò Line M1 to the International Lycée.',
      'en-ca': 'Maude rides Metrò Line M1 to the International High School.',
      de: 'Maude fährt mit der Metrò M1 bis zum Internationalen Gymnasium.',
      fr: 'Maude prend le Metrò M1 jusqu’au Lycée international.',
      'fr-ca': 'Maude prend le Metrò M1 jusqu’au Lycée international.',
      la: 'Mauda ferrivia subterranea M1 ad Lyceum Internationale vehitur.'
    }
  },

  // === 7. BAKERY, HOT CHOCOLATE & CIDER ===
  {
    id: 'hot-chocolate',
    cat: 'bakery',
    valdauran: 'Chocolàt caud',
    phonetic: 'choh-koh-LÀT KOWD',
    pos: 'n.m.',
    latin: 'Chocolatum Calidum (R1 + R6)',
    meanings: {
      'en-us': 'hot chocolate / hot cocoa',
      'en-gb': 'hot chocolate',
      'en-ca': 'hot chocolate',
      de: 'heiße Trinkschokolade',
      fr: 'chocolat chaud',
      'fr-ca': 'chocolat chaud',
      la: 'potio chocolatae calidae'
    },
    exampleValdauran: 'El Salon del Forn servìs chocolàt caud fresc cada matìn.',
    examples: {
      'en-us': 'The Bakehouse Tea Room serves fresh hot chocolate every morning.',
      'en-gb': 'The Bakehouse Tea Room serves fresh hot chocolate every morning.',
      'en-ca': 'The Bakehouse Tea Room serves fresh hot chocolate every morning.',
      de: 'Die Backstuben-Teestube serviert jeden Morgen frische Trinkschokolade.',
      fr: 'Le Salon du Fournil sert du chocolat chaud frais chaque matin.',
      'fr-ca': 'Le Salon du Fournil sert du chocolat chaud frais chaque matin.',
      la: ' Oecus Pistrini potionem chocolatae calidae recentem omni mane praebet.'
    }
  },
  {
    id: 'spiced-cider',
    cat: 'bakery',
    valdauran: 'Cidre caud de poma sensa alcòl',
    phonetic: 'SEE-dreh KOWD deh POH-mah SEHN-sah ahl-KÒL',
    pos: 'n.m.',
    latin: 'Sicera Pomi Sine Alcohole (R1 + R6)',
    meanings: {
      'en-us': 'warm non-alcoholic spiced apple cider',
      'en-gb': 'warm alcohol-free spiced apple juice / mulled cider',
      'en-ca': 'warm non-alcoholic spiced apple cider',
      de: 'warmer alkoholfreier Gewürzapfelmost',
      fr: 'cidre doux chaud aux épices sans alcool',
      'fr-ca': 'cidre de pomme chaud aux épices sans alcool',
      la: 'mustum malorum calidum aromatibus conditum sine temeto'
    },
    exampleValdauran: 'El Diluns Sensa Barreras, servèm solamènt cidre caud sensa alcòl.',
    examples: {
      'en-us': 'On Barrier-Free Mondays, we serve strictly alcohol-free warm spiced cider.',
      'en-gb': 'On Barrier-Free Mondays, we serve strictly alcohol-free warm spiced apple cider.',
      'en-ca': 'On Barrier-Free Mondays, we serve strictly alcohol-free warm spiced cider.',
      de: 'An Barrierefreien Montagen schenken wir ausschließlich alkoholfreien Gewürzapfelmost aus.',
      fr: 'Lors des Lundis sans barrières, nous servons exclusivement du cidre chaud sans alcool.',
      'fr-ca': 'Les Lundis sans barrières, on sert rien que du cidre chaud sans une goutte d’alcool.',
      la: 'Diebus Lunae Sine Clathris solum mustum malorum calidum sine temeto praebemus.'
    }
  },
  {
    id: 'cookies-biscuits',
    cat: 'bakery',
    valdauran: 'Galetas del forn',
    phonetic: 'gah-LEH-tahs dehl FORN',
    pos: 'n.f.pl.',
    latin: 'Galetae Furni (R1)',
    meanings: {
      'en-us': 'freshly baked cookies / maple shortbreads',
      'en-gb': 'freshly baked biscuits',
      'en-ca': 'freshly baked cookies / maple galettes',
      de: 'ofenfrisches Gebäck / Kekse',
      fr: 'biscuits / galettes du fournil',
      'fr-ca': 'galettes fraîchement sorties du four',
      la: 'crustula furni recentia'
    },
    exampleValdauran: 'Las galetas del forn e l’estrudèl de poma sòn cuèits a sièis oras.',
    examples: {
      'en-us': 'The bakery cookies and apple strudel are baked from scratch at 6:00 AM.',
      'en-gb': 'The bakehouse biscuits and apple strudel are baked fresh at 06:00.',
      'en-ca': 'The bakery galettes and apple strudel are baked fresh at 6:00 AM.',
      de: 'Das Backstubengebäck und der Apfelstrudel werden um sechs Uhr frisch gebacken.',
      fr: 'Les biscuits du fournil et le strudel aux pommes sont cuits à six heures.',
      'fr-ca': 'Les galettes du fournil pis l’strudel aux pommes sont cuits frais à six heures.',
      la: 'Crustula furni et placenta malorum hora sexta matutina recens coquuntur.'
    }
  },
  {
    id: 'beverage-drink',
    cat: 'bakery',
    valdauran: 'Beure caud',
    phonetic: 'BEH-oo-reh KOWD',
    pos: 'n.m.',
    latin: 'Bibere Calidum (R1 + R5)',
    meanings: {
      'en-us': 'warm drink / hot beverage',
      'en-gb': 'hot drink / warm beverage',
      'en-ca': 'warm drink / hot beverage',
      de: 'Heißgetränk',
      fr: 'boisson chaude',
      'fr-ca': 'breuvage chaud',
      la: 'potio calida'
    },
    exampleValdauran: 'Cada visitàire del Diluns Sensa Barreras recèp un beure caud gratuìt.',
    examples: {
      'en-us': 'Every Barrier-Free Monday guest receives a complimentary warm drink.',
      'en-gb': 'Every Barrier-Free Monday visitor receives a complimentary hot drink.',
      'en-ca': 'Every Barrier-Free Monday guest receives a free warm beverage.',
      de: 'Jeder Gast am Barrierefreien Montag erhält ein kostenloses Heißgetränk.',
      fr: 'Chaque visiteur du Lundi sans barrières reçoit une boisson chaude offerte.',
      'fr-ca': 'Chaque visiteur du Lundi sans barrières reçoit un breuvage chaud gratuit.',
      la: 'Quisque hospes Diei Lunae Sine Clathris potionem calidam gratuitam accipit.'
    }
  },

  // === 8. HEALTH, SMOKE-FREE & STEP-FREE ACCESSIBILITY ===
  {
    id: 'restroom-washroom',
    cat: 'access',
    valdauran: 'Toaletas adaptadas',
    phonetic: 'twah-LEH-tahs ah-dahp-TAH-dahs',
    pos: 'n.f.pl.',
    latin: 'Adaptatas (R5)',
    meanings: {
      'en-us': 'accessible restroom / step-free bathroom',
      'en-gb': 'accessible toilets / step-free loo',
      'en-ca': 'accessible washroom',
      de: 'barrierefreie Toiletten / Sanitärraum',
      fr: 'toilettes accessibles sans marche',
      'fr-ca': 'salle de bain / toilettes accessibles sans marche',
      la: 'latrinae sine gradibus aptatae'
    },
    exampleValdauran: 'Las toaletas adaptadas an dos mètres d’espaci per viràr.',
    examples: {
      'en-us': 'The accessible restrooms have a full two-meter wheelchair turning circle.',
      'en-gb': 'The accessible toilets feature a full two-metre wheelchair turning circle.',
      'en-ca': 'The accessible washrooms feature a full two-metre wheelchair turning space.',
      de: 'Die barrierefreien Toiletten bieten zwei Meter Wendefläche für Rollstühle.',
      fr: 'Les toilettes accessibles offrent deux mètres d’aire de rotation.',
      'fr-ca': 'La salle de bain accessible a deux mètres d’espace pour virer en fauteuil.',
      la: 'Latrinae aptatae spatium duorum metrorum sellae rotatae convertendae habent.'
    }
  },
  {
    id: 'wheelchair',
    cat: 'access',
    valdauran: 'Fautuèlh rodant',
    phonetic: 'fow-TWÈLY roh-DAHNT',
    pos: 'n.m.',
    latin: 'Faldistolium Rotans (R1 + R5)',
    meanings: {
      'en-us': 'wheelchair',
      'en-gb': 'wheelchair',
      'en-ca': 'wheelchair',
      de: 'Rollstuhl',
      fr: 'fauteuil roulant',
      'fr-ca': 'fauteuil roulant',
      la: 'sella rotata'
    },
    exampleValdauran: 'En aquèst castèld, els fautuèlhs rodants pujan fins a la biblioteca.',
    examples: {
      'en-us': 'In this castle, wheelchairs ride all the way up to the Renaissance Library.',
      'en-gb': 'In this castle, wheelchairs travel all the way up to the Renaissance Library.',
      'en-ca': 'In this castle, wheelchairs ride right up to the Renaissance Library.',
      de: 'In dieser Burg fahren Rollstühle bis hinauf in die Renaissance-Bibliothek.',
      fr: 'Dans ce château, les fauteuils roulants montent jusqu’à la bibliothèque.',
      'fr-ca': 'Dans c’te château-là, les fauteuils roulants montent jusqu’à la bibliothèque.',
      la: 'In hoc castello sellae rotatae usque ad ipsam bibliothecam ascendunt.'
    }
  },
  {
    id: 'smoke-free',
    cat: 'access',
    valdauran: 'Fum interdìt (Aire Net)',
    phonetic: 'FOOM een-tehr-DÌT (AY-reh NEHT)',
    pos: 'phr.',
    latin: 'Fumus Interdictus (R1 + R3 + R6)',
    meanings: {
      'en-us': '100% smoke-free (no smoking indoors or on castle grounds)',
      'en-gb': '100% smoke-free (strictly no smoking indoors or outdoors)',
      'en-ca': '100% smoke-free (strictly no tobacco smoke)',
      de: '100 % rauchfrei (Rauchverbot im gesamten Innen- und Außenbereich)',
      fr: '100 % sans tabac (interdiction de fumer partout)',
      'fr-ca': '100 % sans fumée (zéro tabac à l’intérieur comme dehors)',
      la: 'omnino sine fumo nicotiano (aer purus)'
    },
    exampleValdauran: 'Per la Llei de l’Aire Net de setembre 2003, el fum ès interdìt pertòt.',
    examples: {
      'en-us': 'Under the September 2003 Clean Air Act, smoking is banned nationwide.',
      'en-gb': 'Under the September 2003 Clean Air Act, smoking is prohibited nationwide.',
      'en-ca': 'Under the September 2003 Clean Air Act, indoor public spaces are smoke-free nationwide.',
      de: 'Nach dem Gesetz über reine Luft vom September 2003 gilt landesweit Rauchverbot.',
      fr: 'Selon la Loi sur l’air pur de septembre 2003, il est interdit de fumer dans les lieux publics.',
      'fr-ca': 'Depuis la Loi sur l’air pur de septembre 2003, la fumée est interdite dans tous les lieux publics.',
      la: 'Lege Aeris Puri mensis Septembris MMIII fumus nicotianus ubique interdicitur.'
    }
  },
  {
    id: 'hospital',
    cat: 'access',
    valdauran: 'Ospitàld Nacionàld',
    phonetic: 'oh-spee-TÀLD nah-syoh-NÀLD',
    pos: 'n.m.',
    latin: 'Hospitalis Nationalis (R1 + R2 + R6)',
    meanings: {
      'en-us': 'National Hospital (universal €0-copay healthcare)',
      'en-gb': 'National Hospital (universal free healthcare)',
      'en-ca': 'National Hospital (universal public healthcare)',
      de: 'Nationalkrankenhaus (allgemeine gebührenfreie Gesundheitsversorgung)',
      fr: 'Hôpital national (couverture santé universelle à 0 €)',
      'fr-ca': 'Hôpital national (soins universels sans aucuns frais)',
      la: 'Valetudinarium Nationale (medicina publica universalis gratuita)'
    },
    exampleValdauran: 'L’Ospitàld Nacionàld ès a doas estaziòns sus la linia Metrò M2.',
    examples: {
      'en-us': 'The National Hospital is two stops down Subway Line M2.',
      'en-gb': 'The National Hospital lies two stops along Metrò Line M2.',
      'en-ca': 'The National Hospital is two stops along Metrò Line M2.',
      de: 'Das Nationalkrankenhaus liegt zwei Stationen entlang der Metrò M2.',
      fr: 'L’Hôpital national se trouve à deux stations sur la ligne Metrò M2.',
      'fr-ca': 'L’Hôpital national est à deux stations sur la ligne Metrò M2.',
      la: 'Valetudinarium Nationale duabus stationibus in linea Metrò M2 distat.'
    }
  },
  {
    id: 'golden-star-wish',
    cat: 'access',
    valdauran: 'Fondaziòn Estèla d’Aur',
    phonetic: 'fohn-dah-ZYÒN eh-STÈ-lah DOWR',
    pos: 'n.prop.',
    latin: 'Fundatio Stellae Aureae (R1 + R6)',
    meanings: {
      'en-us': 'Golden Star Children’s Wish Foundation (Geneva)',
      'en-gb': 'Golden Star Children’s Wish Foundation (Geneva)',
      'en-ca': 'Golden Star Children’s Wish Foundation (Geneva)',
      de: 'Stiftung Goldstern (Genfer Kinderwunsch-Netzwerk)',
      fr: 'Fondation Étoile d’Or (voeux d’enfants malades, Genève)',
      'fr-ca': 'Fondation Étoile d’Or (voeux d’enfants gravement malades, Genève)',
      la: 'Collegium Stellae Aureae (vota puerorum graviter aegrotantium, Genavae)'
    },
    exampleValdauran: 'Per un enfant de la Fondaziòn Estèla d’Aur, el castèld s’òbra cada dzòrn de l’an.',
    examples: {
      'en-us': 'For a Golden Star Foundation wish child, the castle opens 365 days a year.',
      'en-gb': 'For a Golden Star Foundation wish child, the castle opens 365 days a year.',
      'en-ca': 'For a Golden Star Foundation wish child, the castle opens 365 days a year.',
      de: 'Für ein Wunschkind der Stiftung Goldstern öffnet die Burg an allen 365 Tagen im Jahr.',
      fr: 'Pour un enfant de la Fondation Étoile d’Or, le château ouvre 365 jours par an.',
      'fr-ca': 'Pour un enfant d’la Fondation Étoile d’Or, le château ouvre 365 jours par année.',
      la: 'Puero a Collegio Stellae Aureae commendato castellum omnibus anni diebus patet.'
    }
  }
];

// ----------------------------------------------------------------------------
// INTERACTIVE 5-QUESTION EAR-TRAINING & SOUND-LAW PRACTICE QUIZ
// ----------------------------------------------------------------------------
export const VALDAURAN_QUIZ_ITEMS = [
  {
    id: 'q1',
    prompts: {
      'x-valdauran': '1. Per las Règlas 1, 2 e 6 (-um tomba, -LL -> -LD, accènt grèu finàld), cossì el latin « Castellum » devèn en valdauràn?',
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
      'x-valdauran': '2. En latin « Benedictus », quin cambiament de la Règla 3 (-CT- -> -IT) balha el nom valdauràn del Cuont?',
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
      'x-valdauran': '3. Se un american (en-US) demanda ont ès l’« elevator » o un britanic (en-GB) el « lift », quin mot valdauràn (Règla 4: O -> UO) utiliza?',
      'en-gb': '3. Whether you call it a "lift" (en-GB) or an "elevator" (en-US / en-CA), which Rule 4 (O -> UO) Valdauràn word appears on TPV station signs?',
      'en-us': '3. If an American traveler asks for the step-free "elevator" (UK "lift"), which Rule 4 (O -> UO) Valdauràn word should they look for at Puont-Aurel Central?',
      'en-ca': '3. When looking for the step-free "elevator" at Puont-Aurel Central, which Rule 4 (O -> UO) Valdauràn word is posted on the signs?',
      de: '3. Welches valdaurische Wort (Regel 4: betontes O -> UO) steht am Bahnhof Puont-Aurel Central für den stufenfreien „Aufzug“?',
      fr: '3. Quel mot valdauran formé par la Règle 4 (O tonique -> UO) désigne un « ascenseur » sur les panneaux TPV ?',
      'fr-ca': '3. Quel mot valdauran formé par la Règle 4 (O -> UO) désigne un « ascenseur » dans les gares TPV ?',
      la: '3. Quae vox Valdaurana Regula IV (Ŏ -> UO) ex stirpe « Ascensorem » ducta pegma scansorium in stationibus TPV significat?'
    },
    options: ['Ascensuor', 'Elevatòr', ' Escalier'],
    correctIndex: 0,
    explanations: {
      'x-valdauran': 'Latin Ascensorem -> Ascensor (R1) -> Ascensuor (R4: O tònic -> UO, coma Porta -> Puorta e Comes -> Cuont).',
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
    id: 'q4',
    prompts: {
      'x-valdauran': '4. Quina frasa Muostra que dos locutòrs parlan francés québécois de Sherbrooke (fr-CA) e non francés de Parìs (fr-FR)?',
      'en-gb': '4. Which phonetic & vocabulary clues told Count Benedìt instantly that the two heritage inspectors were speaking Sherbrooke Québécois French (fr-CA) rather than Parisian French (fr-FR)?',
      'en-us': '4. Which clues told 18-year-old Ben instantly that the two heritage inspectors were speaking Sherbrooke Québécois French (fr-CA) rather than Parisian French (fr-FR)?',
      'en-ca': '4. Which clues let Ben and his cousins clock immediately that the two inspectors were from Sherbrooke (fr-CA) rather than Paris (fr-FR)?',
      de: '4. Woran erkannte Graf Benedìt sofort, dass die beiden Inspektoren Québec-Französisch aus Sherbrooke (fr-CA) statt Pariser Französisch sprachen?',
      fr: '4. Quels indices ont révélé immédiatement au Comte Benedìt que les deux inspecteurs parlaient le français québécois de Sherbrooke (fr-CA) et non le français de Paris ?',
      'fr-ca': '4. Quels indices ont permis à Ben de pogner tout de suite que les deux inspecteurs parlaient le français de Sherbrooke (fr-CA) plutôt que celui de Paris ?',
      la: '4. Quibus notis phoneticis Comes Benedictus statim agnovit duos inspectores Francogallice modo urbis Sherbrooke (fr-CA), non Lutetiae (fr-FR), loqui?'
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
  }
];
