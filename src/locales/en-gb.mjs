/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/en-gb.mjs
 * Property: https://valdaura.raggiesoft.com (Base European English Locale)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   This file holds the master **British / European English (`en-GB`)** strings
 *   for `valdaura.raggiesoft.com` (*metres, kilometres, lifts, programme,
 *   centre, autumn, colour*). It also serves as the automatic inheritance parent
 *   for `en-us.mjs` (American English) and `en-ca.mjs` (Canadian English)!
 * ============================================================================
 */

export const EN_GB = {
  meta: {
    siteName: 'Republic of Valdaura',
    siteTagline: 'Constitutional Alpine Republic · Golden Valley Pass',
    fictionalRibbon:
      'Creative Worldbuilding Portal — Republica de Valdaura & Castèld de Pieralta are fictional settings from the Ocean View Archives novel The Keys to Pieralta by Michael Ragsdale (referencing real European history for educational context).',
    switchBannerLabel: 'Viewing in Valdauràn (native language). Switch in one click:',
    switchBannerRecommended: 'Recommended for your browser:',
    countLocaleBadge:
      'North American English (US/CA) and Canadian French (FR-CA) editions provided at the personal request of Cuont Benedìt Pier de Valbrun.',
    footerSummary:
      'Official civic, constitutional history, fare-free TPV rail, and national language portal of Republica de Valdaura — companion worldbuilding property to Castèld de Pieralta and The Keys to Pieralta.',
    fictitiousNotice:
      'Licensing & Fictitious Entities Notice: Source code is licensed under the MIT License; narrative prose, conlang lexicon, and original illustrations are licensed under CC BY-SA 4.0. Republica de Valdaura, Castèld de Pieralta, Puont-Aurel, Casa de Valbrun, Cuont Benedìt Pier de Valbrun, First Director Aureliano Vèrn, TPV, EuroBahn, BohemiaRail, Checkpoint Delta, and all characters and agencies are works of fiction created by Michael P. Ragsdale. Real historical eras and memorials are referenced respectfully for civic and educational context.'
  },
  nav: {
    home: 'Republic Overview',
    history: 'History & Currency',
    government: 'Government & Dignity',
    transit: 'Fare-Free TPV Rail',
    learn: 'Learn Valdauràn',
    castleCta: 'Visit Castèld de Pieralta',
    bookCta: 'Read the Novel',
    lampLight: 'Daylight',
    lampAuto: 'Auto',
    lampDark: 'Evening'
  },
  home: {
    seoTitle: 'Republica de Valdaura — Civic & Language Portal',
    seoDesc:
      'Discover Valdaura’s constitutional history, fare-free TPV rail, and Learn Valdauran academy (fictional worldbuilding for The Keys to Pieralta).',
    eyebrow: 'Constitutional Republic Founded {revolutionYear} · EU · EEA · Schengen · Euro (€)',
    heroTitle: 'The Golden Valley Pass Between Bavaria and Bohemia',
    heroLead:
      'Home to {population} citizens across an unspoilt Alpine river corridor, Republica de Valdaura pairs seven centuries of sanctuary heritage at {castleName} with 100% fare-free nationwide electric transit, universal healthcare, tuition-free university education, and Europe’s first comprehensive smoke-free public-air charter.',
    ctaExploreHistory: 'Explore National History ({revolutionYear}–2003)',
    ctaLearnLanguage: 'Learn Valdauràn Interactive Academy',
    ctaCastlePortal: 'Official {castleName} Visitor Portal',
    statsTitle: 'Valdaura at a Glance (Autumn 2003)',
    stats: [
      { label: 'Capital & Grand Station', value: '{centralStation}', detail: 'Zero commercial airport; direct high-speed rail from Frankfurt & Munich' },
      { label: 'Official Languages', value: 'Valdauràn · EN · DE · FR', detail: 'Plus EN-US, EN-CA, & FR-CA guest editions added in 2003' },
      { label: 'Domestic TPV Transit Fare', value: '{tpvDomesticFareEur} Nationwide', detail: 'Trains, automated Metrò, & kneeling buses funded by car taxes & freight vignettes' },
      { label: 'Constitutional Cornerstone', value: 'Article 7 Human Dignity', detail: 'Enacted after {revolutionYear} alongside Europe’s #1 smoke-free public spaces law' }
    ],
    pillarsTitle: 'Four Pillars of the Modern Republic',
    pillars: [
      {
        title: 'Un-Whitewashed Historical Memory',
        body: 'From overthrowing the {dictatorshipSpan} General Directorate to defying Axis encirclement and Cold War secret-police threats {checkpointDistanceKm} east of {castleName}, Valdaura preserves every lesson of tyranny openly so history never repeats itself.',
        linkText: 'Read the Full Historical Timeline',
        href: '/history'
      },
      {
        title: 'Constitutional Democracy & One Sanctuary Title',
        body: 'Governed by an elected {parliamentSeats}-seat Parliament, Prime Minister, and independent Supreme Court, Valdaura abolished monarchy forever—preserving only the non-governing ceremonial title Cuont de Valbrun to thank {castleName} for sheltering hunted families and {shelteredChildrenCount} disabled children.',
        linkText: 'Meet the Institutions & Sanctuary Count',
        href: '/government'
      },
      {
        title: 'Zero-Turnstile Step-Free Mobility',
        body: 'Transpuorts Publìcs de Valdaura (TPV) connects every valley village to {centralStation} with {platformHeightMm} level-boarding electric trains, driverless Metrò lines, and kneeling Route C1 castle shuttles—completely free of charge.',
        linkText: 'View Rail Treaties & Timetables',
        href: '/transit'
      },
      {
        title: 'Living Alpine-Romance Language',
        body: 'Evolved directly from Roman Raetia Latin through six crisp sound laws, Valdauràn thrives in daily life, parliament, and schools. Try our live Latin-to-Valdauràn compiler and spoken traveller’s phrasebook.',
        linkText: 'Start Learning Valdauràn',
        href: '/learn'
      }
    ]
  },
  history: {
    seoTitle: 'History & Currency of Valdaura (1869–2003)',
    seoDesc:
      'From the 1869 dictatorship and 46 darkened lanterns to WWII mined gorges, Cold War Checkpoint Delta, and five eras of Valdauran currency.',
    eyebrow: 'Historical Memory & Monetary Archive · Educational Worldbuilding Context',
    title: 'How a Mountain Pass Republic Refused Three Eras of Tyranny',
    lead:
      'Valdaura’s democratic immune system was forged the hard way: having survived a domestic regime that abolished a king "for the People" only to rule by secret police and worthless paper scrip, Valdaurans recognised 20th-century totalitarianism on page one.',
    framingNote:
      'Historical Framing Note: Republica de Valdaura, First Director Aureliano Vèrn, Castèld de Pieralta, and Checkpoint Delta are fictional creations from The Keys to Pieralta, interwoven respectfully with real Central European historical turning points (WWI Red Cross corridors, WWII Axis encirclement, the 1948 Prague coup, April 1986 Chernobyl fallout, and the 1989 fall of the Iron Curtain).',
    erasTitle: 'Six Defining Historical Chapters',
    eras: [
      {
        period: 'Pre-1869 -> 1869–1888',
        heading: '1. From Absolute Monarchy to the Beer-Hall Bait-and-Switch',
        body: 'When royal extravagances and bread-price spikes sparked a palace garrison mutiny in {capitalCity} in 1869, populist orator Aureliano Vèrn ("First Director") hijacked the uprising via an emergency "General Directorate"—abolishing the crown, cancelling promised elections, confiscating gold and silver coins for closed-loop paper scrip, and enacting 1874 Decree Twelve against disabled children. Behind {castleName}’s {goldenBullYear} private sanctuary walls, Casa de Valbrun and valley midwives hid {shelteredChildrenCount} disabled children in dry Roman cellars.'
      },
      {
        period: 'Nov 1886 – Apr 1888',
        heading: '2. The Forty-Six Darkened Lanterns & The {revolutionYear} Democratic Revolution',
        body: 'In November 1886, secret police intercepted a winter orchard relay; {martyrLanternCount} couriers, doctors, midwives, and stonemasons (six holding the postern ravine, forty in {capitalCity} prison cells) gave their lives in total silence without betraying a single child. Combined with -18 °C scrip starvation, exposed elite bullion crates bound for Swiss banks, and leaked northern quarry death registers, regular mountain soldiers ordered to shell {castleName} in April {revolutionYear} mutinied, arrested their commissars, marched with 10,000 citizens to overthrow the Directorate, and brought all {shelteredChildrenCount} children out into the spring sunlight.'
      },
      {
        period: '1914–1918',
        heading: '3. World War I Armed Neutrality & Red Cross Hospital Trains',
        body: 'Buffered between Bavaria and Habsburg Bohemia, neutral democratic Valdaura opened Pieralta’s Roman grain cellars during the 1916–1917 blockade hunger winters and hosted International Committee of the Red Cross (ICRC) wounded-POW hospital-train exchanges—enshrining French and English alongside Valdauràn and German after November 1918.'
      },
      {
        period: '1938–1945',
        heading: '4. World War II (*Els Ans de la Fam e del Fred*): Mined Gorges & Red Cross Roofs',
        body: 'Encircled after 1938–1939, young Cuont Aldric and Pieralta’s master stonemasons sealed {vaultChestCount} heritage chests inside a hidden Roman vault ({vaultSealedYear}), wired every gorge tunnel and railway bridge with quarry dynamite so an invasion would yield only collapsed granite, plowed castle courtyards into equal-ration potato terraces through -15 °C fuel blockades, and registered {castleName} under Geneva ICRC war-orphan protection—secretly sheltering persecuted Jewish families, dissidents, and disabled children two floors below until welcoming U.S. Third Army liberation in April {liberationYear} without a single shell fired.'
      },
      {
        period: '1948–1989',
        heading: '5. Saying "Not Here Either" to Stalin, {natoReferendumPct} for NATO, & Checkpoint Delta',
        body: 'Witnessing secret-police arrests, uranium slave-labor camps in nearby western Bohemia, and inward-facing shoot-to-kill wire rising {checkpointDistanceKm} east of {castleName} after February 1948, Valdaura crushed covert rail-strike plots, outlasted a 1949 winter coal blockade via Allied airlifts at Camp-Aurel, joined NATO ({natoReferendumPct} national referendum), and stood watch at Checkpoint Delta (Puorta d’Orient / Brod nad Lesy)—Europe’s #2 largest Iron Curtain crossing. On {chernobylDetectDate}, express eastern freight trucks outrunning the wind tripped Checkpoint Delta’s scintillation radiation portals hours ahead of northern Europe, allowing Valdaura to distribute potassium iodide tablets, tarp Roman cisterns, and quietly warn Czech drivers before radioactive rain arrived.'
      },
      {
        period: '1989–2003',
        heading: '6. The Sanctuary Bell, European Integration, & Preserved Memory',
        body: 'When the barriers opened in November 1989, Pieralta’s Sanctuary Bell rang for four straight hours across the valley. Today Valdaura is a full EU, EEA, Schengen, and Eurozone member—while preserving its historic Western Checkpoint Delta inspection plaza, NATO liaison booth, and 1986 radiation portals intact beside a step-free Cold War Border Memorial Museum operated by the Pieralta Sanctuary Trust.'
      }
    ],
    currencyTitle: 'Five Eras of Money & The "Zero Living Souls" Rule',
    currencyLead:
      'Because physical Euro (€) notes and coins entered circulation on {euroCashDate}, pre-2002 Escùd ledgers remain an everyday sight across the valley.',
    currencies: [
      {
        symbol: 'ℭ',
        symbolLabel: 'Royal Coròna symbol',
        era: 'Pre-1869 Absolute Monarchy',
        name: 'La Coròna Reàlda (ℭ = 60 Sòlds, ſ)',
        notes: 'Gold and silver royal coinage stamped with the reigning monarch’s portrait.'
      },
      {
        symbol: '℔',
        symbolLabel: 'Directorate Scrip symbol',
        era: '1869–1888 General Directorate',
        name: 'Bons del Directori (℔ — Dual-Currency Scrip Racket)',
        notes: 'After confiscating private bullion so regime elites could hoard hard coins for foreign luxuries, the Directorate paid ordinary citizens in non-convertible paper labor vouchers that hyperinflated into stove kindling—while midnight barter quietly fed Pieralta’s {shelteredChildrenCount} hidden children with zero bank trail.'
      },
      {
        symbol: '₠',
        symbolLabel: 'Valdauran Escùd symbol',
        era: '1889–2001 Constitutional Republic',
        name: 'L’Escùd Valdauràn (₠ / VAS = 100 Centèsims, ¢)',
        notes: 'Named "The Shield" in honour of {castleName}. Under the Coinage Act of {coinageActYear} (*Cap Persona Viva*), zero living people or politicians could ever appear on banknotes or coins—only bridges, edelweiss, the {martyrLanternCount} lanterns, and the split-tower castle. Pegged 1:1 to the West German Mark ({demPeg}) throughout the Cold War.'
      },
      {
        symbol: '€',
        symbolLabel: 'Euro symbol',
        era: '1999 / {euroCashDate}–Present',
        name: 'The Euro (€ at {euroParity})',
        notes: 'Joined the Eurozone at exact Bundesbank parity (~2 Escùds per Euro), carrying the zero-portrait rule onto Valdaura’s national Euro coin backs (€2 Castèld de Pieralta, €1 darkened lantern & eternal flame, 10c–50c Star of Liberty & crossed Alpine keys).'
      }
    ]
  },
  government: {
    seoTitle: 'Government, Article 7 Dignity & The Sanctuary Count',
    seoDesc:
      'Explore Valdaura’s elected Parliament, Article 7 Charter of Human Dignity, universal public services, and sole ceremonial Countship.',
    eyebrow: 'Constitutional Order · Human Dignity · Universal Civic Contract',
    title: 'Democratic Institutions & The Sanctuary Countship',
    lead:
      'Republica de Valdaura is a parliamentary constitutional republic with zero royal house, zero aristocratic peerage class, and zero emergency-decree loopholes.',
    branchesTitle: 'The Three Elected & Judicial Branches',
    branches: [
      {
        name: 'El Parlamènt Nacionàld ({parliamentSeats} Deputies)',
        role: 'Unicameral legislature elected every four years by proportional representation in {capitalCity}; holds sole authority over statutes, budgets, treaties, and civic oversight.'
      },
      {
        name: 'El Primièr Ministre e Consèld dels Ministres',
        role: 'Accountable day-to-day executive cabinet answerable directly to Parliament—including Foreign Affairs, National Mobility (TPV), Public Health, Education, and Heritage.'
      },
      {
        name: 'La Còrt Suprema Constitucionàld',
        role: 'Fiercely independent high court empowered to strike down any administrative act and prosecute state officials who violate the Constitutional Charter of Human Dignity.'
      }
    ],
    article7Title: 'Article 7 — La Carta Constitucionàld de la Dignitàld Umana',
    article7Body:
      'Enacted immediately after the {revolutionYear} revolution, Article 7 makes state discrimination, coercion, or public mockery targeting any person with a disability—explicitly including disrespect at El Memoriàld de las Lanternas Scuras—one of the gravest civic offences in the Republic. Civil servants who weaponise disability face automatic dismissal and High Court prosecution; visitors ejected from {castleName} under Article 7 constitutionally forfeit any ticket refund (or face an immediate {article7FineEur} first-offence municipal fine), with 100% of forfeited admissions and fines funding monthly sensory-quiet Barrier-Free Mondays.',
    countTitle: 'Why a Republic Has One Single Noble Title: {countFullTitle}',
    countBody:
      'When Valdaura permanently abolished monarchy and aristocratic peerage in {revolutionYear}, the Constitution preserved strictly ONE non-governing ceremonial title—Cuont de Valbrun, attached to 100% private allodial stewardship of {castleName}—as the nation’s eternal thank-you for sheltering hunted citizens across three eras of tyranny. Though holding zero partisan political power, the Sanctuary Count is revered across public life above any elected politician.',
    count2003Note:
      'In May 2003, eighteen-year-old American-born {countFullTitle} succeeded the late Cuont Aldric as Valdaura’s first disabled Count. A manual wheelchair user, freshman medieval-history student at Universitàld Nacionàld de Valdaura (UNV), and rapid laptop text communicator, Cuont Benedìt established the {galleryVitrineHeightCm} seated eye-level display standard at La Galaria del Tesòr, made {castleName} Europe’s first 100% smoke-free major monument (inspiring Parliament’s Autumn 2003 nationwide indoor, campus, restaurant, and TPV transit smoking ban), and requested official US English, Canadian English, and Canadian French editions across state and castle websites.',
    servicesTitle: 'Universal Healthcare, Tuition-Free Education & Historical Memory',
    services: [
      {
        title: 'Universal Non-Means-Tested Healthcare',
        body: 'Anchored by Ospitàld Nacionàld on Metrò Line M2, every resident receives comprehensive medical, adaptive-mobility, and specialist named-patient pharmaceutical coverage at €0 out-of-pocket.'
      },
      {
        title: 'Tuition-Free, Zero-Uniform Schools & UNV',
        body: 'From Liceu Internacionàld de Puont-Aurel (dual European IB/Baccalauréat & American AP tracks) to Universitàld Nacionàld de Valdaura (American credit-hour & European ECTS degrees), public education is 100% tuition-free and casual everyday jeans-and-hoodies step-free.'
      },
      {
        title: 'State-Funded Three-Stage Historical Memory Practicum',
        body: 'Every 10th-grade student—and every incoming foreign-educated UNV college student—studies primary historical records of 19th-century domestic dictatorship, WWII fascist tyranny, and Soviet Bloc oppression side-by-side with forensic human records, paired across the academic year with three 100% state-funded silent memorial visits: (1) El Memoriàld de las Lanternas Scuras & preserved Checkpoint Delta at home, (2) a winter remembrance trip across the Bavarian pass, and (3) an accessible spring overnight rail pilgrimage to southern Poland so history’s darkest lessons are never forgotten.'
      }
    ]
  },
  transit: {
    seoTitle: 'TPV Fare-Free Transit, Rail Preclearance & Autostrada A1',
    seoDesc:
      'Ride 100% fare-free TPV trains, automated Metrò, and Route C1 castle buses, plus EuroBahn high-speed expresses and BohemiaRail preclearance.',
    eyebrow: 'Transpuorts Publìcs de Valdaura (TPV) · 100% Fare-Free TPV Network',
    title: 'Step-Free International Rail In — 100% Fare-Free Across All TPV Services',
    lead:
      'Valdaura operates no civilian commercial airport—and never misses it. Steep private car ownership taxes (*Impòst d’Automòbild*) and heavy-freight highway vignettes fund 100% fare-free travel ({tpvDomesticFareEur}, zero turnstiles) across every domestic TPV service—TPV Regio trains, automated Metrò, and kneeling buses—while cross-border international carriers into the Republic charge standard rail fares.',
    corridorTitle: 'West-to-East Valley Rail Spine & International Treaties',
    corridors: [
      {
        badge: 'EuroBahn (EB) · EuroExpress (EX) · Standard International Fare',
        heading: 'Western Schengen High-Speed Link ({euroExpressSpeedKmh})',
        body: 'Take the glass lift beneath Frankfurt Airport straight to Frankfurt Flughafen Fernbahnhof (or board in Munich) and ride one-seat EuroExpress trains across Bavaria into Valdaura on a standard EuroBahn cross-border ticket with zero border stops—calling strictly at Gara de Camp-Aurel / Base Aèria (outside Valdaura Joint NATO Air Base Gate 1) and terminating at {centralStation}, where every onward TPV connection is €0.00.'
      },
      {
        badge: 'BohemiaRail (BR) · EuroRapid (ER) · Standard International Fare',
        heading: 'Reciprocal Czech Rail Preclearance ({euroRapidSpeedKmh} Non-Stop Border Glide)',
        body: 'Following the April 2003 EU Accession Treaty signing, detached Czech border officers preclear ticketed eastbound passengers inside glazed Platform 1 at {centralStation} (and Valdauran officers preclear westbound riders in Prague and Plzeň)—allowing sealed EuroRapid trains to glide non-stop at {euroRapidSpeedKmh} right past the old Cold War rail cage at Svatý Brod until Czechia joins Schengen.'
      },
      {
        badge: 'TPV Regio (R1–R3) & TPV Metrò (M1/M2)',
        heading: 'Clockface Valley Trains & Driverless Capital Metrò ({tpvDomesticFareEur} Fare)',
        body: 'TPV Regio R1 links the German border, Camp-Aurel, {centralStation}, Gara de Pieralta-Vald (castle village), and Gara de Puorta d’Orient (Checkpoint Delta Museum) every 15–30 minutes with dual-wheelchair bays and guaranteed 4-minute cross-platform transfers. In the capital, automated Metrò M1 and M2 run every 3 minutes with glass platform screen doors to UNV, Liceu Internacionàld, and Ospitàld Nacionàld ({campusCommuteMin} door-to-door from the castle!).'
      },
      {
        badge: 'TPV Autobùs Route C1 & Autostrada A1',
        heading: 'Kneeling Castle Shuttles ({routeC1Hours}) vs. {remoteParkingEur} Car Park',
        body: 'Low-floor kneeling Route C1 meets every R1 train at Gara de Pieralta-Vald, serving Puorta Principàld during open castle/market hours and Castèld Postèrna 365 days a year ({routeC1Hours}, until {routeC1WeekendEnd} Fri/Sat). Meanwhile, six-lane Autostrada A1 ("the Autobahn") carries no general speed limit on open valley stretches (strictly regulated at tunnels and urban interchanges) and features the 24/7 over-highway glass-bridge service plaza Àrea de Servici TPV « Vald-Aurel ».'
      }
    ]
  },
  learn: {
    seoTitle: 'Learn Valdauràn — Live Sound-Shift Compiler & Phrasebook',
    seoDesc:
      'Test our interactive 6-rule Vulgar Latin to Valdauràn compiler, click-to-hear traveller’s phrasebook, civic parallel reader, and 4-way dictionary.',
    eyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Interactive Academy',
    title: 'Learn Valdauràn: Six Sound Rules From Roman Latin',
    lead:
      'Spoken continuously in the Golden Valley since late Roman Raetia, Valdauràn is one of Europe’s most regular Romance tongues. Once you spot its six predictable sound shifts—especially crisp final -LD and ascending diphthongs IE and UO—you can read street signs, train boards, and medieval charters within an afternoon.',
    compilerTitle: 'Interactive Vulgar Latin -> Valdauràn Sound-Shift Compiler',
    compilerHelp:
      'Click any preset Latin root below—or type your own Latin word (such as Castellum, Benedictus, Porta, Noctem, Hospitalis, or Scutum)—to watch all six sound laws fire step by step:',
    compilerInputLabel: 'Latin Root or Phrase:',
    compilerButton: 'Compile into Valdauràn',
    compilerOutputLabel: 'Compiled Valdauràn Form:',
    compilerStepsLabel: 'Phonetic Derivation Pipeline:',
    rulesTitle: 'The Six Deterministic Sound Laws',
    phrasebookTitle: 'Traveller’s Click-to-Hear Phrasebook',
    phrasebookHelp:
      'Select "Hear Phrase" on any card for Romance-tuned spoken playback (never auto-plays), alongside plain phonetic syllables:',
    hearButton: 'Hear Phrase',
    parallelTitle: 'Word-by-Word Civic Parallel Reader: Article 7 & Castle Motto',
    parallelQuoteValdauran:
      '« Puorta sempre avièrta: la Republica garantìs la dignitàld inviolabla de cada persona, sensa barreras ni silenci forçàld. »',
    parallelQuoteTranslation:
      '“The gate ever open: the Republic guarantees the inviolable dignity of every person, without barriers or forced silence.”',
    frenchSidebarTitle: 'Cultural Note for North American Visitors: European vs. Canadian French',
    frenchSidebarBody:
      'While government statutes in {capitalCity} historically used European civil-code French (fr-FR), thousands of Royal Canadian Air Force and Army families rotating through Valdaura Joint NATO Air Base—plus Cuont Benedìt’s own lifelong Sherbrooke, Québec family circle—made Canadian French (fr-CA) warmly celebrated across the valley. Click between the French Tricolore and Québec Fleurdelisé flags in our header to compare!',
    dictTitle: 'Instant Searchable Quadrilingual Lexicon',
    dictPlaceholder: 'Filter by Valdauràn, Latin, English, German, or French (e.g. Castèld, lift, shield, Aufzug)...',
    desktopEyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Multiplatform Reference Suite',
    desktopTitle: 'Lexicòn Valdauràn — Web App, Windows, Mac, iPhone, iPad & Vision',
    desktopBody:
      'Translate across all nine languages (459 headwords, 72 language pairs, IPA pronunciation, verb conjugations, and live 6-rule Latin derivation) anywhere — right in your browser with full offline support at /learn/lexicon, on Windows, or natively across Mac, iPhone, iPad, and Apple Vision Pro.',
    desktopBadge: 'Nine-Language Suite · 459 Headwords · Offline Ready',
    pwaLaunchCta: 'Open Full Lexicòn Web App',
    desktopCtaWeb: 'Download for Windows',
    desktopCtaOffline: 'Full Offline Installer'
  },
  lexiconPwa: {
    seoTitle: 'Lexicòn Valdauràn — 9-Language Dictionary & Offline App',
    seoDesc:
      'Translate 459 words across Valdauràn, US/UK/CA English, German, European & Québec French, Czech, and Roman Latin with IPA, verbs, and offline mode.',
    eyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Official Reference Publication',
    title: 'Lexicòn Valdauràn',
    lead:
      'Nine-language bidirectional translation studio, six-rule Roman Latin sound-law compiler, word-by-word sentence glosser, and eight-verb conjugation reference — built to run smoothly online or offline across Web, Windows, Mac, iPhone, iPad, and Apple Vision Pro.',
    backToLearn: '← Back to Language Academy',
    offlineReadyBadge: 'Offline-Capable Web App · 459 Headwords × 9 Languages',
    pwaCardTitle: 'Installable Offline Web App (Any Device)',
    pwaCardBody:
      'Add Lexicòn Valdauràn to your Home Screen, Dock, or Desktop directly from this browser page. Once visited, all 459 nine-language entries, verb tables, and sound laws remain available even on mountain rail tunnels without a signal.',
    winCardTitle: 'Lexicòn Valdauràn for Windows',
    winCardBody:
      'Native Windows desktop studio featuring instant keyboard navigation, nine modular language packs, spoken pronunciation cues, word-by-word sentence glossing, and an illustrated offline manual.',
    appleCardTitle: 'Lexicòn Valdauràn for Mac, iPhone, iPad & Apple Vision Pro',
    appleCardBody:
      'Universal native SwiftUI companion designed for macOS, iOS, iPadOS, and spatial computing on visionOS — clearly presented as an Ocean View Archives constructed-language and nine-language literary study companion (signed Apple distribution arriving upon Apple Developer enrolment).',
    ovaMetadataNote:
      'Ocean View Archives Literary Metadata: Republica de Valdaura, Castèld de Pieralta, and the Institut Nacionàld de la Lengua Valdaurana are fictional worldbuilding creations from the novel The Keys to Pieralta by Michael P. Ragsdale. All English (US/UK/CA), German, French (Europe/Québec), Czech, and Classical Roman Latin translations are authentic real-world language study entries.'
  }
};
