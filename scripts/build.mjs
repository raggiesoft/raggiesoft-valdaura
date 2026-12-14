#!/usr/bin/env node
/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: scripts/build.mjs
 * Property: https://valdaura.raggiesoft.com (Republica de Valdaura Civic Portal)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (HOW THIS MULTILINGUAL STATIC & PWA COMPILER WORKS):
 *   This zero-dependency Node.js script compiles `valdaura.raggiesoft.com`
 *   into pre-rendered HTML5 pages, an offline-capable 9-language Progressive
 *   Web App (`/learn/lexicon`), and `/api/lexicon.json` inside `./dist/`.
 *
 *   1. Option 1 Native Landing + Clean English Root OpenGraph + `/x-valdauran`:
 *      - Visiting bare `/`, `/history`, `/government`, `/transit`, `/learn`,
 *        or `/learn/lexicon` opens `<body>` in **100% Native `Valdauràn`**
 *        with a one-click browser-matched flag switch banner—while `<head>` on
 *        those bare root URLs serves **readable English OpenGraph cards**!
 *      - Visiting `/x-valdauran/...` serves Native `Valdauràn` in BOTH `<body>`
 *        and `<head>` OpenGraph cards.
 *      - Visiting `/en-gb`, `/en-us`, `/en-ca`, `/de`, `/fr`, `/fr-ca`, or `/la`
 *        serves full localized `<body>` and localized `<head>` social cards!
 *
 *   2. Offline-First 9×9 Lexicòn Valdauràn PWA (`/learn/lexicon`):
 *      - Generates crisp PNG app icons (`192×192`, `512×512`, `180×180`) using
 *        Node's built-in `zlib` PNG encoder, localized `manifest.webmanifest`
 *        files, and a root `/sw.js` offline Service Worker.
 *
 *   3. Five Automatic Build-Time Safety Gates:
 *      - Gate A: 100% translation key parity across all 8 locales.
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
import zlib from 'node:zlib';

import { FACTS, IMAGES, ORIGINS } from '../src/data/facts.mjs';
import { CORPUS_SEGMENTS } from '../src/data/corpus/index.mjs';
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
  ALL_NINE_DICTIONARY_LANGUAGES,
  ARTICLE_AND_NOUN_SUMMARY,
  DICTIONARY_UI_TEXT,
  LEARNER_DICTIONARY_ENTRIES,
  LEARNER_SOURCE_LANGUAGES,
  PRONOUN_PERSONS,
  REGIONAL_CHALKBOARD_ROWS,
  VALDAURAN_QUIZ_ITEMS,
  VERB_PARADIGMS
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
const NETWORK_ASSET_VERSION = '20261214a';
const GA_MEASUREMENT_ID = 'G-P9RG9JVYB6';
const BUILD_ISO_DATE = new Date().toISOString().slice(0, 10);

// Automated Consumer-Jargon & Permanent Zero-Sparkle Guardrails
const BANNED_CONSUMER_JARGON_REGEX =
  /\b(?:AMD64|ARM64|x86_64|Inno\s+Setup|WebVTT|HUMAN_VERIFIED|Named\s+Pipes|Zero-Database|Flat-File|WCAG|Section\s+508|localStorage|prefers-color-scheme|Choose\s+Your\s+Own\s+Adventure|CYOA)\b|\.vtt\b/i;

const BANNED_SPARKLE_REGEX =
  /(?:\bph-(?:sparkles?|magic-wand)\b|\bfa-(?:[a-z0-9-]+-)?sparkles?\b|\bfa-stars\b|\bbi-stars\b|\blucide-sparkles?\b|\u2728)/u;

// ----------------------------------------------------------------------------
// 1B. DETERMINISTIC NODE `ZLIB` PNG & SVG EMBLEM GENERATOR FOR PWA ICONS
// ----------------------------------------------------------------------------
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32Buffer(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC32_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makePngChunk(type, data) {
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32Buffer(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

/**
 * Renders a crisp Alpine royal-azure, gold, and crimson *Lexicòn Valdauràn*
 * app icon (`180×180`, `192×192`, or `512×512` RGBA PNG) with zero external
 * binary dependencies.
 */
function createLexiconPwaPng(size) {
  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  const pad = Math.round(size * 0.08);
  const radius = Math.round(size * 0.2);

  for (let y = 0; y < size; y++) {
    const rowStart = y * stride;
    raw[rowStart] = 0; // Filter type 0 (None)
    for (let x = 0; x < size; x++) {
      const px = rowStart + 1 + x * 4;
      // Rounded-square hit test
      const inLeft = x < pad + radius;
      const inRight = x >= size - pad - radius;
      const inTop = y < pad + radius;
      const inBottom = y >= size - pad - radius;
      let inside = x >= pad && x < size - pad && y >= pad && y < size - pad;
      if (inside && (inLeft || inRight) && (inTop || inBottom)) {
        const cx = inLeft ? pad + radius : size - pad - radius - 1;
        const cy = inTop ? pad + radius : size - pad - radius - 1;
        const dx = x - cx;
        const dy = y - cy;
        inside = dx * dx + dy * dy <= radius * radius;
      }

      if (!inside) {
        raw[px] = 9;
        raw[px + 1] = 20;
        raw[px + 2] = 34;
        raw[px + 3] = 255;
        continue;
      }

      // Deep civic navy gradient background + gold border frame
      const normY = (y - pad) / Math.max(1, size - pad * 2);
      let r = Math.round(14 + normY * 14);
      let g = Math.round(42 + normY * 34);
      let b = Math.round(88 + normY * 52);

      const borderW = Math.max(2, Math.round(size * 0.028));
      const isBorder =
        x < pad + borderW ||
        x >= size - pad - borderW ||
        y < pad + borderW ||
        y >= size - pad - borderW;

      if (isBorder) {
        r = 240;
        g = 180;
        b = 41;
      }

      // Top tricolor ribbon inside the card (Blau-Azur / Aur / Carmesì)
      const bandTop = Math.round(size * 0.17);
      const bandH = Math.max(3, Math.round(size * 0.045));
      if (x >= size * 0.2 && x < size * 0.8) {
        if (y >= bandTop && y < bandTop + bandH) {
          r = 29;
          g = 104;
          b = 196;
        } else if (y >= bandTop + bandH && y < bandTop + bandH * 2) {
          r = 240;
          g = 180;
          b = 41;
        } else if (y >= bandTop + bandH * 2 && y < bandTop + bandH * 3) {
          r = 184;
          g = 29;
          b = 42;
        }
      }

      // Open Alpine Lexicon Book Motif in warm ivory + golden spine
      const bookTop = Math.round(size * 0.36);
      const bookBot = Math.round(size * 0.78);
      const bookLeft = Math.round(size * 0.21);
      const bookRight = Math.round(size * 0.79);
      const midX = Math.floor(size / 2);
      if (x >= bookLeft && x <= bookRight && y >= bookTop && y <= bookBot) {
        const archOffset = Math.round(Math.abs(x - midX) * 0.08);
        if (y >= bookTop + archOffset && y <= bookBot - Math.max(0, 6 - archOffset)) {
          r = 248;
          g = 246;
          b = 241;
          // Golden center spine
          if (Math.abs(x - midX) <= Math.max(2, Math.round(size * 0.018))) {
            r = 240;
            g = 180;
            b = 41;
          } else {
            // Crisp dictionary entry lines on left & right pages
            const relY = (y - bookTop) / Math.max(1, bookBot - bookTop);
            const lineSlot = Math.floor(relY * 9);
            const inTextMargin =
              (x > bookLeft + size * 0.045 && x < midX - size * 0.045) ||
              (x > midX + size * 0.045 && x < bookRight - size * 0.045);
            if (inTextMargin && lineSlot % 2 === 1 && relY > 0.16 && relY < 0.86) {
              r = 22;
              g = 67;
              b = 126;
            }
          }
        }
      }

      raw[px] = r;
      raw[px + 1] = g;
      raw[px + 2] = b;
      raw[px + 3] = 255;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // 8-bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw, { level: 9 });
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    signature,
    makePngChunk('IHDR', ihdr),
    makePngChunk('IDAT', compressed),
    makePngChunk('IEND', Buffer.alloc(0))
  ]);
}

function createLexiconEmblemSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Lexicòn Valdauràn">
  <rect width="128" height="128" rx="26" fill="#0c2240"/>
  <rect x="6" y="6" width="116" height="116" rx="21" fill="#133869" stroke="#f0b429" stroke-width="4"/>
  <rect x="26" y="20" width="76" height="6" rx="2" fill="#2b7de9"/>
  <rect x="26" y="26" width="76" height="6" fill="#f0b429"/>
  <rect x="26" y="32" width="76" height="6" rx="2" fill="#c81e2b"/>
  <path d="M24 48 C40 44, 54 46, 64 52 C74 46, 88 44, 104 48 L104 98 C88 94, 74 96, 64 102 C54 96, 40 94, 24 98 Z" fill="#f8f6f1" stroke="#f0b429" stroke-width="3"/>
  <line x1="64" y1="51" x2="64" y2="101" stroke="#c78d12" stroke-width="3.5"/>
  <line x1="32" y1="60" x2="56" y2="60" stroke="#16437e" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="32" y1="70" x2="54" y2="70" stroke="#16437e" stroke-width="3" stroke-linecap="round"/>
  <line x1="32" y1="80" x2="56" y2="80" stroke="#c81e2b" stroke-width="3" stroke-linecap="round"/>
  <line x1="72" y1="60" x2="96" y2="60" stroke="#16437e" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="72" y1="70" x2="94" y2="70" stroke="#16437e" stroke-width="3" stroke-linecap="round"/>
  <line x1="72" y1="80" x2="96" y2="80" stroke="#c78d12" stroke-width="3" stroke-linecap="round"/>
</svg>\n`;
}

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

function serializeEmbeddedJson(payload) {
  return JSON.stringify(payload).replace(/</g, '\\u003c');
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

function buildLocalizedHref(_urlPrefix, routeSlug) {
  return !routeSlug || routeSlug === '/' ? '/' : routeSlug;
}

/**
 * Builds a clean, slug-free cross-portal URL to `pieralta.raggiesoft.com` (or
 * back to `valdaura.raggiesoft.com`). Nginx resolves the visitor's active
 * language directly from the shared `.raggiesoft.com` cookie (`rs_valdaura_locale`).
 */
function buildSisterHref(sisterOrigin, _urlPrefix, routeSlug = '/') {
  const pathPart = buildLocalizedHref('', routeSlug);
  return pathPart === '/' ? sisterOrigin : `${sisterOrigin}${pathPart}`;
}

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

function hasWindowsReleaseInstallers() {
  return fs.existsSync(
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
  );
}

// ----------------------------------------------------------------------------
// 3. PAGE CONTENT RENDERERS (`/`, `/history`, `/government`, `/transit`, `/learn`, `/learn/lexicon`)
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
          <a class="btn-outline-light" href="${escapeHtml(buildSisterHref(ORIGINS.pieralta, urlPrefix, '/'))}">${escapeHtml(t.home.ctaCastlePortal)}</a>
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
            <a class="btn-azure" href="${escapeHtml(buildSisterHref(ORIGINS.pieralta, urlPrefix, '/'))}">${escapeHtml(t.nav.castleCta)}</a>
            <a class="btn-surface" href="${escapeHtml(ORIGINS.books)}/pieralta">${escapeHtml(t.nav.bookCta)}</a>
          </div>
        </div>
      </div>
    </section>`;
}

function renderHistoryPage(t, urlPrefix = '', localeCode = 'en-gb') {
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
            <strong class="civic-card-title"><a href="${escapeHtml(buildSisterHref(ORIGINS.pieralta, urlPrefix, '/checkpoint-delta'))}">Checkpoint Delta Museum &amp; Preserve</a></strong>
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

function renderTransitPage(t, urlPrefix = '', localeCode = 'en-gb') {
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
          <a class="btn-gold" href="${escapeHtml(buildSisterHref(ORIGINS.pieralta, urlPrefix, '/visit'))}">${escapeHtml(t.nav.castleCta)}</a>
        </div>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.puontAurelCentral)}" width="1200" height="675" fetchpriority="high" alt="Puont-Aurel Central — Zero-Turnstile Step-Free Concourse" />
        <figcaption>${escapeHtml(FACTS.centralStation)} — ${escapeHtml(FACTS.platformHeightMm)} level boarding &amp; glass platform lifts.</figcaption>
      </figure>
    </section>

    <section class="section-block" aria-labelledby="tpv-planner-heading">
      <div
        class="compiler-sandbox"
        data-tpv-planner
        data-fare-label-tpv="${escapeHtml(planUi.fareLabel)}"
        data-fare-label-intl="${escapeHtml(planUi.intlFareLabel)}"
        data-fare-free="${escapeHtml(planUi.fareFreeValue)}"
        data-fare-frankfurt="${escapeHtml(planUi.fareFrankfurtValue)}"
        data-fare-plzen="${escapeHtml(planUi.farePlzenValue)}"
        data-fare-both-intl="${escapeHtml(planUi.fareBothIntlValue)}"
        data-fare-same="${escapeHtml(planUi.fareSameStationValue)}"
      >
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
              <span id="tpv-out-fare-label" class="stat-label">${escapeHtml(planUi.fareLabel)}</span>
              <strong id="tpv-out-fare" class="stat-value">${escapeHtml(planUi.fareFreeValue)}</strong>
            </div>
            <div class="stat-card">
              <span class="stat-label">${escapeHtml(planUi.carCompareLabel)}</span>
              <strong class="stat-value">€25.00 / dia</strong>
            </div>
          </div>
          <div id="tpv-out-legs" class="tpv-legs-list">
            <div class="tpv-leg-item"><span class="led-headcode">C1 | CASTÈLD DE PIERALTA | GARA DE PIERALTA-VALD</span><span>07:38–07:45 (7 min · €0.00 TPV) + 4 min level island-platform transfer</span></div>
            <div class="tpv-leg-item"><span class="led-headcode">R1 | GARA DE PIERALTA-VALD | PUONT-AUREL CENTRAL</span><span>07:49–08:08 (19 min · €0.00 TPV · 550 mm level boarding) + 4 min glass lift</span></div>
            <div class="tpv-leg-item"><span class="led-headcode">M1 | PUONT-AUREL CENTRAL | UNIVERSITÀLD NACIONÀLD</span><span>08:12–08:17 (5 min · €0.00 TPV · automated platform screen doors)</span></div>
          </div>
          <p class="tpv-access-footer" style="margin-bottom:0.45rem;">${escapeHtml(planUi.farePolicyNote)}</p>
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

function renderQuizCardsHtml(dictUi, localeCode) {
  return VALDAURAN_QUIZ_ITEMS.map((q, qIdx) => {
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
}

function renderStaticStarterCardsHtml(entriesSlice, defaultSourceLang, dictUi) {
  return entriesSlice
    .map((entry) => {
      const meaning = entry.meanings[defaultSourceLang] || entry.meanings['en-us'];
      const exampleLoc = entry.examples[defaultSourceLang] || entry.examples['en-us'];
      return `
      <article class="dict-entry-card" data-entry-id="${escapeHtml(entry.id)}">
        <div class="dict-card-header">
          <div>
            <span class="dict-cat-tag">${escapeHtml(dictUi.categories[entry.cat] || entry.cat)} · ${escapeHtml(entry.pos)}</span>
            <h3 class="dict-primary-term">${escapeHtml(meaning)}</h3>
            <p class="dict-secondary-term" lang="x-valdauran" translate="no">${escapeHtml(entry.valdauran)}</p>
            <div class="dict-meta-pills">
              <span class="compiled-phonetic">[${escapeHtml(entry.phonetic)}]</span>
              ${entry.ipa ? `<span class="dict-ipa-badge">${escapeHtml(entry.ipa)}</span>` : ''}
              ${entry.plural ? `<span class="dict-ipa-badge">${escapeHtml(dictUi.pluralLabel || 'pl.')} ${escapeHtml(entry.plural)}</span>` : ''}
            </div>
          </div>
          <div class="dict-card-actions">
            <button type="button" class="btn-surface dict-speak-btn" data-speak-text="${escapeHtml(entry.valdauran)}" data-speak-lang="x-valdauran">${escapeHtml(dictUi.hearWord)}</button>
          </div>
        </div>
        <p class="dict-latin-line"><strong>${escapeHtml(dictUi.latinRootLabel)}</strong> <span>${escapeHtml(entry.latin)}</span></p>
        <div class="dict-example-box">
          <p class="dict-ex-va" lang="x-valdauran" translate="no">${escapeHtml(entry.exampleValdauran)}</p>
          <p class="dict-ex-loc">${escapeHtml(exampleLoc)}</p>
        </div>
      </article>`;
    })
    .join('');
}

function renderEmbeddedCorpusScriptTag(dictUi) {
  const payload = {
    languages: ALL_NINE_DICTIONARY_LANGUAGES,
    entries: LEARNER_DICTIONARY_ENTRIES,
    verbParadigms: VERB_PARADIGMS,
    pronounPersons: PRONOUN_PERSONS,
    ui: {
      categories: dictUi.categories,
      hearWord: dictUi.hearWord,
      saveWord: dictUi.saveWord,
      latinRootLabel: dictUi.latinRootLabel,
      pluralLabel: dictUi.pluralLabel,
      countSuffix: dictUi.countSuffix,
      didYouMeanLabel: dictUi.didYouMeanLabel,
      latinFallbackLabel: dictUi.latinFallbackLabel,
      allNineMatrixLabel: dictUi.allNineMatrixLabel
    }
  };
  return `\n    <script id="lexicon-corpus-json" type="application/json">${serializeEmbeddedJson(payload)}</script>`;
}

function renderLearnPage(t, urlPrefix, localeCode) {
  const ruleLang = resolveRuleLangKey(localeCode);
  const lexLang = resolveLexiconLangKey(localeCode);
  const pwaHref = buildLocalizedHref(urlPrefix, '/learn/lexicon');

  const presets = ['Castellum', 'Sororella', 'Petra Alta', 'Porta Aperta', 'Benedictus', 'Noctem', 'Hospitalis', 'Scutum', 'Comes'];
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
    `<button type="button" class="dict-topic-pill" data-dict-cat="saved" aria-pressed="false">${escapeHtml(dictUi.savedOnlyLabel)}</button>`,
    ...categoryKeys.map((catKey) => {
      const count = LEARNER_DICTIONARY_ENTRIES.filter((e) => e.cat === catKey).length;
      return `<button type="button" class="dict-topic-pill" data-dict-cat="${escapeHtml(catKey)}" aria-pressed="false">${escapeHtml(dictUi.categories[catKey])} (${count})</button>`;
    })
  ].join('');

  const starterSlice = LEARNER_DICTIONARY_ENTRIES.slice(0, 24);
  const starterCardsHtml = renderStaticStarterCardsHtml(starterSlice, defaultSourceLang, dictUi);
  const quizCardsHtml = renderQuizCardsHtml(dictUi, localeCode);
  const winInstallersReady = hasWindowsReleaseInstallers();

  return `
    <section class="hero-civic" aria-labelledby="learn-heading">
      <div>
        <span class="eyebrow-badge">${escapeHtml(t.learn.eyebrow)}</span>
        <h1 id="learn-heading" class="hero-title">${escapeHtml(t.learn.title)}</h1>
        <p class="hero-lead">${escapeHtml(t.learn.lead)}</p>
        <div class="cta-row">
          <a class="btn-gold" href="${escapeHtml(pwaHref)}">${escapeHtml(dictUi.openPwaCta)}</a>
        </div>
      </div>
      <figure class="hero-frame">
        <img src="${escapeHtml(IMAGES.renaissanceLibrary)}" width="1200" height="675" fetchpriority="high" alt="15,000-Volume Renaissance Archive Library at Castèld de Pieralta" />
        <figcaption>La Biblioteca de Pieralta — seven centuries of Valdauràn, Latin, German, and French charters.</figcaption>
      </figure>
    </section>

    <section class="section-block" aria-labelledby="desktop-lexicon-heading">
      <div class="civic-card" style="border-left:4px solid var(--accent-gold-bright, #f0b429);">
        <div class="civic-card-body">
          <div style="display:flex;align-items:center;gap:0.85rem;flex-wrap:wrap;">
            <img src="/assets/lexicon-emblem.svg" width="48" height="48" class="pwa-app-emblem" alt="" aria-hidden="true" />
            <div>
              <span class="section-kicker">${escapeHtml(t.learn.desktopEyebrow)}</span>
              <h2 id="desktop-lexicon-heading" class="section-title" style="margin:0.15rem 0 0;">${escapeHtml(t.learn.desktopTitle)}</h2>
            </div>
          </div>
          <p style="margin:0.35rem 0 0.75rem;color:var(--ink-secondary);line-height:1.65;">${escapeHtml(t.learn.desktopBody)}</p>
          <div class="cta-row" style="align-items:center;gap:0.65rem;flex-wrap:wrap;">
            <a class="btn-azure" href="${escapeHtml(pwaHref)}">${escapeHtml(t.learn.pwaLaunchCta)}</a>${
              winInstallersReady
                ? `
            <a class="btn-surface" href="${escapeHtml(`${ORIGINS.assets}/desktop-apps/windows/apps/lexicon-valdauran/releases/v0.1.0/raggiesoft-lexicon-valdauran-v0.1.0-web-setup.exe`)}">${escapeHtml(t.learn.desktopCtaWeb)}</a>
            <a class="btn-surface" href="${escapeHtml(`${ORIGINS.assets}/desktop-apps/windows/apps/lexicon-valdauran/releases/v0.1.0/raggiesoft-lexicon-valdauran-v0.1.0-offline-setup.exe`)}">${escapeHtml(t.learn.desktopCtaOffline)}</a>`
                : ''
            }
            <span class="exhibit-stamp">${escapeHtml(t.learn.desktopBadge)}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" aria-labelledby="learner-dict-heading">
      <div class="compiler-sandbox" id="learner-dictionary" data-learner-dict data-default-source="${escapeHtml(defaultSourceLang)}" data-auto-detect="${localeCode === 'x-valdauran' ? 'true' : 'false'}" data-count-suffix="${escapeHtml(dictUi.countSuffix)}">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.65rem;margin-bottom:0.4rem;">
          <span class="section-kicker" style="margin:0;">${escapeHtml(dictUi.eyebrow)}</span>
          <a class="btn-surface" style="min-height:2.15rem;padding:0.28rem 0.75rem;font-size:0.8rem;" href="${escapeHtml(pwaHref)}">${escapeHtml(dictUi.openPwaCta)} →</a>
        </div>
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

        <div class="dict-cards-grid" data-dict-grid>
          ${starterCardsHtml}
        </div>

        <div class="cta-row" data-dict-more-wrap style="justify-content:center;margin-top:1.25rem;">
          <button type="button" class="btn-surface" data-dict-more-btn>${escapeHtml(dictUi.showMoreBtn)} (${LEARNER_DICTIONARY_ENTRIES.length})</button>
          <a class="btn-azure" href="${escapeHtml(pwaHref)}">${escapeHtml(dictUi.openPwaCta)}</a>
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
    </section>${renderEmbeddedCorpusScriptTag(dictUi)}`;
}

/**
 * Renders the Standalone 5-Workspace Offline-Capable PWA Studio at
 * `/learn/lexicon` (and localized `/<locale>/learn/lexicon`).
 */
function renderLexiconPwaPage(t, urlPrefix, localeCode) {
  const dictUi = DICTIONARY_UI_TEXT[localeCode] || DICTIONARY_UI_TEXT['en-gb'];
  const ruleLang = resolveRuleLangKey(localeCode);
  const learnBackHref = buildLocalizedHref(urlPrefix, '/learn');
  const winInstallersReady = hasWindowsReleaseInstallers();

  const defaultFrom =
    localeCode === 'x-valdauran'
      ? 'en-us'
      : ALL_NINE_DICTIONARY_LANGUAGES.some((l) => l.code === localeCode)
        ? localeCode
        : 'en-us';
  const defaultTo = 'x-valdauran';

  const fromOptionsHtml = ALL_NINE_DICTIONARY_LANGUAGES.map(
    (l) =>
      `<option value="${escapeHtml(l.code)}"${l.code === defaultFrom ? ' selected' : ''}>${escapeHtml(l.label)} — ${escapeHtml(l.nativeName)}</option>`
  ).join('');

  const toOptionsHtml = ALL_NINE_DICTIONARY_LANGUAGES.map(
    (l) =>
      `<option value="${escapeHtml(l.code)}"${l.code === defaultTo ? ' selected' : ''}>${escapeHtml(l.label)} — ${escapeHtml(l.nativeName)}</option>`
  ).join('');

  const categoryKeys = Object.keys(dictUi.categories);
  const categoryPillsHtml = [
    `<button type="button" class="dict-topic-pill" data-pwa-cat="all" aria-pressed="true">${escapeHtml(dictUi.categoryAll)} (${LEARNER_DICTIONARY_ENTRIES.length})</button>`,
    `<button type="button" class="dict-topic-pill" data-pwa-cat="saved" aria-pressed="false">${escapeHtml(dictUi.savedOnlyLabel)}</button>`,
    ...categoryKeys.map((catKey) => {
      const count = LEARNER_DICTIONARY_ENTRIES.filter((e) => e.cat === catKey).length;
      return `<button type="button" class="dict-topic-pill" data-pwa-cat="${escapeHtml(catKey)}" aria-pressed="false">${escapeHtml(dictUi.categories[catKey])} (${count})</button>`;
    })
  ].join('');

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const azButtonsHtml = [
    `<button type="button" class="dict-az-btn" data-pwa-letter="all" aria-pressed="true">${escapeHtml(dictUi.allLettersLabel)}</button>`,
    ...alphabet.map(
      (ch) => `<button type="button" class="dict-az-btn" data-pwa-letter="${ch}" aria-pressed="false">${ch}</button>`
    )
  ].join('');

  const starterCardsHtml = renderStaticStarterCardsHtml(
    LEARNER_DICTIONARY_ENTRIES.slice(0, 24),
    defaultFrom === 'x-valdauran' ? 'en-us' : defaultFrom,
    dictUi
  );

  // Workspace 2: 6-Rule Compiler & Word-by-Word Sentence Glosser
  const compilerPresets = ['Castellum', 'Sororella', 'Fratrem', 'Petra Alta', 'Porta Aperta', 'Benedictus', 'Noctem', 'Hospitalis', 'Scutum', 'Comes'];
  const compilerPresetsHtml = compilerPresets
    .map(
      (word) =>
        `<button type="button" class="preset-chip" data-latin-preset="${escapeHtml(word)}">${escapeHtml(word)}</button>`
    )
    .join('');

  const glosserSentences = [
    'Buon dzòrn! Ma sorèlda e mon fraire prenon el tren gratuìt a Gara de Pieralta-Vald.',
    'Puorta sempre avièrta: en aquèst castèld, tots van al somèt.',
    'Silenci e respèt davant el Memoriàld de las Lanternas Scuras.',
    'Dobrètz la puorta de l’ascensuor, per plazèr.'
  ];
  const glosserPresetsHtml = glosserSentences
    .map(
      (sent, idx) =>
        `<button type="button" class="preset-chip" data-glosser-preset="${escapeHtml(sent)}">#${idx + 1} · ${escapeHtml(sent.slice(0, 38))}…</button>`
    )
    .join('');

  const rulesCardsHtml = COMPILER_RULES.map(
    (r) => `
      <article class="civic-card">
        <div class="civic-card-body">
          <span class="led-headcode">${escapeHtml(r.latinPattern)}</span>
          <h3 class="civic-card-title" style="font-size:1.08rem;">${escapeHtml(r.titles[ruleLang] || r.titles['en-gb'])}</h3>
          <p>${escapeHtml(r.descriptions[ruleLang] || r.descriptions['en-gb'])}</p>
          <p style="font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-muted);margin-top:auto;">${escapeHtml(r.example)}</p>
        </div>
      </article>`
  ).join('');

  // Workspace 3: Verb Conjugation Tables & Article/Noun Summary
  const activeGlossKey = defaultFrom === 'x-valdauran' ? 'en-us' : defaultFrom;
  const pronounBaseKey =
    activeGlossKey === 'de'
      ? 'de'
      : activeGlossKey === 'cs'
        ? 'cs'
        : activeGlossKey === 'la'
          ? 'la'
          : activeGlossKey.startsWith('fr')
            ? 'fr'
            : 'en';

  const verbSelectPillsHtml = VERB_PARADIGMS.map((vp, idx) => {
    const meaning = vp.glosses[activeGlossKey] || vp.glosses['en-us'];
    return `<button type="button" class="dict-lang-pill" data-verb-select="${escapeHtml(vp.id)}" aria-pressed="${idx === 0 ? 'true' : 'false'}"><strong lang="x-valdauran" translate="no">${escapeHtml(vp.infinitive)}</strong><span>(${escapeHtml(meaning)})</span></button>`;
  }).join('');

  const tenseLabels = {
    present: 'Present Indicative (Presènt)',
    past: 'Compound Past (Passàld)',
    imperfect: 'Imperfect (Imperfèit)',
    future: 'Future (Futùr)'
  };

  const verbPanelsHtml = VERB_PARADIGMS.map((vp, idx) => {
    const meaning = vp.glosses[activeGlossKey] || vp.glosses['en-us'];
    const tenseTables = Object.entries(tenseLabels)
      .map(([tenseKey, tenseHeading]) => {
        const forms = vp.tenses[tenseKey] || [];
        const rows = PRONOUN_PERSONS.map((pr, pIdx) => {
          const form = forms[pIdx] || '—';
          const pGloss = pr[pronounBaseKey] || pr.en;
          return `
            <tr>
              <td lang="x-valdauran" translate="no"><strong>${escapeHtml(pr.valdauran)}</strong> <span style="color:var(--ink-muted);font-size:0.78rem;">(${escapeHtml(pGloss)})</span></td>
              <td lang="x-valdauran" translate="no"><strong style="font-family:var(--font-serif);font-size:1.02rem;color:var(--accent-azure);">${escapeHtml(form)}</strong></td>
              <td style="text-align:right;"><button type="button" class="btn-surface" style="min-height:1.85rem;padding:0.15rem 0.55rem;font-size:0.74rem;" data-speak-valdauran="${escapeHtml(`${pr.valdauran.split('/')[0].trim()} ${form}`)}">🔊</button></td>
            </tr>`;
        }).join('');
        return `
          <div class="lexicon-table-wrap" style="margin-top:0;">
            <table class="lexicon-table">
              <thead>
                <tr>
                  <th scope="col" colspan="3">${escapeHtml(tenseHeading)}</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>`;
      })
      .join('');

    return `
      <div data-verb-panel="${escapeHtml(vp.id)}" class="${idx === 0 ? '' : 'hidden'}">
        <div class="civic-callout" style="margin-bottom:1rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
            <div>
              <span class="led-headcode">${escapeHtml(vp.groupLabel)}</span>
              <h3 class="civic-card-title" style="margin-top:0.35rem;"><span lang="x-valdauran" translate="no">${escapeHtml(vp.infinitive)}</span> — ${escapeHtml(meaning)}</h3>
              <p style="margin:0.2rem 0 0;font-family:var(--font-mono);font-size:0.8rem;color:var(--ink-muted);">${escapeHtml(dictUi.latinRootLabel)} ${escapeHtml(vp.latinEtymon)}</p>
            </div>
            <button type="button" class="btn-surface" data-speak-valdauran="${escapeHtml(vp.infinitive)}">${escapeHtml(dictUi.hearWord)}</button>
          </div>
        </div>
        <div class="verb-tenses-grid">
          ${tenseTables}
        </div>
      </div>`;
  }).join('');

  const articleRowsHtml = ARTICLE_AND_NOUN_SUMMARY.map(
    (a) =>
      `<tr><td lang="x-valdauran" translate="no"><strong>${escapeHtml(a.form)}</strong></td><td>${escapeHtml(a.contractions)}</td><td lang="x-valdauran" translate="no">${escapeHtml(a.examples)}</td></tr>`
  ).join('');

  // Workspace 4: 9-Language Regional Chalkboard & 8-Question Quiz
  const chalkboardRowsHtml = REGIONAL_CHALKBOARD_ROWS.map(
    (row) => `
      <tr>
        <td lang="x-valdauran" translate="no"><strong>${escapeHtml(row['x-valdauran'])}</strong></td>
        <td>${escapeHtml(row['en-us'])}</td>
        <td>${escapeHtml(row['en-gb'])}</td>
        <td>${escapeHtml(row['en-ca'])}</td>
        <td>${escapeHtml(row.de)}</td>
        <td>${escapeHtml(row.fr)}</td>
        <td><strong>${escapeHtml(row['fr-ca'])}</strong></td>
        <td>${escapeHtml(row.cs)}</td>
        <td><em>${escapeHtml(row.la)}</em></td>
      </tr>`
  ).join('');

  const quizCardsHtml = renderQuizCardsHtml(dictUi, localeCode);

  return `
    <div class="pwa-app-shell" data-lexicon-pwa>
      <header class="pwa-masthead">
        <div class="pwa-masthead-top">
          <a class="btn-outline-light" style="min-height:2.2rem;padding:0.3rem 0.78rem;font-size:0.8rem;" href="${escapeHtml(learnBackHref)}">${escapeHtml(t.lexiconPwa.backToLearn)}</a>
          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <span class="eyebrow-badge" style="margin:0;">${escapeHtml(t.lexiconPwa.offlineReadyBadge)}</span>
            <button type="button" class="btn-gold hidden" style="min-height:2.2rem;padding:0.3rem 0.85rem;font-size:0.8rem;" data-pwa-install-btn>${escapeHtml(dictUi.installPwaBtn)}</button>
          </div>
        </div>
        <div class="pwa-title-row">
          <img src="/assets/lexicon-emblem.svg" width="52" height="52" class="pwa-app-emblem" alt="" aria-hidden="true" />
          <div>
            <span class="section-kicker" style="color:#fde68a;margin-bottom:0.15rem;">${escapeHtml(t.lexiconPwa.eyebrow)}</span>
            <h1 class="hero-title" style="margin:0;font-size:clamp(1.65rem,3vw,2.35rem);">${escapeHtml(t.lexiconPwa.title)}</h1>
          </div>
        </div>
        <p class="hero-lead" style="margin:0;font-size:0.96rem;max-width:82ch;">${escapeHtml(t.lexiconPwa.lead)}</p>
      </header>

      <div class="pwa-tabs-bar" role="tablist" aria-label="Lexicòn Valdauràn Workspaces">
        <button type="button" role="tab" class="pwa-tab-btn" data-pwa-tab="dictionary" aria-selected="true">${escapeHtml(dictUi.tabDictionary)}</button>
        <button type="button" role="tab" class="pwa-tab-btn" data-pwa-tab="compiler" aria-selected="false">${escapeHtml(dictUi.tabCompiler)}</button>
        <button type="button" role="tab" class="pwa-tab-btn" data-pwa-tab="grammar" aria-selected="false">${escapeHtml(dictUi.tabGrammar)}</button>
        <button type="button" role="tab" class="pwa-tab-btn" data-pwa-tab="chalkboard" aria-selected="false">${escapeHtml(dictUi.tabChalkboard)}</button>
        <button type="button" role="tab" class="pwa-tab-btn" data-pwa-tab="apps" aria-selected="false">${escapeHtml(dictUi.tabApps)}</button>
      </div>

      <!-- WORKSPACE 1: 9×9 ANY-TO-ANY DICTIONARY -->
      <section class="pwa-workspace-panel" data-pwa-panel="dictionary" aria-label="${escapeHtml(dictUi.tabDictionary)}">
        <div class="pwa-pair-grid">
          <div class="compiler-field">
            <label for="pwa-from-lang">${escapeHtml(dictUi.fromLangLabel)}</label>
            <select id="pwa-from-lang" class="compiler-input">${fromOptionsHtml}</select>
          </div>
          <button id="pwa-swap-langs" type="button" class="btn-surface pwa-swap-btn" title="${escapeHtml(dictUi.swapLangsLabel)}" aria-label="${escapeHtml(dictUi.swapLangsLabel)}">⇄</button>
          <div class="compiler-field">
            <label for="pwa-to-lang">${escapeHtml(dictUi.toLangLabel)}</label>
            <select id="pwa-to-lang" class="compiler-input">${toOptionsHtml}</select>
          </div>
        </div>

        <div class="compiler-form-row" style="margin-bottom:0.85rem;">
          <div class="compiler-field">
            <label for="pwa-dict-search">${escapeHtml(dictUi.searchLabel)}</label>
            <input id="pwa-dict-search" class="compiler-input" type="search" placeholder="${escapeHtml(dictUi.searchPlaceholder)}" autocomplete="off" />
          </div>
        </div>

        <div class="dict-topics-row" role="group" aria-label="Topic filters">
          ${categoryPillsHtml}
        </div>

        <div class="dict-az-bar" role="group" aria-label="Alphabet index">
          ${azButtonsHtml}
        </div>

        <p id="pwa-dict-count" class="dict-count-line" aria-live="polite">${LEARNER_DICTIONARY_ENTRIES.length} ${escapeHtml(dictUi.countSuffix)}</p>

        <div id="pwa-dict-grid" class="dict-cards-grid">
          ${starterCardsHtml}
        </div>

        <div id="pwa-more-wrap" class="cta-row" style="justify-content:center;margin-top:1.35rem;">
          <button id="pwa-more-btn" type="button" class="btn-azure">${escapeHtml(dictUi.showMoreBtn)}</button>
        </div>
      </section>

      <!-- WORKSPACE 2: 6-RULE COMPILER & WORD-BY-WORD SENTENCE GLOSSER -->
      <section class="pwa-workspace-panel hidden" data-pwa-panel="compiler" aria-label="${escapeHtml(dictUi.tabCompiler)}">
        <div class="civic-callout" style="margin-bottom:1.5rem;">
          <h2 class="section-title" style="font-size:1.35rem;margin-bottom:0.35rem;">${escapeHtml(dictUi.glosserTitle)}</h2>
          <p class="section-lead" style="margin-bottom:0.85rem;">${escapeHtml(dictUi.glosserLead)}</p>
          <div class="preset-chips-row" role="group" aria-label="Sample Valdauràn sentences">
            ${glosserPresetsHtml}
          </div>
          <div class="compiler-form-row" style="margin-bottom:0.5rem;">
            <div class="compiler-field">
              <label for="pwa-glosser-input">Valdauràn Sentence:</label>
              <input id="pwa-glosser-input" class="compiler-input" type="text" value="${escapeHtml(glosserSentences[0])}" autocomplete="off" />
            </div>
            <button id="pwa-glosser-btn" type="button" class="btn-azure">${escapeHtml(dictUi.glosserBtn)}</button>
          </div>
          <div id="pwa-glosser-output" class="glosser-tokens-grid" aria-live="polite"></div>
        </div>

        <h2 class="section-title" style="font-size:1.35rem;margin-bottom:0.35rem;">${escapeHtml(t.learn.compilerTitle)}</h2>
        <p class="section-lead">${escapeHtml(t.learn.compilerHelp)}</p>
        <div class="preset-chips-row" role="group" aria-label="Latin preset roots">
          ${compilerPresetsHtml}
        </div>
        <div class="compiler-form-row">
          <div class="compiler-field">
            <label for="compiler-latin-input">${escapeHtml(t.learn.compilerInputLabel)}</label>
            <input id="compiler-latin-input" class="compiler-input" type="text" value="Sororella" autocomplete="off" />
          </div>
          <button id="compiler-run-btn" type="button" class="btn-azure">${escapeHtml(t.learn.compilerButton)}</button>
        </div>
        <div class="compiler-result-box" aria-live="polite" style="margin-bottom:1.5rem;">
          <div>
            <span class="stat-label">${escapeHtml(t.learn.compilerOutputLabel)}</span>
            <strong id="compiler-output-word" class="compiled-word-display">Sorèlda</strong>
            <span id="compiler-output-phonetic" class="compiled-phonetic">[soh-RÈL-dah]</span>
          </div>
          <div>
            <span class="stat-label">${escapeHtml(t.learn.compilerStepsLabel)}</span>
            <ol id="compiler-output-steps" class="compiler-steps-list">
              <li>Sororella</li>
              <li>Sorella (haplology)</li>
              <li>Sorèlda (R2: -LL- -&gt; -LD)</li>
            </ol>
          </div>
        </div>

        <div class="cards-grid-3">
          ${rulesCardsHtml}
        </div>
      </section>

      <!-- WORKSPACE 3: GRAMMAR REFERENCE & 8-VERB CONJUGATOR -->
      <section class="pwa-workspace-panel hidden" data-pwa-panel="grammar" aria-label="${escapeHtml(dictUi.tabGrammar)}">
        <h2 class="section-title" style="font-size:1.4rem;margin-bottom:0.35rem;">${escapeHtml(dictUi.verbsTitle)}</h2>
        <p class="section-lead" style="margin-bottom:1rem;">${escapeHtml(dictUi.verbsLead)}</p>

        <div class="verb-pills-bar" role="group" aria-label="Select verb paradigm">
          ${verbSelectPillsHtml}
        </div>

        ${verbPanelsHtml}

        <div style="margin-top:2rem;">
          <h3 class="section-title" style="font-size:1.25rem;margin-bottom:0.5rem;">Articles, Contractions &amp; Noun Plural Formation</h3>
          <p class="section-lead" style="margin-bottom:0.85rem;">Valdauràn nouns form their regular plural by adding <strong>-s</strong> (<em>la sorèlda → las sorèldas</em>, <em>el castèld → els castèlds</em>); stems ending in <em>-s</em> or <em>-tz</em> stay unchanged in the singular and plural.</p>
          <div class="lexicon-table-wrap">
            <table class="lexicon-table">
              <thead>
                <tr>
                  <th scope="col">Valdauràn</th>
                  <th scope="col">Grammatical Role</th>
                  <th scope="col">Example</th>
                </tr>
              </thead>
              <tbody>${articleRowsHtml}</tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- WORKSPACE 4: 9-LANGUAGE REGIONAL CHALKBOARD & 8-QUESTION QUIZ -->
      <section class="pwa-workspace-panel hidden" data-pwa-panel="chalkboard" aria-label="${escapeHtml(dictUi.tabChalkboard)}">
        <h2 class="section-title" style="font-size:1.35rem;margin-bottom:0.35rem;">Nine-Language Regional Vocabulary Chalkboard</h2>
        <p class="section-lead" style="margin-bottom:1rem;">${escapeHtml(t.learn.frenchSidebarBody)}</p>

        <div class="lexicon-table-wrap" style="margin-bottom:2rem;">
          <table class="lexicon-table">
            <thead>
              <tr>
                <th scope="col">Valdauràn</th>
                <th scope="col">EN-US</th>
                <th scope="col">EN-GB</th>
                <th scope="col">EN-CA</th>
                <th scope="col">DE</th>
                <th scope="col">FR (Europe)</th>
                <th scope="col">FR-CA (Sherbrooke)</th>
                <th scope="col">CS (Čeština)</th>
                <th scope="col">Latina Romana</th>
              </tr>
            </thead>
            <tbody>${chalkboardRowsHtml}</tbody>
          </table>
        </div>

        <span class="section-kicker">${escapeHtml(dictUi.quizEyebrow)}</span>
        <h3 class="section-title" style="font-size:1.35rem;margin-bottom:0.35rem;">${escapeHtml(dictUi.quizTitle)}</h3>
        <p class="section-lead" style="margin-bottom:1.1rem;">${escapeHtml(dictUi.quizLead)}</p>
        <div class="cards-grid-2">
          ${quizCardsHtml}
        </div>
      </section>

      <!-- WORKSPACE 5: OFFLINE PWA, WINDOWS DESKTOP & APPLE MULTIPLATFORM APPS -->
      <section class="pwa-workspace-panel hidden" data-pwa-panel="apps" aria-label="${escapeHtml(dictUi.tabApps)}">
        <div class="cards-grid-3" style="margin-bottom:1.5rem;">
          <article class="civic-card">
            <div class="civic-card-body">
              <span class="led-headcode">WEB &amp; OFFLINE PWA</span>
              <h2 class="civic-card-title">${escapeHtml(t.lexiconPwa.pwaCardTitle)}</h2>
              <p>${escapeHtml(t.lexiconPwa.pwaCardBody)}</p>
              <div class="cta-row" style="margin-top:auto;padding-top:0.5rem;">
                <button type="button" class="btn-azure hidden" data-pwa-install-btn>${escapeHtml(dictUi.installPwaBtn)}</button>
                <span class="exhibit-stamp">${escapeHtml(t.lexiconPwa.offlineReadyBadge)}</span>
              </div>
            </div>
          </article>

          <article class="civic-card">
            <div class="civic-card-body">
              <span class="led-headcode">WINDOWS DESKTOP EDITION</span>
              <h2 class="civic-card-title">${escapeHtml(t.lexiconPwa.winCardTitle)}</h2>
              <p>${escapeHtml(t.lexiconPwa.winCardBody)}</p>
              <div class="cta-row" style="margin-top:auto;padding-top:0.5rem;">${
                winInstallersReady
                  ? `
                <a class="btn-azure" href="${escapeHtml(`${ORIGINS.assets}/desktop-apps/windows/apps/lexicon-valdauran/releases/v0.1.0/raggiesoft-lexicon-valdauran-v0.1.0-web-setup.exe`)}">${escapeHtml(t.learn.desktopCtaWeb)}</a>
                <a class="btn-surface" href="${escapeHtml(`${ORIGINS.assets}/desktop-apps/windows/apps/lexicon-valdauran/releases/v0.1.0/raggiesoft-lexicon-valdauran-v0.1.0-offline-setup.exe`)}">${escapeHtml(t.learn.desktopCtaOffline)}</a>`
                  : `<span class="exhibit-stamp">${escapeHtml(t.learn.desktopBadge)}</span>`
              }
              </div>
            </div>
          </article>

          <article class="civic-card">
            <div class="civic-card-body">
              <span class="led-headcode">MAC · IPHONE · IPAD · VISION</span>
              <h2 class="civic-card-title">${escapeHtml(t.lexiconPwa.appleCardTitle)}</h2>
              <p>${escapeHtml(t.lexiconPwa.appleCardBody)}</p>
              <div class="cta-row" style="margin-top:auto;padding-top:0.5rem;">
                <a class="btn-surface" href="${escapeHtml(ORIGINS.books)}/pieralta">${escapeHtml(t.nav.bookCta)}</a>
              </div>
            </div>
          </article>
        </div>

        <div class="civic-callout" role="note">
          <p style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${escapeHtml(t.lexiconPwa.ovaMetadataNote)}</p>
        </div>
      </section>
    </div>${renderEmbeddedCorpusScriptTag(dictUi)}`;
}

function renderNotFoundPage(t) {
  return `
    <section class="civic-callout" style="margin-top:1.5rem;">
      <span class="section-kicker">404 · TPV Network Notice</span>
      <h1 class="section-title">Quai Non Trovàld — Platform Not Found</h1>
      <p style="color:var(--ink-secondary);margin:0 0 1.15rem;">
        Return to the Republica de Valdaura portal, open Lexicòn Valdauràn, or visit Castèld de Pieralta.
      </p>
      <div class="cta-row">
        <a class="btn-azure" href="/">${escapeHtml(t.nav.home)}</a>
        <a class="btn-gold" href="/learn/lexicon">Lexicòn Valdauràn</a>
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
  manifestHref = null,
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

  const pwaHeadMeta = manifestHref
    ? `\n  <link rel="manifest" href="${escapeHtml(manifestHref)}" />\n  <link rel="apple-touch-icon" href="/assets/lexicon-apple-touch-icon.png" />\n  <meta name="theme-color" content="#0c2240" />\n  <meta name="apple-mobile-web-app-capable" content="yes" />\n  <meta name="apple-mobile-web-app-title" content="Lexicòn" />`
    : '';

  let hreflangLinksHtml = '';
  if (indexable) {
    const cleanRoutePath = buildLocalizedHref('', routeSlug);
    const alternates = [
      `<link rel="alternate" hreflang="x-default" href="${escapeHtml(`${SITE_ORIGIN}${cleanRoutePath}`)}" />`,
      ...LOCALE_DEFINITIONS.map(
        (d) =>
          `<link rel="alternate" hreflang="${escapeHtml(d.hreflang)}" href="${escapeHtml(`${SITE_ORIGIN}${cleanRoutePath}?lang=${encodeURIComponent(d.code)}`)}" />`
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
      const href = buildLocalizedHref('', item.slug);
      const isCurrent =
        routeSlug === item.slug || (item.slug === '/learn' && routeSlug === '/learn/lexicon');
      const currentAttr = isCurrent ? ' aria-current="page"' : '';
      return `<li><a class="nav-pill" href="${escapeHtml(href)}"${currentAttr}>${escapeHtml(item.label)}</a></li>`;
    })
    .join('');

  const effectiveSlug = routeSlug || '/';
  const explicitLocaleCode = indexable ? localeDef.code : '';
  const isRootDefaultAttr = showSwitchBanner ? ' data-is-root-default="true"' : '';

  const flagPillsHtml = LOCALE_DEFINITIONS.map((def) => {
    const switchHref = `${effectiveSlug}?lang=${encodeURIComponent(def.code)}`;
    const isCurrent = localeDef.code === def.code && !showSwitchBanner;
    return `<a class="flag-pill" data-set-locale="${escapeHtml(def.code)}" href="${escapeHtml(switchHref)}" lang="${escapeHtml(def.htmlLang)}" title="${escapeHtml(def.nativeName)}" aria-label="${escapeHtml(def.nativeName)}"${isCurrent ? ' aria-current="true"' : ''}>${FLAG_SVGS[def.code]}<span class="flag-pill-name">${escapeHtml(def.nativeName)}</span><span class="flag-pill-code">${escapeHtml(def.shortCode)}</span></a>`;
  }).join('');

  const switchBannerHtml = showSwitchBanner
    ? `
  <aside class="valdauran-switch-banner" data-locale-switch-banner data-recommended-text="★" aria-label="Language switch">
    <div class="valdauran-switch-inner">
      <span><strong>Valdauràn</strong> — ${escapeHtml(bodyLocale.meta.switchBannerLabel)}</span>
      <div class="switch-banner-flags">
        ${LOCALE_DEFINITIONS.filter((d) => d.code !== 'x-valdauran')
          .map((d) => {
            const chipSwitchHref = `${effectiveSlug}?lang=${encodeURIComponent(d.code)}`;
            return `<a class="switch-flag-chip" data-switch-locale="${escapeHtml(d.code)}" data-set-locale="${escapeHtml(d.code)}" href="${escapeHtml(chipSwitchHref)}" lang="${escapeHtml(d.htmlLang)}">${FLAG_SVGS[d.code]}<span>${escapeHtml(d.nativeName)}</span></a>`;
          })
          .join('')}
      </div>
    </div>
  </aside>`
    : '';

  return `<!DOCTYPE html>
<html lang="${escapeHtml(localeDef.htmlLang)}"${translateAttrs} data-lamp-mode="auto" data-site-locale="${escapeHtml(explicitLocaleCode)}"${isRootDefaultAttr}>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />${googleNoTranslateMeta}
  <title>${escapeHtml(safeTitle)}</title>
  <meta name="description" content="${escapeHtml(safeDesc)}" />
  <meta name="robots" content="${escapeHtml(robots)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />${hreflangLinksHtml}
  <link rel="icon" type="image/svg+xml" href="${escapeHtml(IMAGES.nationalFlagSvg)}" />${pwaHeadMeta}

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
      var LOCALE_KEY = 'rs_valdaura_locale';
      var PORTAL_VALID = { 'x-valdauran': 1, 'en-gb': 1, 'en-us': 1, 'en-ca': 1, de: 1, fr: 1, 'fr-ca': 1, la: 1 };
      var NETWORK_VALID = { 'x-valdauran': 1, 'en-gb': 1, 'en-us': 1, 'en-ca': 1, de: 1, fr: 1, 'fr-ca': 1, cs: 1, la: 1 };
      var EXPLICIT = ${JSON.stringify(explicitLocaleCode)};
      var ROUTE_SLUG = ${JSON.stringify(effectiveSlug)};
      var IS_INDEXABLE = ${JSON.stringify(Boolean(indexable))};

      try {
        var curHost = (window.location.hostname || '').toLowerCase();
        if (curHost.slice(-15) === '.raggiesoft.com') {
          document.cookie = LOCALE_KEY + '=; Path=/; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT';
          document.cookie = LOCALE_KEY + '=; Path=/; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; Secure';
        }
      } catch (e0) {}

      function readCookieLocale() {
        try {
          var parts = (document.cookie || '').split(';');
          for (var i = 0; i < parts.length; i++) {
            var kv = parts[i].trim();
            if (kv.indexOf(LOCALE_KEY + '=') === 0) {
              var val = decodeURIComponent(kv.slice(LOCALE_KEY.length + 1)).toLowerCase();
              if (NETWORK_VALID[val]) return val;
            }
          }
        } catch (e) {}
        return '';
      }

      function readSavedLocale() {
        var fromCookie = readCookieLocale();
        if (fromCookie) return fromCookie;
        try {
          var fromStorage = (window.localStorage.getItem(LOCALE_KEY) || '').toLowerCase();
          if (NETWORK_VALID[fromStorage]) return fromStorage;
        } catch (e) {}
        return '';
      }

      function writeSavedLocale(code) {
        if (!NETWORK_VALID[code]) return;
        try {
          var host = (window.location.hostname || '').toLowerCase();
          var isShared = host === 'raggiesoft.com' || host.slice(-15) === '.raggiesoft.com';
          var dom = isShared ? '; Domain=.raggiesoft.com' : '';
          var sec = window.location.protocol === 'https:' ? '; Secure' : '';
          document.cookie = LOCALE_KEY + '=' + encodeURIComponent(code) + dom + '; Path=/; Max-Age=31536000; SameSite=Lax' + sec;
        } catch (e) {}
        try {
          window.localStorage.setItem(LOCALE_KEY, code);
        } catch (e2) {}
      }

      try {
        var m = window.localStorage.getItem('rs_valdaura_lamp_mode');
        if (m === 'light' || m === 'dark') {
          document.documentElement.setAttribute('data-lamp-mode', m);
        }
      } catch (e3) {}

      var requestedLang = '';
      var cleanSearch = window.location.search || '';
      try {
        if (cleanSearch) {
          var sp = new window.URLSearchParams(cleanSearch);
          var ql = (sp.get('lang') || sp.get('locale') || '').toLowerCase();
          if (NETWORK_VALID[ql]) {
            requestedLang = ql;
            sp.delete('lang');
            sp.delete('locale');
            var rem = sp.toString();
            cleanSearch = rem ? ('?' + rem) : '';
          }
        }
      } catch (e4) {}

      if (requestedLang) {
        writeSavedLocale(requestedLang);
        if (window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', window.location.pathname + cleanSearch + (window.location.hash || ''));
        }
        if (IS_INDEXABLE && PORTAL_VALID[requestedLang] && (EXPLICIT !== requestedLang || ${JSON.stringify(Boolean(showSwitchBanner))})) {
          window.location.reload();
        }
        return;
      }

      var saved = readSavedLocale();
      if (saved && NETWORK_VALID[saved]) {
        writeSavedLocale(saved);
        if (IS_INDEXABLE && PORTAL_VALID[saved] && (EXPLICIT !== saved || (${JSON.stringify(Boolean(showSwitchBanner))} && saved === 'x-valdauran'))) {
          try {
            var guardKey = 'rs_valdaura_sync_' + saved + '_' + window.location.pathname;
            if (!window.sessionStorage.getItem(guardKey)) {
              window.sessionStorage.setItem(guardKey, '1');
              window.location.reload();
              return;
            }
          } catch (e5) {}
        } else {
          try {
            window.sessionStorage.removeItem('rs_valdaura_sync_' + saved + '_' + window.location.pathname);
          } catch (e6) {}
        }
      }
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
        <li><a href="${escapeHtml(buildSisterHref(ORIGINS.valdaura, urlPrefix, '/'))}" aria-current="page" class="is-active">🏔️ Valdaura</a></li>
        <li><a href="${escapeHtml(buildSisterHref(ORIGINS.pieralta, urlPrefix, '/'))}">🏰 Pieralta</a></li>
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
        <li><a href="${escapeHtml(buildLocalizedHref(urlPrefix, '/learn/lexicon'))}">Lexicòn Valdauràn</a></li>
        <li><a href="${escapeHtml(buildSisterHref(ORIGINS.pieralta, urlPrefix, '/'))}">${escapeHtml(bodyLocale.nav.castleCta)}</a></li>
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
// 5. COMPILE ALL 54 MULTILINGUAL ROUTES, PWA ASSETS, & `/api/lexicon.json`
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

  // Deterministically generate PWA icons & vector emblem
  fs.writeFileSync(path.join(distRoot, 'assets', 'lexicon-emblem.svg'), createLexiconEmblemSvg(), 'utf8');
  fs.writeFileSync(path.join(distRoot, 'assets', 'lexicon-apple-touch-icon.png'), createLexiconPwaPng(180));
  fs.writeFileSync(path.join(distRoot, 'assets', 'lexicon-icon-192.png'), createLexiconPwaPng(192));
  fs.writeFileSync(path.join(distRoot, 'assets', 'lexicon-icon-512.png'), createLexiconPwaPng(512));

  const cssHref = `/assets/${cssFileName}`;
  const jsHref = `/assets/${jsFileName}`;

  const interpolatedLocales = {};
  for (const [code, tree] of Object.entries(LOCALES_BY_CODE)) {
    interpolatedLocales[code] = interpolateFacts(tree, code);
  }

  const enGb = interpolatedLocales['en-gb'];
  const xValdauranDef = LOCALE_DEFINITIONS.find((d) => d.code === 'x-valdauran');

  const renderTargets = [
    {
      outPrefix: '',
      isRootDefault: true,
      localeDef: xValdauranDef,
      bodyLocale: interpolatedLocales['x-valdauran'],
      headLocale: enGb,
      headOgLocale: 'en_GB',
      showSwitchBanner: true
    },
    ...LOCALE_DEFINITIONS.map((def) => ({
      outPrefix: `/_locales/${def.code}`,
      isRootDefault: false,
      localeDef: def,
      bodyLocale: interpolatedLocales[def.code],
      headLocale: interpolatedLocales[def.code],
      headOgLocale: def.ogLocale,
      showSwitchBanner: false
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
      renderFn: (t, prefix, code) => renderHistoryPage(t, prefix, code)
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
      renderFn: (t, prefix, code) => renderTransitPage(t, prefix, code)
    },
    {
      slug: '/learn',
      sectionKey: 'learn',
      ogImage: IMAGES.ogHome,
      ogImageAlt: 'Learn Valdauràn — 9-Language Dictionary, 6-Rule Sound-Shift Compiler & Phrasebook',
      isPwaLinked: true,
      renderFn: (t, prefix, code) => renderLearnPage(t, prefix, code)
    },
    {
      slug: '/learn/lexicon',
      sectionKey: 'lexiconPwa',
      ogImage: IMAGES.ogHome,
      ogImageAlt: 'Lexicòn Valdauràn — 9-Language Offline Dictionary, Verb Tables & Sound-Law Studio',
      isPwaRoute: true,
      renderFn: (t, prefix, code) => renderLexiconPwaPage(t, prefix, code)
    }
  ];

  // Validate all x-valdauran strings inside dictionary, verb paradigms & civic exhibits
  validateValdauranStrings(
    flattenLocaleTree({
      dictUi: DICTIONARY_UI_TEXT['x-valdauran'],
      entries: LEARNER_DICTIONARY_ENTRIES.map((e) => ({
        v: e.valdauran,
        p: e.plural || '',
        ex: e.exampleValdauran
      })),
      verbs: VERB_PARADIGMS.map((vp) => ({
        inf: vp.infinitive,
        forms: vp.tenses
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
  const pwaPrecacheRoutes = ['/learn', '/learn/lexicon'];

  // Emit single clean `manifest.webmanifest` & `/learn/lexicon-valdauran` alias once at root
  const manifestPath = '/learn/lexicon/manifest.webmanifest';
  const pwaStartUrl = '/learn/lexicon';
  const webManifest = {
    id: pwaStartUrl,
    name: 'Lexicòn Valdauràn — 9-Language Reference Dictionary',
    short_name: 'Lexicòn',
    description: clampMetaText(enGb.lexiconPwa.seoDesc, 155),
    lang: 'en-GB',
    start_url: pwaStartUrl,
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#091422',
    theme_color: '#0c2240',
    categories: ['education', 'books', 'reference'],
    icons: [
      {
        src: '/assets/lexicon-icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable'
      },
      {
        src: '/assets/lexicon-icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable'
      },
      {
        src: '/assets/lexicon-emblem.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any'
      }
    ]
  };
  const manifestFullOut = path.join(distRoot, manifestPath.replace(/^\//, ''));
  fs.mkdirSync(path.dirname(manifestFullOut), { recursive: true });
  fs.writeFileSync(manifestFullOut, JSON.stringify(webManifest, null, 2) + '\n', 'utf8');

  const aliasOut = path.join(distRoot, 'learn/lexicon-valdauran/index.html');
  fs.mkdirSync(path.dirname(aliasOut), { recursive: true });
  fs.writeFileSync(
    aliasOut,
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><meta http-equiv="refresh" content="0; url=${escapeHtml(pwaStartUrl)}"/><link rel="canonical" href="${escapeHtml(`${SITE_ORIGIN}${pwaStartUrl}`)}"/><title>Lexicòn Valdauràn</title></head><body><p><a href="${escapeHtml(pwaStartUrl)}">Continue to Lexicòn Valdauràn</a></p></body></html>\n`,
    'utf8'
  );

  for (const target of renderTargets) {
    for (const route of routeSpecs) {
      const canonicalPath = buildLocalizedHref('', route.slug);
      const diskPath = target.outPrefix
        ? `${target.outPrefix}${route.slug === '/' ? '' : route.slug}`
        : canonicalPath;
      const outFile =
        diskPath === '/'
          ? 'index.html'
          : `${diskPath.replace(/^\//, '')}/index.html`;

      const headSection = target.headLocale[route.sectionKey];
      const mainHtml = route.renderFn(target.bodyLocale, '', target.localeDef.code);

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
          : route.isPwaRoute
            ? {
                '@context': 'https://schema.org',
                '@type': 'WebApplication',
                name: 'Lexicòn Valdauràn',
                applicationCategory: 'EducationalApplication',
                operatingSystem: 'All',
                url: `${SITE_ORIGIN}${canonicalPath}`,
                inLanguage: target.localeDef.htmlLang,
                description: clampMetaText(headSection.seoDesc, 155),
                offers: {
                  '@type': 'Offer',
                  price: '0.00',
                  priceCurrency: 'EUR'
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
        urlPrefix: '',
        routeSlug: route.slug,
        canonicalPath,
        bodyLocale: target.bodyLocale,
        headSeoTitle: headSection.seoTitle,
        headSeoDesc: headSection.seoDesc,
        headOgLocale: target.headOgLocale,
        ogImage: route.ogImage,
        ogImageAlt: route.ogImageAlt,
        showSwitchBanner: target.showSwitchBanner,
        manifestHref: route.isPwaRoute || route.isPwaLinked ? manifestPath : null,
        jsonLdObject,
        cssHref,
        jsHref,
        mainHtml
      });

      auditRenderedHtml(html, outFile);

      const fullOut = path.join(distRoot, outFile);
      fs.mkdirSync(path.dirname(fullOut), { recursive: true });
      fs.writeFileSync(fullOut, html, 'utf8');
      if (target.isRootDefault) {
        sitemapUrls.push(`${SITE_ORIGIN}${canonicalPath}`);
      }
    }

    if (!target.isRootDefault) {
      const loc404Html = renderDocumentShell({
        localeDef: target.localeDef,
        urlPrefix: '',
        routeSlug: '',
        canonicalPath: '/404.html',
        bodyLocale: target.bodyLocale,
        headSeoTitle: `404 — ${target.headLocale.meta.siteName}`,
        headSeoDesc: 'Page not found on valdaura.raggiesoft.com.',
        headOgLocale: target.headOgLocale,
        ogImage: IMAGES.ogHome,
        ogImageAlt: 'Republica de Valdaura',
        showSwitchBanner: false,
        robots: 'noindex, follow',
        indexable: false,
        jsonLdObject: null,
        cssHref,
        jsHref,
        mainHtml: renderNotFoundPage(target.bodyLocale)
      });
      auditRenderedHtml(loc404Html, `${target.outPrefix.replace(/^\//, '')}/404.html`);
      const loc404Out = path.join(distRoot, target.outPrefix.replace(/^\//, ''), '404.html');
      fs.mkdirSync(path.dirname(loc404Out), { recursive: true });
      fs.writeFileSync(loc404Out, loc404Html, 'utf8');
    }
  }

  // Emit Offline-First Service Worker (`dist/sw.js`)
  const cacheVersion = `rs-valdaura-lexicon-v3-${cssHash.slice(0, 6)}-${jsHash.slice(0, 6)}`;
  const precacheAssets = [
    cssHref,
    jsHref,
    '/assets/lexicon-emblem.svg',
    '/assets/lexicon-icon-192.png',
    '/assets/lexicon-icon-512.png',
    '/assets/lexicon-apple-touch-icon.png',
    '/api/lexicon.json',
    ...pwaPrecacheRoutes
  ];
  const serviceWorkerJs = `/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: sw.js (Offline Service Worker)
 * Property: https://valdaura.raggiesoft.com/learn/lexicon
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE:
 *   Caches the 9-language Lexicòn Valdauràn Web App, hashed stylesheet, client
 *   engine, and /api/lexicon.json so visitors can look up all 459 headwords,
 *   conjugate verbs, and run the 6-rule Latin compiler completely offline.
 * ============================================================================
 */
var CACHE_NAME = ${JSON.stringify(cacheVersion)};
var PRECACHE_URLS = ${JSON.stringify(precacheAssets, null, 2)};

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_URLS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (k) {
          if (k !== CACHE_NAME && k.indexOf('rs-valdaura-lexicon-') === 0) {
            return caches.delete(k);
          }
          return Promise.resolve();
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.indexOf('/assets/') === 0) {
    event.respondWith(
      caches.match(req).then(function (cached) {
        return cached || fetch(req).then(function (resp) {
          var clone = resp.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, clone); });
          return resp;
        });
      })
    );
    return;
  }

  if (url.pathname.indexOf('/learn') !== -1 || url.pathname === '/api/lexicon.json') {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).then(function (resp) {
        var clone = resp.clone();
        caches.open(CACHE_NAME).then(function (c) { c.put(req, clone); });
        return resp;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match('/learn/lexicon');
        });
      })
    );
  }
});
`;
  fs.writeFileSync(path.join(distRoot, 'sw.js'), serviceWorkerJs, 'utf8');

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

  // Pre-serialize each modular segment JSON endpoint (`/api/segments/<id>.json`) with SHA-256 digest
  // plus `/api/segments/index.json` so desktop and mobile clients can perform fast per-segment delta syncing!
  const segmentsApiDir = path.join(distRoot, 'api', 'segments');
  fs.mkdirSync(segmentsApiDir, { recursive: true });
  const builtSegmentPayloads = CORPUS_SEGMENTS.map((seg) => {
    const segJson =
      JSON.stringify(
        {
          schemaVersion: '2.1.0',
          segmentId: seg.id,
          title: seg.title,
          entryCount: seg.entries.length,
          entries: seg.entries
        },
        null,
        2
      ) + '\n';
    const sha256 = crypto.createHash('sha256').update(segJson, 'utf8').digest('hex');
    fs.writeFileSync(path.join(segmentsApiDir, `${seg.id}.json`), segJson, 'utf8');
    return {
      id: seg.id,
      title: seg.title,
      entryCount: seg.entries.length,
      sha256,
      url: `${SITE_ORIGIN}/api/segments/${seg.id}.json`
    };
  });

  const segmentsIndexPayload = {
    schemaVersion: '2.1.0',
    generatedAt: BUILD_ISO_DATE,
    totalEntries: LEARNER_DICTIONARY_ENTRIES.length,
    languageCount: ALL_NINE_DICTIONARY_LANGUAGES.length,
    segments: builtSegmentPayloads
  };
  fs.writeFileSync(
    path.join(segmentsApiDir, 'index.json'),
    JSON.stringify(segmentsIndexPayload, null, 2) + '\n',
    'utf8'
  );

  // Emit read-only JSON endpoint (`/api/lexicon.json` v2.1.0 — strictly zero comments in JSON!)
  const lexiconApiPayload = {
    schemaVersion: '2.1.0',
    generatedAt: BUILD_ISO_DATE,
    portal: SITE_ORIGIN,
    sisterCastlePortal: ORIGINS.pieralta,
    novelUrl: `${ORIGINS.books}/pieralta`,
    pwaUrl: `${SITE_ORIGIN}/learn/lexicon`,
    segmentsManifestUrl: `${SITE_ORIGIN}/api/segments/index.json`,
    desktopApp: {
      slug: 'lexicon-valdauran',
      name: 'Lexicòn Valdauràn',
      version: '0.1.0',
      entryCount: LEARNER_DICTIONARY_ENTRIES.length,
      languageCount: ALL_NINE_DICTIONARY_LANGUAGES.length,
      applePlatforms: ['macOS', 'iOS', 'iPadOS', 'visionOS'],
      pwaUrl: `${SITE_ORIGIN}/learn/lexicon`,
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
    allLanguages: ALL_NINE_DICTIONARY_LANGUAGES,
    learnerSourceLanguages: LEARNER_SOURCE_LANGUAGES,
    categories: DICTIONARY_UI_TEXT['en-gb'].categories,
    rules: COMPILER_RULES,
    pronounPersons: PRONOUN_PERSONS,
    articleSummary: ARTICLE_AND_NOUN_SUMMARY,
    verbParadigms: VERB_PARADIGMS,
    regionalChalkboard: REGIONAL_CHALKBOARD_ROWS,
    lexicon: VALDAURAN_LEXICON,
    phrasebook: PHRASEBOOK_ENTRIES,
    segments: builtSegmentPayloads,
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
    `🏔️  [valdaura.raggiesoft.com] Built ${sitemapUrls.length} multilingual routes + /learn/lexicon 9×9 Offline PWA (${LEARNER_DICTIONARY_ENTRIES.length} headwords × ${ALL_NINE_DICTIONARY_LANGUAGES.length} languages) into ${distRoot}`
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
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.png': 'image/png'
  };

  const server = http.createServer((req, res) => {
    const parsedReq = new URL(req.url || '/', `http://127.0.0.1:${port}`);
    const cleanPath = decodeURIComponent(parsedReq.pathname || '/');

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

    const qLang = (parsedReq.searchParams.get('lang') || '').toLowerCase();
    const cookieMatch = String(req.headers.cookie || '').match(/(?:^|;\s*)rs_valdaura_locale=([^;]+)/);
    const cLang = cookieMatch ? decodeURIComponent(cookieMatch[1]).toLowerCase() : '';
    const activeLoc = LOCALES_BY_CODE[qLang] ? qLang : (LOCALES_BY_CODE[cLang] ? cLang : '');
    const localeBase = activeLoc ? path.join(distRoot, '_locales', activeLoc) : '';

    const candidates = [
      ...(localeBase ? [path.join(localeBase, cleanPath, 'index.html'), path.join(localeBase, `${cleanPath}.html`)] : []),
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
