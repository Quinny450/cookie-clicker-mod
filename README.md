# Four Fours Ascender

A Cookie Clicker mod that automatically ascends once your legacy value contains at least four `4` digits.

The mod also adds a small toggle button to the left side of the game so you can turn the watcher on or off without reloading the page.

## What is included

- `mod.js`: the auto-ascend mod Cookie Clicker loads
- `modinfo.json`: lightweight project metadata
- `package.json`: a tiny project manifest with a syntax-check script

## Quick start

1. Open Cookie Clicker.
2. Open your browser dev tools console.
3. Load the mod with:

```js
Game.LoadMod('https://raw.githubusercontent.com/<your-user>/<your-repo>/refs/heads/main/mod.js');
```

For a local test, serve this folder with a simple static server and point `Game.LoadMod(...)` at the hosted `mod.js` file.

## Development notes

- The mod uses `Game.registerMod`, which is the standard Cookie Clicker mod entry point.
- State is saved with the normal Cookie Clicker save system through the mod's `save` and `load` methods.
- The legacy watcher checks the total legacy value available from the current save and ascends once that value includes four `4` digits.
- The small UI toggle is injected with plain DOM APIs to keep the mod dependency-free.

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
