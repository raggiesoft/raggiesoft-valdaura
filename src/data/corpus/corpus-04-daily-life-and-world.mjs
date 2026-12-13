/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/corpus/corpus-04-daily-life-and-world.mjs
 * Property: https://valdaura.raggiesoft.com & Lexicòn Valdauràn (All Platforms)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (FOR 100-LEVEL READERS):
 *   Completes the everyday dictionary corpus across eight tangible domains:
 *     1. `bakery`    — Food, Kitchen, Produce & Bakehouse Goods
 *     2. `home`      — Home, Rooms, Furniture, Clothing & Personal Objects
 *     3. `access`    — Human Body, Medicine & Step-Free Accessibility
 *     4. `education` — School, University, Books, Linguistics & History
 *     5. `transit`   — Trains, Buses, Travel, Luggage & Compass Directions
 *     6. `nature`    — Alpine Mountains, Weather, Trees, Flowers & Animals
 *     7. `castle`    — Medieval Architecture, Vaults & Craftsmanship
 *     8. `civic`     — Democratic Government, Law, Economy & Peace
 * ============================================================================
 */

import { entry } from './schema-and-phonetics.mjs';

export const CORPUS_04_ENTRIES = [
  // ==========================================================================
  // 1. FOOD, KITCHEN, PRODUCE & BAKEHOUSE (`cat: 'bakery'`)
  // ==========================================================================
  entry({ id: 'food-butter', cat: 'bakery', va: 'Burre', pos: 'n.m.', latin: 'Butyrum', en: 'butter', de: 'die Butter', frAll: 'le beurre', cs: 'máslo', la: 'butyrum' }),
  entry({ id: 'food-cheese', cat: 'bakery', va: 'Formatdze', pos: 'n.m.', latin: 'Formaticum', en: 'Alpine cheese', de: 'der Käse / Bergkäse', frAll: 'le fromage', cs: 'sýr', la: 'caseus, casei (m.)' }),
  entry({ id: 'food-soup', cat: 'bakery', va: 'Sopa', pos: 'n.f.', latin: 'Suppa', en: 'soup / warm broth', de: 'die Suppe', frAll: 'la soupe / le potage', cs: 'polévka', la: 'ius / sorbillum' }),
  entry({ id: 'food-apple', cat: 'bakery', va: 'Poma', pos: 'n.f.', latin: 'Poma', en: 'apple', de: 'der Apfel', frAll: 'la pomme', cs: 'jablko', la: 'malum / pomum' }),
  entry({ id: 'food-fruit', cat: 'bakery', va: 'Frùit', pos: 'n.m.', latin: 'Fructus (R1 + R3 + R6)', en: 'fruit', de: 'das Obst / die Frucht', frAll: 'le fruit', cs: 'ovoce', la: 'fructus, fructus (m.)' }),
  entry({ id: 'food-vegetables', cat: 'bakery', va: 'Legùms', pos: 'n.m.pl.', latin: 'Legumen (R6)', en: 'vegetables', de: 'das Gemüse', frAll: 'les légumes', cs: 'zelenina', la: 'olera / legumina' }),
  entry({ id: 'food-meat', cat: 'bakery', va: 'Carn', pos: 'n.f.', latin: 'Carnem (R1)', en: 'meat / roast', de: 'das Fleisch', frAll: 'la viande', cs: 'maso', la: 'caro, carnis (f.)' }),
  entry({ id: 'food-egg', cat: 'bakery', va: 'Uov', pos: 'n.m.', latin: 'Ovum (R1 + R4)', en: 'egg', de: 'das Ei', frAll: 'l’œuf', cs: 'vejce', la: 'ovum, ovi (n.)' }),
  entry({ id: 'food-cake', cat: 'bakery', va: 'Pastìs / Gastèld', pos: 'n.m.', latin: 'Pasticius / *Wastellum (R2 + R6)', aliases: { 'en-us': ['pastry', 'strudel', 'tart'] }, en: 'cake / pastry / strudel', de: 'der Kuchen / der Apfelstrudel', frAll: 'le gâteau / la pâtisserie', cs: 'koláč / dort / závin', la: 'placenta / libum' }),
  entry({ id: 'food-flour', cat: 'bakery', va: 'Farina', pos: 'n.f.', latin: 'Farina', en: 'flour', de: 'das Mehl', frAll: 'la farine', cs: 'mouka', la: 'farina, farinae (f.)' }),
  entry({ id: 'food-salt', cat: 'bakery', va: 'Sal', pos: 'n.f.', latin: 'Sal', en: 'salt', de: 'das Salz', frAll: 'le sel', cs: 'sůl', la: 'sal, salis (m.)' }),
  entry({ id: 'food-sugar', cat: 'bakery', va: 'Sucre', pos: 'n.m.', latin: 'Saccharum', en: 'sugar', de: 'der Zucker', frAll: 'le sucre', cs: 'cukr', la: 'saccharum' }),
  entry({ id: 'food-honey', cat: 'bakery', va: 'Mièld', pos: 'n.m.', latin: 'Mel / Mellem (R2 + R4 + R6)', en: 'mountain honey', de: 'der Berghonig / Honig', frAll: 'le miel', cs: 'med', la: 'mel, mellis (n.)' }),
  entry({ id: 'food-milk', cat: 'bakery', va: 'Lait', pos: 'n.m.', latin: 'Lactem (R1 + R3)', regionalNote: 'Rule 3 softens medial -CT- into -IT (Lact- -> Lait).', en: 'milk', de: 'die Milch', frAll: 'le lait', cs: 'mléko', la: 'lac, lactis (n.)' }),
  entry({ id: 'food-tea', cat: 'bakery', va: 'Tè', pos: 'n.m.', latin: 'Thea (R6)', en: 'tea / herbal infusion', de: 'der Tee / Kräutertee', frAll: 'le thé / la tisane', cs: 'čaj', la: 'thea / infusum herbarum' }),
  entry({ id: 'food-juice', cat: 'bakery', va: 'Dzus de poma', pos: 'n.m.', latin: 'Ius Pomi', en: 'apple juice', de: 'der Apfelsaft / die Apfelschorle', frAll: 'le jus de pomme', cs: 'jablečný džus / mošt', la: 'sucus pomorum' }),
  entry({ id: 'food-kitchen', cat: 'bakery', va: 'Cozina', pos: 'n.f.', latin: 'Coquina', en: 'kitchen', de: 'die Küche', frAll: 'la cuisine', cs: 'kuchyně', la: 'culina, culinae (f.)' }),
  entry({ id: 'food-cup-mug', cat: 'bakery', va: 'Tassa', pos: 'n.f.', latin: 'Tassa', aliases: { 'en-us': ['mug', 'cup'] }, en: 'cup / ceramic mug', de: 'die Tasse / der Becher', frAll: 'la tasse', cs: 'šálek / hrnek', la: 'poculum / scyphus' }),
  entry({ id: 'food-plate', cat: 'bakery', va: 'Plat / Assièta', pos: 'n.m.', latin: 'Plattus', en: 'plate / dish', de: 'der Teller', frAll: 'l’assiette / le plat', cs: 'talíř', la: 'patella / discus' }),
  entry({ id: 'food-spoon', cat: 'bakery', va: 'Culhièr', pos: 'n.m.', latin: 'Cochlearium (R1 + R4 + R6)', en: 'spoon', de: 'der Löffel', frAll: 'la cuillère', cs: 'lžíce', la: 'cochlear, cochlearis (n.)' }),
  entry({ id: 'food-fork', cat: 'bakery', va: 'Forqueta', pos: 'n.f.', latin: 'Furca', en: 'fork', de: 'die Gabel', frAll: 'la fourchette', cs: 'vidlička', la: 'furcula' }),
  entry({ id: 'food-knife', cat: 'bakery', va: 'Cotèld', pos: 'n.m.', latin: 'Cultellus (R1 + R2 + R6)', regionalNote: 'Rule 2 hardens -LL- into -LD (Cultellus -> Cotèld).', en: 'knife / pocketknife', de: 'das Messer / Taschenmesser', frAll: 'le couteau', cs: 'nůž', la: 'culter, cultri (m.)' }),

  // ==========================================================================
  // 2. HOME, ROOMS, CLOTHING & PERSONAL OBJECTS (`cat: 'home'`)
  // ==========================================================================
  entry({ id: 'home-house', cat: 'home', va: 'Casa / Maizòn', pos: 'n.f.', latin: 'Casa / Mansionem (R1 + R6)', aliases: { 'en-us': ['home', 'household'] }, en: 'house / home', de: 'das Haus / Zuhause', frAll: 'la maison / le foyer', cs: 'dům / domov', la: 'domus, domus (f.)' }),
  entry({ id: 'home-room', cat: 'home', va: 'Cambra', pos: 'n.f.', latin: 'Camera', aliases: { 'en-us': ['bedroom', 'chamber', 'suite'] }, en: 'room / bedroom', de: 'das Zimmer / Schlafzimmer', frAll: 'la chambre / la pièce', cs: 'pokoj / ložnice', la: 'cubiculum / camera' }),
  entry({ id: 'home-bed', cat: 'home', va: 'Lièit', pos: 'n.m.', latin: 'Lectum (R1 + R3 + R4)', regionalNote: 'Combines Rule 3 (-CT- -> -IT) and Rule 4 (short E -> IE): Lectum -> Lièit!', en: 'bed', de: 'das Bett', frAll: 'le lit', cs: 'postel / lůžko', la: 'lectus, lecti (m.)' }),
  entry({ id: 'home-bathroom', cat: 'home', va: 'Sala de banh', pos: 'n.f.', latin: 'Balneum', aliases: { 'en-us': ['shower', 'bathtub'] }, en: 'bathroom (roll-in shower & tub)', de: 'das Badezimmer', frAll: 'la salle de bain', cs: 'koupelna', la: 'balneum' }),
  entry({ id: 'home-table', cat: 'home', va: 'Taula', pos: 'n.f.', latin: 'Tabula', en: 'table / desk', de: 'der Tisch', frAll: 'la table', cs: 'stůl', la: 'mensa, mensae (f.)' }),
  entry({ id: 'home-chair', cat: 'home', va: 'Cadiera', pos: 'n.f.', latin: 'Cathedra (R4 + R5)', en: 'chair / seat', de: 'der Stuhl / Sitz', frAll: 'la chaise', cs: 'židle / sedadlo', la: 'sella, sellae (f.)' }),
  entry({ id: 'home-door', cat: 'home', va: 'Puorta', pos: 'n.f.', latin: 'Porta (R4)', en: 'door / doorway / gate', de: 'die Tür / das Tor', frAll: 'la porte', cs: 'dveře / brána', la: 'porta / ostium' }),
  entry({ id: 'home-window', cat: 'home', va: 'Fenèstra', pos: 'n.f.', latin: 'Fenestra', en: 'window', de: 'das Fenster', frAll: 'la fenêtre', cs: 'okno', la: 'fenestra, fenestrae (f.)' }),
  entry({ id: 'home-stairs', cat: 'home', va: 'Escalièr', pos: 'n.m.', latin: 'Scalarium (R1 + R4 + R6)', aliases: { 'en-us': ['staircase', 'steps', 'spiral stairs'] }, en: 'stairs / staircase', de: 'die Treppe / Stufen', frAll: 'l’escalier / les marches', cs: 'schody / schodiště', la: 'scalae, scalarum (f.pl.)' }),
  entry({ id: 'home-basement', cat: 'home', va: 'Soterràn / Sossòl', pos: 'n.m.', latin: 'Subterraneum (R1 + R6)', enUs: 'basement / lower level', enGb: 'basement / lower ground floor', enCa: 'basement', de: 'das Untergeschoss / der Keller', frAll: 'le sous-sol', cs: 'suterén / sklep', la: 'hypogeum' }),
  entry({ id: 'home-floor-story', cat: 'home', va: 'Estatdze', pos: 'n.m.', latin: 'Staticum', aliases: { 'en-gb': ['storey', 'first floor'] }, enUs: 'floor / story (of a building)', enGb: 'floor / storey', enCa: 'floor / storey', de: 'das Stockwerk / die Etage', frAll: 'l’étage', cs: 'patro / podlaží', la: 'tabulatum' }),
  entry({ id: 'home-lamp-lantern', cat: 'home', va: 'Lantèrna / Lampa', pos: 'n.f.', latin: 'Lanterna', aliases: { 'en-us': ['light', 'night-light'] }, en: 'lantern / warm lamp', de: 'die Laterne / Lampe', frAll: 'la lanterne / la lampe', cs: 'lucerna / lampa', la: 'lanterna / lucerna (f.)' }),
  entry({ id: 'home-coat', cat: 'home', va: 'Mantèld', pos: 'n.m.', latin: 'Mantellum (R1 + R2 + R6)', aliases: { 'en-us': ['jacket', 'parka', 'windbreaker'] }, en: 'coat / winter jacket', de: 'der Mantel / die Jacke', frAll: 'le manteau / le blouson', cs: 'kabát / bunda', la: 'pallium / paenula' }),
  entry({ id: 'home-shirt', cat: 'home', va: 'Camiza', pos: 'n.f.', latin: 'Camisia', en: 'shirt / blouse', de: 'das Hemd / die Bluse', frAll: 'la chemise / le chandail léger', cs: 'košile / halenka', la: 'tunica, tunicae (f.)' }),
  entry({ id: 'home-pants', cat: 'home', va: 'Pantalòns', pos: 'n.m.pl.', latin: 'Pantalones (R6)', aliases: { 'en-gb': ['trousers'], 'en-us': ['jeans', 'slacks'] }, enUs: 'pants / jeans', enGb: 'trousers / jeans', enCa: 'pants / jeans', de: 'die Hose / Jeans', frAll: 'le pantalon / le jean', cs: 'kalhoty / džíny', la: 'bracae, bracarum (f.pl.)' }),
  entry({ id: 'home-shoes', cat: 'home', va: 'Sabatas', pos: 'n.f.pl.', latin: '*Sabbata', aliases: { 'en-us': ['sneakers', 'boots'], 'en-gb': ['trainers', 'boots'] }, enUs: 'shoes / sneakers', enGb: 'shoes / trainers', enCa: 'shoes / runners', de: 'die Schuhe / Turnschuhe', fr: 'les chaussures / baskets', frCa: 'les souliers / espadrilles', cs: 'boty / tenisky', la: 'calcei, calceorum (m.pl.)' }),
  entry({ id: 'home-hat-cap', cat: 'home', va: 'Capèld / Casqueta', pos: 'n.m.', latin: 'Cappellus (R1 + R2 + R6)', aliases: { 'fr-ca': ['tuque'], 'en-ca': ['toque'] }, enUs: 'hat / knit cap', enGb: 'hat / woollen cap', enCa: 'hat / toque', de: 'der Hut / die Mütze', fr: 'le chapeau / le bonnet', frCa: 'le chapeau / la tuque', cs: 'klobouk / čepice', la: 'pilleus / petasus' }),
  entry({ id: 'home-glasses', cat: 'home', va: 'Lunetas', pos: 'n.f.pl.', latin: 'Lunettae', aliases: { 'en-gb': ['spectacles'], 'en-us': ['eyeglasses', 'reading glasses'] }, enUs: 'glasses / eyeglasses', enGb: 'glasses / spectacles', enCa: 'glasses / eyeglasses', de: 'die Brille', frAll: 'les lunettes', cs: 'brýle', la: 'perspicilla' }),
  entry({ id: 'home-backpack', cat: 'home', va: 'Sac d’esquina', pos: 'n.m.', latin: 'Saccus', aliases: { 'en-gb': ['rucksack'] }, enUs: 'backpack / messenger bag', enGb: 'rucksack / backpack', enCa: 'backpack', de: 'der Rucksack / die Tasche', frAll: 'le sac à dos', cs: 'batoh', la: 'saccus dorsualis' }),
  entry({ id: 'home-laptop', cat: 'home', va: 'Ordenaduor portatìld', pos: 'n.m.', latin: 'Ordinator Portatilis (R1 + R2 + R4 + R6)', aliases: { 'en-us': ['computer', 'laptop', 'notebook'] }, en: 'portable laptop computer', de: 'der tragbare Computer / Laptop', frAll: 'l’ordinateur portable', cs: 'přenosný počítač / notebook', la: 'computatrum gestabile' }),
  entry({ id: 'home-compass', cat: 'home', va: 'Bossòla', pos: 'n.f.', latin: '*Buxida -> Bossòla', en: 'brass pocket compass (1912 heirloom)', de: 'der Taschenkompass', frAll: 'la boussole de poche', cs: 'kapesní kompas', la: 'pyxis nautica' }),

  // ==========================================================================
  // 3. HUMAN BODY, HEALTH & STEP-FREE ACCESSIBILITY (`cat: 'access'`)
  // ==========================================================================
  entry({ id: 'body-head', cat: 'access', va: 'Cap / Tèsta', pos: 'n.m.', latin: 'Caput / Testa', en: 'head', de: 'der Kopf', frAll: 'la tête', cs: 'hlava', la: 'caput, capitis (n.)' }),
  entry({ id: 'body-eye', cat: 'access', va: 'Uèld', pos: 'n.m.', plural: 'Uèlds', latin: 'Oculus -> *Oclus (R2 + R4)', regionalNote: 'Eye-level 75 cm museum design (« a nivèld d’uèld ») honors seated wheelchair sightlines.', aliases: { 'en-us': ['eyes', 'sight'] }, en: 'eye', de: 'das Auge', frAll: 'l’œil (pl. les yeux)', cs: 'oko (pl. oči)', la: 'oculus, oculi (m.)' }),
  entry({ id: 'body-ear', cat: 'access', va: 'Aurelha', pos: 'n.f.', latin: 'Auricula', aliases: { 'en-us': ['ears'] }, en: 'ear', de: 'das Ohr', frAll: 'l’oreille', cs: 'ucho', la: 'auris, auris (f.)' }),
  entry({ id: 'body-hand', cat: 'access', va: 'Man', pos: 'n.f.', plural: 'Mans', latin: 'Manus (R1)', aliases: { 'en-us': ['hands'] }, en: 'hand', de: 'die Hand', frAll: 'la main', cs: 'ruka', la: 'manus, manus (f.)' }),
  entry({ id: 'body-arm', cat: 'access', va: 'Braç', pos: 'n.m.', latin: 'Bracchium (R1)', en: 'arm / forearm', de: 'der Arm', frAll: 'le bras', cs: 'paže / rámě', la: 'bracchium, bracchii (n.)' }),
  entry({ id: 'body-leg', cat: 'access', va: 'Camba', pos: 'n.f.', latin: 'Camba', en: 'leg', de: 'das Bein', frAll: 'la jambe', cs: 'noha', la: 'crus, cruris (n.)' }),
  entry({ id: 'body-heart', cat: 'access', va: 'Cuor', pos: 'n.m.', latin: 'Cor (R4)', regionalNote: 'Rule 4 diphthongizes stressed short O into UO (Cor -> Cuor).', en: 'heart', de: 'das Herz', frAll: 'le cœur', cs: 'srdce', la: 'cor, cordis (n.)' }),
  entry({ id: 'body-voice', cat: 'access', va: 'Votz', pos: 'n.f.', latin: 'Vocem (R1)', en: 'voice (spoken or typed communication)', de: 'die Stimme', frAll: 'la voix', cs: 'hlas', la: 'vox, vocis (f.)' }),
  entry({ id: 'health-health', cat: 'access', va: 'Santàld', pos: 'n.f.', latin: 'Sanitas / Sanitalis (R1 + R2 + R6)', en: 'health / well-being', de: 'die Gesundheit', frAll: 'la santé', cs: 'zdraví', la: 'salus / valetudo (f.)' }),
  entry({ id: 'health-doctor', cat: 'access', va: 'Medecìn / Medecina', pos: 'n.', latin: 'Medicus (R6)', aliases: { 'en-us': ['physician'] }, en: 'doctor / physician', de: 'der Arzt / die Ärztin', frAll: 'le médecin / le docteur', cs: 'lékař / lékařka', la: 'medicus, medici (m.)' }),
  entry({ id: 'health-nurse', cat: 'access', va: 'Enfermièr / Enfermiera', pos: 'n.', latin: 'Infirmarius (R1 + R4 + R6)', en: 'nurse / clinical caregiver', de: 'der Krankenpfleger / die Krankenschwester', frAll: 'l’infirmier / l’infirmière', cs: 'zdravotní sestra / ošetřovatel', la: 'nosocomus / curatrix' }),
  entry({ id: 'health-medicine', cat: 'access', va: 'Medicamènt', pos: 'n.m.', latin: 'Medicamentum (R1 + R6)', aliases: { 'en-us': ['medication', 'prescription'] }, en: 'medicine / daily medication', de: 'das Medikament / die Arznei', frAll: 'le médicament', cs: 'lék / medikace', la: 'medicamentum, medicamenti (n.)' }),
  entry({ id: 'access-ramp', cat: 'access', va: 'Rampa', pos: 'n.f.', latin: '*Rampa', en: 'wheelchair ramp / gentle incline', de: 'die Rollstuhlrampe / Rampe', frAll: 'la rampe d’accès', cs: 'nájezdová rampa', la: 'clivus lenis / ascensus planus' }),
  entry({ id: 'access-alcohol-free', cat: 'access', va: 'Sensa alcòl', pos: 'phr.', latin: 'Sine Alcohole', aliases: { 'en-us': ['non-alcoholic', 'zero alcohol'] }, en: 'alcohol-free / non-alcoholic', de: 'alkoholfrei (0,0 %)', frAll: 'sans alcool', cs: 'nealkoholický', la: 'sine alcohole' }),
  entry({ id: 'access-rest', cat: 'access', va: 'Repàus', pos: 'n.m.', latin: 'Repausum (R1 + R6)', en: 'rest / sensory break', de: 'die Ruhe / Erholungspause', frAll: 'le repos / la pause calme', cs: 'odpočinek / klid', la: 'quies, quietis (f.)' }),

  // ==========================================================================
  // 4. SCHOOL, UNIVERSITY, BOOKS & LINGUISTICS (`cat: 'education'`)
  // ==========================================================================
  entry({ id: 'edu-school', cat: 'education', va: 'Scòla', pos: 'n.f.', latin: 'Schola', en: 'school', de: 'die Schule', frAll: 'l’école', cs: 'škola', la: 'schola / ludus litterarius' }),
  entry({ id: 'edu-classroom', cat: 'education', va: 'Sala de classa', pos: 'n.f.', latin: 'Classis', en: 'classroom / lecture hall', de: 'das Klassenzimmer / der Hörsaal', frAll: 'la salle de classe / l’amphithéâtre', cs: 'třída / posluchárna', la: 'auditorium' }),
  entry({ id: 'edu-book', cat: 'education', va: 'Libre', pos: 'n.m.', latin: 'Librum (R1)', en: 'book / novel', de: 'das Buch / der Roman', frAll: 'le livre / le roman', cs: 'kniha / román', la: 'liber, libri (m.)' }),
  entry({ id: 'edu-page', cat: 'education', va: 'Padzina', pos: 'n.f.', latin: 'Pagina', regionalNote: 'Root of « La Règla de las Duas Padzinas » (Valdaura’s mandatory Two-Page historical sourcebook rule).', en: 'page', de: 'die Seite / Buchseite', frAll: 'la page', cs: 'stránka / strana', la: 'pagina, paginae (f.)' }),
  entry({ id: 'edu-paper', cat: 'education', va: 'Papièr', pos: 'n.m.', latin: 'Papyrus (R4 + R6)', en: 'paper / parchment sheet', de: 'das Papier / Pergament', frAll: 'le papier / le feuillet', cs: 'papír / list', la: 'charta / membrana' }),
  entry({ id: 'edu-pen', cat: 'education', va: 'Pluma / Estilò', pos: 'n.f.', latin: 'Pluma / Stylus (R6)', aliases: { 'en-us': ['pencil', 'fountain pen'] }, en: 'pen / fountain pen', de: 'der Stift / Füllfederhalter', frAll: 'le stylo / la plume', cs: 'pero / tužka', la: 'stilus / calamus' }),
  entry({ id: 'edu-dictionary', cat: 'education', va: 'Diccionari / Lexicòn', pos: 'n.m.', latin: 'Dictionarium / Lexicon (R6)', aliases: { 'en-us': ['lexicon', 'glossary', 'vocabulary'] }, en: 'dictionary / lexicon', de: 'das Wörterbuch / Lexikon', frAll: 'le dictionnaire / le lexique', cs: 'slovník / lexikon', la: 'lexicon / vocabularium' }),
  entry({ id: 'edu-word', cat: 'education', va: 'Mot / Paraula', pos: 'n.m.', latin: 'Mutum / Parabola', en: 'word', de: 'das Wort', frAll: 'le mot / la parole', cs: 'slovo', la: 'verbum / vocabulum' }),
  entry({ id: 'edu-sentence', cat: 'education', va: 'Frasa', pos: 'n.f.', latin: 'Phrasis', en: 'sentence / phrase', de: 'der Satz / die Redewendung', frAll: 'la phrase', cs: 'věta / fráze', la: 'sententia / locutio' }),
  entry({ id: 'edu-translation', cat: 'education', va: 'Traducciòn', pos: 'n.f.', latin: 'Traductionem (R1 + R6)', aliases: { 'en-us': ['translate'] }, en: 'translation', de: 'die Übersetzung', frAll: 'la traduction', cs: 'překlad', la: 'interpretatio / translatio' }),
  entry({ id: 'edu-history', cat: 'education', va: 'Istòria', pos: 'n.f.', latin: 'Historia', en: 'history', de: 'die Geschichte', frAll: 'l’histoire', cs: 'historie / dějiny', la: 'historia, historiae (f.)' }),
  entry({ id: 'edu-truth', cat: 'education', va: 'Veritàld', pos: 'n.f.', latin: 'Veritas / Veritalis (R1 + R2 + R6)', en: 'truth / historical record', de: 'die Wahrheit', frAll: 'la vérité', cs: 'pravda', la: 'veritas, veritatis (f.)' }),
  entry({ id: 'edu-letter-mail', cat: 'education', va: 'Letra', pos: 'n.f.', latin: 'Littera', aliases: { 'en-us': ['envelope', 'mail', 'courier'] }, en: 'letter / courier dispatch', de: 'der Brief / Buchstabe', frAll: 'la lettre / le courrier', cs: 'dopis / písmeno', la: 'epistula / littera (f.)' }),

  // ==========================================================================
  // 5. TRAINS, BUSES, TRAVEL & DIRECTIONS (`cat: 'transit'`)
  // ==========================================================================
  entry({ id: 'tr-train', cat: 'transit', va: 'Tren', pos: 'n.m.', plural: 'Trens', latin: 'Trahere -> Tren', en: 'train / electric railcar', de: 'der Zug / die Bahn', frAll: 'le train', cs: 'vlak', la: 'tramen / series curruum' }),
  entry({ id: 'tr-bus', cat: 'transit', va: 'Autobùs', pos: 'n.m.', plural: 'Autobùs', latin: 'Autobus (R6)', aliases: { 'en-gb': ['coach'], 'en-us': ['shuttle'] }, enUs: 'bus / low-floor shuttle', enGb: 'bus / low-floor coach', enCa: 'bus / shuttle', de: 'der Bus / Niederflurbus', frAll: 'l’autobus / la navette', cs: 'autobus', la: 'autoraeda publica' }),
  entry({ id: 'tr-car', cat: 'transit', va: 'Automòbild / Vèitura', pos: 'n.f.', latin: 'Automobilis (R1 + R2)', aliases: { 'fr-ca': ['char', 'auto'], 'en-us': ['automobile', 'vehicle'] }, en: 'car / automobile', de: 'das Auto / der Wagen', fr: 'la voiture / l’automobile', frCa: 'l’auto / la voiture (fam. un char)', cs: 'auto / automobil', la: 'autocinetum / raeda' }),
  entry({ id: 'tr-bicycle', cat: 'transit', va: 'Bicicleta', pos: 'n.f.', latin: 'Bicyclus', aliases: { 'en-us': ['bike'] }, en: 'bicycle', de: 'das Fahrrad / Rad', fr: 'le vélo / la bicyclette', frCa: 'la bicyclette / le vélo', cs: 'jízdní kolo', la: 'birota, birotae (f.)' }),
  entry({ id: 'tr-ticket', cat: 'transit', va: 'Bilhèt', pos: 'n.m.', latin: 'Bulla -> Bilhèt (R6)', en: 'ticket / museum pass', de: 'die Fahrkarte / Eintrittskarte', frAll: 'le billet', cs: 'jízdenka / vstupenka', la: 'tessera, tesserae (f.)' }),
  entry({ id: 'tr-passport', cat: 'transit', va: 'Passapuort', pos: 'n.m.', latin: 'Passa-Portam (R1 + R4)', en: 'passport', de: 'der Reisepass / Pass', frAll: 'le passeport', cs: 'cestovní pas', la: 'diploma viatorium' }),
  entry({ id: 'tr-suitcase-luggage', cat: 'transit', va: 'Valiza / Bagatdzes', pos: 'n.f.', latin: 'Valisia', aliases: { 'en-us': ['baggage', 'luggage', 'suitcase'] }, en: 'suitcase / luggage', de: 'der Koffer / das Gepäck', frAll: 'la valise / les bagages', cs: 'kufr / zavazadla', la: 'sarcina, sarcinae (f.)' }),
  entry({ id: 'tr-tunnel', cat: 'transit', va: 'Tunèld', pos: 'n.m.', latin: 'Tonellum -> Tunèld (R2 + R6)', en: 'tunnel / heated underground passage', de: 'der Tunnel', frAll: 'le tunnel', cs: 'tunel', la: 'cuniculus subterraneus' }),
  entry({ id: 'tr-map', cat: 'transit', va: 'Mapa / Carta', pos: 'n.f.', latin: 'Mappa', en: 'map / rail network diagram', de: 'die Karte / der Netzplan', frAll: 'la carte / le plan', cs: 'mapa / plán sítě', la: 'tabula geographica' }),
  entry({ id: 'dir-north', cat: 'transit', va: 'Nòrd', pos: 'n.m.', latin: 'Septentrio', en: 'north', de: 'der Norden', frAll: 'le nord', cs: 'sever', la: 'septentrio' }),
  entry({ id: 'dir-south', cat: 'transit', va: 'Sud / Mièdz-dzòrn', pos: 'n.m.', latin: 'Meridies', en: 'south', de: 'der Süden', frAll: 'le sud', cs: 'jih', la: 'meridies / auster' }),
  entry({ id: 'dir-east', cat: 'transit', va: 'Èst / Oriènt', pos: 'n.m.', latin: 'Oriens (R6)', en: 'east', de: 'der Osten', frAll: 'l’est / l’orient', cs: 'východ', la: 'oriens, orientis (m.)' }),
  entry({ id: 'dir-west', cat: 'transit', va: 'Oèst / Occidènt', pos: 'n.m.', latin: 'Occidens (R6)', en: 'west', de: 'der Westen', frAll: 'l’ouest / l’occident', cs: 'západ', la: 'occidens, occidentis (m.)' }),
  entry({ id: 'dir-left', cat: 'transit', va: 'Esquèrra', pos: 'n.f.', latin: 'Sinistra', en: 'left (to the left)', de: 'links', frAll: 'gauche (à gauche)', cs: 'vlevo / doleva', la: 'sinistra (ad sinistram)' }),
  entry({ id: 'dir-right', cat: 'transit', va: 'Drèita', pos: 'n.f.', latin: 'Directa (R3)', regionalNote: 'Rule 3 softens -CT- into -IT (Directa -> Drèita); all Valdauran roads obey Right-Hand Traffic.', en: 'right (to the right)', de: 'rechts', frAll: 'droite (à droite)', cs: 'vpravo / doprava', la: 'dextra (ad dextram)' }),

  // ==========================================================================
  // 6. ALPINE GEOGRAPHY, WEATHER & ANIMALS (`cat: 'nature'`)
  // ==========================================================================
  entry({ id: 'nat-mountain', cat: 'nature', va: 'Montanha', pos: 'n.f.', latin: 'Montanea', aliases: { 'en-us': ['alps', 'peak', 'mountains'] }, en: 'mountain / Alpine peak', de: 'der Berg / das Gebirge', frAll: 'la montagne', cs: 'hora / pohoří', la: 'mons, montis (m.)' }),
  entry({ id: 'nat-river', cat: 'nature', va: 'Rìu', pos: 'n.m.', latin: 'Rivus (R1 + R6)', en: 'river / Alpine stream', de: 'der Fluss / Gebirgsbach', frAll: 'la rivière / le fleuve', cs: 'řeka / potok', la: 'flumen / rivus' }),
  entry({ id: 'nat-gorge-pass', cat: 'nature', va: 'Gòrdza / Còld', pos: 'n.f.', latin: 'Gurga / Collis (R2)', aliases: { 'en-us': ['pass', 'canyon', 'cliff'] }, en: 'river gorge / mountain pass', de: 'die Schlucht / der Gebirgspass', frAll: 'la gorge / le col', cs: 'soutěska / průsmyk', la: 'fauces / saltus montanus' }),
  entry({ id: 'nat-forest', cat: 'nature', va: 'Forèst / Bòsc', pos: 'n.f.', latin: 'Forestis (R1 + R6)', aliases: { 'en-us': ['woods', 'pine forest'] }, en: 'forest / Alpine woods', de: 'der Wald / Bergwald', frAll: 'la forêt / le bois', cs: 'les / hvozd', la: 'silva, silvae (f.)' }),
  entry({ id: 'nat-tree-pine', cat: 'nature', va: 'Arbre / Pin', pos: 'n.m.', latin: 'Arbor / Pinus', aliases: { 'en-us': ['pine', 'spruce', 'larch'] }, en: 'tree / Alpine pine', de: 'der Baum / die Kiefer', frAll: 'l’arbre / le pin', cs: 'strom / borovice', la: 'arbor / pinus (f.)' }),
  entry({ id: 'nat-orchard', cat: 'nature', va: 'Verdzèr', pos: 'n.m.', latin: 'Viridiarium (R1 + R6)', en: 'apple orchard', de: 'der Obstgarten / Apfelgarten', frAll: 'le verger', cs: 'jabloňový sad', la: 'pomarium, pomarii (n.)' }),
  entry({ id: 'nat-flower', cat: 'nature', va: 'Flor', pos: 'n.f.', latin: 'Florem (R1)', aliases: { 'en-us': ['edelweiss', 'rose'] }, en: 'flower / Alpine edelweiss', de: 'die Blume / das Edelweiß', frAll: 'la fleur / l’edelweiss', cs: 'květina / protěž alpská', la: 'flos, floris (m.)' }),
  entry({ id: 'nat-sky', cat: 'nature', va: 'Cièld', pos: 'n.m.', latin: 'Caelum (R1 + R2 + R4 + R6)', regionalNote: 'Combines Rule 2 (-L -> -LD) and Rule 4 (AE/E -> IE): Caelum -> Cièld.', en: 'sky / heaven', de: 'der Himmel', frAll: 'le ciel', cs: 'nebe / obloha', la: 'caelum, caeli (n.)' }),
  entry({ id: 'nat-sun', cat: 'nature', va: 'Solèld', pos: 'n.m.', latin: 'Soliculus (R1 + R2 + R6)', en: 'sun / sunshine', de: 'die Sonne', frAll: 'le soleil', cs: 'slunce', la: 'sol, solis (m.)' }),
  entry({ id: 'nat-moon', cat: 'nature', va: 'Luna', pos: 'n.f.', latin: 'Luna', en: 'moon', de: 'der Mond', frAll: 'la lune', cs: 'měsíc / luna', la: 'luna, lunae (f.)' }),
  entry({ id: 'nat-star', cat: 'nature', va: 'Estèla', pos: 'n.f.', latin: 'Stella', en: 'star', de: 'der Stern', frAll: 'l’étoile', cs: 'hvězda', la: 'stella, stellae (f.)' }),
  entry({ id: 'nat-snow', cat: 'nature', va: 'Nèu', pos: 'n.f.', latin: 'Nivem (R1 + R5)', en: 'snow', de: 'der Schnee', frAll: 'la neige', cs: 'sníh', la: 'nix, nivis (f.)' }),
  entry({ id: 'nat-rain', cat: 'nature', va: 'Pluèdza', pos: 'n.f.', latin: 'Pluvia', en: 'rain', de: 'der Regen', frAll: 'la pluie', cs: 'déšť', la: 'pluvia / imber' }),
  entry({ id: 'nat-wind', cat: 'nature', va: 'Vent', pos: 'n.m.', latin: 'Ventus (R1)', en: 'wind / mountain breeze', de: 'der Wind', frAll: 'le vent', cs: 'vítr', la: 'ventus, venti (m.)' }),
  entry({ id: 'nat-mist-fog', cat: 'nature', va: 'Bruma', pos: 'n.f.', latin: 'Bruma', en: 'morning mist / fog', de: 'der Nebel / Dunst', frAll: 'la brume / le brouillard', cs: 'mlha / opar', la: 'nebula, nebulae (f.)' }),
  entry({ id: 'nat-fire-flame', cat: 'nature', va: 'Fuoc / Flama', pos: 'n.m.', latin: 'Focus (R1 + R4)', regionalNote: 'Rule 4 breaks short stressed O into UO (Focus -> Fuoc).', en: 'fire / eternal flame', de: 'das Feuer / die Flamme', frAll: 'le feu / la flamme', cs: 'oheň / věčný plamen', la: 'ignis / flamma' }),
  entry({ id: 'nat-dog', cat: 'nature', va: 'Can / Gos', pos: 'n.m.', latin: 'Canis (R1)', aliases: { 'en-us': ['dogs', 'puppy'] }, en: 'dog', de: 'der Hund', frAll: 'le chien', cs: 'pes', la: 'canis, canis (c.)' }),
  entry({ id: 'nat-cat', cat: 'nature', va: 'Gat / Gata', pos: 'n.', latin: 'Cattus (R1 + R5)', aliases: { 'en-us': ['cats', 'kitten'] }, en: 'cat', de: 'die Katze', frAll: 'le chat / la chatte', cs: 'kočka', la: 'feles, felis (f.)' }),
  entry({ id: 'nat-horse', cat: 'nature', va: 'Cavàld', pos: 'n.m.', latin: 'Caballus (R1 + R2 + R5 + R6)', regionalNote: 'Textbook Rule 2 (-LL- -> -LD) + Rule 5 (-B- -> -V-) + Rule 6: Caballus -> Cavàld!', en: 'horse', de: 'das Pferd', frAll: 'le cheval', cs: 'kůň', la: 'equus / caballus (m.)' }),
  entry({ id: 'nat-bird', cat: 'nature', va: 'Aucèld', pos: 'n.m.', latin: 'Avicellus (R1 + R2 + R6)', en: 'bird', de: 'der Vogel', frAll: 'l’oiseau', cs: 'pták', la: 'avis, avis (f.)' }),

  // ==========================================================================
  // 7. CASTLE, STONEWORK, ARCHIVES & HERITAGE (`cat: 'castle'`)
  // ==========================================================================
  entry({ id: 'cas-courtyard', cat: 'castle', va: 'Cort', pos: 'n.f.', latin: 'Cohortem (R1)', aliases: { 'en-us': ['bailey', 'plaza', 'quad'] }, en: 'courtyard / castle bailey', de: 'der Burghof / Hof', frAll: 'la cour du château', cs: 'nádvoří', la: 'area / cohors' }),
  entry({ id: 'cas-watchtower', cat: 'castle', va: 'Tor de gàrdia', pos: 'n.f.', latin: 'Turris', aliases: { 'en-us': ['tower', 'turret', 'battlements', 'parapet'] }, en: 'watchtower / stone turret', de: 'der Wachturm / Wehrturm', frAll: 'la tour de guet', cs: 'strážní věž / hláska', la: 'turris speculatoria' }),
  entry({ id: 'cas-wall', cat: 'castle', va: 'Mur / Muralha', pos: 'n.m.', latin: 'Murus / Muralia', aliases: { 'en-us': ['rampart', 'curtain wall'] }, en: 'stone wall / curtain rampart', de: 'die Mauer / Ringmauer', frAll: 'le mur / la muraille', cs: 'zeď / hradba', la: 'murus / moenia' }),
  entry({ id: 'cas-roof-slate', cat: 'castle', va: 'Tèit de lauzas', pos: 'n.m.', latin: 'Tectum (R1 + R3)', regionalNote: 'Rule 3 softens -CT- into -IT (Tectum -> Tèit).', aliases: { 'en-us': ['roof', 'slate'] }, en: 'Alpine slate roof', de: 'das Schieferdach / Dach', frAll: 'le toit d’ardoise', cs: 'břidlicová střecha', la: 'tectum ardesiacum' }),
  entry({ id: 'cas-vitrine', cat: 'castle', va: 'Vitrina', pos: 'n.f.', latin: 'Vitrum', aliases: { 'en-us': ['display case', 'glass case'] }, en: 'museum display case (75 cm canted vitrine)', de: 'die Museumsvitrine (75 cm Sitzaugenhöhe)', frAll: 'la vitrine de musée (à 75 cm)', cs: 'muzejní vitrína (ve výšce 75 cm)', la: 'theca vitrea' }),
  entry({ id: 'cas-crown-circlet', cat: 'castle', va: 'Coròna Comtàld', pos: 'n.f.', latin: 'Corona Comitalis (R2 + R6)', en: 'Comital Circlet (14th-c. gold-and-pearl artifact)', de: 'die Grafenkrone (Museumsstück aus dem 14. Jh.)', frAll: 'la couronne comtale (joyau du XIVe siècle)', cs: 'hraběcí koruna (klenot ze 14. století)', la: 'corona comitalis' }),
  entry({ id: 'cas-seal', cat: 'castle', va: 'Sadzèld de cera', pos: 'n.m.', latin: 'Sigillum Cerae (R1 + R2 + R6)', en: 'wax seal / Hague Apostille seal', de: 'das Wachssiegel / die Apostille', frAll: 'le sceau de cire / l’apostille', cs: 'vosková pečeť / apostila', la: 'sigillum cereum' }),
  entry({ id: 'cas-chest-vault', cat: 'castle', va: 'Còfre de ròure', pos: 'n.m.', latin: 'Cophinus Roboris', en: 'oak treasury chest (42 sealed 1938 chests)', de: 'die Eichentruhe / Schatztruhe', frAll: 'le coffre de chêne', cs: 'dubová pokladní truhla', la: 'arca quernea' }),
  entry({ id: 'cas-bell', cat: 'castle', va: 'Campana', pos: 'n.f.', latin: 'Campana', en: 'bronze Sanctuary Bell', de: 'die Zufluchtsglocke / Glocke', frAll: 'la cloche du sanctuaire', cs: 'bronzový zvon útočiště', la: 'campana aenea' }),
  entry({ id: 'cas-castellan', cat: 'castle', va: 'Castelàn', pos: 'n.m.', latin: 'Castellanus (R1 + R6)', en: 'castellan / chief castle steward', de: 'der Burgvogt / Kastellan', frAll: 'le châtelain / l’intendant du château', cs: 'kastelán / správce hradu', la: 'castellanus' }),

  // ==========================================================================
  // 8. DEMOCRATIC REPUBLIC, LAW, ECONOMY & PEACE (`cat: 'civic'`)
  // ==========================================================================
  entry({ id: 'civ-country-nation', cat: 'civic', va: 'Paìs / Naciòn', pos: 'n.m.', latin: 'Pagensis / Nationem (R6)', aliases: { 'en-us': ['country', 'nation', 'state'] }, en: 'country / democratic nation', de: 'das Land / die Nation', frAll: 'le pays / la nation', cs: 'země / národ', la: 'patria / natio' }),
  entry({ id: 'civ-city-capital', cat: 'civic', va: 'Ciutàld / Capitàlda', pos: 'n.f.', latin: 'Civitas / Capitalis (R1 + R2 + R6)', aliases: { 'en-us': ['city', 'town', 'capital', 'village'] }, en: 'city / capital', de: 'die Stadt / Hauptstadt', frAll: 'la ville / la capitale', cs: 'město / hlavní město', la: 'urbs, urbis (f.)' }),
  entry({ id: 'civ-village', cat: 'civic', va: 'Vilatdze', pos: 'n.m.', latin: 'Villaticum', en: 'Alpine village', de: 'das Dorf / Bergdorf', frAll: 'le village', cs: 'vesnice / obec', la: 'vicus, vici (m.)' }),
  entry({ id: 'civ-parliament', cat: 'civic', va: 'Parlamènt', pos: 'n.m.', latin: 'Parlamentum (R1 + R6)', en: 'National Parliament (elected legislature)', de: 'das Parlament / die Volksvertretung', frAll: 'le Parlement national', cs: 'Národní parlament', la: 'senatus / conventus legumlatorum' }),
  entry({ id: 'civ-court-law', cat: 'civic', va: 'Còrt Suprema', pos: 'n.f.', latin: 'Cohors Suprema', aliases: { 'en-us': ['court', 'high court', 'justice'] }, en: 'Supreme Constitutional Court', de: 'der Oberste Verfassungsgerichtshof', frAll: 'la Cour suprême constitutionnelle', cs: 'Nejvyšší ústavní soud', la: 'curia suprema' }),
  entry({ id: 'civ-law', cat: 'civic', va: 'Lei', pos: 'n.f.', latin: 'Legem (R1)', en: 'law / statute', de: 'das Gesetz / das Recht', frAll: 'la loi / le droit', cs: 'zákon / právo', la: 'lex, legis (f.)' }),
  entry({ id: 'civ-freedom', cat: 'civic', va: 'Libertàld', pos: 'n.f.', latin: 'Libertas / Libertalis (R1 + R2 + R6)', aliases: { 'en-us': ['freedom', 'liberty'] }, en: 'freedom / liberty', de: 'die Freiheit', frAll: 'la liberté', cs: 'svoboda', la: 'libertas, libertatis (f.)' }),
  entry({ id: 'civ-peace', cat: 'civic', va: 'Patz', pos: 'n.f.', latin: 'Pacem (R1)', en: 'peace', de: 'der Frieden', frAll: 'la paix', cs: 'mír / pokoj', la: 'pax, pacis (f.)' }),
  entry({ id: 'civ-democracy', cat: 'civic', va: 'Democracia', pos: 'n.f.', latin: 'Democratia', en: 'constitutional democracy', de: 'die Demokratie', frAll: 'la démocratie', cs: 'demokracie', la: 'democratia / libera res publica' }),
  entry({ id: 'civ-flag', cat: 'civic', va: 'Bandiera', pos: 'n.f.', latin: '*Bandaria (R4)', en: 'flag / republican tricolor banner', de: 'die Flagge / Fahne', frAll: 'le drapeau / la bannière', cs: 'vlajka / prapor', la: 'vexillum, vexilli (n.)' }),
  entry({ id: 'civ-money-euro', cat: 'civic', va: 'Moneda / Èuro', pos: 'n.f.', latin: 'Moneta (R5)', aliases: { 'en-us': ['money', 'currency', 'euro', 'coin'] }, en: 'currency / euro (€)', de: 'die Währung / das Geld / der Euro (€)', frAll: 'la monnaie / l’argent / l’euro (€)', cs: 'měna / peníze / euro (€)', la: 'moneta / pecunia' }),
  entry({ id: 'civ-ambassador', cat: 'civic', va: 'Ambaissaduor / Ambaissadritz', pos: 'n.', latin: 'Ambactiator (R4)', en: 'ambassador / diplomat', de: 'der Botschafter / die Botschafterin', frAll: 'l’ambassadeur / l’ambassadrice', cs: 'velvyslanec / velvyslankyně', la: 'legatus, legati (m.)' }),
  entry({ id: 'civ-treaty', cat: 'civic', va: 'Tractàld', pos: 'n.m.', latin: 'Tractatus (R1 + R2 + R6)', en: 'treaty / bilateral accord', de: 'der Vertrag / das Abkommen', frAll: 'le traité / l’accord', cs: 'smlouva / dohoda', la: 'foedus, foederis (n.)' })
];
