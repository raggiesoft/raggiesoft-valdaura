/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/civic-exhibits.mjs
 * Property: https://valdaura.raggiesoft.com (`/transit`, `/history`, `/government`)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Powers three authentic interactive civic utilities across all 7 languages
 *   on `valdaura.raggiesoft.com`, each grounded transparently as an *Ocean View
 *   Archives* literary exhibit without breaking in-universe immersion:
 *     1. `/transit` — TPV Fare-Free Journey & Clockface (`Taktfahrplan`) Planner
 *     2. `/history` — 5-Era Currency Converter (`€` / `DEM` / `₠` / `℔` Scrip) &
 *        *Cap Persona Viva* Banknote Showcase
 *     3. `/government` — Parallel Bilingual Constitutional Gazette Reader
 *        (*El Butletìn Constitucionàld*)
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. TPV FARE-FREE JOURNEY & TAKTFAHRPLAN PLANNER (`/transit`)
// ----------------------------------------------------------------------------
export const TPV_STATIONS = [
  { id: 'pieralta', code: 'Castèld de Pieralta (Puorta Principàld / Postèrna)', zone: 'domestic' },
  { id: 'pieralta-vald', code: 'Gara de Pieralta-Vald (Valley Rail Hub)', zone: 'domestic' },
  { id: 'checkpoint-delta', code: 'Gara de Puorta d’Orient (Checkpoint Delta Museum)', zone: 'domestic' },
  { id: 'puont-aurel', code: 'Puont-Aurel Central (National Hub)', zone: 'domestic' },
  { id: 'unv', code: 'Universitàld Nacionàld (Metrò M1)', zone: 'domestic' },
  { id: 'liceu', code: 'Liceu Internacionàld (Metrò M1)', zone: 'domestic' },
  { id: 'ospitald', code: 'Ospitàld Nacionàld (Metrò M2)', zone: 'domestic' },
  { id: 'camp-aurel', code: 'Gara de Camp-Aurel / NATO Gate 1', zone: 'domestic' },
  { id: 'frankfurt', code: 'Frankfurt (Main) Flughafen Fernbahnhof (DE)', zone: 'intl-west' },
  { id: 'plzen', code: 'Plzeň hlavní nádraží via Platform 1 Preclearance (CZ)', zone: 'intl-east' }
];

export const TPV_PLANNER_UI = {
  'x-valdauran': {
    badge: 'Planificaduor d’Itinerari TPV · Orari Cadenciàld',
    title: 'Calculàr Vòstre Trajècte Sensa Escalièrs',
    lead: 'Causissètz una estaziòn de partènza e d’arribada per veire el temps de viatge, las correspondéncias garantidas a 550 mm e las tarifas : tots els servicis nacionàlds TPV sòn a €0,00 (contra €25,00 de parcatge), mentre qu’els trens internacionàlds EuroBahn e BohemiaRail facturon lor bilhèt abituàld.',
    fromLabel: 'Partènza',
    toLabel: 'Destinaziòn',
    presetMorning: 'Trajècte Escolàr del Cuont (Castèld → UNV · 39 min)',
    presetLiceu: 'Trajècte de Maude (Castèld → Liceu · 41 min)',
    presetMuseum: 'Castèld → Musèu Checkpoint Delta (14 min)',
    presetFrankfurt: 'Frankfurt Aeropòrt → Castèld de Pieralta',
    totalTimeLabel: 'Temps totàld pòrta a pòrta',
    fareLabel: 'Tarifa servicis TPV',
    intlFareLabel: 'Bilhèt internacionàld + TPV',
    fareFreeValue: '€0,00 (100 % TPV Gratuìt)',
    fareFrankfurtValue: '€38,00 EuroBahn + €0,00 TPV',
    farePlzenValue: '€19,00 BohemiaRail + €0,00 TPV',
    fareBothIntlValue: '€57,00 (EuroBahn €38 + BohemiaRail €19)',
    fareSameStationValue: '€0,00 (Meteissa Estaziòn)',
    farePolicyNote: 'Règla tarifària : El finançamènt civìc de Valdaura cobrìs a 100 % els servicis TPV (trens Regio R1–R3, Metrò M1/M2 e navetas Autobùs coma C1 a €0,00 sensa torniquèts). Els trens internacionàlds EuroBahn (Alemanha) e BohemiaRail (Chequia) sòn de linhas comercialas transfrontalièras al tarif normàld fins a Camp-Aurel o Puont-Aurel Central.',
    carCompareLabel: 'Parcatge auto en vald',
    accessNote: '100 % sensa escalièrs · Quais a 550 mm · Espacis dobles per fautuèlhs rodants · Fum interdìt',
    exhibitStamp: ' Simulaziòn d’orari literari · Ocean View Archives (The Keys to Pieralta)'
  },
  'en-gb': {
    badge: 'TPV Clockface Journey Planner · Zero TPV Ticket Barriers',
    title: 'Plan Your Step-Free Valley & Capital Journey',
    lead: 'Choose any origin and destination across the Republic (or cross-border rail gateways) to view exact Taktfahrplan travel minutes, 550 mm level-boarding transfers, amber LED headcodes, and realistic fares: all TPV services operate €0.00 fare-free (vs. €25.00 car-park tariffs), whereas international trains into Valdaura charge standard carrier fares.',
    fromLabel: 'Origin Station',
    toLabel: 'Destination Station',
    presetMorning: 'Count’s Morning Run (Castle → UNV · 39 min)',
    presetLiceu: 'Maude’s School Run (Castle → International Lycée · 41 min)',
    presetMuseum: 'Castle → Checkpoint Delta Museum (14 min)',
    presetFrankfurt: 'Frankfurt Airport → Castèld de Pieralta',
    totalTimeLabel: 'Total door-to-door time',
    fareLabel: 'TPV rail, Metrò & bus fare',
    intlFareLabel: 'Cross-border rail + TPV fare',
    fareFreeValue: '€0.00 (100% TPV Fare-Free)',
    fareFrankfurtValue: '€38.00 EuroBahn + €0.00 TPV',
    farePlzenValue: '€19.00 BohemiaRail + €0.00 TPV',
    fareBothIntlValue: '€57.00 (EuroBahn €38 + BohemiaRail €19)',
    fareSameStationValue: '€0.00 (Same Station)',
    farePolicyNote: 'Fare boundary: Fare-free travel (€0.00, zero ticket gates) applies exclusively to TPV services—TPV Regio R1–R3 trains, Metrò M1/M2, and TPV buses including Route C1. International cross-border trains into and out of Valdaura (EuroBahn from Frankfurt/Munich and BohemiaRail from Plzeň/Prague) operate under commercial carrier treaties and charge standard rail fares to Camp-Aurel or Puont-Aurel Central.',
    carCompareLabel: 'Remote valley car-park tariff',
    accessNote: '100% step-free · 550 mm level boarding · Dual-wheelchair bays · 100% smoke-free',
    exhibitStamp: 'Fictional Timetable Simulation · Ocean View Archives (The Keys to Pieralta)'
  },
  'en-us': {
    badge: 'TPV Clockface Trip Planner · Zero TPV Turnstiles',
    title: 'Plan Your Step-Free Train, Subway & Shuttle Ride',
    lead: 'Select any origin and destination across Valdaura (or international rail gateways) to see exact clockface travel minutes, guaranteed 4-minute dual-wheelchair transfer cushions, amber LED signs, and realistic fares: all TPV trains, subways, and shuttles ride €0.00 fare-free (vs. €25.00 tourist parking), while international services into the country charge regular rail fares.',
    fromLabel: 'Departure Stop',
    toLabel: 'Destination Stop',
    presetMorning: 'Ben & Cousins’ College Run (Castle → UNV · 39 min)',
    presetLiceu: 'Maude’s High School Run (Castle → Lycée · 41 min)',
    presetMuseum: 'Castle → Checkpoint Delta Museum (14 min)',
    presetFrankfurt: 'Frankfurt Airport → Castèld de Pieralta',
    totalTimeLabel: 'Total door-to-door travel time',
    fareLabel: 'TPV train, subway & bus fare',
    intlFareLabel: 'International ticket + TPV fare',
    fareFreeValue: '€0.00 (100% TPV Fare-Free)',
    fareFrankfurtValue: '€38.00 EuroBahn + €0.00 TPV',
    farePlzenValue: '€19.00 BohemiaRail + €0.00 TPV',
    fareBothIntlValue: '€57.00 (EuroBahn €38 + BohemiaRail €19)',
    fareSameStationValue: '€0.00 (Same Stop)',
    farePolicyNote: 'Why international trains charge fares: Valdaura’s fare-free guarantee (€0.00, zero turnstiles) covers all TPV public transit services—TPV Regio R1–R3 trains, capital Metrò M1/M2, and TPV shuttles like Route C1. International services into and out of the Republic (EuroBahn from Frankfurt/Munich and BohemiaRail from Plzeň/Prague) are commercial cross-border carriers charging regular tickets to Camp-Aurel or Puont-Aurel Central, where onward TPV transfers are free.',
    carCompareLabel: 'Remote valley parking-lot fee',
    accessNote: '100% step-free · 550 mm level platforms · Dual-wheelchair bays · 100% smoke-free',
    exhibitStamp: 'Fictional Timetable Simulation · Ocean View Archives (The Keys to Pieralta)'
  },
  'en-ca': {
    badge: 'TPV Clockface Trip Planner · Zero TPV Faregates',
    title: 'Plan Your Step-Free Rail, Metrò & Shuttle Trip',
    lead: 'Pick any departure and arrival station across Valdaura (or international gateways) to inspect exact clockface travel times, guaranteed 4-minute dual-wheelchair transfers, amber LED headcodes, and realistic fares: all TPV services ride €0.00 fare-free (vs. €25.00 remote parking), while international trains into Valdaura charge regular carrier fares.',
    fromLabel: 'Departure Station',
    toLabel: 'Arrival Station',
    presetMorning: 'University Run (Castle → UNV · 39 min)',
    presetLiceu: 'Maude’s Lycée Run (Castle → International Lycée · 41 min)',
    presetMuseum: 'Castle → Checkpoint Delta Museum (14 min)',
    presetFrankfurt: 'Frankfurt Airport → Castèld de Pieralta',
    totalTimeLabel: 'Total door-to-door time',
    fareLabel: 'TPV rail, Metrò & shuttle fare',
    intlFareLabel: 'International rail + TPV fare',
    fareFreeValue: '€0.00 (100% TPV Fare-Free)',
    fareFrankfurtValue: '€38.00 EuroBahn + €0.00 TPV',
    farePlzenValue: '€19.00 BohemiaRail + €0.00 TPV',
    fareBothIntlValue: '€57.00 (EuroBahn €38 + BohemiaRail €19)',
    fareSameStationValue: '€0.00 (Same Station)',
    farePolicyNote: 'Fare boundary: Fare-free transit (€0.00, zero faregates) applies specifically to TPV services—TPV Regio R1–R3 trains, Metrò M1/M2, and TPV buses including Route C1. Cross-border international services into Valdaura (EuroBahn from Frankfurt/Munich and BohemiaRail from Plzeň/Prague) charge standard carrier tickets to Camp-Aurel or Puont-Aurel Central, where every onward TPV connection is €0.00.',
    carCompareLabel: 'Remote valley parking fee',
    accessNote: '100% step-free · 550 mm level platforms · Dual-wheelchair bays · 100% smoke-free',
    exhibitStamp: 'Fictional Timetable Simulation · Ocean View Archives (The Keys to Pieralta)'
  },
  de: {
    badge: 'TPV-Taktfahrplan-Rechner · TPV ohne Drehkreuze',
    title: 'Stufenfreie Verbindung in Tal & Hauptstadt berechnen',
    lead: 'Wählen Sie Start- und Zielbahnhof (auch grenzüberschreitend), um Taktfahrplan-Minuten, garantierte 4-Minuten-Umstiege auf 550 mm Bahnsteighöhe und realistische Tarife zu sehen: Alle TPV-Linien sind zu 0,00 € fahrscheinfrei (statt 25,00 € Außenparkplatz), während internationale Fernzüge ins Land reguläre Fahrkarten berechnen.',
    fromLabel: 'Startbahnhof',
    toLabel: 'Zielbahnhof',
    presetMorning: 'Universitätsfahrt (Burg → UNV · 39 Min.)',
    presetLiceu: 'Maudes Schulweg (Burg → Internationales Gymnasium · 41 Min.)',
    presetMuseum: 'Burg → Museum Checkpoint Delta (14 Min.)',
    presetFrankfurt: 'Frankfurt Flughafen → Castèld de Pieralta',
    totalTimeLabel: 'Gesamtreisezeit Tür zu Tür',
    fareLabel: 'TPV-Tarif (Bahn, Metrò & Bus)',
    intlFareLabel: 'Fernverkehrsticket + TPV-Tarif',
    fareFreeValue: '0,00 € (100 % TPV-Freifahrt)',
    fareFrankfurtValue: '38,00 € EuroBahn + 0,00 € TPV',
    farePlzenValue: '19,00 € BohemiaRail + 0,00 € TPV',
    fareBothIntlValue: '57,00 € (EuroBahn 38 € + BohemiaRail 19 €)',
    fareSameStationValue: '0,00 € (Gleicher Bahnhof)',
    farePolicyNote: 'Tarifgrenze: Die 0,00-€-Freifahrt gilt ausschließlich für die staatlichen TPV-Verkehre (TPV Regio R1–R3, Metrò M1/M2 und TPV-Busse wie Linie C1). Internationale Züge nach und aus Valdauren (EuroBahn ab Frankfurt/München sowie BohemiaRail ab Pilsen/Prag) verkehren zum regulären Fernverkehrstarif bis Camp-Aurel bzw. Puont-Aurel Central; ab dort sind alle TPV-Anschlüsse kostenlos.',
    carCompareLabel: 'Pkw-Schutzgebühr Außenparkplatz',
    accessNote: '100 % stufenfrei · 550 mm Niederflur · Doppel-Rollstuhlplätze · 100 % rauchfrei',
    exhibitStamp: 'Literarische Fahrplansimulation · Ocean View Archives (The Keys to Pieralta)'
  },
  fr: {
    badge: 'Calculateur d’itinéraire cadencé TPV · Zéro portillon TPV',
    title: 'Calculer votre trajet sans marche dans la République',
    lead: 'Sélectionnez une gare de départ et d’arrivée (y compris internationale) pour afficher les minutes exactes de trajet cadencé, les correspondances de plain-pied (550 mm) et les tarifs réels : tous les services TPV sont à 0,00 € (contre 25,00 € de parking), tandis que les trains internationaux vers la Valdaure facturent un billet classique.',
    fromLabel: 'Gare de départ',
    toLabel: 'Gare d’arrivée',
    presetMorning: 'Trajet universitaire (Château → UNV · 39 min)',
    presetLiceu: 'Trajet de Maude (Château → Lycée international · 41 min)',
    presetMuseum: 'Château → Musée Checkpoint Delta (14 min)',
    presetFrankfurt: 'Francfort Aéroport → Castèld de Pieralta',
    totalTimeLabel: 'Durée totale porte-à-porte',
    fareLabel: 'Tarif réseau TPV (train, métro & bus)',
    intlFareLabel: 'Billet international + réseau TPV',
    fareFreeValue: '0,00 € (100 % TPV Gratuit)',
    fareFrankfurtValue: '38,00 € EuroBahn + 0,00 € TPV',
    farePlzenValue: '19,00 € BohemiaRail + 0,00 € TPV',
    fareBothIntlValue: '57,00 € (EuroBahn 38 € + BohemiaRail 19 €)',
    fareSameStationValue: '0,00 € (Même gare)',
    farePolicyNote: 'Règle tarifaire : La gratuité intégrale (0,00 €, sans portillons) s’applique exclusivement aux services publics TPV (trains Regio R1–R3, Metrò M1/M2 et navettes Autobùs dont la ligne C1). Les liaisons internationales entrant ou sortant du pays (EuroBahn depuis Francfort/Munich et BohemiaRail depuis Plzeň/Prague) appliquent la tarification commerciale habituelle jusqu’à Camp-Aurel ou Puont-Aurel Central.',
    carCompareLabel: 'Parking de dissuasion en vallée',
    accessNote: '100 % sans marche · Quais 550 mm · Espaces doubles fauteuils · 100 % sans tabac',
    exhibitStamp: 'Simulation horaire littéraire · Ocean View Archives (The Keys to Pieralta)'
  },
  'fr-ca': {
    badge: 'Planificateur de trajet cadencé TPV · Zéro tourniquet TPV',
    title: 'Planifier votre trajet sans marches en train, métro et autobus',
    lead: 'Choisissez votre point de départ et d’arrivée (y compris les gares internationales) pour voir le temps exact porte-à-porte, les correspondances garanties à niveau (550 mm) et les tarifs réels : l’ensemble des services TPV est gratuit à 0,00 € (contre 25,00 € de stationnement), alors que les trains internationaux vers la Valdaure facturent leur billet régulier.',
    fromLabel: 'Point de départ',
    toLabel: 'Destination',
    presetMorning: 'Trajet d’université (Château → UNV · 39 min)',
    presetLiceu: 'Trajet de Maude (Château → Lycée international · 41 min)',
    presetMuseum: 'Château → Musée Checkpoint Delta (14 min)',
    presetFrankfurt: 'Aéroport de Francfort → Castèld de Pieralta',
    totalTimeLabel: 'Temps total porte-à-porte',
    fareLabel: 'Tarif services TPV (train, métro & autobus)',
    intlFareLabel: 'Billet international + services TPV',
    fareFreeValue: '0,00 € (100 % TPV Gratuit)',
    fareFrankfurtValue: '38,00 € EuroBahn + 0,00 € TPV',
    farePlzenValue: '19,00 € BohemiaRail + 0,00 € TPV',
    fareBothIntlValue: '57,00 € (EuroBahn 38 € + BohemiaRail 19 €)',
    fareSameStationValue: '0,00 € (Même arrêt)',
    farePolicyNote: 'Pourquoi les trains internationaux sont payants : La gratuité à 0,00 € couvre exclusivement le réseau national TPV (trains Regio R1–R3, Metrò M1/M2 et autobus C1). Les trains transfrontaliers entrant ou sortant du pays (EuroBahn depuis Francfort/Munich et BohemiaRail depuis Plzeň/Prague) demeurent des transporteurs commerciaux à tarif régulier jusqu’à Camp-Aurel ou Puont-Aurel Central, où vos correspondances TPV deviennent gratuites.',
    carCompareLabel: 'Stationnement dissuasif en vallée',
    accessNote: '100 % sans marches · Quais à 550 mm · Baies doubles fauteuils · 100 % sans fumée',
    exhibitStamp: 'Simulation d’horaire littéraire · Ocean View Archives (The Keys to Pieralta)'
  },
  la: {
    badge: ' Computatrum Itinerum Horariorum TPV · Nulli Clathri TPV',
    title: ' Describere Iter Sine Gradibus per Vallem et Caput',
    lead: 'Elige stationem profectionis et adventus (etiam trans fines) ut minuta exacta itineris, transitus aequatos 550 mm, et legem vectigalium videas: omnia ministeria publica TPV €0,00 gratuita patent (contra €25,00 stationem autocinetorum), dum tramina externa EuroBahn et BohemiaRail pretium solitum exigunt.',
    fromLabel: 'Statio Profectionis',
    toLabel: 'Statio Adventus',
    presetMorning: 'Iter Matutinum Comitis (Castellum → UNV · 39 min)',
    presetLiceu: 'Iter Scholare Maudae (Castellum → Lyceum · 41 min)',
    presetMuseum: 'Castellum → Museum Stationis Delta (14 min)',
    presetFrankfurt: 'Portus Francofurtensis → Castèld de Pieralta',
    totalTimeLabel: 'Tempus totum a porta ad portam',
    fareLabel: 'Vectigal publicum TPV',
    intlFareLabel: 'Tessera externa + TPV',
    fareFreeValue: '€0,00 (100% TPV Gratuitum)',
    fareFrankfurtValue: '€38,00 EuroBahn + €0,00 TPV',
    farePlzenValue: '€19,00 BohemiaRail + €0,00 TPV',
    fareBothIntlValue: '€57,00 (EuroBahn €38 + BohemiaRail €19)',
    fareSameStationValue: '€0,00 (Eadem Statio)',
    farePolicyNote: 'Lex vectigalium: Immunitas €0,00 ad sola tramina et autoraedas publicas TPV (Regio R1–R3, Metrò M1/M2, linea C1) pertinet. Societates externae trans fines venientes (EuroBahn ex Germania et BohemiaRail ex Bohemia) tesseras mercatorias solitas usque ad Camp-Aurel vel Puont-Aurel Central exigunt.',
    carCompareLabel: 'Portorium stationis autocinetorum in valle',
    accessNote: 'Omnino sine gradibus · Crepidines 550 mm · Spatia bina sellarum rotatarum · Sine fumo',
    exhibitStamp: 'Simulatio Horaria Ficta · Ocean View Archives (The Keys to Pieralta)'
  }
};

// ----------------------------------------------------------------------------
// 2. INTERACTIVE 5-ERA CURRENCY CONVERTER & BANKNOTE ARCHIVE (`/history`)
// ----------------------------------------------------------------------------
export const CURRENCY_CONVERTER_UI = {
  'x-valdauran': {
    badge: 'Convertiduor Monetari Istorìc · 1889–2003',
    title: 'Convertiduor Euro (€) ↔ Escùd Valdauràn (₠) e Bons del Directori (℔)',
    lead: 'Verificàtz la paritàld fixa oficiala amb la Bundesbank e l’èuro (€1,00 = ₠1,95583), esploràtz els cinc bilhèts « Cap Persona Viva » de 1889–2001, e vejatz perqué els Bons del Directori (℔) de la dictatura valon exactamènt €0,00.',
    amountLabel: 'Montant a convertìr',
    unitLabel: 'Moneda de partènza',
    unitEur: 'Èuro modèrn (€ · dempuèi el 1èr de genièr 2002)',
    unitEsc: 'Escùd Valdauràn (₠ · 1889–2001, 1:1 DEM)',
    unitScrip: 'Bons del Directori (℔ · scrip de la dictatura 1869–1888)',
    outEurLabel: 'Valòr en Èuros (€)',
    outEscLabel: 'Valòr en Escùds Valdauràns (₠)',
    outDemLabel: 'Equivalènt Deutsche Mark (DEM)',
    scripWarning: 'VALÒR €0,00 — Bon de trabalh barràld non convertible, anullàld en mai de 1888 (conservàld dins el Còfre #14 coma avertimènt civìc).',
    banknotesTitle: 'Sèria de Bilhèts de l’Escùd Valdauràn (Règla « Cap Persona Viva »)',
    exhibitStamp: ' Gabinèt Numismatìc Fictìu · Ocean View Archives'
  },
  'en-gb': {
    badge: 'Historical Monetary Converter · 1889–2003',
    title: 'Euro (€) ↔ Valdauran Escùd (₠) & Dictatorship Scrip (℔) Calculator',
    lead: 'Convert between modern Euros and the pre-2002 Valdauran Escùd ("The Shield", locked 1:1 with the West German Deutsche Mark at €1.00 = ₠1.95583), inspect the five "Cap Persona Viva" banknotes, or test why 1869–1888 Directorate scrip (℔) converts to €0.00.',
    amountLabel: 'Amount to convert',
    unitLabel: 'Source currency',
    unitEur: 'Modern Euro (€ · circulating since 1 Jan 2002)',
    unitEsc: 'Valdauran Escùd (₠ · 1889–2001 sound money, 1:1 DEM)',
    unitScrip: 'Directorate Labor Scrip (℔ · 1869–1888 closed-loop voucher)',
    outEurLabel: 'Value in Euros (€)',
    outEscLabel: 'Value in Valdauran Escùds (₠)',
    outDemLabel: 'West German Deutsche Mark Parity (DEM)',
    scripWarning: 'VALUE €0.00 — Non-convertible closed-loop regime voucher, nullified May 1888 (preserved in Roman Vault Chest #14 alongside the midnight wheat-barter ledger).',
    banknotesTitle: '1889–2001 Escùd Banknote Series ("Cap Persona Viva" — Zero Living Portraits)',
    exhibitStamp: 'Fictional Numismatic Exhibit · Ocean View Archives'
  },
  'en-us': {
    badge: 'Historical Currency Converter · 1889–2003',
    title: 'Euro (€) ↔ Valdauran Escùd (₠) & Dictatorship Scrip (℔) Converter',
    lead: 'Convert any sum between modern Euros and the pre-2002 Valdauran Escùd ("The Shield", pegged 1:1 to the West German Mark at €1.00 = ₠1.95583), explore the five zero-living-portrait banknotes, or test why 1869–1888 Directorate scrip (℔) equals €0.00.',
    amountLabel: 'Enter amount',
    unitLabel: 'Starting currency',
    unitEur: 'Modern Euro (€ · cash adopted Jan 1, 2002)',
    unitEsc: 'Valdauran Escùd (₠ · 1889–2001 sound currency, 1:1 DEM)',
    unitScrip: 'General Directorate Scrip (℔ · 1869–1888 closed-loop voucher)',
    outEurLabel: 'Value in Euros (€)',
    outEscLabel: 'Value in Valdauran Escùds (₠)',
    outDemLabel: 'Deutsche Mark Parity (DEM)',
    scripWarning: 'VALUE €0.00 — Non-convertible closed-loop forced-labor voucher, nullified May 1888 (exhibited in Treasury Vitrine #14 as a permanent warning against tyranny).',
    banknotesTitle: '1889–2001 Escùd Banknote Series ("Cap Persona Viva" — Zero Living Portraits)',
    exhibitStamp: 'Fictional Numismatic Exhibit · Ocean View Archives'
  },
  'en-ca': {
    badge: 'Historical Currency Converter · 1889–2003',
    title: 'Euro (€) ↔ Valdauran Escùd (₠) & Dictatorship Scrip (℔) Converter',
    lead: 'Convert amounts between the Euro and the 1889–2001 Valdauran Escùd (locked 1:1 to the West German Deutsche Mark at €1.00 = ₠1.95583), inspect all five "Cap Persona Viva" banknotes, and test why 1869–1888 Directorate scrip returns €0.00.',
    amountLabel: 'Enter amount',
    unitLabel: 'Source currency',
    unitEur: 'Modern Euro (€ · adopted Jan 1, 2002)',
    unitEsc: 'Valdauran Escùd (₠ · 1889–2001 sound money, 1:1 DEM)',
    unitScrip: 'Directorate Scrip (℔ · 1869–1888 closed-loop voucher)',
    outEurLabel: 'Value in Euros (€)',
    outEscLabel: 'Value in Valdauran Escùds (₠)',
    outDemLabel: 'Deutsche Mark Parity (DEM)',
    scripWarning: 'VALUE €0.00 — Non-convertible closed-loop regime voucher, nullified May 1888 (preserved in Treasury Vitrine #14).',
    banknotesTitle: '1889–2001 Escùd Banknote Series ("Cap Persona Viva" — Zero Living Portraits)',
    exhibitStamp: 'Fictional Numismatic Exhibit · Ocean View Archives'
  },
  de: {
    badge: 'Historischer Währungsrechner · 1889–2003',
    title: 'Euro (€) ↔ Valdaurer Schild (₠) & Direktorats-Scrip (℔)',
    lead: 'Rechnen Sie Beträge zum amtlichen Bundesbank-Festkurs (1,00 € = 1,95583 ₠ bzw. 1:1 zur Deutschen Mark) um, betrachten Sie die fünf „Cap Persona Viva“-Banknoten und prüfen Sie, warum die Zwangsbons der Diktatur (℔) exakt 0,00 € wert sind.',
    amountLabel: 'Betrag eingeben',
    unitLabel: 'Ausgangswährung',
    unitEur: 'Euro (€ · Bargeldeinführung 1. Jan. 2002)',
    unitEsc: 'Valdaurer Schild / Escùd (₠ · 1889–2001, 1:1 zur DM)',
    unitScrip: 'Bons del Directori (℔ · Diktatur-Bezugsscheine 1869–1888)',
    outEurLabel: 'Wert in Euro (€)',
    outEscLabel: 'Wert in Valdaurer Schild (₠)',
    outDemLabel: 'Parität Deutsche Mark (DEM)',
    scripWarning: 'WERT 0,00 € — Nicht konvertierbarer Zwangsbon der Diktatur, im Mai 1888 für ungültig erklärt (ausgestellt in Schatzkammer-Vitrine Nr. 14).',
    banknotesTitle: 'Banknotenserie 1889–2001 („Cap Persona Viva“ — Kein lebendes Staatsoberhaupt)',
    exhibitStamp: 'Fiktives Münzkabinett · Ocean View Archives'
  },
  fr: {
    badge: 'Convertisseur monétaire historique · 1889–2003',
    title: 'Convertisseur Euro (€) ↔ Écu valdauran (₠) & Bons du Directoire (℔)',
    lead: 'Convertissez toute somme selon la parité officielle Bundesbank (1,00 € = 1,95583 ₠, ancré à 1:1 sur le Deutsche Mark), explorez les cinq billets « Cap Persona Viva » et constatez pourquoi les bons fermés de la dictature (℔) valent 0,00 €.',
    amountLabel: 'Montant à convertir',
    unitLabel: 'Devise de départ',
    unitEur: 'Euro moderne (€ · fiduciaire depuis le 1er janv. 2002)',
    unitEsc: 'Écu valdauran / Escùd (₠ · 1889–2001, parité 1:1 DEM)',
    unitScrip: 'Bons del Directori (℔ · bons captifs 1869–1888)',
    outEurLabel: 'Valeur en Euros (€)',
    outEscLabel: 'Valeur en Écus valdaurans (₠)',
    outDemLabel: 'Parité Deutsche Mark (DEM)',
    scripWarning: 'VALEUR 0,00 € — Bon de travail captif non convertible, annulé en mai 1888 (exposé dans la Vitrine n° 14 de la Galerie du Trésor).',
    banknotesTitle: 'Série de billets 1889–2001 (« Cap Persona Viva » — Zéro portrait de dirigeant vivant)',
    exhibitStamp: 'Cabinet numismatique fictif · Ocean View Archives'
  },
  'fr-ca': {
    badge: 'Convertisseur monétaire historique · 1889–2003',
    title: 'Convertisseur Euro (€) ↔ Écu valdauran (₠) & Scrip de la dictature (℔)',
    lead: 'Convertissez n’importe quel montant au taux fixe officiel (1,00 € = 1,95583 ₠, arrimé 1 pour 1 au mark ouest-allemand), découvrez les cinq coupures « Cap Persona Viva » et voyez pourquoi le papier-scrip du Directoire (℔) vaut exactement 0,00 €.',
    amountLabel: 'Montant à convertir',
    unitLabel: 'Monnaie de départ',
    unitEur: 'Euro moderne (€ · billets depuis le 1er janv. 2002)',
    unitEsc: 'Écu valdauran / Escùd (₠ · 1889–2001, parité 1:1 DEM)',
    unitScrip: 'Bons del Directori (℔ · papier-scrip fermé 1869–1888)',
    outEurLabel: 'Valeur en Euros (€)',
    outEscLabel: 'Valeur en Écus valdaurans (₠)',
    outDemLabel: 'Parité Deutsche Mark (DEM)',
    scripWarning: 'VALEUR 0,00 € — Papier-scrip non convertible en circuit fermé, annulé en mai 1888 (conservé dans le Coffre n° 14 avec le registre de troc de blé de minuit).',
    banknotesTitle: 'Coupures de 1889–2001 (« Cap Persona Viva » — Aucune personne vivante sur l’argent)',
    exhibitStamp: 'Exposition numismatique fictive · Ocean View Archives'
  },
  la: {
    badge: 'Ratiocinator Monetarius Historicus · 1889–2003',
    title: 'Ratiocinator Euronis (€) ↔ Scuti Valdaurani (₠) et Schedularum Directorii (℔)',
    lead: 'Converte quamlibet summam secundum paritatem certam (€1,00 = ₠1,95583, 1:1 cum Marca Germanica), inspice quinque chartas nummarias legis "Cap Persona Viva", atque experire cur schedulae Directorii (℔, 1869–1888) exacte €0,00 valeant.',
    amountLabel: 'Summa convertenda',
    unitLabel: 'Moneta originis',
    unitEur: 'Euro recens (€ · ab Kal. Ian. MMII in usu)',
    unitEsc: 'Scutum Valdauranum / Escùd (₠ · 1889–2001, 1:1 DEM)',
    unitScrip: 'Bons del Directori (℔ · schedulae coactae 1869–1888)',
    outEurLabel: 'Pretium in Euronibus (€)',
    outEscLabel: 'Pretium in Scutis Valdauranis (₠)',
    outDemLabel: 'Aequatio Marcae Germanicae (DEM)',
    scripWarning: 'PRETIUM €0,00 — Schedula operaria clausa nec convertibilis, mense Maio 1888 irrita facta (in Arca Romana XIV cum codice permutationis tritici ad exemplum servata).',
    banknotesTitle: 'Series Chartarum Scuti 1889–2001 ("Cap Persona Viva" — Nulla Effigies Hominis Vivi)',
    exhibitStamp: ' Specimen Numismaticum Fictum · Ocean View Archives'
  }
};

export const ESCUD_BANKNOTES = [
  {
    denom: '₠5',
    euroEquiv: '€2.56',
    motifValdauran: 'Viaducte Ferroviari de la Gòrja Alpina (1884)',
    motifs: {
      'x-valdauran': 'Viaducte Ferroviari de la Gòrja Alpina · Gris-Ardesa',
      'en-gb': 'Alpine Gorge Stone Rail Viaduct · Slate Blue-Grey',
      'en-us': 'Alpine Gorge Stone Rail Viaduct · Slate Blue-Gray',
      'en-ca': 'Alpine Gorge Stone Rail Viaduct · Slate Blue-Grey',
      de: 'Eisenbahnviadukt der Alpenschlucht · Schieferblau',
      fr: 'Viaduc ferroviaire des gorges alpines · Gris ardoise',
      'fr-ca': 'Viaduc ferroviaire des gorges alpines · Gris ardoise',
      la: 'Pons Ferriviarius Lapideus Faucium Alpinarum · Color Ardesiacus'
    }
  },
  {
    denom: '₠10',
    euroEquiv: '€5.11',
    motifValdauran: 'Forn Comunàld e Garbas de Blàld d’Aur',
    motifs: {
      'x-valdauran': 'Forn Comunàld e Blàld de Troc de 1887 · Ambra',
      'en-gb': '1887 Midnight Wheat-Barter Bakehouse · Warm Amber',
      'en-us': '1887 Midnight Wheat-Barter Bakehouse · Warm Amber',
      'en-ca': '1887 Midnight Wheat-Barter Bakehouse · Warm Amber',
      de: 'Mitternachts-Backstube des Weizentauschs 1887 · Bernstein',
      fr: 'Fournil du troc de blé de minuit 1887 · Ambre doré',
      'fr-ca': 'Fournil du troc de blé de minuit 1887 · Ambre doré',
      la: 'Pistrinum Permutationis Tritici Nocturnae (1887) · Color Sucineus'
    }
  },
  {
    denom: '₠20',
    euroEquiv: '€10.23',
    motifValdauran: 'Las Quaranta-Sièis Lanternas Scuras (1890)',
    motifs: {
      'x-valdauran': 'El Memoriàld de las 46 Lanternas Scuras · Carmesì',
      'en-gb': 'Memorial of the 46 Darkened Bronze Lanterns · Crimson',
      'en-us': 'Memorial of the 46 Darkened Bronze Lanterns · Crimson',
      'en-ca': 'Memorial of the 46 Darkened Bronze Lanterns · Crimson',
      de: 'Ehrenmal der 46 Verdunkelten Bronzelaternen · Karmesinrot',
      fr: 'Mémorial des 46 Lanternes de bronze éteintes · Cramoisi',
      'fr-ca': 'Mémorial des 46 Lanternes de bronze éteintes · Cramoisi',
      la: 'Sacrarium XLVI Lucernarum Aenearum Obscuratarum · Color Puniceus'
    }
  },
  {
    denom: '₠50',
    euroEquiv: '€25.56',
    motifValdauran: 'Castèld de Pieralta — Espècimen #0001',
    motifs: {
      'x-valdauran': 'Castèld de Pieralta e las Doas Tors (Espècimen #0001) · Esmerauda',
      'en-gb': 'Castèld de Pieralta Sanctuary Towers (Specimen #0001) · Pine Emerald',
      'en-us': 'Castèld de Pieralta Sanctuary Towers (Specimen #0001) · Pine Emerald',
      'en-ca': 'Castèld de Pieralta Sanctuary Towers (Specimen #0001) · Pine Emerald',
      de: 'Zufluchtsburg Castèld de Pieralta (Muster #0001) · Tannengrün',
      fr: 'Forteresse-sanctuaire Castèld de Pieralta (Spécimen #0001) · Émeraude',
      'fr-ca': 'Forteresse-sanctuaire Castèld de Pieralta (Spécimen #0001) · Émeraude',
      la: 'Arx Perfugii Castèld de Pieralta (Exemplar #0001) · Color Smaragdinus'
    }
  },
  {
    denom: '₠100',
    euroEquiv: '€51.13',
    motifValdauran: 'Puont-Aurel e l’Estèla de la Libertàld (1888)',
    motifs: {
      'x-valdauran': 'Puont Roman d’Aurel e Estèla de la Libertàld · Blau-Azur e Aur',
      'en-gb': 'Roman Bridge of Puont-Aurel & Star of Liberty · Civic Azure & Gold',
      'en-us': 'Roman Bridge of Puont-Aurel & Star of Liberty · Civic Azure & Gold',
      'en-ca': 'Roman Bridge of Puont-Aurel & Star of Liberty · Civic Azure & Gold',
      de: 'Römerbrücke von Puont-Aurel & Freiheitsstern · Azurblau & Gold',
      fr: 'Pont romain de Puont-Aurel & Étoile de la Liberté · Azur & Or',
      'fr-ca': 'Pont romain de Puont-Aurel & Étoile de la Liberté · Azur & Or',
      la: 'Pons Romanus Aurelii et Stella Libertatis · Caeruleus et Aureus'
    }
  }
];

// ----------------------------------------------------------------------------
// 3. BILINGUAL CONSTITUTIONAL GAZETTE READER (`/government`)
// ----------------------------------------------------------------------------
export const GAZETTE_UI = {
  'x-valdauran': {
    eyebrow: 'El Butletìn Constitucionàld · Tèxtes Fondamentàlds Bilingües',
    title: 'Carta de la Dignitàld Umana e Lleis de la Republica',
    lead: 'Legissètz els cinc tèxtes constitucionàlds claus en valdauràn originàld còsta a còsta amb vòstra lenga.',
    stamp: 'Exibiciòn Constitucionàlda Literària · Ocean View Archives (Ficciòn)'
  },
  'en-gb': {
    eyebrow: 'Official Constitutional Gazette · Parallel Bilingual Texts',
    title: 'Foundational Statutes of Republica de Valdaura',
    lead: 'Read the Republic’s five signature constitutional statutes in original Valdauràn side by side with English.',
    stamp: 'Literary Constitutional Exhibit · Ocean View Archives (Work of Fiction)'
  },
  'en-us': {
    eyebrow: 'Official Constitutional Gazette · Parallel Bilingual Texts',
    title: 'Foundational Statutes of Republica de Valdaura',
    lead: 'Inspect the Republic’s five signature statutes in original Valdauràn side by side with American English.',
    stamp: 'Literary Constitutional Exhibit · Ocean View Archives (Work of Fiction)'
  },
  'en-ca': {
    eyebrow: 'Official Constitutional Gazette · Parallel Bilingual Texts',
    title: 'Foundational Statutes of Republica de Valdaura',
    lead: 'Read the Republic’s five foundational constitutional acts in original Valdauràn alongside Canadian English.',
    stamp: 'Literary Constitutional Exhibit · Ocean View Archives (Work of Fiction)'
  },
  de: {
    eyebrow: 'Verfassungsgesetzblatt · Zweisprachige Originaltexte',
    title: 'Grundgesetze der Republik Valdauren im Wortlaut',
    lead: 'Lesen Sie die fünf prägenden Verfassungsartikel im valdaurischen Originaltext parallel zur deutschen Fassung.',
    stamp: 'Literarisches Verfassungsexponat · Ocean View Archives (Fiktion)'
  },
  fr: {
    eyebrow: 'Journal constitutionnel · Textes bilingues parallèles',
    title: 'Lois fondamentales de la République de Valdaure',
    lead: 'Consultez les cinq textes constitutionnels emblématiques en valdauran original côte à côte avec le français.',
    stamp: 'Pièce constitutionnelle littéraire · Ocean View Archives (Œuvre de fiction)'
  },
  'fr-ca': {
    eyebrow: 'Journal constitutionnel · Textes bilingues côte à côte',
    title: 'Chartes et lois fondamentales de la République de Valdaure',
    lead: 'Lisez les cinq textes constitutionnels phares en valdauran original juste à côté de leur version française.',
    stamp: 'Document constitutionnel littéraire · Ocean View Archives (Œuvre de fiction)'
  },
  la: {
    eyebrow: 'Acta Diurna Constitutionalia · Tabulae Bilingues Parallelae',
    title: 'Leges Fundamentales Rei Publicae Vallis Aureliae',
    lead: 'Perlege quinque leges primarias Rei Publicae in sermone Valdaurano originali iuxta versionem Latinam Romanam classicam.',
    stamp: 'Monumentum Iuris Fictum · Ocean View Archives (Opus Fictum)'
  }
};

export const GAZETTE_STATUTES = [
  {
    id: 'art-7',
    year: '1888',
    citation: 'Carta Constitucionàld · Art. 7',
    valdauranTitle: 'Article Sèt — Dignitàld Inviolabla e Santuari Comtàld',
    valdauranClause:
      '« Cap agent de l’Estàld ni cap visitàire pùblic pòt menspresàr, escarneìr o discriminàr una persona en razòn de son andicàp fisìc o cognitìu. Tota violaziòn comporta destituziòn immediata sensa immunitàld e multa civìca de €500 versada integralmènt al Fonds del Diluns Sensa Barreras. En memòria dels 214 enfants salvàlds, la Republica abolìs tota corona reiala mas consèrva el tìtol civìc unìc de Cuont de Valbrun. »',
    translations: {
      'x-valdauran': 'Tèxte originàld inscrich sus el bronze de Puorta Principàld e de la Còrt Suprema de Puont-Aurel (Mai de 1888).',
      'en-gb': '“No officer of the State nor any public visitor may demean, mock, or discriminate against any person by reason of physical or cognitive disability. Every violation carries immediate dismissal without sovereign immunity and a €500 civil fine paid wholly into the Barrier-Free Monday Sanctuary Fund. In gratitude for the 214 sheltered children, the Republic abolishes all royal crowns while preserving the sole civic title of Count of Valbrun.”',
      'en-us': '“No officer of the State nor any public visitor may demean, mock, or discriminate against any person on account of physical or cognitive disability. Every violation carries immediate termination with zero government immunity and a €500 civil fine wired 100% into the Barrier-Free Monday Sanctuary Fund. In gratitude for the 214 sheltered children, the Republic abolishes all royal crowns while preserving the sole civic title of Count of Valbrun.”',
      'en-ca': '“No officer of the State nor any public visitor may demean, mock, or discriminate against any person because of physical or cognitive disability. Every violation carries immediate dismissal without sovereign immunity and a €500 civil fine dedicated wholly to the Barrier-Free Monday Sanctuary Fund. Honoring the 214 sheltered children, the Republic abolishes all royal crowns while preserving the sole civic title of Count of Valbrun.”',
      de: '„Kein Staatsbeamter und kein Besucher darf einen Menschen wegen einer körperlichen oder geistigen Behinderung herabwürdigen oder benachteiligen. Jeder Verstoß zieht die sofortige Entlassung ohne Amtsimmunität sowie ein Bußgeld von 500 € zugunsten des Fonds für den Barrierefreien Montag nach sich. Zum Dank für die 214 geretteten Kinder schafft die Republik alle Königskronen ab und bewahrt einzig den bürgerlichen Ehrentitel des Grafen von Valbrun.“',
      fr: '« Aucun agent de l’État ni aucun visiteur ne peut mépriser, railler ou discriminer une personne en raison de son handicap physique ou cognitif. Toute violation entraîne la révocation immédiate sans immunité souveraine ainsi qu’une amende civile de 500 € intégralement versée au Fonds du Lundi sans barrières. En mémoire des 214 enfants sauvés, la République abolit toute couronne royale mais conserve l’unique titre civique de Comte de Valbrun. »',
      'fr-ca': '« Aucun agent de l’État ni aucun visiteur peut rabaisser, niaiser ou discriminer une personne à cause de son handicap physique ou cognitif. Chaque violation entraîne le renvoi immédiat sans aucune immunité d’État pis une amende civile de 500 € versée à 100 % au Fonds du Lundi sans barrières. En mémoire des 214 enfants protégés dans les caves, la République abolit toute royauté mais garde le seul titre civique de Comte de Valbrun. »',
      la: '“Nullus magistratus Rei Publicae neve ullus hospes publicus quemquam propter infirmitatem corporis aut mentis contemnere, irridere, aut secernere licet. Omnis violatio amotionem protinus ab officio sine ulla immunitate ac multam civilem €500 in Aerarium Diei Lunae Sine Clathris integre solvendam affert. Ob CCXIV pueros in cellis servatos, Res Publica omne diadema regium tollit, unico titulo civili Comitis Vallis Brunae servato.”'
    }
  },
  {
    id: 'coinage-1889',
    year: '1889',
    citation: 'Llei Monetaria · Art. 2',
    valdauranTitle: 'Cap Persona Viva — Llei de l’Escùd Valdauràn',
    valdauranClause:
      '« Tota emissiòn de bons de trabalh barràlds (scrip) ès interdita per sempre. Sus las monedas e els bilhèts de la Republica figuraràn solamènt els ponts, las montanhas e el santuari de Pieralta — cap persona viva, cap monarca e cap cap de govèrn. »',
    translations: {
      'x-valdauran': 'Adoptàld per el Parlamènt de Puont-Aurel après l’anullaziòn dels Bons del Directori (℔).',
      'en-gb': '“All issuance of non-convertible closed-loop labour vouchers (scrip) is prohibited forever. Coins and banknotes of the Republic shall bear solely bridges, Alpine peaks, and the sanctuary of Pieralta — never any living person, monarch, or head of government.”',
      'en-us': '“All issuance of non-convertible closed-loop labor vouchers (scrip) is outlawed forever. Coins and banknotes of the Republic shall depict solely bridges, Alpine peaks, and the sanctuary of Pieralta — never any living person, monarch, or sitting politician.”',
      'en-ca': '“All issuance of non-convertible closed-loop labour scrip is prohibited forever. Coins and banknotes of the Republic shall depict only bridges, Alpine peaks, and the sanctuary of Pieralta — never any living person, monarch, or head of government.”',
      de: '„Jede Ausgabe nicht konvertierbarer Zwangsbezugsscheine (Scrip) ist auf Dauer verboten. Münzen und Banknoten der Republik zeigen ausschließlich Brücken, Alpengipfel und die Zufluchtsburg Pieralta — niemals eine lebende Person, einen Monarchen oder einen Regierungschef.“',
      fr: '« Toute émission de bons de travail captifs non convertibles est interdite à jamais. Les pièces et billets de la République ne porteront que les ponts, les sommets alpins et le sanctuaire de Pieralta — jamais aucune personne vivante, monarque ou chef de gouvernement. »',
      'fr-ca': '« Toute impression de papier-scrip fermé non convertible est interdite pour toujours. Les pièces pis les billets d’la République montrent rien que les ponts, les montagnes pis le sanctuaire de Pieralta — jamais une personne vivante, un roi ou un politicien au pouvoir. »',
      la: '“Omnis editio schedularum operariarum non convertibilium in perpetuum vetatur. Nummi et chartae Rei Publicae solos pontes, iuga Alpina, atque arcem perfugii Pieraltae exhibento — numquam hominem vivum, regem, aut principem magistratum.”'
    }
  },
  {
    id: 'clean-air-2003',
    year: '2003',
    citation: 'Llei Nacionàlda · 22 Setembre 2003',
    valdauranTitle: 'Llei Nacionàlda de l’Aire Net (Vòte 94–2)',
    valdauranClause:
      '« Per tal que cada ciutadàn e estudiant menazàld per d’interacciòns medicalas mortàldas pòsca viatjàr e estudiàr en seguretàld, el fum de tabàc ès interdìt en tots els trens e estaziòns TPV, cafès, restaurants, musèus e campus universitaris de la Republica. »',
    translations: {
      'x-valdauran': 'Primièra llei nacionàlda d’aire net integral en Euròpa, votada après l’arribada del Cuont Benedìt.',
      'en-gb': '“So that every citizen and student living with life-threatening medical contraindications may travel and study in safety, tobacco smoke is prohibited across all TPV trains and stations, cafés, restaurants, museums, and university campuses of the Republic.”',
      'en-us': '“So that every citizen and student with life-threatening medication interactions can ride transit, dine, and attend college safely, tobacco smoking is banned across all TPV trains and stations, cafés, restaurants, museums, and university campuses nationwide.”',
      'en-ca': '“So that every citizen and student with life-threatening medical interactions may travel, dine, and study safely, tobacco smoking is prohibited across all TPV trains and stations, cafés, restaurants, museums, and university campuses nationwide.”',
      de: '„Damit jeder Bürger und Studierende mit lebensbedrohlichen Medikamenten-Wechselwirkungen sicher reisen und studieren kann, ist Tabakrauch in sämtlichen TPV-Zügen und -Bahnhöfen, Cafés, Restaurants, Museen und Hochschulen der Republik untersagt.“',
      fr: '« Afin que chaque citoyen et étudiant exposé à des contre-indications médicales vitales puisse circuler et étudier en sécurité, la fumée de tabac est interdite dans tous les trains et gares TPV, cafés, restaurants, musées et campus universitaires de la République. »',
      'fr-ca': '« Pour que chaque citoyen pis chaque étudiant qui prend un médicament vital incompatible avec la fumée puisse prendre le train, manger au café pis aller à l’université sans risquer sa vie, le tabac est interdit dans tous les trains, gares, cafés, musées et campus du pays. »',
      la: '“Ut quisque civis et alumnus cuius medicamenta cum nicotiana mortifere pugnant tuto iter facere ac litteris studere possit, fumus tabaci in omnibus traminibus stationibusque TPV, thermopoliis, popinis, museis, et campis academicis Rei Publicae penitus interdicitur.”'
    }
  },
  {
    id: 'two-page-rule',
    year: '1890 / 1990',
    citation: 'Còdi d’Educaziòn · Art. 14',
    valdauranTitle: 'La Règla de las Doas Paginas — L’Anatomia de la Tirania',
    valdauranClause:
      '« En dètzèna annada e a l’Universitàld Nacionàld, cada estudiant examina sus la pagina esquèrra els decrèts originàlds de las tres tiranias (Directori de 1869, regim nazì 1933–1945 e blòc sovietìc 1917–1991) e sus la pagina drèita els registres de las victimas, completàld pel viatge memoriàld gratuìt en tres etapas: Pieralta, Dachau e Auschwitz-Birkenau. »',
    translations: {
      'x-valdauran': 'Finanzàld a 100 % pel budgèt d’educaziòn universàlda sensa cap còst per l’estudiant.',
      'en-gb': '“In Year 11 (10th Grade) and at the National University, every student examines on the left-hand page the unedited decrees of the three tyrannies (1869 Directorate, 1933–1945 Nazi regime, and 1917–1991 Soviet Bloc) and on the right-hand page the forensic victim ledgers — paired with the 100% state-funded three-stage memorial practicum: Pieralta, Dachau, and Auschwitz-Birkenau.”',
      'en-us': '“In 10th Grade and at the National University, every student studies on the left-hand page the primary-source decrees of the three tyrannies (1869 Directorate, 1933–1945 Nazi regime, and 1917–1991 Soviet Bloc) and on the right-hand page the forensic victim ledgers — paired with the 100% tuition-free three-stage memorial trip: Pieralta, Dachau, and Auschwitz-Birkenau.”',
      'en-ca': '“In Grade 10 and at the National University, every student examines on the left-hand page the primary decrees of the three tyrannies (1869 Directorate, 1933–1945 Nazi regime, and 1917–1991 Soviet Bloc) and on the right-hand page the forensic victim ledgers — paired with the 100% publicly funded three-stage memorial practicum: Pieralta, Dachau, and Auschwitz-Birkenau.”',
      de: '„In der 10. Jahrgangsstufe sowie an der Nationalen Universität studiert jeder Lernende auf der linken Buchseite die Originaldekrete der drei Gewaltherrschaften (Direktorat 1869, NS-Regime 1933–1945, Sowjetblock 1917–1991) und auf der rechten Seite die Opfer- und Überlebendenakten — verbunden mit der zu 100 % staatlich finanzierten dreistufigen Gedenkfahrt: Pieralta, Dachau und Auschwitz-Birkenau.“',
      fr: '« En classe de seconde et à l’Université nationale, chaque étudiant analyse sur la page de gauche les décrets originaux des trois tyrannies (Directoire de 1869, régime nazi 1933–1945 et bloc soviétique 1917–1991) et sur la page de droite les registres forensiques des victimes — complétés par le voyage mémoriel gratuit en trois étapes : Pieralta, Dachau et Auschwitz-Birkenau. »',
      'fr-ca': '« En quatrième secondaire (10e année) pis à l’Université nationale, chaque élève étudie sur la page de gauche les décrets originaux des trois tyrannies (Directoire de 1869, régime nazi 1933–1945 et bloc soviétique 1917–1991) et sur la page de droite les registres réels des victimes — avec le voyage de mémoire en trois étapes payé à 100 % par l’éducation publique : Pieralta, Dachau et Auschwitz-Birkenau. »',
      la: '“In decimo anno scholae atque in Universitate Nationali quisque discipulus in pagina sinistra decreta ipsa trium tyrannidum (Directorii 1869, dominationis Nazisticae 1933–1945, et imperii Sovietici 1917–1991), in pagina vero dextra tabulas ipsas victimarum inspicit — addito itinere memoriali triplici publico sumptu gratuito: Pieralta, Dachau, et Auschwitz-Birkenau.”'
    }
  },
  {
    id: 'subsoil-1949',
    year: '1949',
    citation: 'Llei Nacionàlda · Art. 3 (Sòtsòld)',
    valdauranTitle: 'Llei del Santuari del Sòtsòld e de Non-Extracziòn',
    valdauranClause:
      '« Davant l’esclavatge mortàld de las minas d’urani de Jáchymov darrièr la crèsta orientàlda, la vena granìtica profunda a 600 m sota las montanhas del nòrd ès sagelada per sempre sensa extracziòn sota Parc Nacionàld Forestièr. La Republica fonciona a 100 % amb l’idroelectricitàld neta de las gòrjas, el quars pur de La Vena Blanca e la piera alpina. »',
    translations: {
      'x-valdauran': 'Votada a l’unanimitàld en 1949 per empachàr tota mina d’urani, gardant intactes el parc forestièr del nòrd e las aigas de las gòrjas.',
      'en-gb': '“Witnessing the lethal slave-labour uranium pits at Jáchymov across the eastern ridge, the deep granite pitchblende and lithium-tin seam 600 m beneath the northern slate mountains is sealed unmined in perpetuity beneath a National Forest Park. The Republic powers its electric rail 100% from clean mountain gorge hydroelectricity alongside pure La Vena Blanca optical reef quartz and Alpine stone craft.”',
      'en-us': '“Witnessing the lethal slave-labor uranium mines at Jáchymov across the eastern ridge, the deep granite pitchblende and lithium-tin vein 600 m beneath the northern slate mountains is permanently sealed unmined beneath a protected National Forest Park. The Republic powers TPV rail 100% on clean mountain gorge hydroelectricity alongside 99.8%-pure La Vena Blanca optical reef quartz and Alpine stone craft.”',
      'en-ca': '“Witnessing the lethal slave-labour uranium mines at Jáchymov across the eastern ridge, the deep granite pitchblende and lithium-tin vein 600 m beneath the northern slate mountains is permanently sealed unmined beneath a National Forest Park. The Republic powers TPV rail 100% on clean mountain gorge hydroelectricity alongside 99.8%-pure La Vena Blanca optical reef quartz and Alpine stone craft.”',
      de: '„Angesichts der tödlichen Zwangsarbeits-Urangruben von Jáchymov jenseits des Ostkamms bleibt die 600 m tief unter den nördlichen Schieferbergen verlaufende Pechblende- und Lithium-Granitader auf Dauer unberührt unter einem Nationalen Waldschutzpark versiegelt. Die Republik betreibt ihre Bahnen zu 100 % mit sauberer Gebirgswasserkraft neben dem reinen Quarzriff La Vena Blanca und alpinem Steinhandwerk.“',
      fr: '« Devant l’esclavage meurtrier des mines d’uranium de Jáchymov derrière la crête orientale, le filon granitique profond de pechblende et de lithium à 600 m sous les montagnes d’ardoise du nord est scellé à perpétuité sans extraction sous Parc national forestier. La République alimente son rail à 100 % par l’hydroélectricité propre des gorges, aux côtés du quartz optique pur de La Vena Blanca et de la pierre alpine. »',
      'fr-ca': '« Devant les mines d’uranium forcées meurtrières de Jáchymov juste de l’autre bord de la crête est, la veine profonde d’uranium et de lithium à 600 m sous les montagnes du nord est scellée pour toujours sans aucune mine sous un Parc national forestier. La République fait rouler ses trains à 100 % à l’hydroélectricité propre des gorges, avec le quartz optique pur de La Vena Blanca et la pierre alpine. »',
      la: '“Ob servitutem mortiferam fodinarum uranii Iachimovensium trans iugum orientale, vena granitica profunda sexcentis metris sub montibus septentrionalibus in perpetuum intacta sub Silva Nationali Sacrata obsignatur. Res Publica vias ferreas electricas centum partibus ex vi aquarum faucium mundissima una cum crystallo purissimo Venae Albae et arte lapidaria Alpina sustinet.”'
    }
  }
];
