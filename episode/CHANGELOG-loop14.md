# Loop14 — hybrid cast + painterly backgrounds (2026-12-12)

Base: `episode/loop13-web/` (approved). Result: `episode/loop14-web/` — full files, install verbatim (backup `.pre-loop14`, `cmp`).
Reference for all numbers: competitor video, stills at t = 5, 30, 60, 104, 130, 168 s (kept outside the repo tree; frames only in `compare/`).

## Frozen (verified identical to loop13)
`toon.js toonbase.js roman.js motion.js story-film.js index.html cards.html` byte-identical. `story.js`: SHOTS/line table/cameras/DOF untouched.
`SCRIPT-*`, `vo-v3-timings.json`, `mix.mp3`, `captions.ass` untouched. No synthesized music.

## Changed files
| file | change |
|---|---|
| `hybrid-cast.js` (new) | the hybrid cast kit + `drawHumanHybrid`, extracted from `story.js` (render verified pixel-identical, max diff 0 on the six moments); copy in `skills/cartoon_3d_short/templates/`. |
| `story.js` | imports/re-exports `drawHumanHybrid`; `drawHuman` is now a switch: `hybrid` (`drawHumanHybrid` from `hybrid-cast.js`) or `rich` (`drawHumanRich`, loop13 code, exported). `?cast=rich` restores loop13. Staging: lionDoor elder x −119.78→−119.85; family shot (`memory`) positions/z/scale restaged (4 lines) so wider heads stay uncropped and every face visible; Layan waves with the outer arm; `hs:0.55` smaller hair for the two girls in the group only. |
| `paint.js` | + `soften()` (seamless blur + low-frequency wash + dabs). |
| `main.js` | `texM` applies `soften` + per-surface tile offset (`?soft=0` disables); `?nohum=1` hides humans (QA only). |
| `cards14.html` | cast compare sheet rich vs hybrid + alpha bbox. |

## Gaps closed (user's list) — what was measured
| gap | reference | loop13 | loop14 |
|---|---|---|---|
| rounder/bigger head | face w/h 1.44, 36% of height | 25% | 33% (w/h 1.33) |
| plumper body | egg torso | rect shirt | `hEgg` egg, 25% wide |
| curly hair real volume | hair 55% of height | 41% | 52% (3 rings of small curls) |
| heavier outline | ≈0.9% of height | 0.6% | 1.0% |
| legs | 29.6% tall, 3% wide | 31% tall, 5.3% wide | 28.5% tall, 2.9% wide |
| softer backgrounds | gradient energy 0.8-3.9 | 5-13 | 3.7-6.6 |

Finding: the reference's legs are **not** shorter than loop13's; the visual difference was torso size and leg thickness (so legs were thinned, not cut).

## Rendered before/after at the six reference moments (1080x1920, `measure-hero.py`)
| moment | hero % loop13 → loop14 | left/right gap px loop13 → loop14 |
|---|---|---|
| t=5 elder | 62.3 → 62.3 (gate 55-85) | right 27 → 26 |
| t=104 Layan | 80.3 → 82.6 (gate 55-85) | left 25 → 34 |
| t=130 family (group, gate 44-50) | 45.6 → 46.5 | left/right 15/58 → 28/65 |
| t=30, t=60, t=168 | no humans (birds/news): unchanged | — |

Background gradient energy (lower = softer; reference in brackets): t=5 carpet 5.7→3.7 (1.6); t=30 floor 4.9→4.5 (2.9); t=60 brick 13.0→6.6 (3.9); t=104 ground 5.6→4.5 (0.8).

Smoke: 36 frames across the film (every 150), no black frames, no page errors. **Not done:** full 5310-frame render, encode, loudness/caption burn check (RENDER-loop14.bat does it).

## Evidence in `compare/`
`loop14-compare-t5-t30-t60.jpg`, `loop14-compare-t104-t130-t168.jpg` (REF | loop13 | loop14), `loop14-face-crops-600.jpg`, `loop14-cast-compare-rich-vs-hybrid.jpg`, `loop14-smoke-36frames.jpg`.

## Honest remaining gaps (the ceiling)
1. Backgrounds still 1.5-3x sharper than the reference's baked painted gradients; next jump = painted backdrop plates per shot (or a painted post-pass), not more texture code.
2. Reference staging differs at t=5 (white corridor wide), t=30 (bird extreme close-up), t=60 (brick-box skyline) — shot-list rematch is a separate pass.
3. Cards are static sprites (bob + blink); the reference has painted rim light and wobble.
4. Mother's face is partly behind father's head in the family shot (reference has the same overlap; all four faces are visible).
5. Room shots (`room`, `roomCU`) already touched both frame edges in loop13 (group intentionally cropped); unchanged by design, hybrid heads are slightly wider (hero 57.7→59.6% at frame 60).
