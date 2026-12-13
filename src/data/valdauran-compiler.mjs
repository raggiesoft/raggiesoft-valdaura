/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/valdauran-compiler.mjs
 * Property: https://valdaura.raggiesoft.com & https://pieralta.raggiesoft.com
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (WHAT THIS COMPILER DOES):
 *   Welcome to the **Deterministic 6-Rule Vulgar Latin -> Valdauran (`x-valdauran`)
 *   Language Compiler & Canonical Lexicon**!
 *
 *   In *The Keys to Pieralta*, eighteen-year-old Benedict "Ben" Brown cracks an
 *   untranslated Central European probate packet in Virginia Beach by lining up
 *   Vulgar Latin roots against Valdauran parish records in two columns on his
 *   laptop—discovering that Valdauran evolved from Roman Raetia / Noricum Latin
 *   through **six strict, predictable phonetic sound laws**:
 *     1. Rule 1 (Clipped Endings): Drop unstressed final `-um`, `-em`, `-us`.
 *     2. Rule 2 (`-LL` -> `-LD`): Double `-ll-` fortifies into Alpine `-ld`
 *        (`Castellum` -> `Castèld`, `Vallis` -> `Vald`).
 *     3. Rule 3 (`CT` -> `IT` Cluster Shift): Medial `-ct-` palatalizes to `-it`
 *        (`Noctem` -> `Noit`, `Benedictus` -> `Benedìt`).
 *     4. Rule 4 (Stressed Short Vowel Diphthongization): Short stressed `E` -> `IE`
 *        and short stressed `O` -> `UO` (`Petra` -> `Piera`, `Porta` -> `Puorta`,
 *        `Comes` -> `Cuont`, `Pons` -> `Puont`).
 *     5. Rule 5 (Intervocalic Voicing/Softening): `-t-` -> `-d-` and `-p-` -> `-v-`
 *        between vowels (`Strata` -> `Strada`, `Aperta` -> `Avièrta`).
 *     6. Rule 6 (Final-Stress Grave Accent): Multi-syllable words stressed on
 *        their final syllable (after clipping Latin endings) carry a mandatory
 *        grave accent (`à`, `è`, `ì`, `ò`, `ù`) as in `Castèld`, `Benedìt`,
 *        `Principàld`, `Universitàld`, `Metrò`, and `Escùd`.
 *
 * HOW BOTH BUILD TIME AND THE BROWSER USE THIS FILE:
 *   1. Build-Time Conlang Linter (`validateValdauranCorpus`): Checks our
 *      `x-valdauran` locale files so pre-diacritic typos (like `Casteld`
 *      without the grave `è`, or `Porta` instead of diphthongized `Puorta`)
 *      are caught immediately during `npm run build`!
 *   2. Interactive "Learn Valdauran" Academy (`/learn`): Powers the live
 *      6-step sound-shift visualizer, click-to-hear traveler's phrasebook,
 *      word-by-word hover reader, and 4-way searchable dictionary!
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. THE SIX SOUND-SHIFT RULES (DISPLAY METADATA FOR THE ACADEMY UI)
// ----------------------------------------------------------------------------
export const COMPILER_RULES = [
  {
    id: 'R1',
    code: 'Rule 1',
    latinPattern: '-um / -em / -us -> Ø',
    example: 'Castellum -> Castell- • Benedictus -> Benedict-',
    titles: {
      'x-valdauran': 'Règla 1 — Finals Retalhadas (-um / -em / -us)',
      'en-gb': 'Rule 1 — Clipped Case Endings (-um / -em / -us)',
      de: 'Regel 1 — Wegfall der lateinischen Endungen (-um / -em / -us)',
      fr: 'Règle 1 — Chute des désinences finales (-um / -em / -us)',
      la: 'Regula I — Apocope Terminationum Casuum (-um / -em / -us)'
    },
    descriptions: {
      'x-valdauran': 'Las desinéncias latinas non accentuadas a la fin del mot tomban netamènt.',
      'en-gb': 'Unstressed Vulgar Latin noun and adjective endings drop cleanly off the stem.',
      de: 'Unbetonte vulgärlateinische Kasusendungen am Wortende entfallen vollständig.',
      fr: 'Les terminaisons latines non accentuées tombent net à la fin du radical.',
      la: 'Terminationes casuum sine accentu in fine stirpis Latinae prorsus cadunt.'
    }
  },
  {
    id: 'R2',
    code: 'Rule 2',
    latinPattern: '-LL- -> -LD',
    example: 'Castell- -> Castèld • Vallis -> Vald',
    titles: {
      'x-valdauran': 'Règla 2 — Fortificaziòn Alpina (-LL -> -LD)',
      'en-gb': 'Rule 2 — Alpine Lateral Fortification (-LL -> -LD)',
      de: 'Regel 2 — Alpine Konsonantenstärkung (-LL -> -LD)',
      fr: 'Règle 2 — Renforcement alpin (-LL -> -LD)',
      la: 'Regula II — Fortificatio Lateralis Alpina (-LL -> -LD)'
    },
    descriptions: {
      'x-valdauran': 'La dobla -LL- latina se refòrza en -LD, el trach mai famòs del valdauràn.',
      'en-gb': 'Latin geminate -LL- hardens into crisp -LD—the signature sound of Valdauran.',
      de: 'Doppeltes lateinisches -LL- verhärtet sich zum charakteristischen valdaurischen -LD.',
      fr: 'Le double -LL- latin se durcit en -LD, la signature sonore la plus célèbre du valdauran.',
      la: 'Geminata littera -LL- Latina in sonum firmum -LD induratur, nota propria sermonis Valdaurani.'
    }
  },
  {
    id: 'R3',
    code: 'Rule 3',
    latinPattern: '-CT- -> -IT',
    example: 'Noctem -> Noit • Benedict- -> Benedìt',
    titles: {
      'x-valdauran': 'Règla 3 — Evoluziòn del Grop (-CT- -> -IT)',
      'en-gb': 'Rule 3 — Medial Cluster Shift (-CT- -> -IT)',
      de: 'Regel 3 — Lautverschiebung (-CT- -> -IT)',
      fr: 'Règle 3 — Palatalisation du groupe (-CT- -> -IT)',
      la: 'Regula III — Mutatio Nexus Consonantium (-CT- -> -IT)'
    },
    descriptions: {
      'x-valdauran': 'El grop consonantic -CT- s’adolzìs en -IT (o -ìt en sillaba finàlda tònica).',
      'en-gb': 'Latin -CT- softens into -IT (simplifying to -ìt after a stressed front vowel).',
      de: 'Die Konsonantengruppe -CT- wandelt sich zu -IT (bzw. betontem -ìt am Wortende).',
      fr: 'Le groupe -CT- s’adoucit en -IT (ou -ìt après une voyelle antérieure accentuée).',
      la: 'Nexus consonantium -CT- (in Latina Romana /kt/ pronuntiatus) in -IT vel -ìt mollitur.'
    }
  },
  {
    id: 'R4',
    code: 'Rule 4',
    latinPattern: 'Ĕ -> IE • Ŏ -> UO',
    example: 'Petra -> Piera • Porta -> Puorta • Comes -> Cuont • Pons -> Puont',
    titles: {
      'x-valdauran': 'Règla 4 — Diftongaziòn Tònica (E -> IE, O -> UO)',
      'en-gb': 'Rule 4 — Stressed Short-Vowel Diphthongs (E -> IE, O -> UO)',
      de: 'Regel 4 — Betonte Diphthongierung (E -> IE, O -> UO)',
      fr: 'Règle 4 — Diphtongaison tonique (E -> IE, O -> UO)',
      la: 'Regula IV — Diphthongizatio Vocalium Brevium (Ĕ -> IE, Ŏ -> UO)'
    },
    descriptions: {
      'x-valdauran': 'Las vocalas brèvas tònicas E e O se dobrìsson sistematicamènt en IE e UO.',
      'en-gb': 'Stressed short Latin E and O break systematically into ascending diphthongs IE and UO.',
      de: 'Kurzes betontes E und O brechen regelmäßig zu den Diphthongen IE und UO auf.',
      fr: 'Les voyelles brèves toniques E et O s’ouvrent systématiquement en diphtongues IE et UO.',
      la: 'Vocales breves sub accentu Ĕ et Ŏ constanter in diphthongos ascendentes IE et UO solvuntur.'
    }
  },
  {
    id: 'R5',
    code: 'Rule 5',
    latinPattern: 'V-T-V -> -D- • V-P-V -> -V-',
    example: 'Strata -> Strada • Aperta -> Avièrta • Margarita -> Margarida',
    titles: {
      'x-valdauran': 'Règla 5 — Sonorisaziòn Intervocalica (-T- -> -D-, -P- -> -V-)',
      'en-gb': 'Rule 5 — Intervocalic Softening (-T- -> -D-, -P- -> -V-)',
      de: 'Regel 5 — Zwischenvokalische Erweichung (-T- -> -D-, -P- -> -V-)',
      fr: 'Règle 5 — Sonorisation intervocalique (-T- -> -D-, -P- -> -V-)',
      la: 'Regula V — Lenitio Intervocalica (-T- -> -D-, -P- -> -V-)'
    },
    descriptions: {
      'x-valdauran': 'Entre doas vocalas, -T- passa a -D- e -P- s’adolzìs en -V-.',
      'en-gb': 'Between two vowels, voiceless -T- voices to -D- and -P- softens to -V-.',
      de: 'Zwischen zwei Vokalen wird stimmloses -T- zu -D- und -P- erweicht sich zu -V-.',
      fr: 'Entre deux voyelles, le -T- sourd devient -D- et le -P- s’adoucit en -V-.',
      la: 'Inter duas vocales positae, muta surda -T- in -D- atque -P- in -V- leniuntur.'
    }
  },
  {
    id: 'R6',
    code: 'Rule 6',
    latinPattern: 'Final Stress -> à / è / ì / ò / ù',
    example: 'Castèld • Benedìt • Principàld • Universitàld • Escùd • Metrò',
    titles: {
      'x-valdauran': 'Règla 6 — Accènt Grèu sus la Finàlda Tònica (à, è, ì, ò, ù)',
      'en-gb': 'Rule 6 — Mandatory Final-Stress Grave Accent (à, è, ì, ò, ù)',
      de: 'Regel 6 — Gravis-Akzent auf betonter Endsilbe (à, è, ì, ò, ù)',
      fr: 'Règle 6 — Accent grave obligatoire sur la finale tonique (à, è, ì, ò, ù)',
      la: 'Regula VI — Accentus Gravis in Ultima Syllaba Tonica (à, è, ì, ò, ù)'
    },
    descriptions: {
      'x-valdauran': 'Tot mot polisillabìc accentuàld sus la darrèra sillaba pòrta un accènt grèu clar.',
      'en-gb': 'Every multi-syllable word stressed on its final syllable marks that stress with a grave accent.',
      de: 'Jedes mehrsilbige Wort mit Endbetonung trägt zur klaren Aussprache einen Gravis-Akzent.',
      fr: 'Tout mot polysyllabique accentué sur sa dernière syllabe porte un accent grave explicite.',
      la: 'Omne vocabulum plurium syllabarum in ultima syllaba acutum nota accentus gravis signatur.'
    }
  }
];

// ----------------------------------------------------------------------------
// 2. CANONICAL LEXICON & STEP-BY-STEP DERIVATION TABLE (USED LIVE ON /learn)
// ----------------------------------------------------------------------------
export const VALDAURAN_LEXICON = [
  {
    latin: 'Castellum',
    valdauran: 'Castèld',
    phonetic: 'kah-STÈLD',
    pos: 'n.m.',
    rules: ['R1', 'R2', 'R6'],
    steps: ['Castellum', 'Castell- (R1)', 'Casteld (R2)', 'Castèld (R6)'],
    en: 'castle / fortress',
    de: 'Burg / Festung',
    fr: 'château / forteresse'
  },
  {
    latin: 'Petra Alta',
    valdauran: 'Pieralta',
    phonetic: 'pyeh-RAHL-tah',
    pos: 'n.prop.',
    rules: ['R4'],
    steps: ['Petra Alta', 'Piera Alta (R4)', 'Pieralta (elision)'],
    en: 'High Rock (seat of the castle)',
    de: 'Hoher Fels (Burgfelsen)',
    fr: 'Haute-Pierre (éperon du château)'
  },
  {
    latin: 'Vallis Aureliae',
    valdauran: 'Valdaura',
    phonetic: 'vahl-DOW-rah',
    pos: 'n.prop.',
    rules: ['R2'],
    steps: ['Vallis Aureliae', 'Vald-Aura (R2)', 'Valdaura'],
    en: 'Golden Valley (Valdaura)',
    de: 'Goldenes Tal (Valdauren)',
    fr: 'Vallée d’Or (Valdaure)'
  },
  {
    latin: 'Pons Aurelii',
    valdauran: 'Puont-Aurel',
    phonetic: 'pwont ow-REHL',
    pos: 'n.prop.',
    rules: ['R1', 'R4'],
    steps: ['Pons Aurelii', 'Puont-Aurel (R1 + R4)'],
    en: 'Bridge of Aurelius (national capital)',
    de: 'Aurelsbrücke (Landeshauptstadt)',
    fr: 'Pont-Aurel (capitale nationale)'
  },
  {
    latin: 'Porta Aperta',
    valdauran: 'Puorta Avièrta',
    phonetic: 'PWOR-tah ah-VYÈR-tah',
    pos: 'phr.',
    rules: ['R4', 'R5'],
    steps: ['Porta Aperta', 'Puorta Aperta (R4)', 'Puorta Avièrta (R4 + R5)'],
    en: 'open gate (from « Puorta Sempre Avièrta »)',
    de: 'offenes Tor (aus « Puorta Sempre Avièrta »)',
    fr: 'porte ouverte (de « Puorta Sempre Avièrta »)'
  },
  {
    latin: 'Comes',
    valdauran: 'Cuont',
    phonetic: 'KWONT',
    pos: 'n.m.',
    rules: ['R1', 'R4'],
    steps: ['Comes / Comitem', 'Comt- (R1)', 'Cuont (R4)'],
    en: 'Count (sole ceremonial civic title)',
    de: 'Graf (einziger zeremonieller Ehrentitel)',
    fr: 'Comte (unique titre cérémoniel civique)'
  },
  {
    latin: 'Benedictus',
    valdauran: 'Benedìt',
    phonetic: 'beh-neh-DÌT',
    pos: 'n.prop.',
    rules: ['R1', 'R3', 'R6'],
    steps: ['Benedictus', 'Benedict- (R1)', 'Benedit (R3)', 'Benedìt (R6)'],
    en: 'Benedict',
    de: 'Benedikt',
    fr: 'Benoît / Bénédict'
  },
  {
    latin: 'Noctem',
    valdauran: 'Noit',
    phonetic: 'NOYT',
    pos: 'n.f.',
    rules: ['R1', 'R3'],
    steps: ['Noctem', 'Noct- (R1)', 'Noit (R3)'],
    en: 'night',
    de: 'Nacht',
    fr: 'nuit'
  },
  {
    latin: 'Scutum',
    valdauran: 'Escùd',
    phonetic: 'eh-SKÙD',
    pos: 'n.m.',
    rules: ['R1', 'R5', 'R6'],
    steps: ['Scutum', 'Escut- (R1)', 'Escud (R5)', 'Escùd (R6)'],
    en: 'shield; pre-2002 Valdauran Escùd currency (₠)',
    de: 'Schild; historische Währung Valdaurer Schild (₠)',
    fr: 'bouclier / écu; monnaie historique Écu valdauran (₠)'
  },
  {
    latin: 'Universitas Nationalis',
    valdauran: 'Universitàld Nacionàld',
    phonetic: 'oo-nee-vehr-see-TÀLD nah-syoh-NÀLD',
    pos: 'n.f.',
    rules: ['R1', 'R2', 'R6'],
    steps: ['Universitas Nationalis', 'Universitald Nacionald (R1 + R2)', 'Universitàld Nacionàld (R6)'],
    en: 'National University (UNV)',
    de: 'Nationale Universität (UNV)',
    fr: 'Université nationale (UNV)'
  },
  {
    latin: 'Hospitalis',
    valdauran: 'Ospitàld',
    phonetic: 'oh-spee-TÀLD',
    pos: 'n.m.',
    rules: ['R1', 'R2', 'R6'],
    steps: ['Hospitalis', 'Ospitald (R1 + R2)', 'Ospitàld (R6)'],
    en: 'hospital',
    de: 'Krankenhaus / Spital',
    fr: 'hôpital'
  },
  {
    latin: 'Privatus',
    valdauran: 'Privàld',
    phonetic: 'pree-VÀLD',
    pos: 'adj.',
    rules: ['R1', 'R2', 'R5', 'R6'],
    steps: ['Privatus', 'Privat- (R1)', 'Privald (R2 + R5)', 'Privàld (R6)'],
    en: 'private / family-only corridor',
    de: 'privat / nicht öffentlich',
    fr: 'privé / réservé à la famille'
  },
  {
    latin: 'Via Metropolitana',
    valdauran: 'Metrò',
    phonetic: 'meh-TRÒ',
    pos: 'n.m.',
    rules: ['R1', 'R6'],
    steps: ['Metropolitana', 'Metro- (R1)', 'Metrò (R6)'],
    en: 'underground metro railway (100% fare-free)',
    de: 'U-Bahn (100 % fahrscheinfrei)',
    fr: 'métro souterrain (100 % gratuit)'
  },
  {
    latin: 'Strata',
    valdauran: 'Strada',
    phonetic: 'STRAH-dah',
    pos: 'n.f.',
    rules: ['R5'],
    steps: ['Strata', 'Strada (R5)'],
    en: 'paved road / street (Autostrada A1)',
    de: 'Straße (Autostrada A1)',
    fr: 'route pavée (Autostrada A1)'
  },
  {
    latin: 'Stella Aurea',
    valdauran: 'Estèla d’Aur',
    phonetic: 'eh-STÈ-lah DOWR',
    pos: 'n.f.',
    rules: ['R1', 'R6'],
    steps: ['Stella Aurea', 'Estèla d’Aur (R1 + R6)'],
    en: 'Golden Star (Fondaziòn Estèla d’Aur)',
    de: 'Goldener Stern (Stiftung Goldstern)',
    fr: 'Étoile d’Or (Fondation Étoile d’Or)'
  },
  {
    latin: 'Memoriale',
    valdauran: 'Memoriàld',
    phonetic: 'meh-moh-RYÀLD',
    pos: 'n.m.',
    rules: ['R1', 'R2', 'R6'],
    steps: ['Memoriale', 'Memoriald (R1 + R2)', 'Memoriàld (R6)'],
    en: 'sacred memorial shrine',
    de: 'Gedenkstätte / Ehrenmal',
    fr: 'mémorial sacré'
  },
  {
    latin: 'Dies Lunae Sine Barris',
    valdauran: 'Diluns Sensa Barreras',
    phonetic: 'dee-LOONS SEHN-sah bah-REH-rahs',
    pos: 'phr.',
    rules: ['R1'],
    steps: ['Dies Lunae Sine Barris', 'Diluns Sensa Barreras'],
    en: 'Barrier-Free Monday (sensory-quiet sanctuary day)',
    de: 'Barrierefreier Montag (stiller Besuchstag)',
    fr: 'Lundi sans barrières (journée sensorielle calme)'
  },
  {
    latin: 'Galeria Thesauri',
    valdauran: 'Galaria del Tesòr',
    phonetic: 'gah-lah-REE-ah dehl teh-ZÒR',
    pos: 'n.f.',
    rules: ['R1', 'R6'],
    steps: ['Galeria Thesauri', 'Galaria del Tesor (R1)', 'Galaria del Tesòr (R6)'],
    en: 'Treasure Gallery (75-cm seated eye-level vitrines)',
    de: 'Schatzkammer (Vitrinen auf 75 cm Sitzaugenhöhe)',
    fr: 'Galerie du Trésor (vitrines à 75 cm à hauteur de fauteuil)'
  },
  {
    latin: 'Transportus Publici',
    valdauran: 'Transpuorts Publìcs',
    phonetic: 'trahns-PWORTS poo-BLÌKS',
    pos: 'n.m.pl.',
    rules: ['R1', 'R4', 'R6'],
    steps: ['Transportus Publici', 'Transpuorts Publics (R1 + R4)', 'Transpuorts Publìcs (R6)'],
    en: 'Public Transport (TPV)',
    de: 'Öffentlicher Verkehr (TPV)',
    fr: 'Transports publics (TPV)'
  },
  {
    latin: 'Bonus Diurnus',
    valdauran: 'Buon dzòrn',
    phonetic: 'BWON DZÒRN',
    pos: 'interj.',
    rules: ['R1', 'R4', 'R6'],
    steps: ['Bonus Diurnus', 'Buon dzorn (R1 + R4)', 'Buon dzòrn (R6)'],
    en: 'Good day / Hello',
    de: 'Guten Tag',
    fr: 'Bonjour'
  },
  {
    latin: 'Merces Plana',
    valdauran: 'Mercì plan',
    phonetic: 'mehr-SÌ PLAHN',
    pos: 'interj.',
    rules: ['R1', 'R6'],
    steps: ['Merces Plana', 'Mercì plan (R1 + R6)'],
    en: 'Thank you very much',
    de: 'Herzlichen Dank',
    fr: 'Merci beaucoup'
  },
  {
    latin: 'Ascensor',
    valdauran: 'Ascensuor',
    phonetic: 'ah-sehn-SWOR',
    pos: 'n.m.',
    rules: ['R1', 'R4'],
    steps: ['Ascensorem', 'Ascensor (R1)', 'Ascensuor (R4)'],
    en: 'passenger lift / elevator',
    de: 'Aufzug / Fahrstuhl',
    fr: 'ascenseur'
  }
];

// ----------------------------------------------------------------------------
// 3. TRAVELER'S PHRASEBOOK (POWERING CLICK-TO-HEAR AUDIO CARDS ON /learn)
// ----------------------------------------------------------------------------
export const PHRASEBOOK_ENTRIES = [
  {
    category: 'greetings',
    valdauran: 'Buon dzòrn! Mercì plan per vòstra acuelhenza.',
    phonetic: 'BWON DZÒRN! mehr-SÌ PLAHN pehr VÒS-trah ah-kweh-LYEHN-zah',
    en: 'Good day! Thank you very much for your welcome.',
    de: 'Guten Tag! Herzlichen Dank für Ihren Empfang.',
    fr: 'Bonjour ! Merci beaucoup pour votre accueil.',
    la: 'Salve! Magnas gratias pro benigno hospitio vestro agimus.'
  },
  {
    category: 'transit',
    valdauran: 'Ont ès l’ascensuor per el Metrò M1 e l’autobùs C1?',
    phonetic: 'ONT ÈS lah-sehn-SWOR pehr ehl meh-TRÒ EHM-oon eh low-toh-BÙS SEH-oon',
    en: 'Where is the step-free lift for Metrò M1 and Bus C1?',
    de: 'Wo ist der stufenfreie Aufzug zur Metrò M1 und zum Bus C1?',
    fr: 'Où se trouve l’ascenseur sans marche pour le Metrò M1 et l’autobus C1 ?',
    la: 'Ubi est pegma scansorium sine gradibus ad Metrò M1 et autoraedam C1?'
  },
  {
    category: 'transit',
    valdauran: 'Tots els trens e autobùs TPV sòn gratuìts sensa torniquèts.',
    phonetic: 'TOTS ehls TREHNS eh ow-toh-BÙS TEH-PEH-VEH SÒN grah-TWÌTS SEHN-sah tor-nee-KÈTS',
    en: 'All TPV trains and buses are free of charge with zero ticket barriers.',
    de: 'Alle TPV-Züge und -Busse sind kostenlos und ohne Drehkreuze.',
    fr: 'Tous les trains et autobus TPV sont gratuits et sans portillons.',
    la: 'Omnia tramina et autoraedae TPV gratuita sunt nullis clathris interpositis.'
  },
  {
    category: 'sanctuary',
    valdauran: 'Silenci e respèt davant las quaranta-sièis lanternas scuras.',
    phonetic: 'see-LEHN-see eh reh-SPÈT dah-VAHNT lahs kwah-RAHN-tah SYÈYS lahn-TEHR-nahs SKOO-rahs',
    en: 'Silence and respect before the forty-six darkened lanterns.',
    de: 'Stille und Respekt vor den sechsundvierzig verdunkelten Laternen.',
    fr: 'Silence et respect devant les quarante-six lanternes éteintes.',
    la: 'Silentium ac reverentia coram quadraginta sex lucernis obscuratis.'
  },
  {
    category: 'castle',
    valdauran: 'Puorta sempre avièrta: en aquèst castèld, tots van al somèt.',
    phonetic: 'PWOR-tah SEHM-preh ah-VYÈR-tah: ehn ah-KÈST kah-STÈLD, TOTS VAHN ahl soh-MÈT',
    en: 'The gate ever open: in this castle, everyone reaches the keep.',
    de: 'Das Tor steht immer offen: In dieser Burg erreicht jeder den Bergfried.',
    fr: 'La porte toujours ouverte : dans ce château, tout le monde accède au donjon.',
    la: 'Porta semper aperta: in hoc castello omnes ad summam arcem ascendunt.'
  },
  {
    category: 'dining',
    valdauran: 'Un cidre caud de poma sensa alcòl, per plazèr — zèro tabàc aicì.',
    phonetic: 'OON SEE-dreh KOWD deh POH-mah SEHN-sah ahl-KÒL, pehr plah-ZÈR — ZÈ-roh tah-BÀK ay-SÌ',
    en: 'One warm alcohol-free spiced apple cider, please — strictly smoke-free here.',
    de: 'Einen warmen alkoholfreien Gewürzapfelmost, bitte — hier gilt Rauchverbot.',
    fr: 'Un cidre chaud aux pommes sans alcool, s’il vous plaît — zéro tabac ici.',
    la: 'Unam potionem calidam malorum sine temeto, quaeso — nullus fumus nicotianus hic.'
  }
];

// ----------------------------------------------------------------------------
// 4. DETERMINISTIC LATIN -> VALDAURAN COMPILER FUNCTION (LIVE SANDBOX ENGINE)
// ----------------------------------------------------------------------------
/**
 * Deterministically compiles any Latin input word through Rules 1–6 so
 * visitors on `/learn` can type a custom Latin word (e.g., "Castellum",
 * "Benedictus", "Porta", "Hospitalis") and see every sound shift step live!
 */
export function compileLatinToValdauran(rawLatin) {
  const trimmed = String(rawLatin ?? '').trim();
  if (!trimmed) {
    return { input: '', output: '', steps: [] };
  }

  // First check if the input matches one of our exact multi-word canonical phrases
  const exact = VALDAURAN_LEXICON.find(
    (entry) => entry.latin.toLowerCase() === trimmed.toLowerCase()
  );
  if (exact) {
    return {
      input: exact.latin,
      output: exact.valdauran,
      phonetic: exact.phonetic,
      steps: exact.steps
    };
  }

  // Otherwise run our deterministic 6-rule stem pipeline word by word!
  let word = trimmed;
  const steps = [`Input: ${word}`];

  // Rule 1: Drop unstressed final -um, -em, -us, -is
  const afterR1 = word.replace(/(?:um|em|us|is)$/i, '');
  if (afterR1 !== word && afterR1.length >= 3) {
    word = afterR1;
    steps.push(`Rule 1 (-um/-em/-us clip): ${word}`);
  }

  // Rule 2: -ll- or final -l after -a/-i -> -ld
  const afterR2 = word.replace(/ll/gi, 'ld').replace(/([ai])l$/i, '$1ld');
  if (afterR2 !== word) {
    word = afterR2;
    steps.push(`Rule 2 (-LL -> -LD): ${word}`);
  }

  // Rule 3: -ct- -> -it
  const afterR3 = word.replace(/ct/gi, 'it').replace(/iit$/i, 'it');
  if (afterR3 !== word) {
    word = afterR3;
    steps.push(`Rule 3 (-CT- -> -IT): ${word}`);
  }

  // Rule 4: Stressed short E -> IE (before r/t) and O -> UO (before r/n/m)
  const afterR4 = word
    .replace(/^([pbcdfg])e(tr|r)/i, '$1ie$2')
    .replace(/^([pbcmts])o(rt|nt|m)/i, '$1uo$2');
  if (afterR4 !== word) {
    word = afterR4;
    steps.push(`Rule 4 (Diphthong E->IE / O->UO): ${word}`);
  }

  // Rule 5: Intervocalic -t- -> -d- and -p- -> -v-
  const afterR5 = word
    .replace(/([aeiou])t([aeiou])/gi, '$1d$2')
    .replace(/([aeiou])p([aeiou])/gi, '$1v$2');
  if (afterR5 !== word) {
    word = afterR5;
    steps.push(`Rule 5 (Intervocalic -T-/-P- softening): ${word}`);
  }

  // Rule 6: Final-stress grave accent on polysyllabic consonant-final stems
  const vowelGroups = word.match(/[aeiou]+/gi) || [];
  let afterR6 = word;
  if (vowelGroups.length >= 2 && /[ldtrnscv]$/i.test(word) && !/[àèìòù]/i.test(word)) {
    afterR6 = word.replace(/([aeiou])([ldtrnscv]+)$/i, (_, v, tail) => {
      const graveMap = { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù', A: 'À', E: 'È', I: 'Ì', O: 'Ò', U: 'Ù' };
      return `${graveMap[v] || v}${tail}`;
    });
  }
  if (afterR6 !== word) {
    word = afterR6;
    steps.push(`Rule 6 (Final-stress grave accent): ${word}`);
  }

  return {
    input: trimmed,
    output: word,
    phonetic: word.toUpperCase(),
    steps
  };
}

// ----------------------------------------------------------------------------
// 5. BUILD-TIME CONLANG SPELLING GUARD (CATCHES PRE-DIACRITIC REGRESSIONS)
// ----------------------------------------------------------------------------
const FORBIDDEN_UNACCENTED_VALDAURAN = [
  { bad: /\bCasteld\b/g, fix: 'Castèld (Rule 6 grave accent)' },
  { bad: /\bBenedit\b/g, fix: 'Benedìt (Rule 6 grave accent)' },
  { bad: /\bPrincipald\b/g, fix: 'Principàld (Rule 6 grave accent)' },
  { bad: /\bPrivald\b/g, fix: 'Privàld (Rule 6 grave accent)' },
  { bad: /\bUniversitald\b/g, fix: 'Universitàld (Rule 6 grave accent)' },
  { bad: /\bOspitald\b/g, fix: 'Ospitàld (Rule 6 grave accent)' },
  { bad: /\bEscud\b/g, fix: 'Escùd (Rule 6 grave accent)' },
  { bad: /\bPorta Sempre\b/g, fix: 'Puorta Sempre Avièrta (Rule 4 + Rule 5)' }
];

/**
 * Scans every string in the `x-valdauran` locale dictionary at build time and
 * throws a descriptive error if any unaccented pre-Rule-6 spelling slips in.
 */
export function validateValdauranStrings(flatMap) {
  const violations = [];
  for (const [key, text] of Object.entries(flatMap)) {
    for (const rule of FORBIDDEN_UNACCENTED_VALDAURAN) {
      if (rule.bad.test(text)) {
        violations.push(`x-valdauran[${key}]: Found unaccented form matching ${rule.bad} -> use ${rule.fix}`);
      }
      rule.bad.lastIndex = 0;
    }
  }
  if (violations.length > 0) {
    throw new Error(`Valdauran 6-Rule Compiler Linter failed:\n  - ${violations.join('\n  - ')}`);
  }
}
