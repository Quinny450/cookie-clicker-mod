# Four Fours Ascender

A Cookie Clicker mod that automatically ascends once your legacy value contains at least four `4` digits.

The mod also adds a small toggle button to the left side of the game so you can turn the watcher on or off without reloading the page. For Steam installs, the repo now includes the official `AllowSteamAchievs` flag so achievements stay enabled while the mod is active.

## What is included

- `main.js`: the primary mod entry used by Cookie Clicker local and Workshop installs
- `mod.js`: a compatibility loader that forwards older GitHub `mod.js` links to `main.js`
- `info.txt`: official Steam mod metadata, including `AllowSteamAchievs`
- `modinfo.json`: lightweight project metadata
- `package.json`: a tiny project manifest with a syntax-check script

## Quick start

1. Open Cookie Clicker.
2. Open your browser dev tools console.
3. Load the mod with:

```js
Game.LoadMod('https://raw.githubusercontent.com/<your-user>/<your-repo>/refs/heads/main/main.js');
```

If you already shared a `mod.js` link, that compatibility file still works and will load `main.js` from the same folder.

## Steam / local mod install

1. Put this folder in Cookie Clicker's `mods/local` directory.
2. Make sure `info.txt` and `main.js` are both in the mod root.
3. Enable the mod in-game.

`info.txt` includes `AllowSteamAchievs: 1`, which is the official Cookie Clicker flag for keeping Steam achievements enabled on honest mods.

## Development notes

- The mod uses `Game.registerMod`, which is the standard Cookie Clicker mod entry point.
- State is saved with the normal Cookie Clicker save system through the mod's `save` and `load` methods.
- The legacy watcher checks the total legacy value available from the current save and ascends once that value includes four `4` digits.
- The small UI toggle is injected with plain DOM APIs to keep the mod dependency-free.
- `main.js` is the real entry file; `mod.js` exists only to preserve older browser-loading URLs.

## Extending the mod

Possible next steps:

- make the watched digit configurable
- add a setting for exact matches versus at-least matches
- show the current legacy count in a dedicated status panel
- add automatic reincarnation logic after ascension if you want a full loop

## Validate the file

If Node.js is installed, run:

```powershell
npm run check
```
