# Cartoon 3D Short

## Map of this skill (start here)

| I want to… | go to |
|---|---|
| understand what the upstream system is and what it can do | `Know what this system is` |
| build a new episode like the approved sparrow one | `Start at the approved quality baseline` → `references/approved-quality-baseline.md` |
| match a stickman-family reference (big round heads, egg bodies, thin legs) | `Choose the cast layer` → `references/hybrid-cast.md` + `templates/hybrid-cast.js` |
| keep the upstream locked look (light/ink/lens/camera values) | `Hold the locked look` → `references/look-values.md` |
| run the multi-agent / external-model look-match loop | `Run the look-match loop` |
| QA stills and final renders | `Check the final render` + `scripts/` (hero bbox, background softness) |
| avoid known failures | `Know the traps` |

Files: `references/` (baseline, hybrid-cast spec, look values, measured reports) · `templates/` (hybrid cast kit, cast compare page) · `scripts/` (still-set.sh, measure-hero.py, bg-softness.py, cards-bbox.mjs, moments.sparrow.json). Reference episode code: `episode/loop14-web/` (hybrid) and `episode/loop13-web/` (rich).


## Know what this system is

- Treat mromidev/claude-animated-shorts (MIT, created 2026-11-01, 2 commits, ~1.3k stars in its first three days) as a complete production system for one format: a 55-70 s vertical story short, 2D flat cartoon characters acting inside a colourful painted 3D world, rendered with three.js inside Remotion on a local machine, with no AI video generator, no AI images and no stock assets.

- Expect real working code, not a prompt pack: the repo ships the full source of its one proven short ("The Bridge That Fell for a Song", 67 s, the 1831 Broughton bridge collapse) as `templates/bridge/` (13 TypeScript files, ~4,750 lines), a fully synthesized soundtrack engine in `templates/audio/` (7 Python files, ~2,470 lines: composed march score, synthesized SFX, ducking mix, own BS.1770 loudness meter and limiter), QA helpers in `templates/scripts/`, and a measured research base in `references/` (a style bible distilled from 20 reference shorts plus seven per-topic measurement reports, ~4,300 lines, with 38 reference frames and 20 contact sheets of 60 frames each).

- Use it when the user wants a narrated cartoon story short "like the bridge video": a surprising true story with a physical cause and effect, told by one steady narrator voice, with bean-head cartoon characters in a 3D town; route other formats to the alternatives at the end of this skill.

- Respect the research ethics baked into the repo: the reference channel's videos, frames and sheets are private study material only — never upload, publish or send them, never copy their scripts, characters or shots, and never name the channel in a voice-over or description; story, characters and voice are always our own, only the measured look transfers.

## Run the pipeline

- Start from a topic with a surprising true fact and a visual physical cause and effect, write the facts with their source at the top of `SCRIPT.md`, and research the jokes so they are real facts.

- Write the script to the measured beat formula at about 3.7 words per second for 55-70 s: hook (the absurd fact in one line), setting (year, place, pride), escalation over three or four growing beats, the snap, a deadpan "Luckily … / Unluckily …" double line, one physics idea explained through an everyday analogy, the consequence or rule it created, and a callback twist ending; never describe on screen what the viewer already sees.

- Record or generate `voice.wav`, produce word-level timings as `words.json` with any speech-to-text with word times, and hand-fix the timings, because every visual, camera move, sound event and reaction is timed to `words.json` and every reaction lands 0-3 frames before its word.

- Copy `templates/bridge/` to `src/videos/<name>/` in the Remotion project, register a new composition next to `BridgeShort` in `src/Root.tsx`, and write the shot plan in `story.ts`: `SHOTS` (id, a/b frames, day/golden light, crowd mode, story time `tau`), `XFADE` crossfades at place or time changes, `FLASH_AT` white flash after the hook, `CAMS` per-shot camera keys, `KICKS` impact flip-shakes, `DOF`/`dofAt` lens blur per beat, and `FOREGROUND` near framing props in about a third of shots.

- Build the world from the template files without redesigning the look: `lights.ts` holds the day/golden `LIGHTS` presets and `LOOK` sky/river/cloud palettes with the sun camera-relative and frozen per shot; `shade.ts` holds two-tone shading and `untone()`; `build.ts` builds the town from recoloured Kenney CC0 kit props with sight-line culling of anything blocking a camera; `paint.ts` paints HD Canvas2D textures with the seams painted in as dark tints; `world.ts` runs the sky shader, fog equal to the horizon colour, the river and per-frame posing.

- (Upstream template; for stickman-family references use the hybrid cast kit `templates/hybrid-cast.js` instead of the bean-head defaults below.) Build the characters from `toon.ts` (a Canvas2D `Pen` drawing API on a 600x1000 design canvas, soles at y = 975, bean heads, stick limbs, plum variable-width outline, a 14-expression face library), `cast.ts` (camera-facing billboards, crowds, effect cards, blinks, walk cycles, all billboards on the `NOINK` layer so the world ink pass never outlines them) and `cardshade.ts` (cards lit by the scene light, never emissive, so characters sit in the scene instead of pasted on it).

- Keep the post chain in `Bridge.tsx` in its locked order — ink, then lens pre-pass, then lens main pass, then bloom, then NEUTRAL tone mapping, then grade, with MSAA 4 — and scale every pixel parameter with output height / 1920, because ink merged into the same effect pass as depth of field gets overwritten and the ink must stay its own pass before the blur.

- Build the sound from the event table in `templates/audio/`: `timeline.py` locks the picture's time constants first (any later timing change means re-running the sound), `sfx_gen.py` and `sfx.py` synthesize the effects, `music.py` and `instruments.py` compose and synthesize an original score on the picture's beat grid, and `mix.py` ducks the score under the voice and masters `mix.wav` at 48 kHz to the exact picture length with stems and a `cues.md` cue sheet.

- Follow the repo's house mix and delivery rules unless the user overrides them: no captions or labels in the video, English only, one steady voice tone, music +3 dB and SFX -6 dB relative to the unchanged voice, and a final 2K vertical export at 1440x2560 (`--scale 1.3333`, h264, crf 16), muxing the mix in with `-map 0:v:0 -map 1:a:0` because Remotion writes a silent audio track.

- Treat the synthesized-sound doctrine as the one part that does not transfer automatically: this pipeline synthesizes its music and effects in code, so where the user's real-recordings-only sound rule applies, keep this pipeline's event table, timing and ducking structure but source and build the sound with [Real Sound](../real_sound/SKILL.md) instead.

## Hold the locked look

- Start every new short from the template values, which took four verifier rounds to reach (area scores out of 10 rose from colour day 5, golden 3, lighting 4, ink 5, textures 4, characters 7, depth 4, composition 6 to 7, 5-6, 5-6, 6, 5-6, 7, 6-7, 6-7); the full numbers live in [references/look-values.md](references/look-values.md).

- Hold the day light preset: sun azimuth 75, elevation 48, lit colour [1.58, 1.5, 1.33], shade [.30, .29, .36] with the cool tint only in shade, sky top #3e7fd2 to horizon #b8d0ec, fog equal to the horizon colour at 25→300 m, saturation 1.08 and about 15% blue haze past 60 m; hold the golden preset as a backlit low sun (azimuth 6, elevation 7, key toward #FFB36B ×1.5, violet-blue shade around #444380, sky #ffc47c → #8a6f8a, peach fog only past 50 m, sun disc #ffcf9e with bloom, contact blobs plus real card shadows).

- Hold the ink: near-black #030303, 5.1 px wide near (6 m) tapering to 3.3 px far (90 m) at 1080x1920, creases ×0.8 from 35°, depth jumps from 1%, fog tint 0.3 only on far lines, silhouettes, depth jumps and normal creases only — never on wall/floor joins or the horizon — and character cards always on `NOINK` carrying their own plum ink #241726.

- Hold the characters: bean heads with height/width 0.94, plum ink thickest on the shadow side, eyes 0.26 head-widths apart, no blush and no eye catchlights, 14 expressions, adults 3.5 head-heights tall with legs 1.4 head-heights, stick limbs about 0.055 of head width with ink-dot hands, walk bob 5%, lean 1-7°, a planted 0.8 m stride, blinks every 0.5-2.3 s lasting 4 frames, a tight contact shadow about 0.5 under the feet plus a sun-direction tail by day, and golden rim light inner only, never an offset outer copy.

- Hold the camera grammar: hard cuts only on big jumps, everything else a smootherstep glide of 18-40 frames peaking at or below 25 px/frame at 720p, every hold creeping in at 0.15-0.35%/frame (0.6%/frame on punch words, never a static hold of 4+ frames, which QA reads as a freeze), rolls of 4-4.6°, impact kicks flipping sign every frame and decaying over 7 frames, and no hand-held float anywhere.

- Hold the depth and grade targets: depth of field on about a third of screen time (close-ups, medium shots, inserts) with blur disc 10-16 px at 1080 wide focused on the front row's eyes and wides staying sharp, bloom only on HDR emissives at threshold 1.0, film grain off (the reference measures none and it quadruples file size), day median luma about 0.57 with non-ink p5 about 0.23, and warm lifted blacks instead of blue-black crush.

## Start at the approved quality baseline

- For reference-matching story episodes, start at the baseline generalized from the 13-round Gemini/Hydrogen sparrow loop and approved by the user on 2026-12-11 («ممتاز الجوده الان مناسبة»), not at the raw template: the full gates, worked numbers and protocol live in [references/approved-quality-baseline.md](references/approved-quality-baseline.md) — read it before building or judging any new episode. The sparrow story/names/shot list are episode-specific and do not transfer; the gates do.

- Draw the cast rich from the first build — multi-tone gradient shading, volumetric hair, clothing stitching/straps/pocket/buttons/cuffs, fuller jointed limbs with drawn hands, head coverings as a full drape (never a bald-reading disc + white ring), beards along the jaw with mouth visible, plump readable animals. The template's bean-head/stick-limb minimum is below the approved level for these episodes; cast redraw was the single biggest quality jump, bigger than any camera pass.

- Stage by measurement: match the reference subject per beat at the same second; hero fill 55–85% of frame height by shot type (group ≈44–50%, animal close-up ≈22–26%); zero unintended cropping of feet/hair/hands/tails/props/text; void budgets (sky, ground/carpet/floor ≤12–15%, wall band ≤18%, no empty wallpaper half-frame; textured voids are still voids); small elements enlarged until they read and kept clear of occluders; groups staggered in depth, never an even lineup; backgrounds textured without mechanical repetition; per-shot hiding of set pieces that occlude other shots, with donor shots re-verified.

- Calibrate color on rendered pixels, never code hex: scene lighting multiplies code color ≈0.65×, so sample the render against the target and solve for the code value (royal blue: target render #153caa needed code ≈#1a44c8 after a magnitude fix then a saturation fix). Compute camera changes arithmetically before editing (distance, lens, frame height at subject, subject %, void fractions, edge margins) and verify by measured bbox/void/color after rendering; name regressions as regressions.

- State the ceiling honestly: flat 2D cards in a 3D scene can reach clean polished cartoon close to reference composition, not painterly softness, volumetric shading, atmospheric depth or expressive acting. Diagnose the wall (drawing → background painting → color/light → beat staging → acting) and fix that layer; more texture does not fix voids and camera nudges do not fix drawing.

- When matching a reference beyond internal iteration, run the proven external-model loop from the baseline reference: paired 1080×1920 same-second stills + compare sheet + 600×600 face crops + sequence strip + hero clip; send the file index and let the model choose the part; demand each file complete and alone (multi-file replies truncate — check returned vs sent size, verify exports); install verbatim with `.pre-loopN` backups and `cmp`, fix only breakage and report it, never touch script/VO/audio/caption timing inside look loops; measure, checklist, deliver, return results for the next round, one focus per round. Gemini chat first, Google AI Studio strongest thinking model (proven: Gemini 4 Hydrogen, Thinking High) when quota blocks. Stop when composition gates pass and the remaining gap is the named ceiling, or the user approves — then full render and user verdict.

- Render finals native 1080x1920/30 on Kaggle (never a 720 step-2 upscale presented as final; verify new dataset versions by fresh download, kernel-metadata id matching the assigned slug), encode frame sequences with no step gaps (a plain `f%04d` pattern over step-2 frames silently yields a single-frame film — verify duration/frame count), licensed real sound where the user's rule applies, stereo 44.1/48 kHz ≈ −14 LUFS, captions per the user's per-episode call, `-movflags +faststart`, ffprobe/full-decode/loudness verification, immediate pull to Google Drive anyone-with-the-link (reader). Pass the baseline reference's pre-render acceptance checklist before pushing.

## Choose the cast layer: hybrid (default) or rich

- Read the reference's *drawing family* before choosing: if its characters are evolved stickmen — big wide round head, plump egg torso, thin stick limbs, heavy ink, flat clothes, curly hair as a true-volume mass — use the **hybrid cast** (`drawHumanHybrid`, URL switch `?cast=hybrid`, default since loop14); if they are polished-cartoon with volumetric faces use the rich cast (`?cast=rich`). The hybrid layer is the merge of this skill with [Stickman Video Director](../stickman_video_director/SKILL.md): stickman characters over the painted 3D world, which is how the proven competitor video is built.

- Draw hybrid characters to measured proportions, not by eye: face ellipse width/height ≈ 1.3-1.45, hair mass ≈ 55% of figure height wide, egg torso ≈ 26% wide × 28% tall, legs ≈ 29% tall and ≈ 3% wide, head outline ≈ 1% of figure height, curls small (radius ≈ 0.18 head width, three overlapping rings) — the full table, drawing rules, group-shot rules and gates are in [references/hybrid-cast.md](references/hybrid-cast.md).

- Keep the swap free: same `drawHuman(who, opts)` contract, same 600x1000 card with soles at y=968, so hero fill, cameras, timings, captions and audio do not change; verify with `scripts/still-set.sh` + `scripts/measure-hero.py` (rendered bbox from a humans-hidden diff) before and after.

- Soften tiling world textures with `paint.js: soften` through `texM` (blur + low-frequency wash + per-surface tile phase), never on signs, newspaper or photos; measure with `scripts/bg-softness.py` and name the remaining gap to the reference honestly.

## Run the look-match loop

- Measure the reference before touching the look: one analysis agent per topic (motion, depth, textures, characters, lighting, outlines, grade), each writing numbers, not adjectives, to `references/reports/<topic>.md` from a shared context brief, and treat those reports as the source of truth for every later agent; the seven bridge reports' key figures are distilled in [references/measured-reports.md](references/measured-reports.md).

- Work in sandboxes with one owner per file — cam owns `story.ts`; world owns `world.ts`, `lights.ts`, `shade.ts`, `grade.ts`; mat owns `paint.ts`, `build.ts`; char owns `toon.ts`, `cast.ts`, `cardshade.ts`; post owns `ink.ts`, `Bridge.tsx`, `lensblur.ts` — each agent editing only its own files in its own sandbox copy and rendering stills with `BRIDGE_ENTRY` pointed at its sandbox entry.

- Merge with `templates/scripts/bridge_merge.py` (it backs main up, then copies only the owned files), run `tsc --noEmit` filtered to the project folder, and re-sync every sandbox from main before the next round, because the contracts between owners are exported constants (`NOINK`, `dofAt`, `FOREGROUND`, `LIGHTS`, `LOOK`) and changing one means telling every owner that reads it.

- Verify each round with a fresh maximum-effort verifier agent given side-by-side sheets from `templates/scripts/sbs_sheet.py` (ours against reference frames), 1-3 images at a time, scoring each area out of 10 with a numbered fix list carrying frame numbers, then map each fix back to its file owner and resume that owner with its context intact.

## Check the final render

- Render look-check stills first with `templates/scripts/bridge-stills.mjs` and inspect them before any full render; stills at scale 0.5 take 3-8 s each after a ~40 s bundle, while the 2K render runs about 4 fps (roughly 10 minutes for 67 s).

- Run `templates/scripts/short_qa.py` on every final mp4: it checks the specs, measures loudness and silences, and scans every frame at 30 fps for black frames, unplanned white frames, frozen spans of 12+ frames and unplanned frame-diff pops (planned flashes, crossfades and shot starts are whitelisted from a shots JSON), then reports per-shot luma/saturation medians and 2-second contact sheets with frame numbers burned in for the reviewer.

- Fix anything the QA or the deep verifier audit finds before delivering, and check every new prop and shot against the readability traps the verifier caught on the bridge: a swing needs two ropes to a wide plank with the kid between them or it reads as a hanging; props closer than about 2 m to a lens become huge cut-off blobs and must be rechecked whenever a camera moves; a foreground prop cut by the frame edge must be recognisable or gone; flags must be period-correct (a red flag with a yellow star reads as Vietnam's, St George's cross is right for England 1831); painted signs need an unlit material or a side sun turns them grey-blue and unreadable; balcony rails should cross legs, not torsos, so put the lens about 2.5 m up.

## Know the traps

- Budget the disk before rendering: every Remotion bundle copies `public/` (about 1.3 GB) into the temp folder and never deletes it, 60+ GB filled the system drive during the bridge passes and a render died with ENOSPC, so always render with `TEMP`/`TMP` (or `REMOTION_TMP`) pointed at a big drive and clear dead `remotion-webpack-bundle-*` folders when a project is finished; on this machine keep renders off the small /tmp for the same reason.

- Remember the stack numbers from the proven build — Remotion 4.0.290, three 0.175, @react-three/fiber 9.1.2, @react-three/postprocessing 3.0.4, postprocessing 6.37.2, composition 1080x1920 at 30 fps — and that React Three Fiber clamps device pixel ratio to at least 1, so scale-0.5 stills still render a full 1080x1920 buffer.

- Recolour Kenney nature-kit materials by material name in `build.ts` because they ship teal, and rely on the sight-line culler because cameras otherwise end up inside houses.

- Keep scratch files out of `out/` as `.ts` (they break `tsc`; name them `.txt`), write Windows temp paths in JS strings with forward slashes (`"D:/remotion-tmp"`, never `"D:\remotion-tmp"` where `\r` becomes a carriage return), and ask sub-agents for a short final message and save their reports yourself because sub-agents in that harness could not write report files.

- Treat the proof base honestly: the upstream system is proven on exactly one finished short, the repo is two commits old, and the reference reports' scripts and data folders were not shipped (the reports are documents, not runnable measurement code), so a new topic, cast or setting is unproven until it passes the same stills, verifier and QA gates. Locally, the kit additionally carried one full Arabic story episode through 13 measured improvement rounds to user-approved quality (2026-12-11); that episode's generalized gates are the approved baseline above, but its story-specific staging does not prove a new episode — each new cast/setting still passes the baseline checklist on its own stills.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Use [Story Video Studio](../story_video_studio/SKILL.md) instead when the episode is a second-person survival thriller ("Imagine you…", day/clock HUD, rule stickers that pay off, a twist that breaks one rule, a binary-choice ending): it shares this skill's skeleton — flat 2D characters on camera-facing planes inside real three.js sets, word-timed captions and sound, blind scoring — but its stickmen, sets and story engine are built for serial suspense, not for a narrated historical anecdote with a painted-town look.

- Use [Claude Animation Base](../claude_animation_base/SKILL.md) instead when the film should be fully hand-painted 2D with no 3D at all: p5.brush watercolour and ink with deliberate line boil, a character acting through drawn views and 31 emotions, storyboarding and contact-sheet review before export; it is the better tool for lyrical, painterly or music-led pieces, and the worse one for camera moves through a real 3D space.

- Use [What If Explainer](../what-if-explainer/SKILL.md) instead when the video is a "what if / how does it work" explainer in the Jeremy Bearimy genre rather than a story: it owns the transcript-locked beat sheets, explainer casting and the tested Remotion component library (character rig, x-ray flow, split-screen, gauges, cause chains) for mechanism-first narration.

- Use [Video Shotcraft](../video_shotcraft/SKILL.md) instead when the piece is a cinematic product promo or needs shot-recipe-driven camera work in Remotion — validated shot cards, 2.5D camera moves, beat-synced cuts — rather than a cartoon world with acting characters.
