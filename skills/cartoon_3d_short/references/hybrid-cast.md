# Hybrid cast layer — "evolved stickman" characters inside the painted 3D world

Provenance: loop14, 2026-12-12. The competitor video (a Saudi Arabic sparrow short) turned out to mix two skills: **stickman characters**
(kaomei/stickman-video-director grammar, MIT) acting in a **painted 3D world** (mromidev/claude-animated-shorts grammar, MIT).
`loop13` (rich cast) closed composition but not the *drawing family*; the hybrid cast closes it. Credits to both upstream authors stay.

## When to use which cast (one switch, same `drawHuman(who, opts)` contract)

| cast | URL switch | use when |
|---|---|---|
| `hybrid` (default since loop14) | `?cast=hybrid` | the reference is a stickman-family video (round big head, egg torso, thin sticks, heavy ink). **Default.** |
| `rich` | `?cast=rich` | the reference is polished-cartoon (volumetric faces, stitched clothes). Kept as `drawHumanRich` (exported). |

`CAST_STYLE` is read once at import in `story.js` (3-line wiring in `templates/README.md`); staging, cameras, timings, `R()` cache keys are cast-agnostic, so switching costs nothing.

## Measured target (reference still t=104, 720x1280; figure top→sole = 912 px)

| quantity | reference | rich (loop13) | hybrid (loop14) |
|---|---|---|---|
| face width / figure height | 36% (face ellipse w/h = 1.44) | 25% (216/868) | 33% (304/918) |
| hair width / figure height | 55% (curly mass) | 41% | 52% (hero, `hs=1`) |
| torso | egg, 26% wide x 28% tall | rect-ish shirt+overall | egg `hEgg`, 25% wide x ~31% tall |
| visible legs | 29.6% tall, ≈3% wide | 31% tall, 5.3% wide (fat) | 28.5% tall, 2.9% wide |
| head outline | ≈0.9% of height | 0.6% | 1.0% (9.5 card px) |

Honest note on "shorter legs": measured, the reference legs are *not* shorter than the rich cast's (29.6% vs 31%); the visible gap was torso size and leg *thickness*. The hybrid shrinks the torso to an egg and thins the legs to 1.6% of height; leg length is matched, not cut.

## Drawing rules (code: `templates/hybrid-cast.js` = `episode/loop14-web/hybrid-cast.js`, byte-identical; wiring in `templates/README.md`)

- Design canvas unchanged: 600x1000, soles y=968, head top ≈ y 70-100, so hero % of frame is unchanged by the swap.
- Ink `#170d16`, body/head outline `HOW=9.5`, limb outline `6` each side (`hLimb`). Never go below 8 on head/torso.
- Face: **wide ellipse** `hHead(cx,cy,rx,ry)` with `rx ≈ 1.3·ry` (layan 152x114). Features scale with `fw = rx/134` in `hFace` (eyes ±50·fw, blush ±86·fw). Happy = closed arc eyes with lashes + open mouth with tongue; shock = white eyes small pupils.
- Torso: `hEgg(cx, top, bottom, rx)` bezier egg (widest at 62% down). Clothes are clipped to the egg (`hEgg` twice: fill, then outline on top).
- Limbs: `hArm` / `hLegs` = two round-cap strokes (ink then fill) + circle hand r=15 + flat oval shoes. Same pose names as the rich cast: hang, wave/raised, up, point, cheek, belly, cross.
- Curly hair = **small curls, 3 rings** (`hCurlMane`: outer 36, middle 28, inner 20 curls + 6 side locks per side) + front fringe row (`hFringe`). Curl radius ≈ 0.18 of head width. Big beads (r > 0.28 head width) read as rope — that was the first-draft failure.
- Group shots: `o.hs` (hair scale, 0.55 in the family shot) shrinks mane width so four wide heads fit; z-order staggered (father back → mother → sister → Layan front) and scale staggered (0.92/0.90/0.80/0.84) so every face stays visible. Wave with the **outer** arm so the hand never crosses a neighbour's face.
- Identity markers kept: mother hijab as a full drape (face ellipse inside, white trim), father beard along the jaw with mouth visible, Layan white headband + yellow dungarees, sister pink bow/stripes/purple skirt, elder green cardigan + grey cap + moustache.

## Painterly background softening (`paint.js: soften`, applied in `main.js: texM`)

Tiling world textures only (never news/photo/sign/plaque textures): (1) seamless 2-pass blur (6 px at 100% + 1.4 px at 45%), (2) seamless low-frequency warm/cool wash (12 screen + 9 multiply blotches), (3) wide dry-brush dabs, (4) per-surface tile phase offset so surfaces never share a rhythm. Switch off with `?soft=0`. Measured gradient energy on background crops (lower = softer): brick t=60 13.0 → 6.6 (reference 3.9); carpet t=5 5.8 → 3.7 (ref 1.6); floor t=30 4.9 → 4.5 (ref 2.9). **Not closed**: the reference is still 1.5-3x softer; the next step is baked painted backdrops (see ceiling).

## QA tools (skills/cartoon_3d_short/scripts/)

- `still-set.sh <web> <tag> [W]` — renders the reference-moment stills normal and with `&nohum=1` (humans hidden).
- `measure-hero.py <tag>...` — |full − nohuman| mask → rendered hero bbox %, top/bottom %, left/right gap px. Replaces eyeballing; code comments are not measurements.
- `bg-softness.py <ref-dir> <tagA> <tagB>` — background gradient-energy comparison against the reference stills.
- `cards-bbox.mjs <web-dir> out.jpg cards-compare.html` — cast compare sheet (rich row vs hybrid row) + alpha bbox of every card (`templates/cards-compare.html`).
- `moments.sparrow.json` — the episode's reference frames and background crops; copy and edit it for a new episode (`--moments file.json`).

## Gates added for the hybrid cast

- [ ] Hero 55-85%, group 44-50% (measured with `measure-hero.py`, not claimed).
- [ ] Every face fully visible in group shots; no hand across a neighbour's face.
- [ ] Margins ≥ 15 px at 1080 on sides that must not crop (loop13 shots 'room*' already touch both edges by design).
- [ ] Hair reads as fluffy small curls at 600x600 face crops (no bead ropes, no dark hole around the face).
- [ ] Smoke test: 36 frames across the film, no black frames (`render.mjs` with `CHECK=1`).

## Ceiling (state it before promising parity)

Cast and composition now match the reference's drawing family. Still open: (1) reference backgrounds are baked painted gradients with fog and bloom — textured geometry stays 1.5-3x sharper; the next jump is painted backdrop plates per shot (or a painted post-pass), not more texture code; (2) reference characters are lit by painted rim light and have per-frame wobble — cards are static sprites with bob/blink only; (3) reference staging differs per beat (t=5 white corridor wide, t=30 bird extreme close-up, t=60 brick-box skyline) — that is a shot-list rematch, a separate pass from drawing.

## Rule: world = three.js, everything that lives in it = stickman-style cards
Only the environment (rooms, streets, sky, light) is real 3D. Characters, animals and birds are 2D "evolved stickman" cards: sphere/egg body, heavy ink outline (HOW 9.5), huge googly eyes, thin stick legs. `hybridBirdCard(col, belly, wing, opts)` in `hybrid-cast.js` is the bird of this layer (same contract/feet line as the rich `birdCard`; `?cast=rich` falls back). Props are the next candidates for the same treatment.
Corollary (from the stroke test): only characters/animals carry the heavy ink stroke; the world is FLAT — plain color planes (no plaster/wood/marble texture), thin light panel lines on doors. Corridor in loop14 uses `C('#f0f0f6')` walls and `C('#eceaec')` floor instead of textures.
Global switch: `texM` in `main.js` runs every surface texture through `P.flatten(…, 0.72)` (pull toward mean colour, keep faint lines). `?flat=0` restores the old textured world, `?flat=1` is fully plain.
