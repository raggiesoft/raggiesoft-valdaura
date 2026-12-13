/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/fr.mjs
 * Property: https://valdaura.raggiesoft.com (Co-Official European French `fr-FR`)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   This file provides the master **European French (`fr-FR`)** translation for
 *   `valdaura.raggiesoft.com` (one of Valdaura's four constitutional state
 *   languages since 1918), AND serves as the automatic inheritance parent for
 *   our Canadian / Québécois French edition (`src/locales/fr-ca.mjs`)!
 * ============================================================================
 */

export const FR_FR = {
  meta: {
    siteName: 'République de Valdaure',
    siteTagline: 'République constitutionnelle alpine · Passe de la Vallée d’Or',
    fictionalRibbon:
      'Portail de création littéraire — Republica de Valdaura et Castèld de Pieralta sont des lieux fictifs issus du roman The Keys to Pieralta de Michael Ragsdale (Ocean View Archives), inscrits avec respect dans l’histoire européenne réelle à des fins éducatives.',
    switchBannerLabel: 'Consultation en Valdauràn (langue nationale). Changer en un clic :',
    switchBannerRecommended: 'Recommandé pour votre navigateur :',
    countLocaleBadge:
      'Les éditions en anglais nord-américain (EN-US / EN-CA) et en français canadien (FR-CA) sont proposées à la demande personnelle de Cuont Benedìt Pier de Valbrun.',
    footerSummary:
      'Portail civique officiel d’histoire constitutionnelle, de transports gratuits TPV et d’apprentissage du valdauran de la Republica de Valdaura — site compagnon de Castèld de Pieralta et du roman The Keys to Pieralta.',
    fictitiousNotice:
      'Mentions de licence et d’entités fictives : Le code source est publié sous licence MIT ; les textes narratifs, le lexique valdauran et les illustrations originales sont sous licence CC BY-SA 4.0. Republica de Valdaura, Castèld de Pieralta, Puont-Aurel, Casa de Valbrun, Cuont Benedìt Pier de Valbrun, Aureliano Vèrn, TPV, EuroBahn, BohemiaRail, Checkpoint Delta ainsi que tous les personnages sont des œuvres de fiction créées par Michael P. Ragsdale. Les périodes historiques réelles et lieux de mémoire sont évoqués avec respect dans un cadre civique et pédagogique.'
  },
  nav: {
    home: 'Aperçu de la République',
    history: 'Histoire & Monnaie',
    government: 'Institutions & Dignité',
    transit: 'Trains gratuits TPV',
    learn: 'Apprendre le Valdauràn',
    castleCta: 'Visiter Castèld de Pieralta',
    bookCta: 'Lire le roman',
    lampLight: 'Jour',
    lampAuto: 'Auto',
    lampDark: 'Soir'
  },
  home: {
    seoTitle: 'Republica de Valdaura — Portail civique & linguistique',
    seoDesc:
      'Histoire constitutionnelle, réseau ferroviaire gratuit TPV et académie interactive du valdauran (univers fictif du roman The Keys to Pieralta).',
    eyebrow: 'République constitutionnelle fondée en {revolutionYear} · UE · EEE · Schengen · Euro (€)',
    heroTitle: 'La passe de la Vallée d’Or entre Bavière et Bohême',
    heroLead:
      'Foyer de {population} citoyens au cœur d’une vallée alpine préservée, la Republica de Valdaura conjugue sept siècles de sanctuaire à {castleName} avec des transports électriques nationaux 100 % gratuits, une santé universelle, un enseignement supérieur sans frais d’inscription et la première charte européenne d’espaces publics 100 % sans tabac.',
    ctaExploreHistory: 'Explorer l’histoire nationale ({revolutionYear}–2003)',
    ctaLearnLanguage: 'Académie interactive de Valdauràn',
    ctaCastlePortal: 'Portail officiel de {castleName}',
    statsTitle: 'La Valdaure en un coup d’œil (Automne 2003)',
    stats: [
      { label: 'Capitale & Gare centrale', value: '{centralStation}', detail: 'Aucun aéroport commercial ; trains à grande vitesse directs depuis Francfort & Munich' },
      { label: 'Langues officielles', value: 'Valdauràn · EN · DE · FR', detail: 'Plus éditions invitées EN-US, EN-CA & FR-CA ajoutées en 2003' },
      { label: 'Tarif intérieur TPV', value: '{tpvDomesticFareEur} dans tout le pays', detail: 'Trains, Metrò automatique & bus surbaissés financés par la fiscalité routière et le transit' },
      { label: 'Socle constitutionnel', value: 'Article 7 Dignité humaine', detail: 'Adopté après {revolutionYear} avec la 1re loi européenne d’espaces publics sans fumée' }
    ],
    pillarsTitle: 'Quatre piliers de la République moderne',
    pillars: [
      {
        title: 'Une mémoire historique sans fard',
        body: 'Du renversement du Directoire général ({dictatorshipSpan}) à la résistance face à l’encerclement de 1938–1945 et à la Guerre froide à {checkpointDistanceKm} à l’est de {castleName}, la Valdaure enseigne chaque leçon de l’histoire sans rien occulter.',
        linkText: 'Lire la chronologie historique complète',
        href: '/history'
      },
      {
        title: 'Démocratie & un unique titre de sanctuaire',
        body: 'Gouvernée par un Parlement élu de {parliamentSeats} députés, un Premier ministre et une Cour suprême indépendante, la Valdaure a aboli la monarchie à jamais — ne conservant que le titre cérémoniel non politique de Cuont de Valbrun en hommage à {castleName} pour avoir sauvé {shelteredChildrenCount} enfants handicapés.',
        linkText: 'Découvrir les institutions & le Comte',
        href: '/government'
      },
      {
        title: 'Mobilité sans portillons ni marches',
        body: 'Transpuorts Publìcs de Valdaura (TPV) relie chaque village à {centralStation} par des trains électriques à accès de plain-pied ({platformHeightMm}), un Metrò automatique et la navette C1 du château — entièrement gratuits.',
        linkText: 'Consulter les traités ferroviaires & horaires',
        href: '/transit'
      },
      {
        title: 'Une langue romane alpine vivante',
        body: 'Issu du latin de Rhétie selon six lois phonétiques régulières, le valdauran vit au Parlement, à l’école et au quotidien. Essayez notre compilateur latin-valdauran en direct et le guide vocal.',
        linkText: 'Commencer à apprendre le Valdauràn',
        href: '/learn'
      }
    ]
  },
  history: {
    seoTitle: 'Histoire & Monnaie de la Valdaure (1869–2003)',
    seoDesc:
      'De la dictature de 1869 et des 46 lanternes éteintes aux gorges minées de 1938–1945, à Checkpoint Delta et aux cinq époques monétaires.',
    eyebrow: 'Archives historiques & monétaires · Contexte pédagogique fictif',
    title: 'Comment une république de montagne a refusé trois ères de tyrannie',
    lead:
      'L’immunité démocratique valdaurane s’est forgée dans l’épreuve : ayant survécu à un régime qui abolit un roi « pour le Peuple » afin de gouverner par la police secrète et des bons de papier sans valeur, les Valdaurans ont reconnu les totalitarismes du XXe siècle dès la première ligne.',
    framingNote:
      'Note de cadrage historique : Republica de Valdaura, le Premier Directeur Aureliano Vèrn, Castèld de Pieralta et Checkpoint Delta sont des créations fictives du roman The Keys to Pieralta, associées avec respect aux tournants réels de l’histoire centre-européenne (trains sanitaires de la Croix-Rouge en 1914–1918, encerclement de 1938–1945, coup de Prague de février 1948, retombées de Tchernobyl en avril 1986 et ouverture du Rideau de fer en 1989).',
    erasTitle: 'Six chapitres décisifs de l’histoire nationale',
    eras: [
      {
        period: 'Avant 1869 -> 1869–1888',
        heading: '1. De la monarchie absolue à la révolution confisquée',
        body: 'Lorsque les abus royaux et la flambée du pain provoquèrent une mutinerie à {capitalCity} en 1869, le tribun populiste Aureliano Vèrn (« Premier Directeur ») détourna le soulèvement via un « Directoire général » d’urgence — abolissant la couronne, annulant les élections promises, confisquant les pièces d’or et d’argent contre des bons en circuit fermé et promulguant en 1874 le Décret Douze contre les enfants handicapés. Derrière les remparts privés ({goldenBullYear}) de {castleName}, Casa de Valbrun et les sages-femmes cachèrent {shelteredChildrenCount} enfants dans les caves romaines.'
      },
      {
        period: 'Nov. 1886 – Avr. 1888',
        heading: '2. Les quarante-six lanternes éteintes & la Révolution démocratique de {revolutionYear}',
        body: 'En novembre 1886, la police secrète intercepta un relais nocturne ; {martyrLanternCount} passeurs, médecins, sages-femmes et tailleurs de pierre (six tombés dans le ravin de la poterne, quarante dans les cellules de {capitalCity}) donnèrent leur vie en silence sans livrer un seul enfant. Face à la famine par -18 °C, aux caisses d’or des dignitaires en fuite et aux registres des carrières du Nord, les soldats de montagne chargés de bombarder {castleName} en avril {revolutionYear} se mutinèrent, arrêtèrent les commissaires et libérèrent les {shelteredChildrenCount} enfants avec 10 000 citoyens.'
      },
      {
        period: '1914–1918',
        heading: '3. Neutralité armée & trains-hôpitaux de la Croix-Rouge (1914–1918)',
        body: 'Située entre la Bavière et la Bohême, la Valdaure démocratique ouvrit les greniers romains de Pieralta durant les hivers de disette 1916–1917 et accueillit les échanges de blessés du Comité international de la Croix-Rouge (CICR) — inscrivant le français et l’anglais aux côtés du valdauran et de l’allemand après novembre 1918.'
      },
      {
        period: '1938–1945',
        heading: '4. Seconde Guerre mondiale (*Els Ans de la Fam e del Fred*) : gorges minées & toits Croix-Rouge',
        body: 'Encerclée dès 1938–1939, le jeune Cuont Aldric scella {vaultChestCount} coffres patrimoniaux dans une voûte romaine secrète ({vaultSealedYear}), mina chaque tunnel et viaduc des gorges à la dynamite, laboura les cours du château en terrasses de pommes de terre à rations égales par -15 °C et plaça {castleName} sous protection du CICR — abritant deux étages plus bas familles juives persécutées, opposants et enfants handicapés jusqu’à la libération d’avril {liberationYear} sans un seul obus tiré.'
      },
      {
        period: '1948–1989',
        heading: '5. Refus de Staline, {natoReferendumPct} pour l’OTAN & Checkpoint Delta',
        body: 'Témoin des arrestations arbitraires, des mines d’uranium forcées de Bohême occidentale et des barbelés mortels dressés à {checkpointDistanceKm} à l’est de {castleName} après février 1948, la Valdaure surmonta le blocus hivernal du charbon de 1949 grâce au pont aérien allié de Camp-Aurel, rejoignit l’OTAN ({natoReferendumPct} au référendum) et veilla sur Checkpoint Delta (Puorta d’Orient / Brod nad Lesy). Le {chernobylDetectDate}, les portiques à scintillation de Checkpoint Delta détectèrent sur les filtres à air de camions express de l’Est les retombées de Tchernobyl plusieurs heures avant l’Europe du Nord, permettant de distribuer l’iode, de bâcher les citernes romaines et d’alerter discrètement les chauffeurs tchèques.'
      },
      {
        period: '1989–2003',
        heading: '6. La cloche du sanctuaire, l’intégration européenne & la mémoire préservée',
        body: 'À l’ouverture des barrières en novembre 1989, la cloche de Pieralta sonna quatre heures durant. Aujourd’hui membre de l’UE, de l’EEE, de Schengen et de la zone euro, la Valdaure conserve intacte son esplanade ouest de Checkpoint Delta, le poste allié OTAN et les portiques de 1986 au sein d’un musée-mémorial de la Guerre froide sans marches géré par la Fondation de Pieralta.'
      }
    ],
    currencyTitle: 'Cinq époques monétaires & la règle « Aucune personne vivante »',
    currencyLead:
      'Les billets et pièces en euros (€) circulant depuis le {euroCashDate}, les anciens registres en Écus valdaurans (Escùds) restent familiers dans toute la vallée.',
    currencies: [
      {
        symbol: 'ℭ',
        symbolLabel: 'Symbole de la Coròna royale',
        era: 'Monarchie absolue (avant 1869)',
        name: 'La Coròna Reàlda (ℭ = 60 Sòlds, ſ)',
        notes: 'Monnaies royales d’or et d’argent frappées à l’effigie du souverain régnant.'
      },
      {
        symbol: '℔',
        symbolLabel: 'Symbole des Bons du Directoire',
        era: 'Directoire général (1869–1888)',
        name: 'Bons del Directori (℔ — Système prédateur à double monnaie)',
        notes: 'Après confiscation des métaux précieux au profit des dirigeants du régime, la population fut payée en bons de travail non convertibles vite réduits à du papier pour le poêle — tandis que le troc nocturne nourrissait sans trace bancaire les {shelteredChildrenCount} enfants cachés à Pieralta.'
      },
      {
        symbol: '₠',
        symbolLabel: 'Symbole de l’Escùd valdauran',
        era: 'République constitutionnelle (1889–2001)',
        name: 'L’Escùd Valdauràn / Écu valdauran (₠ / VAS = 100 Centèsims, ¢)',
        notes: 'Baptisé « Le Bouclier » en l’honneur de {castleName}. En vertu de la Loi monétaire de {coinageActYear} (*Cap Persona Viva*), aucune personne vivante ni responsable politique ne pouvait figurer sur les billets ou pièces — uniquement les ponts, l’edelweiss, les {martyrLanternCount} lanternes et le château. Arrimage 1:1 au Deutsche Mark ({demPeg}) durant la Guerre froide.'
      },
      {
        symbol: '€',
        symbolLabel: 'Symbole de l’Euro',
        era: '1999 / {euroCashDate}–présent',
        name: 'L’Euro (€ au taux {euroParity})',
        notes: 'Adopté à la parité exacte de la Bundesbank (~2 Escùds pour un euro), en maintenant l’interdiction de tout portrait sur les faces nationales valdauranes (2 € Castèld de Pieralta, 1 € lanterne éteinte et flamme éternelle).'
      }
    ]
  },
  government: {
    seoTitle: 'Institutions, Article 7 Dignité & le Comte du Sanctuaire',
    seoDesc:
      'Découvrez le Parlement élu de Valdaure, l’Article 7 de la Charte de la dignité humaine, les services universels et l’unique titre comtal cérémoniel.',
    eyebrow: 'Ordre constitutionnel · Dignité humaine · Contrat civique universel',
    title: 'Institutions démocratiques & le Comté du Sanctuaire',
    lead:
      'La Republica de Valdaura est une république parlementaire constitutionnelle sans maison royale, sans noblesse de cour et sans décrets d’exception.',
    branchesTitle: 'Les trois pouvoirs élus et juridictionnels',
    branches: [
      {
        name: 'El Parlamènt Nacionàld ({parliamentSeats} députés)',
        role: 'Chambre unique élue tous les quatre ans à la proportionnelle à {capitalCity}, seule compétente pour voter les lois, le budget et les traités.'
      },
      {
        name: 'El Primièr Ministre e Consèld dels Ministres',
        role: 'Exécutif responsable devant le Parlement : Affaires étrangères, Mobilité gratuite (TPV), Santé publique, Éducation et Patrimoine.'
      },
      {
        name: 'La Còrt Suprema Constitucionàld',
        role: 'Haute juridiction indépendante chargée d’annuler tout acte illégal et de sanctionner toute atteinte à la Charte constitutionnelle de la dignité humaine.'
      }
    ],
    article7Title: 'Article 7 — La Carta Constitucionàld de la Dignitàld Umana',
    article7Body:
      'Promulgué dès la révolution de {revolutionYear}, l’Article 7 érige toute discrimination d’État, coercition ou moquerie publique visant une personne handicapée — y compris tout manque de respect devant El Memoriàld de las Lanternas Scuras — en faute civique majeure. Tout agent public fautif encourt la révocation immédiate ; les visiteurs expulsés de {castleName} au titre de l’Article 7 perdent par mandat constitutionnel tout remboursement (ou reçoivent une amende immédiate de {article7FineEur}), intégralement reversée aux Lundis sans barrières.',
    countTitle: 'Pourquoi une république conserve un unique titre : {countFullTitle}',
    countBody:
      'En abolissant définitivement la monarchie et la pairie en {revolutionYear}, la Constitution ne préserva qu’un seul titre cérémoniel dépourvu de pouvoir politique — Cuont de Valbrun, attaché à la propriété privée allodiale de {castleName} — en gratitude perpétuelle pour les vies sauvées face à trois tyrannies.',
    count2003Note:
      'En mai 2003, {countFullTitle}, né aux États-Unis et âgé de dix-huit ans, a succédé au défunt Cuont Aldric comme premier Comte handicapé de la République. Utilisateur d’un fauteuil roulant manuel, étudiant en première année d’histoire médiévale à l’Universitàld Nacionàld de Valdaura (UNV) et communiquant par frappe rapide sur ordinateur portable, Cuont Benedìt a instauré les vitrines inclinées à {galleryVitrineHeightCm} de La Galaria del Tesòr, fait de {castleName} le premier grand monument d’Europe 100 % sans tabac (inspirant la loi nationale de l’automne 2003) et demandé l’ajout des éditions EN-US, EN-CA et FR-CA sur les portails officiels.',
    servicesTitle: 'Santé universelle, enseignement gratuit & devoir de mémoire',
    services: [
      {
        title: 'Santé universelle sans avance de frais (0 €)',
        body: 'Autour de l’Ospitàld Nacionàld (Metrò M2), chaque résident bénéficie d’une prise en charge médicale complète, d’aides à la mobilité et d’importations pharmaceutiques nominatives à 0 €.'
      },
      {
        title: 'Lycée & Université nationale (UNV) gratuits et sans uniforme',
        body: 'Du Liceu Internacionàld de Puont-Aurel (filières IB/Baccalauréat & AP américain) à l’Universitàld Nacionàld de Valdaura (diplômes ECTS & crédits nord-américains), l’enseignement public est 100 % gratuit, sans marches et ouvert en tenue de tous les jours.'
      },
      {
        title: 'Parcours mémoriel en trois étapes pris en charge à 100 %',
        body: 'Chaque élève de seconde (10e année) — ainsi que tout étudiant arrivant de l’étranger à l’UNV — étudie les archives primaires de la dictature de 1869–1888, de la tyrannie nazie et de l’oppression du Bloc soviétique en regard des preuves humaines, complétées dans l’année par trois visites silencieuses intégralement financées par l’État : (1) El Memoriàld de las Lanternas Scuras et Checkpoint Delta, (2) un voyage hivernal de mémoire en Bavière et (3) un pèlerinage ferroviaire accessible de printemps dans le sud de la Pologne.'
      }
    ]
  },
  transit: {
    seoTitle: 'Transports gratuits TPV, précontrôle & Autostrada A1',
    seoDesc:
      'Voyagez à 0 € à bord des trains TPV, du Metrò automatique et de la navette C1 du château, avec EuroBahn à grande vitesse et BohemiaRail.',
    eyebrow: 'Transpuorts Publìcs de Valdaura (TPV) · Réseau TPV 100 % Gratuit',
    title: 'Trains internationaux sans marches — 100 % gratuit sur tout le réseau TPV',
    lead:
      'La Valdaure n’exploite aucun aéroport commercial civil. La fiscalité sur l’automobile individuelle (*Impòst d’Automòbild*) et les vignettes poids lourds financent la gratuité intégrale ({tpvDomesticFareEur}, zéro portillon) sur l’ensemble des services TPV — trains Regio, Metrò automatique et bus surbaissés — tandis que les liaisons internationales vers la République conservent leur tarification ferroviaire habituelle.',
    corridorTitle: 'Dorsale ferroviaire Ouest–Est & traités internationaux',
    corridors: [
      {
        badge: 'EuroBahn (EB) · EuroExpress (EX) · Tarif international régulier',
        heading: 'Liaison Schengen à grande vitesse ({euroExpressSpeedKmh})',
        body: 'Prenez l’ascenseur vitré sous l’aéroport de Francfort jusqu’à Frankfurt Flughafen Fernbahnhof (ou montez à Munich) avec un billet EuroBahn standard pour un trajet direct sans contrôle frontalier jusqu’à Gara de Camp-Aurel et {centralStation}, où toutes vos correspondances TPV sont à 0,00 €.'
      },
      {
        badge: 'BohemiaRail (BR) · EuroRapid (ER) · Tarif international régulier',
        heading: 'Précontrôle ferroviaire réciproque avec la Tchéquie ({euroRapidSpeedKmh} sans arrêt)',
        body: 'Depuis le traité d’adhésion à l’UE d’avril 2003, des officiers tchèques précontrôlent les voyageurs munis d’un billet BohemiaRail au Quai 1 vitré de {centralStation} (et leurs homologues valdaurans à Prague et Plzeň), permettant aux trains EuroRapid de franchir sans arrêt à {euroRapidSpeedKmh} Svatý Brod.'
      },
      {
        badge: 'TPV Regio (R1–R3) & TPV Metrò (M1/M2)',
        heading: 'Trains cadencés de vallée & Metrò automatique ({tpvDomesticFareEur})',
        body: 'La ligne R1 relie la frontière allemande, Camp-Aurel, {centralStation}, Gara de Pieralta-Vald et Gara de Puorta d’Orient (musée Checkpoint Delta) toutes les 15–30 minutes avec espaces doubles fauteuils. Dans la capitale, le Metrò M1 et M2 dessert l’UNV, le lycée et l’Ospitàld Nacionàld toutes les 3 minutes ({campusCommuteMin} porte à porte depuis le château !).'
      },
      {
        badge: 'TPV Autobùs Ligne C1 & Autostrada A1',
        heading: 'Navettes surbaissées C1 ({routeC1Hours}) face au parking dissuasif à {remoteParkingEur}',
        body: 'La navette C1 correspond avec chaque train R1 à Gara de Pieralta-Vald (Puorta Principàld aux heures d’ouverture et Castèld Postèrna 365 jours par an de {routeC1Hours}, jusqu’à {routeC1WeekendEnd} ven./sam.). L’Autostrada A1 à six voies traverse la vallée avec l’aire en pont de verre ouverte 24h/24 Àrea de Servici TPV « Vald-Aurel ».'
      }
    ]
  },
  learn: {
    seoTitle: 'Apprendre le Valdauràn — Compilateur phonétique & Guide',
    seoDesc:
      'Testez notre compilateur interactif à 6 règles du latin au valdauran, le guide vocal du voyageur, le lecteur civique et le dictionnaire quadrilingue.',
    eyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Académie interactive',
    title: 'Apprendre le Valdauràn : six lois phonétiques depuis le latin romain',
    lead:
      'Parlé sans interruption dans la Vallée d’Or depuis la Rhétie romaine, le valdauran compte parmi les langues romanes les plus régulières d’Europe. Dès que vous repérez ses six évolutions sonores — notamment la finale en -LD et les diphtongues IE et UO — vous lisez panneaux, quais de gare et chartes médiévales en un après-midi.',
    compilerTitle: 'Compilateur interactif Latin vulgaire -> Valdauràn',
    compilerHelp:
      'Cliquez sur une racine latine ci-dessous — ou saisissez votre propre mot latin (comme Castellum, Benedictus, Porta, Noctem, Hospitalis ou Scutum) — pour observer chaque règle s’appliquer étape par étape :',
    compilerInputLabel: 'Racine ou expression latine :',
    compilerButton: 'Compiler en Valdauràn',
    compilerOutputLabel: 'Forme valdaurane compilée :',
    compilerStepsLabel: 'Chaîne de dérivation phonétique :',
    rulesTitle: 'Les six lois phonétiques déterministes',
    phrasebookTitle: 'Guide vocal du voyageur (écoute en un clic)',
    phrasebookHelp:
      'Cliquez sur « Écouter » pour entendre la prononciation à cadence romane (aucune lecture automatique), accompagnée d’une transcription syllabique claire :',
    hearButton: 'Écouter',
    parallelTitle: 'Lecteur civique parallèle : Article 7 & devise du château',
    parallelQuoteValdauran:
      '« Puorta sempre avièrta: la Republica garantìs la dignitàld inviolabla de cada persona, sensa barreras ni silenci forçàld. »',
    parallelQuoteTranslation:
      '« La porte toujours ouverte : la République garantit la dignité inviolable de chaque personne, sans barrières ni silence forcé. »',
    frenchSidebarTitle: 'Repère culturel nord-américain : français d’Europe (fr-FR) et français canadien (fr-CA)',
    frenchSidebarBody:
      'Si les textes législatifs de {capitalCity} employaient historiquement le français juridique européen (fr-FR), des milliers de familles des Forces armées canadiennes en poste à la Base aérienne OTAN de Valdaure — ainsi que le cercle familial de Sherbrooke (Québec) de Cuont Benedìt — ont fait du français canadien (fr-CA) une voix familière et célébrée dans toute la vallée. Comparez le Tricolore et le Fleurdelisé dans l’en-tête !',
    dictTitle: 'Lexique quadrilingue à recherche instantanée',
    dictPlaceholder: 'Filtrer en valdauran, latin, français, anglais ou allemand (ex. Castèld, ascenseur, écu)...',
    desktopEyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Suite de Référence Multiplateforme',
    desktopTitle: 'Lexicòn Valdauràn — Application Web, Windows, Mac, iPhone & iPad',
    desktopBody:
      'Traduisez entre neuf langues (459 entrées, 72 paires linguistiques, API, conjugaison et compilateur latin à 6 règles) partout — directement dans votre navigateur hors connexion sur /learn/lexicon, sous Windows ou nativement sur Mac, iPhone, iPad et Apple Vision Pro.',
    desktopBadge: 'Suite en Neuf Langues · 459 Entrées · Mode Hors Connexion',
    pwaLaunchCta: 'Ouvrir l’Application Web Lexicòn',
    desktopCtaWeb: 'Télécharger pour Windows',
    desktopCtaOffline: 'Installateur complet hors connexion'
  },
  lexiconPwa: {
    seoTitle: 'Lexicòn Valdauràn — Dictionnaire 9 Langues & Mode Hors Ligne',
    seoDesc:
      'Traduisez 459 mots entre valdauran, français (Europe/Québec), anglais (US/UK/CA), allemand, tchèque et latin romain avec conjugaison et API.',
    eyebrow: 'Institut Nacionàld de la Lengua Valdaurana · Publication de Référence',
    title: 'Lexicòn Valdauràn',
    lead:
      'Studio de traduction bidirectionnelle en neuf langues, compilateur phonétique à six règles depuis le latin romain, analyseur de phrases mot à mot et tables de conjugaison — fonctionnant en ligne comme hors connexion sur le Web, Windows, Mac, iPhone, iPad et Apple Vision Pro.',
    backToLearn: '← Retour à l’Académie',
    offlineReadyBadge: 'Application Web Hors Connexion · 459 Entrées × 9 Langues',
    pwaCardTitle: 'Application Web Installable (Tous Appareils)',
    pwaCardBody:
      'Ajoutez Lexicòn Valdauràn à votre écran d’accueil, votre Dock ou votre bureau en un clic. Une fois ouverte, l’intégralité des 459 entrées, des tables verbales et des règles phonétiques reste accessible même sous un tunnel alpin sans réseau.',
    winCardTitle: 'Lexicòn Valdauràn pour Windows',
    winCardBody:
      'Application de bureau native pour Windows offrant une navigation rapide au clavier, neuf modules linguistiques, la lecture vocale, l’analyse mot à mot et un guide illustré hors connexion.',
    appleCardTitle: 'Lexicòn Valdauràn pour Mac, iPhone, iPad & Apple Vision Pro',
    appleCardBody:
      'Compagnon universel natif SwiftUI conçu pour macOS, iOS, iPadOS et visionOS — présenté clairement comme compagnon d’étude linguistique et littéraire Ocean View Archives (distribution signée prévue dès l’inscription au programme Apple Developer).',
    ovaMetadataNote:
      'Métadonnées littéraires Ocean View Archives : la Republica de Valdaura, Castèld de Pieralta et l’Institut Nacionàld de la Lengua Valdaurana appartiennent à l’univers de fiction du roman The Keys to Pieralta de Michael P. Ragsdale. Toutes les traductions en français (Europe et Québec), anglais (US/UK/CA), allemand, tchèque et latin classique sont d’authentiques références d’étude.'
  }
};
