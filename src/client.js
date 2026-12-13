/**
 * @license MIT
 * ============================================================================
 * READ-ALONG TEACHING OVERVIEW: src/client.js
 * Property: https://valdaura.raggiesoft.com (Republica de Valdaura Civic Portal)
 * ============================================================================
 * PLAIN-ENGLISH PURPOSE (PROGRESSIVE ENHANCEMENT IN THE BROWSER):
 *   Every single page across all 7 languages on `valdaura.raggiesoft.com` is
 *   pre-rendered as static HTML5 first—so search engines, social-media cards,
 *   and screen readers work immediately even if JavaScript is disabled.
 *
 *   Once the browser loads, this lightweight script enhances four features:
 *     1. Daylight / Auto / Evening Lamp Switcher (`data-lamp-mode`).
 *     2. Smart Browser-Language Recommendation on the `Valdauràn` Switch Banner:
 *        Checks `navigator.languages` (e.g. `fr-CA`, `en-CA`, `en-US`, `de-DE`,
 *        `fr-FR`, `en-GB`) and highlights the visitor's closest flag button
 *        with a subtle "Recommended" badge—without ever hijacking or auto-
 *        redirecting away from the native `Valdauràn` landing experience!
 *     3. Live 6-Rule Vulgar Latin -> Valdauràn Sound-Shift Compiler on `/learn`.
 *     4. Click-to-Hear Traveller's Phrasebook (`autoplay: false`) & Instant
 *        Quadrilingual Lexicon Filter on `/learn`.
 *     5. Accessible Desktop Flag Language Picker Popover (`[data-locale-picker]`)
 *        with `aria-expanded`, `Escape` focus return, and outside-click dismiss
 *        (rendering inline as a 2-column touch grid inside mobile drawers).
 * ============================================================================
 */
(function () {
  'use strict';

  document.documentElement.setAttribute('data-js-ready', 'true');

  var LAMP_STORAGE_KEY = 'rs_valdaura_lamp_mode';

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
   * 2. SMART BROWSER-MATCHED FLAG HIGHLIGHTER ON THE VALDAURÀN SWITCH BANNER
   * -------------------------------------------------------------------------- */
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
   * 3. LIVE 6-RULE VULGAR LATIN -> VALDAURÀN COMPILER SANDBOX (`/learn`)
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
   * 4. CLICK-TO-HEAR PHRASEBOOK (`autoplay: false`) & LEXICON SEARCH FILTER
   * -------------------------------------------------------------------------- */
  function initPhrasebookAudio() {
    var buttons = document.querySelectorAll('[data-speak-valdauran]');
    if (!buttons.length) return;

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (ev) {
        var phrase = ev.currentTarget.getAttribute('data-speak-valdauran') || '';
        if (!phrase || !('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
          return;
        }
        window.speechSynthesis.cancel();
        var utter = new window.SpeechSynthesisUtterance(phrase);
        /* Alpine Romance phonetic cadence closest to spoken Valdauràn */
        utter.lang = 'it-IT';
        utter.rate = 0.9;
        window.speechSynthesis.speak(utter);
      });
    }
  }

  function initLexiconSearch() {
    var searchInput = document.getElementById('lexicon-search-input');
    var rows = document.querySelectorAll('[data-lexicon-row]');
    var status = document.getElementById('lexicon-filter-status');

    if (!searchInput || !rows.length) return;

    searchInput.addEventListener('input', function () {
      var q = String(searchInput.value || '').trim().toLowerCase();
      var shown = 0;
      for (var i = 0; i < rows.length; i++) {
        var hay = (rows[i].getAttribute('data-lexicon-haystack') || '').toLowerCase();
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

  initLampSwitcher();
  initLocalePicker();
  initBrowserSwitchBanner();
  initLanguageCompiler();
  initPhrasebookAudio();
  initLexiconSearch();
})();
