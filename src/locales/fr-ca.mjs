/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/locales/fr-ca.mjs
 * Property: https://valdaura.raggiesoft.com (Canadian / Québécois French `fr-CA`)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Added at the personal request of Cuont Benedìt Pier de Valbrun in honour of
 *   his lifelong Sherbrooke (Estrie, Québec) family circle and the Royal
 *   Canadian Air Force & Army families at Valdaura Joint NATO Air Base!
 *   Inherits from `fr.mjs` (`FR_FR`) using `FR_FR_TO_FR_CA_SWAPS` (`stationnement`,
 *   `fins de semaine`, `courriel`, `magasinage`, `école secondaire / cégep`)
 *   plus dedicated Québécois / OQLF phrasing overrides below.
 * ============================================================================
 */

import { FR_FR } from './fr.mjs';
import { deriveRegionalLocale, FR_FR_TO_FR_CA_SWAPS } from './registry.mjs';

export const FR_CA = deriveRegionalLocale(FR_FR, FR_FR_TO_FR_CA_SWAPS, {
  meta: {
    countLocaleBadge:
      'L’édition en français canadien (FR-CA — norme québécoise, en hommage aux familles de Sherbrooke et des Forces armées canadiennes) ainsi que les éditions EN-CA et EN-US sont offertes à la demande personnelle de Cuont Benedìt Pier de Valbrun.'
  },
  home: {
    heroLead:
      'Foyer de {population} citoyens au cœur d’une vallée alpine préservée, la Republica de Valdaura conjugue sept siècles de sanctuaire à {castleName} avec des transports électriques nationaux 100 % gratuits, des soins de santé universels, des études universitaires sans droits de scolarité et la première charte européenne d’espaces publics 100 % sans fumée.'
  },
  transit: {
    corridors: [
      undefined,
      undefined,
      {
        badge: 'TPV Regio (R1–R3) & TPV Metrò (M1/M2)',
        heading: 'Trains cadencés de vallée & Metrò automatisé ({tpvDomesticFareEur})',
        body: 'La ligne R1 relie la frontière allemande, Camp-Aurel, {centralStation}, Gara de Pieralta-Vald et Gara de Puorta d’Orient (musée Checkpoint Delta) aux 15 à 30 minutes avec espaces doubles pour fauteuils roulants. Dans la capitale, le Metrò M1 et M2 dessert l’UNV, l’école secondaire internationale et l’Ospitàld Nacionàld aux 3 minutes ({campusCommuteMin} porte-à-porte depuis le château !).'
      },
      {
        badge: 'TPV Autobùs Circuit C1 & Autostrada A1',
        heading: 'Navettes à plancher surbaissé C1 ({routeC1Hours}) contre stationnement incitatif à {remoteParkingEur}',
        body: 'L’autobus C1 assure la correspondance avec chaque train R1 à Gara de Pieralta-Vald (Puorta Principàld aux heures d’ouverture et Castèld Postèrna 365 jours par année de {routeC1Hours}, jusqu’à {routeC1WeekendEnd} les vendredis et samedis soir). L’Autostrada A1 à six voies traverse la vallée avec la halte routière en pont vitré ouverte 24 h/24 Àrea de Servici TPV « Vald-Aurel ».'
      }
    ]
  },
  learn: {
    frenchSidebarTitle: 'D’une rive de l’Atlantique à l’autre : Sherbrooke (fr-CA) au cœur de la Vallée d’Or',
    frenchSidebarBody:
      'Élevé dès l’enfance en français québécois des Cantons-de-l’Est (Sherbrooke) aux côtés d’une famille des Forces armées canadiennes, Cuont Benedìt a tenu à ce que le français canadien (fr-CA, illustré par le Fleurdelisé) figure officiellement aux côtés du français européen (fr-FR) sur tous les portails publics de Valdaure et de {castleName}.'
  }
});
