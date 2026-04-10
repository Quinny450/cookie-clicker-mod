/* eslint-disable no-var */
(function () {
  'use strict';

  var MOD_ID = 'fourFoursAscender';
  var MOD_NAME = 'Four Fours Ascender';
  var MOD_VERSION = '0.2.0';
  var BUTTON_ID = 'fourFoursAscenderButton';
  var STYLE_ID = 'fourFoursAscenderStyles';
  var TARGET_DIGIT = '4';
  var REQUIRED_MATCHES = 4;

  var state = {
    autoAscendEnabled: true,
    ascensionsTriggered: 0,
    lastTriggeredLegacy: ''
  };

  function countDigitMatches(value, digit) {
    var matches = value.match(new RegExp(digit, 'g'));
    return matches ? matches.length : 0;
  }

  function getLegacyInfo() {
    var cookiesReset = typeof Game.cookiesReset === 'number' ? Game.cookiesReset : 0;
    var cookiesEarned = typeof Game.cookiesEarned === 'number' ? Game.cookiesEarned : 0;
    var currentCookies = cookiesReset + cookiesEarned;
    var totalLegacy = Math.floor(Game.HowMuchPrestige(currentCookies));
    var previousLegacy = Math.floor(Game.HowMuchPrestige(cookiesReset));
    var legacyGain = Math.max(0, totalLegacy - previousLegacy);

    return {
      totalLegacy: totalLegacy,
      legacyGain: legacyGain,
      legacyText: String(totalLegacy),
      fourCount: countDigitMatches(String(totalLegacy), TARGET_DIGIT)
    };
  }

  function getButtonLabel() {
    return state.autoAscendEnabled ? 'Auto Ascend: ON' : 'Auto Ascend: OFF';
  }

  function getButtonTitle() {
    var legacyInfo = getLegacyInfo();
    return (
      'Ascend automatically when total legacy contains at least ' +
      REQUIRED_MATCHES +
      ' fours. Current legacy: ' +
      Beautify(legacyInfo.totalLegacy) +
      ' (' +
      legacyInfo.fourCount +
      '/' +
      REQUIRED_MATCHES +
      ' fours). Triggered ' +
      state.ascensionsTriggered +
      ' times.'
    );
  }

  function updateButtonText() {
    var button = document.getElementById(BUTTON_ID);
    if (!button) {
      return;
    }

    button.textContent = getButtonLabel();
    button.title = getButtonTitle();
  }

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '#' + BUTTON_ID + ' {',
      '  position: absolute;',
      '  left: 16px;',
      '  bottom: 16px;',
      '  z-index: 20;',
      '  padding: 10px 14px;',
      '  border: 1px solid rgba(255, 255, 255, 0.25);',
      '  border-radius: 999px;',
      '  background: linear-gradient(180deg, #6da544 0%, #2d5c1d 100%);',
      '  color: #fff7e2;',
      '  font-weight: bold;',
      '  font-size: 14px;',
      '  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);',
      '  cursor: pointer;',
      '  transition: transform 120ms ease, filter 120ms ease;',
      '}',
      '#' + BUTTON_ID + ':hover {',
      '  transform: translateY(-1px);',
      '  filter: brightness(1.08);',
      '}',
      '#' + BUTTON_ID + ':active {',
      '  transform: translateY(1px);',
      '}'
    ].join('\n');

    document.head.appendChild(style);
  }

  function toggleAutoAscend() {
    state.autoAscendEnabled = !state.autoAscendEnabled;
    updateButtonText();

    Game.Notify(
      MOD_NAME,
      state.autoAscendEnabled
        ? 'Auto ascension is enabled.'
        : 'Auto ascension is disabled.',
      [16, 5],
      4
    );
  }

  function ensureButton() {
    var existingButton = document.getElementById(BUTTON_ID);
    if (existingButton) {
      updateButtonText();
      return;
    }

    var leftSection = document.getElementById('sectionLeft');
    if (!leftSection) {
      return;
    }

    var button = document.createElement('button');
    button.id = BUTTON_ID;
    button.type = 'button';
    button.textContent = getButtonLabel();
    button.title = getButtonTitle();
    button.addEventListener('click', toggleAutoAscend);

    leftSection.appendChild(button);
  }

  function restoreState(rawSave) {
    if (!rawSave) {
      return;
    }

    try {
      var parsed = JSON.parse(rawSave);

      if (typeof parsed.autoAscendEnabled === 'boolean') {
        state.autoAscendEnabled = parsed.autoAscendEnabled;
      }

      if (typeof parsed.ascensionsTriggered === 'number') {
        state.ascensionsTriggered = parsed.ascensionsTriggered;
      }

      if (typeof parsed.lastTriggeredLegacy === 'string') {
        state.lastTriggeredLegacy = parsed.lastTriggeredLegacy;
      }
    } catch (error) {
      console.warn(MOD_NAME + ': could not load saved data.', error);
    }
  }

  function shouldAutoAscend(legacyInfo) {
    return state.autoAscendEnabled && legacyInfo.legacyGain > 0 && legacyInfo.fourCount >= REQUIRED_MATCHES;
  }

  function maybeAutoAscend() {
    var legacyInfo = getLegacyInfo();

    updateButtonText();

    if (!shouldAutoAscend(legacyInfo)) {
      if (legacyInfo.legacyGain === 0) {
        state.lastTriggeredLegacy = '';
      }

      return;
    }

    if (Game.OnAscend || Game.AscendTimer > 0) {
      return;
    }

    if (state.lastTriggeredLegacy === legacyInfo.legacyText) {
      return;
    }

    state.lastTriggeredLegacy = legacyInfo.legacyText;
    state.ascensionsTriggered += 1;
    updateButtonText();

    // We intentionally target the total legacy value because that is the
    // number Cookie Clicker surfaces as the account's legacy progression.
    Game.Notify(
      MOD_NAME,
      'Legacy ' +
        Beautify(legacyInfo.totalLegacy) +
        ' contains ' +
        legacyInfo.fourCount +
        ' fours. Ascending now.',
      [19, 7],
      6
    );

    Game.Ascend(1);
  }

  Game.registerMod(MOD_ID, {
    init: function () {
      // Cookie Clicker can rebuild parts of the interface, so we keep the
      // toggle button resilient by checking for it on the game's update loop.
      ensureStyles();
      ensureButton();
      Game.registerHook('logic', ensureButton);
      Game.registerHook('logic', maybeAutoAscend);

      Game.Notify(
        MOD_NAME + ' v' + MOD_VERSION,
        'Watching your legacy for four 4s.',
        [16, 5],
        4
      );
    },

    save: function () {
      return JSON.stringify(state);
    },

    load: function (rawSave) {
      restoreState(rawSave);
      updateButtonText();
    }
  });
})();
