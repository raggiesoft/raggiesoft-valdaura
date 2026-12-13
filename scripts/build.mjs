#!/usr/bin/env node
/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: scripts/build.mjs
 * Property: https://valdaura.raggiesoft.com (Republica de Valdaura Civic Portal)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (HOW THIS MULTILINGUAL STATIC COMPILER WORKS):
 *   This zero-dependency Node.js script compiles `valdaura.raggiesoft.com`
 *   into lightning-fast, pre-rendered HTML5 files inside `./dist/`.
 *
 *   1. Option 1 Native Landing + Clean English Root OpenGraph + `/x-valdauran`:
 *      - Visiting bare `/`, `/history`, `/government`, `/transit`, or `/learn`
 *        opens `<body>` in **100% Native `Valdauràn`** (`<html lang="x-valdauran"
 *        translate="no" class="notranslate">`) with a prominent one-click
 *        browser-matched flag switch banner—while `<head>` on those bare root
 *        URLs serves **readable English OpenGraph & Twitter share cards**!
 *      - Visiting `/x-valdauran` (or `/x-valdauran/...`) serves **100% Native
 *        `Valdauràn` in BOTH `<body>` AND `<head>` OpenGraph cards** so links
 *        can be shared in the native language as well!
 *      - Visiting `/en-gb`, `/en-us`, `/en-ca`, `/de`, `/fr`, or `/fr-ca`
 *        serves full localized `<body>` and localized `<head>` social cards!
 *
 *   2. Five Automatic Build-Time Safety Gates:
 *      - Gate A: 100% translation key parity across all 7 locales.
 *      - Gate B: 6-rule Valdauràn diacritic & sound-law linter.
 *      - Gate C: Zero unresolved `{FACTS}` placeholders.
 *      - Gate D: Consumer-friendly language check (zero tech jargon) &
 *        permanent zero-sparkle / AI-glyph gate.
 *      - Gate E: `<title>` (`<= 60` chars) & `<meta name="description">`
 *        (`<= 155` chars) + single-hamburger `#header-navigation-panel` check.
 * ============================================================================
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { FACTS, IMAGES, ORIGINS } from '../src/data/facts.mjs';
import {
  COMPILER_RULES,
  PHRASEBOOK_ENTRIES,
  VALDAURAN_LEXICON,
  validateValdauranStrings
} from '../src/data/valdauran-compiler.mjs';
import {
  CURRENCY_CONVERTER_UI,
  ESCUD_BANKNOTES,
  GAZETTE_STATUTES,
  GAZETTE_UI,
  TPV_PLANNER_UI,
  TPV_STATIONS
} from '../src/data/civic-exhibits.mjs';
import {
  DICTIONARY_UI_TEXT,
  LEARNER_DICTIONARY_ENTRIES,
  LEARNER_SOURCE_LANGUAGES,
  VALDAURAN_QUIZ_ITEMS
} from '../src/data/learner-dictionary.mjs';
import {
  FLAG_SVGS,
  flattenLocaleTree,
  LOCALE_DEFINITIONS,
  LOCALES_BY_CODE
} from '../src/locales/index.mjs';

// ----------------------------------------------------------------------------
// 1. WORKSPACE PATHS & SHARED RAGGIESOFT ECOSYSTEM CONSTANTS
// ----------------------------------------------------------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const srcRoot = path.join(projectRoot, 'src');
const distRoot = path.join(projectRoot, 'dist');
const localAssetsRoot = path.resolve(projectRoot, '../../../raggiesoft-assets');

const SITE_ORIGIN = ORIGINS.valdaura;
const CDN_ORIGIN = ORIGINS.assets;
const INDEXNOW_KEY = '726167676965736f6674696e6465786e';
const NETWORK_ASSET_VERSION = '20261212';
const GA_MEASUREMENT_ID = 'G-P9RG9JVYB6';
const BUILD_ISO_DATE = new Date().toISOString().slice(0, 10);

// Automated Consumer-Jargon & Permanent Zero-Sparkle Guardrails
const BANNED_CONSUMER_JARGON_REGEX =
  /\b(?:AMD64|ARM64|x86_64|Inno\s+Setup|WebVTT|HUMAN_VERIFIED|Named\s+Pipes|Zero-Database|Flat-File|WCAG|Section\s+508|localStorage|prefers-color-scheme|Choose\s+Your\s+Own\s+Adventure|CYOA)\b|\.vtt\b/i;

const BANNED_SPARKLE_REGEX =
  /(?:\bph-(?:sparkles?|magic-wand)\b|\bfa-(?:[a-z0-9-]+-)?sparkles?\b|\bfa-stars\b|\bbi-stars\b|\blucide-sparkles?\b|\u2728)/u;

// ----------------------------------------------------------------------------
// 2. HTML ESCAPING, `{FACTS}` INTERPOLATION, & META LENGTH CLAMPING
// ----------------------------------------------------------------------------
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clampMetaText(raw, maxLen) {
  const clean = String(raw ?? '').replace(/\s+/g, ' ').trim();
  if (escapeHtml(clean).length <= maxLen) {
    return clean;
  }
  let target = maxLen - 1;
  while (target > 10) {
    const sliced = clean.slice(0, target);
    const lastSpace = sliced.lastIndexOf(' ');
    const base = lastSpace > Math.floor(target * 0.55) ? sliced.slice(0, lastSpace) : sliced;
    const candidate = `${base.replace(/[.,;:—–-\s]+$/, '')}…`;
    if (escapeHtml(candidate).length <= maxLen) {
      return candidate;
    }
    target -= 3;
  }
  return clean.slice(0, maxLen - 1) + '…';
}

/**
 * Recursively substitutes `{factName}` placeholders in a locale dictionary and
 * throws immediately if an unknown placeholder is encountered.
 */
function interpolateFacts(node, contextPath = 'root') {
  if (typeof node === 'string') {
    return node.replace(/\{([a-zA-Z0-9_]+)\}/g, (full, key) => {
      if (!(key in FACTS)) {
        throw new Error(`Unresolved placeholder "${full}" at ${contextPath}`);
      }
      return FACTS[key];
    });
  }
  if (Array.isArray(node)) {
    return node.map((item, idx) => interpolateFacts(item, `${contextPath}[${idx}]`));
  }
  if (typeof node === 'object' && node !== null) {
    const out = {};
    for (const [k, v] of Object.entries(node)) {
      out[k] = interpolateFacts(v, `${contextPath}.${k}`);
    }
    return out;
  }
  return node;
}

/**
 * Formats an inner route path (e.g. `'/'` or `'/history'`) for a specific locale
 * prefix (e.g. `''` for bare root, `'/en-gb'`, `'/x-valdauran'`, `'/fr-ca'`).
 */
function buildLocalizedHref(urlPrefix, routeSlug) {
  if (!urlPrefix) {
    return routeSlug === '/' ? '/' : routeSlug;
  }
  return routeSlug === '/' ? urlPrefix : `${urlPrefix}${routeSlug}`;
}

/**
 * Helper mapping any of our 7 locales onto the closest base dictionary column
 * (`x-valdauran`, `en`, `de`, `fr`) used in `VALDAURAN_LEXICON` & `PHRASEBOOK_ENTRIES`.
 */
function resolveLexiconLangKey(localeCode) {
  if (localeCode === 'la') return 'la';
  if (localeCode === 'de') return 'de';
  if (localeCode === 'fr' || localeCode === 'fr-ca') return 'fr';
  return 'en';
}

function resolveRuleLangKey(localeCode) {
  if (localeCode === 'x-valdauran') return 'x-valdauran';
  if (localeCode === 'la') return 'la';
  if (localeCode === 'de') return 'de';
  if (localeCode === 'fr' || localeCode === 'fr-ca') return 'fr';
  return 'en-gb';
}

// ----------------------------------------------------------------------------
// 3. PAGE CONTENT RENDERERS (`/`, `/history`, `/government`, `/transit`, `/learn`)
// ----------------------------------------------------------------------------
function renderHomePage(t, urlPrefix) {
  const statsHtml = t.home.stats
    .map(
      (s) => `
        <article class="stat-card">
          <span class="stat-label">${escapeHtml(s.label)}</span>
          <strong class="stat-value">${escapeHtml(s.value)}</strong>
          <p class="stat-detail">${escapeHtml(s.detail)}</p>
        </article>`
    )
    .join('');

  const pillarsHtml = t.home.pillars
    .map(
      (p) => `
        <article class="civic-card">
          <div class="civic-card-body">
            <h3 class="civic-card-title">${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.body)}</p>
            <div class="cta-row" style="margin-top:auto;padding-top:0.5rem;">
              <a class="btn-surface" href="${escapeHtml(buildLocalizedHref(urlPrefix, p.href))}">${escapeHtml(p.linkText)}</a>
            </div>
          </div>
        </article>`
    )
    .join('');

  return `
    <section class="hero-civic" aria-labelledby="hero-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.home.eyebrow)}</span>
        <h1 id="hero-heading" class="hero-title">${escapeHtml(t.home.heroTitle)}</h1>
        <p class="hero-lead">${escapeHtml(t.home.heroLead)}</p>
        <div class="cta-row">
          <a class="btn-gold" href="${escapeHtml(buildLocalizedHref(urlPrefix, '/history'))}">${escapeHtml(t.home.ctaExploreHistory)}</a>
          <a class="btn-outline-light" href="${escapeHtml(buildLocalizedHref(urlPrefix, '/learn'))}">${escapeHtml(t.home.ctaLearnLanguage)}</a>
          <a class="btn-outline-light" href="${escapeHtml(ORIGINS.pieralta)}">${escapeHtml(t.home.ctaCastlePortal)}</a>
        </div>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.puontAurelCentral)}" width="1200" height="675" fetchpriority="high" alt="${escapeHtml(FACTS.centralStation)} — ${escapeHtml(t.meta.siteName)}" />
        <figcaption>${escapeHtml(FACTS.centralStation)} — EuroBahn EX, BohemiaRail ER &amp; 100% Fare-Free TPV Metrò M1/M2.</figcaption>
      </figure>
    </section>

    <section class="section-block" aria-labelledby="stats-heading">
      <div class="section-header">
        <h2 id="stats-heading" class="section-title">${escapeHtml(t.home.statsTitle)}</h2>
      </div>
      <div class="stats-grid">
        ${statsHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="pillars-heading">
      <div class="section-header">
        <h2 id="pillars-heading" class="section-title">${escapeHtml(t.home.pillarsTitle)}</h2>
      </div>
      <div class="cards-grid-2">
        ${pillarsHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="novel-companion-heading">
      <div class="book-companion-panel">
        <a href="${escapeHtml(ORIGINS.books)}/pieralta">
          <img class="book-cover-thumb" src="${escapeHtml(IMAGES.bookCover2x3)}" width="848" height="1264" loading="lazy" alt="The Keys to Pieralta — A Novel by Michael Ragsdale" />
        </a>
        <div>
          <span class="section-kicker">Ocean View Archives · Companion Novel &amp; Tourist Sanctuary</span>
          <h2 id="novel-companion-heading" class="section-title" style="margin-bottom:0.4rem;">The Keys to Pieralta</h2>
          <p style="color:var(--ink-secondary);margin:0 0 1rem;">${escapeHtml(t.meta.footerSummary)}</p>
          <div class="cta-row">
            <a class="btn-azure" href="${escapeHtml(ORIGINS.pieralta)}">${escapeHtml(t.nav.castleCta)}</a>
            <a class="btn-surface" href="${escapeHtml(ORIGINS.books)}/pieralta">${escapeHtml(t.nav.bookCta)}</a>
          </div>
        </div>
      </div>
    </section>`;
}

function renderHistoryPage(t, localeCode = 'en-gb') {
  const convUi = CURRENCY_CONVERTER_UI[localeCode] || CURRENCY_CONVERTER_UI['en-gb'];
  const banknotesHtml = ESCUD_BANKNOTES.map(
    (b) => `
      <article class="banknote-card">
        <div class="banknote-top">
          <strong class="banknote-denom">${escapeHtml(b.denom)}</strong>
          <span class="banknote-parity">≈ ${escapeHtml(b.euroEquiv)}</span>
        </div>
        <p class="banknote-motif-va" lang="x-valdauran" translate="no">${escapeHtml(b.motifValdauran)}</p>
        <p class="banknote-motif-loc">${escapeHtml(b.motifs[localeCode] || b.motifs['en-gb'])}</p>
      </article>`
  ).join('');

  const erasHtml = t.history.eras
    .map(
      (era) => `
        <article class="civic-card">
          <div class="civic-card-body">
            <span class="section-kicker">${escapeHtml(era.period)}</span>
            <h3 class="civic-card-title">${escapeHtml(era.heading)}</h3>
            <p>${escapeHtml(era.body)}</p>
          </div>
        </article>`
    )
    .join('');

  const currenciesHtml = t.history.currencies
    .map(
      (c) => `
        <article class="civic-card">
          <div class="civic-card-body">
            <div style="display:flex;align-items:center;gap:0.85rem;">
              <span class="currency-symbol-badge" aria-label="${escapeHtml(c.symbolLabel)}">${escapeHtml(c.symbol)}</span>
              <div>
                <span class="section-kicker" style="margin-bottom:0.1rem;">${escapeHtml(c.era)}</span>
                <h3 class="civic-card-title" style="font-size:1.1rem;">${escapeHtml(c.name)}</h3>
              </div>
            </div>
            <p>${escapeHtml(c.notes)}</p>
          </div>
        </article>`
    )
    .join('');

  return `
    <section class="hero-civic" aria-labelledby="history-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.history.eyebrow)}</span>
        <h1 id="history-heading" class="hero-title">${escapeHtml(t.history.title)}</h1>
        <p class="hero-lead">${escapeHtml(t.history.lead)}</p>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.memorialLanterns)}" width="1200" height="675" fetchpriority="high" alt="El Memoriàld de las Lanternas Scuras — ${escapeHtml(FACTS.castleName)}" />
        <figcaption>El Memoriàld de las Lanternas Scuras (${escapeHtml(FACTS.martyrLanternCount)} darkened bronze lanterns, ${escapeHtml(FACTS.revolutionYear)}).</figcaption>
      </figure>
    </section>

    <div class="civic-callout" role="note">
      <p style="margin:0;color:var(--ink-secondary);font-size:0.92rem;"><strong>${escapeHtml(t.history.framingNote)}</strong></p>
    </div>

    <section class="section-block" aria-labelledby="eras-heading">
      <div class="section-header">
        <h2 id="eras-heading" class="section-title">${escapeHtml(t.history.erasTitle)}</h2>
      </div>
      <div class="cards-grid-2">
        ${erasHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="checkpoint-visual-heading">
      <div class="cards-grid-2">
        <figure class="civic-card" style="margin:0;">
          <img src="${escapeHtml(IMAGES.checkpoint1988)}" width="1200" height="675" loading="lazy" alt="Checkpoint Delta (Puorta d'Orient / Brod nad Lesy) — Late 1980s Cold War Watch" />
          <figcaption class="civic-card-body">
            <span class="section-kicker">1948–1989 · Cold War Watch</span>
            <strong id="checkpoint-visual-heading" class="civic-card-title">Checkpoint Delta (Puorta d’Orient)</strong>
          </figcaption>
        </figure>
        <figure class="civic-card" style="margin:0;">
          <img src="${escapeHtml(IMAGES.checkpoint2003)}" width="1200" height="675" loading="lazy" alt="Checkpoint Delta 2003 Preserved Border Memorial Museum" />
          <figcaption class="civic-card-body">
            <span class="section-kicker">2003 · Preserved Civic Memorial</span>
            <strong class="civic-card-title"><a href="${escapeHtml(ORIGINS.pieralta)}/checkpoint-delta">Checkpoint Delta Museum &amp; Preserve</a></strong>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="section-block" aria-labelledby="currency-heading">
      <div class="section-header">
        <h2 id="currency-heading" class="section-title">${escapeHtml(t.history.currencyTitle)}</h2>
        <p class="section-lead">${escapeHtml(t.history.currencyLead)}</p>
      </div>
      <div class="cards-grid-2">
        ${currenciesHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="converter-heading">
      <div class="compiler-sandbox" data-currency-converter>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.4rem;">
          <span class="section-kicker" style="margin:0;">${escapeHtml(convUi.badge)}</span>
          <span class="exhibit-stamp">${escapeHtml(convUi.exhibitStamp)}</span>
        </div>
        <h2 id="converter-heading" class="section-title" style="margin-bottom:0.35rem;">${escapeHtml(convUi.title)}</h2>
        <p class="section-lead" style="margin-bottom:1.1rem;">${escapeHtml(convUi.lead)}</p>

        <div class="compiler-form-row">
          <div class="compiler-field">
            <label for="currency-amount-input">${escapeHtml(convUi.amountLabel)}</label>
            <input id="currency-amount-input" class="compiler-input" type="number" min="0" step="0.01" value="50" />
          </div>
          <div class="compiler-field">
            <label for="currency-unit-select">${escapeHtml(convUi.unitLabel)}</label>
            <select id="currency-unit-select" class="compiler-input">
              <option value="esc" selected>${escapeHtml(convUi.unitEsc)}</option>
              <option value="eur">${escapeHtml(convUi.unitEur)}</option>
              <option value="scrip">${escapeHtml(convUi.unitScrip)}</option>
            </select>
          </div>
        </div>

        <div class="stats-grid" aria-live="polite" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-bottom:1rem;">
          <div class="stat-card">
            <span class="stat-label">${escapeHtml(convUi.outEurLabel)}</span>
            <strong id="currency-out-eur" class="stat-value">€25.56</strong>
          </div>
          <div class="stat-card">
            <span class="stat-label">${escapeHtml(convUi.outEscLabel)}</span>
            <strong id="currency-out-esc" class="stat-value">₠50.00</strong>
          </div>
          <div class="stat-card">
            <span class="stat-label">${escapeHtml(convUi.outDemLabel)}</span>
            <strong id="currency-out-dem" class="stat-value">50.00 DEM</strong>
          </div>
        </div>

        <div id="currency-scrip-alert" class="civic-callout is-crimson hidden" data-scrip-msg="${escapeHtml(convUi.scripWarning)}" style="margin-bottom:1.1rem;">
          <p style="margin:0;font-weight:700;color:var(--ink-primary);">${escapeHtml(convUi.scripWarning)}</p>
        </div>

        <h3 class="civic-card-title" style="font-size:1.1rem;margin:1.15rem 0 0.75rem;">${escapeHtml(convUi.banknotesTitle)}</h3>
        <div class="banknotes-grid">
          ${banknotesHtml}
        </div>
      </div>
    </section>`;
}

function renderGovernmentPage(t, localeCode = 'en-gb') {
  const gazUi = GAZETTE_UI[localeCode] || GAZETTE_UI['en-gb'];
  const gazetteHtml = GAZETTE_STATUTES.map(
    (st) => `
      <article class="gazette-card">
        <div class="gazette-card-meta">
          <span class="led-headcode">${escapeHtml(st.citation)} · ${escapeHtml(st.year)}</span>
          <span class="exhibit-stamp">${escapeHtml(gazUi.stamp)}</span>
        </div>
        <h3 class="civic-card-title">${escapeHtml(st.valdauranTitle)}</h3>
        <div class="gazette-parallel-grid">
          <div class="gazette-col is-origin" lang="x-valdauran" translate="no">
            <span class="stat-label">Valdauràn (Originàld)</span>
            <p>${escapeHtml(st.valdauranClause)}</p>
          </div>
          <div class="gazette-col">
            <span class="stat-label">${escapeHtml(localeCode === 'x-valdauran' ? 'Nòta d’Archìu' : localeCode.toUpperCase())}</span>
            <p>${escapeHtml(st.translations[localeCode] || st.translations['en-gb'])}</p>
          </div>
        </div>
      </article>`
  ).join('');
  const branchesHtml = t.government.branches
    .map(
      (b) => `
        <article class="civic-card">
          <div class="civic-card-body">
            <h3 class="civic-card-title">${escapeHtml(b.name)}</h3>
            <p>${escapeHtml(b.role)}</p>
          </div>
        </article>`
    )
    .join('');

  const servicesHtml = t.government.services
    .map(
      (s) => `
        <article class="civic-card">
          <div class="civic-card-body">
            <h3 class="civic-card-title">${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.body)}</p>
          </div>
        </article>`
    )
    .join('');

  return `
    <section class="hero-civic" aria-labelledby="gov-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.government.eyebrow)}</span>
        <h1 id="gov-heading" class="hero-title">${escapeHtml(t.government.title)}</h1>
        <p class="hero-lead">${escapeHtml(t.government.lead)}</p>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.casteldAerial)}" width="1200" height="675" fetchpriority="high" alt="${escapeHtml(FACTS.castleName)} — Sanctuary Fortress of Casa de Valbrun" />
        <figcaption>${escapeHtml(FACTS.castleName)} — 100% private allodial sanctuary seat of ${escapeHtml(FACTS.countFullTitle)}.</figcaption>
      </figure>
    </section>

    <section class="section-block" aria-labelledby="branches-heading">
      <div class="section-header">
        <h2 id="branches-heading" class="section-title">${escapeHtml(t.government.branchesTitle)}</h2>
      </div>
      <div class="cards-grid-3">
        ${branchesHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="article7-heading">
      <div class="civic-callout is-crimson">
        <h2 id="article7-heading" class="section-title" style="font-size:1.45rem;">${escapeHtml(t.government.article7Title)}</h2>
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(t.government.article7Body)}</p>
      </div>

      <div class="civic-callout">
        <div style="display:flex;align-items:center;gap:0.9rem;margin-bottom:0.65rem;flex-wrap:wrap;">
          <img src="${escapeHtml(IMAGES.pieraltaShieldSvg)}" width="44" height="52" alt="" aria-hidden="true" />
          <h2 class="section-title" style="font-size:1.45rem;margin:0;">${escapeHtml(t.government.countTitle)}</h2>
        </div>
        <p style="margin:0 0 0.85rem;color:var(--ink-secondary);">${escapeHtml(t.government.countBody)}</p>
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(t.government.count2003Note)}</p>
      </div>
    </section>

    <section class="section-block" aria-labelledby="services-heading">
      <div class="section-header">
        <h2 id="services-heading" class="section-title">${escapeHtml(t.government.servicesTitle)}</h2>
      </div>
      <div class="cards-grid-3">
        ${servicesHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="gazette-heading">
      <div class="section-header">
        <span class="section-kicker">${escapeHtml(gazUi.eyebrow)}</span>
        <h2 id="gazette-heading" class="section-title">${escapeHtml(gazUi.title)}</h2>
        <p class="section-lead">${escapeHtml(gazUi.lead)}</p>
      </div>
      <div class="gazette-stack">
        ${gazetteHtml}
      </div>
    </section>`;
}

function renderTransitPage(t, localeCode = 'en-gb') {
  const planUi = TPV_PLANNER_UI[localeCode] || TPV_PLANNER_UI['en-gb'];
  const stationOptionsFromHtml = TPV_STATIONS.map(
    (s) =>
      `<option value="${escapeHtml(s.id)}"${s.id === 'pieralta' ? ' selected' : ''}>${escapeHtml(s.code)}</option>`
  ).join('');
  const stationOptionsToHtml = TPV_STATIONS.map(
    (s) =>
      `<option value="${escapeHtml(s.id)}"${s.id === 'unv' ? ' selected' : ''}>${escapeHtml(s.code)}</option>`
  ).join('');
  const headcodes = [
    'EX | FRANKFURT FLUGHAFEN -> PUONT-AUREL CENTRAL',
    'ER | PUONT-AUREL CENTRAL Q1 -> PRAHA HL.N.',
    'M1 | PUONT-AUREL CENTRAL -> UNIVERSITÀLD NACIONÀLD',
    'C1 | CASTÈLD DE PIERALTA | PUORTA PRINCIPÀLD'
  ];

  const corridorsHtml = t.transit.corridors
    .map(
      (c, idx) => `
        <article class="civic-card">
          <div class="civic-card-body">
            <span class="led-headcode">${escapeHtml(headcodes[idx] || c.badge)}</span>
            <span class="section-kicker" style="margin-top:0.25rem;">${escapeHtml(c.badge)}</span>
            <h3 class="civic-card-title">${escapeHtml(c.heading)}</h3>
            <p>${escapeHtml(c.body)}</p>
          </div>
        </article>`
    )
    .join('');

  return `
    <section class="hero-civic" aria-labelledby="transit-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.transit.eyebrow)}</span>
        <h1 id="transit-heading" class="hero-title">${escapeHtml(t.transit.title)}</h1>
        <p class="hero-lead">${escapeHtml(t.transit.lead)}</p>
        <div class="cta-row">
          <a class="btn-gold" href="${escapeHtml(ORIGINS.pieralta)}/visit">${escapeHtml(t.nav.castleCta)}</a>
        </div>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.puontAurelCentral)}" width="1200" height="675" fetchpriority="high" alt="Puont-Aurel Central — Zero-Turnstile Step-Free Concourse" />
        <figcaption>${escapeHtml(FACTS.centralStation)} — ${escapeHtml(FACTS.platformHeightMm)} level boarding &amp; glass platform lifts.</figcaption>
      </figure>
    </section>

    <section class="section-block" aria-labelledby="tpv-planner-heading">
      <div class="compiler-sandbox" data-tpv-planner>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.4rem;">
          <span class="section-kicker" style="margin:0;">${escapeHtml(planUi.badge)}</span>
          <span class="exhibit-stamp">${escapeHtml(planUi.exhibitStamp)}</span>
        </div>
        <h2 id="tpv-planner-heading" class="section-title" style="margin-bottom:0.35rem;">${escapeHtml(planUi.title)}</h2>
        <p class="section-lead">${escapeHtml(planUi.lead)}</p>

        <div class="preset-chips-row" role="group" aria-label="Preset TPV journeys">
          <button type="button" class="preset-chip" data-tpv-preset="pieralta:unv">${escapeHtml(planUi.presetMorning)}</button>
          <button type="button" class="preset-chip" data-tpv-preset="pieralta:liceu">${escapeHtml(planUi.presetLiceu)}</button>
          <button type="button" class="preset-chip" data-tpv-preset="pieralta:checkpoint-delta">${escapeHtml(planUi.presetMuseum)}</button>
          <button type="button" class="preset-chip" data-tpv-preset="frankfurt:pieralta">${escapeHtml(planUi.presetFrankfurt)}</button>
        </div>

        <div class="compiler-form-row">
          <div class="compiler-field">
            <label for="tpv-from-select">${escapeHtml(planUi.fromLabel)}</label>
            <select id="tpv-from-select" class="compiler-input">${stationOptionsFromHtml}</select>
          </div>
          <div class="compiler-field">
            <label for="tpv-to-select">${escapeHtml(planUi.toLabel)}</label>
            <select id="tpv-to-select" class="compiler-input">${stationOptionsToHtml}</select>
          </div>
        </div>

        <div class="tpv-result-panel" aria-live="polite">
          <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr));margin-bottom:1rem;">
            <div class="stat-card">
              <span class="stat-label">${escapeHtml(planUi.totalTimeLabel)}</span>
              <strong id="tpv-out-minutes" class="stat-value">39 min</strong>
            </div>
            <div class="stat-card">
              <span class="stat-label">${escapeHtml(planUi.fareLabel)}</span>
              <strong id="tpv-out-fare" class="stat-value">€0.00 (TPV Gratuìt)</strong>
            </div>
            <div class="stat-card">
              <span class="stat-label">${escapeHtml(planUi.carCompareLabel)}</span>
              <strong class="stat-value">€25.00 / dia</strong>
            </div>
          </div>
          <div id="tpv-out-legs" class="tpv-legs-list">
            <div class="tpv-leg-item"><span class="led-headcode">C1 | CASTÈLD DE PIERALTA | GARA DE PIERALTA-VALD</span><span>07:38–07:45 (7 min) + 4 min level island-platform transfer</span></div>
            <div class="tpv-leg-item"><span class="led-headcode">R1 | GARA DE PIERALTA-VALD | PUONT-AUREL CENTRAL</span><span>07:49–08:08 (19 min · 550 mm level boarding) + 4 min glass lift</span></div>
            <div class="tpv-leg-item"><span class="led-headcode">M1 | PUONT-AUREL CENTRAL | UNIVERSITÀLD NACIONÀLD</span><span>08:12–08:17 (5 min · automated platform screen doors)</span></div>
          </div>
          <p class="tpv-access-footer">${escapeHtml(planUi.accessNote)}</p>
        </div>
      </div>
    </section>

    <section class="section-block" aria-labelledby="corridors-heading">
      <div class="section-header">
        <h2 id="corridors-heading" class="section-title">${escapeHtml(t.transit.corridorTitle)}</h2>
      </div>
      <div class="cards-grid-2">
        ${corridorsHtml}
      </div>
    </section>`;
}

function renderLearnPage(t, localeCode) {
  const ruleLang = resolveRuleLangKey(localeCode);
  const lexLang = resolveLexiconLangKey(localeCode);

  const presets = ['Castellum', 'Petra Alta', 'Porta Aperta', 'Benedictus', 'Noctem', 'Hospitalis', 'Scutum', 'Comes'];
  const presetButtonsHtml = presets
    .map(
      (word) =>
        `<button type="button" class="preset-chip" data-latin-preset="${escapeHtml(word)}">${escapeHtml(word)}</button>`
    )
    .join('');

  const rulesCardsHtml = COMPILER_RULES.map(
    (r) => `
      <article class="civic-card">
        <div class="civic-card-body">
          <span class="led-headcode">${escapeHtml(r.latinPattern)}</span>
          <h3 class="civic-card-title" style="font-size:1.12rem;">${escapeHtml(r.titles[ruleLang] || r.titles['en-gb'])}</h3>
          <p>${escapeHtml(r.descriptions[ruleLang] || r.descriptions['en-gb'])}</p>
          <p style="font-family:var(--font-mono);font-size:0.8rem;color:var(--ink-muted);margin-top:auto;">${escapeHtml(r.example)}</p>
        </div>
      </article>`
  ).join('');

  const phraseCardsHtml = PHRASEBOOK_ENTRIES.map(
    (p) => `
      <article class="civic-card">
        <div class="civic-card-body">
          <p style="font-family:var(--font-serif);font-size:1.2rem;font-weight:700;color:var(--ink-primary);">${escapeHtml(p.valdauran)}</p>
          <p style="font-family:var(--font-mono);font-size:0.8rem;color:var(--ink-muted);">[${escapeHtml(p.phonetic)}]</p>
          <p>${escapeHtml(p[lexLang] || p.en)}</p>
          <div class="cta-row" style="margin-top:auto;padding-top:0.45rem;">
            <button type="button" class="btn-surface" data-speak-valdauran="${escapeHtml(p.valdauran)}">${escapeHtml(t.learn.hearButton)}</button>
          </div>
        </div>
      </article>`
  ).join('');

  const lexiconRowsHtml = VALDAURAN_LEXICON.map((entry) => {
    const haystack = `${entry.valdauran} ${entry.latin} ${entry.en} ${entry.de} ${entry.fr}`;
    return `
      <tr data-lexicon-row data-lexicon-haystack="${escapeHtml(haystack)}">
        <td><strong style="font-family:var(--font-serif);font-size:1.02rem;">${escapeHtml(entry.valdauran)}</strong><br/><span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--ink-muted);">[${escapeHtml(entry.phonetic)}]</span></td>
        <td style="font-family:var(--font-mono);font-size:0.83rem;">${escapeHtml(entry.latin)}<br/><span style="color:var(--ink-muted);">${escapeHtml(entry.rules.join(' + '))}</span></td>
        <td>${escapeHtml(entry.en)}</td>
        <td>${escapeHtml(entry.de)}</td>
        <td>${escapeHtml(entry.fr)}</td>
      </tr>`;
  }).join('');

  const dictUi = DICTIONARY_UI_TEXT[localeCode] || DICTIONARY_UI_TEXT['en-gb'];
  const defaultSourceLang =
    localeCode === 'x-valdauran'
      ? 'en-us'
      : LEARNER_SOURCE_LANGUAGES.some((l) => l.code === localeCode)
        ? localeCode
        : 'en-gb';

  const sourceLangButtonsHtml = LEARNER_SOURCE_LANGUAGES.map((lang) => {
    const active = lang.code === defaultSourceLang;
    return `<button type="button" class="dict-lang-pill" data-dict-lang="${escapeHtml(lang.code)}" aria-pressed="${active ? 'true' : 'false'}">${FLAG_SVGS[lang.code]}<span>${escapeHtml(lang.label)}</span></button>`;
  }).join('');

  const categoryKeys = Object.keys(dictUi.categories);
  const categoryPillsHtml = [
    `<button type="button" class="dict-topic-pill" data-dict-cat="all" aria-pressed="true">${escapeHtml(dictUi.categoryAll)} (${LEARNER_DICTIONARY_ENTRIES.length})</button>`,
    ...categoryKeys.map((catKey) => {
      const count = LEARNER_DICTIONARY_ENTRIES.filter((e) => e.cat === catKey).length;
      return `<button type="button" class="dict-topic-pill" data-dict-cat="${escapeHtml(catKey)}" aria-pressed="false">${escapeHtml(dictUi.categories[catKey])} (${count})</button>`;
    })
  ].join('');

  const learnerCardsHtml = LEARNER_DICTIONARY_ENTRIES.map((entry) => {
    const allMeaningsSearch = Object.values(entry.meanings).join(' ');
    const allExamplesSearch = Object.values(entry.examples).join(' ');
    const haystack = `${entry.valdauran} ${entry.phonetic} ${entry.latin} ${allMeaningsSearch} ${entry.exampleValdauran} ${allExamplesSearch}`;
    const langAttrs = LEARNER_SOURCE_LANGUAGES.map(
      (l) =>
        `data-m-${l.code}="${escapeHtml(entry.meanings[l.code])}" data-ex-${l.code}="${escapeHtml(entry.examples[l.code])}"`
    ).join(' ');

    return `
      <article class="dict-entry-card" data-dict-card data-dict-entry-cat="${escapeHtml(entry.cat)}" data-dict-haystack="${escapeHtml(haystack)}" data-valdauran="${escapeHtml(entry.valdauran)}" ${langAttrs}>
        <div class="dict-card-header">
          <div>
            <span class="dict-cat-tag">${escapeHtml(dictUi.categories[entry.cat] || entry.cat)} · ${escapeHtml(entry.pos)}</span>
            <h3 class="dict-primary-term" data-dict-primary>${escapeHtml(entry.meanings[defaultSourceLang])}</h3>
            <p class="dict-secondary-term" data-dict-secondary lang="x-valdauran" translate="no">${escapeHtml(entry.valdauran)}</p>
            <span class="compiled-phonetic">[${escapeHtml(entry.phonetic)}]</span>
          </div>
          <button type="button" class="btn-surface dict-speak-btn" data-speak-valdauran="${escapeHtml(entry.valdauran)}">${escapeHtml(dictUi.hearWord)}</button>
        </div>
        <p class="dict-latin-line"><strong>${escapeHtml(dictUi.latinRootLabel)}</strong> <span>${escapeHtml(entry.latin)}</span></p>
        <div class="dict-example-box">
          <p class="dict-ex-va" lang="x-valdauran" translate="no">${escapeHtml(entry.exampleValdauran)}</p>
          <p class="dict-ex-loc" data-dict-example>${escapeHtml(entry.examples[defaultSourceLang])}</p>
        </div>
      </article>`;
  }).join('');

  const quizCardsHtml = VALDAURAN_QUIZ_ITEMS.map((q, qIdx) => {
    const optsHtml = q.options
      .map(
        (opt, oIdx) => `
          <button type="button" class="quiz-opt-btn" data-quiz-opt="${oIdx}" aria-pressed="false">${escapeHtml(opt)}</button>`
      )
      .join('');
    return `
      <article class="civic-card" data-quiz-card data-quiz-correct="${q.correctIndex}" data-quiz-ok="${escapeHtml(dictUi.quizCorrect)}" data-quiz-retry="${escapeHtml(dictUi.quizTryAgain)}" data-quiz-explain="${escapeHtml(q.explanations[localeCode] || q.explanations['en-gb'])}">
        <div class="civic-card-body">
          <h3 class="civic-card-title" style="font-size:1.05rem;">${escapeHtml(q.prompts[localeCode] || q.prompts['en-gb'])}</h3>
          <div class="quiz-options-stack" role="group" aria-label="Question ${qIdx + 1}">
            ${optsHtml}
          </div>
          <p class="quiz-feedback hidden" data-quiz-feedback aria-live="polite"></p>
        </div>
      </article>`;
  }).join('');

  return `
    <section class="hero-civic" aria-labelledby="learn-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.learn.eyebrow)}</span>
        <h1 id="learn-heading" class="hero-title">${escapeHtml(t.learn.title)}</h1>
        <p class="hero-lead">${escapeHtml(t.learn.lead)}</p>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.renaissanceLibrary)}" width="1200" height="675" fetchpriority="high" alt="15,000-Volume Renaissance Archive Library at Castèld de Pieralta" />
        <figcaption>La Biblioteca de Pieralta — seven centuries of Valdauràn, Latin, German, and French charters.</figcaption>
      </figure>
    </section>

    <section class="section-block" aria-labelledby="desktop-lexicon-heading">
      <div class="civic-card" style="border-left:4px solid var(--valdaura-gold, #f0b429);">
        <span class="section-kicker">${escapeHtml(t.learn.desktopEyebrow)}</span>
        <h2 id="desktop-lexicon-heading" class="section-title" style="margin-top:0.25rem;margin-bottom:0.45rem;">${escapeHtml(t.learn.desktopTitle)}</h2>
        <p style="margin:0 0 0.75rem;color:var(--ink-secondary);line-height:1.65;">${escapeHtml(t.learn.desktopBody)}</p>
        <div class="cta-row" style="align-items:center;gap:0.65rem;flex-wrap:wrap;">
          <span class="eyebrow-badge" style="display:inline-block;">${escapeHtml(t.learn.desktopBadge)}</span>${
            fs.existsSync(
              path.join(
                localAssetsRoot,
                'desktop-apps',
                'windows',
                'apps',
                'lexicon-valdauran',
                'releases',
                'v0.1.0',
                'raggiesoft-lexicon-valdauran-v0.1.0-web-setup.exe'
              )
            )
              ? `
          <a class="btn-azure" href="${escapeHtml(`${ORIGINS.assets}/desktop-apps/windows/apps/lexicon-valdauran/releases/v0.1.0/raggiesoft-lexicon-valdauran-v0.1.0-web-setup.exe`)}">${escapeHtml(t.learn.desktopCtaWeb)}</a>
          <a class="btn-surface" href="${escapeHtml(`${ORIGINS.assets}/desktop-apps/windows/apps/lexicon-valdauran/releases/v0.1.0/raggiesoft-lexicon-valdauran-v0.1.0-offline-setup.exe`)}">${escapeHtml(t.learn.desktopCtaOffline)}</a>`
              : ''
          }
        </div>
      </div>
    </section>

    <section class="section-block" aria-labelledby="learner-dict-heading">
      <div class="compiler-sandbox" id="learner-dictionary" data-learner-dict data-default-source="${escapeHtml(defaultSourceLang)}" data-auto-detect="${localeCode === 'x-valdauran' ? 'true' : 'false'}" data-count-suffix="${escapeHtml(dictUi.countSuffix)}">
        <span class="section-kicker">${escapeHtml(dictUi.eyebrow)}</span>
        <h2 id="learner-dict-heading" class="section-title" style="margin-bottom:0.35rem;">${escapeHtml(dictUi.title)}</h2>
        <p class="section-lead" style="margin-bottom:1.1rem;">${escapeHtml(dictUi.lead)}</p>

        <div class="dict-controls-bar">
          <div>
            <span class="stat-label" style="margin-bottom:0.35rem;">${escapeHtml(dictUi.iSpeakLabel)}</span>
            <div class="dict-lang-bar" role="group" aria-label="${escapeHtml(dictUi.iSpeakLabel)}">
              ${sourceLangButtonsHtml}
            </div>
          </div>
          <div>
            <span class="stat-label" style="margin-bottom:0.35rem;">${escapeHtml(dictUi.directionLabel)}</span>
            <div class="dict-lang-bar" role="group" aria-label="${escapeHtml(dictUi.directionLabel)}">
              <button type="button" class="dict-dir-pill" data-dict-dir="to-va" aria-pressed="true">${escapeHtml(dictUi.dirToValdauran)}</button>
              <button type="button" class="dict-dir-pill" data-dict-dir="from-va" aria-pressed="false">${escapeHtml(dictUi.dirFromValdauran)}</button>
            </div>
          </div>
        </div>

        <div class="compiler-form-row" style="margin-top:0.95rem;margin-bottom:0.85rem;">
          <div class="compiler-field">
            <label for="learner-dict-search">${escapeHtml(dictUi.searchLabel)}</label>
            <input id="learner-dict-search" class="compiler-input" type="search" placeholder="${escapeHtml(dictUi.searchPlaceholder)}" autocomplete="off" />
          </div>
        </div>

        <div class="dict-topics-row" role="group" aria-label="Dictionary categories">
          ${categoryPillsHtml}
        </div>

        <p id="learner-dict-count" class="dict-count-line" aria-live="polite">${LEARNER_DICTIONARY_ENTRIES.length} ${escapeHtml(dictUi.countSuffix)}</p>

        <div class="dict-cards-grid">
          ${learnerCardsHtml}
        </div>
      </div>
    </section>

    <section class="section-block" aria-labelledby="compiler-heading">
      <div class="compiler-sandbox">
        <h2 id="compiler-heading" class="section-title" style="margin-bottom:0.35rem;">${escapeHtml(t.learn.compilerTitle)}</h2>
        <p class="section-lead">${escapeHtml(t.learn.compilerHelp)}</p>
        <div class="preset-chips-row" role="group" aria-label="Latin preset roots">
          ${presetButtonsHtml}
        </div>
        <div class="compiler-form-row">
          <div class="compiler-field">
            <label for="compiler-latin-input">${escapeHtml(t.learn.compilerInputLabel)}</label>
            <input id="compiler-latin-input" class="compiler-input" type="text" value="Castellum" autocomplete="off" />
          </div>
          <button id="compiler-run-btn" type="button" class="btn-azure">${escapeHtml(t.learn.compilerButton)}</button>
        </div>
        <div class="compiler-result-box" aria-live="polite">
          <div>
            <span class="stat-label">${escapeHtml(t.learn.compilerOutputLabel)}</span>
            <strong id="compiler-output-word" class="compiled-word-display">Castèld</strong>
            <span id="compiler-output-phonetic" class="compiled-phonetic">[kah-STÈLD]</span>
          </div>
          <div>
            <span class="stat-label">${escapeHtml(t.learn.compilerStepsLabel)}</span>
            <ol id="compiler-output-steps" class="compiler-steps-list">
              <li>Castellum</li>
              <li>Castell- (R1)</li>
              <li>Casteld (R2: -LL -&gt; -LD)</li>
              <li>Castèld (R6: Final grave accent)</li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" aria-labelledby="rules-heading">
      <div class="section-header">
        <h2 id="rules-heading" class="section-title">${escapeHtml(t.learn.rulesTitle)}</h2>
      </div>
      <div class="cards-grid-3">
        ${rulesCardsHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="phrasebook-heading">
      <div class="section-header">
        <h2 id="phrasebook-heading" class="section-title">${escapeHtml(t.learn.phrasebookTitle)}</h2>
        <p class="section-lead">${escapeHtml(t.learn.phrasebookHelp)}</p>
      </div>
      <div class="cards-grid-2">
        ${phraseCardsHtml}
      </div>
    </section>

    <section class="section-block" aria-labelledby="parallel-heading">
      <div class="civic-callout">
        <h2 id="parallel-heading" class="section-title" style="font-size:1.35rem;">${escapeHtml(t.learn.parallelTitle)}</h2>
        <p style="font-family:var(--font-serif);font-size:1.2rem;font-weight:700;margin:0 0 0.45rem;color:var(--ink-primary);" lang="x-valdauran" translate="no" class="notranslate">${escapeHtml(t.learn.parallelQuoteValdauran)}</p>
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(t.learn.parallelQuoteTranslation)}</p>
      </div>

      <div class="civic-callout">
        <h3 class="civic-card-title" style="margin-bottom:0.4rem;">${escapeHtml(t.learn.frenchSidebarTitle)}</h3>
        <p style="margin:0;color:var(--ink-secondary);">${escapeHtml(t.learn.frenchSidebarBody)}</p>
      </div>
    </section>

    <section class="section-block" aria-labelledby="dict-heading">
      <div class="section-header">
        <h2 id="dict-heading" class="section-title">${escapeHtml(t.learn.dictTitle)}</h2>
      </div>
      <label for="lexicon-search-input" class="sr-only">${escapeHtml(t.learn.dictTitle)}</label>
      <input id="lexicon-search-input" class="lexicon-search-input" type="search" placeholder="${escapeHtml(t.learn.dictPlaceholder)}" />
      <p id="lexicon-filter-status" class="sr-only" aria-live="polite">${VALDAURAN_LEXICON.length} lexicon entries shown.</p>
      <div class="lexicon-table-wrap">
        <table class="lexicon-table">
          <thead>
            <tr>
              <th scope="col">Valdauràn</th>
              <th scope="col">Latin &amp; Rules</th>
              <th scope="col">English</th>
              <th scope="col">Deutsch</th>
              <th scope="col">Français</th>
            </tr>
          </thead>
          <tbody>
            ${lexiconRowsHtml}
          </tbody>
        </table>
      </div>
    </section>

    <section class="section-block" aria-labelledby="quiz-heading">
      <div class="section-header">
        <span class="section-kicker">${escapeHtml(dictUi.quizEyebrow)}</span>
        <h2 id="quiz-heading" class="section-title">${escapeHtml(dictUi.quizTitle)}</h2>
        <p class="section-lead">${escapeHtml(dictUi.quizLead)}</p>
      </div>
      <div class="cards-grid-2">
        ${quizCardsHtml}
      </div>
    </section>`;
}

function renderNotFoundPage(t) {
  return `
    <section class="civic-callout" style="margin-top:1.5rem;">
      <span class="section-kicker">404 · TPV Network Notice</span>
      <h1 class="section-title">Quai Non Trovàld — Platform Not Found</h1>
      <p style="color:var(--ink-secondary);margin:0 0 1.15rem;">
        Return to the Republica de Valdaura portal, learn Valdauràn, or visit Castèld de Pieralta.
      </p>
      <div class="cta-row">
        <a class="btn-azure" href="/">${escapeHtml(t.nav.home)}</a>
        <a class="btn-surface" href="/en-gb">English (UK)</a>
        <a class="btn-surface" href="/en-us">English (US)</a>
        <a class="btn-surface" href="${escapeHtml(ORIGINS.pieralta)}">${escapeHtml(t.nav.castleCta)}</a>
      </div>
    </section>`;
}

// ----------------------------------------------------------------------------
// 4. SHARED MULTILINGUAL HTML5 DOCUMENT SHELL
// ----------------------------------------------------------------------------
function renderDocumentShell({
  localeDef,
  urlPrefix,
  routeSlug,
  canonicalPath,
  bodyLocale,
  headSeoTitle,
  headSeoDesc,
  headOgLocale,
  ogImage,
  ogImageAlt,
  showSwitchBanner,
  robots = 'index, follow',
  indexable = true,
  jsonLdObject,
  cssHref,
  jsHref,
  mainHtml
}) {
  const safeTitle = clampMetaText(headSeoTitle, 60);
  const safeDesc = clampMetaText(headSeoDesc, 155);
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;

  const translateAttrs = localeDef.suppressBrowserTranslate
    ? ' translate="no" class="notranslate"'
    : '';
  const googleNoTranslateMeta = localeDef.suppressBrowserTranslate
    ? '\n  <meta name="google" content="notranslate" />'
    : '';

  // Emit complete `<link rel="alternate" hreflang="...">` cluster on indexable pages
  let hreflangLinksHtml = '';
  if (indexable) {
    const alternates = [
      `<link rel="alternate" hreflang="x-default" href="${escapeHtml(`${SITE_ORIGIN}${buildLocalizedHref('', routeSlug)}`)}" />`,
      ...LOCALE_DEFINITIONS.filter((d) => d.code !== 'x-valdauran').map(
        (d) =>
          `<link rel="alternate" hreflang="${escapeHtml(d.hreflang)}" href="${escapeHtml(`${SITE_ORIGIN}${buildLocalizedHref(d.urlPrefix, routeSlug)}`)}" />`
      )
    ];
    hreflangLinksHtml = '\n  ' + alternates.join('\n  ');
  }

  const jsonLdHtml = jsonLdObject
    ? `\n  <script type="application/ld+json">${JSON.stringify(jsonLdObject)}</script>`
    : '';

  const navRoutes = [
    { slug: '/', label: bodyLocale.nav.home },
    { slug: '/history', label: bodyLocale.nav.history },
    { slug: '/government', label: bodyLocale.nav.government },
    { slug: '/transit', label: bodyLocale.nav.transit },
    { slug: '/learn', label: bodyLocale.nav.learn }
  ];

  const navLinksHtml = navRoutes
    .map((item) => {
      const href = buildLocalizedHref(urlPrefix, item.slug);
      const currentAttr = routeSlug === item.slug ? ' aria-current="page"' : '';
      return `<li><a class="nav-pill" href="${escapeHtml(href)}"${currentAttr}>${escapeHtml(item.label)}</a></li>`;
    })
    .join('');

  // 7-Flag National Selector Bar (switches the current page in place!)
  const flagPillsHtml = LOCALE_DEFINITIONS.map((def) => {
    const targetPrefix = def.code === 'x-valdauran' && urlPrefix === '' ? '' : def.urlPrefix;
    const targetHref =
      def.code === 'x-valdauran' && urlPrefix !== '/x-valdauran'
        ? buildLocalizedHref('/x-valdauran', routeSlug)
        : buildLocalizedHref(targetPrefix, routeSlug);
    const isCurrent = localeDef.code === def.code;
    return `<a class="flag-pill" href="${escapeHtml(targetHref)}" lang="${escapeHtml(def.htmlLang)}" title="${escapeHtml(def.nativeName)}" aria-label="${escapeHtml(def.nativeName)}"${isCurrent ? ' aria-current="true"' : ''}>${FLAG_SVGS[def.code]}<span class="flag-pill-name">${escapeHtml(def.nativeName)}</span><span class="flag-pill-code">${escapeHtml(def.shortCode)}</span></a>`;
  }).join('');

  // Option 1 One-Click Browser-Matched Switch Banner on Native Valdauràn Views
  const switchBannerHtml = showSwitchBanner
    ? `
  <aside class="valdauran-switch-banner" data-locale-switch-banner data-recommended-text="★" aria-label="Language switch">
    <div class="valdauran-switch-inner">
      <span><strong>Valdauràn</strong> — ${escapeHtml(bodyLocale.meta.switchBannerLabel)}</span>
      <div class="switch-banner-flags">
        ${LOCALE_DEFINITIONS.filter((d) => d.code !== 'x-valdauran')
          .map(
            (d) =>
              `<a class="switch-flag-chip" data-switch-locale="${escapeHtml(d.code)}" href="${escapeHtml(buildLocalizedHref(d.urlPrefix, routeSlug))}" lang="${escapeHtml(d.htmlLang)}">${FLAG_SVGS[d.code]}<span>${escapeHtml(d.nativeName)}</span></a>`
          )
          .join('')}
      </div>
    </div>
  </aside>`
    : '';

  return `<!DOCTYPE html>
<html lang="${escapeHtml(localeDef.htmlLang)}"${translateAttrs} data-lamp-mode="auto">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />${googleNoTranslateMeta}
  <title>${escapeHtml(safeTitle)}</title>
  <meta name="description" content="${escapeHtml(safeDesc)}" />
  <meta name="robots" content="${escapeHtml(robots)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />${hreflangLinksHtml}
  <link rel="icon" type="image/svg+xml" href="${escapeHtml(IMAGES.nationalFlagSvg)}" />

  <meta property="og:site_name" content="Republica de Valdaura" />
  <meta property="og:locale" content="${escapeHtml(headOgLocale)}" />
  <meta property="og:logo" content="https://assets.raggiesoft.com/common/images/favicons/web-app-manifest-512x512.png" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escapeHtml(safeTitle)}" />
  <meta property="og:description" content="${escapeHtml(safeDesc)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(ogImage)}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(safeTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(safeDesc)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
  <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />

  <script>
    (function () {
      try {
        var m = window.localStorage.getItem('rs_valdaura_lamp_mode');
        if (m === 'light' || m === 'dark') {
          document.documentElement.setAttribute('data-lamp-mode', m);
        }
      } catch (e) {}
    })();
  </script>

  <link rel="stylesheet" href="${CDN_ORIGIN}/common/css/raggiesoft-network.css?v=${NETWORK_ASSET_VERSION}" />
  <link rel="stylesheet" href="${escapeHtml(cssHref)}" />${jsonLdHtml}
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
  </script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <nav class="rs-network-bar" aria-label="RaggieSoft Ecosystem Network">
    <div class="rs-network-bar-inner">
      <span class="rs-network-label">RaggieSoft Network:</span>
      <ul class="rs-network-links">
        <li><a href="https://raggiesoft.com">🌐 Hub</a></li>
        <li><a href="https://valdaura.raggiesoft.com" aria-current="page" class="is-active">🏔️ Valdaura</a></li>
        <li><a href="https://pieralta.raggiesoft.com">🏰 Pieralta</a></li>
        <li><a href="https://books.raggiesoft.com">📚 Books</a></li>
        <li><a href="https://lore.raggiesoft.com">📖 Lore</a></li>
        <li><a href="https://updates.raggiesoft.com">📰 Updates</a></li>
      </ul>
    </div>
  </nav>

  <div class="fictional-guardrail-ribbon" role="note">
    <div class="fictional-guardrail-inner">
      <span><span class="fictional-guardrail-badge">Fiction</span>${escapeHtml(bodyLocale.meta.fictionalRibbon)}</span>
      <a href="${escapeHtml(ORIGINS.books)}/pieralta">${escapeHtml(bodyLocale.nav.bookCta)} →</a>
    </div>
  </div>

  <header class="site-header" data-theme="dark">
    <div class="header-inner">
      <a class="brand-link" href="${escapeHtml(buildLocalizedHref(urlPrefix, '/'))}">
        <img class="brand-flag" src="${escapeHtml(IMAGES.nationalFlagSvg)}" width="30" height="20" alt="" aria-hidden="true" />
        <span class="brand-title">${escapeHtml(bodyLocale.meta.siteName)}</span>
      </a>

      <button
        type="button"
        class="rs-mobile-header-toggle"
        data-rs-mobile-toggle
        data-open-label="Open navigation menu"
        data-close-label="Close navigation menu"
        aria-expanded="false"
        aria-controls="header-navigation-panel"
        aria-label="Open navigation menu"
      >
        <svg class="rs-icon-bars" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
        <svg class="rs-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      <div id="header-navigation-panel" class="header-nav-panel" data-rs-collapsible="true">
        <nav aria-label="Republic navigation">
          <ul class="primary-nav-list">
            ${navLinksHtml}
          </ul>
        </nav>

        <div class="locale-picker" data-locale-picker>
          <button
            type="button"
            class="locale-picker-btn"
            data-locale-picker-btn
            aria-expanded="false"
            aria-controls="header-locale-menu"
            aria-label="Language: ${escapeHtml(localeDef.nativeName)}"
          >
            ${FLAG_SVGS[localeDef.code]}
            <span>${escapeHtml(localeDef.shortCode)}</span>
            <span class="locale-picker-caret" aria-hidden="true">▾</span>
          </button>
          <div id="header-locale-menu" class="locale-flag-bar" role="group" aria-label="Select language">
            ${flagPillsHtml}
          </div>
        </div>

        <div class="lamp-switcher" role="group" aria-label="Display lighting">
          <button type="button" class="lamp-btn" data-lamp-btn="light" aria-pressed="false">${escapeHtml(bodyLocale.nav.lampLight)}</button>
          <button type="button" class="lamp-btn" data-lamp-btn="auto" aria-pressed="true">${escapeHtml(bodyLocale.nav.lampAuto)}</button>
          <button type="button" class="lamp-btn" data-lamp-btn="dark" aria-pressed="false">${escapeHtml(bodyLocale.nav.lampDark)}</button>
        </div>
      </div>
    </div>
  </header>${switchBannerHtml}

  <main id="main-content" class="main-container" tabindex="-1">
    ${mainHtml}
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <div>
        <strong>${escapeHtml(bodyLocale.meta.siteName)} (valdaura.raggiesoft.com)</strong> — ${escapeHtml(bodyLocale.meta.footerSummary)}
      </div>
      <div class="count-locale-note">
        ${escapeHtml(bodyLocale.meta.countLocaleBadge)}
      </div>
      <ul class="footer-links">
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/'))}">${escapeHtml(bodyLocale.nav.home)}</a></li>
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/history'))}">${escapeHtml(bodyLocale.nav.history)}</a></li>
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/government'))}">${escapeHtml(bodyLocale.nav.government)}</a></li>
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/transit'))}">${escapeHtml(bodyLocale.nav.transit)}</a></li>
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/learn'))}">${escapeHtml(bodyLocale.nav.learn)}</a></li>
        <li><a href="${escapeHtml(ORIGINS.pieralta)}">${escapeHtml(bodyLocale.nav.castleCta)}</a></li>
        <li><a href="${escapeHtml(ORIGINS.books)}/pieralta">${escapeHtml(bodyLocale.nav.bookCta)}</a></li>
        <li><a href="https://raggiesoft.com">RaggieSoft Home</a></li>
        <li><a href="https://raggiesoft.com/about/privacy">Privacy Policy</a></li>
        <li><a href="https://raggiesoft.com/about/terms">Terms of Service</a></li>
      </ul>
      <p class="fictitious-disclaimer">
        ${escapeHtml(bodyLocale.meta.fictitiousNotice)} (Commercial licensing via <a href="https://raggiesoft.com/raggiesoft-media/licensing/commercial">RaggieSoft Media</a>.)
      </p>
    </div>
  </footer>

  <script src="${escapeHtml(jsHref)}" defer></script>
  <script src="${CDN_ORIGIN}/common/js/raggiesoft-network.js?v=${NETWORK_ASSET_VERSION}" defer></script>
</body>
</html>
`;
}

// ----------------------------------------------------------------------------
// 5. COMPILE ALL 40 MULTILINGUAL ROUTES, AUDIT GUARDRAILS, & WRITE `./dist/`
// ----------------------------------------------------------------------------
function buildSite() {
  fs.rmSync(distRoot, { recursive: true, force: true });
  fs.mkdirSync(path.join(distRoot, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(distRoot, 'api'), { recursive: true });

  const rawCss = fs.readFileSync(path.join(srcRoot, 'styles.css'), 'utf8');
  const rawJs = fs.readFileSync(path.join(srcRoot, 'client.js'), 'utf8');

  const cssHash = crypto.createHash('sha256').update(rawCss).digest('hex').slice(0, 10);
  const jsHash = crypto.createHash('sha256').update(rawJs).digest('hex').slice(0, 10);

  const cssFileName = `styles.${cssHash}.css`;
  const jsFileName = `client.${jsHash}.js`;
  fs.writeFileSync(path.join(distRoot, 'assets', cssFileName), rawCss, 'utf8');
  fs.writeFileSync(path.join(distRoot, 'assets', jsFileName), rawJs, 'utf8');

  const cssHref = `/assets/${cssFileName}`;
  const jsHref = `/assets/${jsFileName}`;

  // Interpolate `{FACTS}` across all 7 locales
  const interpolatedLocales = {};
  for (const [code, tree] of Object.entries(LOCALES_BY_CODE)) {
    interpolatedLocales[code] = interpolateFacts(tree, code);
  }

  const enGb = interpolatedLocales['en-gb'];
  const xValdauranDef = LOCALE_DEFINITIONS.find((d) => d.code === 'x-valdauran');

  // Build targets:
  //   1) Bare root `/` (`urlPrefix: ''`): `x-valdauran` body + `en-gb` OpenGraph `<head>`!
  //   2) All 7 explicit `/<locale>` prefixes (`/x-valdauran`, `/en-gb`, `/en-us`, `/en-ca`, `/de`, `/fr`, `/fr-ca`)
  const renderTargets = [
    {
      urlPrefix: '',
      localeDef: xValdauranDef,
      bodyLocale: interpolatedLocales['x-valdauran'],
      headLocale: enGb,
      headOgLocale: 'en_GB',
      showSwitchBanner: true
    },
    ...LOCALE_DEFINITIONS.map((def) => ({
      urlPrefix: def.urlPrefix,
      localeDef: def,
      bodyLocale: interpolatedLocales[def.code],
      headLocale: interpolatedLocales[def.code],
      headOgLocale: def.ogLocale,
      showSwitchBanner: def.code === 'x-valdauran'
    }))
  ];

  const routeSpecs = [
    {
      slug: '/',
      sectionKey: 'home',
      ogImage: IMAGES.ogHome,
      ogImageAlt: 'Republica de Valdaura — Puont-Aurel Central & Golden Valley Pass',
      renderFn: (t, prefix) => renderHomePage(t, prefix)
    },
    {
      slug: '/history',
      sectionKey: 'history',
      ogImage: IMAGES.ogCheckpoint,
      ogImageAlt: 'Historical Memory & Five Currency Eras of Republica de Valdaura',
      renderFn: (t, _prefix, code) => renderHistoryPage(t, code)
    },
    {
      slug: '/government',
      sectionKey: 'government',
      ogImage: IMAGES.ogHome,
      ogImageAlt: 'Democratic Institutions, Article 7 Human Dignity & Cuont Benedìt Pier de Valbrun',
      renderFn: (t, _prefix, code) => renderGovernmentPage(t, code)
    },
    {
      slug: '/transit',
      sectionKey: 'transit',
      ogImage: IMAGES.ogHome,
      ogImageAlt: '100% Fare-Free TPV Rail, Automated Metrò & Route C1 Castle Shuttle',
      renderFn: (t, _prefix, code) => renderTransitPage(t, code)
    },
    {
      slug: '/learn',
      sectionKey: 'learn',
      ogImage: IMAGES.ogHome,
      ogImageAlt: 'Learn Valdauràn — 6-Rule Vulgar Latin Sound-Shift Compiler & Phrasebook',
      renderFn: (t, _prefix, code) => renderLearnPage(t, code)
    }
  ];

  // Validate all x-valdauran strings inside our new dictionary & civic exhibits modules!
  validateValdauranStrings(
    flattenLocaleTree({
      dictUi: DICTIONARY_UI_TEXT['x-valdauran'],
      entries: LEARNER_DICTIONARY_ENTRIES.map((e) => ({
        v: e.valdauran,
        ex: e.exampleValdauran
      })),
      quiz: VALDAURAN_QUIZ_ITEMS.map((q) => ({
        p: q.prompts['x-valdauran'],
        e: q.explanations['x-valdauran']
      })),
      tpv: TPV_PLANNER_UI['x-valdauran'],
      curr: CURRENCY_CONVERTER_UI['x-valdauran'],
      gazUi: GAZETTE_UI['x-valdauran'],
      gaz: GAZETTE_STATUTES.map((g) => ({
        t: g.valdauranTitle,
        c: g.valdauranClause
      }))
    })
  );

  const sitemapUrls = [];

  for (const target of renderTargets) {
    for (const route of routeSpecs) {
      const canonicalPath = buildLocalizedHref(target.urlPrefix, route.slug);
      const outFile =
        canonicalPath === '/'
          ? 'index.html'
          : `${canonicalPath.replace(/^\//, '')}/index.html`;

      const headSection = target.headLocale[route.sectionKey];
      const mainHtml = route.renderFn(target.bodyLocale, target.urlPrefix, target.localeDef.code);

      const jsonLdObject =
        route.slug === '/'
          ? {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: target.headLocale.meta.siteName,
              url: `${SITE_ORIGIN}${canonicalPath}`,
              inLanguage: target.localeDef.htmlLang,
              description: clampMetaText(headSection.seoDesc, 155),
              publisher: {
                '@type': 'Organization',
                name: 'RaggieSoft Media',
                url: 'https://raggiesoft.com'
              }
            }
          : {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: clampMetaText(headSection.seoTitle, 60),
              url: `${SITE_ORIGIN}${canonicalPath}`,
              inLanguage: target.localeDef.htmlLang
            };

      const html = renderDocumentShell({
        localeDef: target.localeDef,
        urlPrefix: target.urlPrefix,
        routeSlug: route.slug,
        canonicalPath,
        bodyLocale: target.bodyLocale,
        headSeoTitle: headSection.seoTitle,
        headSeoDesc: headSection.seoDesc,
        headOgLocale: target.headOgLocale,
        ogImage: route.ogImage,
        ogImageAlt: route.ogImageAlt,
        showSwitchBanner: target.showSwitchBanner,
        jsonLdObject,
        cssHref,
        jsHref,
        mainHtml
      });

      auditRenderedHtml(html, outFile);

      const fullOut = path.join(distRoot, outFile);
      fs.mkdirSync(path.dirname(fullOut), { recursive: true });
      fs.writeFileSync(fullOut, html, 'utf8');
      sitemapUrls.push(`${SITE_ORIGIN}${canonicalPath}`);
    }
  }

  // Build `404.html`
  const notFoundHtml = renderDocumentShell({
    localeDef: xValdauranDef,
    urlPrefix: '',
    routeSlug: '',
    canonicalPath: '/404.html',
    bodyLocale: interpolatedLocales['x-valdauran'],
    headSeoTitle: '404 — Republica de Valdaura',
    headSeoDesc: 'Page not found on valdaura.raggiesoft.com.',
    headOgLocale: 'en_GB',
    ogImage: IMAGES.ogHome,
    ogImageAlt: 'Republica de Valdaura',
    showSwitchBanner: true,
    robots: 'noindex, follow',
    indexable: false,
    jsonLdObject: null,
    cssHref,
    jsHref,
    mainHtml: renderNotFoundPage(interpolatedLocales['x-valdauran'])
  });
  auditRenderedHtml(notFoundHtml, '404.html');
  fs.writeFileSync(path.join(distRoot, '404.html'), notFoundHtml, 'utf8');

  // Emit read-only JSON endpoint (`/api/lexicon.json` v1.1.0 — strictly zero comments in JSON!)
  const lexiconApiPayload = {
    schemaVersion: '1.1.0',
    generatedAt: BUILD_ISO_DATE,
    portal: SITE_ORIGIN,
    sisterCastlePortal: ORIGINS.pieralta,
    novelUrl: `${ORIGINS.books}/pieralta`,
    desktopApp: {
      slug: 'lexicon-valdauran',
      name: 'Lexicòn Valdauràn',
      version: '0.1.0',
      learnDownloadPage: `${SITE_ORIGIN}/learn#desktop-lexicon-heading`,
      webSetupUrl: `${ORIGINS.assets}/desktop-apps/windows/apps/lexicon-valdauran/releases/v0.1.0/raggiesoft-lexicon-valdauran-v0.1.0-web-setup.exe`,
      offlineSetupUrl: `${ORIGINS.assets}/desktop-apps/windows/apps/lexicon-valdauran/releases/v0.1.0/raggiesoft-lexicon-valdauran-v0.1.0-offline-setup.exe`,
      releaseManifestUrl: `${ORIGINS.assets}/desktop-apps/windows/apps/lexicon-valdauran/releases/v0.1.0/release-manifest.json`
    },
    locales: LOCALE_DEFINITIONS.map((d) => ({
      code: d.code,
      nativeName: d.nativeName,
      urlPrefix: d.urlPrefix,
      officialStatus: d.officialStatus
    })),
    learnerSourceLanguages: LEARNER_SOURCE_LANGUAGES,
    categories: DICTIONARY_UI_TEXT['en-gb'].categories,
    rules: COMPILER_RULES,
    lexicon: VALDAURAN_LEXICON,
    phrasebook: PHRASEBOOK_ENTRIES,
    learnerDictionary: LEARNER_DICTIONARY_ENTRIES
  };
  fs.writeFileSync(
    path.join(distRoot, 'api', 'lexicon.json'),
    JSON.stringify(lexiconApiPayload, null, 2) + '\n',
    'utf8'
  );

  // Emit `sitemap.xml`, `robots.txt`, and IndexNow key
  const sitemapXml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemapUrls
      .map((loc) => `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${BUILD_ISO_DATE}</lastmod>\n  </url>`)
      .join('\n') +
    `\n</urlset>\n`;
  fs.writeFileSync(path.join(distRoot, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = [
    '# Republica de Valdaura Civic & Language Portal (https://valdaura.raggiesoft.com)',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distRoot, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(distRoot, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf8');

  console.log(
    `🏔️  [valdaura.raggiesoft.com] Built ${sitemapUrls.length} multilingual routes (bare Valdauràn root + 8 explicit locale trees incl. Classical Roman Latin) into ${distRoot}`
  );
}

/**
 * Verifies every generated HTML file passes consumer-language, zero-sparkle,
 * network-bar, and mobile-hamburger structural checks before touching disk.
 */
function auditRenderedHtml(html, outFile) {
  const visibleMarkup = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const jargonMatch = visibleMarkup.match(BANNED_CONSUMER_JARGON_REGEX);
  if (jargonMatch) {
    throw new Error(`Consumer jargon "${jargonMatch[0]}" detected in ${outFile}`);
  }
  const sparkleMatch = html.match(BANNED_SPARKLE_REGEX);
  if (sparkleMatch) {
    throw new Error(`Forbidden sparkle glyph "${sparkleMatch[0]}" detected in ${outFile}`);
  }
  if (!html.includes('raggiesoft-network.css') || !html.includes('raggiesoft-network.js')) {
    throw new Error(`Missing shared RaggieSoft network bar assets in ${outFile}`);
  }
  if (!html.includes('id="header-navigation-panel"')) {
    throw new Error(`Missing single-hamburger #header-navigation-panel in ${outFile}`);
  }
}

// Optional `--serve` local preview server (`PORT=4329`) with local sibling asset bridge
function startPreviewServer() {
  const port = Number(process.env.PORT || 4329);
  const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.png': 'image/png'
  };

  const server = http.createServer((req, res) => {
    const cleanPath = decodeURIComponent((req.url || '/').split('?')[0]);

    if (cleanPath.startsWith('/__local-assets/')) {
      const relAsset = cleanPath.replace(/^\/__local-assets\//, '');
      const localFile = path.join(localAssetsRoot, relAsset);
      if (localFile.startsWith(localAssetsRoot) && fs.existsSync(localFile) && fs.statSync(localFile).isFile()) {
        const ext = path.extname(localFile).toLowerCase();
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        res.end(fs.readFileSync(localFile));
        return;
      }
    }

    const candidates = [
      path.join(distRoot, cleanPath),
      path.join(distRoot, `${cleanPath}.html`),
      path.join(distRoot, cleanPath, 'index.html')
    ];
    for (const candidate of candidates) {
      if (candidate.startsWith(distRoot) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        const ext = path.extname(candidate).toLowerCase();
        let body = fs.readFileSync(candidate);
        if (ext === '.html' && fs.existsSync(localAssetsRoot)) {
          body = Buffer.from(
            body.toString('utf8').replace(/https:\/\/assets\.raggiesoft\.com\//g, '/__local-assets/'),
            'utf8'
          );
        }
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        res.end(body);
        return;
      }
    }
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(path.join(distRoot, '404.html')));
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`🏔️  Previewing Republica de Valdaura at http://127.0.0.1:${port}`);
  });
}

buildSite();
if (process.argv.includes('--serve')) {
  startPreviewServer();
}
