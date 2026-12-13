/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/de.mjs
 * Property: https://valdaura.raggiesoft.com (Co-Official German `de-DE` Locale)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   This file provides the complete **Standard German (`de-DE`)** translation
 *   for `valdaura.raggiesoft.com`. Because Valdaura borders eastern Bavaria
 *   along its western mountain pass, German is one of the Republic's four
 *   constitutional state languages. Every key matches `en-gb.mjs` 1:1 and uses
 *   `{FACTS}` placeholders so numbers and timetables stay synchronized.
 * ============================================================================
 */

export const DE = {
  meta: {
    siteName: 'Republik Valdauren',
    siteTagline: 'Konstitutionelle Alpenrepublik · Pass des Goldenen Tals',
    fictionalRibbon:
      'Literarisches Weltenbau-Portal — Republica de Valdaura und Castèld de Pieralta sind fiktive Schauplätze aus dem Roman The Keys to Pieralta von Michael Ragsdale (Ocean View Archives), eingebettet in reale europäische Zeitgeschichte zu Bildungszwecken.',
    switchBannerLabel: 'Sie lesen auf Valdauràn (Landessprache). Mit einem Klick wechseln:',
    switchBannerRecommended: 'Empfohlen für Ihren Browser:',
    countLocaleBadge:
      'Die Ausgaben in nordamerikanischem Englisch (EN-US / EN-CA) und kanadischem Französisch (FR-CA) werden auf persönlichen Wunsch von Cuont Benedìt Pier de Valbrun bereitgestellt.',
    footerSummary:
      'Offizielles Staats-, Verfassungsgeschichts-, TPV-Freifahrt- und Sprachportal der Republica de Valdaura — Begleitprojekt zu Castèld de Pieralta und dem Roman The Keys to Pieralta.',
    fictitiousNotice:
      'Lizenz- & Fiktionshinweis: Der Quellcode steht unter der MIT-Lizenz; Texte, das valdaurische Lexikon und Illustrationen stehen unter CC BY-SA 4.0. Republica de Valdaura, Castèld de Pieralta, Puont-Aurel, Casa de Valbrun, Cuont Benedìt Pier de Valbrun, Aureliano Vèrn, TPV, EuroBahn, BohemiaRail, Checkpoint Delta sowie alle Figuren sind fiktive Schöpfungen von Michael P. Ragsdale. Reale historische Epochen und Gedenkstätten werden respektvoll im Sinne politischer Bildung gewürdigt.'
  },
  nav: {
    home: 'Republik im Überblick',
    history: 'Geschichte & Währung',
    government: 'Staat & Menschenwürde',
    transit: 'Freifahrt-Bahn TPV',
    learn: 'Valdauràn lernen',
    castleCta: 'Castèld de Pieralta besuchen',
    bookCta: 'Zum Roman',
    lampLight: 'Tag',
    lampAuto: 'Auto',
    lampDark: 'Abend'
  },
  home: {
    seoTitle: 'Republica de Valdaura — Staats- & Sprachportal',
    seoDesc:
      'Verfassungsgeschichte, 100 % kostenlose TPV-Bahnen und die interaktive Sprachakademie der Republik Valdauren (Romanwelt The Keys to Pieralta).',
    eyebrow: 'Konstitutionelle Republik seit {revolutionYear} · EU · EWR · Schengen · Euro (€)',
    heroTitle: 'Der Pass des Goldenen Tals zwischen Bayern und Böhmen',
    heroLead:
      'Als Heimat von {population} Bürgerinnen und Bürgern in einem unversehrten Alpental verbindet die Republica de Valdaura sieben Jahrhunderte Zufluchtsgeschichte auf {castleName} mit landesweit 100 % fahrscheinfreiem Elektroverkehr, universeller Gesundheitsversorgung, gebührenfreier Bildung und Europas erstem umfassenden Gesetz für rauchfreie öffentliche Räume.',
    ctaExploreHistory: 'Landesgeschichte entdecken ({revolutionYear}–2003)',
    ctaLearnLanguage: 'Interaktive Sprachakademie Valdauràn',
    ctaCastlePortal: 'Besucherportal {castleName}',
    statsTitle: 'Valdauren auf einen Blick (Herbst 2003)',
    stats: [
      { label: 'Hauptstadt & Hauptbahnhof', value: '{centralStation}', detail: 'Kein Verkehrsflughafen; direkte Hochgeschwindigkeitszüge ab Frankfurt & München' },
      { label: 'Amtssprachen', value: 'Valdauràn · EN · DE · FR', detail: 'Ergänzt um Gastausgaben in EN-US, EN-CA & FR-CA seit 2003' },
      { label: 'Inlandstarif TPV', value: '{tpvDomesticFareEur} landesweit', detail: 'Züge, automatische Metrò & Niederflurbusse finanziert durch Kfz-Steuer & Transitmaut' },
      { label: 'Verfassungskern', value: 'Artikel 7 Menschenwürde', detail: 'Verankert nach {revolutionYear} samt Europas strengstem Nichtraucherschutz' }
    ],
    pillarsTitle: 'Vier Säulen der modernen Republik',
    pillars: [
      {
        title: 'Ungeschönte Erinnerungskultur',
        body: 'Vom Sturz des Generaldirektoriums ({dictatorshipSpan}) über die Selbstbehauptung im Zweiten Weltkrieg bis zur Wachsamkeit im Kalten Krieg {checkpointDistanceKm} östlich von {castleName} bewahrt Valdauren jede Lehre der Geschichte offen.',
        linkText: 'Vollständige Chronik lesen',
        href: '/history'
      },
      {
        title: 'Demokratie & ein einziger Zufluchtstitel',
        body: 'Regiert von einem gewählten Parlament ({parliamentSeats} Sitze), Premierminister und unabhängigen Verfassungsgericht schaffte Valdauren die Monarchie dauerhaft ab — und bewahrte allein den unpolitischen Ehrentitel Cuont de Valbrun als Dank an {castleName} für die Rettung von {shelteredChildrenCount} behinderten Kindern.',
        linkText: 'Verfassungsorgane & Grafenamt',
        href: '/government'
      },
      {
        title: 'Barrierefreie Mobilität ohne Drehkreuze',
        body: 'Transpuorts Publìcs de Valdaura (TPV) verbindet jedes Taldorf stufenfrei ({platformHeightMm}) mit {centralStation}, fahrerlosen Metrò-Linien und dem Burgshuttle C1 — vollständig kostenlos.',
        linkText: 'Bahnverträge & Fahrpläne',
        href: '/transit'
      },
      {
        title: 'Lebendige alpenromanische Sprache',
        body: 'Aus dem Latein der Provinz Raetia über sechs klare Lautgesetze gewachsen, lebt Valdauràn im Parlament, im Alltag und an den Hochschulen. Testen Sie unseren Live-Compiler und Sprachführer.',
        linkText: 'Jetzt Valdauràn lernen',
        href: '/learn'
      }
    ]
  },
  history: {
    seoTitle: 'Geschichte & Währung Valdaurens (1869–2003)',
    seoDesc:
      'Von der Diktatur 1869 und den 46 verdunkelten Laternen über verminte Schluchten im Zweiten Weltkrieg bis zu Checkpoint Delta und fünf Währungsepochen.',
    eyebrow: 'Historisches & Monetäres Staatsarchiv · Fiktiver Bildungskontext',
    title: 'Wie eine Alpenrepublik drei Epochen der Tyrannei widerstand',
    lead:
      'Valdaurens demokratisches Immunsystem entstand aus eigener bitterer Erfahrung: Wer erlebt hat, wie ein Regime den König „für das Volk“ stürzt, um mit Geheimpolizei und wertlosen Bezugsscheinen zu herrschen, erkennt totalitäre Gewalt sofort.',
    framingNote:
      'Historische Einordnung: Republica de Valdaura, Erster Direktor Aureliano Vèrn, Castèld de Pieralta und Checkpoint Delta sind fiktive Elemente aus The Keys to Pieralta, respektvoll verwoben mit realen Wendepunkten der mitteleuropäischen Geschichte (Rotkreuz-Lazarettzüge im Ersten Weltkrieg, Einkreisung 1938–1945, Prager Februarumsturz 1948, Tschernobyl-Fallout im April 1986 und Öffnung des Eisernen Vorhangs 1989).',
    erasTitle: 'Sechs prägende Kapitel der Landesgeschichte',
    eras: [
      {
        period: 'Vor 1869 -> 1869–1888',
        heading: '1. Von der absoluten Monarchie zur gekaperten Volksrevolution',
        body: 'Als höfische Verschwendung und Brotpreise 1869 eine Meuterei in {capitalCity} auslösten, riss der Demagoge Aureliano Vèrn („Erster Direktor“) über ein „Generaldirektorium“ die Macht an sich: Er schaffte die Krone ab, sagte freie Wahlen ab, zog Gold- und Silbermünzen gegen geschlossene Papiergutscheine ein und erließ 1874 Dekret Zwölf gegen Kinder mit Behinderungen. Hinter den unantastbaren Mauern ({goldenBullYear}) von {castleName} versteckten Casa de Valbrun und Hebammen {shelteredChildrenCount} Kinder in trockenen römischen Gewölben.'
      },
      {
        period: 'Nov. 1886 – Apr. 1888',
        heading: '2. Die 46 verdunkelten Laternen & die Demokratische Revolution von {revolutionYear}',
        body: 'Im November 1886 fing die Geheimpolizei eine nächtliche Versorgungskette ab; {martyrLanternCount} Kuriere, Ärztinnen, Hebammen und Steinmetze (sechs in der Ausfallschlucht, vierzig in den Zellen von {capitalCity}) starben schweigend, ohne ein einziges Kind zu verraten. Angesichts von Hunger bei -18 °C, enttarnten Goldtransporten der Regimeführung und durchgesickerten Todeslisten verweigerten reguläre Gebirgssoldaten im April {revolutionYear} den Beschuss von {castleName}, verhafteten die Kommissare und befreiten mit 10.000 Bürgern alle {shelteredChildrenCount} Kinder.'
      },
      {
        period: '1914–1918',
        heading: '3. Bewaffnete Neutralität & IKRK-Lazarettzüge im Ersten Weltkrieg',
        body: 'Zwischen Bayern und Böhmen gelegen, öffnete das neutrale Valdauren in den Hungerwintern 1916–1917 die römischen Kornspeicher von Pieralta und betreute Verwundetenzüge des Internationalen Roten Kreuzes (IKRK) — woraufhin nach 1918 Französisch und Englisch neben Valdauràn und Deutsch Verfassungsrang erhielten.'
      },
      {
        period: '1938–1945',
        heading: '4. Zweiter Weltkrieg (*Els Ans de la Fam e del Fred*): Verminte Schluchten & Rotkreuz-Dächer',
        body: 'Nach der vollständigen Einkreisung 1938–1939 versiegelte der junge Cuont Aldric {vaultChestCount} Kulturschatztruhen in einer römischen Geheimkammer ({vaultSealedYear}), ließ sämtliche Schluchtentunnel und Bahnbrücken mit Dynamit verminen, verwandelte Burghöfe bei -15 °C in Kartoffelterrassen mit gleichen Rationen und stellte {castleName} unter Genfer IKRK-Schutz — während zwei Stockwerke tiefer verfolgte jüdische Familien, Regimegegner und behinderte Kinder bis zur Befreiung im April {liberationYear} ohne einen einzigen Artillerietreffer überlebten.'
      },
      {
        period: '1948–1989',
        heading: '5. Absage an Stalin, {natoReferendumPct} für die NATO & Checkpoint Delta',
        body: 'Angesichts von Geheimpolizeiverhaftungen, Uran-Zwangsarbeitslagern in Westböhmen und tödlichen Sperranlagen {checkpointDistanceKm} östlich von {castleName} nach Februar 1948 überstand Valdauren 1949 eine Winter-Kohleblockade dank alliierter Luftbrücke in Camp-Aurel, trat per Volksentscheid ({natoReferendumPct}) der NATO bei und sicherte Checkpoint Delta (Puorta d’Orient / Brod nad Lesy). Am {chernobylDetectDate} schlugen dortige Strahlungsportale an den Luftfiltern osteuropäischer Fernlaster Stunden vor Nordeuropa Alarm, sodass Valdauren Jodtabletten ausgeben, römische Zisternen abdecken und tschechische Fahrer vor dem radioaktiven Regen warnen konnte.'
      },
      {
        period: '1989–2003',
        heading: '6. Die Zufluchtsglocke, Europäische Einigung & bewahrte Grenze',
        body: 'Als sich im November 1989 die Schlagbäume öffneten, läutete die Glocke von Pieralta vier Stunden lang. Heute gehört Valdauren zu EU, EWR, Schengen und Eurozone — und erhält seine historische West-Abfertigungsanlage Checkpoint Delta samt NATO-Verbindungsposten und den Messportalen von 1986 als barrierefreies Grenz-Gedenkmuseum unter Leitung der Stiftung Castèld de Pieralta.'
      }
    ],
    currencyTitle: 'Fünf Epochen der Währung & das Gesetz „Keine lebende Person“',
    currencyLead:
      'Da Euro-Bargeld (€) erst am {euroCashDate} eingeführt wurde, begegnen Besuchern im ganzen Tal noch historische Hauptbücher in Valdaurer Schild (Escùd).',
    currencies: [
      {
        symbol: 'ℭ',
        symbolLabel: 'Symbol der Königlichen Coròna',
        era: 'Absolute Monarchie (vor 1869)',
        name: 'La Coròna Reàlda (ℭ = 60 Sòlds, ſ)',
        notes: 'Königliche Gold- und Silbermünzen mit dem Bildnis des herrschenden Monarchen.'
      },
      {
        symbol: '℔',
        symbolLabel: 'Symbol der Direktoriums-Scheine',
        era: 'Generaldirektorium (1869–1888)',
        name: 'Bons del Directori (℔ — Geschlossenes Gutschein-Zwangssystem)',
        notes: 'Nach Beschlagnahme aller Edelmetallmünzen zugunsten der Regimespitze erhielten Bürger nicht konvertierbare Arbeitsscheine, die rasch zu Altpapier verfielen — während nächtlicher Tauschhandel die {shelteredChildrenCount} versteckten Kinder auf Pieralta ohne Bankspur ernährte.'
      },
      {
        symbol: '₠',
        symbolLabel: 'Symbol des Valdaurer Schilds (Escùd)',
        era: 'Konstitutionelle Republik (1889–2001)',
        name: 'L’Escùd Valdauràn / Valdaurer Schild (₠ / VAS = 100 Centèsims, ¢)',
        notes: 'Benannt „Der Schild“ zu Ehren von {castleName}. Nach dem Münzgesetz von {coinageActYear} (*Cap Persona Viva*) durfte niemals ein lebender Mensch oder Politiker auf Geldscheinen oder Münzen erscheinen — nur Brücken, Edelweiß, die {martyrLanternCount} Laternen und die Burg. Im Kalten Krieg 1:1 an die Deutsche Mark ({demPeg}) gekoppelt.'
      },
      {
        symbol: '€',
        symbolLabel: 'Euro-Symbol',
        era: '1999 / {euroCashDate}–heute',
        name: 'Der Euro (€ zu {euroParity})',
        notes: 'Einführung exakt zum Bundesbank-Kurs (~2 Escùds je Euro) unter Fortführung des Porträtverbots auf den valdaurischen Euro-Rückseiten (2 € Castèld de Pieralta, 1 € verdunkelte Laterne & ewige Flamme).'
      }
    ]
  },
  government: {
    seoTitle: 'Staat, Artikel 7 Menschenwürde & der Zufluchtsgraf',
    seoDesc:
      'Das gewählte Parlament Valdaurens, Artikel 7 der Charta der Menschenwürde, kostenlose Bildung und Gesundheit sowie das einzige Ehren-Grafenamt.',
    eyebrow: 'Verfassungsordnung · Menschenwürde · Universeller Gesellschaftsvertrag',
    title: 'Demokratische Institutionen & das Ehrenamt des Zufluchtsgrafen',
    lead:
      'Die Republica de Valdaura ist eine parlamentarische Verfassungsrepublik ohne Königshaus, ohne Adelsschicht und ohne Notstandsverordnungen.',
    branchesTitle: 'Die drei demokratischen Staatsgewalten',
    branches: [
      {
        name: 'El Parlamènt Nacionàld ({parliamentSeats} Abgeordnete)',
        role: 'Alle vier Jahre nach Verhältniswahlrecht in {capitalCity} gewähltes Einkammerparlament mit alleiniger Gesetzgebungs-, Haushalts- und Vertragshoheit.'
      },
      {
        name: 'El Primièr Ministre e Consèld dels Ministres',
        role: 'Dem Parlament verantwortliche Regierung für Äußeres, kostenlose Landesmobilität (TPV), Gesundheit, Bildung und Denkmalschutz.'
      },
      {
        name: 'La Còrt Suprema Constitucionàld',
        role: 'Unabhängiges Verfassungsgericht zum kompromisslosen Schutz der Charta der Menschenwürde gegenüber jeder Behörde.'
      }
    ],
    article7Title: 'Artikel 7 — La Carta Constitucionàld de la Dignitàld Umana',
    article7Body:
      'Unmittelbar nach der Revolution von {revolutionYear} verabschiedet, ahndet Artikel 7 staatliche Diskriminierung, Nötigung oder öffentliche Herabwürdigung von Menschen mit Behinderungen — ausdrücklich einschließlich jeder Respektlosigkeit am Ehrenmal El Memoriàld de las Lanternas Scuras — als schweres Verfassungsvergehen. Beamte verlieren zwingend ihr Amt; Besucher, die unter Artikel 7 aus {castleName} verwiesen werden, verwirken kraft Verfassung jede Rückerstattung (bzw. zahlen sofort {article7FineEur} Bußgeld), wobei 100 % der Beträge in die monatlichen stillen Barrierefreien Montage fließen.',
    countTitle: 'Warum eine Republik genau einen Ehrentitel bewahrt: {countFullTitle}',
    countBody:
      'Mit der endgültigen Abschaffung von Monarchie und Adelsstand im Jahr {revolutionYear} bewahrte die Verfassung einzig den nicht-regierenden Ehrentitel Cuont de Valbrun — gebunden an das private Allodialeigentum an {castleName} — als unauslöschlichen Dank der Nation für den Schutz Verfolgter in drei Epochen der Gewaltherrschaft.',
    count2003Note:
      'Im Mai 2003 trat der achtzehnjährige, in Amerika geborene {countFullTitle} die Nachfolge des verstorbenen Cuont Aldric als erster behinderter Graf der Republik an. Als manueller Rollstuhlnutzer, Geschichtsstudent im ersten Semester an der Universitàld Nacionàld de Valdaura (UNV) und schneller Laptop-Texter führte Cuont Benedìt die {galleryVitrineHeightCm} niedrigen Sitz-Augenhöhen-Vitrinen in La Galaria del Tesòr ein, machte {castleName} zum ersten 100 % rauchfreien Großdenkmal Europas (Vorbild für das landesweite Nichtrauchergesetz vom Herbst 2003) und veranlasste offizielle EN-US-, EN-CA- und FR-CA-Sprachfassungen aller Portale.',
    servicesTitle: 'Universelle Gesundheit, gebührenfreie Bildung & Erinnerungsauftrag',
    services: [
      {
        title: 'Universelle Gesundheitsversorgung zu 0 €',
        body: 'Rund um das Ospitàld Nacionàld an der Metrò-Linie M2 genießt jeder Einwohner volle medizinische Versorgung, Hilfsmittel und lebensnotwendige Einzelimporte ohne Zuzahlung.'
      },
      {
        title: 'Gebührenfreie Schulen & UNV ohne Schuluniform',
        body: 'Vom Liceu Internacionàld de Puont-Aurel (IB/Baccalauréat & US-AP-Kurse) bis zur Universitàld Nacionàld de Valdaura (ECTS- & US-Credit-Abschlüsse) ist öffentliche Bildung zu 100 % studiengebührenfrei, stufenlos und in Alltagskleidung zugänglich.'
      },
      {
        title: 'Staatlich finanziertes Dreistufen-Studium der historischen Erinnerung',
        body: 'Alle Zehntklässler — sowie alle neu immatrikulierten Studierenden aus dem Ausland an der UNV — analysieren Primärquellen der heimischen Diktatur (1869–1888), der NS-Gewaltherrschaft und der Unterdrückung im Ostblock im direkten Abgleich mit Opferakten, verbunden mit drei vollständig staatlich getragenen stillen Gedenkfahrten: (1) El Memoriàld de las Lanternas Scuras & Checkpoint Delta im Inland, (2) einer Winter-Gedenkfahrt über den bayerischen Pass und (3) einer barrierefreien Nachtzug-Exkursion im Frühjahr nach Südpolen.'
      }
    ]
  },
  transit: {
    seoTitle: 'Kostenlose TPV-Bahnen, Grenzabfertigung & Autostrada A1',
    seoDesc:
      '100 % fahrscheinfrei mit TPV-Regionalzügen, automatischer Metrò und Burgbus C1 sowie EuroBahn-Hochgeschwindigkeitszügen und BohemiaRail.',
    eyebrow: 'Transpuorts Publìcs de Valdaura (TPV) · TPV-Netz 100 % Fahrscheinfrei',
    title: 'Stufenfreie Fernzüge ins Land — 100 % Freifahrt auf allen TPV-Linien',
    lead:
      'Valdauren besitzt bewusst keinen Verkehrsflughafen. Hohe Pkw-Steuern (*Impòst d’Automòbild*) und Lkw-Transitvignetten finanzieren die 100 % kostenlose Nutzung ({tpvDomesticFareEur}, ohne Drehkreuze) sämtlicher TPV-Verkehre — TPV Regio, Metrò und Niederflurbusse — während grenzüberschreitende Fernzüge ins Land zum regulären Bahntarif verkehren.',
    corridorTitle: 'West-Ost-Hauptstrecke & internationale Bahnverträge',
    corridors: [
      {
        badge: 'EuroBahn (EB) · EuroExpress (EX) · Regulärer Fernverkehrstarif',
        heading: 'Schengen-Hochgeschwindigkeitsachse ({euroExpressSpeedKmh})',
        body: 'Mit dem gläsernen Aufzug unter dem Frankfurter Flughafen zum Fernbahnhof (oder ab München) fahren Sie mit regulärer EuroBahn-Fahrkarte umsteigefrei durch Bayern bis Gara de Camp-Aurel und {centralStation} — wo sämtliche TPV-Anschlüsse ins Tal und zur Burg 0,00 € kosten.'
      },
      {
        badge: 'BohemiaRail (BR) · EuroRapid (ER) · Regulärer Fernverkehrstarif',
        heading: 'Gegenseitige Bahn-Vorabkontrolle mit Tschechien ({euroRapidSpeedKmh} ohne Grenzhalt)',
        body: 'Seit dem EU-Beitrittsvertrag vom April 2003 fertigen tschechische Grenzbeamte Reisende mit BohemiaRail-Ticket am verglasten Bahnsteig 1 in {centralStation} vorab ab (und valdaurische Beamte in Prag und Pilsen) — sodass EuroRapid-Züge mit {euroRapidSpeedKmh} ohne Halt an Svatý Brod vorbeigleiten.'
      },
      {
        badge: 'TPV Regio (R1–R3) & TPV Metrò (M1/M2)',
        heading: 'Taktfahrplan im Tal & fahrerlose Hauptstadt-Metrò ({tpvDomesticFareEur} Fahrpreis)',
        body: 'Die Linie R1 verbindet die deutsche Grenze, Camp-Aurel, {centralStation}, Gara de Pieralta-Vald und Gara de Puorta d’Orient (Museum Checkpoint Delta) alle 15–30 Minuten mit Doppel-Rollstuhlabteilen. In der Hauptstadt fahren Metrò M1 und M2 alle 3 Minuten zur UNV, zum Liceu und zum Ospitàld Nacionàld ({campusCommuteMin} von Tür zu Tür ab der Burg!).'
      },
      {
        badge: 'TPV Autobùs Linie C1 & Autostrada A1',
        heading: 'Niederflur-Burgbus C1 ({routeC1Hours}) statt {remoteParkingEur} Pkw-Parkplatz',
        body: 'Linie C1 schließt in Gara de Pieralta-Vald an jeden R1-Zug an (Puorta Principàld zu Besuchszeiten sowie Castèld Postèrna an 365 Tagen von {routeC1Hours}, Fr/Sa bis {routeC1WeekendEnd}). Auf der sechsspurigen Autostrada A1 gilt auf freien Talabschnitten Richtgeschwindigkeit wie auf der deutschen Autobahn, ergänzt durch die 24/7 geöffnete Glasbrücken-Raststätte Àrea de Servici TPV « Vald-Aurel ».'
      }
    ]
  },
  learn: {
    seoTitle: 'Valdauràn lernen — Live-Lautcompiler & Sprachführer',
    seoDesc:
      'Interaktiver 6-Regeln-Compiler vom Vulgärlatein zum Valdauràn, anhörbarer Reisesprachführer, Bürger-Lesetext und viersprachiges Wörterbuch.',
    eyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Interaktive Akademie',
    title: 'Valdauràn lernen: Sechs Lautgesetze aus dem römischen Latein',
    lead:
      'Seit der Spätantike ununterbrochen im Goldenen Tal gesprochen, zählt Valdauràn zu den regelmäßigsten romanischen Sprachen Europas. Wer seine sechs klaren Lautverschiebungen — vor allem das markante -LD am Wortende sowie die Diphthonge IE und UO — kennt, liest Straßenschilder, Zuganzeigen und Urkunden an einem Nachmittag.',
    compilerTitle: 'Interaktiver Lautcompiler Vulgärlatein -> Valdauràn',
    compilerHelp:
      'Klicken Sie auf ein lateinisches Beispielwort — oder geben Sie einen eigenen Stamm ein (etwa Castellum, Benedictus, Porta, Noctem, Hospitalis oder Scutum) — und verfolgen Sie alle sechs Regeln Schritt für Schritt:',
    compilerInputLabel: 'Lateinischer Wortstamm oder Ausdruck:',
    compilerButton: 'Ins Valdauràn kompilieren',
    compilerOutputLabel: 'Kompilierte Valdauràn-Form:',
    compilerStepsLabel: 'Lautgeschichtliche Ableitung:',
    rulesTitle: 'Die sechs deterministischen Lautgesetze',
    phrasebookTitle: 'Reisesprachführer zum Anhören per Klick',
    phrasebookHelp:
      'Wählen Sie „Anhören“ für eine romanisch abgestimmte Sprachausgabe (niemals automatisch startend) samt leicht lesbarer Silbenumschrift:',
    hearButton: 'Anhören',
    parallelTitle: 'Viersprachiger Bürger-Paralleltext: Artikel 7 & Burgwahlspruch',
    parallelQuoteValdauran:
      '« Puorta sempre avièrta: la Republica garantìs la dignitàld inviolabla de cada persona, sensa barreras ni silenci forçàld. »',
    parallelQuoteTranslation:
      '„Das Tor steht immer offen: Die Republik garantiert die unantastbare Würde jedes Menschen, ohne Barrieren und ohne erzwungenes Schweigen.“',
    frenchSidebarTitle: 'Kulturhinweis für Gäste aus Nordamerika: Europäisches vs. kanadisches Französisch',
    frenchSidebarBody:
      'Während Gesetzestexte in {capitalCity} traditionell in europäischem Französisch (fr-FR) verfasst wurden, machten Tausende kanadische Streitkräftefamilien auf der Valdaura Joint NATO Air Base — sowie Cuont Benedìts eigener Familienkreis aus Sherbrooke (Québec) — das kanadische Französisch (fr-CA) im ganzen Tal heimisch. Vergleichen Sie beide Flaggen oben in der Kopfleiste!',
    dictTitle: 'Viersprachiges Sofort-Wörterbuch',
    dictPlaceholder: 'Filtern nach Valdauràn, Latein, Deutsch, Englisch oder Französisch (z. B. Castèld, Aufzug, Schild)...',
    desktopEyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Plattformübergreifendes Wörterbuch',
    desktopTitle: 'Lexicòn Valdauràn — Web-App, Windows, Mac, iPhone, iPad & Vision',
    desktopBody:
      'Übersetzen Sie jederzeit zwischen allen neun Sprachen (459 Stichwörter, 72 Sprachpaare, IPA-Lautschrift, Verbtabellen und 6-Regeln-Compiler) — direkt im Browser mit Offline-Modus unter /learn/lexicon, unter Windows oder nativ auf Mac, iPhone, iPad und Apple Vision Pro.',
    desktopBadge: 'Neun-Sprachen-Ausgabe · 459 Stichwörter · Offlinefähig',
    pwaLaunchCta: 'Vollständige Lexicòn-Web-App öffnen',
    desktopCtaWeb: 'Für Windows herunterladen',
    desktopCtaOffline: 'Vollständiges Offline-Installationsprogramm'
  },
  lexiconPwa: {
    seoTitle: 'Lexicòn Valdauràn — 9-Sprachen-Wörterbuch & Offline-App',
    seoDesc:
      'Übersetzen Sie 459 Wörter zwischen Valdauràn, Deutsch, Englisch (US/UK/CA), Französisch (EU/Québec), Tschechisch und Latein mit Verbtabellen.',
    eyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Amtliche Nachschlageausgabe',
    title: 'Lexicòn Valdauràn',
    lead:
      'Neunsprachiges Übersetzungsstudio, Lautcompiler nach sechs Gesetzen aus dem römischen Latein, Wort-für-Wort-Satzanalyse und Konjugationstabellen — online wie offline nutzbar im Browser, unter Windows sowie auf Mac, iPhone, iPad und Apple Vision Pro.',
    backToLearn: '← Zurück zur Sprachakademie',
    offlineReadyBadge: 'Offlinefähige Web-App · 459 Stichwörter × 9 Sprachen',
    pwaCardTitle: 'Installierbare Offline-Web-App (Alle Geräte)',
    pwaCardBody:
      'Fügen Sie Lexicòn Valdauràn direkt aus dem Browser Ihrem Startbildschirm, Dock oder Schreibtisch hinzu. Nach dem ersten Aufruf stehen alle 459 Einträge und Verbtabellen auch ohne Mobilfunknetz im Bahntunnel bereit.',
    winCardTitle: 'Lexicòn Valdauràn für Windows',
    winCardBody:
      'Eigenständige Windows-Anwendung mit schneller Tastaturbedienung, neun modularen Sprachpaketen, Sprachausgabe, Satzanalyse und illustriertem Handbuch.',
    appleCardTitle: 'Lexicòn Valdauràn für Mac, iPhone, iPad & Apple Vision Pro',
    appleCardBody:
      'Universelle native SwiftUI-Begleit-App für macOS, iOS, iPadOS und visionOS — klar ausgewiesen als konstruiertes Sprach- und Literatur-Lernwerkzeug der Ocean View Archives (signierte Apple-Verteilung folgt mit dem Beitritt zum Apple Developer Program).',
    ovaMetadataNote:
      'Literarischer Hinweis (Ocean View Archives): Republica de Valdaura, Castèld de Pieralta und das Institut Nacionàld de la Lengua Valdaurana sind fiktive Schöpfungen aus dem Roman The Keys to Pieralta von Michael P. Ragsdale. Alle Übersetzungen für Deutsch, Englisch, Französisch, Tschechisch und klassisches Latein entsprechen realen Sprachstandards.'
  }
};
