# Cookie Clicker Mod Starter

A starter repository for building and sharing a Cookie Clicker mod.

This repo ships with a small example mod called `Starter Bakery`. It adds a button to the left side of the game that grants a small cookie bonus and keeps track of how many times it has been used.

## What is included

- `mod.js`: the file Cookie Clicker loads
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
- The example UI is injected with plain DOM APIs to keep the starter dependency-free.

## Extending the mod

Good next steps:

- add upgrade logic
- add custom achievements
- hook into Cookie Clicker events
- split the mod into source and build output once the project grows

## Validate the file

If Node.js is installed, run:

```powershell
npm run check
```
