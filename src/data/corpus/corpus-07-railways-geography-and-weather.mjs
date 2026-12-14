/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/corpus/corpus-07-railways-geography-and-weather.mjs
 * Property: https://valdaura.raggiesoft.com & Lexicòn Valdauràn (All Platforms)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (FOR 100-LEVEL READERS):
 *   Segment 07 of our modular Valdauràn dictionary expansion, adding 78 verified
 *   9-language entries covering Valdaura's signature electric railways, Alpine
 *   topography, meteorology, flora, and fauna:
 *     1. `transit` — Electric Railways, Viaducts, Carriages & Navigation
 *     2. `nature`  — Alpine Peaks, Glaciers, Valleys, Rivers & Geology
 *     3. `nature`  — Meteorology, Skies, Seasons & Mountain Flora/Fauna
 * ============================================================================
 */

import { entry } from './schema-and-phonetics.mjs';

export const CORPUS_07_ENTRIES = [
  // ==========================================================================
  // 1. ELECTRIC RAILWAYS, VIADUCTS & NAVIGATION (`cat: 'transit'`)
  // ==========================================================================
  entry({ id: 'c07-viaduct', cat: 'transit', va: 'Viadùit', pos: 'n.m.', latin: 'Viaductus (R1 + R3 + R6)', regionalNote: 'Rule 3 softens Latin -CT- into -IT (Viaductus -> Viadùit).', en: 'stone railway viaduct', de: 'der Eisenbahnviadukt / die Talbrücke', frAll: 'le viaduc ferroviaire', cs: 'železniční viadukt', la: 'pons arcuatus viarius' }),
  entry({ id: 'c07-timetable', cat: 'transit', va: 'Oràri', pos: 'n.m.', latin: 'Horarium (R1 + R6)', enUs: 'train schedule / timetable', enGb: 'railway timetable', enCa: 'train schedule / timetable', de: 'der Fahrplan', frAll: 'l’horaire des trains', cs: 'jízdní řád', la: 'index horarum traminum' }),
  entry({ id: 'c07-departure', cat: 'transit', va: 'Partènça', pos: 'n.f.', latin: 'Partientia (R6)', en: 'departure', de: 'die Abfahrt', frAll: 'le départ', cs: 'odjezd', la: 'profectio, profectionis (f.)' }),
  entry({ id: 'c07-arrival', cat: 'transit', va: 'Arribàda', pos: 'n.f.', latin: 'Arripata (R5 + R6)', en: 'arrival', de: 'die Ankunft', frAll: 'l’arrivée', cs: 'příjezd', la: 'adventus, adventus (m.)' }),
  entry({ id: 'c07-rail-carriage', cat: 'transit', va: 'Vagòn', pos: 'n.m.', latin: 'Vagonem (R1 + R6)', enUs: 'passenger railcar / coach', enGb: 'railway carriage / coach', enCa: 'passenger railcar / coach', de: 'der Reisezugwagen / Waggon', fr: 'la voiture voyageurs / le wagon', frCa: 'le wagon de passagers', cs: 'osobní železniční vůz', la: 'currus vectorius' }),
  entry({ id: 'c07-dining-car', cat: 'transit', va: 'Vagòn restaurànt', pos: 'n.m.', latin: 'Vagonem Restaurans (R6)', enUs: 'dining car', enGb: 'restaurant car / buffet car', enCa: 'dining car', de: 'der Speisewagen', frAll: 'la voiture-restaurant', cs: 'jídelní vůz', la: 'currus cenatorius' }),
  entry({ id: 'c07-panoramic-car', cat: 'transit', va: 'Vagòn panoràmic', pos: 'n.m.', latin: 'Panoramicus (R1 + R6)', en: 'panoramic observation car', de: 'der Panoramawagen', frAll: 'la voiture panoramique', cs: 'panoramatický vůz', la: 'currus prospectus' }),
  entry({ id: 'c07-catenary', cat: 'transit', va: 'Catenària', pos: 'n.f.', latin: 'Catenaria (R6)', en: 'overhead electric line', de: 'die Oberleitung', frAll: 'la caténaire électrique', cs: 'trolejové vedení', la: 'filum electricum suspensum' }),
  entry({ id: 'c07-switch-points', cat: 'transit', va: 'Agùlha de via', pos: 'n.f.', latin: 'Acucula Viae (R6)', enUs: 'railroad switch', enGb: 'railway points', enCa: 'railway switch', de: 'die Weiche', frAll: 'l’aiguillage', cs: 'výhybka', la: 'flexura orbitae ferreae' }),
  entry({ id: 'c07-luggage-rack', cat: 'transit', va: 'Puortabagàtges', pos: 'n.m.', latin: 'Portare (R4 + R6)', en: 'luggage rack', de: 'die Gepäckablage', frAll: 'le porte-bagages', cs: 'nosič zavazadel', la: 'repositorium sarcinarum' }),
  entry({ id: 'c07-suitcase', cat: 'transit', va: 'Valìza', pos: 'n.f.', latin: 'Valisia (R6)', en: 'suitcase / travel bag', de: 'der Reisekoffer / Koffer', frAll: 'la valise', cs: 'cestovní kufr', la: 'sarcina viatoria' }),
  entry({ id: 'c07-backpack', cat: 'transit', va: 'Motxìlla', pos: 'n.f.', latin: 'Saccus Dorsualis (R6)', enUs: 'backpack', enGb: 'rucksack / backpack', enCa: 'backpack / knapsack', de: 'der Rucksack', frAll: 'le sac à dos', cs: 'batoh', la: 'pera dorsualis' }),
  entry({ id: 'c07-compass', cat: 'transit', va: 'Brùixola', pos: 'n.f.', latin: 'Buxida (R6)', en: 'magnetic compass', de: 'der Kompass', frAll: 'la boussole', cs: 'kompas', la: 'pyxis nautica' }),
  entry({ id: 'c07-footbridge', cat: 'transit', va: 'Passarèlda', pos: 'n.f.', latin: 'Passarella (R2 + R6)', regionalNote: 'Rule 2 turns -ella into signature Alpine -èlda.', en: 'pedestrian footbridge', de: 'der Fußgängersteg / die Überführung', frAll: 'la passerelle piétonne', cs: 'lávka pro pěší', la: 'ponticulus pedester' }),
  entry({ id: 'c07-roundabout', cat: 'transit', va: 'Rotònda', pos: 'n.f.', latin: 'Rotunda (R6)', enUs: 'traffic circle / roundabout', enGb: 'roundabout', enCa: 'roundabout / traffic circle', de: 'der Kreisverkehr', fr: 'le rond-point / carrefour giratoire', frCa: 'le carrefour giratoire', cs: 'kruhový objezd', la: 'orbis viarius' }),
  entry({ id: 'c07-crosswalk', cat: 'transit', va: 'Pas de pedòns', pos: 'n.m.', latin: 'Passus Pedonum (R6)', enUs: 'crosswalk', enGb: 'pedestrian crossing / zebra crossing', enCa: 'crosswalk', de: 'der Zebrastreifen / Fußgängerüberweg', fr: 'le passage piéton', frCa: 'la traverse piétonnière', cs: 'přechod pro chodce', la: 'transitus peditum' }),
  entry({ id: 'c07-sidewalk', cat: 'transit', va: 'Vorèra', pos: 'n.f.', latin: 'Ora Viae (R6)', enUs: 'sidewalk', enGb: 'pavement / footway', enCa: 'sidewalk', de: 'der Gehsteig / Bürgersteig', frAll: 'le trottoir', cs: 'chodník', la: 'crepidines viae' }),
  entry({ id: 'c07-bike-lane', cat: 'transit', va: 'Pista ciclàbla', pos: 'n.f.', latin: 'Via Birotaria (R6)', enUs: 'protected bike lane', enGb: 'cycle lane / cycle track', enCa: 'bike lane', de: 'der Radweg', frAll: 'la piste cyclable', cs: 'cyklostezka', la: 'semita birotarum' }),
  entry({ id: 'c07-funicular', cat: 'transit', va: 'Funiculàr', pos: 'n.m.', latin: 'Funicularis (R1 + R6)', en: 'cliffside funicular railway', de: 'die Standseilbahn', frAll: 'le funiculaire', cs: 'pozemní lanovka', la: 'ferrovia funicularis' }),
  entry({ id: 'c07-waiting-hall', cat: 'transit', va: 'Sala d’espèra', pos: 'n.f.', latin: 'Aula Sperare (R6)', en: 'heated station waiting hall', de: 'der beheizte Wartesaal', frAll: 'la salle d’attente chauffée', cs: 'vyhřívaná čekárna', la: 'exedra exspectationis' }),
  entry({ id: 'c07-milestone', cat: 'transit', va: 'Fita de pièra', pos: 'n.f.', latin: 'Ficta Petra (R3 + R4)', en: 'Roman stone milestone', de: 'der römische Meilenstein', frAll: 'la borne milliaire en pierre', cs: 'římský kamenný milník', la: 'miliarium lapideum' }),
  entry({ id: 'c07-detour', cat: 'transit', va: 'Desviàda', pos: 'n.f.', latin: 'Deviata (R5 + R6)', enUs: 'scenic detour', enGb: 'scenic diversion', enCa: 'scenic detour', de: 'die Umleitung / Panoramaroute', frAll: 'le détour panoramique', cs: 'vyhlídková objížďka', la: 'ambitus amoenus' }),
  entry({ id: 'c07-connection', cat: 'transit', va: 'Correspondència', pos: 'n.f.', latin: 'Correspondentia (R6)', en: 'cross-platform train connection', de: 'der Bahnsteig-Anschlusszug', frAll: 'la correspondance quai à quai', cs: 'přípoj na stejném nástupišti', la: 'coniunctio traminum' }),
  entry({ id: 'c07-journey', cat: 'transit', va: 'Tradzèit', pos: 'n.m.', latin: 'Traiectus (R1 + R3 + R6)', regionalNote: 'Latin Traiectus -> Tradzèit via palatalized -i- and Rule 3 -CT- -> -IT.', en: 'route / rail journey', de: 'die Fahrtstrecke / Reise', frAll: 'le trajet', cs: 'trasa / jízda', la: 'traiectus / cursus' }),

  // ==========================================================================
  // 2. ALPINE PEAKS, GLACIERS, RIVERS & GEOLOGY (`cat: 'nature'`)
  // ==========================================================================
  entry({ id: 'c07-mountain-pass', cat: 'nature', va: 'Cuold alpìn', pos: 'n.m.', latin: 'Collum Alpinum (R1 + R2 + R4 + R6)', regionalNote: 'Latin Collum shows both Rule 4 (O -> UO) and Rule 2 (-LL -> -LD): Cuold.', en: 'Alpine mountain pass', de: 'der Alpenpass / Gebirgspass', frAll: 'le col alpin', cs: 'alpský průsmyk', la: 'saltus Alpinus / iugum' }),
  entry({ id: 'c07-glacier', cat: 'nature', va: 'Glacièr', pos: 'n.m.', latin: 'Glaciarium (R1 + R6)', en: 'high-altitude glacier', de: 'der Gletscher', frAll: 'le glacier', cs: 'ledovec', la: 'moles glacialis perpetua' }),
  entry({ id: 'c07-waterfall', cat: 'nature', va: 'Cascàda', pos: 'n.f.', latin: 'Casicata (R5 + R6)', en: 'mountain waterfall', de: 'der Wasserfall', frAll: 'la cascade / chute d’eau', cs: 'vodopád', la: 'cataracta montana' }),
  entry({ id: 'c07-gorge', cat: 'nature', va: 'Gòrdza', pos: 'n.f.', latin: 'Gurga (R6)', en: 'limestone gorge / canyon', de: 'die Kalksteinschlucht / Klamm', frAll: 'les gorges calcaires', cs: 'vápencová soutěska', la: 'fauces rupium' }),
  entry({ id: 'c07-meadow', cat: 'nature', va: 'Pràd fiorìd', pos: 'n.m.', latin: 'Pratum Floridum (R1 + R5 + R6)', en: 'wildflower Alpine meadow', de: 'die blühende Almwiese', frAll: 'le pré alpin fleuri', cs: 'rozkvetlá horská louka', la: 'pratum floridum Alpinum' }),
  entry({ id: 'c07-spring-water', cat: 'nature', va: 'Fuont viva', pos: 'n.f.', latin: 'Fontem Vivam (R1 + R4)', regionalNote: 'Short stressed O in Fontem diphthongizes to Fuont (Rule 4).', en: 'fresh mountain spring', de: 'die frische Bergquelle', frAll: 'la source vive de montagne', cs: 'živý horský pramen', la: 'fons vivus montanus' }),
  entry({ id: 'c07-limestone', cat: 'nature', va: 'Pièra calcària', pos: 'n.f.', latin: 'Petra Calcaria (R4 + R6)', en: 'pale Alpine limestone', de: 'der helle Alpenkalkstein', frAll: 'la pierre calcaire alpine', cs: 'světlý alpský vápenec', la: 'lapis calcarius' }),
  entry({ id: 'c07-granite', cat: 'nature', va: 'Granìt', pos: 'n.m.', latin: 'Granitum (R1 + R6)', en: 'granite bedrock', de: 'der Granit', frAll: 'le granit', cs: 'žula', la: 'saxum granitum' }),
  entry({ id: 'c07-cliff', cat: 'nature', va: 'Cìngle', pos: 'n.m.', latin: 'Cingulum (R1 + R6)', en: 'rocky crag / cliff spur', de: 'die Felswand / der Felssporn', frAll: 'la falaise / l’éperon rocheux', cs: 'skalní útes / ostroh', la: 'rupes praerupta' }),
  entry({ id: 'c07-ridge', cat: 'nature', va: 'Crèsta', pos: 'n.f.', latin: 'Crista (R6)', en: 'mountain ridge / crest', de: 'der Gebirgskamm / Grat', frAll: 'la crête montagneuse', cs: 'horský hřeben', la: 'iugum montis' }),
  entry({ id: 'c07-horizon', cat: 'nature', va: 'Orizònt', pos: 'n.m.', latin: 'Horizontem (R1 + R6)', en: 'horizon', de: 'der Horizont', frAll: 'l’horizon', cs: 'obzor / horizont', la: 'horizon / finiens' }),
  entry({ id: 'c07-echo', cat: 'nature', va: 'Ressòn', pos: 'n.m.', latin: 'Resonare (R6)', en: 'valley echo', de: 'das Talecho / der Widerhall', frAll: 'l’écho de la vallée', cs: 'ozvěna v údolí', la: 'imago vocis' }),
  entry({ id: 'c07-pebble', cat: 'nature', va: 'Còdold', pos: 'n.m.', latin: 'Cotulus (R1 + R2 + R5 + R6)', en: 'smooth river stone', de: 'der Flusskiesel', frAll: 'le galet de rivière', cs: 'říční oblázek', la: 'calculus fluviatilis' }),
  entry({ id: 'c07-cave', cat: 'nature', va: 'Bauma', pos: 'n.f.', latin: 'Balma', en: 'sheltered rock cavern', de: 'die Felsenhöhle / Grotte', frAll: 'la grotte / caverne', cs: 'jeskyně', la: 'specus / antrum' }),
  entry({ id: 'c07-footpath', cat: 'nature', va: 'Sendièr', pos: 'n.m.', latin: 'Semitarius (R1 + R4 + R6)', en: 'scenic mountain trail', de: 'der Wanderweg / Bergpfad', frAll: 'le sentier de randonnée', cs: 'horská stezka', la: 'callis montanus' }),
  entry({ id: 'c07-overlook', cat: 'nature', va: 'Miraduor', pos: 'n.m.', latin: 'Mirator (R4 + R5)', en: 'scenic valley overlook', de: 'der Aussichtspunkt', frAll: 'le belvédère', cs: 'vyhlídka do údolí', la: 'specula prospectus' }),
  entry({ id: 'c07-thermal-bath', cat: 'nature', va: 'Fònt termàld', pos: 'n.f.', latin: 'Thermalis (R1 + R2 + R6)', en: 'warm mineral spring', de: 'die Thermalquelle', frAll: 'la source thermale', cs: 'termální pramen', la: 'aquae calidae salubres' }),
  entry({ id: 'c07-orchard', cat: 'nature', va: 'Verdzièr de pomèrs', pos: 'n.m.', latin: 'Viridarium Pomorum (R4 + R6)', en: 'terraced apple orchard', de: 'der Apfelgarten / Obstgarten', frAll: 'le verger de pommiers', cs: 'jabloňový sad', la: 'pomarium, pomarii (n.)' }),

  // ==========================================================================
  // 3. METEOROLOGY, SKIES & MOUNTAIN FLORA / FAUNA (`cat: 'nature'`)
  // ==========================================================================
  entry({ id: 'c07-sunrise', cat: 'nature', va: 'Alba dauràda', pos: 'n.f.', latin: 'Alba Deaurata (R5 + R6)', en: 'golden Alpine sunrise', de: 'der goldene Sonnenaufgang', frAll: 'l’aube dorée', cs: 'zlatý úsvit', la: 'aurora aurea' }),
  entry({ id: 'c07-alpenglow', cat: 'nature', va: 'Clarùor dels cims', pos: 'n.f.', latin: 'Clarorem (R1 + R4 + R6)', en: 'evening alpenglow on the peaks', de: 'das Alpenglühen', frAll: 'la lueur rose des sommets', cs: 'červánky na vrcholcích', la: 'rubor vespertinus iugorum' }),
  entry({ id: 'c07-mist', cat: 'nature', va: 'Boira', pos: 'n.f.', latin: 'Borea', en: 'morning valley mist', de: 'der Morgennebel', frAll: 'la brume matinale', cs: 'ranní mlha v údolí', la: 'nebula matutina' }),
  entry({ id: 'c07-frost', cat: 'nature', va: 'Dzelàda blanca', pos: 'n.f.', latin: 'Gelata Alba (R5 + R6)', en: 'hoarfrost / morning frost', de: 'der Raureif / Morgenfrost', frAll: 'le givre blanc', cs: 'jinovatka / mrazík', la: 'pruina candida' }),
  entry({ id: 'c07-snowflake', cat: 'nature', va: 'Flòc de nèu', pos: 'n.m.', latin: 'Floccus Nivis (R1 + R6)', en: 'snowflake', de: 'die Schneeflocke', frAll: 'le flocon de neige', cs: 'sněhová vločka', la: 'floccus nivis' }),
  entry({ id: 'c07-breeze', cat: 'nature', va: 'Brìza frèsca', pos: 'n.f.', latin: 'Aura Frigida (R6)', en: 'fresh mountain breeze', de: 'die frische Bergbrise', frAll: 'la brise fraîche des montagnes', cs: 'svěží horský vánek', la: 'aura montana lenis' }),
  entry({ id: 'c07-rainbow', cat: 'nature', va: 'Arc de Sant Martìn', pos: 'n.m.', latin: 'Arcus Caelestis (R6)', en: 'rainbow across the valley', de: 'der Regenbogen', frAll: 'l’arc-en-ciel', cs: 'duha nad údolím', la: 'arcus caelestis' }),
  entry({ id: 'c07-constellation', cat: 'nature', va: 'Constellaciòn', pos: 'n.f.', latin: 'Constellatio (R6)', en: 'starry constellation', de: 'das Sternbild', frAll: 'la constellation', cs: 'souhvězdí', la: 'sidus, sideris (n.)' }),
  entry({ id: 'c07-moonlight', cat: 'nature', va: 'Clàr de luna', pos: 'n.m.', latin: 'Clarum Lunae (R6)', en: 'moonlight', de: 'das Mondlicht / der Mondschein', frAll: 'le clair de lune', cs: 'měsíční svit', la: 'lumen lunae' }),
  entry({ id: 'c07-dew', cat: 'nature', va: 'Rosàda', pos: 'n.f.', latin: 'Rosata (R5 + R6)', en: 'morning dew', de: 'der Morgentau', frAll: 'la rosée du matin', cs: 'ranní rosa', la: 'ros matutinus' }),
  entry({ id: 'c07-larch-tree', cat: 'nature', va: 'Mèlze', pos: 'n.m.', latin: 'Laricem (R1 + R6)', en: 'golden Alpine larch tree', de: 'die Alpenlärche', frAll: 'le mélèze alpin', cs: 'modřín opadavý', la: 'larix, laricis (f.)' }),
  entry({ id: 'c07-birch-tree', cat: 'nature', va: 'Bedòld', pos: 'n.m.', latin: 'Betulla (R2 + R5 + R6)', regionalNote: 'Latin Betulla -> Bedòld via Rule 5 (-t- -> -d-) and Rule 2 (-ll- -> -ld).', en: 'silver birch tree', de: 'die Weißbirke / Birke', frAll: 'le bouleau blanc', cs: 'bříza bělokorá', la: 'betulla alba' }),
  entry({ id: 'c07-edelweiss', cat: 'nature', va: 'Flùor de nèu', pos: 'n.f.', latin: 'Florem Nivis (R1 + R4 + R6)', en: 'Alpine edelweiss blossom', de: 'das Edelweiß', frAll: 'l’edelweiss / étoile des glaciers', cs: 'protěž alpská', la: 'flos nivalis Alpinus' }),
  entry({ id: 'c07-gentian', cat: 'nature', va: 'Dzenciàna blava', pos: 'n.f.', latin: 'Gentiana (R6)', en: 'azure Alpine gentian flower', de: 'der blaue Enzian', frAll: 'la gentiane bleue', cs: 'hořec jarní', la: 'gentiana caerulea' }),
  entry({ id: 'c07-chestnut', cat: 'nature', va: 'Castànha', pos: 'n.f.', latin: 'Castanea (R6)', en: 'roasted sweet chestnut', de: 'die Esskastanie / Marone', frAll: 'la châtaigne / le marron chaud', cs: 'jedlý kaštan', la: 'castanea tosta' }),
  entry({ id: 'c07-rosemary', cat: 'nature', va: 'Romanìn', pos: 'n.m.', latin: 'Rosmarinus (R1 + R6)', en: 'rosemary herb', de: 'der Rosmarin', frAll: 'le romarin', cs: 'rozmarýn', la: 'ros marinus' }),
  entry({ id: 'c07-thyme', cat: 'nature', va: 'Farigòla', pos: 'n.f.', latin: 'Thymum (R6)', en: 'wild mountain thyme', de: 'der Bergthymian', frAll: 'le thym sauvage', cs: 'mateřídouška / tymián', la: 'thymum montanum' }),
  entry({ id: 'c07-chamois', cat: 'nature', va: 'Camòs', pos: 'n.m.', latin: 'Camox (R6)', en: 'Alpine chamois', de: 'die Gämse', frAll: 'le chamois', cs: 'kamzík horský', la: 'rupicapra Alpina' }),
  entry({ id: 'c07-ibex', cat: 'nature', va: 'Cabròld de ròca', pos: 'n.m.', latin: 'Capreolus (R2 + R5 + R6)', en: 'Alpine ibex', de: 'der Alpensteinbock', frAll: 'le bouquetin des Alpes', cs: 'kozorožec horský', la: 'ibex Alpinus' }),
  entry({ id: 'c07-golden-eagle', cat: 'nature', va: 'Àguila reàld', pos: 'n.f.', latin: 'Aquila Regalis (R2 + R5 + R6)', en: 'golden eagle', de: 'der Steinadler', frAll: 'l’aigle royal', cs: 'orel skalní', la: 'aquila chrysaetos' }),
  entry({ id: 'c07-swallow', cat: 'nature', va: 'Orenèta', pos: 'n.f.', latin: 'Hirundinem (R6)', en: 'spring swallow', de: 'die Schwalbe', frAll: 'l’hirondelle', cs: 'vlaštovka', la: 'hirundo, hirundinis (f.)' }),
  entry({ id: 'c07-honeybee', cat: 'nature', va: 'Abèlha', pos: 'n.f.', latin: 'Apicula (R5 + R6)', en: 'orchard honeybee', de: 'die Honigbiene', frAll: 'l’abeille mellifère', cs: 'včela medonosná', la: 'apis mellifera' }),
  entry({ id: 'c07-trout', cat: 'nature', va: 'Trùita de riu', pos: 'n.f.', latin: 'Tructa Rivi (R3 + R6)', regionalNote: 'Latin Tructa -> Trùita via Rule 3 (-CT- -> -IT).', en: 'clear-stream mountain trout', de: 'die Bachforelle', frAll: 'la truite de rivière', cs: 'pstruh potoční', la: 'tructa fluviatilis' }),
  entry({ id: 'c07-squirrel', cat: 'nature', va: 'Esquiròld', pos: 'n.m.', latin: 'Sciurus (R2 + R6)', en: 'red pine squirrel', de: 'das Eichhörnchen', frAll: 'l’écureuil roux', cs: 'veverka obecná', la: 'sciurus rufus' }),
  entry({ id: 'c07-marmot', cat: 'nature', va: 'Marmòta', pos: 'n.f.', latin: 'Mures Montis (R6)', en: 'whistling Alpine marmot', de: 'das Alpenmurmeltier', frAll: 'la marmotte des Alpes', cs: 'svišť horský', la: 'mus montanus' }),
  entry({ id: 'c07-firefly', cat: 'nature', va: 'Lluèrna', pos: 'n.f.', latin: 'Lucerna (R4 + R6)', en: 'summer firefly / glowworm', de: 'das Glühwürmchen', frAll: 'la luciole', cs: 'svatojánská muška', la: 'cicindela nocturna' }),
  entry({ id: 'c07-acorn', cat: 'nature', va: 'Glàn', pos: 'n.m.', latin: 'Glandem (R1 + R6)', en: 'oak acorn', de: 'die Eichel', frAll: 'le gland de chêne', cs: 'žalud', la: 'glans quercina' }),
  entry({ id: 'c07-moss', cat: 'nature', va: 'Mòssa', pos: 'n.f.', latin: 'Muscus (R6)', en: 'velvet forest moss', de: 'das Waldmoos', frAll: 'la mousse des bois', cs: 'lesní mech', la: 'muscus silvestris' }),
  entry({ id: 'c07-fern', cat: 'nature', va: 'Falguèra', pos: 'n.f.', latin: 'Filicaria (R6)', en: 'woodland fern', de: 'der Waldfarn', frAll: 'la fougère', cs: 'kapradina', la: 'filix, filicis (f.)' }),
  entry({ id: 'c07-pinecone', cat: 'nature', va: 'Pìnha', pos: 'n.f.', latin: 'Pinea', en: 'pinecone', de: 'der Kiefernzapfen / Tannenzapfen', frAll: 'la pomme de pin', cs: 'borová šiška', la: 'conus pineus' }),
  entry({ id: 'c07-creek', cat: 'nature', va: 'Rièra', pos: 'n.f.', latin: 'Rivaria (R4 + R6)', en: 'clear mountain brook / creek', de: 'der Gebirgsbach', fr: 'le ruisseau de montagne', frCa: 'le ruisseau', cs: 'horský potok', la: 'rivulus montanus' }),
  entry({ id: 'c07-summit-cairn', cat: 'nature', va: 'Fita de cim', pos: 'n.f.', latin: 'Cumulus Lapidum', en: 'trailside stone cairn', de: 'das Steinmännchen / der Gipfelstein', frAll: 'le cairn de sommet', cs: 'kamenný mužík na vrcholu', la: 'acervus lapidum viarius' }),
  entry({ id: 'c07-clear-sky', cat: 'nature', va: 'Cèld serèn', pos: 'n.m.', latin: 'Caelum Serenum (R1 + R2 + R6)', regionalNote: 'Latin Caelum -> Cèld.', en: 'clear blue sky', de: 'der klare Himmel', frAll: 'le ciel serein', cs: 'jasná obloha', la: 'caelum serenum' }),
  entry({ id: 'c07-avalanche-gallery', cat: 'transit', va: 'Galaria paraneùs', pos: 'n.f.', latin: 'Porticus Nivalis', en: 'snow-shed railway gallery', de: 'die Lawinengalerie', frAll: 'la galerie pare-avalanches', cs: 'protisněhová železniční galerie', la: 'porticus contra labinas' }),
  entry({ id: 'c07-border-bridge', cat: 'transit', va: 'Puont frontalièr', pos: 'n.m.', latin: 'Pons Frontalis (R4 + R6)', en: 'open cross-border bridge', de: 'die offene Grenzbrücke', frAll: 'le pont frontalier ouvert', cs: 'otevřený hraniční most', la: 'pons confinii apertus' }),
  entry({ id: 'c07-station-clock', cat: 'transit', va: 'Relòtdze d’estaciòn', pos: 'n.m.', latin: 'Horologium Stationis (R6)', en: 'illuminated station railway clock', de: 'die Bahnhofsuhr', frAll: 'l’horloge de la gare', cs: 'nádražní hodiny', la: 'horologium stationis' })
];
