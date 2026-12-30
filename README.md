# Beyond the Silent Stars

A pixel-art space adventure for the browser. This is the first playable slice: one star system, one station, two planets, one boss, three endings. No build step, no libraries, no online services.

## Play it

Double-click `index.html`. It runs straight from the folder in Chrome, Edge, Firefox or Safari.

To put it on GitHub Pages: copy everything in this folder into a repository, then in Settings, Pages, choose the branch and root folder.

## Controls

| | Keyboard and mouse | Controller |
|---|---|---|
| Steer and fly | Mouse, W, A, D | Left stick (right stick aims) |
| Brake, boost | S, Shift | LB, RB |
| Lasers, missile | Click, right-click | RT, LT |
| Walk, jump, jetpack | A and D, Space, hold Space in the air | Left stick, A |
| Use, scan, repair kit | E, R, H | X, Y, D-pad up |
| Map, ship, journal, pause | M, I, L, Esc | View, D-pad down, pause menu, Menu |

Touch: drag on the left half to move; buttons on the right.

## Where things are

| File | What it does |
|---|---|
| `js/data.js` | Upgrades, prices, places, all story text. Start here to rebalance or rewrite |
| `js/levels.js` | The three hand-laid maps |
| `js/foot.js` | On-foot movement, creatures, puzzles, lighting |
| `js/space.js`, `js/boss.js` | Flight, combat, mining, random events, the Warden |
| `js/art.js`, `js/terrain.js` | Everything drawn: ships, planets, props, ground, skies |
| `js/audio.js` | Score and sound effects, all synthesised |
| `js/systems.js` | Saving and input |
| `js/ui.js`, `js/main.js` | Menus, display, game loop |

Saves live in the browser. The Save screen also gives a code you can copy to another device.

## Tests

They need Python with Playwright. Paths at the top of each script point at the original build folder, so change them first.

- `tests/reach.py` checks every item on every map can be reached at the right point in the story
- `tests/sim.py` has a bot fight each enemy and boss, and runs the story to all three endings
- `tests/perf.py` measures frame time in each area

Fonts: Jersey 10 and Tiny5, SIL Open Font Licence, licences in `fonts/`.
