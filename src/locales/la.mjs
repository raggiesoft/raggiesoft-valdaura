/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/la.mjs
 * Property: https://valdaura.raggiesoft.com (Classical Roman Latin Locale `la`)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (CLASSICAL ROMAN LATIN — ZERO ECCLESIASTICAL LATIN):
 *   This file holds the complete **Classical Roman Latin (`la` — `Lingua Latina
 *   Romana`)** translation for `valdaura.raggiesoft.com`.
 *
 *   WHY CLASSICAL ROMAN LATIN MATTERS IN VALDAURA:
 *     1. Valdaura's Golden Valley (*Vallis Aureliae*), its capital bridge
 *        (*Pons Aurelii* -> `Puont-Aurel`), and Era I of `Castèld de Pieralta`
 *        (*Castra Petrae Altae*, 3rd-century AD watch-fort and rainwater
 *        cisterns) were founded in late Roman Raetia.
 *     2. Valdauràn evolved directly from Roman Alpine Latin through six crisp,
 *        deterministic phonetic sound shifts (`Castellum` -> `Castèld`,
 *        `Benedictus` -> `Benedìt`, `Porta Aperta` -> `Puorta Avièrta`).
 *
 *   STRICT CLASSICAL ROMAN STYLE GUARDRAILS:
 *     - Uses **Classical Roman civic orthography and vocabulary** (*Res Publica*,
 *       *Conventus Nationalis*, *Curia Suprema*, *Aerarium*, *Sacrarium*,
 *       *Perfugium*, Classical `ae` / `oe` / `-ti-` spellings, and restored
 *       Roman pronunciation *Pronuntiatio Restituta*), NEVER Ecclesiastical or
 *       Church Latin terms or Vatican symbols!
 * ============================================================================
 */

export const LA = {
  meta: {
    siteName: 'Res Publica Vallis Aureliae',
    siteTagline: 'Res Publica Constitutionalis Alpina · Saltus Vallis Aureae',
    fictionalRibbon:
      'Portalis Fictus Litterarius — Republica de Valdaura et Castèld de Pieralta sunt loca ficta ex fabula The Keys to Pieralta ab auctore Michaele Ragsdale scripta (historiam Europaeam veram docendi causa memorans).',
    switchBannerLabel: 'Pagina nunc lingua vernacula Valdaurana ostenditur. Elige linguam uno ictu:',
    switchBannerRecommended: 'Lingua navigatro tuo apta:',
    countLocaleBadge:
      'Editiones Anglica Americana (EN-US), Anglica Canadensis (EN-CA), Francogallica Canadensis (FR-CA) atque Latina Romana Classica (LA) rogatu Comitis Benedicti Petri de Valbrun et scholae palaeographiae additae sunt.',
    footerSummary:
      'Portalis publicus historiae constitutionalis, ferriviae gratuitae TPV, et academiae linguae nationalis Rei Publicae Vallis Aureliae — comes operis Castèld de Pieralta et fabulae The Keys to Pieralta.',
    fictitiousNotice:
      'Monitum de Iure Auctoris et Rebus Fictis: Codex fontis sub licentia MIT patet; narratio, lexicon, et imagines sub CC BY-SA 4.0. Republica de Valdaura, Castèld de Pieralta, Puont-Aurel, Casa de Valbrun, Cuont Benedìt Pier de Valbrun, Aureliano Vèrn, TPV, EuroBahn, BohemiaRail, Checkpoint Delta omnesque personae sunt ficta opera Michaelis P. Ragsdale. Aetates historicae verae reverenter memorantur.'
  },
  nav: {
    home: 'Conspectus Rei Publicae',
    history: 'Historia et Moneta',
    government: 'Magistratus et Dignitas',
    transit: 'Ferrivia Gratuita TPV',
    learn: 'Disce Valdauranam',
    castleCta: 'Vise Castèld de Pieralta',
    bookCta: 'Lege Fabulam',
    lampLight: 'Lux Diurna',
    lampAuto: 'Sponte',
    lampDark: 'Vesper'
  },
  home: {
    seoTitle: 'Res Publica Vallis Aureliae — Portalis Civicus et Linguae',
    seoDesc:
      'Cognosce historiam constitutionalem Vallis Aureliae, ferriviam gratuitam TPV, et originem Latinam Romanam linguae Valdauranae.',
    eyebrow: 'Res Publica Condita Anno {revolutionYear} · UE · SEE · Schengen · Euro (€)',
    heroTitle: 'Saltus Aureus Alpinus Inter Baiovariam et Bohemiam',
    heroLead:
      'Sedes {population} civium in convalle fluminis Alpini intacta, Republica de Valdaura septem saecula perfugii apud {castleName} cum vectura publica electrica omnino gratuita, medicina universali, universitate gratuita, et prima in Europa lege aeris puri sine fumo coniungit.',
    ctaExploreHistory: 'Evolue Annales Rei Publicae ({revolutionYear}–2003)',
    ctaLearnLanguage: 'Academia Viva Linguae Valdauranae et Latinae',
    ctaCastlePortal: 'Portalis Publicus Arcis {castleName}',
    statsTitle: 'Summarium Rei Publicae (Autumno MMIII)',
    stats: [
      { label: 'Caput et Statio Princeps', value: '{centralStation}', detail: 'Nullus aeroportus mercatorius; tramina celeria recta Francofurto et Monacho' },
      { label: 'Linguae Publicae et Classicae', value: 'Valdauràn · EN · DE · FR · LA', detail: 'Una cum editionibus EN-US, EN-CA, FR-CA et Latina Romana Classica' },
      { label: 'Vectigal Domesticum TPV', value: '{tpvDomesticFareEur} Per Totam Civitatem', detail: 'Tramina, Metrò automatica, et autoraedae C1 tributis vehiculorum sustentata' },
      { label: 'Fundamentum Civitatis', value: 'Caput VII Dignitas Humana', detail: 'Post annum {revolutionYear} latum cum lege prima Europaea aeris sine nicotiana' }
    ],
    pillarsTitle: 'Quattuor Columnae Liberae Rei Publicae',
    pillars: [
      {
        title: 'Memoria Historica Incorrupta',
        body: 'Ab eversione tyrannidis domesticae ({dictatorshipSpan}) usque ad defensionem contra obsidionem belli mundani secundi et custodiam ferream {checkpointDistanceKm} ab oriente arcis {castleName}, civitas omnia documenta tyrannidis aperte servat ne umquam iterentur.',
        linkText: 'Lege Annales Integras',
        href: '/history'
      },
      {
        title: 'Res Publica Libera et Unus Tantum Titulus Honorarius',
        body: 'Consilio {parliamentSeats} legatorum suffragio populi electo, Primo Ministro, et Curia Suprema libera gubernata, Valdaura regnum in perpetuum sustulit — unum tantum titulum sine imperio politico (Cuont de Valbrun) servans ob {shelteredChildrenCount} pueros infirmos in cellis Romanis servatos.',
        linkText: 'Inspice Instituta et Comitem Perfugii',
        href: '/government'
      },
      {
        title: 'Vectura Sine Clathris et Sine Gradibus',
        body: 'Transpuorts Publìcs de Valdaura (TPV) omnes vicos vallis cum {centralStation} coniungit per crepidines aequatas {platformHeightMm}, lineas Metrò sine auriga, et autoraedas demissiles C1 omnino gratuitas.',
        linkText: 'Inspice Foedera Ferriviaria et Horaria',
        href: '/transit'
      },
      {
        title: 'Lingua Alpina Viva ex Stirpe Latina Romana',
        body: 'Ex sermone Latino Romano provinciae Raetiae per sex leges phoneticas certas orta, lingua Valdaurana in foro, curia, et scholis floret. Experire compilatrum Latinum et lexicon septem linguarum.',
        linkText: 'Incipe Discere ex Lingua Latina',
        href: '/learn'
      }
    ]
  },
  history: {
    seoTitle: 'Historia et Moneta Vallis Aureliae (1869–2003)',
    seoDesc:
      'A tyrannide anni 1869 et XLVI lucernis obscuratis ad fauces bellicas, Statio Delta, et quinque aetates rei nummariae Valdauranae.',
    eyebrow: 'Tabularium Memoriae et Monetae · Contextus Historicus et Fictus',
    title: 'Quomodo Res Publica Alpina Tribus Tyrannidibus Restiterit',
    lead:
      'Praesidium libertatis Valdauranae usu duro partum est: populus qui domesticam dominationem sub specie "boni populi" vigilibus occultis et schedulis chartaceis inanibus regnantem pertulerat, tyrannidem saeculi vicesimi prima pagina agnovit.',
    framingNote:
      'Monitum Historicum: Republica de Valdaura, Aureliano Vèrn, Castèld de Pieralta, et Checkpoint Delta sunt ficta elementa fabulae The Keys to Pieralta, cum veris eventibus Europae Mediae (itineribus Crucis Rubrae WWI, obsidione WWII, conversione Pragae 1948, pulvere radioactivo Chernobylensi 1986, et casu Aulaei Ferrei 1989) reverenter contexta.',
    erasTitle: 'Sex Aetates Principes Historiae',
    eras: [
      {
        period: 'Ante 1869 -> 1869–1888',
        heading: 'I. A Regno Absoluto ad Fraudem Tabernariam Directorii',
        body: 'Cum luxuria regia et caritas frumenti seditionem praesidii in urbe {capitalCity} anno 1869 movissent, orator popularis Aureliano Vèrn ("Primus Director") motum per "Directorium Generale" arripuit: regem sustulit, comitia promissa vetuit, nummos aureos argenteosque in schedulas clausas coegit, et anno 1874 Decretum Duodecimum contra pueros infirmos edixit. Intra muros allodiales anni {goldenBullYear} arcis {castleName}, domus Valbrun et obstetrices vallis {shelteredChildrenCount} pueros in cellis Romanis siccis celaverunt.'
      },
      {
        period: 'Nov 1886 – Apr 1888',
        heading: 'II. Quadraginta Sex Lucernae Obscuratae et Liberatio Democratica Anni {revolutionYear}',
        body: 'Mense Novembri 1886 vigiles occulti commeatum hibernum in pomario interceperunt; {martyrLanternCount} nuntii, medici, obstetrices, et lapicidae (sex in faucibus posticae, quadraginta in carceribus urbis {capitalCity}) summo silentio vitam dederunt nec ullum puerum prodiderunt. Fame frigoreque -18 °C, arcis aureis ducum ad mensas Helveticas missis patefactis, et tabulis mortuorum lapicidinarum vulgatis, milites montani mense Aprili {revolutionYear} iussi arcem {castleName} tormentis quatere ducibus suis vincula iniecerunt, cum decem milibus civium Directorium deiecerunt, omnesque {shelteredChildrenCount} pueros in lucem veris eduxerunt.'
      },
      {
        period: '1914–1918',
        heading: 'III. Neutralitas Armata Belli Mundani Primi et Tramina Crucis Rubrae',
        body: 'Inter Baiovariam et Bohemiam sita, libera ac neutralis Valdaura horrea Romana arcis Pieraltae hiemibus famis 1916–1917 aperuit et tramina valetudinaria Crucis Rubrae Internationalis (ICRC) captivis sauciis permutandis recepit — linguas Francogallicam et Anglicam iuxta Valdauranam et Germanicam post Novembrem 1918 sanciens.'
      },
      {
        period: '1938–1945',
        heading: 'IV. Bellum Mundanum Secundum (*Els Ans de la Fam e del Fred*): Fauces Subfossae et Tecta Crucis Rubrae',
        body: 'Undique ab anno 1938–1939 cincta, iuvenis Comes Aldricus cum lapicidis {vaultChestCount} arcas patrimonii in fornice Romano occulto ({vaultSealedYear}) obsignavit, omnes cuniculos et pontes faucium pulvere pyrio instruxit ut invasio nihil nisi saxa collapsa pareret, areas castelli in agros solanorum aequae portionis convertit, et {castleName} sub tutela orphanorum belli Genavensi ascripsit — familias Iudaicas, dissidentes, et pueros infirmos duobus tabulatis infra celans donec Exercitus Tertius Americanus mense Aprili {liberationYear} sine ullo telo emisso vallem liberavit.'
      },
      {
        period: '1948–1989',
        heading: 'V. "Ne Hic Quidem" Contra Stalinum, {natoReferendumPct} Pro Foedere NATO, et Statio Delta',
        body: 'Conspectis comprehensionibus nocturnis, metallis servilibus uranii in vicina Bohemia occidentali, et saeptis letalibus {checkpointDistanceKm} ab oriente arcis {castleName} post Februarium 1948 erectis, Valdaura insidias ferriviarias repressit, obsidionem carbonariam anni 1949 ponte aerio apud Camp-Aurel superavit, foederi NATO ({natoReferendumPct} suffragiis populi) accessit, et ad Stationem Delta (Puorta d’Orient / Brod nad Lesy) vigilavit. Die {chernobylDetectDate} carri onerarii orientales ventum praecurrentes portas scintillationis Stationis Delta ante Europam septentrionalem excitaverunt, quo cives tabulas kalii iodidi acceperunt, cisternae Romanae opertae sunt, et aurigae Bohemi ante imbrem radioactivum moniti sunt.'
      },
      {
        period: '1989–2003',
        heading: 'VI. Campana Perfugii, Coniunctio Europaea, et Memoria Servata',
        body: 'Claustris mense Novembri 1989 apertis, Campana Perfugii Pieraltae quattuor horas continuas per vallem sonuit. Hodie Valdaura socia plena Unionis Europaeae, spatii Schengen, et monetae Euronis est — aream occidentalem Stationis Delta, cellulam NATO, et portas anni 1986 cum Museo Memoriali Finium sine gradibus integre custodiens.'
      }
    ],
    currencyTitle: 'Quinque Aetates Rei Nummariae et Lex "Nulla Persona Viva"',
    currencyLead:
      'Quoniam nummi chartaeque Euronis (€) die {euroCashDate} in usum quotidianum venerunt, rationaria ante annum MMII in Escùds scripta adhuc per vallem cernuntur.',
    currencies: [
      {
        symbol: 'ℭ',
        symbolLabel: 'Signum Coronae Regiae',
        era: 'Ante 1869 Regnum Absolutum',
        name: 'La Coròna Reàlda (ℭ = LX Sòlds, ſ)',
        notes: 'Nummi aurei et argentei effigie regis regnantis signati.'
      },
      {
        symbol: '℔',
        symbolLabel: 'Signum Schedulae Directorii',
        era: '1869–1888 Directorium Generale',
        name: 'Bons del Directori (℔ — Fraus Duplicis Monetae)',
        notes: 'Auro argentoque privatorum abrepto ut proceres regiminis merces externas emerent, Directorium plebem schedulis chartaceis non convertibilibus solvit quae mox nullius pretii factae sunt — dum permutatio tritici nocturna {shelteredChildrenCount} pueros celatos sine vestigio argentario alebat.'
      },
      {
        symbol: '₠',
        symbolLabel: 'Signum Scuti Valdaurani',
        era: '1889–2001 Res Publica Constitutionalis',
        name: 'L’Escùd Valdauràn (₠ / VAS = C Centèsims, ¢)',
        notes: 'Ex Latino "Scutum" in honorem arcis {castleName} appellatum. Lege Nummaria anni {coinageActYear} (*Cap Persona Viva*), nulla persona viva umquam in chartis nummisve insculpi licuit — soli pontes, stellae Alpinae, {martyrLanternCount} lucernae, et turres geminae. Paritate {demPeg} cum Marca Germanica coniunctum.'
      },
      {
        symbol: '€',
        symbolLabel: 'Signum Euronis',
        era: '1999 / {euroCashDate}–Praesens',
        name: 'Euro (€ ad {euroParity})',
        notes: 'Exacta paritate cum mensa Bundesbank receptus, legem sine effigie viva in aversis nummorum Valdauranorum servans (€2 Castèld de Pieralta, €1 lucerna obscurata et flamma perpetua, 10c–50c Stella Libertatis et claves decussatae).'
      }
    ]
  },
  government: {
    seoTitle: 'Magistratus, Caput VII Dignitatis et Comes Perfugii',
    seoDesc:
      'Cognosce Conventum Nationalem Vallis Aureliae, Caput VII Dignitatis Humanae, munera publica universalia, et unicum Comitatum honorarium.',
    eyebrow: 'Ordo Constitutionalis · Dignitas Humana · Foedus Civile Universale',
    title: 'Instituta Liberae Rei Publicae et Comitatus Perfugii',
    lead:
      'Republica de Valdaura est res publica parlamentaria constitutionalis sine domo regia, sine ordine patriciorum, et sine ulla exceptione decretorum subitorum.',
    branchesTitle: 'Tres Potestates Suffragio et Lege Constitutae',
    branches: [
      {
        name: 'El Parlamènt Nacionàld ({parliamentSeats} Legati)',
        role: 'Conventus unius camerae quarto quoque anno suffragio proportionali in urbe {capitalCity} electus; solus leges, aerarium, foedera, et censuram publicam regit.'
      },
      {
        name: 'El Primièr Ministre e Consèld dels Ministres',
        role: 'Consilium exsecutivum quotidianum Conventui ipsi obnoxium — res externas, vecturam publicam (TPV), valetudinem, institutionem, et monumenta curans.'
      },
      {
        name: 'La Còrt Suprema Constitucionàld',
        role: 'Curia summa libera cui ius est omne decretum iniustum irritum facere et magistratus Chartam Dignitatis Humanae violantes in iudicium vocare.'
      }
    ],
    article7Title: 'Caput VII — La Carta Constitucionàld de la Dignitàld Umana',
    article7Body:
      'Statim post liberationem anni {revolutionYear} sancitum, Caput VII omnem iniuriam, coactionem, aut ludibrium publicum adversus hominem infirmum — praesertim irreverentiam ante El Memoriàld de las Lanternas Scuras — inter gravissima delicta civilia numerat. Officiales publici nullo privilegio proteguntur ac protinus ab officio removentur; visitatores ex arce {castleName} eiecti pretium tesserae lege amittunt (una cum multa {article7FineEur}), omni pecunia in Dies Lunae Sine Clathris gratuitos conversa.',
    countTitle: 'Cur Libera Res Publica Unum Tantum Titulum Servet: {countFullTitle}',
    countBody:
      'Cum Valdaura anno {revolutionYear} regnum et nobilitatem in perpetuum abolevisset, Constitutio UNUM tantum titulum honorarium sine imperio politico — Cuont de Valbrun, cum dominio allodiali privato arcis {castleName} coniunctum — memoriae gratia servavit ob cives per tres aetates tyrannidis tutatos.',
    count2003Note:
      'Mense Maio MMIII, octodecim annos natus in America ortus {countFullTitle} post obitum Comitis Aldrici primus Comes sella rotata utens successit. Alumnus historiae mediaevalis et palaeographiae Latinae apud Universitàld Nacionàld de Valdaura (UNV) celeriterque computatro gestabili scribens, Comes Benedictus mensuram thecarum {galleryVitrineHeightCm} ad oculos sedentium in La Galaria del Tesòr instituit, arcem {castleName} omnino a fumo nicotiano purgavit (unde Conventus autumno MMIII legem nationalem aeris puri tulit), atque editiones Anglicas Septentrionalis Americae, Francogallicam Canadensem, et Latinam Romanam Classicam petivit.',
    servicesTitle: 'Valetudo Universalis, Scholae Gratuitae et Exercitatio Memoriae',
    services: [
      {
        title: 'Cura Valetudinis Universalis Sine Pretio',
        body: 'Circa Ospitàld Nacionàld ad lineam Metrò M2 fundata, omnibus incolis medicinam plenam, instrumenta mobilitatis, et medicamenta necessaria €0 impensa praebet.'
      },
      {
        title: 'Scholae et Universitas Gratuitae Sine Vestitu Coacto',
        body: 'A Liceu Internacionàld de Puont-Aurel usque ad Universitàld Nacionàld de Valdaura, omnis doctrina publica omnino gratuita, vestitu quotidiano libero, et aedificiis sine gradibus patet.'
      },
      {
        title: 'Iter Memoriale Triplex Publico Sumptu Constitutum',
        body: 'Omnis discipulus decimi gradus — atque omnis novus alumnus externus apud UNV — decreta originalia trium tyrannidum (Directorii 1869, regiminis Nazistici 1933–1945, et imperii Sovietici 1917–1991) iuxta tabulas victimarum perlegit, tribus peregrinationibus silentibus €0 sumptu per annum additis: (1) ad El Memoriàld de las Lanternas Scuras et Stationem Delta domi, (2) hieme trans saltum Baiovaricum ad Dachau, et (3) vere tramine nocturno ad Auschwitz-Birkenau.'
      }
    ]
  },
  transit: {
    seoTitle: 'Vectura Gratuita TPV, Praecustodia Ferriviaria et Via A1',
    seoDesc:
      'Utere traminibus TPV 100% gratuitis, Metrò automatica, et autoraeda C1 ad arcem, una cum traminibus EuroBahn et BohemiaRail.',
    eyebrow: 'Transpuorts Publìcs de Valdaura (TPV) · Cursus TPV Omnino Gratuiti',
    title: 'Tramina Externa Sine Gradibus — Vectura TPV Intus Omnino Gratuita',
    lead:
      'Valdaura nullum aeroportum civilem mercatorium habet nec desiderat. Tributa autocinetorum privatorum (*Impòst d’Automòbild*) et vectigalia plaustrorum omnia ministeria publica TPV ({tpvDomesticFareEur}, sine clathris) gratis sustinent, dum tramina societatum externarum in Rem Publicam ingredientia pretium solitum exigunt.',
    corridorTitle: 'Spina Ferriviaria ab Occidente ad Orientem et Foedera Finium',
    corridors: [
      {
        badge: 'EuroBahn (EB) · EuroExpress (EX) · Tessera Externa Solita',
        heading: 'Nexus Celer Occidentalis Spatii Schengen ({euroExpressSpeedKmh})',
        body: 'Descende pegmate vitreo sub Aeroportu Francofurtensi ad stationem Fernbahnhof (aut conscende Monachi) tessera EuroBahn ordinaria instructus et per Baiovariam sine mora finium ad Gara de Camp-Aurel et caput {centralStation} vehere — unde omnes transitus TPV €0,00 patent.'
      },
      {
        badge: 'BohemiaRail (BR) · EuroRapid (ER) · Tessera Externa Solita',
        heading: 'Praecustodia Ferriviaria Mutua Bohemica ({euroRapidSpeedKmh} Sine Mora)',
        body: 'Post foedus accessionis Europaeae mense Aprili MMIII ictum, custodes finium Bohemici vectores tessera BohemiaRail munitos in Crepidine Vitrea I stationis {centralStation} ante discessum inspiciunt (sicut Valdaurani Pragae et Pilsnae) — quo tramina EuroRapid {euroRapidSpeedKmh} Svatý Brod sine sistendo praetervehuntur.'
      },
      {
        badge: 'TPV Regio (R1–R3) & TPV Metrò (M1/M2)',
        heading: 'Tramina Horaria Vallis et Metrò Urbis Sine Auriga ({tpvDomesticFareEur})',
        body: 'TPV Regio R1 limitem Germanicum, Camp-Aurel, {centralStation}, Gara de Pieralta-Vald, et Gara de Puorta d’Orient (Museum Stationis Delta) quinto decimo vel tricesimo quoque minuto spatiis duarum sellarum rotatarum coniungit. In urbe principe Metrò M1 et M2 tertio quoque minuto ad UNV, Liceu Internacionàld, et Ospitàld Nacionàld ({campusCommuteMin} a castello!) currunt.'
      },
      {
        badge: 'TPV Autobùs Linea C1 & Autostrada A1',
        heading: 'Autoraedae Demissiles Arcis ({routeC1Hours}) contra {remoteParkingEur} Stationem Autocinetorum',
        body: 'Autoraeda demissilis C1 omni tramini R1 ad Gara de Pieralta-Vald occurrit, ad Puorta Principàld horis apertis et ad Castèld Postèrna singulis diebus anni ({routeC1Hours}, usque ad {routeC1WeekendEnd} diebus Veneris et Saturni) ascendens. Interea Autostrada A1 sex meatuum pontem vitreum diurnum nocturnumque Àrea de Servici TPV « Vald-Aurel » praebet.'
      }
    ]
  },
  learn: {
    seoTitle: 'Disce Valdauranam ex Latina Romana — Compilatrum VI Legum',
    seoDesc:
      'Experire compilatrum sex legum phoneticarum a Lingua Latina Romana ad Valdauranam, lexicon septem linguarum, et colloquia viatorum.',
    eyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Schola Latina Romana',
    title: 'Disce Valdauranam: Sex Leges Sonorum ex Lingua Latina Romana',
    lead:
      'In Valle Aurea ex tempore provinciae Romanae Raetiae sine interruptione usurpata, lingua Valdaurana secundum pronuntiationem Latinam Romanam classicam (ubi C semper durum /k/ sonat, V ut /w/, AE ut /ai/) clarissime intellegitur. Sex mutationibus cognitis, inscriptiones, tabulas traminum, et chartas mediaevales uno die leges.',
    compilerTitle: 'Compilatrum Vivum: Lingua Latina Romana -> Valdauràn',
    compilerHelp:
      'Preme quamlibet vocem Latinam Romanam infra — aut scribe verbum tuum (velut Castellum, Benedictus, Porta, Noctem, Hospitalis, Scutum) — ut omnes sex leges phoneticas gradatim videas:',
    compilerInputLabel: 'Stirps vel Dictio Latina Romana:',
    compilerButton: 'Converte in Valdauranam',
    compilerOutputLabel: 'Forma Valdaurana Effecta:',
    compilerStepsLabel: 'Ordo Mutationum Phoneticarum:',
    rulesTitle: 'Sex Leges Phoneticae Certae',
    phrasebookTitle: 'Enchiridion Viatoris Audibile',
    phrasebookHelp:
      'Preme "Audi Sententiam" in quavis scheda ut pronuntiationem (numquam sponte sonantem) cum syllabis claris audias:',
    hearButton: 'Audi Sententiam',
    parallelTitle: 'Lectio Parallela Civilis: Caput VII et Sententia Arcis',
    parallelQuoteValdauran:
      '« Puorta sempre avièrta: la Republica garantìs la dignitàld inviolabla de cada persona, sensa barreras ni silenci forçàld. »',
    parallelQuoteTranslation:
      '“Porta semper aperta: Res Publica dignitatem inviolabilem cuiusque hominis praestat, sine clathris neve silentio coacto.”',
    frenchSidebarTitle: 'Nota Philologica: Pronuntiatio Latina Romana Classica et Duplex Lingua Francogallica',
    frenchSidebarBody:
      'In hoc portali Lingua Latina Romana classica (Pronuntiatio Restituta saeculi primi a.Chr.n. – secundi p.Chr.n., minime Latina ecclesiastica) adhibetur, eadem ratione qua chartae Romanae in La Biblioteca de Pieralta apud {capitalCity} leguntur. Praeterea, propter familias Canadenses apud castra NATO et propinquos Comitis Benedicti ex urbe Sherbrooke, tam Francogallica Europaea (fr-FR) quam Canadensis (fr-CA) summo honore coluntur.',
    dictTitle: 'Index Etymologicus Quattuor Linguarum et Stirpium Latinarum',
    dictPlaceholder: 'Quaere voce Valdaurana, Latina Romana, Anglica, Germanica, vel Francogallica (e.g. Castellum, Scutum, Comes)...',
    desktopEyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Thesaurus Omnium Instrumentorum',
    desktopTitle: 'Lexicòn Valdauràn — Instrumentum Web, Windows, Mac, iPhone & iPad',
    desktopBody:
      'Verte inter omnes novem linguas (759 lemmata, 72 paria linguarum, notas IPA, coniugationes verborum, et sex leges sonorum) tam in navigatro sine nexu interretiali apud /learn/lexicon quam in Windows, Mac, iPhone, iPad, et Apple Vision Pro.',
    desktopBadge: 'Editio Novem Linguarum · DCCLIX Lemmata · Sine Interreti',
    pwaLaunchCta: 'Aperi Instrumentum Web Lexicòn',
    desktopCtaWeb: 'Parvum Depromptorium Web EXE',
    desktopCtaOffline: 'Institutio Sine Interreti'
  },
  lexiconPwa: {
    seoTitle: 'Lexicòn Valdauràn — Lexicon IX Linguarum et Grammatica',
    seoDesc:
      'Verte DCCLIX vocabula inter Valdauranam, Latinam Romanam, Anglicam, Germanicam, Francogallicam, et Bohemicam cum tabulis verborum.',
    eyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Editio Philologica',
    title: 'Lexicòn Valdauràn',
    lead:
      'Thesaurus novem linguarum mutuus, compilatrum sex legum phoneticarum ex Lingua Latina Romana, explanatio sententiarum verbum pro verbo, et tabulae octo verborum — tam cum interreti quam sine nexu operans.',
    backToLearn: '← Redi ad Scholam Linguae',
    offlineReadyBadge: 'Instrumentum Sine Interreti · DCCLIX Lemmata × IX Linguae',
    pwaCardTitle: 'Instrumentum Web Instituendum (Omnia Genera)',
    pwaCardBody:
      'Adde Lexicòn Valdauràn tabulae domesticae vel mensae computatrali directe ex navigatro. Semel apertum, omnia 759 lemmata et paradigmata verborum etiam sine nexu retiali praesto manent.',
    winCardTitle: 'Lexicòn Valdauràn ad Windows',
    winCardBody:
      'Programma nativum Windows cum novem fasciculis linguarum, vocis pronuntiatione, analysi sententiarum, et libro manuali illustrato.',
    appleCardTitle: 'Lexicòn Valdauràn ad Mac, iPhone, iPad & Apple Vision Pro',
    appleCardBody:
      'Programma universale SwiftUI ad macOS, iOS, iPadOS, et visionOS compositum — aperte inscriptum ut comes studiorum philologicorum et fabulae Ocean View Archives.',
    ovaMetadataNote:
      'Nota Litteraria (Ocean View Archives): Republica de Valdaura, Castèld de Pieralta, et Institut Nacionàld sunt res fictae ex fabula The Keys to Pieralta a Michaele P. Ragsdale scripta. Omnes autem voces Latinae Romanae, Anglicae, Germanicae, Francogallicae, et Bohemicae ad verum usum grammaticum compositae sunt.'
  }
};
