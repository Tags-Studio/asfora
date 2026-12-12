# templates/

| file | what | how to use |
|---|---|---|
| `hybrid-cast.js` | zero-dependency hybrid (evolved-stickman) cast kit + the sparrow-family reference cast `drawHumanHybrid` | copy next to `story.js`; `import { drawHumanHybrid } from './hybrid-cast.js'`; for a new cast compose the exported `h*` helpers. Spec: `../references/hybrid-cast.md`. Source of truth = `episode/loop14-web/hybrid-cast.js` (kept byte-identical, `cmp` it after edits). |
| `cards-compare.html` | rich-vs-hybrid cast sheet + card bbox | serve the episode web folder, open it (or `scripts/cards-bbox.mjs <web> out.jpg cards-compare.html`) |

Wiring in `story.js` (3 lines): `import { drawHumanHybrid } from './hybrid-cast.js'; export { drawHumanHybrid };` and
`export const CAST_STYLE = new URLSearchParams(location.search).get('cast') || 'hybrid'; export function drawHuman(who,o){ return CAST_STYLE==='rich' ? drawHumanRich(who,o) : drawHumanHybrid(who,o); }`.
The world side (soften) lives in `episode/loop14-web/paint.js: soften` + `main.js: texM` — copy both when starting a new episode.
