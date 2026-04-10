/* eslint-disable no-var */
(function () {
  'use strict';

  var MOD_ID = 'starterBakery';
  var MOD_NAME = 'Starter Bakery';
  var MOD_VERSION = '0.1.0';
  var BUTTON_ID = 'starterBakeryButton';
  var STYLE_ID = 'starterBakeryStyles';

  var state = {
    sprinkleClicks: 0,
    cookiesPerSprinkle: 77
  };

  function getButtonLabel() {
    return 'Sprinkle +' + state.cookiesPerSprinkle;
  }

  function getButtonTitle() {
    return 'Grant a small cookie bonus. Used ' + state.sprinkleClicks + ' times.';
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
      '  background: linear-gradient(180deg, #d59542 0%, #8a4e18 100%);',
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

  function handleSprinkleClick() {
    Game.Earn(state.cookiesPerSprinkle);
    state.sprinkleClicks += 1;
    updateButtonText();

    Game.Notify(
      MOD_NAME,
      'You gained ' + Beautify(state.cookiesPerSprinkle) + ' cookies.',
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
    button.addEventListener('click', handleSprinkleClick);

    leftSection.appendChild(button);
  }

  function restoreState(rawSave) {
    if (!rawSave) {
      return;
    }

    try {
      var parsed = JSON.parse(rawSave);

      if (typeof parsed.sprinkleClicks === 'number') {
        state.sprinkleClicks = parsed.sprinkleClicks;
      }

      if (typeof parsed.cookiesPerSprinkle === 'number' && parsed.cookiesPerSprinkle > 0) {
        state.cookiesPerSprinkle = parsed.cookiesPerSprinkle;
      }
    } catch (error) {
      console.warn(MOD_NAME + ': could not load saved data.', error);
    }
  }

  Game.registerMod(MOD_ID, {
    init: function () {
      // Cookie Clicker can rebuild parts of the interface, so we keep the
      // starter button resilient by checking for it on the game's update loop.
      ensureStyles();
      ensureButton();
      Game.registerHook('logic', ensureButton);

      Game.Notify(
        MOD_NAME + ' v' + MOD_VERSION,
        'Starter mod loaded successfully.',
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
