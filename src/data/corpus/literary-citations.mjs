/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/corpus/literary-citations.mjs
 * Property: https://valdaura.raggiesoft.com & Lexicòn Valdauràn (All Platforms)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (FOR 100-LEVEL READERS):
 *   Provides spoiler-safe, attested literary citations from *The Keys to Pieralta*
 *   (Ocean View Archives) keyed by canonical dictionary `entry.id`.
 *   Each citation carries:
 *     - `quoteValdauran`: Strict Rule-6-checked Valdauràn attestation
 *     - `quoteEnglish`:   Literary English translation
 *     - `sourceRef`:      Spoiler-safe chapter/in-universe inscription attribution
 *     - `bookDeepLink`:   `raggiesoft-books://pieralta` deep-link for RaggieSoft Book Reader
 *     - `webUrl`:         `https://books.raggiesoft.com/pieralta` web fallback
 * ============================================================================
 */

export const LITERARY_CITATIONS_BY_ID = {
  'puorta-sempre-avierta': {
    quoteValdauran: '« Puorta sempre avièrta: en aquèst castèld, tots van al somèt. »',
    quoteEnglish: '“The gate ever open: in this castle, everyone reaches the high keep.”',
    sourceRef: 'Carved in limestone above the Great Gate of Castèld de Pieralta (The Keys to Pieralta)',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'castle': {
    quoteValdauran: '« El Castèld de Pieralta velha sus la Vald d’Aur dempuèi set sècles, non pas com una fortalesa tancàda, mas com un refùdzi avièrt. »',
    quoteEnglish: '“Castèld de Pieralta watches over the Golden Valley across seven centuries, not as a closed fortress, but as an open sanctuary.”',
    sourceRef: 'The Keys to Pieralta — Arrival in the Golden Valley',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'pieralta-high-rock': {
    quoteValdauran: '« De Petra Alta nasquè Pieralta: la pièra auta ont la lùm del matìn tòca primièr les torres. »',
    quoteEnglish: '“From Petra Alta came Pieralta: the high rock where morning light first touches the towers.”',
    sourceRef: 'Ben Brown’s Latin-to-Valdauràn Sound-Law Notebook (The Keys to Pieralta)',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'valdaura-golden-valley': {
    quoteValdauran: '« En la Republica de Valdaura, quatre lengues convìven en patz sota els mèlzes dauràds. »',
    quoteEnglish: '“In the Republic of Valdaura, four languages live side by side in peace beneath the golden larches.”',
    sourceRef: 'Civic Charter Preamble, Puont-Aurel (The Keys to Pieralta)',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'count': {
    quoteValdauran: '« Un Cuont en Valdaura non règna sus nengùn; custòdia les clàus perquè cap puorta non rèste barrèra. »',
    quoteEnglish: '“A Count in Valdaura rules over no one; he stewards the keys so that no doorway ever remains a barrier.”',
    sourceRef: 'The Keys to Pieralta — Stewardship of the Sanctuary Keys',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'elevator-lift': {
    quoteValdauran: '« L’ascensuor de vèire puja suàu dins la pièra viva fins a la Galaria del Tesòr. »',
    quoteEnglish: '“The glass lift rises gently inside the living stone all the way to the Treasure Gallery.”',
    sourceRef: 'The Keys to Pieralta — Barrier-Free Keep Tour',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'fare-free': {
    quoteValdauran: '« A Puont-Aurel Centrald, non i a cap torniquèt: el Metrò M1 ès gratuìt per cada ciutadàn e cada òste. »',
    quoteEnglish: '“At Puont-Aurel Central, there is not a single turnstile: Metrò M1 is fare-free for every citizen and every guest.”',
    sourceRef: 'The Keys to Pieralta — First Ride on TPV Metrò M1',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'spiced-cider': {
    quoteValdauran: '« Servìron un cidre caud de poma amb canèlda, sensa alcòl, mentre la nèu queia dolçamènt defuora. »',
    quoteEnglish: '“They poured warm spiced apple cider with cinnamon, completely alcohol-free, while snow fell softly outside.”',
    sourceRef: 'The Keys to Pieralta — Evening in the Courtyard Bakery',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'grandmother': {
    quoteValdauran: '« Sus la pissàrra de Grand-maman Colette, cada mot quebequès trobàva son bessòn valdauràn. »',
    quoteEnglish: '“On Grand-maman Colette’s kitchen chalkboard, every Québécois word found its Valdauràn twin.”',
    sourceRef: 'The Keys to Pieralta — Sherbrooke to Puont-Aurel Chalkboard',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'sweater': {
    quoteValdauran: '« Pòrta ton chandail de llana tèbia; el vent del cuold alpìn refresca tre que tomba el sol. »',
    quoteEnglish: '“Bring your warm wool sweater; the wind off the Alpine pass cools as soon as the sun drops.”',
    sourceRef: 'The Keys to Pieralta — Autumn Walk Above Camp-Aurel',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'diluns-sensa-barreras': {
    quoteValdauran: '« Cada Diluns Sensa Barreras, les sales del castèld baissen la lùm i apàguen els ressòns per als visitànts que cèrquen calma. »',
    quoteEnglish: '“Every Barrier-Free Monday, the castle halls soften their lamps and hush their echoes for visitors seeking calm.”',
    sourceRef: 'The Keys to Pieralta — Fondaziòn Estèla d’Aur Sanctuary Charter',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'memoriald-lanternas': {
    quoteValdauran: '« Quaranta-sièis lanternas restàven en silenci d’ambra, onorànt la memòria amb dignitàld e patz. »',
    quoteEnglish: '“Forty-six lanterns rested in amber silence, honoring memory with dignity and peace.”',
    sourceRef: 'The Keys to Pieralta — The Lantern Cloister',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'key-clau': {
    quoteValdauran: '« Doas clàus crozàdes d’aur non sèrven a tancàr, mas a prometre que la casa rèmplirà sa paràula. »',
    quoteEnglish: '“Two crossed golden keys serve not to lock away, but to promise that the house will keep its word.”',
    sourceRef: 'The Keys to Pieralta — Heraldry of the Crossed Sanctuary Keys',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'puorta-orient-border': {
    quoteValdauran: '« El tren elèctric travèssa Puorta d’Orient vèrs Plzeň sensa barrera ni demòra, unìnt doas valls amigues. »',
    quoteEnglish: '“The electric train glides across Puorta d’Orient toward Plzeň without barrier or delay, uniting two friendly valleys.”',
    sourceRef: 'The Keys to Pieralta — The BohemiaRail Express at Puorta d’Orient',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'treasure-gallery': {
    quoteValdauran: '« Totes les vitrìnes de la Galaria del Tesòr s’alìnien a setanta-cinc centimètres perquè un infànt o un visitànt en cadièra de ròdes les vèdza dret als uelhs. »',
    quoteEnglish: '“Every display case in the Treasure Gallery aligns at seventy-five centimeters so a child or wheelchair user views the manuscripts straight at eye level.”',
    sourceRef: 'The Keys to Pieralta — Inside the 75-cm Gallery Vitrines',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'c06-wheelchair-ramp': {
    quoteValdauran: '« La rampa d’accès de granìt suàu seguìs la mateixa corba nòbla que l’escalièr medievàld. »',
    quoteEnglish: '“The smooth granite wheelchair ramp follows the exact same noble curve as the medieval stair.”',
    sourceRef: 'The Keys to Pieralta — Courtyard Universal Architecture',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'c07-viaduct': {
    quoteValdauran: '« Sota els arcs del viadùit de pièra, la rièra canta entre els bedòlds primaverèncs. »',
    quoteEnglish: '“Beneath the arches of the stone viaduct, the mountain brook sings among the spring birches.”',
    sourceRef: 'The Keys to Pieralta — Crossing the Golden Valley Viaduct',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  },
  'c08-idiom-open-gate': {
    quoteValdauran: '« Aicì recebèm cada viatdzaduor a puorta avièrta e de buon cuor. »',
    quoteEnglish: '“Here we welcome every traveler with an open door and a glad heart.”',
    sourceRef: 'The Keys to Pieralta — Proverb of the Golden Valley',
    bookDeepLink: 'raggiesoft-books://pieralta',
    webUrl: 'https://books.raggiesoft.com/pieralta'
  }
};
