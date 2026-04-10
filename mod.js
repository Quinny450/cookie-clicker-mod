/* eslint-disable no-var */
(function () {
  'use strict';

  var MOD_NAME = 'Four Fours Ascender';

  function getCurrentScriptUrl() {
    if (document.currentScript && document.currentScript.src) {
      return document.currentScript.src;
    }

    var scripts = document.getElementsByTagName('script');
    if (!scripts.length) {
      return '';
    }

    return scripts[scripts.length - 1].src || '';
  }

  function resolveMainUrl(scriptUrl) {
    return scriptUrl.replace(/mod\.js(\?.*)?$/i, function (match, querySuffix) {
      var suffix = querySuffix || '';
      return 'main.js' + suffix;
    });
  }

  var scriptUrl = getCurrentScriptUrl();

  if (!scriptUrl) {
    console.warn(MOD_NAME + ': could not resolve mod.js URL. Load main.js directly instead.');
    return;
  }

  var mainUrl = resolveMainUrl(scriptUrl);

  if (mainUrl === scriptUrl) {
    console.warn(MOD_NAME + ': could not resolve main.js from mod.js. Load main.js directly instead.');
    return;
  }

  if (typeof Game !== 'undefined' && typeof Game.LoadMod === 'function') {
    Game.LoadMod(mainUrl);
  } else {
    console.warn(MOD_NAME + ': Game.LoadMod is unavailable, so the compatibility loader could not continue.');
  }
})();
