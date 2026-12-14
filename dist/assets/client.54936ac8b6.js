/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/client.js
 * Property: https://valdaura.raggiesoft.com (`/learn` & `/learn/lexicon` PWA)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (PROGRESSIVE ENHANCEMENT & OFFLINE PWA ENGINE):
 *   Every page across all 8 website locales on `valdaura.raggiesoft.com` is
 *   pre-rendered as static HTML5 first—so search engines, social share cards,
 *   and assistive readers work immediately even before JavaScript runs.
 *
 *   Once loaded in the browser, this script powers:
 *     1. Daylight / Auto / Evening Lamp Switcher (`data-lamp-mode`).
 *     2. Persistent Language Memory & Cross-Portal `.raggiesoft.com` Sync
 *        between `valdaura.raggiesoft.com` and `pieralta.raggiesoft.com`,
 *        plus Browser-Language Recommendation on the native `Valdauràn` banner.
 *     3. Accessible Desktop Flag Language Picker Popover (`[data-locale-picker]`).
 *     4. Live 6-Rule Vulgar Latin -> Valdauràn Sound-Shift Compiler.
 *     5. Comprehensive 459-Entry, 9-Language Dictionary Engine on both `/learn`
 *        and `/learn/lexicon` — featuring accent-folded & plural/alias-aware
 *        search ("sister" and "sisters" both match `Sorèlda`), relevance
 *        ranking, Levenshtein fuzzy "Closest matches" suggestions, live 6-rule
 *        Latin fallback, ★ Saved Words, and click-to-hear pronunciation
 *        (`autoplay: false`) across all 9 languages.
 *     6. Standalone `/learn/lexicon` 5-Workspace Offline PWA Studio:
 *        - Any-to-Any `9 × 9` (`72`-pair) From/Swap/To translation
 *        - Word-by-Word Valdauràn Sentence Glosser
 *        - Interactive 8-Verb Conjugation Explorer
 *        - Offline Service Worker (`/sw.js`) & `beforeinstallprompt` installer
 *     7. TPV Fare-Free Journey Planner (`/transit`) & Currency Converter (`/history`).
 * ============================================================================
 */
(function () {
  'use strict';

  document.documentElement.setAttribute('data-js-ready', 'true');

  var LAMP_STORAGE_KEY = 'rs_valdaura_lamp_mode';
  var SAVED_WORDS_KEY = 'rs_valdaura_saved_words_v1';
  var SHARED_LOCALE_KEY = 'rs_valdaura_locale';
  var STUDY_LANG_KEY = 'rs_valdaura_study_lang';

  var VALID_SITE_LOCALES = {
    'x-valdauran': 1,
    'en-gb': 1,
    'en-us': 1,
    'en-ca': 1,
    de: 1,
    fr: 1,
    'fr-ca': 1,
    la: 1
  };

  var ALL_NETWORK_LOCALES = {
    'x-valdauran': 1,
    'en-gb': 1,
    'en-us': 1,
    'en-ca': 1,
    de: 1,
    fr: 1,
    'fr-ca': 1,
    cs: 1,
    la: 1
  };

  var SPEECH_LANG_MAP = {
    'x-valdauran': 'it-IT',
    'en-us': 'en-US',
    'en-gb': 'en-GB',
    'en-ca': 'en-CA',
    de: 'de-DE',
    fr: 'fr-FR',
    'fr-ca': 'fr-CA',
    cs: 'cs-CZ',
    la: 'it-IT'
  };

  /* --------------------------------------------------------------------------
   * SHARED STRING & DIACRITIC HELPERS (ACCENT-FOLDED & FUZZY SEARCH)
   * -------------------------------------------------------------------------- */
  function escapeHtmlText(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function foldSearchText(raw) {
    var str = String(raw || '').toLowerCase();
    if (typeof str.normalize === 'function') {
      str = str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    return str
      .replace(/œ/g, 'oe')
      .replace(/æ/g, 'ae')
      .replace(/ß/g, 'ss')
      .replace(/[’‘`']/g, "'")
      .trim();
  }

  function levenshteinDistance(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    if (Math.abs(a.length - b.length) > 4) return 99;
    var prev = [];
    var curr = [];
    var i;
    var j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      curr[0] = i;
      for (j = 1; j <= b.length; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      var tmp = prev;
      prev = curr;
      curr = tmp;
    }
    return prev[b.length];
  }

  function loadSavedWordIds() {
    try {
      var raw = window.localStorage.getItem(SAVED_WORDS_KEY);
      if (!raw) return {};
      var arr = JSON.parse(raw);
      var map = {};
      if (Array.isArray(arr)) {
        for (var i = 0; i < arr.length; i++) {
          if (arr[i]) map[String(arr[i])] = true;
        }
      }
      return map;
    } catch (e) {
      return {};
    }
  }

  function persistSavedWordIds(map) {
    try {
      var list = Object.keys(map).filter(function (k) {
        return !!map[k];
      });
      window.localStorage.setItem(SAVED_WORDS_KEY, JSON.stringify(list));
    } catch (e) {
      /* Ignore storage restrictions in private browsing modes. */
    }
  }

  function speakTextInLanguage(text, langCode) {
    var phrase = String(text || '').trim();
    if (!phrase || !('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      return;
    }
    window.speechSynthesis.cancel();
    var utter = new window.SpeechSynthesisUtterance(phrase);
    utter.lang = SPEECH_LANG_MAP[langCode] || 'it-IT';
    utter.rate = langCode === 'x-valdauran' || langCode === 'la' ? 0.9 : 0.95;
    window.speechSynthesis.speak(utter);
  }

  /* --------------------------------------------------------------------------
   * 1. DAYLIGHT / AUTO / EVENING THEME SWITCHER
   * -------------------------------------------------------------------------- */
  function getSavedLampMode() {
    try {
      var saved = window.localStorage.getItem(LAMP_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (err) {
      /* Ignore storage restrictions in private browsing modes. */
    }
    return 'auto';
  }

  function setLampMode(mode) {
    var normalized = mode === 'light' || mode === 'dark' ? mode : 'auto';
    document.documentElement.setAttribute('data-lamp-mode', normalized);
    try {
      if (normalized === 'auto') {
        window.localStorage.removeItem(LAMP_STORAGE_KEY);
      } else {
        window.localStorage.setItem(LAMP_STORAGE_KEY, normalized);
      }
    } catch (err) {
      /* Safe no-op if storage is unavailable. */
    }

    var buttons = document.querySelectorAll('[data-lamp-btn]');
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute('data-lamp-btn') === normalized;
      buttons[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function initLampSwitcher() {
    setLampMode(getSavedLampMode());
    var buttons = document.querySelectorAll('[data-lamp-btn]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (ev) {
        setLampMode(ev.currentTarget.getAttribute('data-lamp-btn') || 'auto');
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 2. PERSISTENT LANGUAGE MEMORY, `.raggiesoft.com` SYNC & SWITCH BANNER
   * --------------------------------------------------------------------------
   * Checks the shared `.raggiesoft.com` cookie FIRST (so switching languages on
   * `pieralta.raggiesoft.com` is immediately respected here on `valdaura`), and
   * falls back to `localStorage` for offline or localhost preview sessions.
   * -------------------------------------------------------------------------- */
  function purgeLegacyHostCookie() {
    try {
      var curHost = (window.location.hostname || '').toLowerCase();
      if (curHost.slice(-15) === '.raggiesoft.com') {
        document.cookie = SHARED_LOCALE_KEY + '=; Path=/; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        document.cookie = SHARED_LOCALE_KEY + '=; Path=/; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; Secure';
      }
    } catch (e0) {}
  }

  function readCookieLocale() {
    purgeLegacyHostCookie();
    try {
      var parts = (document.cookie || '').split(';');
      for (var i = 0; i < parts.length; i++) {
        var kv = parts[i].trim();
        if (kv.indexOf(SHARED_LOCALE_KEY + '=') === 0) {
          var val = decodeURIComponent(kv.slice(SHARED_LOCALE_KEY.length + 1)).toLowerCase();
          if (ALL_NETWORK_LOCALES[val]) return val;
        }
      }
    } catch (e) {
      /* Safe fallback if cookies are disabled. */
    }
    return '';
  }

  function readSavedSiteLocale() {
    var fromCookie = readCookieLocale();
    if (fromCookie) return fromCookie;
    try {
      var fromStorage = (window.localStorage.getItem(SHARED_LOCALE_KEY) || '').toLowerCase();
      if (ALL_NETWORK_LOCALES[fromStorage]) return fromStorage;
    } catch (e) {
      /* Safe fallback in private browsing modes. */
    }
    return '';
  }

  function writeSavedSiteLocale(code) {
    var normalized = String(code || '').toLowerCase();
    if (!ALL_NETWORK_LOCALES[normalized]) return;
    purgeLegacyHostCookie();
    try {
      var host = (window.location.hostname || '').toLowerCase();
      var isSharedDomain = host === 'raggiesoft.com' || host.slice(-15) === '.raggiesoft.com';
      var domainAttr = isSharedDomain ? '; Domain=.raggiesoft.com' : '';
      var secureAttr = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie =
        SHARED_LOCALE_KEY +
        '=' +
        encodeURIComponent(normalized) +
        domainAttr +
        '; Path=/; Max-Age=31536000; SameSite=Lax' +
        secureAttr;
    } catch (e) {
      /* Ignore cookie restrictions on file:// previews. */
    }
    try {
      window.localStorage.setItem(SHARED_LOCALE_KEY, normalized);
    } catch (e2) {
      /* Ignore storage restrictions in private browsing modes. */
    }
  }

  function stripLocalePathSegment(pathname) {
    var clean = pathname || '/';
    var m = clean.match(/^\/([a-z]{2}(?:-[a-z]{2})?|x-valdauran)(\/.*)?$/i);
    if (m && ALL_NETWORK_LOCALES[m[1].toLowerCase()]) {
      return m[2] || '';
    }
    return clean === '/' ? '' : clean;
  }

  function localizePortalUrl(rawHref, preferredLocale) {
    if (!rawHref || !preferredLocale || !ALL_NETWORK_LOCALES[preferredLocale]) return rawHref;
    try {
      var u = new window.URL(rawHref, window.location.origin);
      var h = u.hostname.toLowerCase().replace(/^www\./, '');
      var p = u.pathname || '/';
      if (h === 'raggiesoft.com') {
        if (p.indexOf('/assets/') === 0 || p === '/sitemap.xml' || p === '/robots.txt') return rawHref;
        var hubSub = stripLocalePathSegment(p);
        u.pathname = preferredLocale === 'en-us' ? (hubSub || '/') : ('/' + preferredLocale + hubSub);
        return u.toString();
      }
      if (h !== 'valdaura.raggiesoft.com' && h !== 'pieralta.raggiesoft.com') {
        return rawHref;
      }
      if (!VALID_SITE_LOCALES[preferredLocale]) return rawHref;
      if (p.indexOf('/api/') === 0 || p.indexOf('/assets/') === 0 || p === '/sw.js' || p === '/404.html') {
        return rawHref;
      }
      var portalSub = stripLocalePathSegment(p);
      u.pathname = '/' + preferredLocale + portalSub;
      return u.toString();
    } catch (e) {
      return rawHref;
    }
  }

  function getAuthoritativeLocale() {
    var saved = readSavedSiteLocale();
    if (saved && ALL_NETWORK_LOCALES[saved]) return saved;
    var explicitCode = (document.documentElement.getAttribute('data-site-locale') || '').toLowerCase();
    if (VALID_SITE_LOCALES[explicitCode]) return explicitCode;
    return '';
  }

  function syncCrossPortalLinks() {
    var activeLocale = getAuthoritativeLocale();
    if (!activeLocale) return;

    var anchors = document.querySelectorAll(
      'a[href^="https://pieralta.raggiesoft.com"], a[href^="https://valdaura.raggiesoft.com"], a[href^="https://raggiesoft.com"]'
    );
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      if (a.hasAttribute('data-set-locale') || a.hasAttribute('data-switch-locale') || a.hasAttribute('data-rs-net-lang')) continue;
      var cur = a.getAttribute('href') || '';
      var next = localizePortalUrl(cur, activeLocale);
      if (next && next !== cur) {
        a.setAttribute('href', next);
      }
    }
  }

  function reconcileOpenTabLocale() {
    var saved = readSavedSiteLocale();
    if (!saved || !VALID_SITE_LOCALES[saved]) return;
    if (window.location.pathname === '/404.html') return;
    var explicitNow = (document.documentElement.getAttribute('data-site-locale') || '').toLowerCase() || 'x-valdauran';
    if (explicitNow !== saved) {
      var sub = stripLocalePathSegment(window.location.pathname);
      var dest = '/' + saved + sub;
      if (window.location.pathname !== dest) {
        window.location.replace(dest + (window.location.search || '') + (window.location.hash || ''));
      }
    }
  }

  function initSharedLocaleMemory() {
    var existing = readSavedSiteLocale();
    if (existing) {
      writeSavedSiteLocale(existing);
    } else {
      var explicitCode = (document.documentElement.getAttribute('data-site-locale') || '').toLowerCase();
      if (VALID_SITE_LOCALES[explicitCode]) {
        writeSavedSiteLocale(explicitCode);
      }
    }

    function recordChoiceFromEvent(ev) {
      var link = ev.target && ev.target.closest ? ev.target.closest('[data-set-locale]') : null;
      if (link) {
        writeSavedSiteLocale(link.getAttribute('data-set-locale') || '');
      }
    }

    document.addEventListener('click', recordChoiceFromEvent, true);
    document.addEventListener('auxclick', recordChoiceFromEvent, true);

    window.addEventListener('pageshow', reconcileOpenTabLocale);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') reconcileOpenTabLocale();
    });

    syncCrossPortalLinks();
    window.addEventListener('load', syncCrossPortalLinks);
    document.addEventListener('pointerover', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href*="raggiesoft.com"]') : null;
      if (a && !a.hasAttribute('data-set-locale') && !a.hasAttribute('data-switch-locale') && !a.hasAttribute('data-rs-net-lang')) {
        var pref = getAuthoritativeLocale();
        if (pref) {
          var cur = a.getAttribute('href') || '';
          var next = localizePortalUrl(cur, pref);
          if (next && next !== cur) a.setAttribute('href', next);
        }
      }
    });
  }

  function detectPreferredLocaleCode() {
    var rawList =
      (window.navigator && window.navigator.languages && window.navigator.languages.length
        ? window.navigator.languages
        : [window.navigator ? window.navigator.language : 'en-GB']) || ['en-GB'];

    for (var i = 0; i < rawList.length; i++) {
      var tag = String(rawList[i] || '').toLowerCase();
      if (!tag) continue;
      if (tag === 'fr-ca' || tag.indexOf('fr-ca') === 0) return 'fr-ca';
      if (tag.indexOf('fr') === 0) return 'fr';
      if (tag.indexOf('de') === 0) return 'de';
      if (tag.indexOf('cs') === 0) return 'cs';
      if (tag === 'la' || tag.indexOf('la-') === 0) return 'la';
      if (tag === 'en-ca' || tag.indexOf('en-ca') === 0) return 'en-ca';
      if (tag === 'en-us' || tag.indexOf('en-us') === 0) return 'en-us';
      if (tag.indexOf('en') === 0) return 'en-gb';
    }
    return 'en-gb';
  }

  function initBrowserSwitchBanner() {
    var banner = document.querySelector('[data-locale-switch-banner]');
    if (!banner) return;

    var preferred = detectPreferredLocaleCode();
    if (preferred === 'cs') preferred = 'en-gb';
    var recommendedLabel = banner.getAttribute('data-recommended-text') || 'Recommended';
    var chip = banner.querySelector('[data-switch-locale="' + preferred + '"]');
    if (!chip) return;

    chip.classList.add('is-recommended');
    var badge = document.createElement('span');
    badge.className = 'recommended-pill';
    badge.textContent = recommendedLabel;
    chip.appendChild(badge);
  }

  /* --------------------------------------------------------------------------
   * 3. LIVE 6-RULE VULGAR LATIN -> VALDAURÀN COMPILER SANDBOX
   * -------------------------------------------------------------------------- */
  var CANONICAL_PRESETS = {
    castellum: {
      output: 'Castèld',
      phonetic: 'kah-STÈLD',
      steps: ['Castellum', 'Castell- (R1)', 'Casteld (R2: -LL -> -LD)', 'Castèld (R6: Final grave accent)']
    },
    'petra alta': {
      output: 'Pieralta',
      phonetic: 'pyeh-RAHL-tah',
      steps: ['Petra Alta', 'Piera Alta (R4: E -> IE)', 'Pieralta (vowel elision)']
    },
    'porta aperta': {
      output: 'Puorta Avièrta',
      phonetic: 'PWOR-tah ah-VYÈR-tah',
      steps: ['Porta Aperta', 'Puorta Aperta (R4: O -> UO)', 'Puorta Avièrta (R4 + R5: -P- -> -V-)']
    },
    benedictus: {
      output: 'Benedìt',
      phonetic: 'beh-neh-DÌT',
      steps: ['Benedictus', 'Benedict- (R1)', 'Benedit (R3: -CT- -> -IT)', 'Benedìt (R6: Final grave accent)']
    },
    noctem: {
      output: 'Noit',
      phonetic: 'NOYT',
      steps: ['Noctem', 'Noct- (R1)', 'Noit (R3: -CT- -> -IT)']
    },
    hospitalis: {
      output: 'Ospitàld',
      phonetic: 'oh-spee-TÀLD',
      steps: ['Hospitalis', 'Ospitald (R1 + R2: -L -> -LD)', 'Ospitàld (R6: Final grave accent)']
    },
    scutum: {
      output: 'Escùd',
      phonetic: 'eh-SKÙD',
      steps: ['Scutum', 'Escut- (R1)', 'Escud (R5: -T- -> -D-)', 'Escùd (R6: Final grave accent)']
    },
    comes: {
      output: 'Cuont',
      phonetic: 'KWONT',
      steps: ['Comes / Comitem', 'Comt- (R1)', 'Cuont (R4: O -> UO)']
    },
    sororella: {
      output: 'Sorèlda',
      phonetic: 'soh-RÈL-dah',
      steps: ['Sororella', 'Sorella (haplology)', 'Sorèlda (R2: -LL- -> -LD)']
    }
  };

  function compileCustomLatinWord(rawInput) {
    var trimmed = String(rawInput || '').trim();
    if (!trimmed) return null;

    var key = trimmed.toLowerCase();
    if (CANONICAL_PRESETS[key]) {
      return CANONICAL_PRESETS[key];
    }

    var word = trimmed;
    var steps = ['Input: ' + word];

    var r1 = word.replace(/(?:um|em|us|is)$/i, '');
    if (r1 !== word && r1.length >= 3) {
      word = r1;
      steps.push('R1 (-um/-em/-us clip): ' + word);
    }

    var r2 = word.replace(/ll/gi, 'ld').replace(/([ai])l$/i, '$1ld');
    if (r2 !== word) {
      word = r2;
      steps.push('R2 (-LL -> -LD): ' + word);
    }

    var r3 = word.replace(/ct/gi, 'it').replace(/iit$/i, 'it');
    if (r3 !== word) {
      word = r3;
      steps.push('R3 (-CT- -> -IT): ' + word);
    }

    var r4 = word
      .replace(/^([pbcdfg])e(tr|r)/i, '$1ie$2')
      .replace(/^([pbcmts])o(rt|nt|m)/i, '$1uo$2');
    if (r4 !== word) {
      word = r4;
      steps.push('R4 (Diphthong E->IE / O->UO): ' + word);
    }

    var r5 = word
      .replace(/([aeiou])t([aeiou])/gi, '$1d$2')
      .replace(/([aeiou])p([aeiou])/gi, '$1v$2');
    if (r5 !== word) {
      word = r5;
      steps.push('R5 (Intervocalic -T-/-P- softening): ' + word);
    }

    var vowels = word.match(/[aeiou]+/gi) || [];
    if (vowels.length >= 2 && /[ldtrnscv]$/i.test(word) && !/[àèìòù]/i.test(word)) {
      var graveMap = { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù', A: 'À', E: 'È', I: 'Ì', O: 'Ò', U: 'Ù' };
      var r6 = word.replace(/([aeiou])([ldtrnscv]+)$/i, function (_, v, tail) {
        return (graveMap[v] || v) + tail;
      });
      if (r6 !== word) {
        word = r6;
        steps.push('R6 (Final-stress grave accent): ' + word);
      }
    }

    return {
      output: word,
      phonetic: word.toUpperCase(),
      steps: steps
    };
  }

  function initLanguageCompiler() {
    var input = document.getElementById('compiler-latin-input');
    var btn = document.getElementById('compiler-run-btn');
    var outWord = document.getElementById('compiler-output-word');
    var outPhonetic = document.getElementById('compiler-output-phonetic');
    var outSteps = document.getElementById('compiler-output-steps');
    var presets = document.querySelectorAll('[data-latin-preset]');

    if (!input || !btn || !outWord || !outSteps) return;

    function runNow() {
      var res = compileCustomLatinWord(input.value);
      if (!res) return;
      outWord.textContent = res.output;
      if (outPhonetic) {
        outPhonetic.textContent = '[' + res.phonetic + ']';
      }
      outSteps.innerHTML = '';
      for (var i = 0; i < res.steps.length; i++) {
        var li = document.createElement('li');
        li.textContent = res.steps[i];
        outSteps.appendChild(li);
      }
    }

    btn.addEventListener('click', runNow);
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        runNow();
      }
    });

    for (var p = 0; p < presets.length; p++) {
      presets[p].addEventListener('click', function (ev) {
        input.value = ev.currentTarget.getAttribute('data-latin-preset') || 'Castellum';
        runNow();
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 4. DELEGATED CLICK-TO-HEAR SPEECH (`autoplay: false`) & LEXICON FILTER
   * -------------------------------------------------------------------------- */
  function initDelegatedSpeech() {
    document.addEventListener('click', function (ev) {
      var speakVaBtn = ev.target.closest ? ev.target.closest('[data-speak-valdauran]') : null;
      if (speakVaBtn) {
        speakTextInLanguage(speakVaBtn.getAttribute('data-speak-valdauran') || '', 'x-valdauran');
        return;
      }
      var speakAnyBtn = ev.target.closest ? ev.target.closest('[data-speak-text]') : null;
      if (speakAnyBtn) {
        speakTextInLanguage(
          speakAnyBtn.getAttribute('data-speak-text') || '',
          speakAnyBtn.getAttribute('data-speak-lang') || 'x-valdauran'
        );
      }
    });
  }

  function initLexiconSearch() {
    var searchInput = document.getElementById('lexicon-search-input');
    var rows = document.querySelectorAll('[data-lexicon-row]');
    var status = document.getElementById('lexicon-filter-status');

    if (!searchInput || !rows.length) return;

    searchInput.addEventListener('input', function () {
      var q = foldSearchText(searchInput.value || '');
      var shown = 0;
      for (var i = 0; i < rows.length; i++) {
        var hay = foldSearchText(rows[i].getAttribute('data-lexicon-haystack') || '');
        var visible = !q || hay.indexOf(q) !== -1;
        rows[i].classList.toggle('hidden', !visible);
        if (visible) shown++;
      }
      if (status) {
        status.textContent = shown + ' lexicon entries shown.';
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 5. ACCESSIBLE DESKTOP FLAG LANGUAGE POPOVER CONTROLLER
   * -------------------------------------------------------------------------- */
  function initLocalePicker() {
    var picker = document.querySelector('[data-locale-picker]');
    var btn = document.querySelector('[data-locale-picker-btn]');
    if (!picker || !btn) return;

    function closePicker(restoreFocus) {
      if (!picker.classList.contains('is-open')) return;
      picker.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      if (restoreFocus && typeof btn.focus === 'function') {
        btn.focus();
      }
    }

    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var willOpen = !picker.classList.contains('is-open');
      picker.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (ev) {
      if (!picker.contains(ev.target)) {
        closePicker(false);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' || ev.key === 'Esc') {
        closePicker(true);
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 6. UNIFIED 459-ENTRY, 9-LANGUAGE CORPUS LOADER & RANKED SEARCH ENGINE
   * -------------------------------------------------------------------------- */
  var cachedCorpus = null;

  function getEmbeddedCorpus() {
    if (cachedCorpus) return cachedCorpus;
    var el = document.getElementById('lexicon-corpus-json');
    if (!el) return null;
    try {
      var parsed = JSON.parse(el.textContent || '{}');
      var entries = parsed.entries || [];
      for (var i = 0; i < entries.length; i++) {
        var e = entries[i];
        e._foldedByLang = {};
        e._aliasesByLang = {};
        var allBag = [e.valdauran, e.plural || '', e.latin || '', e.exampleValdauran || ''];
        var meanings = e.meanings || {};
        e._foldedByLang['x-valdauran'] = foldSearchText(e.valdauran);
        var vaAliases = (e.aliases && e.aliases['x-valdauran']) || [];
        e._aliasesByLang['x-valdauran'] = vaAliases.map(foldSearchText);
        if (e.plural) {
          e._aliasesByLang['x-valdauran'].push(foldSearchText(e.plural));
        }

        var langCodes = Object.keys(meanings);
        for (var k = 0; k < langCodes.length; k++) {
          var lc = langCodes[k];
          e._foldedByLang[lc] = foldSearchText(meanings[lc]);
          allBag.push(meanings[lc]);
          if (e.examples && e.examples[lc]) allBag.push(e.examples[lc]);
          var rawAliases = (e.aliases && e.aliases[lc]) || [];
          var foldedAliases = [];
          for (var a = 0; a < rawAliases.length; a++) {
            foldedAliases.push(foldSearchText(rawAliases[a]));
            allBag.push(rawAliases[a]);
          }
          e._aliasesByLang[lc] = foldedAliases;
        }
        e._foldedAll = foldSearchText(allBag.join(' '));
      }
      cachedCorpus = parsed;
      return cachedCorpus;
    } catch (err) {
      return null;
    }
  }

  function getEntryTerm(entry, langCode) {
    if (langCode === 'x-valdauran') return entry.valdauran;
    return (entry.meanings && (entry.meanings[langCode] || entry.meanings['en-us'])) || entry.valdauran;
  }

  function getEntryExample(entry, langCode) {
    if (langCode === 'x-valdauran') return entry.exampleValdauran;
    return (entry.examples && (entry.examples[langCode] || entry.examples['en-us'])) || entry.exampleValdauran;
  }

  /**
   * Scores an entry against a folded query across `fromLang`, `toLang`, and all
   * aliases/plurals so exact headwords ("sister") always rank above partial
   * substrings ("stepsister" or example sentences).
   */
  function scoreEntryMatch(entry, foldedQuery, fromLang, toLang) {
    if (!foldedQuery) return 1;
    var fromTerm = entry._foldedByLang[fromLang] || '';
    var toTerm = entry._foldedByLang[toLang] || '';
    var fromAliases = entry._aliasesByLang[fromLang] || [];
    var toAliases = entry._aliasesByLang[toLang] || [];
    var i;

    if (fromTerm === foldedQuery) return 100;
    for (i = 0; i < fromAliases.length; i++) {
      if (fromAliases[i] === foldedQuery) return 96;
    }
    if (toTerm === foldedQuery) return 92;
    for (i = 0; i < toAliases.length; i++) {
      if (toAliases[i] === foldedQuery) return 88;
    }
    if (fromTerm.indexOf(foldedQuery) === 0) return 80;
    for (i = 0; i < fromAliases.length; i++) {
      if (fromAliases[i].indexOf(foldedQuery) === 0) return 75;
    }
    if (toTerm.indexOf(foldedQuery) === 0) return 70;
    if (fromTerm.indexOf(foldedQuery) !== -1) return 60;
    if (toTerm.indexOf(foldedQuery) !== -1) return 55;
    if (entry._foldedAll.indexOf(foldedQuery) !== -1) return 35;
    return 0;
  }

  function suggestClosestEntries(entries, rawQuery, fromLang, toLang) {
    var q = foldSearchText(rawQuery);
    if (!q || q.length < 2) return [];
    var scored = [];
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      var candidates = [e._foldedByLang[fromLang] || '', e._foldedByLang[toLang] || '']
        .concat(e._aliasesByLang[fromLang] || [])
        .concat(e._aliasesByLang[toLang] || []);
      var bestDist = 99;
      for (var c = 0; c < candidates.length; c++) {
        var token = candidates[c];
        if (!token) continue;
        var parts = token.split(/[\/,;()]+/);
        for (var p = 0; p < parts.length; p++) {
          var clean = parts[p].trim();
          if (!clean) continue;
          var d = levenshteinDistance(q, clean);
          if (d < bestDist) bestDist = d;
        }
      }
      var maxAllowed = q.length <= 4 ? 1 : q.length <= 7 ? 2 : 3;
      if (bestDist <= maxAllowed) {
        scored.push({ entry: e, dist: bestDist });
      }
    }
    scored.sort(function (a, b) {
      return a.dist - b.dist;
    });
    return scored.slice(0, 6).map(function (item) {
      return item.entry;
    });
  }

  function buildDictionaryCardHtml(entry, fromLang, toLang, ui, languages, savedMap, showNineMatrix) {
    var primaryTerm = getEntryTerm(entry, fromLang);
    var secondaryTerm = getEntryTerm(entry, toLang);
    var catLabel = (ui.categories && ui.categories[entry.cat]) || entry.cat;
    var isSaved = !!savedMap[entry.id];

    var primaryLangAttrs =
      fromLang === 'x-valdauran' ? ' lang="x-valdauran" translate="no"' : '';
    var secondaryLangAttrs =
      toLang === 'x-valdauran' ? ' lang="x-valdauran" translate="no"' : '';

    var exTopLang = fromLang === 'x-valdauran' ? 'x-valdauran' : toLang === 'x-valdauran' ? 'x-valdauran' : fromLang;
    var exBottomLang = exTopLang === fromLang ? toLang : fromLang;
    var exTopText = getEntryExample(entry, exTopLang);
    var exBottomText = getEntryExample(entry, exBottomLang);

    var pluralChip = entry.plural
      ? '<span class="dict-ipa-badge">' +
        escapeHtmlText(ui.pluralLabel || 'pl.') +
        ' ' +
        escapeHtmlText(entry.plural) +
        '</span>'
      : '';

    var matrixHtml = '';
    if (showNineMatrix && Array.isArray(languages)) {
      var cells = '';
      for (var l = 0; l < languages.length; l++) {
        var langObj = languages[l];
        var term = getEntryTerm(entry, langObj.code);
        cells +=
          '<div class="dict-nine-cell"><span class="dict-nine-code">' +
          escapeHtmlText(langObj.shortCode) +
          '</span><span class="dict-nine-val"' +
          (langObj.code === 'x-valdauran' ? ' lang="x-valdauran" translate="no"' : '') +
          '>' +
          escapeHtmlText(term) +
          '</span></div>';
      }
      matrixHtml =
        '<details class="dict-nine-details"><summary>' +
        escapeHtmlText(ui.allNineMatrixLabel || 'All 9 languages') +
        '</summary><div class="dict-nine-grid">' +
        cells +
        '</div></details>';
    }

    return (
      '<article class="dict-entry-card" data-entry-id="' +
      escapeHtmlText(entry.id) +
      '">' +
      '<div class="dict-card-header">' +
      '<div>' +
      '<span class="dict-cat-tag">' +
      escapeHtmlText(catLabel) +
      ' · ' +
      escapeHtmlText(entry.pos) +
      '</span>' +
      '<h3 class="dict-primary-term"' +
      primaryLangAttrs +
      '>' +
      escapeHtmlText(primaryTerm) +
      '</h3>' +
      '<p class="dict-secondary-term"' +
      secondaryLangAttrs +
      '>' +
      escapeHtmlText(secondaryTerm) +
      '</p>' +
      '<div class="dict-meta-pills">' +
      '<span class="compiled-phonetic">[' +
      escapeHtmlText(entry.phonetic) +
      ']</span>' +
      (entry.ipa ? '<span class="dict-ipa-badge">' + escapeHtmlText(entry.ipa) + '</span>' : '') +
      pluralChip +
      '</div>' +
      '</div>' +
      '<div class="dict-card-actions">' +
      '<button type="button" class="btn-surface dict-speak-btn" data-speak-text="' +
      escapeHtmlText(entry.valdauran) +
      '" data-speak-lang="x-valdauran">' +
      escapeHtmlText(ui.hearWord || 'Listen') +
      '</button>' +
      (toLang !== 'x-valdauran' && fromLang !== 'x-valdauran'
        ? '<button type="button" class="btn-surface dict-speak-btn" data-speak-text="' +
          escapeHtmlText(secondaryTerm) +
          '" data-speak-lang="' +
          escapeHtmlText(toLang) +
          '">🔊 ' +
          escapeHtmlText(toLang.toUpperCase()) +
          '</button>'
        : '') +
      '<button type="button" class="btn-surface dict-speak-btn dict-save-btn" data-toggle-save="' +
      escapeHtmlText(entry.id) +
      '" aria-pressed="' +
      (isSaved ? 'true' : 'false') +
      '" title="' +
      escapeHtmlText(ui.saveWord || 'Save') +
      '">' +
      (isSaved ? '★' : '☆') +
      '</button>' +
      '</div>' +
      '</div>' +
      '<p class="dict-latin-line"><strong>' +
      escapeHtmlText(ui.latinRootLabel || 'Latin root:') +
      '</strong> <span>' +
      escapeHtmlText(entry.latin) +
      '</span></p>' +
      '<div class="dict-example-box">' +
      '<p class="dict-ex-va"' +
      (exTopLang === 'x-valdauran' ? ' lang="x-valdauran" translate="no"' : '') +
      '>' +
      escapeHtmlText(exTopText) +
      '</p>' +
      '<p class="dict-ex-loc"' +
      (exBottomLang === 'x-valdauran' ? ' lang="x-valdauran" translate="no"' : '') +
      '>' +
      escapeHtmlText(exBottomText) +
      '</p>' +
      '</div>' +
      matrixHtml +
      '</article>'
    );
  }

  function buildZeroResultFallbackHtml(entries, rawQuery, fromLang, toLang, ui) {
    var suggestions = suggestClosestEntries(entries, rawQuery, fromLang, toLang);
    var compiled = compileCustomLatinWord(rawQuery);
    var html = '<div class="dict-fallback-panel">';
    if (suggestions.length) {
      html +=
        '<p style="margin:0 0 0.55rem;font-weight:700;">' +
        escapeHtmlText(ui.didYouMeanLabel || 'Closest dictionary matches:') +
        '</p><div class="preset-chips-row" style="margin:0 0 0.85rem;">';
      for (var i = 0; i < suggestions.length; i++) {
        var sTerm = getEntryTerm(suggestions[i], fromLang);
        var tTerm = getEntryTerm(suggestions[i], toLang);
        html +=
          '<button type="button" class="preset-chip" data-suggest-query="' +
          escapeHtmlText(sTerm.split('/')[0].trim()) +
          '">' +
          escapeHtmlText(sTerm) +
          ' → ' +
          escapeHtmlText(tTerm) +
          '</button>';
      }
      html += '</div>';
    }
    if (compiled) {
      html +=
        '<p style="margin:0 0 0.35rem;font-weight:700;">' +
        escapeHtmlText(ui.latinFallbackLabel || 'Live 6-Rule Latin Root Derivation:') +
        '</p>' +
        '<p style="margin:0;font-family:var(--font-mono);font-size:0.86rem;">' +
        escapeHtmlText(rawQuery) +
        ' → <strong lang="x-valdauran" translate="no">' +
        escapeHtmlText(compiled.output) +
        '</strong> [' +
        escapeHtmlText(compiled.phonetic) +
        '] (' +
        escapeHtmlText(compiled.steps.join(' → ')) +
        ')</p>';
    }
    html += '</div>';
    return html;
  }

  /* --------------------------------------------------------------------------
   * 7. `/learn` EMBEDDED 459-ENTRY LEARNER DICTIONARY & 8-QUESTION QUIZ
   * -------------------------------------------------------------------------- */
  function initLearnerDictionary() {
    var root = document.querySelector('[data-learner-dict]');
    if (!root) return;

    var corpus = getEmbeddedCorpus();
    if (!corpus || !corpus.entries) return;

    var langButtons = root.querySelectorAll('[data-dict-lang]');
    var dirButtons = root.querySelectorAll('[data-dict-dir]');
    var catButtons = root.querySelectorAll('[data-dict-cat]');
    var searchInput = document.getElementById('learner-dict-search');
    var countEl = document.getElementById('learner-dict-count');
    var gridEl = root.querySelector('[data-dict-grid]');
    var moreWrap = root.querySelector('[data-dict-more-wrap]');
    var moreBtn = root.querySelector('[data-dict-more-btn]');
    var countSuffix = root.getAttribute('data-count-suffix') || 'entries matched';

    var activeLang = root.getAttribute('data-default-source') || 'en-us';
    if (root.getAttribute('data-auto-detect') === 'true') {
      var savedStudy = '';
      try {
        savedStudy = (window.localStorage.getItem(STUDY_LANG_KEY) || '').toLowerCase();
      } catch (e) {}
      if (savedStudy && root.querySelector('[data-dict-lang="' + savedStudy + '"]')) {
        activeLang = savedStudy;
      } else {
        var detected = detectPreferredLocaleCode();
        if (detected && root.querySelector('[data-dict-lang="' + detected + '"]')) {
          activeLang = detected;
        }
      }
    }
    var activeDir = 'to-va';
    var activeCat = 'all';
    var pageLimit = 24;
    var savedMap = loadSavedWordIds();

    function renderEmbeddedDictionary() {
      var rawQuery = searchInput ? String(searchInput.value || '').trim() : '';
      var foldedQuery = foldSearchText(rawQuery);
      var fromLang = activeDir === 'to-va' ? activeLang : 'x-valdauran';
      var toLang = activeDir === 'to-va' ? 'x-valdauran' : activeLang;

      for (var lb = 0; lb < langButtons.length; lb++) {
        langButtons[lb].setAttribute(
          'aria-pressed',
          langButtons[lb].getAttribute('data-dict-lang') === activeLang ? 'true' : 'false'
        );
      }
      for (var db = 0; db < dirButtons.length; db++) {
        dirButtons[db].setAttribute(
          'aria-pressed',
          dirButtons[db].getAttribute('data-dict-dir') === activeDir ? 'true' : 'false'
        );
      }
      for (var cb = 0; cb < catButtons.length; cb++) {
        catButtons[cb].setAttribute(
          'aria-pressed',
          catButtons[cb].getAttribute('data-dict-cat') === activeCat ? 'true' : 'false'
        );
      }

      var matches = [];
      for (var i = 0; i < corpus.entries.length; i++) {
        var entry = corpus.entries[i];
        if (activeCat === 'saved') {
          if (!savedMap[entry.id]) continue;
        } else if (activeCat !== 'all' && entry.cat !== activeCat) {
          continue;
        }
        var score = scoreEntryMatch(entry, foldedQuery, fromLang, toLang);
        if (score > 0) {
          matches.push({ entry: entry, score: score });
        }
      }

      if (foldedQuery) {
        matches.sort(function (a, b) {
          return b.score - a.score;
        });
      }

      if (countEl) {
        countEl.textContent = matches.length + ' ' + countSuffix;
      }

      if (gridEl) {
        if (!matches.length && rawQuery) {
          gridEl.innerHTML = buildZeroResultFallbackHtml(corpus.entries, rawQuery, fromLang, toLang, corpus.ui);
        } else {
          var slice = matches.slice(0, pageLimit);
          var out = '';
          for (var s = 0; s < slice.length; s++) {
            out += buildDictionaryCardHtml(
              slice[s].entry,
              fromLang,
              toLang,
              corpus.ui,
              corpus.languages,
              savedMap,
              false
            );
          }
          gridEl.innerHTML = out;
        }
      }

      if (moreWrap) {
        moreWrap.classList.toggle('hidden', matches.length <= pageLimit);
      }
    }

    for (var l = 0; l < langButtons.length; l++) {
      langButtons[l].addEventListener('click', function (ev) {
        activeLang = ev.currentTarget.getAttribute('data-dict-lang') || 'en-us';
        try {
          window.localStorage.setItem(STUDY_LANG_KEY, activeLang);
        } catch (e) {}
        pageLimit = 24;
        renderEmbeddedDictionary();
      });
    }
    for (var d = 0; d < dirButtons.length; d++) {
      dirButtons[d].addEventListener('click', function (ev) {
        activeDir = ev.currentTarget.getAttribute('data-dict-dir') || 'to-va';
        pageLimit = 24;
        renderEmbeddedDictionary();
      });
    }
    for (var c = 0; c < catButtons.length; c++) {
      catButtons[c].addEventListener('click', function (ev) {
        activeCat = ev.currentTarget.getAttribute('data-dict-cat') || 'all';
        pageLimit = 24;
        renderEmbeddedDictionary();
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        pageLimit = 36;
        renderEmbeddedDictionary();
      });
    }
    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        pageLimit += 36;
        renderEmbeddedDictionary();
      });
    }
    root.addEventListener('click', function (ev) {
      var saveBtn = ev.target.closest ? ev.target.closest('[data-toggle-save]') : null;
      if (saveBtn) {
        var id = saveBtn.getAttribute('data-toggle-save');
        savedMap[id] = !savedMap[id];
        persistSavedWordIds(savedMap);
        renderEmbeddedDictionary();
        return;
      }
      var sugBtn = ev.target.closest ? ev.target.closest('[data-suggest-query]') : null;
      if (sugBtn && searchInput) {
        searchInput.value = sugBtn.getAttribute('data-suggest-query') || '';
        renderEmbeddedDictionary();
      }
    });

    renderEmbeddedDictionary();
  }

  /* --------------------------------------------------------------------------
   * 8. `/learn/lexicon` 9×9 STANDALONE OFFLINE PWA STUDIO
   * -------------------------------------------------------------------------- */
  function initLexiconPwaStudio() {
    var pwaRoot = document.querySelector('[data-lexicon-pwa]');
    if (!pwaRoot) return;

    var corpus = getEmbeddedCorpus();
    if (!corpus || !corpus.entries) return;

    /* Workspace Tabs */
    var tabButtons = pwaRoot.querySelectorAll('[data-pwa-tab]');
    var tabPanels = pwaRoot.querySelectorAll('[data-pwa-panel]');

    function activateTab(tabId) {
      for (var i = 0; i < tabButtons.length; i++) {
        var active = tabButtons[i].getAttribute('data-pwa-tab') === tabId;
        tabButtons[i].setAttribute('aria-selected', active ? 'true' : 'false');
      }
      for (var p = 0; p < tabPanels.length; p++) {
        var match = tabPanels[p].getAttribute('data-pwa-panel') === tabId;
        tabPanels[p].classList.toggle('hidden', !match);
      }
    }

    for (var t = 0; t < tabButtons.length; t++) {
      tabButtons[t].addEventListener('click', function (ev) {
        activateTab(ev.currentTarget.getAttribute('data-pwa-tab') || 'dictionary');
      });
    }

    /* 9×9 Dictionary Controls */
    var fromSel = document.getElementById('pwa-from-lang');
    var toSel = document.getElementById('pwa-to-lang');
    var swapBtn = document.getElementById('pwa-swap-langs');
    var searchInput = document.getElementById('pwa-dict-search');
    var catButtons = pwaRoot.querySelectorAll('[data-pwa-cat]');
    var azButtons = pwaRoot.querySelectorAll('[data-pwa-letter]');
    var countEl = document.getElementById('pwa-dict-count');
    var gridEl = document.getElementById('pwa-dict-grid');
    var moreWrap = document.getElementById('pwa-more-wrap');
    var moreBtn = document.getElementById('pwa-more-btn');

    var activeCat = 'all';
    var activeLetter = 'all';
    var pageLimit = 36;
    var savedMap = loadSavedWordIds();

    /* Honour URL query parameters (`?q=sister&from=en-us&to=x-valdauran&tab=grammar`) */
    try {
      var params = new window.URLSearchParams(window.location.search || '');
      if (params.get('from') && fromSel) fromSel.value = params.get('from');
      if (params.get('to') && toSel) toSel.value = params.get('to');
      if (params.get('q') && searchInput) searchInput.value = params.get('q');
      if (params.get('tab')) activateTab(params.get('tab'));
    } catch (e) {
      /* Safe fallback if URLSearchParams unavailable */
    }

    function renderPwaDictionary() {
      if (!fromSel || !toSel || !gridEl) return;
      var fromLang = fromSel.value || 'en-us';
      var toLang = toSel.value || 'x-valdauran';
      var rawQuery = searchInput ? String(searchInput.value || '').trim() : '';
      var foldedQuery = foldSearchText(rawQuery);

      for (var cb = 0; cb < catButtons.length; cb++) {
        catButtons[cb].setAttribute(
          'aria-pressed',
          catButtons[cb].getAttribute('data-pwa-cat') === activeCat ? 'true' : 'false'
        );
      }
      for (var ab = 0; ab < azButtons.length; ab++) {
        azButtons[ab].setAttribute(
          'aria-pressed',
          azButtons[ab].getAttribute('data-pwa-letter') === activeLetter ? 'true' : 'false'
        );
      }

      var matches = [];
      for (var i = 0; i < corpus.entries.length; i++) {
        var entry = corpus.entries[i];
        if (activeCat === 'saved') {
          if (!savedMap[entry.id]) continue;
        } else if (activeCat !== 'all' && entry.cat !== activeCat) {
          continue;
        }

        if (activeLetter !== 'all') {
          var headFolded = foldSearchText(getEntryTerm(entry, fromLang)).replace(/^[^a-z0-9]+/, '');
          if (!headFolded || headFolded.charAt(0).toUpperCase() !== activeLetter) {
            continue;
          }
        }

        var score = scoreEntryMatch(entry, foldedQuery, fromLang, toLang);
        if (score > 0) {
          matches.push({ entry: entry, score: score });
        }
      }

      if (foldedQuery) {
        matches.sort(function (a, b) {
          return b.score - a.score;
        });
      } else {
        matches.sort(function (a, b) {
          var termA = foldSearchText(getEntryTerm(a.entry, fromLang));
          var termB = foldSearchText(getEntryTerm(b.entry, fromLang));
          return termA < termB ? -1 : termA > termB ? 1 : 0;
        });
      }

      if (countEl) {
        countEl.textContent = matches.length + ' ' + (corpus.ui.countSuffix || 'entries matched');
      }

      if (!matches.length && rawQuery) {
        gridEl.innerHTML = buildZeroResultFallbackHtml(corpus.entries, rawQuery, fromLang, toLang, corpus.ui);
      } else {
        var slice = matches.slice(0, pageLimit);
        var html = '';
        for (var s = 0; s < slice.length; s++) {
          html += buildDictionaryCardHtml(
            slice[s].entry,
            fromLang,
            toLang,
            corpus.ui,
            corpus.languages,
            savedMap,
            true
          );
        }
        gridEl.innerHTML = html;
      }

      if (moreWrap) {
        moreWrap.classList.toggle('hidden', matches.length <= pageLimit);
      }
    }

    if (fromSel) {
      fromSel.addEventListener('change', function () {
        if (toSel && fromSel.value === toSel.value) {
          toSel.value = fromSel.value === 'x-valdauran' ? 'en-us' : 'x-valdauran';
        }
        renderPwaDictionary();
      });
    }
    if (toSel) {
      toSel.addEventListener('change', function () {
        if (fromSel && toSel.value === fromSel.value) {
          fromSel.value = toSel.value === 'x-valdauran' ? 'en-us' : 'x-valdauran';
        }
        renderPwaDictionary();
      });
    }
    if (swapBtn && fromSel && toSel) {
      swapBtn.addEventListener('click', function () {
        var tmp = fromSel.value;
        fromSel.value = toSel.value;
        toSel.value = tmp;
        renderPwaDictionary();
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        pageLimit = 36;
        renderPwaDictionary();
      });
    }
    for (var c = 0; c < catButtons.length; c++) {
      catButtons[c].addEventListener('click', function (ev) {
        activeCat = ev.currentTarget.getAttribute('data-pwa-cat') || 'all';
        pageLimit = 36;
        renderPwaDictionary();
      });
    }
    for (var a = 0; a < azButtons.length; a++) {
      azButtons[a].addEventListener('click', function (ev) {
        activeLetter = ev.currentTarget.getAttribute('data-pwa-letter') || 'all';
        pageLimit = 36;
        renderPwaDictionary();
      });
    }
    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        pageLimit += 48;
        renderPwaDictionary();
      });
    }

    pwaRoot.addEventListener('click', function (ev) {
      var saveBtn = ev.target.closest ? ev.target.closest('[data-toggle-save]') : null;
      if (saveBtn) {
        var id = saveBtn.getAttribute('data-toggle-save');
        savedMap[id] = !savedMap[id];
        persistSavedWordIds(savedMap);
        renderPwaDictionary();
        return;
      }
      var sugBtn = ev.target.closest ? ev.target.closest('[data-suggest-query]') : null;
      if (sugBtn && searchInput) {
        searchInput.value = sugBtn.getAttribute('data-suggest-query') || '';
        renderPwaDictionary();
      }
    });

    /* Word-by-Word Valdauràn Sentence Glosser */
    var glosserInput = document.getElementById('pwa-glosser-input');
    var glosserBtn = document.getElementById('pwa-glosser-btn');
    var glosserOut = document.getElementById('pwa-glosser-output');
    var glosserPresets = pwaRoot.querySelectorAll('[data-glosser-preset]');

    /* Build fast Valdauràn word/inflection lookup map once */
    var vaLookup = {};
    for (var idx = 0; idx < corpus.entries.length; idx++) {
      var ent = corpus.entries[idx];
      var vaWords = [ent.valdauran, ent.plural || ''].concat((ent.aliases && ent.aliases['x-valdauran']) || []);
      for (var vw = 0; vw < vaWords.length; vw++) {
        var key = foldSearchText(vaWords[vw]);
        if (key && !vaLookup[key]) {
          vaLookup[key] = {
            entry: ent,
            note: ent.latin
          };
        }
      }
    }
    /* Index conjugated verb forms from the 8 paradigms too! */
    var paradigms = corpus.verbParadigms || [];
    for (var vp = 0; vp < paradigms.length; vp++) {
      var par = paradigms[vp];
      var tenseNames = Object.keys(par.tenses || {});
      for (var tn = 0; tn < tenseNames.length; tn++) {
        var tName = tenseNames[tn];
        var forms = par.tenses[tName] || [];
        for (var f = 0; f < forms.length; f++) {
          var fk = foldSearchText(forms[f]);
          if (fk && !vaLookup[fk]) {
            vaLookup[fk] = {
              verb: par,
              note: par.infinitive + ' (' + tName + ' · ' + par.latinEtymon + ')'
            };
          }
          var lastTok = foldSearchText(String(forms[f]).split(' ').pop());
          if (lastTok && !vaLookup[lastTok]) {
            vaLookup[lastTok] = {
              verb: par,
              note: par.infinitive + ' (' + tName + ' · ' + par.latinEtymon + ')'
            };
          }
        }
      }
    }

    function runSentenceGlosser() {
      if (!glosserInput || !glosserOut) return;
      var glossLang =
        toSel && toSel.value !== 'x-valdauran'
          ? toSel.value
          : fromSel && fromSel.value !== 'x-valdauran'
            ? fromSel.value
            : 'en-us';
      var raw = String(glosserInput.value || '').trim();
      if (!raw) {
        glosserOut.innerHTML = '';
        return;
      }
      /* Split clitics like `l'ascensuor` or `d'ambra` cleanly into separate tokens */
      var rawTokens = raw
        .replace(/[«»"“”„.,!?;:()[\]]/g, ' ')
        .replace(/\b([ldLD])[’']/g, '$1’ ')
        .split(/\s+/)
        .filter(Boolean);

      var cards = '';
      for (var r = 0; r < rawTokens.length; r++) {
        var tok = rawTokens[r];
        var folded = foldSearchText(tok.replace(/’$/, ''));
        var hit = vaLookup[folded];
        if (!hit && folded.length > 3 && folded.slice(-1) === 's') {
          hit = vaLookup[folded.slice(0, -1)];
        }
        var meaningText = '—';
        var etymText = 'Proper noun / alpine stem';
        if (folded === 'l' || folded === 'el' || folded === 'la' || folded === 'els' || folded === 'las') {
          meaningText = glossLang === 'de' ? 'der / die / das' : glossLang.indexOf('fr') === 0 ? 'le / la / les' : 'the';
          etymText = 'Definite article (Ille / Illa)';
        } else if (folded === 'd' || folded === 'de' || folded === 'del' || folded === 'dels') {
          meaningText = glossLang === 'de' ? 'von / aus' : glossLang.indexOf('fr') === 0 ? 'de / du' : 'of / from';
          etymText = 'Preposition (De)';
        } else if (hit && hit.entry) {
          meaningText = getEntryTerm(hit.entry, glossLang);
          etymText = hit.entry.pos + ' · ' + hit.note;
        } else if (hit && hit.verb) {
          meaningText = (hit.verb.glosses && (hit.verb.glosses[glossLang] || hit.verb.glosses['en-us'])) || hit.verb.infinitive;
          etymText = 'v. · ' + hit.note;
        }

        cards +=
          '<article class="glosser-token-card">' +
          '<strong class="glosser-surface" lang="x-valdauran" translate="no">' +
          escapeHtmlText(tok) +
          '</strong>' +
          '<span class="glosser-meaning">' +
          escapeHtmlText(meaningText) +
          '</span>' +
          '<span class="glosser-etym">' +
          escapeHtmlText(etymText) +
          '</span>' +
          '</article>';
      }
      glosserOut.innerHTML = cards;
    }

    if (glosserBtn) {
      glosserBtn.addEventListener('click', runSentenceGlosser);
    }
    for (var gp = 0; gp < glosserPresets.length; gp++) {
      glosserPresets[gp].addEventListener('click', function (ev) {
        if (glosserInput) {
          glosserInput.value = ev.currentTarget.getAttribute('data-glosser-preset') || '';
          runSentenceGlosser();
        }
      });
    }

    /* Verb Conjugation Selector */
    var verbButtons = pwaRoot.querySelectorAll('[data-verb-select]');
    var verbTables = pwaRoot.querySelectorAll('[data-verb-panel]');
    for (var vb = 0; vb < verbButtons.length; vb++) {
      verbButtons[vb].addEventListener('click', function (ev) {
        var targetId = ev.currentTarget.getAttribute('data-verb-select');
        for (var b = 0; b < verbButtons.length; b++) {
          verbButtons[b].setAttribute(
            'aria-pressed',
            verbButtons[b].getAttribute('data-verb-select') === targetId ? 'true' : 'false'
          );
        }
        for (var p = 0; p < verbTables.length; p++) {
          verbTables[p].classList.toggle('hidden', verbTables[p].getAttribute('data-verb-panel') !== targetId);
        }
      });
    }

    /* PWA `beforeinstallprompt` & Service Worker Registration */
    var deferredInstallPrompt = null;
    var installBtns = document.querySelectorAll('[data-pwa-install-btn]');

    window.addEventListener('beforeinstallprompt', function (ev) {
      ev.preventDefault();
      deferredInstallPrompt = ev;
      for (var i = 0; i < installBtns.length; i++) {
        installBtns[i].classList.remove('hidden');
      }
    });

    for (var ib = 0; ib < installBtns.length; ib++) {
      installBtns[ib].addEventListener('click', function () {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        deferredInstallPrompt = null;
      });
    }

    renderPwaDictionary();
    runSentenceGlosser();
  }

  function initServiceWorker() {
    if ('serviceWorker' in navigator && (window.location.pathname.indexOf('/learn') !== -1)) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('/sw.js').catch(function () {
          /* Safe no-op on file:// previews */
        });
      });
    }
  }

  function initValdauranQuiz() {
    var quizCards = document.querySelectorAll('[data-quiz-card]');
    if (!quizCards.length) return;

    for (var i = 0; i < quizCards.length; i++) {
      (function (card) {
        var correctIdx = parseInt(card.getAttribute('data-quiz-correct') || '0', 10);
        var okPrefix = card.getAttribute('data-quiz-ok') || 'Correct!';
        var retryPrefix = card.getAttribute('data-quiz-retry') || 'Try again:';
        var explain = card.getAttribute('data-quiz-explain') || '';
        var feedback = card.querySelector('[data-quiz-feedback]');
        var opts = card.querySelectorAll('[data-quiz-opt]');

        for (var j = 0; j < opts.length; j++) {
          opts[j].addEventListener('click', function (ev) {
            var picked = parseInt(ev.currentTarget.getAttribute('data-quiz-opt') || '0', 10);
            for (var k = 0; k < opts.length; k++) {
              var isPicked = k === picked;
              opts[k].setAttribute('aria-pressed', isPicked ? 'true' : 'false');
              opts[k].classList.toggle('is-correct', isPicked && picked === correctIdx);
              opts[k].classList.toggle('is-wrong', isPicked && picked !== correctIdx);
            }
            if (feedback) {
              feedback.classList.remove('hidden');
              feedback.textContent = (picked === correctIdx ? okPrefix : retryPrefix) + ' ' + explain;
            }
          });
        }
      })(quizCards[i]);
    }
  }

  /* --------------------------------------------------------------------------
   * 9. TPV FARE-FREE TAKTFAHRPLAN JOURNEY PLANNER (`/transit`)
   * -------------------------------------------------------------------------- */
  function initTpvJourneyPlanner() {
    var box = document.querySelector('[data-tpv-planner]');
    if (!box) return;

    var fromSel = document.getElementById('tpv-from-select');
    var toSel = document.getElementById('tpv-to-select');
    var outMin = document.getElementById('tpv-out-minutes');
    var outFare = document.getElementById('tpv-out-fare');
    var outFareLabel = document.getElementById('tpv-out-fare-label');
    var outLegs = document.getElementById('tpv-out-legs');
    var presets = box.querySelectorAll('[data-tpv-preset]');
    if (!fromSel || !toSel || !outMin || !outFare || !outLegs) return;

    var labelTpv = box.getAttribute('data-fare-label-tpv') || 'TPV fare';
    var labelIntl = box.getAttribute('data-fare-label-intl') || 'Cross-border + TPV fare';
    var txtFree = box.getAttribute('data-fare-free') || '€0.00 (100% TPV Fare-Free)';
    var txtFrankfurt = box.getAttribute('data-fare-frankfurt') || '€38.00 EuroBahn + €0.00 TPV';
    var txtPlzen = box.getAttribute('data-fare-plzen') || '€19.00 BohemiaRail + €0.00 TPV';
    var txtBothIntl = box.getAttribute('data-fare-both-intl') || '€57.00 (EuroBahn €38 + BohemiaRail €19)';
    var txtSame = box.getAttribute('data-fare-same') || '€0.00 (Same Station)';

    var HUB_MINUTES = {
      frankfurt: { min: 155, led: 'EX 117 | FRANKFURT FLUGHAFEN | PUONT-AUREL CENTRAL', intlKey: 'frankfurt', legTag: 'EuroBahn cross-border carrier ticket (€38.00)' },
      'camp-aurel': { min: 10, led: 'R1 | GARA DE CAMP-AUREL (NATO) | PUONT-AUREL CENTRAL', intlKey: null, legTag: '€0.00 TPV fare-free' },
      'puont-aurel': { min: 0, led: 'HUB | PUONT-AUREL CENTRAL | ZERO TPV TURNSTILES', intlKey: null, legTag: '€0.00 TPV fare-free' },
      unv: { min: 5, led: 'M1 | PUONT-AUREL CENTRAL | UNIVERSITÀLD NACIONÀLD', metro: true, legTag: '€0.00 TPV fare-free' },
      liceu: { min: 7, led: 'M1 | PUONT-AUREL CENTRAL | LICEU INTERNACIONÀLD', metro: true, legTag: '€0.00 TPV fare-free' },
      ospitald: { min: 6, led: 'M2 | PUONT-AUREL CENTRAL | OSPITÀLD NACIONÀLD', metro: true, legTag: '€0.00 TPV fare-free' },
      'pieralta-vald': { min: 19, led: 'R1 | PUONT-AUREL CENTRAL | GARA DE PIERALTA-VALD', intlKey: null, legTag: '€0.00 TPV fare-free' },
      pieralta: { min: 30, led: 'C1 | CASTÈLD DE PIERALTA | PUORTA PRINCIPÀLD', viaVald: true, legTag: '€0.00 TPV fare-free' },
      'checkpoint-delta': { min: 23, led: 'R1 | GARA DE PIERALTA-VALD | PUORTA D’ORIENT', eastVald: true, legTag: '€0.00 TPV fare-free' },
      plzen: { min: 78, led: 'ER 204 | PUONT-AUREL Q1 | PLZEŇ HL.N.', intlKey: 'plzen', legTag: 'BohemiaRail precleared carrier ticket (€19.00)' }
    };

    function computeRoute() {
      var a = fromSel.value || 'pieralta';
      var b = toSel.value || 'unv';

      if (a === b) {
        outMin.textContent = '0 min';
        if (outFareLabel) outFareLabel.textContent = labelTpv;
        outFare.textContent = txtSame;
        outLegs.innerHTML =
          '<div class="tpv-leg-item"><span class="led-headcode">TPV | QUAI A NIVÈLD 550 MM</span><span>Origin and destination are the same step-free station.</span></div>';
        return;
      }

      var legs = [];
      var total = 0;
      var fareText = txtFree;
      var hasIntl = false;

      if ((a === 'pieralta' && b === 'pieralta-vald') || (b === 'pieralta' && a === 'pieralta-vald')) {
        total = 7;
        legs.push({
          led: 'C1 | CASTÈLD DE PIERALTA | GARA DE PIERALTA-VALD',
          note: '7 min electric-hybrid kneeling shuttle · €0.00 TPV fare-free'
        });
      } else if ((a === 'pieralta' && b === 'checkpoint-delta') || (b === 'pieralta' && a === 'checkpoint-delta')) {
        total = 15;
        legs.push({
          led: 'C1 | CASTÈLD DE PIERALTA | GARA DE PIERALTA-VALD',
          note: '7 min ridge descent (€0.00 TPV) + 4 min level cross-platform transfer'
        });
        legs.push({
          led: 'R1 | GARA DE PIERALTA-VALD | PUORTA D’ORIENT',
          note: '4 min valley rail hop (€0.00 TPV · 1.5 km east to Checkpoint Delta Museum)'
        });
      } else {
        var infoA = HUB_MINUTES[a] || HUB_MINUTES['puont-aurel'];
        var infoB = HUB_MINUTES[b] || HUB_MINUTES['puont-aurel'];

        if (a === 'pieralta') {
          legs.push({
            led: 'C1 | CASTÈLD DE PIERALTA | GARA DE PIERALTA-VALD',
            note: '7 min kneeling shuttle (€0.00 TPV) + 4 min level island-platform cushion'
          });
          legs.push({
            led: 'R1 | GARA DE PIERALTA-VALD | PUONT-AUREL CENTRAL',
            note: '19 min regional electric train (€0.00 TPV · 550 mm level boarding)'
          });
          total += 30;
        } else if (a !== 'puont-aurel') {
          legs.push({
            led: infoA.led,
            note: infoA.min + ' min step-free run into Puont-Aurel Central · ' + infoA.legTag
          });
          total += infoA.min;
        }

        if (a !== 'puont-aurel' && b !== 'puont-aurel') {
          total += 4;
        }

        if (b === 'pieralta') {
          legs.push({
            led: 'R1 | PUONT-AUREL CENTRAL | GARA DE PIERALTA-VALD',
            note: '19 min regional electric train (€0.00 TPV) + 4 min level island-platform transfer'
          });
          legs.push({
            led: 'C1 | CASTÈLD DE PIERALTA | PUORTA PRINCIPÀLD',
            note: '7 min kneeling ridge shuttle (€0.00 TPV · or Castèld Postèrna before 08:30)'
          });
          total += 30;
        } else if (b !== 'puont-aurel') {
          legs.push({
            led: infoB.led,
            note: infoB.min + ' min step-free arrival leg · ' + infoB.legTag
          });
          total += infoB.min;
        }

        if (infoA.intlKey && infoB.intlKey) {
          hasIntl = true;
          fareText = txtBothIntl;
        } else if (infoA.intlKey === 'frankfurt' || infoB.intlKey === 'frankfurt') {
          hasIntl = true;
          fareText = txtFrankfurt;
        } else if (infoA.intlKey === 'plzen' || infoB.intlKey === 'plzen') {
          hasIntl = true;
          fareText = txtPlzen;
        }
      }

      if (outFareLabel) outFareLabel.textContent = hasIntl ? labelIntl : labelTpv;
      outMin.textContent = total + ' min';
      outFare.textContent = fareText;
      outLegs.innerHTML = legs
        .map(function (l) {
          return (
            '<div class="tpv-leg-item"><span class="led-headcode">' +
            escapeHtmlText(l.led) +
            '</span><span>' +
            escapeHtmlText(l.note) +
            '</span></div>'
          );
        })
        .join('');
    }

    fromSel.addEventListener('change', computeRoute);
    toSel.addEventListener('change', computeRoute);
    for (var p = 0; p < presets.length; p++) {
      presets[p].addEventListener('click', function (ev) {
        var pair = (ev.currentTarget.getAttribute('data-tpv-preset') || 'pieralta:unv').split(':');
        fromSel.value = pair[0] || 'pieralta';
        toSel.value = pair[1] || 'unv';
        computeRoute();
      });
    }
    computeRoute();
  }

  /* --------------------------------------------------------------------------
   * 10. HISTORICAL CURRENCY CONVERTER (`/history`: `€` / `₠` / `℔` Scrip)
   * -------------------------------------------------------------------------- */
  function initCurrencyConverter() {
    var box = document.querySelector('[data-currency-converter]');
    if (!box) return;

    var amountInput = document.getElementById('currency-amount-input');
    var unitSelect = document.getElementById('currency-unit-select');
    var outEur = document.getElementById('currency-out-eur');
    var outEsc = document.getElementById('currency-out-esc');
    var outDem = document.getElementById('currency-out-dem');
    var scripAlert = document.getElementById('currency-scrip-alert');
    if (!amountInput || !unitSelect || !outEur || !outEsc || !outDem) return;

    var RATE_ESC_PER_EUR = 1.95583;

    function updateConversion() {
      var raw = parseFloat(amountInput.value);
      var amt = isNaN(raw) || raw < 0 ? 0 : raw;
      var unit = unitSelect.value || 'esc';

      if (unit === 'scrip') {
        outEur.textContent = '€0.00';
        outEsc.textContent = '₠0.00';
        outDem.textContent = '0.00 DEM';
        if (scripAlert) scripAlert.classList.remove('hidden');
        return;
      }

      if (scripAlert) scripAlert.classList.add('hidden');

      var eurVal = unit === 'eur' ? amt : amt / RATE_ESC_PER_EUR;
      var escVal = unit === 'esc' ? amt : amt * RATE_ESC_PER_EUR;

      outEur.textContent = '€' + eurVal.toFixed(2);
      outEsc.textContent = '₠' + escVal.toFixed(2);
      outDem.textContent = escVal.toFixed(2) + ' DEM';
    }

    amountInput.addEventListener('input', updateConversion);
    unitSelect.addEventListener('change', updateConversion);
    updateConversion();
  }

  initLampSwitcher();
  initSharedLocaleMemory();
  initLocalePicker();
  initBrowserSwitchBanner();
  initLanguageCompiler();
  initDelegatedSpeech();
  initLexiconSearch();
  initLearnerDictionary();
  initLexiconPwaStudio();
  initValdauranQuiz();
  initTpvJourneyPlanner();
  initCurrencyConverter();
  initServiceWorker();
})();
