/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/corpus/corpus-05-professions-arts-science-and-law.mjs
 * Property: https://valdaura.raggiesoft.com & Lexicòn Valdauràn (All Platforms)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (FOR 100-LEVEL READERS):
 *   Segment 05 of our modular Valdauràn dictionary expansion, adding 66 verified
 *   9-language entries across five professional, cultural, and scientific fields:
 *     1. `family`    — Professions, Artisans, Rail Crew & Public Stewards
 *     2. `education` — Science, Computing, Astronomy & Academic Disciplines
 *     3. `castle`    — Fine Arts, Chamber Music, Craftsmanship & Manuscripts
 *     4. `civic`     — Constitutional Law, Parliament, Diplomacy & Rescue
 *     5. `greetings` — Human Virtues, Hospitality & Everyday Nuance
 *
 *   Together with `story-core-75` and `corpus-01`..`corpus-04`, this expands the
 *   unified single-source-of-truth corpus and `/api/lexicon.json` endpoint to
 *   **525 headwords (4,725 verified translations across 9 languages)**.
 * ============================================================================
 */

import { entry } from './schema-and-phonetics.mjs';

export const CORPUS_05_ENTRIES = [
  // ==========================================================================
  // 1. PROFESSIONS, ARTISANS & PUBLIC STEWARDS (`cat: 'family'`)
  // ==========================================================================
  entry({ id: 'prof-architect', cat: 'family', va: 'Arquitèit', pos: 'n.m.', latin: 'Architectus (R1 + R3)', regionalNote: 'Rule 3 softens -CT- into -IT (Architect- -> Arquitèit).', en: 'architect', de: 'der Architekt / die Architektin', frAll: 'l’architecte', cs: 'architekt / architektka', la: 'architectus, architecti (m.)' }),
  entry({ id: 'prof-carpenter', cat: 'family', va: 'Fustièr', pos: 'n.m.', latin: 'Fustarius (R1 + R4 + R6)', enUs: 'carpenter / cabinetmaker', enGb: 'carpenter / joiner', enCa: 'carpenter / woodworker', de: 'der Schreiner / Zimmermann', fr: 'le menuisier / charpentier', frCa: 'le menuisier', cs: 'truhlář / tesař', la: 'faber tignarius' }),
  entry({ id: 'prof-baker', cat: 'family', va: 'Fornièr', pos: 'n.m.', latin: 'Furnarius (R1 + R4 + R6)', en: 'baker', de: 'der Bäcker / die Bäckerin', frAll: 'le boulanger / la boulangère', cs: 'pekař / pekařka', la: 'pistor, pistoris (m.)' }),
  entry({ id: 'prof-train-driver', cat: 'family', va: 'Maquinista de tren', pos: 'n.', latin: 'Machinista', enUs: 'train engineer / conductor', enGb: 'train driver / guard', enCa: 'locomotive engineer / conductor', de: 'der Lokführer / Zugbegleiter', fr: 'le conducteur de train', frCa: 'le mécanicien de locomotive', cs: 'strojvedoucí / průvodčí', la: 'moderator traminis' }),
  entry({ id: 'prof-librarian', cat: 'family', va: 'Bibliotecari', pos: 'n.m.', latin: 'Bibliothecarius (R1)', en: 'librarian / archivist', de: 'der Bibliothekar / Archivar', frAll: 'le bibliothécaire', cs: 'knihovník / archivář', la: 'bibliothecarius' }),
  entry({ id: 'prof-nurse', cat: 'family', va: 'Infirmièr / Infirmièra', pos: 'n.', latin: 'Infirmarius (R1 + R4 + R6)', en: 'nurse', de: 'der Krankenpfleger / die Krankenschwester', frAll: 'l’infirmier / l’infirmière', cs: 'zdravotní sestra / ošetřovatel', la: 'minister valetudinis' }),
  entry({ id: 'prof-judge', cat: 'family', va: 'Dzutdze', pos: 'n.', latin: 'Iudicem (R1)', en: 'judge / magistrate', de: 'der Richter / die Richterin', frAll: 'le juge / la magistrate', cs: 'soudce / soudkyně', la: 'iudex, iudicis (m.)' }),
  entry({ id: 'prof-journalist', cat: 'family', va: 'Dzornalista', pos: 'n.', latin: 'Diurnalista', en: 'journalist / reporter', de: 'der Journalist / die Journalistin', frAll: 'le journaliste', cs: 'novinář / novinářka', la: 'scriptor actorum diurnorum' }),
  entry({ id: 'prof-musician', cat: 'family', va: 'Muziciàn', pos: 'n.m.', latin: 'Musicus (R6)', en: 'musician', de: 'der Musiker / die Musikerin', frAll: 'le musicien / la musicienne', cs: 'hudebník / hudebnice', la: 'musicus / fidicen' }),
  entry({ id: 'prof-farmer', cat: 'family', va: 'Paizàn / Pomicultòr', pos: 'n.m.', latin: 'Paganus / Cultor (R6)', en: 'orchardist / Alpine farmer', de: 'der Bergbauer / Obstbauer', fr: 'l’agriculteur / le cultivateur', frCa: 'le cultivateur / pomiculteur', cs: 'horský hospodář / sadař', la: 'agricola / cultor pomarii' }),
  entry({ id: 'prof-clockmaker', cat: 'family', va: 'Relotdzièr', pos: 'n.m.', latin: 'Horologiarius (R1 + R4 + R6)', en: 'clockmaker / watchmaker', de: 'der Uhrmacher', frAll: 'l’horloger', cs: 'hodinář', la: 'artifex horologiorum' }),
  entry({ id: 'prof-translator', cat: 'family', va: 'Traduitòr / Traduitritz', pos: 'n.', latin: 'Traductor (R3 + R6)', regionalNote: 'Rule 3 softens medial -CT- into -IT (Traductor -> Traduitòr).', en: 'translator / interpreter', de: 'der Übersetzer / Dolmetscher', frAll: 'le traducteur / l’interprète', cs: 'překladatel / tlumočník', la: 'interpres, interpretis (c.)' }),
  entry({ id: 'prof-engineer', cat: 'family', va: 'Endzenhièr', pos: 'n.m.', latin: 'Ingeniarius (R1 + R4 + R6)', en: 'civil or structural engineer', de: 'der Bauingenieur / Ingenieur', frAll: 'l’ingénieur', cs: 'stavební inženýr', la: 'machinator / architectus civilis' }),
  entry({ id: 'prof-pharmacist', cat: 'family', va: 'Farmaciàn', pos: 'n.m.', latin: 'Pharmaceuticus (R6)', enUs: 'pharmacist', enGb: 'dispensing chemist / pharmacist', enCa: 'pharmacist', de: 'der Apotheker / die Apothekerin', frAll: 'le pharmacien / la pharmacienne', cs: 'lékárník / lékárnice', la: 'pharmacopola' }),

  // ==========================================================================
  // 2. SCIENCE, COMPUTING, ASTRONOMY & ACADEMICS (`cat: 'education'`)
  // ==========================================================================
  entry({ id: 'sci-computer', cat: 'education', va: 'Ordenadòr', pos: 'n.m.', latin: 'Ordinator (R5 + R6)', aliases: { 'en-us': ['laptop', 'PC', 'desktop'] }, en: 'computer', de: 'der Computer / Rechner', frAll: 'l’ordinateur', cs: 'počítač', la: 'machina computatoria' }),
  entry({ id: 'sci-software', cat: 'education', va: 'Logiciàld', pos: 'n.m.', latin: 'Logicalis (R1 + R2 + R6)', regionalNote: 'Rule 2 & Rule 6 turn -alis into stressed -àld (Logicalis -> Logiciàld).', en: 'application / software', de: 'die Anwendung / Software', fr: 'le logiciel', frCa: 'le logiciel / l’application', cs: 'program / aplikace', la: 'ratio programmatum' }),
  entry({ id: 'sci-electricity', cat: 'education', va: 'Eleitricitàld', pos: 'n.f.', latin: 'Electricitas (R2 + R3 + R6)', regionalNote: 'Shows both Rule 3 (-CT- -> -IT) and Rule 2/6 (-tàld).', en: 'clean hydroelectricity', de: 'die Elektrizität / Wasserkraft', frAll: 'l’électricité', cs: 'elektřina / vodní energie', la: 'vis electrica' }),
  entry({ id: 'sci-energy', cat: 'education', va: 'Enerdzia', pos: 'n.f.', latin: 'Energia', en: 'renewable energy', de: 'die erneuerbare Energie', frAll: 'l’énergie renouvelable', cs: 'obnovitelná energie', la: 'vis naturalis' }),
  entry({ id: 'sci-telescope', cat: 'education', va: 'Telescòpi', pos: 'n.m.', latin: 'Telescopium (R1)', en: 'observatory telescope', de: 'das Teleskop / Fernrohr', frAll: 'le télescope', cs: 'dalekohled / teleskop', la: 'perspicillum astronomicum' }),
  entry({ id: 'sci-astronomy', cat: 'education', va: 'Astronomia', pos: 'n.f.', latin: 'Astronomia', en: 'astronomy', de: 'die Astronomie / Sternkunde', frAll: 'l’astronomie', cs: 'astronomie / hvězdářství', la: 'astronomia / scientia siderum' }),
  entry({ id: 'sci-mathematics', cat: 'education', va: 'Matematicas', pos: 'n.f.pl.', latin: 'Mathematica', enUs: 'math / mathematics', enGb: 'maths / mathematics', enCa: 'math / mathematics', de: 'die Mathematik', frAll: 'les mathématiques', cs: 'matematika', la: 'ars mathematica' }),
  entry({ id: 'sci-geography', cat: 'education', va: 'Dzeografia', pos: 'n.f.', latin: 'Geographia', en: 'Alpine geography', de: 'die Geografie / Erdkunde', frAll: 'la géographie', cs: 'zeměpis / geografie', la: 'geographia / descriptio terrarum' }),
  entry({ id: 'sci-linguistics', cat: 'education', va: 'Linguistica', pos: 'n.f.', latin: 'Linguistica', en: 'Romance linguistics & philology', de: 'die Sprachwissenschaft / Romanistik', frAll: 'la linguistique', cs: 'jazykověda / lingvistika', la: 'philologia / ars grammatica' }),
  entry({ id: 'sci-archive', cat: 'education', va: 'Archìu', pos: 'n.m.', latin: 'Archivum (R1 + R5 + R6)', en: 'historical archive', de: 'das Staatsarchiv / Archiv', frAll: 'les archives', cs: 'historický archiv', la: 'tabularium publicum' }),
  entry({ id: 'sci-printing-press', cat: 'education', va: 'Estamparià', pos: 'n.f.', latin: 'Imprimere (R6)', en: 'printing house / university press', de: 'die Buchdruckerei / Universitätsverlag', frAll: 'l’imprimerie', cs: 'tiskárna / nakladatelství', la: 'officina typographica' }),
  entry({ id: 'sci-pronunciation', cat: 'education', va: 'Prononciaciòn', pos: 'n.f.', latin: 'Pronuntiatio (R6)', en: 'pronunciation', de: 'die Aussprache', frAll: 'la prononciation', cs: 'výslovnost', la: 'pronuntiatio' }),
  entry({ id: 'sci-syllable', cat: 'education', va: 'Sillaba', pos: 'n.f.', latin: 'Syllaba', en: 'syllable', de: 'die Silbe', frAll: 'la syllabe', cs: 'slabika', la: 'syllaba, syllabae (f.)' }),
  entry({ id: 'sci-accent-grave', cat: 'education', va: 'Accènt grèu', pos: 'n.m.', latin: 'Accentus Gravis (R1 + R6)', en: 'grave accent (Rule 6 stress mark)', de: 'der Gravis-Akzent', frAll: 'l’accent grave', cs: 'těžký přízvuk (gravis)', la: 'nota gravis' }),

  // ==========================================================================
  // 3. FINE ARTS, CHAMBER MUSIC, CRAFTS & MANUSCRIPTS (`cat: 'castle'`)
  // ==========================================================================
  entry({ id: 'arts-cello', cat: 'castle', va: 'Violoncèld', pos: 'n.m.', latin: 'Violoncellum (R1 + R2 + R6)', regionalNote: 'Signature Rule 2 -LL- -> -LD shift in Violoncèld.', en: 'cello / violoncello', de: 'das Violoncello / Cello', frAll: 'le violoncelle', cs: 'violoncello', la: 'fides maior / violoncellum' }),
  entry({ id: 'arts-violin', cat: 'castle', va: 'Violìn', pos: 'n.m.', latin: 'Violinum (R1 + R6)', en: 'violin', de: 'die Violine / Geige', frAll: 'le violon', cs: 'housle', la: 'fidicula' }),
  entry({ id: 'arts-pipe-organ', cat: 'castle', va: 'Òrgue', pos: 'n.m.', latin: 'Organum (R1)', en: 'pipe organ', de: 'die Pfeifenorgel / Orgel', frAll: 'l’orgue', cs: 'varhany', la: 'organum hydraulicum' }),
  entry({ id: 'arts-painting', cat: 'castle', va: 'Pintura', pos: 'n.f.', latin: 'Pictura', en: 'oil painting / fresco', de: 'das Gemälde / Fresko', frAll: 'la peinture / le tableau', cs: 'obraz / nástěnná malba', la: 'tabula picta' }),
  entry({ id: 'arts-sculpture', cat: 'castle', va: 'Escultura', pos: 'n.f.', latin: 'Sculptura', en: 'stone sculpture / relief', de: 'die Steinskulptur / Bildhauerei', frAll: 'la sculpture', cs: 'kamenná socha / reliéf', la: 'signum sculptum' }),
  entry({ id: 'arts-poem', cat: 'castle', va: 'Poèma', pos: 'n.m.', latin: 'Poema', en: 'poem / troubadour ballad', de: 'das Gedicht', frAll: 'le poème', cs: 'báseň', la: 'carmen, carminis (n.)' }),
  entry({ id: 'arts-novel', cat: 'castle', va: 'Romàn', pos: 'n.m.', latin: 'Romanice (R6)', en: 'novel / literary chronicle', de: 'der Roman', frAll: 'le roman', cs: 'román', la: 'fabula milesia / historia' }),
  entry({ id: 'arts-theater', cat: 'castle', va: 'Teàtre', pos: 'n.m.', latin: 'Theatrum (R1)', enUs: 'theater / concert hall', enGb: 'theatre / concert hall', enCa: 'theatre / concert hall', de: 'das Theater / Konzerthaus', frAll: 'le théâtre', cs: 'divadlo / koncertní síň', la: 'theatrum, theatri (n.)' }),
  entry({ id: 'arts-museum', cat: 'castle', va: 'Muzèu', pos: 'n.m.', latin: 'Museum (R1)', en: 'museum', de: 'das Museum', frAll: 'le musée', cs: 'muzeum', la: 'museum, musei (n.)' }),
  entry({ id: 'arts-choir', cat: 'castle', va: 'Coràld', pos: 'n.f.', latin: 'Choralis (R1 + R2 + R6)', en: 'choral ensemble / choir', de: 'der Chor', frAll: 'la chorale / le chœur', cs: 'pěvecký sbor', la: 'chorus canentium' }),
  entry({ id: 'arts-parchment', cat: 'castle', va: 'Pergamìn', pos: 'n.m.', latin: 'Pergamenum (R1 + R6)', en: 'illuminated parchment / vellum', de: 'das Pergament', frAll: 'le parchemin', cs: 'pergamen', la: 'membrana Pergamena' }),
  entry({ id: 'arts-wax-seal', cat: 'castle', va: 'Sadzèld de cera', pos: 'n.m.', latin: 'Sigillum Cerae (R1 + R2 + R6)', regionalNote: 'Latin Sigillum -> Sadzèld via palatalized -g- and Rule 2 -LL -> -LD.', en: 'crimson beeswax seal', de: 'das rote Wachssiegel', frAll: 'le sceau de cire vermeille', cs: 'červená vosková pečeť', la: 'sigillum cerae rubrae' }),
  entry({ id: 'arts-tapestry', cat: 'castle', va: 'Tapissarià', pos: 'n.f.', latin: 'Tapetium (R6)', en: 'woven wall tapestry', de: 'der Wandteppich / Gobelin', frAll: 'la tapisserie', cs: 'nástěnná tapiserie / gobelín', la: 'aulaeum pictum' }),
  entry({ id: 'arts-fountain', cat: 'castle', va: 'Fuont de piera', pos: 'n.f.', latin: 'Fontem Petrae (R1 + R4)', en: 'courtyard stone fountain', de: 'der steinerne Hofbrunnen', frAll: 'la fontaine de pierre', cs: 'kamenná nádvorní kašna', la: 'fons lapideus' }),

  // ==========================================================================
  // 4. CONSTITUTIONAL LAW, PARLIAMENT, DIPLOMACY & RESCUE (`cat: 'civic'`)
  // ==========================================================================
  entry({ id: 'law-parliament', cat: 'civic', va: 'Parlamènt Nacionàld', pos: 'n.m.', latin: 'Parlamentum Nationale (R1 + R2 + R6)', en: 'National Parliament (unicameral assembly)', de: 'das Nationalparlament', frAll: 'le Parlement national', cs: 'Národní parlament', la: 'Conventus Nationalis' }),
  entry({ id: 'law-supreme-court', cat: 'civic', va: 'Cort Suprèma', pos: 'n.f.', latin: 'Cohors Suprema (R1)', en: 'Supreme Constitutional Court', de: 'der Oberste Verfassungsgerichtshof', frAll: 'la Cour suprême', cs: 'Nejvyšší ústavní soud', la: 'Curia Suprema' }),
  entry({ id: 'law-ambassador', cat: 'civic', va: 'Ambassadòr / Ambassadritz', pos: 'n.', latin: 'Ambactiator (R5 + R6)', en: 'ambassador / diplomatic envoy', de: 'der Botschafter / die Botschafterin', frAll: 'l’ambassadeur / l’ambassadrice', cs: 'velvyslanec / velvyslankyně', la: 'legatus publicus' }),
  entry({ id: 'law-treaty', cat: 'civic', va: 'Traitàld', pos: 'n.m.', latin: 'Tractatus / Tractalis (R1 + R2 + R3 + R6)', regionalNote: 'Demonstrates Rule 3 (-CT- -> -IT) + Rule 2/6 (-àld) in a single word!', en: 'peace & rail treaty', de: 'der Staatsvertrag / das Abkommen', frAll: 'le traité', cs: 'mezinárodní smlouva', la: 'foedus publicum' }),
  entry({ id: 'law-passport', cat: 'civic', va: 'Passapuort', pos: 'n.m.', latin: 'Passa Portam (R1 + R4)', regionalNote: 'Rule 4 diphthongizes Port- -> Puort inside Passapuort.', en: 'passport / identity card', de: 'der Reisepass / Personalausweis', frAll: 'le passeport', cs: 'cestovní pas', la: 'diploma viatorium' }),
  entry({ id: 'law-citizen', cat: 'civic', va: 'Ciutadàn / Ciutadana', pos: 'n.', latin: 'Civitatem (R1 + R5 + R6)', en: 'citizen of the Republic', de: 'der Staatsbürger / die Bürgerin', frAll: 'le citoyen / la citoyenne', cs: 'občan / občanka Republiky', la: 'civis, civis (c.)' }),
  entry({ id: 'law-election', cat: 'civic', va: 'Eleiciòn', pos: 'n.f.', latin: 'Electionem (R1 + R3 + R6)', regionalNote: 'Rule 3 turns medial -CT- in Electionem into -i- (Eleiciòn).', en: 'democratic election', de: 'die freie Wahl', frAll: 'l’élection démocratique', cs: 'demokratické volby', la: 'comitia libera' }),
  entry({ id: 'law-right-statute', cat: 'civic', va: 'Drèit', pos: 'n.m.', latin: 'Directum (R1 + R3 + R6)', regionalNote: 'Classic Romance evolution Directum -> Drèit via syncope and Rule 3 (-CT- -> -IT).', en: 'constitutional right / law', de: 'das Grundrecht / Recht', frAll: 'le droit fondamental', cs: 'ústavní právo', la: 'ius civile' }),
  entry({ id: 'law-mountain-rescue', cat: 'civic', va: 'Secòrs Alpìn', pos: 'n.m.', latin: 'Succursus Alpinus (R1 + R6)', en: 'Alpine Mountain Rescue Service', de: 'die Bergwacht / Alpenrettung', frAll: 'le secours alpin en montagne', cs: 'horská záchranná služba', la: 'cohors salutis Alpinae' }),
  entry({ id: 'law-fire-brigade', cat: 'civic', va: 'Pompièrs', pos: 'n.m.pl.', latin: 'Pomparii (R1 + R4 + R6)', enUs: 'fire department / firefighters', enGb: 'fire brigade / firefighters', enCa: 'fire department / firefighters', de: 'die Feuerwehr', frAll: 'les sapeurs-pompiers', cs: 'hasičský sbor / hasiči', la: 'vigiles urbani' }),
  entry({ id: 'law-post-office', cat: 'civic', va: 'Puosta', pos: 'n.f.', latin: 'Posita (R4)', en: 'Republic Post Office', de: 'das Postamt', fr: 'la bureau de poste', frCa: 'le bureau de poste', cs: 'poštovní úřad / pošta', la: 'cursus publicus' }),
  entry({ id: 'law-accessibility-act', cat: 'civic', va: 'Accès Universàld', pos: 'n.m.', latin: 'Accessus Universalis (R1 + R2 + R6)', en: 'Universal Step-Free Access Guarantee', de: 'die universelle Barrierefreiheit', frAll: 'l’accessibilité universelle sans marches', cs: 'univerzální bezbariérový přístup', la: 'aditus planus universalis' }),

  // ==========================================================================
  // 5. HUMAN VIRTUES, HOSPITALITY & CONVERSATION NUANCE (`cat: 'greetings'`)
  // ==========================================================================
  entry({ id: 'virtue-gratitude', cat: 'greetings', va: 'Gratitùd', pos: 'n.f.', latin: 'Gratitudo (R1 + R5 + R6)', en: 'gratitude / heartfelt thanks', de: 'die Dankbarkeit', frAll: 'la gratitude / reconnaissance', cs: 'vděčnost', la: 'gratus animus' }),
  entry({ id: 'virtue-courage', cat: 'greetings', va: 'Coratdze', pos: 'n.m.', latin: 'Coraticum (R1)', en: 'quiet moral courage', de: 'der Mut / die Zivilcourage', frAll: 'le courage', cs: 'odvaha / statečnost', la: 'fortitudo animi' }),
  entry({ id: 'virtue-patience', cat: 'greetings', va: 'Paciència', pos: 'n.f.', latin: 'Patientia', en: 'patience', de: 'die Geduld', frAll: 'la patience', cs: 'trpělivost', la: 'patientia, patientiae (f.)' }),
  entry({ id: 'virtue-kindness', cat: 'greetings', va: 'Bontàld', pos: 'n.f.', latin: 'Bonitas / Bonitalis (R1 + R2 + R6)', en: 'kindness / gentle warmth', de: 'die Güte / Freundlichkeit', frAll: 'la bonté / bienveillance', cs: 'laskavost / dobrotivost', la: 'benignitas / humanitas' }),
  entry({ id: 'virtue-curiosity', cat: 'greetings', va: 'Curiozitàld', pos: 'n.f.', latin: 'Curiositas (R1 + R2 + R6)', en: 'intellectual curiosity', de: 'die Wissbegierde / Neugier', frAll: 'la curiosité', cs: 'zvídavost', la: 'studium sciendi' }),
  entry({ id: 'virtue-memory', cat: 'greetings', va: 'Memòria', pos: 'n.f.', latin: 'Memoria', en: 'remembrance / living memory', de: 'das Gedächtnis / Andenken', frAll: 'la mémoire / le souvenir', cs: 'paměť / vzpomínka', la: 'memoria, memoriae (f.)' }),
  entry({ id: 'virtue-promise', cat: 'greetings', va: 'Promessa', pos: 'n.f.', latin: 'Promissa', en: 'promise / solemn pledge', de: 'das Versprechen', frAll: 'la promesse', cs: 'slib / příslib', la: 'promissum / fides data' }),
  entry({ id: 'virtue-hospitality', cat: 'greetings', va: 'Ospitalitàld', pos: 'n.f.', latin: 'Hospitalitas (R1 + R2 + R6)', en: 'open-gate hospitality', de: 'die Gastfreundschaft', frAll: 'l’hospitalité', cs: 'pohostinnost', la: 'hospitalitas' }),
  entry({ id: 'virtue-harmony', cat: 'greetings', va: 'Armonia', pos: 'n.f.', latin: 'Harmonia', en: 'harmony / concord', de: 'die Harmonie / Eintracht', frAll: 'l’harmonie / la concorde', cs: 'soulad / harmonie', la: 'concordia' }),
  entry({ id: 'virtue-heritage', cat: 'greetings', va: 'Patrimòni', pos: 'n.m.', latin: 'Patrimonium (R1)', en: 'cultural & linguistic heritage', de: 'das Kulturerbe', frAll: 'le patrimoine culturel', cs: 'kulturní a jazykové dědictví', la: 'patrimonium maiorum' }),
  entry({ id: 'virtue-hope', cat: 'greetings', va: 'Esperança', pos: 'n.f.', latin: 'Sperantia', en: 'hope', de: 'die Hoffnung', frAll: 'l’espérance / l’espoir', cs: 'naděje', la: 'spes, spei (f.)' }),
  entry({ id: 'virtue-dawn', cat: 'greetings', va: 'Alba', pos: 'n.f.', latin: 'Alba Luce', en: 'Alpine dawn / daybreak', de: 'die Morgendämmerung', frAll: 'l’aube', cs: 'úsvit / svítání', la: 'aurora / prima lux' })
];
