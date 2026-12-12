# Look values: style bible + locked final look

Source: mromidev/claude-animated-shorts — `references/STYLE_BIBLE.md` (measured from the
reference channel's latest 20 shorts, 2026-10-30) and `SKILL.md` "Final look values"
(the bridge short after 4 verifier rounds; the values live in `templates/bridge/`).

## Reference format (measured, 20/20 shorts)

- Vertical 1080x1920, 30 fps, 31-78 s (median ~60 s). Voice starts at frame 1-4:
  no intro, no logo, no outro, no CTA.
- Voice: one male narrator, fast and steady, 3.5-4.1 words/s (median 3.7); almost no
  pauses (word gaps >0.25 s total <1 s per video).
- Loudness -14 LUFS integrated, LRA ~2.4 LU (heavily compressed). Music/SFX bed sits
  only ~5-10 dB under speech.
- Captions in the reference: one word (sometimes 2-3) at a time, white bold sans, thin
  black outline, lower-middle (band ~60-74% of frame height), hard swap per word.
  OUR RULE (repo's house rule): no captions unless the user asks.

## Script formula (20/20 follow it)

1. Hook = paradox stated as fact, sentence 1, no setup (~10-16 words), or "If you X,
   you'd Y", or "X is illegal, yet …".
2. Setting in 1-2 lines, present tense, concrete details, a named everyman, numbers.
3. Escalation, 3-6 beats: others laugh/doubt/mock (short in-character dialogue),
   stakes climb; 1-2 exaggeration jokes per video.
4. Mystery beat: a question or "Wait, …?" (~1 per video).
5. Pivot word "You see," (14 of 20) → the real mechanism, usually via an everyday
   analogy ("Ever …?", "picture your body as …").
6. Ironic payoff in the last 1-2 sentences; the video ends on the last word.
- Two modes: story mode (third person, named everyman) and "Imagine you're…" second
  person. Sentences ~13.5 words median, plain spoken English, contractions.

The bridge script specialises this to: hook → setting → 3-4 escalation beats → snap →
" Luckily … / Unluckily …" deadpan double line → explanation by analogy (kid on a
swing) → consequence/rule → callback twist. Full example: `templates/SCRIPT_example.md`
(facts sourced at the top: Broughton Suspension Bridge, Salford, 12 April 1831, 74 men
of the 60th Rifle Corps; bolt snapped; end fell 16-18 ft into ~2 ft of water; nobody
killed, 20 injured; the Army's "break step" rule followed).

## Reference picture (measured)

- 2D flat cartoon characters (simple outlined faces, thin black outline, flat colours)
  standing in 3D toon environments: hand-painted textures, saturated colours, thin
  black ink outlines on 3D geometry (edges + creases), soft DOF on backgrounds, warm
  key light + blue/purple shadows, light pools that also tint the characters.
- Characters receive scene light/shadow (lit, not pure emission) and cast ground shadows.
- Colour stats (per-video median): luma mean 0.43-0.54, luma std 0.21-0.29, p2
  0.03-0.11, p98 0.9-1.0, saturation 0.38-0.65. Lighting changes with story beats
  (noon → sunset → night-blue for the explanation). Every sentence is illustrated
  literally; props carry the joke. Effects: flat 2D cartoon sprites (muzzle fire, glow
  bursts, sparkles, splashes, speed lines, dust, notes, stars, light shafts) composited
  into the 3D scene.
- Camera/editing in the reference (later corrected by the motion report, see
  measured-reports.md): holds ~80% of frames, continuous camera moves as transitions
  (follow an object, whip pans, fly-throughs), 6-8 f crossfades on place changes,
  slow push-ins, low camera heights, dutch tilts.

## Locked final look values (bridge, after 4 verifier rounds)

Verifier area scores /10 — start: colour day 5, golden 3, lighting 4, ink 5,
textures 4, characters 7, depth 4, composition 6 → final: 7, 5-6, 5-6, 6, 5-6, 7,
6-7, 6-7.

### Light presets (`lights.ts`; sun camera-relative, frozen per shot)
- Day: az 75 / el 48; lit [1.58, 1.5, 1.33]; shade [.30, .29, .36]; lift [.05, .06, .11]
  (cool tint ONLY in shade); sky top #3e7fd2 → horizon #b8d0ec; fog = horizon,
  25→300 m; uSat 1.08; ~15% blue haze past 60 m.
- Golden: az 6 / el 7 (backlit low sun); key toward #FFB36B ×1.5; violet-blue shade
  (facade ≈ #444380); sky #ffc47c → #8a6f8a; peach fog only past 50 m; sun disc
  #ffcf9e + bloom; contact blobs + real card shadows.

### Albedos (`paint.ts` / `build.ts`)
- Houses: muted brick / cream / ochre / terracotta with plinth, cornice, sills, hoods,
  door step, chimney + pot; heights 7 / 8.4 / 9.8 m.
- Stone: warm grey/beige, saturation -35% from "storybook". Wood deck: ochre, C* ~51-58,
  near-black seams. Iron: dark and desaturated. Never lemon, never lavender lit faces.

### Ink (`ink.ts`)
- #030303; 5.1 px near (6 m) → 3.3 px far (90 m) at 1080x1920; creases ×0.8 from 35°;
  depth jumps from 1%; fog tint 0.3 only far. Character cards on layer `NOINK`
  (they carry their own plum ink).

### Lens (`lensblur.ts` + `dofAt` in `story.ts`)
- cInf px at 1080: hook/river close-up 15-16, close-ups 12-14, medium shots 10-12,
  park 7, golden sway 5, wides/aerials 0. Focus on the eyes of the front row.

### Post (`Bridge.tsx`)
- Order: ink → lens pre → lens main → bloom (threshold 1.0, intensity .5, 6 levels,
  radius .6) → NEUTRAL tone map → grade; MSAA 4. Film grain exists but is OFF
  (reference measures no grain; it quadruples the file size).

### Characters (`toon.ts` / `cast.ts` / `cardshade.ts`)
- Bean heads h/w .94; plum ink #241726; eyes .26 W apart; no blush; 14 expressions;
  adults 3.5 head-heights; walk bob 5%; lean 1-7°; planted 0.8 m stride; blinks
  0.5-2.3 s; tight contact shadow ~.5 under the feet + sun-direction tail by day;
  golden rim inner only (never an offset outer copy).

### Camera (`story.ts`)
- Cuts on big jumps; smootherstep glides 18-40 f; every hold creeps (no static hold
  ≥4 f); flip kicks decaying over 7 f on impacts; 4-4.6° rolls; foreground props
  (`FOREGROUND`) in ~1/3 of shots.

## Look targets (measured from the reference)

- Ink: world lines ~3 px at 1080 wide, near-black #0b0a0c, nearly constant with
  distance; silhouettes, depth jumps and normal creases only; no line on wall/floor
  joins or the horizon; character cards never outlined by the world ink. Character
  ink: dark plum #201628-#2f1d28, thicker on the bottom/shadow side.
- Colour: day median luma ~.57; non-ink p5 ~.23 (no crushed blacks); lit chroma C*
  p90 ~55; day sky top ~#5e93d9, horizon 1.28x brighter. Golden: peach horizon
  #ffd08a, violet-blue shadows (never brown), backlit sun.
- Depth: DOF on ~1/3 of screen time (CU, MS, inserts), cInf 10-16 px at 1080, focus on
  the eyes; establishing/wide shots sharp. Fog = horizon colour, 25→420 m day,
  20→360 m golden. Bloom only on HDR emissives, threshold 1.0.
- Camera: hard cuts on big jumps; smootherstep glides 18-40 f, peak ≤25 px/f at 720p;
  holds push in 0.15-0.35%/f (0.6%/f on punch words); rolls 4-5°; no hand-held float;
  impact shakes flip sign every frame, decay over 7 f.
- Characters: ~3.5 head-heights tall, legs 1.4 HH; stick limbs ~0.055 of head width,
  ink-dot hands; bean head h/w ~0.93, narrower chin, pointier crown; no blush or eye
  highlights; faces at brightness ~.93; walk bob 3-7%, lean 1-7°, planted feet;
  blinks every 0.5-2.3 s, lasting 4 f.

## House rules carried by the repo's SKILL.md

- No captions or labels in the video. English only. Voice: one steady tone. Jokes are
  researched real facts. Standard mix: music +3 dB, SFX -6 dB, voice unchanged.
- Final export 2K vertical 1440x2560 (`--scale 1.3333`). A maximum-effort verifier
  checks every gate. Save after every step. "Just do it" once the script is approved.
