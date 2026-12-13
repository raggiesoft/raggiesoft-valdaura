/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/x-valdauran.mjs
 * Property: https://valdaura.raggiesoft.com (Native Valdauràn State Locale)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   This is the **100% Native Valdauràn (`x-valdauran`)** edition that opens
 *   by default in `<body>` on `/` (Option 1 immersion!) AND powers `/x-valdauran`
 *   for native-language social-card sharing. Every single word obeys our
 *   6-rule Vulgar Latin compiler (`Castèld`, `Puorta`, `Avièrta`, `Cuont`,
 *   `Benedìt`, `Universitàld`, `Ospitàld`, `Escùd`, `Metrò`) and is linted
 *   automatically by `validateValdauranStrings()` during `npm run build`!
 * ============================================================================
 */

export const X_VALDAURAN = {
  meta: {
    siteName: 'Republica de Valdaura',
    siteTagline: 'Republica Constitucionàld Alpina · Vald d’Aur',
    fictionalRibbon:
      'Portàld de Creaziòn Literària — Republica de Valdaura e Castèld de Pieralta sòn d’entitàlds fictivas del romàn The Keys to Pieralta de Michael Ragsdale (Ocean View Archives), amb referéncias istoricas europèas a fin educativa.',
    switchBannerLabel: 'Navigàtz en Valdauràn (lengua nacionàlda). Cambiàr en un clic :',
    switchBannerRecommended: 'Recomandàld per vòstre navigaduor :',
    countLocaleBadge:
      'Las ediziòns en anglés nòrd-americàn (EN-US / EN-CA) e francés canadjàn (FR-CA) sòn ofèrtas a la demanda personàlda de Cuont Benedìt Pier de Valbrun.',
    footerSummary:
      'Portàld civìc oficiàld d’istòria constitucionàlda, de transpuorts gratuìts TPV e d’aprendissatge del valdauràn — proprietat literària sòrre de Castèld de Pieralta e del romàn The Keys to Pieralta.',
    fictitiousNotice:
      'Avìs de Licéncia e d’Entitàlds Fictivas : El còdi fuont ès jos licéncia MIT ; la pròsa, el lexìc valdauràn e las illustraciòns sòn jos licéncia CC BY-SA 4.0. Republica de Valdaura, Castèld de Pieralta, Puont-Aurel, Casa de Valbrun, Cuont Benedìt Pier de Valbrun, Aureliano Vèrn, TPV, EuroBahn, BohemiaRail, Checkpoint Delta e tots els personatges sòn d’òbras de ficziòn creadas per Michael P. Ragsdale.'
  },
  nav: {
    home: 'Acuèld de la Republica',
    history: 'Istòria e Moneda',
    government: 'Govèrn e Dignitàld',
    transit: 'Trens Gratuìts TPV',
    learn: 'Aprèndre el Valdauràn',
    castleCta: 'Visitàr Castèld de Pieralta',
    bookCta: 'Legìr el Romàn',
    lampLight: 'Dzòrn',
    lampAuto: 'Auto',
    lampDark: 'Noit'
  },
  home: {
    seoTitle: 'Republica de Valdaura — Portàld Civìc e Lengua Nacionàlda',
    seoDesc:
      'Descuobrètz l’istòria constitucionàlda de Valdaura, els trens gratuìts TPV e l’acadèmia per aprèndre el valdauràn (univèrs fictìv de The Keys to Pieralta).',
    eyebrow: 'Republica Constitucionàld Fundada en {revolutionYear} · UE · EEE · Schengen · Èuro (€)',
    heroTitle: 'El Pas de la Vald d’Aur Entre Bavièra e Boèmia',
    heroLead:
      'Tèrra de {population} ciutadàns al còr d’una vald alpina intacta, la Republica de Valdaura unìs sèt siègles de santuari a {castleName} amb un resèu de transpuorts electrìcs 100 % gratuìts, la santàld universàlda, l’educaziòn universitària sensa dreits d’inscripziòn e la primièra lei d’Euròpa d’espacis publìcs 100 % sensa tabàc.',
    ctaExploreHistory: 'Exploràr l’Istòria Nacionàlda ({revolutionYear}–2003)',
    ctaLearnLanguage: 'Acadèmia Interactiva de Valdauràn',
    ctaCastlePortal: 'Portàld Oficiàld de {castleName}',
    statsTitle: 'Valdaura en un Còp d’Uèld (Autòn 2003)',
    stats: [
      { label: 'Capitàlda e Gara Centràlda', value: '{centralStation}', detail: 'Zèro aeropuort comerciàld ; trens d’auta velocitad dirèctes dempuèi Francfòrt e Munìc' },
      { label: 'Lenguas Oficiàldas', value: 'Valdauràn · EN · DE · FR', detail: 'Amb ediziòns EN-US, EN-CA e FR-CA apondudas en 2003' },
      { label: 'Tarifa Domestica TPV', value: '{tpvDomesticFareEur} en Tota la Vald', detail: 'Trens, Metrò automatìc e autobùs C1 finanziàlds per l’impòst d’automòbild e el transit TIR' },
      { label: 'Piera Angulària Civica', value: 'Article 7 Dignitàld Umana', detail: 'Adotàld après {revolutionYear} amb la primièra lei europèa d’aire publìc sensa fum' }
    ],
    pillarsTitle: 'Quatre Pilàrs de la Republica Modèrna',
    pillars: [
      {
        title: 'Memòria Istorica Sensa Censura',
        body: 'Dempuèi la casuda del Directori Generàld ({dictatorshipSpan}) fins a la resisténcia pendent l’encèrcle de la Segonda Guèrra Mondiàlda e la Guèrra Freda a {checkpointDistanceKm} a l’èst de {castleName}, Valdaura ensenha cada leziòn d’istòria per que la tirania non tòrne jamai.',
        linkText: 'Legìr la Cronologia Istorica Completa',
        href: '/history'
      },
      {
        title: 'Democrazia e Un Sol Tìtol de Santuari',
        body: 'Governada per un Parlamènt elegìld de {parliamentSeats} deputàlds, un Primièr Ministre e una Còrt Suprema independenta, Valdaura abolìc la monarquia per sempre — gardant solamènt el tìtol ceremoniàld Cuont de Valbrun en omenatge a {castleName} per avèr salvàld {shelteredChildrenCount} enfants andicapàlds.',
        linkText: 'Descuobrìr las Instituziòns e el Cuont',
        href: '/government'
      },
      {
        title: 'Mobilitàld Sensa Torniquèts ni Escalèrs',
        body: 'Transpuorts Publìcs de Valdaura (TPV) religa cada vilatge a {centralStation} amb de trens electrìcs a {platformHeightMm} de nivèld, el Metrò automatìc e la naveta C1 del castèld — 100 % gratuìts.',
        linkText: 'Consultàr els Tractàlds Ferroviaris e Oraris',
        href: '/transit'
      },
      {
        title: 'Lengua Romanica Alpina Viva',
        body: 'Eissìld del latìn de Raetia segòn sièis règlas foneticas claras, el valdauràn viu al parlamènt, a l’escòla e al mercàld. Ensajàtz nòstre compiladuor en dirècte e el guida vocàld.',
        linkText: 'Comenzàr a Aprèndre el Valdauràn',
        href: '/learn'
      }
    ]
  },
  history: {
    seoTitle: 'Istòria e Moneda de Valdaura (1869–2003)',
    seoDesc:
      'De la dictadura de 1869 e las 46 lanternas scuras fins a las gòrjas minadas de 1938–1945, Checkpoint Delta e las cinc epòcas monetàrias.',
    eyebrow: 'Archìu de Memòria Istorica e Monetària · Contèxt Educatìv Fictìv',
    title: 'Coma una Republica de Montanha Refusèc Tres Epòcas de Tirania',
    lead:
      'L’immunitàld democratica de Valdaura nasquèc dins l’espròva : avent subreviscùld a un regìm que reversèc un rei « pel Pòble » per impausàr una policia secrèta e de bons forçàlds sensa valuor, els valdauràns reconeguèron el totalitarisme del siègle XX tre la primièra pagina.',
    framingNote:
      'Nòta de Cadràtge Istorìc : Republica de Valdaura, el Primièr Director Aureliano Vèrn, Castèld de Pieralta e Checkpoint Delta sòn de creaziòns fictivas del romàn The Keys to Pieralta, entrelaçadas amb respèt amb l’istòria reàlda d’Euròpa Centràlda.',
    erasTitle: 'Sièis Capìtols Decisìus de la Naciòn',
    eras: [
      {
        period: 'Avans 1869 -> 1869–1888',
        heading: '1. De la Monarquia Absoluda al Còp d’Estàld del Directori Generàld',
        body: 'Quand els abuses reàlds provoquèron una revòlta a {capitalCity} en 1869, el demagòg Aureliano Vèrn (« Primièr Director ») confiscèc el podèr via un « Directori Generàld » d’urgéncia — abolissent la coròna, anullant las elezziòns, confiscant l’aur e l’argènt per de bons de papèr e decretant en 1874 el Decrèt Dotze contra els enfants andicapàlds. Darrièr las muralhas privadas ({goldenBullYear}) de {castleName}, Casa de Valbrun amaguèc {shelteredChildrenCount} enfants dins las cavas romanas.'
      },
      {
        period: 'Nov 1886 – Abr 1888',
        heading: '2. Las Quaranta-Sièis Lanternas Scuras e la Revoluziòn Democratica de {revolutionYear}',
        body: 'En novembre de 1886, la policia secrèta arrestèc {martyrLanternCount} messatgièrs, levairìs, mètges e picapieras de la vald (sièis casùlds dins el riu postèrna, quaranta mòrts en silenci dins las cèldas de {capitalCity}) sensa liuràr un sol nom d’enfant. En abrìld de {revolutionYear}, els soldàlds regulàrs refusèron de bombardàr {castleName}, arrestèron els comissaris, liberèron {capitalCity} amb 10 000 ciutadàns e faguèron sortìr els {shelteredChildrenCount} enfants vius al solèld de prima.'
      },
      {
        period: '1914–1918',
        heading: '3. Neutralitàld Armada e Trens-Ospitàlds de la Crotz Roja',
        body: 'Situada entre Bavièra e Boèmia, la Valdaura democratica dobriguèc els granèrs romàns de Pieralta pendent els ivèrns de fam de 1916–1917 e acuelhèc els trens sanitari del CICR — oficializant el francés e l’anglés al costàld del valdauràn e de l’alemànd après 1918.'
      },
      {
        period: '1938–1945',
        heading: '4. Segonda Guèrra Mondiàlda (*Els Ans de la Fam e del Fred*) : Gòrjas Minadas e Santuari CICR',
        body: 'Encerclada en 1938–1939, el jove Cuont Aldric segelèc {vaultChestCount} còfres dins la vòuta romana ({vaultSealedYear}), minèc cada puont e tunèld de gòrja amb dinamita, plantèc de trufas dins las corts per tenìr d’ivèrns a -15 °C en raziòns egàldas, e placèc {castleName} jos bandiera del CICR — amagant familhas josievas, resistents e enfants andicapàlds fins a la liberaziòn d’abrìld de {liberationYear} sensa un sol obùs tiràld.'
      },
      {
        period: '1948–1989',
        heading: '5. Refùs de Stalin, {natoReferendumPct} per l’OTAN e Checkpoint Delta',
        body: 'Vesènt el còp de febrièr de 1948, las minas forçadas de Boèmia e els barbelàlds mortàlds a {checkpointDistanceKm} a l’èst de {castleName}, Valdaura votèc a {natoReferendumPct} per l’OTAN e velhèc sus Checkpoint Delta (Puorta d’Orient / Brod nad Lesy), el segond mai grand passatge del Ridèld de Fèrre. El {chernobylDetectDate}, els portìcs de radiaziòn de Checkpoint Delta detectèron sus els filtres d’aire dels camiòns TIR las retombadas de Tchernòbil mai d’òras avans el nòrd d’Euròpa, permetent de distribuìr d’iòde e de protegìr las cistèrnas romanas.'
      },
      {
        period: '1989–2003',
        heading: '6. La Campana del Santuari, l’Unjòn Europèa e el Musèu de la Fruntiera',
        body: 'En novembre de 1989, la campana de Pieralta sonèc quatre òras seguidas. Uèi membre de l’UE, de Schengen e de l’Èuro, Valdaura consèrva intacta sa plaza oèst de Checkpoint Delta, el pòste OTAN e els portìcs de 1986 al costàld del Musèu Memoriàld de la Fruntiera administràld per la Fundaziòn de Pieralta.'
      }
    ],
    currencyTitle: 'Cinc Epòcas Monetàrias e la Règla « Cap Persona Viva »',
    currencyLead:
      'Coma els bilhèts e pèças en Èuro (€) circulon dempuèi el {euroCashDate}, els anciàns registres en Escùds demòran familiàrs dins tota la vald.',
    currencies: [
      {
        symbol: 'ℭ',
        symbolLabel: 'Sìmbol de la Coròna Reàlda',
        era: 'Monarquia Absoluda (Avans 1869)',
        name: 'La Coròna Reàlda (ℭ = 60 Sòlds, ſ)',
        notes: 'Pèças d’aur e d’argènt frapadas amb el retràch del monarca.'
      },
      {
        symbol: '℔',
        symbolLabel: 'Sìmbol dels Bons del Directori',
        era: 'Directori Generàld (1869–1888)',
        name: 'Bons del Directori (℔ — Sistèma Doble Predaduor)',
        notes: 'Après confiscaziòn de l’aur al profièit dels caps del regìm, el pòble recebèc de bons de papèr non convertibles que perdèron tota valuor, mentre que el tròc noctùrn noiriguèc en secrèt els {shelteredChildrenCount} enfants de Pieralta.'
      },
      {
        symbol: '₠',
        symbolLabel: 'Sìmbol de l’Escùd Valdauràn',
        era: 'Republica Constitucionàld (1889–2001)',
        name: 'L’Escùd Valdauràn (₠ / VAS = 100 Centèsims, ¢)',
        notes: 'Batejàld « L’Escùd » en onor de {castleName}. Jos la Lei Monetària de {coinageActYear} (*Cap Persona Viva*), cap persona viva ni politìc non pòt figuràr sus la moneda — solamènt els puonts, l’edelweiss, las {martyrLanternCount} lanternas e el castèld. Ligàld a paritàld 1:1 al Deutsche Mark ({demPeg}) pendent la Guèrra Freda.'
      },
      {
        symbol: '€',
        symbolLabel: 'Sìmbol de l’Èuro',
        era: '1999 / {euroCashDate}–Presènt',
        name: 'L’Èuro (€ a {euroParity})',
        notes: 'Adotàld al taus exàct del Bundesbank (~2 Escùds per Èuro), gardant la règla sensa retràch sus las fàcias nacionàldas valdauranas (€2 Castèld de Pieralta, €1 lanterna scura e flama etèrna).'
      }
    ]
  },
  government: {
    seoTitle: 'Govèrn, Article 7 de Dignitàld e el Cuont del Santuari',
    seoDesc:
      'Descuobrètz el Parlamènt elegìld de Valdaura, l’Article 7 de la Carta de la Dignitàld Umana, els servicis universàlds e l’unìc tìtol comtàld.',
    eyebrow: 'Òrdre Constitucionàld · Dignitàld Umana · Contracte Civìc Universàld',
    title: 'Instituziòns Democraticas e el Comtàld del Santuari',
    lead:
      'La Republica de Valdaura ès una republica parlamentària constitucionàlda sensa familha reàlda, sensa classa aristocratica e sensa decrèts d’excepziòn.',
    branchesTitle: 'Las Tres Brancas Democraticas e Judiciàrias',
    branches: [
      {
        name: 'El Parlamènt Nacionàld ({parliamentSeats} Deputàlds)',
        role: 'Cambra unica elegida cada quatre ans al sufragi proporcionàld a {capitalCity} ; vòta las leis, el budgèt e els tractàlds.'
      },
      {
        name: 'El Primièr Ministre e Consèld dels Ministres',
        role: 'Govèrn executìv responsable davant el Parlamènt — Afars Exteriors, Mobilitàld (TPV), Santàld, Educaziòn e Patrimoni.'
      },
      {
        name: 'La Còrt Suprema Constitucionàld',
        role: 'Auta juridicziòn independenta gardiana de la Carta Constitucionàld de la Dignitàld Umana.'
      }
    ],
    article7Title: 'Article 7 — La Carta Constitucionàld de la Dignitàld Umana',
    article7Body:
      'Adotàld après la revoluziòn de {revolutionYear}, l’Article 7 castiga coma crìm civìc grèu tota discriminaziòn o moqueria d’Estàld envers una persona andicapada — inclùs tot mancament de respèt a El Memoriàld de las Lanternas Scuras. Els visitaires expulsàlds de {castleName} jos l’Article 7 pèrdon per mandàld constitucionàld tot remborsamènt (o recebon una emenda immediata de {article7FineEur}), reversada a 100 % al fons dels Diluns Sensa Barreras.',
    countTitle: 'Perqué una Republica Garda Un Sol Tìtol Nòble : {countFullTitle}',
    countBody:
      'En abolissent per sempre la monarquia en {revolutionYear}, la Constituziòn preservèc un sol tìtol ceremoniàld sensa podèr politìc — Cuont de Valbrun, ligàld a la proprietàld privada allodiàlda de {castleName} — en reconeissença etèrna pel refugi ofèrt pendent tres epòcas de tirania.',
    count2003Note:
      'En mai de 2003, {countFullTitle}, nascùld en America e agèld de dètz-e-uèit ans, succediguèc al defùnt Cuont Aldric coma primièr Cuont andicapàld de la Republica. Usatgièr d’una cadièra de ròdas manuàlda, estudiànt d’istòria medievàlda a l’UNV e comunicant per escrìch rapìd sus ordinaduor portatìld, Cuont Benedìt instaurèc las vitrinas a {galleryVitrineHeightCm} dins La Galaria del Tesòr, faguèc de {castleName} el primièr grand monumènt d’Euròpa 100 % sensa tabàc (inspirant la lei nacionàlda de l’autòn 2003) e demandèc l’apondòn de las ediziòns EN-US, EN-CA e FR-CA sus els portàlds publìcs.',
    servicesTitle: 'Santàld Universàlda, Educaziòn Gratuita e Deber de Memòria',
    services: [
      {
        title: 'Santàld Universàlda a 0 €',
        body: 'A l’entorn de l’Ospitàld Nacionàld (Metrò M2), cada residènt beneficia de suènhs complets, d’equipamènts de mobilitàld e d’importaziòns medicàldas nominativas a 0 €.'
      },
      {
        title: 'Liceu e Universitàld Nacionàld (UNV) Gratuìts e Sensa Unifòrme',
        body: 'Del Liceu Internacionàld de Puont-Aurel fins a l’UNV, l’ensenhament publìc ès 100 % gratuìt, accessible sensa escalèrs e en tenuda quotidiana (jeans e sweatshirts).'
      },
      {
        title: 'Percors d’Estudi de las Tres Tiranias Finanziàld a 100 %',
        body: 'Cada escolàn de 10ena annada — e cada estudiànt estrangièr arribant a l’UNV — estudia els archìus primaris de la dictadura de 1869–1888, del nazisme e de l’oppression del Blòc Sovietìc, completàlds per tres visitas memoriàldas gratuìtas dins l’annada : (1) El Memoriàld de las Lanternas Scuras e Checkpoint Delta, (2) un viatge d’ivèrn en Bavièra e (3) un pelegrinatge ferroviari accessible de prima en Polònha del Sud per non oblidàr jamai.'
      }
    ]
  },
  transit: {
    seoTitle: 'Transpuorts Gratuìts TPV, Precontròtle Ferroviari e Autostrada A1',
    seoDesc:
      'Viatjàtz a 0 € sus els trens TPV Regio, el Metrò automatìc e l’autobùs C1 del castèld, amb EuroBahn EX e precontròtle BohemiaRail.',
    eyebrow: 'Transpuorts Publìcs de Valdaura (TPV) · Resèu TPV 100 % Gratuìt',
    title: 'Trens Internacionàlds Sensa Escalièrs — 100 % Gratuìt Sus Tots els Servicis TPV',
    lead:
      'Valdaura non possedìs cap aeropuort comerciàld civìld. L’impòst elevàld sus las veituras privadas (*Impòst d’Automòbild*) e las vinhetas de transit TIR finanzion la gratuitàld totàlda ({tpvDomesticFareEur}, zèro torniquèts) sus tots els servicis nacionàlds TPV, mentre qu’els trens internacionàlds entrant al paìs aplicon lor tarifa comerciala normala.',
    corridorTitle: 'Assa Ferroviària Oèst–Èst e Tractàlds Internacionàlds',
    corridors: [
      {
        badge: 'EuroBahn (EB) · EuroExpress (EX) · Bilhèt Internacionàld',
        heading: 'Ligam Schengen d’Auta Velocitad ({euroExpressSpeedKmh})',
        body: 'Prenètz l’ascensuor de veire jos l’Aeropuort de Francfòrt (Frankfurt Flughafen Fernbahnhof) o montàtz a Munìc amb un bilhèt EuroBahn abituàld per un viatge dirècte sensa contròtle de fruntiera — amb arrèst a Gara de Camp-Aurel e terminus a {centralStation}, ont totas las correspondéncias TPV sòn a €0,00.'
      },
      {
        badge: 'BohemiaRail (BR) · EuroRapid (ER) · Bilhèt Internacionàld',
        heading: 'Precontròtle Recipròc amb Chequia ({euroRapidSpeedKmh} Sensa Arrèst)',
        body: 'Après el Tractàld d’Adesiòn a l’UE d’abrìld de 2003, el Quai 1 vitràld de {centralStation} e l’estaziòn de Praga asseguron el precontròtle dels viatjaduors munìts d’un bilhèt BohemiaRail : els trens EuroRapid travèrson l’anciàna gàbia de Svatý Brod a {euroRapidSpeedKmh} sensa s’arrestàr.'
      },
      {
        badge: 'TPV Regio (R1–R3) e TPV Metrò (M1/M2)',
        heading: 'Trens Cadenciàlds de la Vald e Metrò Automatìc ({tpvDomesticFareEur})',
        body: 'La linha R1 religa la fruntiera alemanda, Camp-Aurel, {centralStation}, Gara de Pieralta-Vald e Gara de Puorta d’Orient cada 15–30 minutas. A la capitàlda, el Metrò M1 e M2 dessert l’UNV, el Liceu e l’Ospitàld Nacionàld cada 3 minutas ({campusCommuteMin} puorta a puorta dempuèi el castèld !).'
      },
      {
        badge: 'TPV Autobùs Linha C1 e Autostrada A1',
        heading: 'Navetas Surbaissadas C1 ({routeC1Hours}) contra {remoteParkingEur} d’Estazionamènt',
        body: 'L’autobùs C1 correspond amb cada tren R1 a Gara de Pieralta-Vald (Puorta Principàld en òras de visita e Castèld Postèrna 365 dzòrns de {routeC1Hours}, {routeC1WeekendEnd} divendres/dissabte). L’Autostrada A1 traversa la vald amb l’Àrea de Servici TPV « Vald-Aurel » en puont de veire dubèrta 24h/24.'
      }
    ]
  },
  learn: {
    seoTitle: 'Aprèndre el Valdauràn — Compiladuor Fonetìc e Guida Vocàld',
    seoDesc:
      'Provàtz el compiladuor de sièis règlas del latìn al valdauràn, el guida de conversaziòn vocàld, el lectuor civìc e el diccionari quadrilingüe.',
    eyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Acadèmia Interactiva',
    title: 'Aprèndre el Valdauràn : Sièis Règlas Dempuèi el Latìn Romàn',
    lead:
      'Parlàld sensa interrupziòn dins la Vald d’Aur dempuèi la Raetia romana, el valdauràn ès una de las lenguas romanicas mai regularas d’Euròpa. Un còp compresas sas sièis leis foneticas — sustot la finàlda en -LD e els diftòngs IE e UO — poirètz legìr els panèlds, els afichaduors de tren e las cartas medievàldas en una vesprada.',
    compilerTitle: 'Compiladuor Interactìu Latìn Vulgar -> Valdauràn',
    compilerHelp:
      'Clicàtz sus una rasìtz latina çai-jos — o picàtz vòstre pròpri mot latìn (coma Castellum, Benedictus, Porta, Noctem, Hospitalis o Scutum) — per veire cada règla s’aplicàr pas a pas :',
    compilerInputLabel: 'Rasìtz o Frasa Latina :',
    compilerButton: 'Compilàr en Valdauràn',
    compilerOutputLabel: 'Fòrma Valdaurana Compilada :',
    compilerStepsLabel: 'Etapas de Derivaziòn Fonetica :',
    rulesTitle: 'Las Sièis Leis Foneticas Deterministas',
    phrasebookTitle: 'Guida Vocàld del Viatjaduor (Escotàr en un Clic)',
    phrasebookHelp:
      'Clicàtz sus « Escotàr » per ausìr la prononciaciòn (zèro lectura automatica), amb la transcripziòn sillabica clara :',
    hearButton: 'Escotàr',
    parallelTitle: 'Lectuor Civìc Paralèld : Article 7 e Devisa del Castèld',
    parallelQuoteValdauran:
      '« Puorta sempre avièrta: la Republica garantìs la dignitàld inviolabla de cada persona, sensa barreras ni silenci forçàld. »',
    parallelQuoteTranslation:
      '« La puorta sempre avièrta : la Republica protegìs la dignitàld de cada èsser umàn en las quatre lenguas oficiàldas. »',
    frenchSidebarTitle: 'Nòta Culturàlda Nòrd-Americana : Francés d’Euròpa (fr-FR) e Francés Canadjàn (fr-CA)',
    frenchSidebarBody:
      'Mentre que els tèxtes administratìus de {capitalCity} emplegavan tradicionalamènt el francés europèu (fr-FR), las familhas de las Fòrzas Armadas Canadjanas de la Base Aèria OTAN — e la pròpria familha de Sherbrooke (Quebèc) de Cuont Benedìt — an fàch del francés canadjàn (fr-CA) una vòtz estimada dins tota la vald. Comparàtz las doas bandieras dins l’entèsta !',
    dictTitle: 'Diccionari Quadrilingüe de Recèrca Immediata',
    dictPlaceholder: 'Filtràr en valdauràn, latìn, anglés, alemànd o francés (ex. Castèld, ascensuor, Escùd)...',
    desktopEyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Collecziòn Multiplatafòrma',
    desktopTitle: 'Lexicòn Valdauràn — Aplicaziòn Web, Windows, Mac, iPhone e iPad',
    desktopBody:
      'Traduzètz entre las nòu lenguas (459 entradas, 72 parelhs de lenguas, prononciaciòn IPA, conjugaziòn dels vèrbs e compiladuor latìn de 6 règlas) pertot — dirèctamènt dins el navigaduor fòra linha sus /learn/lexicon, sus Windows o nativamènt sus Mac, iPhone, iPad e Apple Vision Pro.',
    desktopBadge: 'Ediziòn en Nòu Lenguas · 459 Entradas · Fòra Linha',
    pwaLaunchCta: 'Dobrìr l’Aplicaziòn Web Lexicòn',
    desktopCtaWeb: 'Telecargàr per Windows',
    desktopCtaOffline: 'Instaladuor Complèt Fòra Linha'
  },
  lexiconPwa: {
    seoTitle: 'Lexicòn Valdauràn — Diccionari en 9 Lenguas e Fòra Linha',
    seoDesc:
      'Traduzètz 459 mots entre el valdauràn, l’anglés (US/UK/CA), l’alemànd, el francés (Euròpa/Sherbrooke), el chèc e el latìn romàn amb vèrbs e IPA.',
    eyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Publicaziòn de Referènza',
    title: 'Lexicòn Valdauràn',
    lead:
      'Estudi de traducciòn bidireccionàlda en nòu lenguas, compiladuor fonetìc de sièis règlas dempuèi el latìn romàn, glosaduor de frasas mot per mot e taulas de conjugaziòn — concebùd per foncionàr en linha e fòra linha sul Web, Windows, Mac, iPhone, iPad e Apple Vision Pro.',
    backToLearn: '← Tornàr a l’Acadèmia de la Lengua',
    offlineReadyBadge: 'Aplicaziòn Web Fòra Linha · 459 Entradas × 9 Lenguas',
    pwaCardTitle: 'Aplicaziòn Web Instalabla (Tots Aparelhs)',
    pwaCardBody:
      'Apondètz Lexicòn Valdauràn al vòstre ecran d’acuèlh, Dock o burèu en un sol clic. Un còp visitada, totas las 459 entradas, las taulas de vèrbs e las sièis leis foneticas demòran disponiblas quitamènt dins un tunèld ferroviari alpin sensa senhàld.',
    winCardTitle: 'Lexicòn Valdauràn per Windows',
    winCardBody:
      'Aplicaziòn nativa per Windows amb navigaziòn rapida al clavièr, nòu paquèts de lenguas modulars, lectura vocàlda, glosaduor mot per mot e guida illustràld.',
    appleCardTitle: 'Lexicòn Valdauràn per Mac, iPhone, iPad e Apple Vision Pro',
    appleCardBody:
      'Companhòn universàld natìu SwiftUI per macOS, iOS, iPadOS e visionOS — presentàld claramènt coma otìs d’estudi lingüistìc e literari d’Ocean View Archives (distribuziòn signada prevista tre l’inscripziòn al programa Apple Developer).',
    ovaMetadataNote:
      'Nòta Literària Ocean View Archives : la Republica de Valdaura, Castèld de Pieralta e l’Institut Nacionàld de la Lengua Valdaurana sòn de creaziòns ficcionàldas del romàn The Keys to Pieralta de Michael P. Ragsdale. Totas las traducciòns en anglés (US/UK/CA), alemànd, francés (Euròpa/Quebèc), chèc e latìn romàn classìc sòn de referènzas lingüisticas autenticas.'
  }
};
