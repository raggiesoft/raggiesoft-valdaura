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

  /* --------------------------------------------------------------------------
   * 6. MULTILINGUAL LEARNER'S TRANSLATION DICTIONARY & QUIZ (`/learn`)
   * -------------------------------------------------------------------------- */
  function initLearnerDictionary() {
    var root = document.querySelector('[data-learner-dict]');
    if (!root) return;

    var langButtons = root.querySelectorAll('[data-dict-lang]');
    var dirButtons = root.querySelectorAll('[data-dict-dir]');
    var catButtons = root.querySelectorAll('[data-dict-cat]');
    var searchInput = document.getElementById('learner-dict-search');
    var countEl = document.getElementById('learner-dict-count');
    var cards = root.querySelectorAll('[data-dict-card]');
    var countSuffix = root.getAttribute('data-count-suffix') || 'entries shown';

    var activeLang = root.getAttribute('data-default-source') || 'en-us';
    if (root.getAttribute('data-auto-detect') === 'true') {
      var detected = detectPreferredLocaleCode();
      if (detected) activeLang = detected;
    }
    var activeDir = 'to-va';
    var activeCat = 'all';

    function renderDictionaryState() {
      var query = searchInput ? String(searchInput.value || '').trim().toLowerCase() : '';
      var shown = 0;

      for (var lb = 0; lb < langButtons.length; lb++) {
        var lMatch = langButtons[lb].getAttribute('data-dict-lang') === activeLang;
        langButtons[lb].setAttribute('aria-pressed', lMatch ? 'true' : 'false');
      }
      for (var db = 0; db < dirButtons.length; db++) {
        var dMatch = dirButtons[db].getAttribute('data-dict-dir') === activeDir;
        dirButtons[db].setAttribute('aria-pressed', dMatch ? 'true' : 'false');
      }
      for (var cb = 0; cb < catButtons.length; cb++) {
        var cMatch = catButtons[cb].getAttribute('data-dict-cat') === activeCat;
        catButtons[cb].setAttribute('aria-pressed', cMatch ? 'true' : 'false');
      }

      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var cat = card.getAttribute('data-dict-entry-cat') || '';
        var vaTerm = card.getAttribute('data-valdauran') || '';
        var locMeaning = card.getAttribute('data-m-' + activeLang) || card.getAttribute('data-m-en-us') || '';
        var locExample = card.getAttribute('data-ex-' + activeLang) || card.getAttribute('data-ex-en-us') || '';
        var hay = (card.getAttribute('data-dict-haystack') || '').toLowerCase();

        var primaryEl = card.querySelector('[data-dict-primary]');
        var secondaryEl = card.querySelector('[data-dict-secondary]');
        var exEl = card.querySelector('[data-dict-example]');

        if (primaryEl && secondaryEl) {
          if (activeDir === 'to-va') {
            primaryEl.textContent = locMeaning;
            primaryEl.removeAttribute('lang');
            primaryEl.removeAttribute('translate');
            secondaryEl.textContent = vaTerm;
            secondaryEl.setAttribute('lang', 'x-valdauran');
            secondaryEl.setAttribute('translate', 'no');
          } else {
            primaryEl.textContent = vaTerm;
            primaryEl.setAttribute('lang', 'x-valdauran');
            primaryEl.setAttribute('translate', 'no');
            secondaryEl.textContent = locMeaning;
            secondaryEl.removeAttribute('lang');
            secondaryEl.removeAttribute('translate');
          }
        }
        if (exEl) {
          exEl.textContent = locExample;
        }

        var catOk = activeCat === 'all' || cat === activeCat;
        var searchOk = !query || hay.indexOf(query) !== -1;
        var vis = catOk && searchOk;
        card.classList.toggle('hidden', !vis);
        if (vis) shown++;
      }

      if (countEl) {
        countEl.textContent = shown + ' ' + countSuffix;
      }
    }

    for (var l = 0; l < langButtons.length; l++) {
      langButtons[l].addEventListener('click', function (ev) {
        activeLang = ev.currentTarget.getAttribute('data-dict-lang') || 'en-us';
        renderDictionaryState();
      });
    }
    for (var d = 0; d < dirButtons.length; d++) {
      dirButtons[d].addEventListener('click', function (ev) {
        activeDir = ev.currentTarget.getAttribute('data-dict-dir') || 'to-va';
        renderDictionaryState();
      });
    }
    for (var c = 0; c < catButtons.length; c++) {
      catButtons[c].addEventListener('click', function (ev) {
        activeCat = ev.currentTarget.getAttribute('data-dict-cat') || 'all';
        renderDictionaryState();
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', renderDictionaryState);
    }

    renderDictionaryState();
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
   * 7. TPV FARE-FREE TAKTFAHRPLAN JOURNEY PLANNER (`/transit`)
   * -------------------------------------------------------------------------- */
  function initTpvJourneyPlanner() {
    var box = document.querySelector('[data-tpv-planner]');
    if (!box) return;

    var fromSel = document.getElementById('tpv-from-select');
    var toSel = document.getElementById('tpv-to-select');
    var outMin = document.getElementById('tpv-out-minutes');
    var outFare = document.getElementById('tpv-out-fare');
    var outLegs = document.getElementById('tpv-out-legs');
    var presets = box.querySelectorAll('[data-tpv-preset]');
    if (!fromSel || !toSel || !outMin || !outFare || !outLegs) return;

    /* Canonical travel times along the west-to-east Golden Valley spine relative to Puont-Aurel Central */
    var HUB_MINUTES = {
      frankfurt: { min: 155, led: 'EX 117 | FRANKFURT FLUGHAFEN | PUONT-AUREL CENTRAL', intl: '€38.00 EuroBahn Cross-Border (Domestic TPV €0.00)' },
      'camp-aurel': { min: 10, led: 'R1 | GARA DE CAMP-AUREL (NATO) | PUONT-AUREL CENTRAL', intl: null },
      'puont-aurel': { min: 0, led: 'HUB | PUONT-AUREL CENTRAL | ZERO TURNSTILES', intl: null },
      unv: { min: 5, led: 'M1 | PUONT-AUREL CENTRAL | UNIVERSITÀLD NACIONÀLD', metro: true },
      liceu: { min: 7, led: 'M1 | PUONT-AUREL CENTRAL | LICEU INTERNACIONÀLD', metro: true },
      ospitald: { min: 6, led: 'M2 | PUONT-AUREL CENTRAL | OSPITÀLD NACIONÀLD', metro: true },
      'pieralta-vald': { min: 19, led: 'R1 | PUONT-AUREL CENTRAL | GARA DE PIERALTA-VALD', intl: null },
      pieralta: { min: 30, led: 'C1 | CASTÈLD DE PIERALTA | PUORTA PRINCIPÀLD', viaVald: true },
      'checkpoint-delta': { min: 23, led: 'R1 | GARA DE PIERÀLTA-VALD | PUORTA D’ORIENT', eastVald: true },
      plzen: { min: 78, led: 'ER 204 | PUONT-AUREL Q1 | PLZEŇ HL.N.', intl: '€19.00 BohemiaRail Precleared (Domestic TPV €0.00)' }
    };

    function computeRoute() {
      var a = fromSel.value || 'pieralta';
      var b = toSel.value || 'unv';

      if (a === b) {
        outMin.textContent = '0 min';
        outFare.textContent = '€0.00 (Same Station)';
        outLegs.innerHTML =
          '<div class="tpv-leg-item"><span class="led-headcode">TPV | QUAI A NIVÈLD 550 MM</span><span>Origin and destination are the same step-free station.</span></div>';
        return;
      }

      var legs = [];
      var total = 0;
      var fareText = '€0.00 (100% TPV Gratuìt)';

      /* Exact canonical shortcuts along the eastern Pieralta ridge & valley */
      if ((a === 'pieralta' && b === 'pieralta-vald') || (b === 'pieralta' && a === 'pieralta-vald')) {
        total = 7;
        legs.push({
          led: 'C1 | CASTÈLD DE PIERALTA | GARA DE PIERALTA-VALD',
          note: '7 min electric-hybrid kneeling shuttle · zero stairs onto covered island platform'
        });
      } else if ((a === 'pieralta' && b === 'checkpoint-delta') || (b === 'pieralta' && a === 'checkpoint-delta')) {
        total = 15;
        legs.push({
          led: 'C1 | CASTÈLD DE PIERALTA | GARA DE PIERALTA-VALD',
          note: '7 min ridge descent + 4 min level cross-platform transfer'
        });
        legs.push({
          led: 'R1 | GARA DE PIERALTA-VALD | PUORTA D’ORIENT',
          note: '4 min valley rail hop (1.5 km east to Checkpoint Delta Museum)'
        });
      } else {
        var infoA = HUB_MINUTES[a] || HUB_MINUTES['puont-aurel'];
        var infoB = HUB_MINUTES[b] || HUB_MINUTES['puont-aurel'];

        if (a === 'pieralta') {
          legs.push({
            led: 'C1 | CASTÈLD DE PIERALTA | GARA DE PIERALTA-VALD',
            note: '7 min kneeling shuttle + 4 min guaranteed level island-platform cushion'
          });
          legs.push({
            led: 'R1 | GARA DE PIERALTA-VALD | PUONT-AUREL CENTRAL',
            note: '19 min regional electric train (120–140 km/h · 550 mm level boarding)'
          });
          total += 30;
        } else if (a !== 'puont-aurel') {
          legs.push({
            led: infoA.led,
            note: infoA.min + ' min step-free run into Puont-Aurel Central'
          });
          total += infoA.min;
        }

        if (a !== 'puont-aurel' && b !== 'puont-aurel') {
          total += 4; /* Guaranteed 4-minute zero-turnstile glass-lift / cross-platform cushion */
        }

        if (b === 'pieralta') {
          legs.push({
            led: 'R1 | PUONT-AUREL CENTRAL | GARA DE PIERALTA-VALD',
            note: '19 min regional electric train + 4 min level island-platform transfer'
          });
          legs.push({
            led: 'C1 | CASTÈLD DE PIERALTA | PUORTA PRINCIPÀLD',
            note: '7 min kneeling ridge shuttle (or Castèld Postèrna before 08:30)'
          });
          total += 30;
        } else if (b !== 'puont-aurel') {
          legs.push({
            led: infoB.led,
            note: infoB.min + ' min step-free arrival leg (zero faregates)'
          });
          total += infoB.min;
        }

        if (infoA.intl) fareText = infoA.intl;
        else if (infoB.intl) fareText = infoB.intl;
      }

      outMin.textContent = total + ' min';
      outFare.textContent = fareText;
      outLegs.innerHTML = legs
        .map(function (l) {
          return (
            '<div class="tpv-leg-item"><span class="led-headcode">' +
            l.led.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') +
            '</span><span>' +
            l.note.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') +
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
   * 8. HISTORICAL CURRENCY CONVERTER (`/history`: `€` / `₠` / `℔` Scrip)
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
  initLocalePicker();
  initBrowserSwitchBanner();
  initLanguageCompiler();
  initPhrasebookAudio();
  initLexiconSearch();
  initLearnerDictionary();
  initValdauranQuiz();
  initTpvJourneyPlanner();
  initCurrencyConverter();
})();
