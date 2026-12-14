/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/data/corpus/corpus-06-health-emergency-and-accessibility.mjs
 * Property: https://valdaura.raggiesoft.com & Lexicòn Valdauràn (All Platforms)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (FOR 100-LEVEL READERS):
 *   Segment 06 of our modular Valdauràn dictionary expansion, adding 78 verified
 *   9-language entries focused on barrier-free universal design, healthcare,
 *   sensory accessibility, emergency assistance, and human well-being:
 *     1. `access`    — Universal Accessibility, Mobility, Vision, Hearing & Sensory Care
 *     2. `access`    — Clinics, Pharmacy, First Aid & Symptoms
 *     3. `civic`     — Mountain Rescue, Public Safety & Emergency Phrases
 *     4. `verbs`     — Caregiving, Healing & Accessibility Verbs
 * ============================================================================
 */

import { entry } from './schema-and-phonetics.mjs';

export const CORPUS_06_ENTRIES = [
  // ==========================================================================
  // 1. UNIVERSAL ACCESSIBILITY, MOBILITY & SENSORY DESIGN (`cat: 'access'`)
  // ==========================================================================
  entry({ id: 'c06-wheelchair-ramp', cat: 'access', va: 'Rampa d’accès', pos: 'n.f.', latin: 'Rampa Accessus', en: 'wheelchair ramp / step-free ramp', de: 'die Rollstuhlrampe', frAll: 'la rampe d’accès', cs: 'bezbariérová rampa', la: 'clivus accessus sine gradibus' }),
  entry({ id: 'c06-handrail', cat: 'access', va: 'Passamàn', pos: 'n.m.', latin: 'Passare + Manus (R6)', enUs: 'handrail / banister', enGb: 'handrail / bannister', enCa: 'handrail / banister', de: 'der Handlauf / das Geländer', frAll: 'la main courante / la rampe', cs: 'madlo / zábradlí', la: 'manubrium / fulcrum manus' }),
  entry({ id: 'c06-tactile-paving', cat: 'access', va: 'Pavimènt tàctild', pos: 'n.m.', latin: 'Pavimentum Tactile (R1 + R2 + R6)', regionalNote: 'Rule 2 fortifies final -le/-l into -ld (Tactile -> tàctild).', en: 'tactile paving / guidance tiles', de: 'das taktile Blindenleitsystem', frAll: 'le pavage podotactile', cs: 'hmatová dlažba / vodicí linie', la: 'pavimentum tactile ducens' }),
  entry({ id: 'c06-braille-plaque', cat: 'access', va: 'Placa en braille', pos: 'n.f.', latin: 'Lamina Tactilis', en: 'Braille signage plaque', de: 'die Brailleschrift-Tafel', frAll: 'la plaque en braille', cs: 'štítek v Braillově písmu', la: 'tabella litteris tactilibus' }),
  entry({ id: 'c06-sign-language', cat: 'access', va: 'Lengua de signes', pos: 'n.f.', latin: 'Lingua Signorum', en: 'sign language', de: 'die Gebärdensprache', frAll: 'la langue des signes', cs: 'znakový jazyk', la: 'lingua gestuum ac signorum' }),
  entry({ id: 'c06-hearing-aid', cat: 'access', va: 'Audiòfon', pos: 'n.m.', latin: 'Audire + Phonum', en: 'hearing aid', de: 'das Hörgerät', fr: 'l’appareil auditif', frCa: 'la prothèse auditive', cs: 'sluchadlo', la: 'instrumentum audiendi' }),
  entry({ id: 'c06-induction-loop', cat: 'access', va: 'Anèld magnètic', pos: 'n.m.', latin: 'Anellus Magneticus (R1 + R2 + R6)', regionalNote: 'Latin Anellus -> Anèld via Rule 2 (-LL- -> -LD).', en: 'hearing induction loop', de: 'die Induktionsschleife', frAll: 'la boucle magnétique', cs: 'indukční smyčka', la: 'anulus magneticus auditorius' }),
  entry({ id: 'c06-white-cane', cat: 'access', va: 'Bastòn blanc', pos: 'n.m.', latin: 'Bastonem Album (R1 + R6)', en: 'white mobility cane', de: 'der weiße Blindenstock', frAll: 'la canne blanche', cs: 'bílá slepecká hůl', la: 'baculum album viatorium' }),
  entry({ id: 'c06-guide-dog', cat: 'access', va: 'Can guia', pos: 'n.m.', latin: 'Canis Dux', en: 'guide dog / service dog', de: 'der Blindenführhund / Assistenzhund', fr: 'le chien guide', frCa: 'le chien-guide / chien d’assistance', cs: 'vodicí pes / asistenční pes', la: 'canis ductor' }),
  entry({ id: 'c06-quiet-room', cat: 'access', va: 'Sala calma', pos: 'n.f.', latin: 'Aula Quieta', en: 'sensory-quiet rest room', de: 'der sensorische Ruheraum', frAll: 'la salle de repos sensoriel', cs: 'klidová senzorická místnost', la: 'cubiculum quietis sensoriae' }),
  entry({ id: 'c06-captioning', cat: 'access', va: 'Sostitolàtge', pos: 'n.m.', latin: 'Subtitulus (R6)', enUs: 'closed captioning / subtitles', enGb: 'subtitles / captioning', enCa: 'closed captioning / subtitles', de: 'die Untertitelung', frAll: 'le sous-titrage', cs: 'skryté titulky', la: 'subscriptio verborum' }),
  entry({ id: 'c06-large-print', cat: 'access', va: 'Lètra grànda', pos: 'n.f.', latin: 'Littera Grandis', en: 'large-print edition', de: 'der Großdruck', frAll: 'les gros caractères', cs: 'velké písmo', la: 'litterae grandiores' }),
  entry({ id: 'c06-high-contrast', cat: 'access', va: 'Contràst aut', pos: 'n.m.', latin: 'altus prospectus (R6)', en: 'high-contrast display', de: 'hoher Kontrast', frAll: 'le contraste élevé', cs: 'vysoký kontrast', la: 'discrimen clarum luminis' }),
  entry({ id: 'c06-automatic-door', cat: 'access', va: 'Puorta automàtica', pos: 'n.f.', latin: 'Porta Automatica (R4)', en: 'automatic sliding door', de: 'die Automatiktür', frAll: 'la porte automatique', cs: 'automatické dveře', la: 'porta sponte patens' }),
  entry({ id: 'c06-low-floor', cat: 'access', va: 'Plancèr bas', pos: 'n.m.', latin: 'Plancarium Bassum (R6)', en: 'step-free low floor (tram/bus)', de: 'der Niederflureinstieg', frAll: 'le plancher surbaissé', cs: 'nízkopodlažní nástup', la: 'tabulatum humile sine gradu' }),
  entry({ id: 'c06-crutch', cat: 'access', va: 'Crossa', pos: 'n.f.', latin: 'Crucia', en: 'forearm crutch', de: 'die Unterarmgehstütze / Krücke', frAll: 'la béquille', cs: 'berle', la: 'fulcrum subalare' }),
  entry({ id: 'c06-walker', cat: 'access', va: 'Caminaduor', pos: 'n.m.', latin: 'Caminator (R4 + R5)', enUs: 'rolling walker / rollator', enGb: 'walking frame / rollator', enCa: 'walker / rollator', de: 'der Rollator / die Gehhilfe', fr: 'le déambulateur', frCa: 'la marchette / le déambulateur', cs: 'chodítko', la: 'sustentaculum ambulandi' }),
  entry({ id: 'c06-eyeglasses', cat: 'access', va: 'Uelhièras', pos: 'n.f.pl.', latin: 'Ocularias (R4)', enUs: 'eyeglasses / glasses', enGb: 'spectacles / glasses', enCa: 'eyeglasses / glasses', de: 'die Brille', frAll: 'les lunettes', cs: 'brýle', la: 'perspicilla ocularia' }),
  entry({ id: 'c06-earplugs', cat: 'access', va: 'Taps d’aurelha', pos: 'n.m.pl.', latin: 'Auricula', en: 'noise-reducing ear defenders', de: 'der Gehörschutz / Ohrstöpsel', frAll: 'les bouchons d’oreilles / casque antibruit', cs: 'chrániče sluchu', la: 'obturamenta aurium' }),
  entry({ id: 'c06-seating-bench', cat: 'access', va: 'Banc de repàus', pos: 'n.m.', latin: 'Bancus Repausare (R6)', en: 'rest bench with armrests', de: 'die Ruhebank mit Armlehnen', frAll: 'le banc de repos avec accoudoirs', cs: 'odpočinková lavička s opěrkami', la: 'subsellium quietis bracchiale' }),

  // ==========================================================================
  // 2. CLINICS, PHARMACY, FIRST AID & SYMPTOMS (`cat: 'access'`)
  // ==========================================================================
  entry({ id: 'c06-clinic', cat: 'access', va: 'Clìnica', pos: 'n.f.', latin: 'Clinica', en: 'medical clinic / health center', de: 'die Klinik / Ambulanz', fr: 'la clinique médicale', frCa: 'la clinique médicale / le CLSC', cs: 'poliklinika / ambulance', la: 'valetudinarium minus' }),
  entry({ id: 'c06-pharmacy', cat: 'access', va: 'Farmàcia', pos: 'n.f.', latin: 'Pharmacia', enUs: 'pharmacy / drugstore', enGb: 'chemist’s / pharmacy', enCa: 'pharmacy / drugstore', de: 'die Apotheke', frAll: 'la pharmacie', cs: 'lékárna', la: 'officina medicamentaria' }),
  entry({ id: 'c06-first-aid-kit', cat: 'access', va: 'Estùig de socuors', pos: 'n.m.', latin: 'Succursus (R4 + R6)', en: 'first-aid kit', de: 'der Erste-Hilfe-Kasten / Verbandkasten', frAll: 'la trousse de premiers soins', cs: 'lékárnička první pomoci', la: 'capsula primi auxilii' }),
  entry({ id: 'c06-bandage', cat: 'access', va: 'Bendàtge', pos: 'n.m.', latin: 'Benda', enUs: 'bandage / adhesive strip', enGb: 'plaster / bandage', enCa: 'bandage', de: 'der Verband / das Pflaster', fr: 'le pansement / bandage', frCa: 'le pansement / diachylon', cs: 'obvaz / náplast', la: 'fascia vulneris' }),
  entry({ id: 'c06-medicine', cat: 'access', va: 'Medicamènt', pos: 'n.m.', latin: 'Medicamentum (R1 + R6)', en: 'medication / medicine', de: 'das Medikament / Arzneimittel', frAll: 'le médicament', cs: 'lék / léčivo', la: 'medicamentum, medicamenti (n.)' }),
  entry({ id: 'c06-prescription', cat: 'access', va: 'Recèita mèdica', pos: 'n.f.', latin: 'Recepta Medica (R3)', regionalNote: 'Latin Recepta -> Recèita (-pt-/-ct- vocalization).', en: 'medical prescription', de: 'das ärztliche Rezept', frAll: 'l’ordonnance médicale', cs: 'lékařský předpis / recept', la: 'praescriptum medici' }),
  entry({ id: 'c06-allergy', cat: 'access', va: 'Allerdzìa', pos: 'n.f.', latin: 'Allergia (R6)', en: 'allergy', de: 'die Allergie', frAll: 'l’allergie', cs: 'alergie', la: 'sensibilitas adversa' }),
  entry({ id: 'c06-fever', cat: 'access', va: 'Fièvra', pos: 'n.f.', latin: 'Febrem (R1 + R4)', en: 'fever', de: 'das Fieber', frAll: 'la fièvre', cs: 'horečka', la: 'febris, febris (f.)' }),
  entry({ id: 'c06-cough', cat: 'access', va: 'Tos', pos: 'n.f.', latin: 'Tussim (R1)', en: 'cough', de: 'der Husten', frAll: 'la toux', cs: 'kašel', la: 'tussis, tussis (f.)' }),
  entry({ id: 'c06-headache', cat: 'access', va: 'Màld de cap', pos: 'n.m.', latin: 'Malum Capitis (R2 + R6)', en: 'headache', de: 'die Kopfschmerzen', frAll: 'le mal de tête', cs: 'bolest hlavy', la: 'dolor capitis' }),
  entry({ id: 'c06-dizziness', cat: 'access', va: 'Vertìdze', pos: 'n.m.', latin: 'Vertiginem (R1)', en: 'dizziness / vertigo', de: 'der Schwindel', frAll: 'le vertige / l’étourdissement', cs: 'závrať', la: 'vertigo, vertiginis (f.)' }),
  entry({ id: 'c06-breath', cat: 'access', va: 'Alèn', pos: 'n.m.', latin: 'Anhelitus (R6)', en: 'breath / breathing', de: 'der Atem', frAll: 'le souffle / la respiration', cs: 'dech / dýchání', la: 'halitus / spiritus' }),
  entry({ id: 'c06-pulse', cat: 'access', va: 'Pols', pos: 'n.m.', latin: 'Pulsus (R1)', en: 'heartbeat / pulse', de: 'der Puls / Herzschlag', frAll: 'le pouls', cs: 'tep / puls', la: 'pulsus venarum' }),
  entry({ id: 'c06-thermometer', cat: 'access', va: 'Termomètre', pos: 'n.m.', latin: 'Thermometrum (R1)', en: 'thermometer', de: 'das Thermometer', frAll: 'le thermomètre', cs: 'teploměr', la: 'thermometrum' }),
  entry({ id: 'c06-herbal-balm', cat: 'access', va: 'Bàlsam alpìn', pos: 'n.m.', latin: 'Balsamum Alpinum (R1 + R6)', en: 'soothing Alpine herbal balm', de: 'der Alpenkräuterbalsam', frAll: 'le baume aux herbes alpines', cs: 'alpský bylinný balzám', la: 'balsamum herbarum Alpinarum' }),
  entry({ id: 'c06-hydration', cat: 'access', va: 'Idrataciòn', pos: 'n.f.', latin: 'Hydratio (R6)', en: 'drinking water & hydration', de: 'die Flüssigkeitszufuhr', frAll: 'l’hydratation', cs: 'hydratace / pitný režim', la: 'potio aquae salubris' }),
  entry({ id: 'c06-blanket-warm', cat: 'access', va: 'Flassàda tèbia', pos: 'n.f.', latin: 'Tepida', en: 'warm wool blanket', de: 'die warme Wolldecke', fr: 'la couverture chaude', frCa: 'la couverte de laine chaude', cs: 'teplá vlněná přikrývka', la: 'lodix lanea tepida' }),
  entry({ id: 'c06-ambulance', cat: 'access', va: 'Ambulància', pos: 'n.f.', latin: 'Ambulantia', en: 'ambulance', de: 'der Krankenwagen / Rettungswagen', frAll: 'l’ambulance', cs: 'sanitka', la: 'vehiculum medicum' }),
  entry({ id: 'c06-defibrillator', cat: 'access', va: 'Desfibrilladuor', pos: 'n.m.', latin: 'Defibrillator (R4 + R5)', en: 'automated defibrillator (AED)', de: 'der Defibrillator', frAll: 'le défibrillateur', cs: 'automatizovaný defibrilátor', la: 'instrumentum cordis excitandi' }),
  entry({ id: 'c06-stretcher', cat: 'access', va: 'Civièra', pos: 'n.f.', latin: 'Cibaria (R4)', en: 'rescue stretcher', de: 'die Krankentrage', frAll: 'la civière / le brancard', cs: 'nosítka', la: 'lectica medica' }),

  // ==========================================================================
  // 3. MOUNTAIN RESCUE, PUBLIC SAFETY & WELL-BEING (`cat: 'civic'`)
  // ==========================================================================
  entry({ id: 'c06-mountain-rescue', cat: 'civic', va: 'Socuors alpìn', pos: 'n.m.', latin: 'Succursus Alpinus (R4 + R6)', en: 'Alpine mountain rescue service', de: 'die Bergwacht / Bergrettung', frAll: 'le secours en montagne', cs: 'horská služba', la: 'cohors auxilii montani' }),
  entry({ id: 'c06-shelter-hut', cat: 'civic', va: 'Refùdzi de montanha', pos: 'n.m.', latin: 'Refugium Montanum (R1)', en: 'mountain refuge hut', de: 'die Schutzhütte / Berghütte', frAll: 'le refuge de montagne', cs: 'horská chata / útulna', la: 'perfugium montanum' }),
  entry({ id: 'c06-emergency-bell', cat: 'civic', va: 'Campàna d’avìs', pos: 'n.f.', latin: 'Campana Admonitus (R6)', en: 'pass warning & shelter bell', de: 'die Pass-Schutzglocke', frAll: 'la cloche d’alerte du col', cs: 'výstražný průsmykový zvon', la: 'campana monitionis saltus' }),
  entry({ id: 'c06-fire-brigade', cat: 'civic', va: 'Còs de pompièrs', pos: 'n.m.', latin: 'Corpus (R4 + R6)', enUs: 'fire department', enGb: 'fire brigade', enCa: 'fire department', de: 'die Feuerwehr', fr: 'les sapeurs-pompiers', frCa: 'le service d’incendie / les pompiers', cs: 'hasičský sbor', la: 'cohors vigilum' }),
  entry({ id: 'c06-lifebuoy', cat: 'civic', va: 'Bòia de salvamènt', pos: 'n.f.', latin: 'Salvamentum (R1 + R6)', en: 'riverbank rescue ring', de: 'der Rettungsring', frAll: 'la bouée de sauvetage', cs: 'záchranný kruh', la: 'corona salutis nautica' }),
  entry({ id: 'c06-reflective-vest', cat: 'civic', va: 'Dzilèt reflectuor', pos: 'n.m.', latin: 'Reflector (R4 + R6)', enUs: 'high-visibility safety vest', enGb: 'high-visibility waistcoat / hi-vis jacket', enCa: 'high-visibility safety vest', de: 'die Warnweste', fr: 'le gilet haute visibilité', frCa: 'le dossard de sécurité', cs: 'reflexní vesta', la: 'vestis lucem repercutiens' }),
  entry({ id: 'c06-lantern-beacon', cat: 'civic', va: 'Fàr de senhàld', pos: 'n.m.', latin: 'Pharus Signalis (R1 + R2 + R6)', en: 'beacon lantern', de: 'das Leuchtfeuer / Signallicht', frAll: 'le fanal de signalisation', cs: 'signální maják', la: 'pharus signi' }),
  entry({ id: 'c06-safe-harbor', cat: 'civic', va: 'Puort segùr', pos: 'n.m.', latin: 'Portus Securus (R1 + R4 + R5 + R6)', enUs: 'safe harbor / haven', enGb: 'safe harbour / haven', enCa: 'safe harbour / haven', de: 'der sichere Hafen / Zufluchtsort', frAll: 'le port sûr / havre', cs: 'bezpečný přístav / útočiště', la: 'portus tutus' }),
  entry({ id: 'c06-serenity', cat: 'civic', va: 'Serenitàld', pos: 'n.f.', latin: 'Serenitas (R2 + R6)', en: 'serenity / peace of mind', de: 'die Gelassenheit / Ruhe', frAll: 'la sérénité', cs: 'duševní klid', la: 'serenitas animi' }),
  entry({ id: 'c06-relief', cat: 'civic', va: 'Alledzamènt', pos: 'n.m.', latin: 'Alleviamentum (R1 + R6)', en: 'comfort / relief', de: 'die Erleichterung / Linderung', frAll: 'le soulagement', cs: 'úleva', la: 'levamentum' }),
  entry({ id: 'c06-empathy', cat: 'civic', va: 'Empatìa', pos: 'n.f.', latin: 'Empathia (R6)', en: 'empathy / understanding', de: 'das Mitgefühl / die Empathie', frAll: 'l’empathie', cs: 'empatie / soucit', la: 'humanitas / consensio animi' }),
  entry({ id: 'c06-trust', cat: 'civic', va: 'Fisança', pos: 'n.f.', latin: 'Fidantia', en: 'mutual trust', de: 'das Vertrauen', frAll: 'la confiance mutuelle', cs: 'vzájemná důvěra', la: 'fiducia mutua' }),
  entry({ id: 'c06-inclusion', cat: 'civic', va: 'Inclusiòn', pos: 'n.f.', latin: 'Inclusio (R6)', en: 'universal inclusion', de: 'die Inklusion / Teilhabe', frAll: 'l’inclusion universelle', cs: 'začlenění / inkluze', la: 'communio omnium' }),
  entry({ id: 'c06-autonomy', cat: 'civic', va: 'Autonomìa', pos: 'n.f.', latin: 'Autonomia (R6)', en: 'personal independence / autonomy', de: 'die Selbstständigkeit / Autonomie', frAll: 'l’autonomie personnelle', cs: 'samostatnost / autonomie', la: 'libertas sui iuris' }),
  entry({ id: 'c06-stewardship', cat: 'civic', va: 'Custòdia', pos: 'n.f.', latin: 'Custodia', en: 'careful stewardship', de: 'die treue Obhut / Bewahrung', frAll: 'l’intendance / la garde', cs: 'pečlivá správa', la: 'custodia fidelis' }),
  entry({ id: 'c06-solidarity', cat: 'civic', va: 'Solidaritàld', pos: 'n.f.', latin: 'Solidaritas (R2 + R6)', en: 'community solidarity', de: 'die Solidarität / der Zusammenhalt', frAll: 'la solidarité', cs: 'solidarita / sounáležitost', la: 'concordia civilis' }),
  entry({ id: 'c06-volunteer', cat: 'family', va: 'Volontàri / Volontària', pos: 'n.', latin: 'Voluntarius (R1)', en: 'community volunteer', de: 'der Freiwillige / Ehrenamtliche', fr: 'le bénévole', frCa: 'le bénévole / la bénévole', cs: 'dobrovolník / dobrovolnice', la: 'adiutor voluntarius' }),
  entry({ id: 'c06-optician', cat: 'family', va: 'Òptic / Òptica', pos: 'n.', latin: 'Opticus (R1)', en: 'optician', de: 'der Augenoptiker', frAll: 'l’opticien / l’opticienne', cs: 'optik / optička', la: 'artifex perspicillorum' }),
  entry({ id: 'c06-therapist', cat: 'family', va: 'Fisioterapèuta', pos: 'n.', latin: 'Therapeuta', enUs: 'physical therapist', enGb: 'physiotherapist', enCa: 'physiotherapist', de: 'der Physiotherapeut', fr: 'le kinésithérapeute', frCa: 'le physiothérapeute', cs: 'fyzioterapeut', la: 'medicus exercitationis corporis' }),
  entry({ id: 'c06-interpreter-sign', cat: 'family', va: 'Interprèt de signes', pos: 'n.', latin: 'Interpres Signorum (R6)', en: 'sign-language interpreter', de: 'der Gebärdensprachdolmetscher', frAll: 'l’interprète en langue des signes', cs: 'tlumočník znakového jazyka', la: 'interpres gestuum' }),

  // ==========================================================================
  // 4. CAREGIVING, HEALING & ACCESSIBILITY VERBS (`cat: 'verbs'`)
  // ==========================================================================
  entry({ id: 'c06-v-heal', cat: 'verbs', va: 'Guarìr', pos: 'v.', latin: 'Guarire (R6)', en: 'to heal / to recover', de: 'heilen / genesen', frAll: 'guérir', cs: 'uzdravit se / léčit', la: 'sanare / convalescere' }),
  entry({ id: 'c06-v-care-for', cat: 'verbs', va: 'Cuidàr', pos: 'v.', latin: 'Cogitare (R5 + R6)', en: 'to care for / to look after', de: 'pflegen / umsorgen', frAll: 'soigner / prendre soin de', cs: 'pečovat / starat se', la: 'curare / tueri' }),
  entry({ id: 'c06-v-rest', cat: 'verbs', va: 'Repausàr', pos: 'v.', latin: 'Repausare (R6)', en: 'to rest / to pause', de: 'ausruhen / rasten', frAll: 'se reposer', cs: 'odpočívat', la: 'quiescere' }),
  entry({ id: 'c06-v-breathe', cat: 'verbs', va: 'Respiràr', pos: 'v.', latin: 'Respirare (R6)', en: 'to breathe calmly', de: 'ruhig atmen', frAll: 'respirer', cs: 'dýchat', la: 'spirare / respirare' }),
  entry({ id: 'c06-v-accompany', cat: 'verbs', va: 'Acompanhàr', pos: 'v.', latin: 'Accompaniare (R6)', en: 'to accompany / to walk beside', de: 'begleiten', frAll: 'accompagner', cs: 'doprovázet', la: 'comitari' }),
  entry({ id: 'c06-v-guide', cat: 'verbs', va: 'Guiàr', pos: 'v.', latin: 'Guidare (R6)', en: 'to guide safely', de: 'führen / leiten', frAll: 'guider', cs: 'vést / provázet', la: 'ducere / dirigere' }),
  entry({ id: 'c06-v-support', cat: 'verbs', va: 'Sostenìr', pos: 'v.', latin: 'Sustinere (R6)', en: 'to support / to uphold', de: 'stützen / unterstützen', frAll: 'soutenir', cs: 'podpírat / podporovat', la: 'sustinere / fulcire' }),
  entry({ id: 'c06-v-protect', cat: 'verbs', va: 'Protedzìr', pos: 'v.', latin: 'Protegere (R6)', en: 'to protect / to shelter', de: 'schützen / behüten', frAll: 'protéger', cs: 'chránit', la: 'protegere / defendere' }),
  entry({ id: 'c06-v-rescue', cat: 'verbs', va: 'Socòrrer', pos: 'v.', latin: 'Succurrere', en: 'to rescue / to assist', de: 'retten / zu Hilfe eilen', frAll: 'secourir', cs: 'zachránit / přispěchat na pomoc', la: 'succurrere / servare' }),
  entry({ id: 'c06-v-adapt', cat: 'verbs', va: 'Adaptàr', pos: 'v.', latin: 'Adaptare (R6)', en: 'to adapt for accessibility', de: 'barrierefrei anpassen', frAll: 'adapter', cs: 'přizpůsobit', la: 'aptare / accommodare' }),
  entry({ id: 'c06-v-reassure', cat: 'verbs', va: 'Assossegàr', pos: 'v.', latin: 'Assecurare (R6)', en: 'to reassure / to calm', de: 'beruhigen / ermutigen', frAll: 'rassurer / apaiser', cs: 'uklidnit / povzbudit', la: 'placare / confirmare' }),
  entry({ id: 'c06-v-recover-strength', cat: 'verbs', va: 'Refàr-se', pos: 'v.', latin: 'Refacere', en: 'to regain strength', de: 'wieder zu Kräften kommen', frAll: 'se remettre / reprendre des forces', cs: 'zotavit se', la: 'vires reficere' }),
  entry({ id: 'c06-v-whisper', cat: 'verbs', va: 'Xiuxiuejàr', pos: 'v.', latin: 'Susurrare (R6)', en: 'to speak softly / to whisper', de: 'leise sprechen / flüstern', frAll: 'chuchoter / parler doucement', cs: 'šeptat / mluvit tiše', la: 'susurrare' }),
  entry({ id: 'c06-v-notice', cat: 'verbs', va: 'Remarcàr', pos: 'v.', latin: 'Remarcare (R6)', en: 'to notice / to observe', de: 'bemerken / wahrnehmen', frAll: 'remarquer / observer', cs: 'všimnout si', la: 'animadvertere' }),
  entry({ id: 'c06-adj-accessible', cat: 'adjectives', va: 'Accessìble', pos: 'adj.', latin: 'Accessibilis (R1)', en: 'step-free / accessible to all', de: 'barrierefrei / zugänglich', frAll: 'accessible à tous', cs: 'bezbariérový / přístupný', la: 'omnibus patens' }),
  entry({ id: 'c06-adj-gentle', cat: 'adjectives', va: 'Suàu', pos: 'adj.', latin: 'Suavis (R1 + R6)', en: 'gentle / soft-spoken', de: 'sanft / behutsam', frAll: 'doux / paisible', cs: 'jemný / mírný', la: 'suavis, suave' }),
  entry({ id: 'c06-adj-healthy', cat: 'adjectives', va: 'Saludàble', pos: 'adj.', latin: 'Salutabilis (R1 + R5)', en: 'healthy / wholesome', de: 'gesund / heilsam', frAll: 'sain / salubre', cs: 'zdravý', la: 'saluber, salubris' }),
  entry({ id: 'c06-adj-attentive', cat: 'adjectives', va: 'Atènt', pos: 'adj.', latin: 'Attentus (R1 + R6)', en: 'attentive / mindful', de: 'aufmerksam / achtsam', frAll: 'attentif / bienveillant', cs: 'pozorný / ohleduplný', la: 'attentus, attenta, attentum' })
];
