# Gravetide

A dark gothic survivors-like with Diablo-style loot. Fight through 16 levels to Maldrath, Lord of the Pit.

Play: open `index.html` in a browser. Move with your thumb, the arrow keys or WASD. Weapons fire by themselves, and anything bright pink will hurt you.

- `data.js`: heroes, weapons, monsters, gear and levels
- `logic.js`: the rules
- `screens.js`, `mkui.py`: menus and drawing, built into `draw.js` and `index.html`
- `grand.js`: the Grand Fusion animations and their reveal
- `gothic.py`, `legends.py`, `fusions.py`, `grands.py`, `mkart.py`: pixel art, built into `art.js`
- `sim.js`, `sims.sh`, `cover.js`: computer-player tests
- `guides/`: the player guide and gear list

The two build scripts also read files from the earlier game in `../last-clerk`, which is not included here.
