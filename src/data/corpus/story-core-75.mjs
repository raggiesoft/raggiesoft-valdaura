/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/corpus/story-core-75.mjs
 * Property: https://valdaura.raggiesoft.com & Lexicòn Valdauràn (All Platforms)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (FOR 100-LEVEL READERS):
 *   What is this file?
 *     Contains the original **75 narrative-anchored 9-language lexicon entries**
 *     from *The Keys to Pieralta*—preserving every bespoke cultural note,
 *     Sherbrooke vs. Paris French contrast, US/UK/CA regional contrast, and
 *     in-universe example sentence across all 9 languages (`x-valdauran`,
 *     `en-us`, `en-gb`, `en-ca`, `de`, `fr`, `fr-ca`, `cs`, and `la`).
 *
 *   How does it connect to the rest of the dictionary?
 *     `corpus/index.mjs` normalizes each of these 75 entries through `entry()`
 *     (adding automatic IPA transcriptions, grammatical gender, plurals, and
 *     inflected search aliases) and merges them with our 400+ everyday core
 *     vocabulary entries from `corpus-01` through `corpus-04`.
 * ============================================================================
 */

import { entry } from "./schema-and-phonetics.mjs";

// Normalize each of the 75 canonical story entries through our schema-v2 factory
// so every platform receives IPA, gender, plural, and search-alias metadata.
export const STORY_CORE_75_ENTRIES = [
  {
    "id": "good-day",
    "cat": "greetings",
    "valdauran": "Buon dzòrn",
    "phonetic": "BWON DZÒRN",
    "pos": "interj.",
    "latin": "Bonus Diurnus (R1 + R4 + R6)",
    "meanings": {
      "en-us": "Hello / Good morning / Good day",
      "en-gb": "Good day / Good morning / Hello",
      "en-ca": "Hello / Good morning / Good day",
      "de": "Guten Tag / Guten Morgen",
      "fr": "Bonjour",
      "fr-ca": "Bonjour / Bon matin",
      "la": "Salve / Ave (salutatio diurna)",
      "cs": "Dobrý den / Dobré ráno"
    },
    "exampleValdauran": "Buon dzòrn, Cuont Benedìt! La puorta ès avièrta.",
    "examples": {
      "en-us": "Good morning, Count Benedìt! The gate is open.",
      "en-gb": "Good day, Count Benedìt! The gate is open.",
      "en-ca": "Good morning, Count Benedìt! The gate is open.",
      "de": "Guten Tag, Graf Benedìt! Das Tor steht offen.",
      "fr": "Bonjour, Comte Benedìt ! La porte est ouverte.",
      "fr-ca": "Bonjour, Comte Benedìt ! La porte est ouverte.",
      "la": "Salve, Comes Benedicte! Porta patet.",
      "cs": "Dobrý den, hrabě Benedìte! Brána je otevřená."
    }
  },
  {
    "id": "good-evening",
    "cat": "greetings",
    "valdauran": "Buona noit",
    "phonetic": "BWOH-nah NOYT",
    "pos": "interj.",
    "latin": "Bona Noctem (R1 + R3 + R4)",
    "meanings": {
      "en-us": "Good evening / Good night",
      "en-gb": "Good evening / Good night",
      "en-ca": "Good evening / Good night",
      "de": "Guten Abend / Gute Nacht",
      "fr": "Bonsoir / Bonne nuit",
      "fr-ca": "Bonsoir / Bonne nuit",
      "la": "Vesper felix / Nox placida",
      "cs": "Dobrý večer / Dobrou noc"
    },
    "exampleValdauran": "Buona noit, e laissàtz la lanterna d’ambra alucada.",
    "examples": {
      "en-us": "Good night, and leave the amber night-light switched on.",
      "en-gb": "Good night, and leave the amber lantern switched on.",
      "en-ca": "Good night, and leave the amber night-light on.",
      "de": "Gute Nacht, und lasst die bernsteinfarbene Laterne brennen.",
      "fr": "Bonne nuit, et laissez la veilleuse ambrée allumée.",
      "fr-ca": "Bonne nuit, pis laissez la veilleuse ambrée allumée.",
      "la": "Nox placida sit, ac lucernam sucineam accensam relinquite.",
      "cs": "Dobrou noc a nechte jantarovou lucernu rozsvícenou."
    }
  },
  {
    "id": "thank-you",
    "cat": "greetings",
    "valdauran": "Mercì plan",
    "phonetic": "mehr-SÌ PLAHN",
    "pos": "interj.",
    "latin": "Merces Plana (R1 + R6)",
    "meanings": {
      "en-us": "Thank you very much / Thanks a lot",
      "en-gb": "Thank you very much / Many thanks",
      "en-ca": "Thank you very much / Thanks so much",
      "de": "Herzlichen Dank / Vielen Dank",
      "fr": "Merci beaucoup",
      "fr-ca": "Merci ben gros / Merci beaucoup",
      "la": "Gratias maximas ago / Multam gratiam habeo",
      "cs": "Mnohokrát děkuji / Srdečný dík"
    },
    "exampleValdauran": "Mercì plan per el cidre caud sensa alcòl.",
    "examples": {
      "en-us": "Thank you very much for the warm alcohol-free apple cider.",
      "en-gb": "Many thanks for the warm alcohol-free spiced cider.",
      "en-ca": "Thank you so much for the warm alcohol-free apple cider.",
      "de": "Herzlichen Dank für den warmen alkoholfreien Apfelmost.",
      "fr": "Merci beaucoup pour le cidre chaud sans alcool.",
      "fr-ca": "Merci beaucoup pour le cidre chaud sans alcool.",
      "la": "Gratias maximas pro musto malorum calido sine temeto ago.",
      "cs": "Mnohokrát děkuji za teplý nealkoholický jablečný mošt."
    }
  },
  {
    "id": "please",
    "cat": "greetings",
    "valdauran": "Per plazèr",
    "phonetic": "pehr plah-ZÈR",
    "pos": "phr.",
    "latin": "Per Placere (R1 + R6)",
    "meanings": {
      "en-us": "Please",
      "en-gb": "Please",
      "en-ca": "Please",
      "de": "Bitte",
      "fr": "S’il vous plaît",
      "fr-ca": "S’il vous plaît / S’il te plaît",
      "la": "Quaeso / Sis (si vis)",
      "cs": "Prosím"
    },
    "exampleValdauran": "Dobrètz la puorta de l’ascensuor, per plazèr.",
    "examples": {
      "en-us": "Please open the elevator door.",
      "en-gb": "Please open the lift door.",
      "en-ca": "Please open the elevator door.",
      "de": "Öffnen Sie bitte die Aufzugstür.",
      "fr": "Ouvrez la porte de l’ascenseur, s’il vous plaît.",
      "fr-ca": "Ouvrez la porte de l’ascenseur, s’il vous plaît.",
      "la": "Aperi ostium pegmatis scansorii, quaeso.",
      "cs": "Otevřete prosím dveře výtahu."
    }
  },
  {
    "id": "welcome",
    "cat": "greetings",
    "valdauran": "Benvengùds",
    "phonetic": "behn-vehn-GÙDS",
    "pos": "interj.",
    "latin": "Bene Venutos (R1 + R5 + R6)",
    "meanings": {
      "en-us": "Welcome (to all)",
      "en-gb": "Welcome (to all)",
      "en-ca": "Welcome (everyone)",
      "de": "Herzlich willkommen",
      "fr": "Bienvenue à tous",
      "fr-ca": "Bienvenue à tout le monde",
      "la": "Salvete omnes / Gratus est adventus vester",
      "cs": "Vítejte (všichni)"
    },
    "exampleValdauran": "Benvengùds a Castèld de Pieralta e a la Republica de Valdaura.",
    "examples": {
      "en-us": "Welcome to Castèld de Pieralta and the Republic of Valdaura.",
      "en-gb": "Welcome to Castèld de Pieralta and the Republic of Valdaura.",
      "en-ca": "Welcome to Castèld de Pieralta and the Republic of Valdaura.",
      "de": "Willkommen auf Castèld de Pieralta und in der Republik Valdauren.",
      "fr": "Bienvenue à Castèld de Pieralta et en République de Valdaure.",
      "fr-ca": "Bienvenue à Castèld de Pieralta et en République de Valdaure.",
      "la": "Salvete ad Arcem Petrae Altae et ad Rem Publicam Vallis Aureliae.",
      "cs": "Vítejte na hradě Castèld de Pieralta a v Republice Valdaura."
    }
  },
  {
    "id": "excuse-me",
    "cat": "greetings",
    "valdauran": "Perdonàtz",
    "phonetic": "pehr-doh-NÀTS",
    "pos": "interj.",
    "latin": "Perdonatis (R1 + R6)",
    "meanings": {
      "en-us": "Excuse me / Pardon me",
      "en-gb": "Excuse me / Pardon me",
      "en-ca": "Excuse me / Sorry",
      "de": "Entschuldigung / Verzeihung",
      "fr": "Excusez-moi / Pardon",
      "fr-ca": "Excusez-moi / Pardon",
      "la": "Ignosce mihi / Da veniam",
      "cs": "Promiňte / S dovolením"
    },
    "exampleValdauran": "Perdonàtz, ont ès el quai per Gara de Pieralta-Vald?",
    "examples": {
      "en-us": "Excuse me, where is the track for Pieralta-Vald Station?",
      "en-gb": "Excuse me, where is the platform for Pieralta-Vald Station?",
      "en-ca": "Excuse me, where is the platform for Pieralta-Vald Station?",
      "de": "Entschuldigung, wo ist der Bahnsteig nach Pieralta-Vald?",
      "fr": "Excusez-moi, où est le quai pour la gare de Pieralta-Vald ?",
      "fr-ca": "Excusez-moi, où est le quai pour la gare de Pieralta-Vald ?",
      "la": "Ignoscite, ubi est crepido ad stationem Pieralta-Vald?",
      "cs": "Promiňte, kde je nástupiště pro stanici Pieralta-Vald?"
    }
  },
  {
    "id": "silence-respect",
    "cat": "greetings",
    "valdauran": "Silenci e respèt",
    "phonetic": "see-LEHN-see eh reh-SPÈT",
    "pos": "phr.",
    "latin": "Silentium et Respectus (R1 + R3 + R6)",
    "meanings": {
      "en-us": "Silence and respect (sacred memorial decorum)",
      "en-gb": "Silence and respect (sacred memorial decorum)",
      "en-ca": "Silence and respect (sacred memorial decorum)",
      "de": "Stille und Respekt (Ehrenmal-Ordnung)",
      "fr": "Silence et respect (recueillement au mémorial)",
      "fr-ca": "Silence et respect (recueillement au mémorial)",
      "la": "Silentium ac reverentia (mos sacrarii publici)",
      "cs": "Ticho a úcta (pietní řád památníku)"
    },
    "exampleValdauran": "Silenci e respèt davant el Memoriàld de las Lanternas Scuras.",
    "examples": {
      "en-us": "Silence and respect before the Memorial of the Darkened Lanterns.",
      "en-gb": "Silence and respect before the Memorial of the Darkened Lanterns.",
      "en-ca": "Silence and respect before the Memorial of the Darkened Lanterns.",
      "de": "Stille und Respekt vor dem Ehrenmal der Verdunkelten Laternen.",
      "fr": "Silence et respect devant le Mémorial des Lanternes Éteintes.",
      "fr-ca": "Silence et respect devant le Mémorial des Lanternes Éteintes.",
      "la": "Silentium ac reverentia coram Sacrario Lucernarum Obscuratarum.",
      "cs": "Ticho a úcta před Památníkem zhasnutých luceren."
    }
  },
  {
    "id": "breakfast",
    "cat": "meals",
    "valdauran": "Esmorzàr",
    "phonetic": "ehs-mor-ZÀR",
    "pos": "n.m.",
    "latin": "Admordere (R1 + R6)",
    "meanings": {
      "en-us": "breakfast",
      "en-gb": "breakfast",
      "en-ca": "breakfast",
      "de": "Frühstück",
      "fr": "petit-déjeuner (du matin)",
      "fr-ca": "déjeuner (repas du matin)",
      "la": "ientaculum (cibus matutinus)",
      "cs": "snídaně"
    },
    "exampleValdauran": "Grand-maman verifica las redacciòns pendent l’esmorzàr.",
    "examples": {
      "en-us": "Grandma checks the school essays during breakfast.",
      "en-gb": "Grandmother checks the school essays over breakfast.",
      "en-ca": "Grand-maman checks the school essays over breakfast.",
      "de": "Die Großmutter prüft beim Frühstück die Schulaufsätze.",
      "fr": "Grand-maman relit les dissertations pendant le petit-déjeuner.",
      "fr-ca": "Grand-maman corrige les rédactions pendant le déjeuner.",
      "la": "Avia commentationes scholares inter ientaculum recognoscit.",
      "cs": "Babička během snídaně kontroluje školní slohové práce."
    }
  },
  {
    "id": "lunch",
    "cat": "meals",
    "valdauran": "Dinnàr",
    "phonetic": "dee-NÀR",
    "pos": "n.m.",
    "latin": "Disjejunare (R1 + R6)",
    "meanings": {
      "en-us": "lunch (midday meal)",
      "en-gb": "lunch (midday meal)",
      "en-ca": "lunch (midday meal)",
      "de": "Mittagessen",
      "fr": "déjeuner (repas de midi)",
      "fr-ca": "dîner (repas du midi — comme à Sherbrooke !)",
      "la": "prandium (cibus meridianus)",
      "cs": "oběd (polední jídlo)"
    },
    "exampleValdauran": "A mièdz-dzòrn, prenem el dinnàr al campus de l’Universitàld.",
    "examples": {
      "en-us": "At noon, we eat lunch on the college quad.",
      "en-gb": "At midday, we have lunch in the university courtyard.",
      "en-ca": "At noon, we eat lunch on the university quad.",
      "de": "Um zwölf Uhr essen wir im Universitätshof zu Mittag.",
      "fr": "À midi, nous prenons le déjeuner sur le campus de l’Université.",
      "fr-ca": "À midi, on prend notre dîner dans la cour de l’Université.",
      "la": "Meridie prandium in area Universitatis sumimus.",
      "cs": "V poledne obědváme na nádvoří univerzity."
    }
  },
  {
    "id": "supper",
    "cat": "meals",
    "valdauran": "Sopàr",
    "phonetic": "soh-PÀR",
    "pos": "n.m.",
    "latin": "Suppare (R1 + R6)",
    "meanings": {
      "en-us": "dinner / supper (evening meal)",
      "en-gb": "supper / evening dinner",
      "en-ca": "supper / dinner (evening meal)",
      "de": "Abendessen",
      "fr": "dîner (repas du soir)",
      "fr-ca": "souper (repas du soir)",
      "la": "cena (epulae vespertinae)",
      "cs": "večeře"
    },
    "exampleValdauran": "El sopàr familhàld ès prèst a la cozina a dètz-e-uèit oras.",
    "examples": {
      "en-us": "Family dinner is ready in the kitchen at 6:00 PM.",
      "en-gb": "Family supper is ready in the kitchen at 18:00.",
      "en-ca": "Family supper is ready in the kitchen at 6:00 PM.",
      "de": "Das gemeinsame Abendessen steht um achtzehn Uhr in der Küche bereit.",
      "fr": "Le dîner familial est prêt à la cuisine à dix-huit heures.",
      "fr-ca": "Le souper en famille est prêt dans la cuisine à dix-huit heures.",
      "la": "Cena familiaris hora octava decima in culina parata est.",
      "cs": "Rodinná večeře je v kuchyni připravena v osmnáct hodin."
    }
  },
  {
    "id": "weekend",
    "cat": "meals",
    "valdauran": "Fin de setmana",
    "phonetic": "FEEN deh seht-MAH-nah",
    "pos": "n.f.",
    "latin": "Finis Septimanae (R1)",
    "meanings": {
      "en-us": "weekend",
      "en-gb": "weekend",
      "en-ca": "weekend",
      "de": "Wochenende",
      "fr": "week-end / fin de semaine",
      "fr-ca": "fin de semaine (jamais « le week-end » chez Grand-maman !)",
      "la": "exitus hebdomadis (dies Saturni et Solis)",
      "cs": "víkend / konec týdne"
    },
    "exampleValdauran": "En fin de setmana, l’autobùs C1 circula fins a una ora quaranta-cinc.",
    "examples": {
      "en-us": "On weekends, the C1 shuttle bus runs until 1:45 AM.",
      "en-gb": "At the weekend, Bus C1 runs until 01:45.",
      "en-ca": "On weekends, the C1 bus runs until 1:45 AM.",
      "de": "Am Wochenende fährt die Buslinie C1 bis 01:45 Uhr.",
      "fr": "Le week-end, l’autobus C1 circule jusqu’à 01 h 45.",
      "fr-ca": "En fin de semaine, l’autobus C1 roule jusqu’à 1 h 45.",
      "la": "Exitu hebdomadis autoraeda C1 usque ad horam 01:45 currit.",
      "cs": "O víkendu jezdí kyvadlový autobus C1 až do 1:45 ráno."
    }
  },
  {
    "id": "autumn",
    "cat": "meals",
    "valdauran": "Autòn",
    "phonetic": "ow-TÒN",
    "pos": "n.m.",
    "latin": "Autumnus (R1 + R6)",
    "meanings": {
      "en-us": "fall / autumn",
      "en-gb": "autumn",
      "en-ca": "fall / autumn",
      "de": "Herbst",
      "fr": "automne",
      "fr-ca": "automne",
      "la": "autumnus",
      "cs": "podzim"
    },
    "exampleValdauran": "En autòn, els bòscs d’avèts dauran tota la vald.",
    "examples": {
      "en-us": "In the fall, the larch woods turn the whole valley gold.",
      "en-gb": "In autumn, the larch woods turn the whole valley golden.",
      "en-ca": "In the fall, the larch forests turn the whole valley gold.",
      "de": "Im Herbst färben die Lärchenwälder das ganze Tal golden.",
      "fr": "En automne, les mélèzes dorent toute la vallée.",
      "fr-ca": "À l’automne, les forêts de mélèzes dorent toute la vallée.",
      "la": "Autumno silvae laricum totam vallem colore aureo vestiunt.",
      "cs": "Na podzim zbarví modřínové lesy celé údolí dozlatova."
    }
  },
  {
    "id": "monday",
    "cat": "meals",
    "valdauran": "Diluns",
    "phonetic": "dee-LOONS",
    "pos": "n.m.",
    "latin": "Dies Lunae (R1)",
    "meanings": {
      "en-us": "Monday",
      "en-gb": "Monday",
      "en-ca": "Monday",
      "de": "Montag",
      "fr": "lundi",
      "fr-ca": "lundi",
      "la": "dies Lunae",
      "cs": "pondělí"
    },
    "exampleValdauran": "El primièr diluns del mes ès el Diluns Sensa Barreras.",
    "examples": {
      "en-us": "The first Monday of the month is Barrier-Free Sensory Monday.",
      "en-gb": "The first Monday of the month is Barrier-Free Monday.",
      "en-ca": "The first Monday of the month is Barrier-Free Sensory Monday.",
      "de": "Der erste Montag im Monat ist der Barrierefreie Montag.",
      "fr": "Le premier lundi du mois est le Lundi sans barrières.",
      "fr-ca": "Le premier lundi du mois, c’est le Lundi sans barrières.",
      "la": "Primus dies Lunae cuiusque mensis est Dies Lunae Sine Clathris.",
      "cs": "První pondělí v měsíci je Bezbariérové klidné pondělí."
    }
  },
  {
    "id": "numbers-1-10",
    "cat": "meals",
    "valdauran": "Un, dos, tres, quatre, cinc, sièis, sèt, uèit, nòu, dètz",
    "phonetic": "OON, DOHS, TREHS, KWAH-treh, SEENK, SYÈYS, SÈT, WÈYT, NÒW, DÈTS",
    "pos": "num.",
    "latin": "Unus..Decem (R1 + R3 + R4)",
    "meanings": {
      "en-us": "One, two, three, four, five, six, seven, eight, nine, ten",
      "en-gb": "One, two, three, four, five, six, seven, eight, nine, ten",
      "en-ca": "One, two, three, four, five, six, seven, eight, nine, ten",
      "de": "Eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn",
      "fr": "Un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix",
      "fr-ca": "Un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix",
      "la": "Unus, duo, tres, quattuor, quinque, sex, septem, octo, novem, decem",
      "cs": "jedna, dva, tři, čtyři, pět, šest, sedm, osm, devět, deset"
    },
    "exampleValdauran": "Quaranta-sièis lanternas scuras e quaranta-dos còfres romans.",
    "examples": {
      "en-us": "Forty-six darkened lanterns and forty-two Roman chests.",
      "en-gb": "Forty-six darkened lanterns and forty-two Roman chests.",
      "en-ca": "Forty-six darkened lanterns and forty-two Roman chests.",
      "de": "Sechsundvierzig verdunkelte Laternen und zweiundvierzig römische Truhen.",
      "fr": "Quarante-six lanternes éteintes et quarante-deux coffres romains.",
      "fr-ca": "Quarante-six lanternes éteintes pis quarante-deux coffres romains.",
      "la": "Quadraginta sex lucernae obscuratae et quadraginta duae arcae Romanae.",
      "cs": "Šestačtyřicet zhasnutých luceren a dvaačtyřicet římských truhel."
    }
  },
  {
    "id": "family",
    "cat": "family",
    "valdauran": "Familha",
    "phonetic": "fah-MEE-lyah",
    "pos": "n.f.",
    "latin": "Familia",
    "meanings": {
      "en-us": "family / united household",
      "en-gb": "family / household",
      "en-ca": "family / household",
      "de": "Familie / Hausgemeinschaft",
      "fr": "famille / maisonnée",
      "fr-ca": "famille / maisonnée",
      "la": "familia / domus coniuncta",
      "cs": "rodina / společná domácnost"
    },
    "exampleValdauran": "Quatòrze personas, doas maisons, una sola familha.",
    "examples": {
      "en-us": "Fourteen people, two houses, one single family.",
      "en-gb": "Fourteen people, two houses, one single family.",
      "en-ca": "Fourteen people, two houses, one single family.",
      "de": "Vierzehn Menschen, zwei Häuser, eine einzige Familie.",
      "fr": "Quatorze personnes, deux maisons, une seule famille.",
      "fr-ca": "Quatorze personnes, deux maisons, une seule famille.",
      "la": "Quattuordecim homines, duae domus, una familia.",
      "cs": "Čtrnáct lidí, dva domy, jedna jediná rodina."
    }
  },
  {
    "id": "grandmother",
    "cat": "family",
    "valdauran": "Grand-màire",
    "phonetic": "grahnd-MÀY-reh",
    "pos": "n.f.",
    "latin": "Grandis Mater (R1 + R3)",
    "meanings": {
      "en-us": "grandmother / grandma",
      "en-gb": "grandmother / gran",
      "en-ca": "grandmother / Grand-maman",
      "de": "Großmutter / Oma",
      "fr": "grand-mère / mamie",
      "fr-ca": "grand-maman",
      "la": "avia",
      "cs": "babička"
    },
    "exampleValdauran": "Tots els uèit enfants apèlan Colette lor Grand-maman.",
    "examples": {
      "en-us": "All eight kids call Colette their Grand-maman.",
      "en-gb": "All eight children call Colette their Grand-maman.",
      "en-ca": "All eight kids call Colette their Grand-maman.",
      "de": "Alle acht Kinder nennen Colette ihre Grand-maman.",
      "fr": "Les huit enfants appellent Colette leur Grand-maman.",
      "fr-ca": "Les huit jeunes appellent tous Colette leur Grand-maman.",
      "la": "Omnes octo liberi Colettam aviam suam appellant.",
      "cs": "Všech osm dětí říká Colette babičko Grand-maman."
    }
  },
  {
    "id": "cousin",
    "cat": "family",
    "valdauran": "Cosìn / Cosina",
    "phonetic": "koh-ZÌN / koh-ZEE-nah",
    "pos": "n.",
    "latin": "Consobrinus (R1 + R6)",
    "meanings": {
      "en-us": "cousin (male / female)",
      "en-gb": "cousin (male / female)",
      "en-ca": "cousin (male / female)",
      "de": "Cousin / Cousine",
      "fr": "cousin / cousine",
      "fr-ca": "cousin / cousine",
      "la": "consobrinus / consobrina (vel patruelis)",
      "cs": "bratranec / sestřenice"
    },
    "exampleValdauran": "Las tres cosinas de Benedìt velhan sus el cada dzòrn.",
    "examples": {
      "en-us": "Benedìt’s three female cousins look out for him every single day.",
      "en-gb": "Benedìt’s three female cousins look after him every day.",
      "en-ca": "Benedìt’s three female cousins watch out for him every day.",
      "de": "Benedìts drei Cousinen stehen ihm jeden Tag zur Seite.",
      "fr": "Les trois cousines de Benedìt veillent sur lui chaque jour.",
      "fr-ca": "Les trois cousines à Benedìt veillent sur lui chaque jour.",
      "la": "Tres consobrinae Benedicti cotidie eum custodiunt.",
      "cs": "Tři Benedìtovy sestřenice nad ním bdí každý den."
    }
  },
  {
    "id": "uncle",
    "cat": "family",
    "valdauran": "Oncle",
    "phonetic": "OHN-kleh",
    "pos": "n.m.",
    "latin": "Avunculus (R1)",
    "meanings": {
      "en-us": "uncle",
      "en-gb": "uncle",
      "en-ca": "uncle",
      "de": "Onkel",
      "fr": "oncle",
      "fr-ca": "mononcle / oncle",
      "la": "avunculus (frater matris) / patruus (frater patris)",
      "cs": "strýc"
    },
    "exampleValdauran": "Els tres oncles agìsson conjuntamènt e solidariamènt.",
    "examples": {
      "en-us": "The three uncles act jointly and severally as guardians.",
      "en-gb": "The three uncles act jointly and severally as guardians.",
      "en-ca": "The three uncles act jointly and severally as guardians.",
      "de": "Die drei Onkel handeln gemeinsam und einzeln als Vormünder.",
      "fr": "Les trois oncles agissent conjointement et solidairement.",
      "fr-ca": "Les trois oncles agissent conjointement et solidairement.",
      "la": "Tres avunculi coniunctim et in solidum tutelam gerunt.",
      "cs": "Tři strýcové jednají společně a nerozdílně jako opatrovníci."
    }
  },
  {
    "id": "sweater",
    "cat": "family",
    "valdauran": "Tricòt de lana",
    "phonetic": "tree-KÒT deh LAH-nah",
    "pos": "n.m.",
    "latin": "Tricotum Lanae (R1 + R6)",
    "meanings": {
      "en-us": "sweater / pullover",
      "en-gb": "jumper / woollen pullover",
      "en-ca": "sweater",
      "de": "Wollpullover",
      "fr": "pull / tricot de laine",
      "fr-ca": "chandail de laine (le mot que Mme Garnier encerclait en rouge !)",
      "la": "tunica lanea densa",
      "cs": "vlněný svetr"
    },
    "exampleValdauran": "Pòrta un tricòt de lana cauda sus la terrassa del castèld.",
    "examples": {
      "en-us": "Wear a warm wool sweater out on the castle terrace.",
      "en-gb": "Wear a warm woollen jumper out on the castle terrace.",
      "en-ca": "Wear a warm wool sweater out on the castle terrace.",
      "de": "Trag auf der Burgterrasse einen warmen Wollpullover.",
      "fr": "Porte un pull de laine bien chaud sur la terrasse du château.",
      "fr-ca": "Mets un chandail de laine chaud sur la terrasse du château.",
      "la": "Indue tunicam laneam calidam in solario castelli.",
      "cs": "Na hradní terase si oblékni teplý vlněný svetr."
    }
  },
  {
    "id": "apartment-residence",
    "cat": "family",
    "valdauran": "Residéncia familhàlda",
    "phonetic": "reh-zee-DEHN-syah fah-mee-LYÀL-dah",
    "pos": "n.f.",
    "latin": "Residentia Familialis (R2 + R6)",
    "meanings": {
      "en-us": "family residence / four-story apartment wing",
      "en-gb": "family residence / four-storey living quarters",
      "en-ca": "family residence / four-storey home",
      "de": "Familienwohnhaus (viergeschossiger Kalksteinbau)",
      "fr": "résidence familiale (à quatre niveaux)",
      "fr-ca": "résidence familiale (à quatre étages en pierre)",
      "la": "domus familiaris (quattuor tabulatorum ex lapide)",
      "cs": "rodinná rezidence / čtyřpodlažní obytné křídlo"
    },
    "exampleValdauran": "La residéncia familhàlda a dos sossòls religàlds al castèld.",
    "examples": {
      "en-us": "The family residence has two basement levels linked straight to the castle.",
      "en-gb": "The family residence has two basement storeys linked straight to the castle.",
      "en-ca": "The family residence has two basement levels connected right to the castle.",
      "de": "Das Familienwohnhaus besitzt zwei direkt mit der Burg verbundene Untergeschosse.",
      "fr": "La résidence familiale compte deux sous-sols reliés directement au château.",
      "fr-ca": "La résidence familiale a deux sous-sols reliés direct au château.",
      "la": "Domus familiaris duo tabulata subterranea cum castello coniuncta habet.",
      "cs": "Rodinná rezidence má dvě suterénní podlaží propojená přímo s hradem."
    }
  },
  {
    "id": "elevator-lift",
    "cat": "transit",
    "valdauran": "Ascensuor",
    "phonetic": "ah-sehn-SWOR",
    "pos": "n.m.",
    "latin": "Ascensorem (R1 + R4)",
    "meanings": {
      "en-us": "elevator",
      "en-gb": "lift (passenger lift)",
      "en-ca": "elevator",
      "de": "Aufzug / Fahrstuhl",
      "fr": "ascenseur",
      "fr-ca": "ascenseur",
      "la": "pegma scansorium (machina elevatoria)",
      "cs": "výtah (bezbariérová zdviž)"
    },
    "exampleValdauran": "L’ascensuor d’alumini puja dètz-e-uèit mètres sensa tocàr la piera.",
    "examples": {
      "en-us": "The aluminum elevator rises 18 meters without touching the medieval stone.",
      "en-gb": "The aluminium lift rises 18 metres without touching the medieval stonework.",
      "en-ca": "The aluminum elevator rises 18 metres without touching the medieval stone.",
      "de": "Der Aluminiumaufzug steigt 18 Meter empor, ohne den mittelalterlichen Stein zu berühren.",
      "fr": "L’ascenseur en aluminium monte de 18 mètres sans toucher la pierre médiévale.",
      "fr-ca": "L’ascenseur en aluminium monte de 18 mètres sans toucher une seule pierre.",
      "la": "Pegma scansorium octodecim metra surgit nullo saxo mediaevali perforato.",
      "cs": "Hliníkový výtah stoupá osmnáct metrů, aniž by se dotkl středověkého zdiva."
    }
  },
  {
    "id": "train-station",
    "cat": "transit",
    "valdauran": "Gara / Estaziòn",
    "phonetic": "GAH-rah / eh-stah-ZYÒN",
    "pos": "n.f.",
    "latin": "Statio (R1 + R5 + R6)",
    "meanings": {
      "en-us": "train station / rail depot",
      "en-gb": "railway station",
      "en-ca": "train station",
      "de": "Bahnhof",
      "fr": "gare ferroviaire",
      "fr-ca": "gare de train",
      "la": "statio ferriviaria",
      "cs": "nádraží / železniční stanice"
    },
    "exampleValdauran": "Gara de Pieralta-Vald ès a sièis minùts del castèld en autobùs C1.",
    "examples": {
      "en-us": "Pieralta-Vald Station is six minutes from the castle on the C1 shuttle bus.",
      "en-gb": "Pieralta-Vald railway station is six minutes from the castle by C1 bus.",
      "en-ca": "Pieralta-Vald Station is six minutes from the castle on the C1 bus.",
      "de": "Der Bahnhof Pieralta-Vald liegt sechs Busminuten mit der Linie C1 von der Burg entfernt.",
      "fr": "La gare de Pieralta-Vald est à six minutes du château par l’autobus C1.",
      "fr-ca": "La gare de Pieralta-Vald est à six minutes du château avec l’autobus C1.",
      "la": "Statio Pieralta-Vald sex minutis ab arce autoraeda C1 distat.",
      "cs": "Nádraží Pieralta-Vald leží šest minut od hradu kyvadlovým autobusem C1."
    }
  },
  {
    "id": "subway-metro",
    "cat": "transit",
    "valdauran": "Metrò",
    "phonetic": "meh-TRÒ",
    "pos": "n.m.",
    "latin": "Via Metropolitana (R1 + R6)",
    "meanings": {
      "en-us": "subway / metro train",
      "en-gb": "underground / metro",
      "en-ca": "subway / metro",
      "de": "U-Bahn (Metrò M1 / M2)",
      "fr": "métro automatique",
      "fr-ca": "métro",
      "la": "ferrivia subterranea urbana (Metrò)",
      "cs": "metro / podzemní dráha"
    },
    "exampleValdauran": "El Metrò M1 mena a l’Universitàld Nacionàld en cinc minùts.",
    "examples": {
      "en-us": "Subway Line M1 reaches the National University in five minutes.",
      "en-gb": "Metrò Line M1 reaches the National University in five minutes.",
      "en-ca": "Metrò Line M1 reaches the National University in five minutes.",
      "de": "Die U-Bahn-Linie M1 erreicht die Nationale Universität in fünf Minuten.",
      "fr": "Le Metrò M1 rejoint l’Université nationale en cinq minutes.",
      "fr-ca": "Le Metrò M1 amène à l’Université nationale en cinq minutes.",
      "la": "Ferrivia subterranea M1 quinque minutis ad Universitatem Nationalem pervenit.",
      "cs": "Linka metra M1 dojede k Národní univerzitě za pět minut."
    }
  },
  {
    "id": "fare-free",
    "cat": "transit",
    "valdauran": "Gratuìt (sensa bilhèt)",
    "phonetic": "grah-TWÌT",
    "pos": "adj.",
    "latin": "Gratuitus (R1 + R6)",
    "meanings": {
      "en-us": "fare-free / free of charge (zero ticket gates)",
      "en-gb": "fare-free / complimentary (zero ticket barriers)",
      "en-ca": "fare-free / no fare required",
      "de": "fahrscheinfrei / kostenlos (ohne Drehkreuze)",
      "fr": "gratuit / libre accès sans portillons",
      "fr-ca": "gratuit / passage gratuit sans tourniquets",
      "la": "gratuitus / sine pretio et sine clathris",
      "cs": "bezplatný / jízdné zdarma (bez turniketů)"
    },
    "exampleValdauran": "Tot el malhùm TPV ès cent per cent gratuìt cada dzòrn.",
    "examples": {
      "en-us": "The entire TPV transit network is 100% fare-free every single day.",
      "en-gb": "The entire TPV public transport network is 100% fare-free every day.",
      "en-ca": "The entire TPV transit system is 100% fare-free every day.",
      "de": "Das gesamte TPV-Verkehrsnetz ist an jedem Tag zu 100 % fahrscheinfrei.",
      "fr": "Tout le réseau TPV est cent pour cent gratuit chaque jour.",
      "fr-ca": "Tout le réseau TPV est cent pour cent gratuit à tous les jours.",
      "la": "Omnis cursus publicus TPV singulis diebus omnino gratuitus patet.",
      "cs": "Celá dopravní síť TPV je každý den stoprocentně zdarma."
    }
  },
  {
    "id": "parking-lot",
    "cat": "transit",
    "valdauran": "Parcatge de dissuasiòn",
    "phonetic": "pahr-KAH-djeh deh dee-swah-ZYÒN",
    "pos": "n.m.",
    "latin": "Parcus Dissuasionis (R1 + R6)",
    "meanings": {
      "en-us": "remote tourist parking lot (€25 car tariff)",
      "en-gb": "remote tourist car park (€25 vehicle tariff)",
      "en-ca": "remote tourist parking lot / parkade (€25 fee)",
      "de": "gebührenpflichtiger Außenparkplatz (25 € Schutzgebühr)",
      "fr": "parking de dissuasion en vallée (tarif 25 €)",
      "fr-ca": "stationnement éloigné en vallée (tarif dissuasif de 25 €)",
      "la": "area stationis vehiculorum in valle (€25 portorium)",
      "cs": "záchytné parkoviště v údolí (poplatek 25 € za auto)"
    },
    "exampleValdauran": "Laissàtz l’auto: el parcatge còsta vint-e-cinc èuros, mas el tren ès gratuìt.",
    "examples": {
      "en-us": "Leave the car behind: the parking lot costs €25, while the train is free.",
      "en-gb": "Leave the car behind: the car park costs €25, whereas the train is free.",
      "en-ca": "Leave the car behind: the parking lot costs €25, while the train is free.",
      "de": "Lassen Sie das Auto stehen: Der Parkplatz kostet 25 €, die Bahn ist kostenlos.",
      "fr": "Laissez la voiture : le parking coûte 25 €, alors que le train est gratuit.",
      "fr-ca": "Laissez l’char : le stationnement coûte 25 €, tandis que l’train est gratuit.",
      "la": "Relinque autocinetum: statio €25 constat, tramen vero gratuitum est.",
      "cs": "Nechte auto doma: parkoviště stojí 25 €, zatímco vlak je zdarma."
    }
  },
  {
    "id": "freight-truck",
    "cat": "transit",
    "valdauran": "Camiòn de mercaderias",
    "phonetic": "kah-MYÒN deh mehr-kah-deh-REE-ahs",
    "pos": "n.m.",
    "latin": "Carrus Mercatorius (R1 + R6)",
    "meanings": {
      "en-us": "semi-truck / freight truck (TIR)",
      "en-gb": "heavy goods lorry (TIR)",
      "en-ca": "transport truck / semi-trailer (TIR)",
      "de": "Fernlastzug / Lkw (TIR)",
      "fr": "poids lourd / camion de fret (TIR)",
      "fr-ca": "gros camion lourd / semi-remorque (TIR)",
      "la": "carrus onerarius magnus (TIR)",
      "cs": "nákladní kamion (TIR)"
    },
    "exampleValdauran": "Tres camiòns TIR activèron els portàlds de radiaciòn el vint-e-sèt d’abrìld.",
    "examples": {
      "en-us": "Three TIR semi-trucks tripped the radiation portals on April 27, 1986.",
      "en-gb": "Three TIR lorries triggered the radiation portals on 27 April 1986.",
      "en-ca": "Three TIR transport trucks tripped the radiation portals on April 27, 1986.",
      "de": "Drei TIR-Lastzüge lösten am 27. April 1986 die Strahlungsmessportale aus.",
      "fr": "Trois poids lourds TIR ont déclenché les portiques de radiation le 27 avril 1986.",
      "fr-ca": "Trois gros camions TIR ont fait sonner les portiques de radiation le 27 avril 1986.",
      "la": "Tres carri onerarii TIR die XXVII mensis Aprilis portas radiationis excitaverunt.",
      "cs": "Tři kamiony TIR spustily 27. dubna 1986 radiační brány na přechodu."
    }
  },
  {
    "id": "queue-line",
    "cat": "transit",
    "valdauran": "Fila d’espèra",
    "phonetic": "FEE-lah deh-SPÈ-rah",
    "pos": "n.f.",
    "latin": "Fila Sperare",
    "meanings": {
      "en-us": "waiting line",
      "en-gb": "queue",
      "en-ca": "lineup",
      "de": "Warteschlange",
      "fr": "file d’attente",
      "fr-ca": "file d’attente / ligne",
      "la": "ordo exspectantium",
      "cs": "fronta / čekací řada"
    },
    "exampleValdauran": "Sensa torniquèts, i a zèro fila d’espèra a Puont-Aurel Central.",
    "examples": {
      "en-us": "With no fare turnstiles, there is zero waiting line at Puont-Aurel Central.",
      "en-gb": "With no ticket barriers, there is zero queue at Puont-Aurel Central.",
      "en-ca": "With no faregates, there is zero lineup at Puont-Aurel Central.",
      "de": "Ohne Drehkreuze gibt es in Puont-Aurel Central keinerlei Warteschlange.",
      "fr": "Sans portillons, il n’y a aucune file d’attente à Puont-Aurel Central.",
      "fr-ca": "Sans tourniquets, y’a aucune file d’attente à Puont-Aurel Central.",
      "la": "Nullis clathris oppositis, nullus ordo exspectantium apud Puont-Aurel Central stat.",
      "cs": "Díky absenci turniketů není na hlavním nádraží Puont-Aurel žádná fronta."
    }
  },
  {
    "id": "level-platform",
    "cat": "transit",
    "valdauran": "Quai a nivèld",
    "phonetic": "KWAY ah nee-VÈLD",
    "pos": "n.m.",
    "latin": "Nivellus (R1 + R2 + R6)",
    "meanings": {
      "en-us": "level-boarding train platform (zero step)",
      "en-gb": "step-free level railway platform (550 mm)",
      "en-ca": "level-boarding platform (550 mm)",
      "de": "stufenfreier Niederflurbahnsteig (550 mm)",
      "fr": "quai de plain-pied sans marche (550 mm)",
      "fr-ca": "quai à niveau sans aucune marche (550 mm)",
      "la": "crepido aequata sine gradibus (550 mm)",
      "cs": "bezbariérové nástupiště v úrovni podlahy vozu"
    },
    "exampleValdauran": "Dos fautuèlhs rodants entran costàld a costàld pel quai a nivèld.",
    "examples": {
      "en-us": "Two wheelchairs roll in side by side from the level platform.",
      "en-gb": "Two wheelchairs glide aboard side by side across the level platform.",
      "en-ca": "Two wheelchairs roll aboard side by side from the level platform.",
      "de": "Zwei Rollstühle rollen nebeneinander stufenlos vom Bahnsteig in den Zug.",
      "fr": "Deux fauteuils roulants montent côte à côte depuis le quai de plain-pied.",
      "fr-ca": "Deux fauteuils roulants embarquent côte à côte direct du quai à niveau.",
      "la": "Duae sellae rotatae pariter per crepidinem aequatam intrant.",
      "cs": "Dva invalidní vozíky vjíždějí bok po boku z úrovňového nástupiště."
    }
  },
  {
    "id": "castle",
    "cat": "castle",
    "valdauran": "Castèld",
    "phonetic": "kah-STÈLD",
    "pos": "n.m.",
    "latin": "Castellum (R1 + R2 + R6)",
    "meanings": {
      "en-us": "castle / medieval fortress",
      "en-gb": "castle / fortress",
      "en-ca": "castle / fortress",
      "de": "Burg / Festung",
      "fr": "château fort / forteresse",
      "fr-ca": "château fort / forteresse",
      "la": "castellum / arx munita",
      "cs": "hrad / středověká pevnost"
    },
    "exampleValdauran": "Castèld de Pieralta ès el castèld mièlhs conservàld d’Euròpa.",
    "examples": {
      "en-us": "Castèld de Pieralta is the best-preserved castle in Europe.",
      "en-gb": "Castèld de Pieralta is the best-preserved medieval castle in Europe.",
      "en-ca": "Castèld de Pieralta is the best-preserved castle in Europe.",
      "de": "Castèld de Pieralta ist die am besten erhaltene Burg Europas.",
      "fr": "Castèld de Pieralta est le château le mieux préservé d’Europe.",
      "fr-ca": "Castèld de Pieralta est le château le mieux préservé d’Europe.",
      "la": "Castèld de Pieralta est castellum omnium in Europa integerrime servatum.",
      "cs": "Castèld de Pieralta je nejzachovalejší středověký hrad v Evropě."
    }
  },
  {
    "id": "main-gate",
    "cat": "castle",
    "valdauran": "Puorta Principàld",
    "phonetic": "PWOR-tah preen-see-PÀLD",
    "pos": "n.f.",
    "latin": "Porta Principalis (R1 + R2 + R4 + R6)",
    "meanings": {
      "en-us": "Main Barbican Gatehouse",
      "en-gb": "Principal Barbican Gatehouse",
      "en-ca": "Main Barbican Gatehouse",
      "de": "Haupttor (Westliche Barbakane)",
      "fr": "Porte principale (Barbacane ouest)",
      "fr-ca": "Porte principale (Barbacane ouest)",
      "la": "Porta Principalis (Propugnaculum occidentale)",
      "cs": "Hlavní barbikánová brána"
    },
    "exampleValdauran": "L’autobùs C1 arriba davant Puorta Principàld a uèit oras trenta.",
    "examples": {
      "en-us": "The C1 bus arrives outside the Main Gatehouse starting at 8:30 AM.",
      "en-gb": "Bus C1 serves the Principal Gatehouse from 08:30.",
      "en-ca": "The C1 bus serves the Main Gatehouse starting at 8:30 AM.",
      "de": "Der Bus C1 hält ab 08:30 Uhr direkt vor der Puorta Principàld.",
      "fr": "L’autobus C1 dessert la Porte principale à partir de 08 h 30.",
      "fr-ca": "L’autobus C1 arrête devant la Porte principale à partir de 8 h 30.",
      "la": "Autoraeda C1 ab hora 08:30 ante Portam Principalem consistit.",
      "cs": "Autobus C1 přijíždí před Hlavní bránu od 8:30 ráno."
    }
  },
  {
    "id": "postern-gate",
    "cat": "castle",
    "valdauran": "Castèld Postèrna",
    "phonetic": "kah-STÈLD poh-STÈR-nah",
    "pos": "n.f.",
    "latin": "Castellum Posterula (R1 + R2 + R6)",
    "meanings": {
      "en-us": "Rear Orchard Postern Gate (residents & pre-08:30 staff stop)",
      "en-gb": "Rear Orchard Postern Gate (residents & staff stop)",
      "en-ca": "Rear Orchard Postern Gate (family & staff stop)",
      "de": "Hintere Obstgarten-Schlupfpforte (Bewohner- & Personalhalt)",
      "fr": "Poterne du verger (arrêt résidents & personnel avant 08 h 30)",
      "fr-ca": "Poterne du verger (arrêt de la famille pis des boulangers avant 8 h 30)",
      "la": "Postica Pomarii (statio domestica ante horam 08:30)",
      "cs": "Zadní sadová branka Postèrna"
    },
    "exampleValdauran": "Abans uèit oras trenta, la linia C1 s’arrèsta a Castèld Postèrna.",
    "examples": {
      "en-us": "Before 8:30 AM, Route C1 stops at the rear orchard Postern Gate.",
      "en-gb": "Before 08:30, Route C1 calls at the rear orchard Postern Gate.",
      "en-ca": "Before 8:30 AM, Route C1 stops at the rear Postern Gate.",
      "de": "Vor 08:30 Uhr hält die Linie C1 an der hinteren Castèld Postèrna.",
      "fr": "Avant 08 h 30, la ligne C1 dessert uniquement Castèld Postèrna.",
      "fr-ca": "Avant 8 h 30, la ligne C1 arrête juste à Castèld Postèrna.",
      "la": "Ante horam 08:30 linea C1 ad Posticam Castelli tantum consistit.",
      "cs": "Před 8:30 zastavuje linka C1 u zadní branky v hradním sadu."
    }
  },
  {
    "id": "high-keep",
    "cat": "castle",
    "valdauran": "Tor Granda",
    "phonetic": "TOR GRAHN-dah",
    "pos": "n.f.",
    "latin": "Turris Grandis (R1)",
    "meanings": {
      "en-us": "Great Keep / 11th-century Romanesque starter tower",
      "en-gb": "Great Keep / 11th-century Romanesque donjon",
      "en-ca": "Great Keep / 11th-century stone keep",
      "de": "Großer Bergfried (romanischer Hauptturm)",
      "fr": "Grand Donjon roman du XIe siècle",
      "fr-ca": "Grand Donjon roman du XIe siècle",
      "la": "Turris Magna (arx primaria saeculi XI)",
      "cs": "Velká hradní věž (románský donjon z 11. století)"
    },
    "exampleValdauran": "La Sala de las Cartas de 1274 se tròba al pè de Tor Granda.",
    "examples": {
      "en-us": "The 1274 Charter Hall sits on the ground floor of the Great Keep.",
      "en-gb": "The 1274 Charter Hall stands on the ground floor of the Great Keep.",
      "en-ca": "The 1274 Charter Hall is on the ground floor of the Great Keep.",
      "de": "Die Urkundenhalle von 1274 liegt im Erdgeschoss der Tor Granda.",
      "fr": "La Salle des Chartes de 1274 se situe au rez-de-chaussée de Tor Granda.",
      "fr-ca": "La Salle des Chartes de 1274 se trouve au rez-de-chaussée de Tor Granda.",
      "la": "Aula Chartarum anni MCCLXXIV in imo tabulato Turris Magnae sita est.",
      "cs": "Listinná síň z roku 1274 se nachází v přízemí Velké věže."
    }
  },
  {
    "id": "treasure-gallery",
    "cat": "castle",
    "valdauran": "La Galaria del Tesòr",
    "phonetic": "lah gah-lah-REE-ah dehl teh-ZÒR",
    "pos": "n.f.",
    "latin": "Galeria Thesauri (R1 + R6)",
    "meanings": {
      "en-us": "The Treasury Gallery (75-cm wheelchair-eye-level cases)",
      "en-gb": "The Treasury Gallery (75-cm seated-eye-level vitrines)",
      "en-ca": "The Treasury Gallery (75-cm seated-eye-level display cases)",
      "de": "Die Schatzkammer-Galerie (75-cm-Sitzaugenhöhe-Vitrinen)",
      "fr": "La Galerie du Trésor (vitrines inclinées à 75 cm)",
      "fr-ca": "La Galerie du Trésor (vitrines à 75 cm à hauteur de fauteuil)",
      "la": "Pinacotheca Thesauri (thecae vitreae 75 cm ad oculos sedentium)",
      "cs": "Klenotnice (vitríny ve výšce 75 cm pro sedící návštěvníky)"
    },
    "exampleValdauran": "Cada vitrina de La Galaria del Tesòr ès fixada a setanta-cinc centimètres.",
    "examples": {
      "en-us": "Every display case in the Treasury Gallery is set at 75 centimeters.",
      "en-gb": "Every vitrine in the Treasury Gallery is set at 75 centimetres.",
      "en-ca": "Every display case in the Treasury Gallery is set at 75 centimetres.",
      "de": "Jede Vitrine der Schatzkammer ist auf 75 Zentimeter Höhe ausgerichtet.",
      "fr": "Chaque vitrine de la Galerie du Trésor est placée à 75 centimètres.",
      "fr-ca": "Chaque vitrine d’la Galerie du Trésor est installée à 75 centimètres.",
      "la": "Quaeque theca vitrea in Pinacotheca Thesauri ad septuaginta quinque centimetra statuitur.",
      "cs": "Každá vitrína v Klenotnici je osazena ve výšce 75 centimetrů."
    }
  },
  {
    "id": "flashlight-torch",
    "cat": "castle",
    "valdauran": "Lanterna de man",
    "phonetic": "lahn-TEHR-nah deh MAHN",
    "pos": "n.f.",
    "latin": "Lanterna Manus (R1)",
    "meanings": {
      "en-us": "flashlight / inspection light",
      "en-gb": "hand torch / inspection lamp",
      "en-ca": "flashlight",
      "de": "Taschenlampe / Prüflampe",
      "fr": "lampe de poche",
      "fr-ca": "lampe de poche / flashlight",
      "la": "lucerna manualis",
      "cs": "kapesní svítilna / baterka"
    },
    "exampleValdauran": "Màster Caspar prèsta una lanterna de man per veire la piera romana.",
    "examples": {
      "en-us": "Master Caspar lends a flashlight to inspect the Roman stonework.",
      "en-gb": "Master Caspar lends a hand torch to inspect the Roman masonry.",
      "en-ca": "Master Caspar lends a flashlight to inspect the Roman stonework.",
      "de": "Meister Caspar reicht eine Taschenlampe, um das römische Mauerwerk zu prüfen.",
      "fr": "Maître Caspar prête une lampe de poche pour observer la pierre romaine.",
      "fr-ca": "Maître Caspar prête une lampe de poche pour regarder la pierre romaine.",
      "la": "Magister Caspar lucernam manualem commodat ad opus quadratum Romanum inspiciendum.",
      "cs": "Mistr Caspar půjčuje svítilnu k prohlídce římského kamenného zdiva."
    }
  },
  {
    "id": "stonemason",
    "cat": "castle",
    "valdauran": "Picapieras",
    "phonetic": "pee-kah-PYEH-rahs",
    "pos": "n.m.",
    "latin": "Pica-Petras (R4)",
    "meanings": {
      "en-us": "master stonemason",
      "en-gb": "master stonemason",
      "en-ca": "master stonemason",
      "de": "Steinmetzmeister",
      "fr": "maître tailleur de pierre",
      "fr-ca": "maître tailleur de pierre",
      "la": "faber lapidarius / magister structor",
      "cs": "mistr kameník"
    },
    "exampleValdauran": "Mateu Ròca èra picapieras, coma son rèire-nebòd Caspar.",
    "examples": {
      "en-us": "Mateu Ròca was a stonemason, just like his great-grandnephew Caspar.",
      "en-gb": "Mateu Ròca was a stonemason, just like his great-grandnephew Caspar.",
      "en-ca": "Mateu Ròca was a stonemason, just like his great-grandnephew Caspar.",
      "de": "Mateu Ròca war Steinmetz, genau wie sein Urgroßneffe Caspar.",
      "fr": "Mateu Ròca était tailleur de pierre, tout comme Caspar.",
      "fr-ca": "Mateu Ròca était tailleur de pierre, exactement comme Caspar.",
      "la": "Matthaeus Ròca faber lapidarius fuit, sicut Caspar pronepos eius.",
      "cs": "Mateu Ròca byl kameník, stejně jako jeho prasynovec Caspar."
    }
  },
  {
    "id": "republic",
    "cat": "civic",
    "valdauran": "Republica Constitucionàld",
    "phonetic": "reh-poo-BLEE-kah kohn-stee-too-syoh-NÀLD",
    "pos": "n.f.",
    "latin": "Respublica Constitutionalis (R1 + R2 + R6)",
    "meanings": {
      "en-us": "Constitutional Republic (since 1888)",
      "en-gb": "Constitutional Republic (since 1888)",
      "en-ca": "Constitutional Republic (since 1888)",
      "de": "Verfassungsrepublik (seit 1888)",
      "fr": "République constitutionnelle (depuis 1888)",
      "fr-ca": "République constitutionnelle (depuis 1888)",
      "la": "Res Publica Constitutionalis (ab anno MDCCCLXXXVIII)",
      "cs": "Ústavní republika (od roku 1888)"
    },
    "exampleValdauran": "Valdaura aboliguèt la monarquia e fondèt una Republica Constitucionàld en 1888.",
    "examples": {
      "en-us": "Valdaura abolished monarchy and founded a Constitutional Republic in 1888.",
      "en-gb": "Valdaura abolished monarchy and established a Constitutional Republic in 1888.",
      "en-ca": "Valdaura abolished monarchy and founded a Constitutional Republic in 1888.",
      "de": "Valdauren schaffte die Monarchie ab und gründete 1888 eine Verfassungsrepublik.",
      "fr": "La Valdaure a aboli la monarchie et fondé une République constitutionnelle en 1888.",
      "fr-ca": "La Valdaure a aboli la monarchie pis fondé une République constitutionnelle en 1888.",
      "la": "Valdaura regnum sustulit et Rem Publicam Constitutionalem anno MDCCCLXXXVIII condidit.",
      "cs": "Valdaura zrušila monarchii a roku 1888 založila Ústavní republiku."
    }
  },
  {
    "id": "human-dignity",
    "cat": "civic",
    "valdauran": "Dignitàld umana",
    "phonetic": "deeg-nee-TÀLD oo-MAH-nah",
    "pos": "n.f.",
    "latin": "Dignitas Humana (R1 + R2 + R6)",
    "meanings": {
      "en-us": "human dignity (Article 7 constitutional protection)",
      "en-gb": "human dignity (Article 7 constitutional guarantee)",
      "en-ca": "human dignity (Article 7 charter guarantee)",
      "de": "Menschenwürde (Verfassungsgarantie nach Artikel 7)",
      "fr": "dignité humaine (garantie par l’Article 7)",
      "fr-ca": "dignité humaine (protégée par l’Article 7 d’la Charte)",
      "la": "dignitas humana (Capite VII Constitutionis munita)",
      "cs": "lidská důstojnost (ústavní ochrana podle článku 7)"
    },
    "exampleValdauran": "L’Article Sèt protegìs la dignitàld umana sensa cap d’immunitàld.",
    "examples": {
      "en-us": "Article Seven protects human dignity with zero government immunity.",
      "en-gb": "Article Seven upholds human dignity with zero official immunity.",
      "en-ca": "Article Seven protects human dignity with zero sovereign immunity.",
      "de": "Artikel Sieben schützt die Menschenwürde ohne jede Amtsimmunität.",
      "fr": "L’Article Sept protège la dignité humaine sans aucune immunité d’État.",
      "fr-ca": "L’Article Sept protège la dignité humaine sans aucune immunité.",
      "la": "Caput Septimum dignitatem humanam sine ulla magistratuum immunitate tuetur.",
      "cs": "Článek sedm chrání lidskou důstojnost bez jakékoli úřední imunity."
    }
  },
  {
    "id": "count",
    "cat": "civic",
    "valdauran": "Cuont",
    "phonetic": "KWONT",
    "pos": "n.m.",
    "latin": "Comes / Comitem (R1 + R4)",
    "meanings": {
      "en-us": "Count (sole ceremonial sanctuary title in the Republic)",
      "en-gb": "Count (sole ceremonial civic title in the Republic)",
      "en-ca": "Count (sole ceremonial sanctuary title in the Republic)",
      "de": "Graf (einziger zeremonieller Zufluchtstitel der Republik)",
      "fr": "Comte (unique titre cérémoniel civique de la République)",
      "fr-ca": "Comte (seul titre cérémoniel gardé en remerciement au sanctuaire)",
      "la": "Comes (unicus titulus honorarius civilis Rei Publicae)",
      "cs": "hrabě (jediný čestný titul útočiště v Republice)"
    },
    "exampleValdauran": "Cuont Benedìt Pier de Valbrun garda la puorta del santuari.",
    "examples": {
      "en-us": "Count Benedìt Pier de Valbrun guards the sanctuary gate.",
      "en-gb": "Count Benedìt Pier de Valbrun keeps the sanctuary gate.",
      "en-ca": "Count Benedìt Pier de Valbrun guards the sanctuary gate.",
      "de": "Graf Benedìt Pier de Valbrun hütet das Tor der Zufluchtsburg.",
      "fr": "Le Comte Benedìt Pier de Valbrun veille sur la porte du sanctuaire.",
      "fr-ca": "Le Comte Benedìt Pier de Valbrun garde la porte du sanctuaire.",
      "la": "Comes Benedictus Petrus de Valbrun portam perfugii custodit.",
      "cs": "Hrabě Benedìt Pier de Valbrun střeží bránu útočiště."
    }
  },
  {
    "id": "escud-currency",
    "cat": "civic",
    "valdauran": "Escùd Valdauràn (₠)",
    "phonetic": "eh-SKÙD vahl-dow-RÀN",
    "pos": "n.m.",
    "latin": "Scutum Valdauranum (R1 + R5 + R6)",
    "meanings": {
      "en-us": "Valdauran Escùd (\"Shield\" — 1889–2001 pre-Euro currency)",
      "en-gb": "Valdauran Escùd (\"Shield\" — 1889–2001 pre-Euro currency)",
      "en-ca": "Valdauran Escùd (\"Shield\" — 1889–2001 pre-Euro currency)",
      "de": "Valdaurer Schild (₠ — Währung von 1889 bis 2001 vor dem Euro)",
      "fr": "Écu valdauran (₠ — monnaie nationale de 1889 à 2001 avant l’euro)",
      "fr-ca": "Écu valdauran (₠ — monnaie d’avant l’euro, de 1889 à 2001)",
      "la": "Scutum Valdauranum (₠ — moneta Rei Publicae 1889–2001 ante Euronem)",
      "cs": "valdaurský štít (Escùd, měna z let 1889–2001 před eurem)"
    },
    "exampleValdauran": "Cap persona viva figurava sus els bilhèts de l’Escùd Valdauràn.",
    "examples": {
      "en-us": "No living person ever appeared on Valdauran Escùd banknotes.",
      "en-gb": "No living person was ever depicted on Valdauran Escùd banknotes.",
      "en-ca": "No living person ever appeared on Valdauran Escùd banknotes.",
      "de": "Keine lebende Person durfte je auf Banknoten des Valdaurer Schilds abgebildet werden.",
      "fr": "Aucune personne vivante ne figurait sur les billets de l’Écu valdauran.",
      "fr-ca": "Aucune personne vivante avait l’droit d’être sur les billets d’Écu valdauran.",
      "la": "Nulla persona viva umquam in chartis Scuti Valdaurani depicta est.",
      "cs": "Na bankovkách valdaurského štítu se nikdy neobjevila žádná žijící osoba."
    }
  },
  {
    "id": "university-college",
    "cat": "civic",
    "valdauran": "Universitàld Nacionàld",
    "phonetic": "oo-nee-vehr-see-TÀLD nah-syoh-NÀLD",
    "pos": "n.f.",
    "latin": "Universitas Nationalis (R1 + R2 + R6)",
    "meanings": {
      "en-us": "National University / tuition-free public college (UNV)",
      "en-gb": "National University (tuition-free UNV)",
      "en-ca": "National University (tuition-free UNV)",
      "de": "Nationale Universität (gebührenfreie UNV)",
      "fr": "Université nationale (enseignement gratuit UNV)",
      "fr-ca": "Université nationale (études universitaires sans frais de scolarité)",
      "la": "Universitas Nationalis (academia publica gratuita UNV)",
      "cs": "Národní univerzita (bezplatná veřejná vysoká škola UNV)"
    },
    "exampleValdauran": "Els estudis a l’Universitàld Nacionàld sòn gratuìts.",
    "examples": {
      "en-us": "College tuition at the National University is completely free.",
      "en-gb": "University tuition at the National University is completely free.",
      "en-ca": "University tuition at the National University is completely free.",
      "de": "Das Studium an der Nationalen Universität ist vollständig gebührenfrei.",
      "fr": "Les études à l’Université nationale sont entièrement gratuites.",
      "fr-ca": "Les études à l’Université nationale coûtent zéro frais de scolarité.",
      "la": "Studia apud Universitatem Nationalem omnino gratuita sunt.",
      "cs": "Studium na Národní univerzitě je zcela osvobozeno od školného."
    }
  },
  {
    "id": "high-school",
    "cat": "civic",
    "valdauran": "Liceu Internacionàld",
    "phonetic": "lee-SEH-oo een-tehr-nah-syoh-NÀLD",
    "pos": "n.m.",
    "latin": "Lyceum Internationale (R1 + R2 + R6)",
    "meanings": {
      "en-us": "International High School (quadrilingual secondary school)",
      "en-gb": "International Secondary School / Lycée",
      "en-ca": "International High School (Grades 10–12 / IB)",
      "de": "Internationales Gymnasium (viersprachig)",
      "fr": "Lycée international quadrilingue",
      "fr-ca": "École secondaire / Lycée international quadrilingue",
      "la": "Lyceum Internationale (schola superior quattuor linguarum)",
      "cs": "Mezinárodní lyceum / gymnázium"
    },
    "exampleValdauran": "Maude pren el Metrò M1 fins al Liceu Internacionàld.",
    "examples": {
      "en-us": "Maude rides Subway Line M1 to the International High School.",
      "en-gb": "Maude takes Metrò Line M1 to the International Lycée.",
      "en-ca": "Maude rides Metrò Line M1 to the International High School.",
      "de": "Maude fährt mit der Metrò M1 bis zum Internationalen Gymnasium.",
      "fr": "Maude prend le Metrò M1 jusqu’au Lycée international.",
      "fr-ca": "Maude prend le Metrò M1 jusqu’au Lycée international.",
      "la": "Mauda ferrivia subterranea M1 ad Lyceum Internationale vehitur.",
      "cs": "Maude jezdí linkou metra M1 do Mezinárodního lycea."
    }
  },
  {
    "id": "hot-chocolate",
    "cat": "bakery",
    "valdauran": "Chocolàt caud",
    "phonetic": "choh-koh-LÀT KOWD",
    "pos": "n.m.",
    "latin": "Chocolatum Calidum (R1 + R6)",
    "meanings": {
      "en-us": "hot chocolate / hot cocoa",
      "en-gb": "hot chocolate",
      "en-ca": "hot chocolate",
      "de": "heiße Trinkschokolade",
      "fr": "chocolat chaud",
      "fr-ca": "chocolat chaud",
      "la": "potio chocolatae calidae",
      "cs": "horká čokoláda"
    },
    "exampleValdauran": "El Salon del Forn servìs chocolàt caud fresc cada matìn.",
    "examples": {
      "en-us": "The Bakehouse Tea Room serves fresh hot chocolate every morning.",
      "en-gb": "The Bakehouse Tea Room serves fresh hot chocolate every morning.",
      "en-ca": "The Bakehouse Tea Room serves fresh hot chocolate every morning.",
      "de": "Die Backstuben-Teestube serviert jeden Morgen frische Trinkschokolade.",
      "fr": "Le Salon du Fournil sert du chocolat chaud frais chaque matin.",
      "fr-ca": "Le Salon du Fournil sert du chocolat chaud frais chaque matin.",
      "la": " Oecus Pistrini potionem chocolatae calidae recentem omni mane praebet.",
      "cs": "Hradní pekárna podává každé ráno čerstvou horkou čokoládu."
    }
  },
  {
    "id": "spiced-cider",
    "cat": "bakery",
    "valdauran": "Cidre caud de poma sensa alcòl",
    "phonetic": "SEE-dreh KOWD deh POH-mah SEHN-sah ahl-KÒL",
    "pos": "n.m.",
    "latin": "Sicera Pomi Sine Alcohole (R1 + R6)",
    "meanings": {
      "en-us": "warm non-alcoholic spiced apple cider",
      "en-gb": "warm alcohol-free spiced apple juice / mulled cider",
      "en-ca": "warm non-alcoholic spiced apple cider",
      "de": "warmer alkoholfreier Gewürzapfelmost",
      "fr": "cidre doux chaud aux épices sans alcool",
      "fr-ca": "cidre de pomme chaud aux épices sans alcool",
      "la": "mustum malorum calidum aromatibus conditum sine temeto",
      "cs": "teplý nealkoholický kořeněný jablečný mošt"
    },
    "exampleValdauran": "El Diluns Sensa Barreras, servèm solamènt cidre caud sensa alcòl.",
    "examples": {
      "en-us": "On Barrier-Free Mondays, we serve strictly alcohol-free warm spiced cider.",
      "en-gb": "On Barrier-Free Mondays, we serve strictly alcohol-free warm spiced apple cider.",
      "en-ca": "On Barrier-Free Mondays, we serve strictly alcohol-free warm spiced cider.",
      "de": "An Barrierefreien Montagen schenken wir ausschließlich alkoholfreien Gewürzapfelmost aus.",
      "fr": "Lors des Lundis sans barrières, nous servons exclusivement du cidre chaud sans alcool.",
      "fr-ca": "Les Lundis sans barrières, on sert rien que du cidre chaud sans une goutte d’alcool.",
      "la": "Diebus Lunae Sine Clathris solum mustum malorum calidum sine temeto praebemus.",
      "cs": "O Bezbariérových pondělcích podáváme výhradně nealkoholický teplý mošt."
    }
  },
  {
    "id": "cookies-biscuits",
    "cat": "bakery",
    "valdauran": "Galetas del forn",
    "phonetic": "gah-LEH-tahs dehl FORN",
    "pos": "n.f.pl.",
    "latin": "Galetae Furni (R1)",
    "meanings": {
      "en-us": "freshly baked cookies / maple shortbreads",
      "en-gb": "freshly baked biscuits",
      "en-ca": "freshly baked cookies / maple galettes",
      "de": "ofenfrisches Gebäck / Kekse",
      "fr": "biscuits / galettes du fournil",
      "fr-ca": "galettes fraîchement sorties du four",
      "la": "crustula furni recentia",
      "cs": "čerstvé sušenky z pece / javorové pečivo"
    },
    "exampleValdauran": "Las galetas del forn e l’estrudèl de poma sòn cuèits a sièis oras.",
    "examples": {
      "en-us": "The bakery cookies and apple strudel are baked from scratch at 6:00 AM.",
      "en-gb": "The bakehouse biscuits and apple strudel are baked fresh at 06:00.",
      "en-ca": "The bakery galettes and apple strudel are baked fresh at 6:00 AM.",
      "de": "Das Backstubengebäck und der Apfelstrudel werden um sechs Uhr frisch gebacken.",
      "fr": "Les biscuits du fournil et le strudel aux pommes sont cuits à six heures.",
      "fr-ca": "Les galettes du fournil pis l’strudel aux pommes sont cuits frais à six heures.",
      "la": "Crustula furni et placenta malorum hora sexta matutina recens coquuntur.",
      "cs": "Sušenky a jablečný závin se v hradní peci pečou čerstvé od šesti ráno."
    }
  },
  {
    "id": "beverage-drink",
    "cat": "bakery",
    "valdauran": "Beure caud",
    "phonetic": "BEH-oo-reh KOWD",
    "pos": "n.m.",
    "latin": "Bibere Calidum (R1 + R5)",
    "meanings": {
      "en-us": "warm drink / hot beverage",
      "en-gb": "hot drink / warm beverage",
      "en-ca": "warm drink / hot beverage",
      "de": "Heißgetränk",
      "fr": "boisson chaude",
      "fr-ca": "breuvage chaud",
      "la": "potio calida",
      "cs": "teplý nápoj"
    },
    "exampleValdauran": "Cada visitàire del Diluns Sensa Barreras recèp un beure caud gratuìt.",
    "examples": {
      "en-us": "Every Barrier-Free Monday guest receives a complimentary warm drink.",
      "en-gb": "Every Barrier-Free Monday visitor receives a complimentary hot drink.",
      "en-ca": "Every Barrier-Free Monday guest receives a free warm beverage.",
      "de": "Jeder Gast am Barrierefreien Montag erhält ein kostenloses Heißgetränk.",
      "fr": "Chaque visiteur du Lundi sans barrières reçoit une boisson chaude offerte.",
      "fr-ca": "Chaque visiteur du Lundi sans barrières reçoit un breuvage chaud gratuit.",
      "la": "Quisque hospes Diei Lunae Sine Clathris potionem calidam gratuitam accipit.",
      "cs": "Každý host Bezbariérového pondělí dostává teplý nápoj zdarma."
    }
  },
  {
    "id": "restroom-washroom",
    "cat": "access",
    "valdauran": "Toaletas adaptadas",
    "phonetic": "twah-LEH-tahs ah-dahp-TAH-dahs",
    "pos": "n.f.pl.",
    "latin": "Adaptatas (R5)",
    "meanings": {
      "en-us": "accessible restroom / step-free bathroom",
      "en-gb": "accessible toilets / step-free loo",
      "en-ca": "accessible washroom",
      "de": "barrierefreie Toiletten / Sanitärraum",
      "fr": "toilettes accessibles sans marche",
      "fr-ca": "salle de bain / toilettes accessibles sans marche",
      "la": "latrinae sine gradibus aptatae",
      "cs": "bezbariérové toalety"
    },
    "exampleValdauran": "Las toaletas adaptadas an dos mètres d’espaci per viràr.",
    "examples": {
      "en-us": "The accessible restrooms have a full two-meter wheelchair turning circle.",
      "en-gb": "The accessible toilets feature a full two-metre wheelchair turning circle.",
      "en-ca": "The accessible washrooms feature a full two-metre wheelchair turning space.",
      "de": "Die barrierefreien Toiletten bieten zwei Meter Wendefläche für Rollstühle.",
      "fr": "Les toilettes accessibles offrent deux mètres d’aire de rotation.",
      "fr-ca": "La salle de bain accessible a deux mètres d’espace pour virer en fauteuil.",
      "la": "Latrinae aptatae spatium duorum metrorum sellae rotatae convertendae habent.",
      "cs": "Bezbariérové toalety mají dvoumetrový prostor pro otočení vozíku."
    }
  },
  {
    "id": "wheelchair",
    "cat": "access",
    "valdauran": "Fautuèlh rodant",
    "phonetic": "fow-TWÈLY roh-DAHNT",
    "pos": "n.m.",
    "latin": "Faldistolium Rotans (R1 + R5)",
    "meanings": {
      "en-us": "wheelchair",
      "en-gb": "wheelchair",
      "en-ca": "wheelchair",
      "de": "Rollstuhl",
      "fr": "fauteuil roulant",
      "fr-ca": "fauteuil roulant",
      "la": "sella rotata",
      "cs": "invalidní vozík"
    },
    "exampleValdauran": "En aquèst castèld, els fautuèlhs rodants pujan fins a la biblioteca.",
    "examples": {
      "en-us": "In this castle, wheelchairs ride all the way up to the Renaissance Library.",
      "en-gb": "In this castle, wheelchairs travel all the way up to the Renaissance Library.",
      "en-ca": "In this castle, wheelchairs ride right up to the Renaissance Library.",
      "de": "In dieser Burg fahren Rollstühle bis hinauf in die Renaissance-Bibliothek.",
      "fr": "Dans ce château, les fauteuils roulants montent jusqu’à la bibliothèque.",
      "fr-ca": "Dans c’te château-là, les fauteuils roulants montent jusqu’à la bibliothèque.",
      "la": "In hoc castello sellae rotatae usque ad ipsam bibliothecam ascendunt.",
      "cs": "Na tomto hradě vyjíždějí vozíky až nahoru do renesanční knihovny."
    }
  },
  {
    "id": "smoke-free",
    "cat": "access",
    "valdauran": "Fum interdìt (Aire Net)",
    "phonetic": "FOOM een-tehr-DÌT (AY-reh NEHT)",
    "pos": "phr.",
    "latin": "Fumus Interdictus (R1 + R3 + R6)",
    "meanings": {
      "en-us": "100% smoke-free (no smoking indoors or on castle grounds)",
      "en-gb": "100% smoke-free (strictly no smoking indoors or outdoors)",
      "en-ca": "100% smoke-free (strictly no tobacco smoke)",
      "de": "100 % rauchfrei (Rauchverbot im gesamten Innen- und Außenbereich)",
      "fr": "100 % sans tabac (interdiction de fumer partout)",
      "fr-ca": "100 % sans fumée (zéro tabac à l’intérieur comme dehors)",
      "la": "omnino sine fumo nicotiano (aer purus)",
      "cs": "100 % nekuřácký prostor (zákaz kouření uvnitř i v areálu)"
    },
    "exampleValdauran": "Per la Llei de l’Aire Net de setembre 2003, el fum ès interdìt pertòt.",
    "examples": {
      "en-us": "Under the September 2003 Clean Air Act, smoking is banned nationwide.",
      "en-gb": "Under the September 2003 Clean Air Act, smoking is prohibited nationwide.",
      "en-ca": "Under the September 2003 Clean Air Act, indoor public spaces are smoke-free nationwide.",
      "de": "Nach dem Gesetz über reine Luft vom September 2003 gilt landesweit Rauchverbot.",
      "fr": "Selon la Loi sur l’air pur de septembre 2003, il est interdit de fumer dans les lieux publics.",
      "fr-ca": "Depuis la Loi sur l’air pur de septembre 2003, la fumée est interdite dans tous les lieux publics.",
      "la": "Lege Aeris Puri mensis Septembris MMIII fumus nicotianus ubique interdicitur.",
      "cs": "Podle zákona o čistém ovzduší ze září 2003 je kouření zakázáno v celé zemi."
    }
  },
  {
    "id": "hospital",
    "cat": "access",
    "valdauran": "Ospitàld Nacionàld",
    "phonetic": "oh-spee-TÀLD nah-syoh-NÀLD",
    "pos": "n.m.",
    "latin": "Hospitalis Nationalis (R1 + R2 + R6)",
    "meanings": {
      "en-us": "National Hospital (universal €0-copay healthcare)",
      "en-gb": "National Hospital (universal free healthcare)",
      "en-ca": "National Hospital (universal public healthcare)",
      "de": "Nationalkrankenhaus (allgemeine gebührenfreie Gesundheitsversorgung)",
      "fr": "Hôpital national (couverture santé universelle à 0 €)",
      "fr-ca": "Hôpital national (soins universels sans aucuns frais)",
      "la": "Valetudinarium Nationale (medicina publica universalis gratuita)",
      "cs": "Národní nemocnice (všeobecná bezplatná zdravotní péče)"
    },
    "exampleValdauran": "L’Ospitàld Nacionàld ès a doas estaziòns sus la linia Metrò M2.",
    "examples": {
      "en-us": "The National Hospital is two stops down Subway Line M2.",
      "en-gb": "The National Hospital lies two stops along Metrò Line M2.",
      "en-ca": "The National Hospital is two stops along Metrò Line M2.",
      "de": "Das Nationalkrankenhaus liegt zwei Stationen entlang der Metrò M2.",
      "fr": "L’Hôpital national se trouve à deux stations sur la ligne Metrò M2.",
      "fr-ca": "L’Hôpital national est à deux stations sur la ligne Metrò M2.",
      "la": "Valetudinarium Nationale duabus stationibus in linea Metrò M2 distat.",
      "cs": "Národní nemocnice leží dvě zastávky po lince metra M2."
    }
  },
  {
    "id": "golden-star-wish",
    "cat": "access",
    "valdauran": "Fondaziòn Estèla d’Aur",
    "phonetic": "fohn-dah-ZYÒN eh-STÈ-lah DOWR",
    "pos": "n.prop.",
    "latin": "Fundatio Stellae Aureae (R1 + R6)",
    "meanings": {
      "en-us": "Golden Star Children’s Wish Foundation (Geneva)",
      "en-gb": "Golden Star Children’s Wish Foundation (Geneva)",
      "en-ca": "Golden Star Children’s Wish Foundation (Geneva)",
      "de": "Stiftung Goldstern (Genfer Kinderwunsch-Netzwerk)",
      "fr": "Fondation Étoile d’Or (voeux d’enfants malades, Genève)",
      "fr-ca": "Fondation Étoile d’Or (voeux d’enfants gravement malades, Genève)",
      "la": "Collegium Stellae Aureae (vota puerorum graviter aegrotantium, Genavae)",
      "cs": "Nadace Zlatá hvězda (ženevská síť dětských přání)"
    },
    "exampleValdauran": "Per un enfant de la Fondaziòn Estèla d’Aur, el castèld s’òbra cada dzòrn de l’an.",
    "examples": {
      "en-us": "For a Golden Star Foundation wish child, the castle opens 365 days a year.",
      "en-gb": "For a Golden Star Foundation wish child, the castle opens 365 days a year.",
      "en-ca": "For a Golden Star Foundation wish child, the castle opens 365 days a year.",
      "de": "Für ein Wunschkind der Stiftung Goldstern öffnet die Burg an allen 365 Tagen im Jahr.",
      "fr": "Pour un enfant de la Fondation Étoile d’Or, le château ouvre 365 jours par an.",
      "fr-ca": "Pour un enfant d’la Fondation Étoile d’Or, le château ouvre 365 jours par année.",
      "la": "Puero a Collegio Stellae Aureae commendato castellum omnibus anni diebus patet.",
      "cs": "Pro dítě z Nadace Zlatá hvězda se hrad otevírá 365 dní v roce."
    }
  },
  {
    "id": "pieralta-high-rock",
    "cat": "castle",
    "valdauran": "Pieralta",
    "phonetic": "pyeh-RAHL-tah",
    "pos": "n.prop.",
    "latin": "Petra Alta (R4)",
    "regionalNote": "Demonstrates Rule 4 short stressed E -> IE (Petra -> Piera) elided before Alta.",
    "meanings": {
      "en-us": "High Rock (70-meter limestone cliff seat of Castèld de Pieralta)",
      "en-gb": "High Rock (70-metre limestone spur of Castèld de Pieralta)",
      "en-ca": "High Rock (70-metre limestone cliff seat of Castèld de Pieralta)",
      "de": "Hoher Fels (70 Meter hoher Kalksteinsporn der Burg Pieralta)",
      "fr": "Haute-Pierre (éperon calcaire de 70 mètres du château)",
      "fr-ca": "Haute-Pierre (falaise calcaire de 70 mètres du château)",
      "cs": "Vysoká skála (sedmdesátimetrový vápencový ostroh hradu Pieralta)",
      "la": "Petra Alta (rupes calcarea septuaginta metrorum)"
    },
    "exampleValdauran": "Pieralta velha sus la vald dempuèi mai de sèt sègles.",
    "examples": {
      "en-us": "Pieralta has stood watch over the valley for more than seven centuries.",
      "en-gb": "Pieralta has kept watch over the valley for over seven centuries.",
      "en-ca": "Pieralta has stood watch over the valley for more than seven centuries.",
      "de": "Pieralta wacht seit über sieben Jahrhunderten über das Tal.",
      "fr": "Pieralta veille sur la vallée depuis plus de sept siècles.",
      "fr-ca": "Pieralta veille sur la vallée depuis plus de sept siècles.",
      "cs": "Pieralta bdí nad údolím již více než sedm století.",
      "la": "Petra Alta super vallem per septem saecula vigilat."
    }
  },
  {
    "id": "valdaura-golden-valley",
    "cat": "civic",
    "valdauran": "Valdaura",
    "phonetic": "vahl-DOW-rah",
    "pos": "n.prop.",
    "latin": "Vallis Aureliae (R2)",
    "regionalNote": "Latin geminate -LL- fortifies to Alpine -LD- (Vallis -> Vald) before Aura.",
    "meanings": {
      "en-us": "Golden Valley (Alpine Republic between eastern Bavaria and Czechia)",
      "en-gb": "Golden Valley (Alpine Republic between eastern Bavaria and Bohemia)",
      "en-ca": "Golden Valley (Alpine Republic between Bavaria and Czechia)",
      "de": "Goldenes Tal (Alpenrepublik Valdauren zwischen Bayern und Böhmen)",
      "fr": "Vallée d’Or (République alpine de Valdaure)",
      "fr-ca": "Vallée d’Or (République alpine de Valdaure)",
      "cs": "Zlaté údolí (Alpská republika Valdaura mezi Bavorskem a Čechami)",
      "la": "Vallis Aureliae (Res Publica Alpina inter Vindeliciam et Boiohaemum)"
    },
    "exampleValdauran": "La Republica de Valdaura compta cent quaranta mila ciutadàns.",
    "examples": {
      "en-us": "The Republic of Valdaura is home to 140,000 citizens.",
      "en-gb": "The Republic of Valdaura is home to 140,000 citizens.",
      "en-ca": "The Republic of Valdaura is home to 140,000 citizens.",
      "de": "Die Republik Valdauren zählt hundertvierzigtausend Bürgerinnen und Bürger.",
      "fr": "La République de Valdaure compte cent quarante mille citoyens.",
      "fr-ca": "La République de Valdaure compte cent quarante mille citoyens.",
      "cs": "Republika Valdaura má sto čtyřicet tisíc občanů.",
      "la": "Res Publica Vallis Aureliae centum quadraginta milia civium numerat."
    }
  },
  {
    "id": "puont-aurel-capital",
    "cat": "civic",
    "valdauran": "Puont-Aurel",
    "phonetic": "pwont ow-REHL",
    "pos": "n.prop.",
    "latin": "Pons Aurelii (R1 + R4)",
    "regionalNote": "Rule 4 breaks stressed short O into UO (Pont- -> Puont).",
    "meanings": {
      "en-us": "Bridge of Aurelius (national capital of Valdaura)",
      "en-gb": "Bridge of Aurelius (national capital of Valdaura)",
      "en-ca": "Bridge of Aurelius (national capital of Valdaura)",
      "de": "Aurelsbrücke (Landeshauptstadt Puont-Aurel)",
      "fr": "Pont-Aurel (capitale nationale de la République)",
      "fr-ca": "Pont-Aurel (capitale nationale de la République)",
      "cs": "Aureliův most (hlavní město Puont-Aurel)",
      "la": "Pons Aurelii (caput Rei Publicae Vallis Aureliae)"
    },
    "exampleValdauran": "El tren EuroExpress arriba dirècte a Puont-Aurel Central.",
    "examples": {
      "en-us": "The EuroExpress high-speed train arrives directly at Puont-Aurel Central.",
      "en-gb": "The EuroExpress train terminates directly at Puont-Aurel Central.",
      "en-ca": "The EuroExpress train arrives right at Puont-Aurel Central.",
      "de": "Der EuroExpress-Schnellzug fährt direkt in Puont-Aurel Central ein.",
      "fr": "Le train EuroExpress arrive directement à Puont-Aurel Central.",
      "fr-ca": "Le train EuroExpress arrive direct à Puont-Aurel Central.",
      "cs": "Rychlovlak EuroExpress přijíždí přímo na hlavní nádraží Puont-Aurel Central.",
      "la": "Tramen celerrimum recto cursu ad stationem Pontis Aurelii Centralem pervenit."
    }
  },
  {
    "id": "puorta-sempre-avierta",
    "cat": "castle",
    "valdauran": "Puorta sempre avièrta",
    "phonetic": "PWOR-tah SEHM-preh ah-VYÈR-tah",
    "pos": "phr.",
    "latin": "Porta Semper Aperta (R4 + R5 + R6)",
    "regionalNote": "Combines Rule 4 (O -> UO, E -> IE) with Rule 5 intervocalic -P- -> -V- (Aperta -> Avièrta).",
    "meanings": {
      "en-us": "The gate ever open (1274 sanctuary motto of Castèld de Pieralta)",
      "en-gb": "The gate ever open (1274 sanctuary motto of Castèld de Pieralta)",
      "en-ca": "The gate ever open (1274 sanctuary motto of Castèld de Pieralta)",
      "de": "Das Tor stets offen (Zufluchtswahlspruch von 1274)",
      "fr": "La porte toujours ouverte (devise du sanctuaire depuis 1274)",
      "fr-ca": "La porte toujours ouverte (devise du sanctuaire depuis 1274)",
      "cs": "Brána vždy otevřená (heslo útočiště z roku 1274)",
      "la": "Porta semper aperta (sententia sanctuarii anni MCCLXXIV)"
    },
    "exampleValdauran": "El sagèld de cera roja pòrta las paraulas « Puorta sempre avièrta ».",
    "examples": {
      "en-us": "The crimson beeswax seal bears the motto \"The gate ever open.\"",
      "en-gb": "The crimson beeswax seal carries the motto \"The gate ever open.\"",
      "en-ca": "The crimson beeswax seal carries the motto \"The gate ever open.\"",
      "de": "Das rote Wachssiegel trägt die Inschrift „Das Tor stets offen“.",
      "fr": "Le sceau de cire vermeille porte la devise « La porte toujours ouverte ».",
      "fr-ca": "Le sceau de cire rouge porte la devise « La porte toujours ouverte ».",
      "cs": "Červená vosková pečeť nese nápis „Brána vždy otevřená“.",
      "la": "Sigillum cerae rubrae verba « Porta semper aperta » exhibet."
    }
  },
  {
    "id": "puorta-orient-border",
    "cat": "transit",
    "valdauran": "Puorta d’Orient",
    "phonetic": "PWOR-tah doh-RYEHNT",
    "pos": "n.prop.",
    "latin": "Porta Orientis (R1 + R4)",
    "regionalNote": "Valdauran side of Checkpoint Delta facing Svatý Brod / Brod nad Lesy in Czechia.",
    "meanings": {
      "en-us": "Eastern Gate (Checkpoint Delta Cold War Museum & open Czech rail crossing)",
      "en-gb": "Eastern Gate (Checkpoint Delta Cold War Museum & open Czech rail crossing)",
      "en-ca": "Eastern Gate (Checkpoint Delta Cold War Museum & Czech rail crossing)",
      "de": "Osttor (Grenzdenkmal Checkpoint Delta am Übergang nach Böhmen)",
      "fr": "Porte d’Orient (musée frontalier Checkpoint Delta vers la Bohême)",
      "fr-ca": "Porte d’Orient (musée frontalier Checkpoint Delta vers la Tchéquie)",
      "cs": "Východní brána (hraniční památník Checkpoint Delta naproti Svatému Brodu)",
      "la": "Porta Orientis (limes historicus versus Bohemiam)"
    },
    "exampleValdauran": "El tren EuroRapid passa Puorta d’Orient a cent vint quilomètres per ora.",
    "examples": {
      "en-us": "The EuroRapid train glides past Puorta d’Orient at 120 km/h without stopping.",
      "en-gb": "The EuroRapid express glides through Puorta d’Orient at 120 km/h non-stop.",
      "en-ca": "The EuroRapid train glides past Puorta d’Orient at 120 km/h without stopping.",
      "de": "Der EuroRapid gleitet ohne Halt mit 120 km/h durch Puorta d’Orient.",
      "fr": "L’EuroRapid franchit Puorta d’Orient sans arrêt à 120 km/h.",
      "fr-ca": "L’EuroRapid traverse Puorta d’Orient sans arrêter à 120 km/h.",
      "cs": "Rychlík EuroRapid projíždí Východní branou bez zastavení rychlostí 120 km/h.",
      "la": "Tramen EuroRapid per Portam Orientis centum viginti chiliometris sine mora transit."
    }
  },
  {
    "id": "cap-persona-viva",
    "cat": "civic",
    "valdauran": "Cap Persona Viva",
    "phonetic": "KAHP pehr-SOH-nah VEE-vah",
    "pos": "phr.",
    "latin": "Caput / Nulla Persona Viva",
    "regionalNote": "1889 Coinage Act rule banning living rulers or politicians from Valdauran currency.",
    "meanings": {
      "en-us": "No Living Person (constitutional ban on ruler portraits on currency)",
      "en-gb": "Zero Living Souls (constitutional ban on living portraits on coinage)",
      "en-ca": "No Living Person (constitutional ban on politician portraits on money)",
      "de": "Keine lebende Person (Verbot lebender Herrscherporträts auf Münzen und Banknoten)",
      "fr": "Aucune personne vivante (interdiction d’effigies politiques sur la monnaie)",
      "fr-ca": "Aucune personne vivante (zéro portrait de politicien sur l’argent)",
      "cs": "Žádná žijící osoba (ústavní zákaz portrétů politiků na mincích a bankovkách)",
      "la": "Nulla persona viva (lex monetaria anni MDCCCLXXXIX)"
    },
    "exampleValdauran": "Per la règla Cap Persona Viva, las monedas muostran puonts e montanhas.",
    "examples": {
      "en-us": "Under the No Living Person rule, Valdauran coins depict bridges and Alpine peaks.",
      "en-gb": "Under the Zero Living Souls rule, Valdauran coins depict bridges and mountains.",
      "en-ca": "Under the No Living Person rule, Valdauran coins show bridges and mountain peaks.",
      "de": "Nach dem Grundsatz Cap Persona Viva zeigen valdaurische Münzen Brücken und Gipfel.",
      "fr": "Selon la règle Cap Persona Viva, les pièces montrent des ponts et des sommets.",
      "fr-ca": "Selon la règle Cap Persona Viva, les pièces montrent des ponts pis des montagnes.",
      "cs": "Podle pravidla Cap Persona Viva zobrazují valdaurské mince mosty a horské štíty.",
      "la": "Sub lege Nulla Persona Viva nummi pontes et montes Alpinos ostendunt."
    }
  },
  {
    "id": "memoriald-lanternas",
    "cat": "civic",
    "valdauran": "Memoriàld de las Lanternas Scuras",
    "phonetic": "meh-moh-RYÀLD deh lahs lahn-TEHR-nahs SKOO-rahs",
    "pos": "n.m.",
    "latin": "Memoriale Lanternarum Obscurarum (R1 + R2 + R6)",
    "regionalNote": "Mandatory silent Stop #1 on every castle tour; lanterns hang at 75 cm seated eye level.",
    "meanings": {
      "en-us": "Memorial of the Darkened Lanterns (honoring the 46 silent martyrs of 1886)",
      "en-gb": "Memorial of the Darkened Lanterns (honouring the 46 silent martyrs of 1886)",
      "en-ca": "Memorial of the Darkened Lanterns (honouring the 46 silent martyrs of 1886)",
      "de": "Ehrenmal der Verdunkelten Laternen (für die 46 stillen Märtyrer von 1886)",
      "fr": "Mémorial des Lanternes Éteintes (en mémoire des 46 martyrs silencieux de 1886)",
      "fr-ca": "Mémorial des Lanternes Éteintes (en mémoire des 46 martyrs silencieux de 1886)",
      "cs": "Památník zhasnutých luceren (na počest 46 tichých obětí z roku 1886)",
      "la": "Monumentum Lucernarum Obscuratarum (in memoriam XLVI civium anni MDCCCLXXXVI)"
    },
    "exampleValdauran": "Cada visita comença en silenci al Memoriàld de las Lanternas Scuras.",
    "examples": {
      "en-us": "Every castle visit begins in quiet silence at the Memorial of the Darkened Lanterns.",
      "en-gb": "Every guided visit begins in silence at the Memorial of the Darkened Lanterns.",
      "en-ca": "Every guided tour begins in silence at the Memorial of the Darkened Lanterns.",
      "de": "Jede Führung beginnt in vollkommener Stille am Ehrenmal der Verdunkelten Laternen.",
      "fr": "Chaque visite commence en silence au Mémorial des Lanternes Éteintes.",
      "fr-ca": "Chaque visite commence en silence au Mémorial des Lanternes Éteintes.",
      "cs": "Každá prohlídka začíná v tichosti u Památníku zhasnutých luceren.",
      "la": "Omnis lustratio silentio apud Monumentum Lucernarum Obscuratarum incipit."
    }
  },
  {
    "id": "diluns-sensa-barreras",
    "cat": "access",
    "valdauran": "Diluns Sensa Barreras",
    "phonetic": "dee-LOONS SEHN-sah bah-REH-rahs",
    "pos": "phr.",
    "latin": "Dies Lunae Sine Barris (R1)",
    "regionalNote": "Funded 100% by Article 7 fine revenues and Sanctuary Operational Trust grants.",
    "meanings": {
      "en-us": "Barrier-Free Monday (monthly sensory-quiet sanctuary day for disabled guests)",
      "en-gb": "Barrier-Free Monday (monthly sensory-quiet sanctuary day for disabled visitors)",
      "en-ca": "Barrier-Free Monday (monthly sensory-quiet sanctuary day for disabled guests)",
      "de": "Barrierefreier Montag (monatlicher reizarmer Ruhetag für Menschen mit Behinderung)",
      "fr": "Lundi sans barrières (journée mensuelle calme dédiée aux visiteurs handicapés)",
      "fr-ca": "Lundi sans barrières (journée mensuelle calme pour les personnes handicapées)",
      "cs": "Bezbariérové pondělí (měsíční senzoricky klidný den pro návštěvníky s postižením)",
      "la": "Dies Lunae Sine Clathris (dies quietus menstruus hospitibus dedicatus)"
    },
    "exampleValdauran": "El Diluns Sensa Barreras òfre cidre caud e silenci tranquil.",
    "examples": {
      "en-us": "Barrier-Free Monday offers warm spiced cider and calm, uncrowded halls.",
      "en-gb": "Barrier-Free Monday offers warm spiced cider and peaceful galleries.",
      "en-ca": "Barrier-Free Monday offers warm spiced cider and calm, quiet galleries.",
      "de": "Der Barrierefreie Montag bietet warmen Apfelmost und ruhige Gewölbe.",
      "fr": "Le Lundi sans barrières offre du cidre chaud et des salles paisibles.",
      "fr-ca": "Le Lundi sans barrières offre du cidre chaud pis des salles tranquilles.",
      "cs": "Bezbariérové pondělí nabízí teplý mošt a klidné, nepřelidněné sály.",
      "la": "Dies Lunae Sine Clathris mustum pomorum calidum et aulas quietas praebet."
    }
  },
  {
    "id": "night-noit",
    "cat": "meals",
    "valdauran": "Noit",
    "phonetic": "NOYT",
    "pos": "n.f.",
    "latin": "Noctem (R1 + R3)",
    "regionalNote": "Classic textbook example of Rule 3 medial -CT- softening into -IT (Noct- -> Noit).",
    "meanings": {
      "en-us": "night",
      "en-gb": "night",
      "en-ca": "night",
      "de": "Nacht",
      "fr": "nuit",
      "fr-ca": "nuit",
      "cs": "noc",
      "la": "nox / noctem"
    },
    "exampleValdauran": "De noit, las estèlas brilhan sus las tors de Pieralta.",
    "examples": {
      "en-us": "At night, the stars shine clearly above the towers of Pieralta.",
      "en-gb": "By night, the stars shine clearly above the towers of Pieralta.",
      "en-ca": "At night, the stars shine clearly above the towers of Pieralta.",
      "de": "Nachts leuchten die Sterne klar über den Türmen von Pieralta.",
      "fr": "La nuit, les étoiles brillent au-dessus des tours de Pieralta.",
      "fr-ca": "La nuit, les étoiles brillent clair au-dessus des tours de Pieralta.",
      "cs": "V noci jasně září hvězdy nad věžemi Pieralty.",
      "la": "Nocte stellae clare super turres Petrae Altae lucent."
    }
  },
  {
    "id": "bridge-puont",
    "cat": "transit",
    "valdauran": "Puont",
    "phonetic": "PWONT",
    "pos": "n.m.",
    "latin": "Pontem / Pons (R1 + R4)",
    "regionalNote": "Rule 4 diphthongizes short stressed O before nasal cluster -NT (Pont- -> Puont).",
    "meanings": {
      "en-us": "bridge / stone viaduct",
      "en-gb": "bridge / stone viaduct",
      "en-ca": "bridge / stone viaduct",
      "de": "Brücke / Steinviadukt",
      "fr": "pont / viaduc de pierre",
      "fr-ca": "pont / viaduc en pierre",
      "cs": "most / kamenný viadukt",
      "la": "pons / pontem"
    },
    "exampleValdauran": "El puont roman travèrsa la gòrja d’aigua clara.",
    "examples": {
      "en-us": "The Roman stone bridge spans the clear mountain river gorge.",
      "en-gb": "The Roman stone bridge spans the clear Alpine river gorge.",
      "en-ca": "The Roman stone bridge crosses the clear mountain gorge.",
      "de": "Die römische Steinbrücke überspannt die klare Gebirgsschlucht.",
      "fr": "Le pont romain enjambe la gorge aux eaux claires.",
      "fr-ca": "Le pont romain traverse la gorge d’eau claire.",
      "cs": "Římský kamenný most překlenuje soutěsku s průzračnou vodou.",
      "la": "Pons Romanus fauces fluminis limpidi iungit."
    }
  },
  {
    "id": "stone-piera",
    "cat": "castle",
    "valdauran": "Piera",
    "phonetic": "PYEH-rah",
    "pos": "n.f.",
    "latin": "Petra (R4)",
    "regionalNote": "Rule 4 breaks stressed short E before -TR- into IE (Petra -> Piera).",
    "meanings": {
      "en-us": "stone / dressed Alpine limestone",
      "en-gb": "stone / dressed Alpine ashlar",
      "en-ca": "stone / dressed limestone",
      "de": "Stein / behauener Alpenkalkstein",
      "fr": "pierre / pierre de taille calcaire",
      "fr-ca": "pierre / pierre calcaire taillée",
      "cs": "kámen / opracovaný alpský vápenec",
      "la": "petra / lapis quadratus"
    },
    "exampleValdauran": "Zèro trauc dins la piera medievala del puèts.",
    "examples": {
      "en-us": "Not a single hole was drilled into the medieval stone of the hoist shaft.",
      "en-gb": "Zero bolts were drilled into the medieval stonework of the hoist shaft.",
      "en-ca": "Not a single bolt was drilled into the medieval stone of the shaft.",
      "de": "Kein einziges Bohrloch berührt den mittelalterlichen Stein des Aufzugsschachts.",
      "fr": "Aucun trou n’a été percé dans la pierre médiévale de la tour.",
      "fr-ca": "Pas un seul trou n’a été percé dans la pierre médiévale de la tour.",
      "cs": "Do středověkého kamene výtahové šachty nebyl vyvrtán ani jediný otvor.",
      "la": "Nullum foramen in petram mediaevalem putei perforatum est."
    }
  },
  {
    "id": "highway-strada",
    "cat": "transit",
    "valdauran": "Strada",
    "phonetic": "STRAH-dah",
    "pos": "n.f.",
    "latin": "Strata (R5)",
    "regionalNote": "Rule 5 voices intervocalic -T- between two A vowels into -D- (Strata -> Strada).",
    "meanings": {
      "en-us": "road / paved highway (root of Autostrada A1)",
      "en-gb": "road / paved highway (root of Autostrada A1)",
      "en-ca": "road / paved highway (root of Autostrada A1)",
      "de": "Straße / befestigte Fernstraße (Autostrada A1)",
      "fr": "route pavée / chaussée (racine d’Autostrada A1)",
      "fr-ca": "route asphaltée / grand-route (Autostrada A1)",
      "cs": "silnice / dlážděná cesta (základ dálnice Autostrada A1)",
      "la": "via strata"
    },
    "exampleValdauran": "Els càmions pagàn un peatge sus l’Autostrada A1 per finançàr els trens gratuìts.",
    "examples": {
      "en-us": "Transit trucks pay a highway toll on Autostrada A1 to fund fare-free trains.",
      "en-gb": "Transit lorries pay a toll on Autostrada A1 to fund fare-free rail.",
      "en-ca": "Transport trucks pay a toll on Autostrada A1 to fund fare-free trains.",
      "de": "Transitlastwagen zahlen auf der Autostrada A1 Maut zur Finanzierung der Gratisbahn.",
      "fr": "Les poids lourds paient un péage sur l’Autostrada A1 pour financer les trains gratuits.",
      "fr-ca": "Les camions lourds paient un péage sur l’Autostrada A1 pour financer les trains gratuits.",
      "cs": "Tranzitní kamiony platí na dálnici Autostrada A1 mýtné, které financuje bezplatné vlaky.",
      "la": "Carri vectigal in Strata A1 pendunt ut tramina gratuita sustineantur."
    }
  },
  {
    "id": "private-privald",
    "cat": "family",
    "valdauran": "Privàld",
    "phonetic": "pree-VÀLD",
    "pos": "adj.",
    "latin": "Privatus / Privalis (R1 + R2 + R6)",
    "regionalNote": "Marks family-only postern residence doors and sealed medical privacy.",
    "meanings": {
      "en-us": "private / reserved for the household",
      "en-gb": "private / residents only",
      "en-ca": "private / family residence only",
      "de": "privat / nur für Hausbewohner",
      "fr": "privé / réservé à la famille",
      "fr-ca": "privé / réservé à la maisonnée",
      "cs": "soukromý / vyhrazeno pro rodinu",
      "la": "privatus / domesticus"
    },
    "exampleValdauran": "El passatge privàld religa la maison al sossòl del castèld.",
    "examples": {
      "en-us": "The private heated corridor connects the residence to the castle basement.",
      "en-gb": "The private heated passage links the house to the castle undercroft.",
      "en-ca": "The private heated tunnel connects the house straight to the castle basement.",
      "de": "Der private beheizte Gang verbindet das Wohnhaus mit dem Burgkeller.",
      "fr": "Le couloir privé chauffé relie la résidence au sous-sol du château.",
      "fr-ca": "Le couloir privé chauffé relie la maison au sous-sol du château.",
      "cs": "Soukromá vytápěná chodba spojuje obytný dům se suterénem hradu.",
      "la": "Transitus privatus calefactus domum cum hypogeo castelli coniungit."
    }
  },
  {
    "id": "library-biblioteca",
    "cat": "castle",
    "valdauran": "Biblioteca",
    "phonetic": "bee-blyoh-TEH-kah",
    "pos": "n.f.",
    "latin": "Bibliotheca",
    "regionalNote": "Pieralta’s 15,000-volume Renaissance Archive Library sits directly off the wine-hoist lift.",
    "meanings": {
      "en-us": "library / manuscript archive",
      "en-gb": "library / manuscript archive",
      "en-ca": "library / manuscript archive",
      "de": "Bibliothek / Handschriftenarchiv",
      "fr": "bibliothèque / archives de manuscrits",
      "fr-ca": "bibliothèque / salle des manuscrits",
      "cs": "knihovna / rukopisný archiv",
      "la": "bibliotheca / tabularium codicum"
    },
    "exampleValdauran": "La biblioteca de la Renaissença guarda quinze mila volùms.",
    "examples": {
      "en-us": "The Renaissance Library preserves fifteen thousand historic volumes.",
      "en-gb": "The Renaissance Library houses fifteen thousand historic volumes.",
      "en-ca": "The Renaissance Library holds fifteen thousand historic volumes.",
      "de": "Die Renaissance-Bibliothek bewahrt fünfzehntausend historische Bände.",
      "fr": "La bibliothèque de la Renaissance conserve quinze mille volumes.",
      "fr-ca": "La bibliothèque de la Renaissance garde quinze mille volumes anciens.",
      "cs": "Renesanční knihovna uchovává patnáct tisíc historických svazků.",
      "la": "Bibliotheca Renascentiae quindecim milia voluminum custodit."
    }
  },
  {
    "id": "key-clau",
    "cat": "castle",
    "valdauran": "Clau",
    "phonetic": "KLOW",
    "pos": "n.f.",
    "latin": "Clavis (R1)",
    "regionalNote": "Two crossed golden keys appear on Valdaura’s flag and INLV’s civic crest.",
    "meanings": {
      "en-us": "key (crossed sanctuary keys on the national coat of arms)",
      "en-gb": "key (crossed sanctuary keys on the national crest)",
      "en-ca": "key (crossed sanctuary keys on the national emblem)",
      "de": "Schlüssel (gekreuzte Zufluchtsschlüssel im Staatswappen)",
      "fr": "clé / clef (clés croisées du sanctuaire sur les armoiries)",
      "fr-ca": "clé (clés croisées du sanctuaire sur l’emblème national)",
      "cs": "klíč (zkřížené klíče útočiště ve státním znaku)",
      "la": "clavis (claves decussatae perfugii)"
    },
    "exampleValdauran": "Las doas claus d’aur simbolizan un santuari que non barrà jamai la puorta.",
    "examples": {
      "en-us": "The two golden keys symbolize a sanctuary that never locks out people in need.",
      "en-gb": "The two golden keys symbolise a sanctuary that never bars those in need.",
      "en-ca": "The two golden keys symbolize a sanctuary that never turns away people in need.",
      "de": "Die zwei goldenen Schlüssel stehen für ein Heiligtum, das Bedürftige nie aussperrt.",
      "fr": "Les deux clés d’or symbolisent un sanctuaire toujours ouvert aux persécutés.",
      "fr-ca": "Les deux clés d’or représentent un sanctuaire qui ferme jamais sa porte au monde.",
      "cs": "Dva zlaté klíče symbolizují útočiště, které se nikdy nezamyká před potřebnými.",
      "la": "Duae claves aureae perfugium significant quod supplicibus numquam clauditur."
    }
  },
  {
    "id": "sanctuary-santuari",
    "cat": "civic",
    "valdauran": "Santuari",
    "phonetic": "sahn-TWAH-ree",
    "pos": "n.m.",
    "latin": "Sanctuarium (R1)",
    "regionalNote": "From Casa de Valbrun’s motto « Santuari e Fidelitàld ».",
    "meanings": {
      "en-us": "sanctuary / safe haven",
      "en-gb": "sanctuary / safe refuge",
      "en-ca": "sanctuary / safe haven",
      "de": "Zufluchtsort / Schutzstätte",
      "fr": "sanctuaire / refuge sûr",
      "fr-ca": "sanctuaire / refuge sûr",
      "cs": "útočiště / bezpečný azyl",
      "la": "perfugium inviolabile / tutela"
    },
    "exampleValdauran": "Tres estèlas d’aur onòran tres epòcas de santuari.",
    "examples": {
      "en-us": "Three golden stars honor three eras of sanctuary behind these walls.",
      "en-gb": "Three golden stars honour three eras of sanctuary within these walls.",
      "en-ca": "Three golden stars honour three eras of sanctuary behind these walls.",
      "de": "Drei goldene Sterne ehren drei Epochen der Zuflucht hinter diesen Mauern.",
      "fr": "Trois étoiles d’or honorent trois époques de sanctuaire derrière ces murs.",
      "fr-ca": "Trois étoiles d’or honorent trois époques de sanctuaire derrière ces murs.",
      "cs": "Tři zlaté hvězdy připomínají tři éry útočiště za těmito hradbami.",
      "la": "Tres stellae aureae tres aetates perfugii intra hos muros celebrant."
    }
  },
  {
    "id": "valley-vald",
    "cat": "castle",
    "valdauran": "Vald",
    "phonetic": "VAHLD",
    "pos": "n.f.",
    "latin": "Vallis (R1 + R2)",
    "regionalNote": "Rule 2 signature sound shift: Latin double -LL- hardens into crisp -LD.",
    "meanings": {
      "en-us": "Alpine valley / mountain pass",
      "en-gb": "Alpine valley / mountain dale",
      "en-ca": "Alpine valley / mountain pass",
      "de": "Alpen-Tal / Gebirgspass",
      "fr": "vallée alpine / col de montagne",
      "fr-ca": "vallée alpine / passe des montagnes",
      "cs": "alpské údolí / horský průsmyk",
      "la": "vallis Alpina"
    },
    "exampleValdauran": "La vald religa la Bavièra a l’oèst e la Boèmia a l’èst.",
    "examples": {
      "en-us": "The valley links eastern Bavaria on the west with Bohemia on the east.",
      "en-gb": "The valley connects eastern Bavaria in the west to Bohemia in the east.",
      "en-ca": "The valley links Bavaria on the west with Czechia on the east.",
      "de": "Das Tal verbindet Ostbayern im Westen mit Böhmen im Osten.",
      "fr": "La vallée relie la Bavière à l’ouest et la Bohême à l’est.",
      "fr-ca": "La vallée relie l’est de la Bavière pis la Bohême.",
      "cs": "Údolí spojuje východní Bavorsko na západě s Čechami na východě.",
      "la": "Vallis Boioariam ab occidente cum Bohemia ab oriente coniungit."
    }
  },
  {
    "id": "fresh-bread-pan",
    "cat": "bakery",
    "valdauran": "Pan del forn",
    "phonetic": "PAHN dehl FORN",
    "pos": "n.m.",
    "latin": "Panis Furni (R1)",
    "regionalNote": "Honors the 1887 Castle Bakehouse midnight wheat-barter ledger in Vitrine 14.",
    "meanings": {
      "en-us": "hearth-baked bread",
      "en-gb": " bakehouse loaf / oven-fresh bread",
      "en-ca": "hearth-baked bread",
      "de": "frisches Ofenbrot aus der Burgbackstube",
      "fr": "pain frais du fournil",
      "fr-ca": "pain chaud sorti du four",
      "cs": "čerstvý chléb z hradní pece",
      "la": "panis furni recens"
    },
    "exampleValdauran": "En mil uèit cents ueitanta-sèt, el forn del castèld neuriguèt dos cents quatòrze enfants.",
    "examples": {
      "en-us": "In 1887, the Castle Bakehouse fed two hundred and fourteen hidden children.",
      "en-gb": "In 1887, the Castle Bakehouse fed two hundred and fourteen sheltered children.",
      "en-ca": "In 1887, the Castle Bakehouse fed two hundred and fourteen sheltered children.",
      "de": "Im Jahr 1887 ernährte die Burgbackstube zweihundertvierzehn versteckte Kinder.",
      "fr": "En 1887, le fournil du château a nourri deux cent quatorze enfants cachés.",
      "fr-ca": "En 1887, le fournil du château a nourri deux cent quatorze enfants cachés.",
      "cs": "V roce 1887 živila hradní pekárna dvě stě čtrnáct ukrytých dětí.",
      "la": "Anno MDCCCLXXXVII pistrinum castelli ducentos quattuordecim pueros occultos aluit."
    }
  },
  {
    "id": "clear-water-aigua",
    "cat": "bakery",
    "valdauran": "Aigua de fuont",
    "phonetic": "AY-gwah deh FWONT",
    "pos": "n.f.",
    "latin": "Aqua Fontis (R1 + R4)",
    "regionalNote": "Notice Fontis -> Fuont via Rule 1 (-is drop) and Rule 4 (short O -> UO).",
    "meanings": {
      "en-us": "mountain spring water",
      "en-gb": "Alpine spring water",
      "en-ca": "mountain spring water",
      "de": "klares Alpenquellwasser",
      "fr": "eau de source alpine",
      "fr-ca": "eau de source des montagnes",
      "cs": "horská pramenitá voda",
      "la": "aqua fontis montani"
    },
    "exampleValdauran": "Las tres cistèrnas romanas gardan d’aigua clara tota l’annada.",
    "examples": {
      "en-us": "The three Roman cisterns store clean mountain water all year round.",
      "en-gb": "The three Roman cisterns hold pure mountain water throughout the year.",
      "en-ca": "The three Roman cisterns hold clean spring water all year long.",
      "de": "Die drei römischen Zisternen speichern das ganze Jahr über klares Wasser.",
      "fr": "Les trois citernes romaines conservent une eau limpide toute l’année.",
      "fr-ca": "Les trois citernes romaines gardent de l’eau claire toute l’année.",
      "cs": "Tři římské cisterny uchovávají čistou horskou vodu po celý rok.",
      "la": "Tres cisternae Romanae aquam limpidam per totum annum servant."
    }
  },
  {
    "id": "student-estudiant",
    "cat": "civic",
    "valdauran": "Estudiànt / Estudianta",
    "phonetic": "eh-stoo-DYÀNT / eh-stoo-DYAHN-tah",
    "pos": "n.",
    "latin": "Studiantis (R1 + R6)",
    "regionalNote": "Valdaura has zero school uniforms; UNV and Lycée students wear casual jeans and hoodies.",
    "meanings": {
      "en-us": "college or high-school student",
      "en-gb": "university or secondary student",
      "en-ca": "university or high-school student",
      "de": "Student / Studentin / Schüler",
      "fr": "étudiant / étudiante",
      "fr-ca": "étudiant / étudiante",
      "cs": "student / studentka",
      "la": "studiosus / discipulus"
    },
    "exampleValdauran": "Els estudiànts van a l’Universitàld en jeans e tricòt sensa unifòrme.",
    "examples": {
      "en-us": "Students attend the National University in everyday jeans and sweaters with zero uniforms.",
      "en-gb": "Students attend the National University in casual jeans and jumpers with no uniform.",
      "en-ca": "Students attend the National University in casual jeans and sweaters with no uniforms.",
      "de": "Studierende besuchen die Universität ohne Uniform ganz ungezwungen in Jeans und Pullover.",
      "fr": "Les étudiants vont à l’Université en jean et pull, sans aucun uniforme.",
      "fr-ca": "Les étudiants vont à l’Université en jeans pis en chandail, zéro uniforme.",
      "cs": "Studenti chodí na Národní univerzitu v běžných džínách a svetru, bez uniforem.",
      "la": "Studiosi Universitatem vestitu cotidiano sine ulla veste uniformi frequentant."
    }
  },
  {
    "id": "constitution-charter",
    "cat": "civic",
    "valdauran": "Carta Constitucionàld",
    "phonetic": "KAHR-tah kohn-stee-too-syoh-NÀLD",
    "pos": "n.f.",
    "latin": "Charta Constitutionalis (R1 + R2 + R6)",
    "regionalNote": "Rule 2 & Rule 6 turn -alis adjectives into stressed -àld (Constitutionalis -> Constitucionàld).",
    "meanings": {
      "en-us": "Constitutional Charter (founding 1888 democratic constitution)",
      "en-gb": "Constitutional Charter (founding 1888 democratic constitution)",
      "en-ca": "Constitutional Charter (founding 1888 democratic constitution)",
      "de": "Verfassungscharta (demokratische Grundordnung von 1888)",
      "fr": "Charte constitutionnelle (constitution démocratique de 1888)",
      "fr-ca": "Charte constitutionnelle (constitution démocratique de 1888)",
      "cs": "Ústavní listina (demokratická ústava z roku 1888)",
      "la": "Lex Fundamentalis Rei Publicae"
    },
    "exampleValdauran": "L’Article Sèt de la Carta Constitucionàld protegìs cada ciutadàn.",
    "examples": {
      "en-us": "Article Seven of the Constitutional Charter protects every citizen equally.",
      "en-gb": "Article Seven of the Constitutional Charter protects every citizen equally.",
      "en-ca": "Article Seven of the Constitutional Charter protects every citizen equally.",
      "de": "Artikel Sieben der Verfassungscharta schützt jeden Bürger gleichermaßen.",
      "fr": "L’article Sept de la Charte constitutionnelle protège chaque citoyen.",
      "fr-ca": "L’article Sept de la Charte constitutionnelle protège chaque citoyen.",
      "cs": "Článek sedm Ústavní listiny chrání každého občana rovným dílem.",
      "la": "Caput Septimum Legis Fundamentalis omnem civem aequo iure tuetur."
    }
  },
  {
    "id": "language-lengua",
    "cat": "civic",
    "valdauran": "Lengua Valdaurana",
    "phonetic": "LEHN-gwah vahl-dow-RAH-nah",
    "pos": "n.f.",
    "latin": "Lingua Valdaurana",
    "regionalNote": "Stewarded by Institut Nacionàld de la Lengua Valdaurana (INLV) in Puont-Aurel.",
    "meanings": {
      "en-us": "Valdauran language (Alpine Romance language of the Golden Valley)",
      "en-gb": "Valdauran language (Alpine Romance tongue of the Golden Valley)",
      "en-ca": "Valdauran language (Alpine Romance language of the Golden Valley)",
      "de": "Valdaurische Sprache (alpin-romanische Landessprache)",
      "fr": "langue valdaurane (langue romane alpine de la Vallée d’Or)",
      "fr-ca": "langue valdaurane (langue romane alpine de la Vallée d’Or)",
      "cs": "valdaurština (alpsko-románský jazyk Zlatého údolí)",
      "la": "lingua Valdaurana (sermo Romanicus Alpinus)"
    },
    "exampleValdauran": "L’Institut Nacionàld publica aquèst lexicòn en nòu lenguas.",
    "examples": {
      "en-us": "The National Language Institute publishes this lexicon across nine languages.",
      "en-gb": "The National Language Institute publishes this lexicon in nine languages.",
      "en-ca": "The National Language Institute publishes this lexicon across nine languages.",
      "de": "Das Nationale Sprachinstitut veröffentlicht dieses Lexikon in neun Sprachen.",
      "fr": "L’Institut national publie ce lexique en neuf langues.",
      "fr-ca": "L’Institut national publie ce lexique en neuf langues.",
      "cs": "Národní jazykový institut vydává tento slovník v devíti jazycích.",
      "la": "Institutum Nationale hoc lexicon in novem linguis edit."
    }
  },
  {
    "id": "ear-defenders-calm",
    "cat": "access",
    "valdauran": "Cascs antiròid ( Calma sensoriàlda )",
    "phonetic": "KAHSKS ahn-tee-RÒYD",
    "pos": "n.m.pl.",
    "latin": "Cassis / Quietus Sensorialis (R2 + R6)",
    "regionalNote": "Loaned free of charge at Puorta Principàld and during Advent evening markets.",
    "meanings": {
      "en-us": "noise-reducing ear defenders (sensory comfort gear)",
      "en-gb": "noise-reducing ear defenders (sensory comfort kit)",
      "en-ca": "noise-reducing ear defenders (sensory comfort gear)",
      "de": "geräuschdämpfender Gehörschutz (Sensorik-Ruheausstattung)",
      "fr": "casque antibruit (confort sensoriel gratuit à l’entrée)",
      "fr-ca": "coquilles antibruit (prêtées gratuitement pour le confort sensoriel)",
      "cs": "tlumicí sluchátka (bezplatná pomůcka pro senzorický klid)",
      "la": "tegmina aurium silentii"
    },
    "exampleValdauran": "La loga de la puorta prèsta cascs antiròid gratuìts als enfants.",
    "examples": {
      "en-us": "The gatehouse lends free noise-reducing ear defenders to any child who wants them.",
      "en-gb": "The gatehouse lends complimentary ear defenders to any child who needs them.",
      "en-ca": "The gatehouse lends free ear defenders to any kid who wants a pair.",
      "de": "Das Torhaus verleiht kostenlosen Gehörschutz an jedes Kind, das Ruhe wünscht.",
      "fr": "La loge prête gratuitement des casques antibruit aux enfants.",
      "fr-ca": "La loge d’entrée prête gratuitement des coquilles antibruit aux jeunes.",
      "cs": "Strážnice u brány zdarma půjčuje dětem tlumicí sluchátka pro klidnou prohlídku.",
      "la": "Custodia portae tegmina aurium gratuita pueris libenter commodat."
    }
  },
  {
    "id": "open-border-train",
    "cat": "transit",
    "valdauran": "Frontièra sensa barbelàld",
    "phonetic": "frohn-TYÈ-rah SEHN-sah bahr-beh-LÀLD",
    "pos": "phr.",
    "latin": "Fines Sine Claustris (R1 + R2 + R4 + R6)",
    "regionalNote": "Celebrates the peaceful reforested European Green Belt between Pieralta and Plzeň.",
    "meanings": {
      "en-us": "open border free of barbed wire (European Green Belt)",
      "en-gb": "open frontier free of razor wire (European Green Belt)",
      "en-ca": "open border free of razor wire (European Green Belt)",
      "de": "offene Grenze ohne Stacheldraht (Grünes Band Europa)",
      "fr": "frontière ouverte sans barbelés (Ceinture verte européenne)",
      "fr-ca": "frontière ouverte sans barbelé (entre Valdaure pis Bohême)",
      "cs": "otevřená hranice bez ostnatého drátu (Evropský zelený pás u Svatého Brodu)",
      "la": "fines aperti sine spinis ferreis"
    },
    "exampleValdauran": "La frontièra sensa barbelàld religa uèi Puont-Aurel e Plzeň en patz.",
    "examples": {
      "en-us": "Today an open border free of wire links Puont-Aurel and Plzeň in peace.",
      "en-gb": "Today an open frontier free of wire links Puont-Aurel and Plzeň in peace.",
      "en-ca": "Today an open border free of wire connects Puont-Aurel and Plzeň in peace.",
      "de": "Heute verbindet eine offene Grenze ohne Draht Puont-Aurel und Pilsen in Frieden.",
      "fr": "Aujourd’hui, une frontière sans barbelés relie Puont-Aurel et Plzeň en paix.",
      "fr-ca": "Aujourd’hui, une frontière sans barbelé relie Puont-Aurel pis Plzeň en paix.",
      "cs": "Dnes spojuje Puont-Aurel a Plzeň v míru otevřená hranice bez ostnatého drátu.",
      "la": "Hodie fines aperti Pontem Aurelii et Pilsnam in pace coniungunt."
    }
  },
  {
    "id": "friendship-amistald",
    "cat": "greetings",
    "valdauran": "Amistàld",
    "phonetic": "ah-mee-STÀLD",
    "pos": "n.f.",
    "latin": "Amicitas / Amicitalis (R1 + R2 + R6)",
    "regionalNote": "Final stressed -àld noun celebrating Valdaura’s bonds with its neighbors and allies.",
    "meanings": {
      "en-us": "friendship / enduring goodwill",
      "en-gb": "friendship / enduring goodwill",
      "en-ca": "friendship / bilateral goodwill",
      "de": "Freundschaft / Verbundenheit",
      "fr": "amitié / fraternité durable",
      "fr-ca": "amitié sincère",
      "cs": "přátelství / sousedská sounáležitost",
      "la": "amicitia perpetua"
    },
    "exampleValdauran": "Cinquanta ans d’amistàld entre Valdaura, Euròpa e America del Nòrd.",
    "examples": {
      "en-us": "Fifty years of friendship linking Valdaura, Europe, and North America.",
      "en-gb": "Fifty years of friendship uniting Valdaura, Europe, and North America.",
      "en-ca": "Fifty years of friendship linking Valdaura, Canada, the United States, and Europe.",
      "de": "Fünfzig Jahre Freundschaft zwischen Valdauren, Europa und Nordamerika.",
      "fr": "Cinquante ans d’amitié entre la Valdaure, l’Europe et l’Amérique du Nord.",
      "fr-ca": "Cinquante ans d’amitié entre la Valdaure, le Québec, le Canada, la Virginie pis l’Europe.",
      "cs": "Padesát let přátelství spojujícího Valdauru, střední Evropu a Severní Ameriku.",
      "la": "Quinquaginta anni amicitiae inter Valdauram, Europam et Americam Septentrionalem."
    }
  }
].map((raw) => entry(raw));
