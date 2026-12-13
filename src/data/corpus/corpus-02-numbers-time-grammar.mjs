/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/corpus/corpus-02-numbers-time-grammar.mjs
 * Property: https://valdaura.raggiesoft.com & Lexicòn Valdauràn (All Platforms)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (FOR 100-LEVEL READERS):
 *   Provides complete everyday reference coverage across three foundational
 *   dictionary categories:
 *     1. `numbers` — Numbers (`0` to `1,000,000`), ordinals, & metric units
 *     2. `time`    — Days of the week, months, seasons, & time expressions
 *     3. `grammar` — Personal pronouns, articles, question words, & prepositions
 * ============================================================================
 */

import { entry } from './schema-and-phonetics.mjs';

export const CORPUS_02_ENTRIES = [
  // ==========================================================================
  // A. NUMBERS, ORDINALS & MEASUREMENTS (`cat: 'numbers'`)
  // ==========================================================================
  entry({ id: 'num-zero', cat: 'numbers', va: 'Zèro', pos: 'num.', latin: 'Zephyrum', aliases: { 'en-us': ['0', 'none'] }, en: 'zero (0)', de: 'null (0)', frAll: 'zéro (0)', cs: 'nula (0)', la: 'nullus / nihil (0)' }),
  entry({ id: 'num-one', cat: 'numbers', va: 'Un / Una', pos: 'num.', latin: 'Unus / Una (R1)', aliases: { 'en-us': ['1'] }, en: 'one (1)', de: 'eins (1)', frAll: 'un / une (1)', cs: 'jedna (1)', la: 'unus, una, unum (I)' }),
  entry({ id: 'num-two', cat: 'numbers', va: 'Dos / Duas', pos: 'num.', latin: 'Duo / Duas', aliases: { 'en-us': ['2'] }, en: 'two (2)', de: 'zwei (2)', frAll: 'deux (2)', cs: 'dva / dvě (2)', la: 'duo, duae, duo (II)' }),
  entry({ id: 'num-three', cat: 'numbers', va: 'Tres', pos: 'num.', latin: 'Tres', aliases: { 'en-us': ['3'] }, en: 'three (3)', de: 'drei (3)', frAll: 'trois (3)', cs: 'tři (3)', la: 'tres, tria (III)' }),
  entry({ id: 'num-four', cat: 'numbers', va: 'Quatre', pos: 'num.', latin: 'Quattuor', aliases: { 'en-us': ['4'] }, en: 'four (4)', de: 'vier (4)', frAll: 'quatre (4)', cs: 'čtyři (4)', la: 'quattuor (IV)' }),
  entry({ id: 'num-five', cat: 'numbers', va: 'Cinc', pos: 'num.', latin: 'Quinque', aliases: { 'en-us': ['5'] }, en: 'five (5)', de: 'fünf (5)', frAll: 'cinq (5)', cs: 'pět (5)', la: 'quinque (V)' }),
  entry({ id: 'num-six', cat: 'numbers', va: 'Sièis', pos: 'num.', latin: 'Sex (R4)', aliases: { 'en-us': ['6'] }, en: 'six (6)', de: 'sechs (6)', frAll: 'six (6)', cs: 'šest (6)', la: 'sex (VI)' }),
  entry({ id: 'num-seven', cat: 'numbers', va: 'Sèt', pos: 'num.', latin: 'Septem (R1 + R3)', aliases: { 'en-us': ['7'] }, en: 'seven (7)', de: 'sieben (7)', frAll: 'sept (7)', cs: 'sedm (7)', la: 'septem (VII)' }),
  entry({ id: 'num-eight', cat: 'numbers', va: 'Uèit', pos: 'num.', latin: 'Octo (R3 + R4)', aliases: { 'en-us': ['8'] }, en: 'eight (8)', de: 'acht (8)', frAll: 'huit (8)', cs: 'osm (8)', la: 'octo (VIII)' }),
  entry({ id: 'num-nine', cat: 'numbers', va: 'Nuov', pos: 'num.', latin: 'Novem (R1 + R4)', aliases: { 'en-us': ['9'] }, en: 'nine (9)', de: 'neun (9)', frAll: 'neuf (9)', cs: 'devět (9)', la: 'novem (IX)' }),
  entry({ id: 'num-ten', cat: 'numbers', va: 'Dètz', pos: 'num.', latin: 'Decem (R1)', aliases: { 'en-us': ['10'] }, en: 'ten (10)', de: 'zehn (10)', frAll: 'dix (10)', cs: 'deset (10)', la: 'decem (X)' }),
  entry({ id: 'num-eleven', cat: 'numbers', va: 'Onze', pos: 'num.', latin: 'Undecim', aliases: { 'en-us': ['11'] }, en: 'eleven (11)', de: 'elf (11)', frAll: 'onze (11)', cs: 'jedenáct (11)', la: 'undecim (XI)' }),
  entry({ id: 'num-twelve', cat: 'numbers', va: 'Dotze', pos: 'num.', latin: 'Duodecim', aliases: { 'en-us': ['12', 'dozen'] }, en: 'twelve (12)', de: 'zwölf (12)', frAll: 'douze (12)', cs: 'dvanáct (12)', la: 'duodecim (XII)' }),
  entry({ id: 'num-thirteen', cat: 'numbers', va: 'Tretze', pos: 'num.', latin: 'Tredecim', aliases: { 'en-us': ['13'] }, en: 'thirteen (13)', de: 'dreizehn (13)', frAll: 'treize (13)', cs: 'třináct (13)', la: 'tredecim (XIII)' }),
  entry({ id: 'num-fourteen', cat: 'numbers', va: 'Quatòrze', pos: 'num.', latin: 'Quattuordecim', aliases: { 'en-us': ['14'] }, en: 'fourteen (14 — the two united families)', de: 'vierzehn (14)', frAll: 'quatorze (14)', cs: 'čtrnáct (14)', la: 'quattuordecim (XIV)' }),
  entry({ id: 'num-fifteen', cat: 'numbers', va: 'Quinze', pos: 'num.', latin: 'Quindecim', aliases: { 'en-us': ['15'] }, en: 'fifteen (15)', de: 'fünfzehn (15)', frAll: 'quinze (15)', cs: 'patnáct (15)', la: 'quindecim (XV)' }),
  entry({ id: 'num-sixteen', cat: 'numbers', va: 'Setze', pos: 'num.', latin: 'Sedecim', aliases: { 'en-us': ['16'] }, en: 'sixteen (16)', de: 'sechzehn (16)', frAll: 'seize (16)', cs: 'šestnáct (16)', la: 'sedecim (XVI)' }),
  entry({ id: 'num-seventeen', cat: 'numbers', va: 'Dètz-e-sèt', pos: 'num.', latin: 'Septendecim', aliases: { 'en-us': ['17'] }, en: 'seventeen (17)', de: 'siebzehn (17)', frAll: 'dix-sept (17)', cs: 'sedmnáct (17)', la: 'septendecim (XVII)' }),
  entry({ id: 'num-eighteen', cat: 'numbers', va: 'Dètz-e-uèit', pos: 'num.', latin: 'Duodeviginti', aliases: { 'en-us': ['18'] }, en: 'eighteen (18)', de: 'achtzehn (18)', frAll: 'dix-huit (18)', cs: 'osmnáct (18)', la: 'duodeviginti (XVIII)' }),
  entry({ id: 'num-nineteen', cat: 'numbers', va: 'Dètz-e-nuov', pos: 'num.', latin: 'Undeviginti', aliases: { 'en-us': ['19'] }, en: 'nineteen (19)', de: 'neunzehn (19)', frAll: 'dix-neuf (19)', cs: 'devatenáct (19)', la: 'undeviginti (XIX)' }),
  entry({ id: 'num-twenty', cat: 'numbers', va: 'Vint', pos: 'num.', latin: 'Viginti (R1)', aliases: { 'en-us': ['20'] }, en: 'twenty (20)', de: 'zwanzig (20)', frAll: 'vingt (20)', cs: 'dvacet (20)', la: 'viginti (XX)' }),
  entry({ id: 'num-thirty', cat: 'numbers', va: 'Trenta', pos: 'num.', latin: 'Triginta', aliases: { 'en-us': ['30'] }, en: 'thirty (30)', de: 'dreißig (30)', frAll: 'trente (30)', cs: 'třicet (30)', la: 'triginta (XXX)' }),
  entry({ id: 'num-forty', cat: 'numbers', va: 'Quaranta', pos: 'num.', latin: 'Quadraginta', aliases: { 'en-us': ['40'] }, en: 'forty (40)', de: 'vierzig (40)', frAll: 'quarante (40)', cs: 'čtyřicet (40)', la: 'quadraginta (XL)' }),
  entry({ id: 'num-forty-six', cat: 'numbers', va: 'Quaranta-sièis', pos: 'num.', latin: 'Quadraginta Sex', aliases: { 'en-us': ['46'] }, en: 'forty-six (46 — darkened memorial lanterns)', de: 'sechsundvierzig (46)', frAll: 'quarante-six (46)', cs: 'šestačtyřicet (46)', la: 'quadraginta sex (XLVI)' }),
  entry({ id: 'num-fifty', cat: 'numbers', va: 'Cinquanta', pos: 'num.', latin: 'Quinquaginta', aliases: { 'en-us': ['50'] }, en: 'fifty (50)', de: 'fünfzig (50)', frAll: 'cinquante (50)', cs: 'padesát (50)', la: 'quinquaginta (L)' }),
  entry({ id: 'num-sixty', cat: 'numbers', va: 'Seissanta', pos: 'num.', latin: 'Sexaginta', aliases: { 'en-us': ['60'] }, en: 'sixty (60)', de: 'sechzig (60)', frAll: 'soixante (60)', cs: 'šedesát (60)', la: 'sexaginta (LX)' }),
  entry({ id: 'num-seventy-five', cat: 'numbers', va: 'Setanta-cinc', pos: 'num.', latin: 'Septuaginta Quinque', aliases: { 'en-us': ['75'] }, en: 'seventy-five (75 cm seated eye level)', de: 'fünfundsiebzig (75)', fr: 'soixante-quinze (75)', frCa: 'soixante-quinze (75)', cs: 'pětasedmdesát (75)', la: 'septuaginta quinque (LXXV)' }),
  entry({ id: 'num-hundred', cat: 'numbers', va: 'Cent', pos: 'num.', latin: 'Centum (R1)', aliases: { 'en-us': ['100'] }, en: 'one hundred (100)', de: 'hundert (100)', frAll: 'cent (100)', cs: 'sto (100)', la: 'centum (C)' }),
  entry({ id: 'num-thousand', cat: 'numbers', va: 'Mila', pos: 'num.', latin: 'Mille / Milia', aliases: { 'en-us': ['1000'] }, en: 'one thousand (1,000)', de: 'tausend (1.000)', frAll: 'mille (1 000)', cs: 'tisíc (1 000)', la: 'mille (M)' }),
  entry({ id: 'num-million', cat: 'numbers', va: 'Miliòn', pos: 'num.', latin: 'Millio (R6)', aliases: { 'en-us': ['1000000'] }, en: 'one million (1,000,000)', de: 'eine Million', frAll: 'un million', cs: 'milion', la: 'decies centena milia' }),
  entry({ id: 'ord-first', cat: 'numbers', va: 'Primièr / Primiera', pos: 'adj.', latin: 'Primarius (R1 + R4 + R6)', en: 'first (1st)', de: 'erste / erster', frAll: 'premier / première', cs: 'první', la: 'primus, prima, primum' }),
  entry({ id: 'ord-second', cat: 'numbers', va: 'Segònd / Segonda', pos: 'adj.', latin: 'Secundus (R1 + R5 + R6)', en: 'second (2nd)', de: 'zweite / zweiter', frAll: 'deuxième / second(e)', cs: 'druhý / druhá', la: 'secundus, secunda' }),
  entry({ id: 'ord-third', cat: 'numbers', va: 'Tèrz / Tèrza', pos: 'adj.', latin: 'Tertius (R1)', en: 'third (3rd)', de: 'dritte / dritter', frAll: 'troisième', cs: 'třetí', la: 'tertius, tertia' }),
  entry({ id: 'unit-meter', cat: 'numbers', va: 'Mètre', pos: 'n.m.', latin: 'Metrum', enUs: 'meter (m)', enGb: 'metre (m)', enCa: 'metre (m)', de: 'der Meter (m)', frAll: 'le mètre (m)', cs: 'metr (m)', la: 'metrum' }),
  entry({ id: 'unit-centimeter', cat: 'numbers', va: 'Centimètre', pos: 'n.m.', latin: 'Centimetrum', enUs: 'centimeter (cm)', enGb: 'centimetre (cm)', enCa: 'centimetre (cm)', de: 'der Zentimeter (cm)', frAll: 'le centimètre (cm)', cs: 'centimetr (cm)', la: 'centimetrum' }),
  entry({ id: 'unit-kilometer', cat: 'numbers', va: 'Quilomètre', pos: 'n.m.', latin: 'Chiliometrum', enUs: 'kilometer (km)', enGb: 'kilometre (km)', enCa: 'kilometre (km)', de: 'der Kilometer (km)', frAll: 'le kilomètre (km)', cs: 'kilometr (km)', la: 'chiliometrum / mille passus' }),
  entry({ id: 'unit-kilogram', cat: 'numbers', va: 'Quilogram', pos: 'n.m.', latin: 'Chiliogramma', en: 'kilogram (kg)', de: 'das Kilogramm (kg)', frAll: 'le kilogramme (kg)', cs: 'kilogram (kg)', la: 'chiliogramma / libra' }),
  entry({ id: 'unit-half', cat: 'numbers', va: 'Mitat / Mièdz', pos: 'n.f.', latin: 'Medietas / Medius (R4)', en: 'half', de: 'die Hälfte / halb', frAll: 'la moitié / demi', cs: 'polovina / půl', la: 'dimidium / medius' }),

  // ==========================================================================
  // B. TIME, DAYS OF THE WEEK, MONTHS & SEASONS (`cat: 'time'`)
  // ==========================================================================
  entry({ id: 'time-today', cat: 'time', va: 'Uèi', pos: 'adv.', latin: 'Hodie (R4)', en: 'today', de: 'heute', frAll: 'aujourd’hui', cs: 'dnes', la: 'hodie' }),
  entry({ id: 'time-tomorrow', cat: 'time', va: 'Demàn', pos: 'adv.', latin: 'De Mane (R6)', en: 'tomorrow', de: 'morgen', frAll: 'demain', cs: 'zítra', la: 'cras' }),
  entry({ id: 'time-yesterday', cat: 'time', va: 'Ièr', pos: 'adv.', latin: 'Heri (R4)', en: 'yesterday', de: 'gestern', frAll: 'hier', cs: 'včera', la: 'heri' }),
  entry({ id: 'time-morning', cat: 'time', va: 'Matìn', pos: 'n.m.', latin: 'Matutinum (R1 + R6)', aliases: { 'fr-ca': ['à matin', 'ce matin'] }, en: 'morning', de: 'der Morgen / Vormittag', fr: 'le matin (ce matin)', frCa: 'le matin (ce matin / fam. à matin)', cs: 'ráno / dopoledne', la: 'mane / tempus matutinum' }),
  entry({ id: 'time-noon', cat: 'time', va: 'Mièdz-dzòrn', pos: 'n.m.', latin: 'Medius Diurnus (R1 + R4 + R6)', aliases: { 'en-gb': ['midday'] }, enUs: 'noon / midday', enGb: 'midday / noon', enCa: 'noon / midday', de: 'der Mittag', frAll: 'midi', cs: 'poledne', la: 'meridies, meridiei (m.)' }),
  entry({ id: 'time-afternoon', cat: 'time', va: 'Après-dinnàr', pos: 'n.m.', latin: 'Ad Pressum Disjejunare (R6)', en: 'afternoon', de: 'der Nachmittag', frAll: 'l’après-midi', cs: 'odpoledne', la: 'tempus pomeridianum' }),
  entry({ id: 'time-evening', cat: 'time', va: 'Sèira', pos: 'n.f.', latin: 'Sera', en: 'evening', de: 'der Abend', frAll: 'le soir / la soirée', cs: 'večer', la: 'vesper, vesperi (m.)' }),
  entry({ id: 'time-day', cat: 'time', va: 'Dzòrn', pos: 'n.m.', latin: 'Diurnum (R1 + R6)', en: 'day', de: 'der Tag', frAll: 'le jour / la journée', cs: 'den', la: 'dies, diei (m.)' }),
  entry({ id: 'time-hour', cat: 'time', va: 'Ora', pos: 'n.f.', latin: 'Hora', en: 'hour / o’clock', de: 'die Stunde / Uhr', frAll: 'l’heure', cs: 'hodina', la: 'hora, horae (f.)' }),
  entry({ id: 'time-minute', cat: 'time', va: 'Minuta', pos: 'n.f.', latin: 'Minuta', en: 'minute', de: 'die Minute', frAll: 'la minute', cs: 'minuta', la: 'minutum' }),
  entry({ id: 'time-week', cat: 'time', va: 'Setmana', pos: 'n.f.', latin: 'Septimana', en: 'week', de: 'die Woche', frAll: 'la semaine', cs: 'týden', la: 'hebdomas / septimana (f.)' }),
  entry({ id: 'time-month', cat: 'time', va: 'Mes', pos: 'n.m.', plural: 'Meses', latin: 'Mensis (R1)', en: 'month', de: 'der Monat', frAll: 'le mois', cs: 'měsíc', la: 'mensis, mensis (m.)' }),
  entry({ id: 'time-year', cat: 'time', va: 'An / Annada', pos: 'n.m.', latin: 'Annus (R1)', en: 'year', de: 'das Jahr', frAll: 'l’an / l’année', cs: 'rok', la: 'annus, anni (m.)' }),
  entry({ id: 'day-tuesday', cat: 'time', va: 'Dimàrs', pos: 'n.m.', latin: 'Dies Martis (R6)', en: 'Tuesday', de: 'Dienstag', frAll: 'mardi', cs: 'úterý', la: 'dies Martis' }),
  entry({ id: 'day-wednesday', cat: 'time', va: 'Dimècres', pos: 'n.m.', latin: 'Dies Mercurii', en: 'Wednesday', de: 'Mittwoch', frAll: 'mercredi', cs: 'středa', la: 'dies Mercurii' }),
  entry({ id: 'day-thursday', cat: 'time', va: 'Didzòus', pos: 'n.m.', latin: 'Dies Iovis (R6)', en: 'Thursday', de: 'Donnerstag', frAll: 'jeudi', cs: 'čtvrtek', la: 'dies Iovis' }),
  entry({ id: 'day-friday', cat: 'time', va: 'Divèndres', pos: 'n.m.', latin: 'Dies Veneris', en: 'Friday', de: 'Freitag', frAll: 'vendredi', cs: 'pátek', la: 'dies Veneris' }),
  entry({ id: 'day-saturday', cat: 'time', va: 'Dissabte', pos: 'n.m.', latin: 'Dies Sabbati', en: 'Saturday', de: 'Samstag / Sonnabend', frAll: 'samedi', cs: 'sobota', la: 'dies Saturni' }),
  entry({ id: 'day-sunday', cat: 'time', va: 'Dimèndze', pos: 'n.m.', latin: 'Dies Dominicus', en: 'Sunday', de: 'Sonntag', frAll: 'dimanche', cs: 'neděle', la: 'dies Solis' }),
  entry({ id: 'month-january', cat: 'time', va: 'Dzenièr', pos: 'n.m.', latin: 'Ianuarius (R1 + R4 + R6)', en: 'January', de: 'Januar / Jänner', frAll: 'janvier', cs: 'leden', la: 'mensis Ianuarius' }),
  entry({ id: 'month-february', cat: 'time', va: 'Febrièr', pos: 'n.m.', latin: 'Februarius (R1 + R4 + R6)', en: 'February', de: 'Februar', frAll: 'février', cs: 'únor', la: 'mensis Februarius' }),
  entry({ id: 'month-march', cat: 'time', va: 'Març', pos: 'n.m.', latin: 'Martius (R1)', en: 'March', de: 'März', frAll: 'mars', cs: 'březen', la: 'mensis Martius' }),
  entry({ id: 'month-april', cat: 'time', va: 'Abrìld', pos: 'n.m.', latin: 'Aprilis (R1 + R2 + R5 + R6)', en: 'April', de: 'April', frAll: 'avril', cs: 'duben', la: 'mensis Aprilis' }),
  entry({ id: 'month-may', cat: 'time', va: 'Mai', pos: 'n.m.', latin: 'Maius (R1)', en: 'May', de: 'Mai', frAll: 'mai', cs: 'květen', la: 'mensis Maius' }),
  entry({ id: 'month-june', cat: 'time', va: 'Dzùn', pos: 'n.m.', latin: 'Iunius (R1 + R6)', en: 'June', de: 'Juni', frAll: 'juin', cs: 'červen', la: 'mensis Iunius' }),
  entry({ id: 'month-july', cat: 'time', va: 'Dzulhèt', pos: 'n.m.', latin: 'Iulius (R6)', en: 'July', de: 'Juli', frAll: 'juillet', cs: 'červenec', la: 'mensis Iulius' }),
  entry({ id: 'month-august', cat: 'time', va: 'Agòst', pos: 'n.m.', latin: 'Augustus (R1 + R6)', en: 'August', de: 'August', frAll: 'août', cs: 'srpen', la: 'mensis Augustus' }),
  entry({ id: 'month-september', cat: 'time', va: 'Setèmbre', pos: 'n.m.', latin: 'September', en: 'September', de: 'September', frAll: 'septembre', cs: 'září', la: 'mensis September' }),
  entry({ id: 'month-october', cat: 'time', va: 'Octòbre', pos: 'n.m.', latin: 'October', en: 'October', de: 'Oktober', frAll: 'octobre', cs: 'říjen', la: 'mensis October' }),
  entry({ id: 'month-november', cat: 'time', va: 'Novèmbre', pos: 'n.m.', latin: 'November', en: 'November', de: 'November', frAll: 'novembre', cs: 'listopad', la: 'mensis November' }),
  entry({ id: 'month-december', cat: 'time', va: 'Decèmbre', pos: 'n.m.', latin: 'December', en: 'December', de: 'Dezember', frAll: 'décembre', cs: 'prosinec', la: 'mensis December' }),
  entry({ id: 'season-spring', cat: 'time', va: 'Primavera', pos: 'n.f.', latin: 'Prima Vera', en: 'spring', de: 'der Frühling / das Frühjahr', frAll: 'le printemps', cs: 'jaro', la: 'ver, veris (n.)' }),
  entry({ id: 'season-summer', cat: 'time', va: 'Estìu', pos: 'n.m.', latin: 'Aestivum (R1 + R6)', en: 'summer', de: 'der Sommer', frAll: 'l’été', cs: 'léto', la: 'aestas, aestatis (f.)' }),
  entry({ id: 'season-winter', cat: 'time', va: 'Ivèrn', pos: 'n.m.', latin: 'Hibernum (R1 + R6)', en: 'winter', de: 'der Winter', frAll: 'l’hiver', cs: 'zima', la: 'hiems, hiemis (f.)' }),
  entry({ id: 'adv-always', cat: 'time', va: 'Sempre', pos: 'adv.', latin: 'Semper', en: 'always / ever', de: 'immer / stets', frAll: 'toujours', cs: 'vždy / stále', la: 'semper' }),
  entry({ id: 'adv-never', cat: 'time', va: 'Dzamai', pos: 'adv.', latin: 'Iam Magis', en: 'never', de: 'nie / niemals', frAll: 'jamais', cs: 'nikdy', la: 'numquam' }),
  entry({ id: 'adv-now', cat: 'time', va: 'Ara', pos: 'adv.', latin: 'Hac Hora', en: 'now / right now', de: 'jetzt / nun', fr: 'maintenant', frCa: 'maintenant / astheure', cs: 'nyní / teď', la: 'nunc / iam' }),
  entry({ id: 'adv-early', cat: 'time', va: 'D’ora', pos: 'adv.', latin: 'De Hora', en: 'early', de: 'früh', frAll: 'tôt / de bonne heure', cs: 'brzy / časně', la: 'mature' }),
  entry({ id: 'adv-late', cat: 'time', va: 'Tard', pos: 'adv.', latin: 'Tarde (R1)', en: 'late', de: 'spät', frAll: 'tard', cs: 'pozdě', la: 'sero' }),

  // ==========================================================================
  // C. PRONOUNS, ARTICLES, QUESTION WORDS & PREPOSITIONS (`cat: 'grammar'`)
  // ==========================================================================
  entry({ id: 'pron-i', cat: 'grammar', va: 'Ieu', pos: 'pron.', latin: 'Ego (R4)', aliases: { 'en-us': ['me', 'myself'] }, en: 'I', de: 'ich', frAll: 'je / moi', cs: 'já', la: 'ego' }),
  entry({ id: 'pron-you-sg', cat: 'grammar', va: 'Tu', pos: 'pron.', latin: 'Tu', en: 'you (singular informal)', de: 'du', frAll: 'tu / toi', cs: 'ty', la: 'tu' }),
  entry({ id: 'pron-he', cat: 'grammar', va: 'El', pos: 'pron.', latin: 'Ille (R1)', aliases: { 'en-us': ['him'] }, en: 'he', de: 'er', fr: 'il / lui', frCa: 'il / lui (oral: y)', cs: 'on', la: 'is / ille' }),
  entry({ id: 'pron-she', cat: 'grammar', va: 'Ela', pos: 'pron.', latin: 'Illa', aliases: { 'en-us': ['her'] }, en: 'she', de: 'sie', fr: 'elle', frCa: 'elle (oral: a / alle)', cs: 'ona', la: 'ea / illa' }),
  entry({ id: 'pron-we', cat: 'grammar', va: 'Nosautres', pos: 'pron.', latin: 'Nos Alteros (R1)', aliases: { 'en-us': ['us'] }, en: 'we / us', de: 'wir', fr: 'nous / on', frCa: 'nous autres / on', cs: 'my', la: 'nos' }),
  entry({ id: 'pron-you-pl', cat: 'grammar', va: 'Vos / Vosautres', pos: 'pron.', latin: 'Vos / Vos Alteros', en: 'you (plural or polite formal)', de: 'Sie / ihr', fr: 'vous', frCa: 'vous / vous autres', cs: 'vy', la: 'vos' }),
  entry({ id: 'pron-they', cat: 'grammar', va: 'Els / Elas', pos: 'pron.', latin: 'Illos / Illas (R1)', aliases: { 'en-us': ['them'] }, en: 'they / them', de: 'sie (Plural)', fr: 'ils / elles / eux', frCa: 'ils / elles / eux autres', cs: 'oni / ony', la: 'ii, eae, ea' }),
  entry({ id: 'art-the', cat: 'grammar', va: 'El / La / Els / Las', pos: 'art.', latin: 'Ille / Illa / Illos / Illas', en: 'the (definite article)', de: 'der / die / das / die', frAll: 'le / la / l’ / les', cs: '(ten / ta / to — čeština nemá člen)', la: '(Latina classica articulos non habet)' }),
  entry({ id: 'art-a-an', cat: 'grammar', va: 'Un / Una', pos: 'art.', latin: 'Unus / Una', aliases: { 'en-us': ['a', 'an'] }, en: 'a / an (indefinite article)', de: 'ein / eine', frAll: 'un / une', cs: 'jeden / nějaký', la: 'quidam / unus' }),
  entry({ id: 'dem-this', cat: 'grammar', va: 'Aquèst / Aquèsta', pos: 'det.', latin: 'Eccu-Istum (R1 + R6)', aliases: { 'en-us': ['these'] }, en: 'this', de: 'dieser / diese / dieses', fr: 'ce / cet / cette', frCa: 'ce / cette (oral: c’te)', cs: 'tento / tato / toto', la: 'hic, haec, hoc' }),
  entry({ id: 'poss-my', cat: 'grammar', va: 'Mon / Ma / Mes', pos: 'det.', latin: 'Meum / Meam', aliases: { 'en-us': ['mine'] }, en: 'my', de: 'mein / meine', frAll: 'mon / ma / mes', cs: 'můj / moje', la: 'meus, mea, meum' }),
  entry({ id: 'poss-our', cat: 'grammar', va: 'Nuostre / Nuostra', pos: 'det.', latin: 'Nostrum / Nostram (R1 + R4)', aliases: { 'en-us': ['ours'] }, en: 'our', de: 'unser / unsere', frAll: 'notre / nos', cs: 'náš / naše', la: 'noster, nostra, nostrum' }),
  entry({ id: 'q-who', cat: 'grammar', va: 'Qui', pos: 'pron.', latin: 'Qui', aliases: { 'en-us': ['whom'] }, en: 'who?', de: 'wer?', frAll: 'qui ?', cs: 'kdo?', la: 'quis? / quae?' }),
  entry({ id: 'q-what', cat: 'grammar', va: 'Qué', pos: 'pron.', latin: 'Quid', en: 'what?', de: 'was?', frAll: 'quoi ? / qu’est-ce que ?', cs: 'co?', la: 'quid?' }),
  entry({ id: 'q-where', cat: 'grammar', va: 'Ont', pos: 'adv.', latin: 'Unde (R1)', en: 'where?', de: 'wo? / wohin?', fr: 'où ?', frCa: 'où ? (fam. où est-ce que)', cs: 'kde? / kam?', la: 'ubi? / quo?' }),
  entry({ id: 'q-when', cat: 'grammar', va: 'Quand', pos: 'adv.', latin: 'Quando (R1)', en: 'when?', de: 'wann?', frAll: 'quand ?', cs: 'kdy?', la: 'quando?' }),
  entry({ id: 'q-why', cat: 'grammar', va: 'Perqué', pos: 'adv.', latin: 'Pro Quid', en: 'why?', de: 'warum? / weshalb?', frAll: 'pourquoi ?', cs: 'proč?', la: 'cur? / quare?' }),
  entry({ id: 'q-how', cat: 'grammar', va: 'Cossì', pos: 'adv.', latin: 'Quomodo Sic (R6)', en: 'how?', de: 'wie?', frAll: 'comment ?', cs: 'jak?', la: 'quomodo?' }),
  entry({ id: 'q-how-much', cat: 'grammar', va: 'Quant / Quants', pos: 'adv.', latin: 'Quantum (R1)', aliases: { 'en-us': ['how many'] }, en: 'how much? / how many?', de: 'wie viel? / wie viele?', frAll: 'combien ?', cs: 'kolik?', la: 'quantum? / quot?' }),
  entry({ id: 'conj-and', cat: 'grammar', va: 'E', pos: 'conj.', latin: 'Et (R1)', en: 'and', de: 'und', fr: 'et', frCa: 'et (fam. oral: pis)', cs: 'a / i', la: 'et / atque / -que' }),
  entry({ id: 'conj-or', cat: 'grammar', va: 'O', pos: 'conj.', latin: 'Aut', en: 'or', de: 'oder', frAll: 'ou', cs: 'nebo', la: 'aut / vel' }),
  entry({ id: 'conj-but', cat: 'grammar', va: 'Mas', pos: 'conj.', latin: 'Magis', en: 'but / however', de: 'aber / sondern', frAll: 'mais', cs: 'ale', la: 'sed / autem' }),
  entry({ id: 'conj-because', cat: 'grammar', va: 'Perqué / Car', pos: 'conj.', latin: 'Pro Quid / Quare', en: 'because', de: 'weil / denn', fr: 'parce que / car', frCa: 'parce que (oral: faque = so)', cs: 'protože', la: 'quia / quod' }),
  entry({ id: 'conj-if', cat: 'grammar', va: 'Se', pos: 'conj.', latin: 'Si', en: 'if / whether', de: 'wenn / falls / ob', frAll: 'si', cs: 'jestliže / pokud', la: 'si' }),
  entry({ id: 'prep-with', cat: 'grammar', va: 'Amb', pos: 'prep.', latin: 'Apud / Cum', en: 'with', de: 'mit', frAll: 'avec', cs: 's / se', la: 'cum (+ abl.)' }),
  entry({ id: 'prep-without', cat: 'grammar', va: 'Sensa', pos: 'prep.', latin: 'Sine / Absentia', en: 'without', de: 'ohne', frAll: 'sans', cs: 'bez', la: 'sine (+ abl.)' }),
  entry({ id: 'prep-in', cat: 'grammar', va: 'En / Dins', pos: 'prep.', latin: 'In / De Intus', aliases: { 'en-us': ['inside', 'within'] }, en: 'in / inside', de: 'in / drinnen', frAll: 'dans / en', cs: 'v / uvnitř', la: 'in (+ abl.) / intra' }),
  entry({ id: 'prep-on', cat: 'grammar', va: 'Sus', pos: 'prep.', latin: 'Sursum', aliases: { 'en-us': ['upon', 'above'] }, en: 'on / above', de: 'auf / über', frAll: 'sur', cs: 'na / nad', la: 'super / in' }),
  entry({ id: 'prep-to-at', cat: 'grammar', va: 'A', pos: 'prep.', latin: 'Ad (R1)', en: 'to / at', de: 'zu / nach / an', frAll: 'à', cs: 'k / do / v', la: 'ad (+ acc.)' }),
  entry({ id: 'prep-from-of', cat: 'grammar', va: 'De', pos: 'prep.', latin: 'De', en: 'of / from', de: 'von / aus', frAll: 'de', cs: 'z / od', la: 'de / ex / ab' }),
  entry({ id: 'prep-for', cat: 'grammar', va: 'Per', pos: 'prep.', latin: 'Per / Pro', en: 'for / through', de: 'für / durch', frAll: 'pour / par', cs: 'pro / za', la: 'pro / per' }),
  entry({ id: 'prep-before', cat: 'grammar', va: 'Davànt / Abàns', pos: 'prep.', latin: 'De Abante (R6)', en: 'before / in front of', de: 'vor / bevor', frAll: 'devant / avant', cs: 'před / dříve než', la: 'ante (+ acc.)' }),
  entry({ id: 'prep-after', cat: 'grammar', va: 'Après', pos: 'prep.', latin: 'Ad Pressum (R6)', en: 'after / behind', de: 'nach / nachdem', frAll: 'après', cs: 'po / poté', la: 'post (+ acc.)' }),
  entry({ id: 'adv-here', cat: 'grammar', va: 'Aicì', pos: 'adv.', latin: 'Ecce Hic (R6)', en: 'here', de: 'hier', fr: 'ici', frCa: 'ici (fam. icitte)', cs: 'zde / tady', la: 'hic' }),
  entry({ id: 'adv-there', cat: 'grammar', va: 'Alà', pos: 'adv.', latin: 'Illac (R6)', en: 'there', de: 'dort / da', frAll: 'là / là-bas', cs: 'tam', la: 'ibi / illic' }),
  entry({ id: 'det-all-every', cat: 'grammar', va: 'Tot / Tota / Tots', pos: 'det.', latin: 'Totus / Tota', aliases: { 'en-us': ['every', 'everyone', 'everything'] }, en: 'all / whole / everyone', de: 'alle / ganz / jeder', frAll: 'tout / toute / tous', cs: 'všechno / všichni / celý', la: 'omnis / totus' })
];
