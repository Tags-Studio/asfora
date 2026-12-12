# The seven measured reports — key figures + template map

Source: `references/reports/` in mromidev/claude-animated-shorts. Each report was
written by one analysis agent measuring the reference channel's 20 shorts
(720x1280, 30 fps) against the bridge short's own stills/code, ending in a concrete
implementation recipe for the stack (Remotion 4.0.290, three 0.175, R3F 9.1.2,
@react-three/postprocessing 3.0.4, postprocessing 6.37.2). Shared brief:
`references/reports/CONTEXT.md`. Only the reports shipped — their scripts/data
folders did not — so treat the numbers as documents, not runnable code.

## motion.md (435 lines) — camera grammar + character animation

Method: robust 9-tile sub-pixel phase-correlation similarity fits over all 32,337
reference frames; the bridge's own camera was measured by executing its exact
`CAMS`/`camAt()` code through the same maths.

- Reference moves are symmetric ease-in-out: ~10 f in, ~10 f out, ~23 f total, median
  peak 14-16 px/f at 720p. The bridge's key moves peaked at a median 115 px/f (up to
  488) with a 3 f attack — 3-frame snaps, not glides.
- The reference camera is almost never still: 65% of frames move; quiet frames keep
  pushing in at 0.14%/f median. No hand-held float at all. Impacts are 6-7 f kicks
  that flip sign every frame. (This corrects the style bible's "ease-out burst"
  grammar, which came from an integer phase correlation blind below ~4 px/f.)
- Characters are animated on ones: no line boil, no squash/stretch, no smears, no idle
  loops; acting beats land 0-3 f before the word.
- Walks: body bob 3-7% of height (bridge front view was 1.7%); lean swings 1-7° per
  step; a step takes 9-12 f (bridge: 15 f, tourists 20-38 f); the stance foot sticks
  (bridge side views skated 13-60%).
- Blinks every 0.5-2.3 s, 4 frames shaped half/shut/shut/half, plus one on every
  expression swap (bridge blinked every ~4 s, open/shut only).

## depth.md (556 lines) — DOF, haze, glow, framing

Method: edge-spread Gaussian fits (Levenberg-Marquardt) on 539 reference frames
(every 2 s) + curated subject/background/foreground boxes; caption band masked.

- Background DOF on in ~1/3 of shots; when on, background sigma720: CU 4.2, MS 4.0,
  FS 2.7, WS 1.9. Blur-disc radius at 1080p ≈ 3 × sigma720. The bridge had no visible
  DOF anywhere (sigma 0.71-0.99): its DepthOfFieldEffect capped blur at bokehScale
  0.9-2.2 px.
- Foreground blur: 20% of reference frames have a near foreground object blurred to
  sigma720 3.7-7.8; the bridge had almost no foreground objects.
- Rack focus: none inside shots; whole-frame blur pulses (sigma 3.6-5, 0.3-1 s) at
  some cuts.
- Aerial perspective: skyline objects sit 40% closer to the horizon colour than near
  ones; darkest far pixels lifted to 15% of horizon colour. The bridge had no haze
  (fog #cfe3f2 at 90-560 m barely reached the 40-200 m town).
- Sky gradient (day): horizon/upper luminance 1.28; upper sky #5e93d9 (S 0.54),
  horizon #9fb6e6 (S 0.32). Golden: ratio 1.55, upper #9a7e7f mauve, horizon #ffd18a.
- Glow: emissive sources only (moon, lamp, fire, sun), e-fold 14-21 px at 720p;
  white faces never glow — hot edges are sharper (0.38) than normal edges (0.52).
  The bridge's bloom was inert (nothing reached threshold; p99.9 luma 0.81).
- Framing: camera height median 0.79 × character height (82% eye level); head top at
  y = 0.28 (CU), 0.35 (MS), 0.38 (FS), 0.50 (WS); horizon 0.45; FOV median ~40°.

## textures.md (978 lines) — surface painting

Method: 91 frames from 14 videos, 99 crops, 93 surface patches, 40 line profiles,
CIE Lab (D65) k-means clusters; all pixel numbers at 1080x1920.

- Reference paints every surface as a few flat colour fields; painted lines (board
  gaps, mortar, tile joints) are thin, ~3-5 px at 1080p.
- The bridge's five misses: (1) too dark — deck L* 50 vs reference 72-80; iron/side
  beams L* 3-7 vs reference never below L* 19; (2) too dull — sky C* 22-29 vs 40-89,
  golden sky C* 16-19 grey-mauve; (3) lines 1.5-2.5x too wide with 4-6 px edge ramps;
  (4) water ripple marks spread evenly at 4-12% area forming vertical streaks, no
  depth gradient; (5) clouds one flat tone vs the reference's three tones with a
  lavender underside.

## characters.md (728 lines) — the 2D cast

Method: 96 frames from all 20 videos; 38 superellipse head-contour fits; 15 full-body
crops. Design space 600x1000, soles at y = 975.

- Heads: reference H/W 0.93 (wider than tall) vs bridge 1.17 (25% too tall). Egg/chin
  taper -0.125 (bridge 0); crown exponent 1.70 (slightly pointed), jaw 2.26 (fuller);
  asymmetry +0.10; contour wobble RMS 1.0% of W. The silhouette bulges toward the
  facing side and the eyes/mouth shift with it (eye-pair shift +0.08 W).
- Outline: median width 5.0% of head width W; thick/thin ratio 2.9-3.5 around one head
  (bridge ~1.0-1.25, uniform); thickest point clusters at 50-90° (bottom, shadow side);
  ink colour dark plum #201628-#2f1d28 (bridge crushed to #0a0014 on screen).
- Faces: fill luma median 0.93; soft shading crescent falling to 0.88-0.89x at
  0.6-0.8 R on the side away from light, lavender-tinted on white heads; blush on
  0 of ~40 faces (bridge: 11 of 14 expressions); eye catchlights 0 of ~40 (bridge:
  on every dot eye).
- Features: eye spacing 0.26 W centre-to-centre (bridge 0.38, +45% too wide).
- Bodies: adults ~3.5 head-heights, legs 1.4 HH, single-stroke limbs, ink-dot hands
  (bridge: 2.7 HH, limbs ~5x too thick, ball hands, oval boots — "chibi sticker").

## lighting.md (603 lines) — light and shadow

Method: same-surface lit/shade patch pairs in linear light (67 study frames, 539
grade frames, 36 bridge stills); a numerical model of the three.js Lambert render
path solved the replacement values.

- Day shadow/lit on the same surface: Y 0.49-0.52 on wood (0.37-0.65 overall),
  per-channel R .54-.56, G .46-.50, B .47-.50 — shadows slightly redder and more
  saturated. The bridge: Y 0.25-0.38, deck B ratio .11-.18 (muddy orange), paving
  going grey (sat .17 → .07).
- Sunset shadows: Y 0.15-0.27 with B ratio 1.35-3.04 — violet-blue shadow on orange
  ground (#db9044 → #5b5173), a stylised shadow colour impossible with additive
  light. The bridge had no golden light/shadow pattern at all.
- Key direction: day mostly side-back from screen right (az ~50-70°) or frontal-soft;
  sunset 10/15 backlit (az 0-40°, el ~3-15°), long shadows toward camera. The bridge:
  29 of 41 keys front-lit, all 6 golden keys 114-156° (no backlight).
- Shadow edges: 3-12 px at 720 for both (softness gap is DOF, not lighting). No
  SSAO-like contact darkening: contact = ink line + cast/blob shadow; props get a
  short ramp (25% darker, gone in 8 px). Character ground shadow: day = soft blob
  offset from the sun (Y ratio .52-.74); sunset = long soft figure shadows (bridge
  used hard full-silhouette card shadows in every light).
- Heads: V .97 in every light, sat .03 day → .23 sunset; side gradient |lr| .14 toward
  the key (bridge heads: V .82, grey in shade, orange-dark at golden, gradient .008).
- Specular only on metal in the reference; the bridge (all Lambert) had none.

## outlines.md (624 lines) — ink on the 3D world

Method: perpendicular luma scans through single edges (66 reference scans, 20 of
ours), equivalent-width metric independent of blur.

- 74% of scanned reference geometry edges carry a black line (36 of 49):
  depth jumps EW median 3.09 px @1080 (26 scans, 19 with line), silhouettes vs sky
  3.04, convex creases 2.17, contacts 2.42; painted texture lines mostly NOT inked
  (1 of 7); wall/floor joins, baseboards and the sea horizon carry no line (0 of 3).
  Character outlines (drawn) measure 4.57 px.
- Ink colour: neutral near-black #0b0a0c (coloured scan medians are 4:2:0 chroma
  smear). Sharpness: 10-90% rise 1.45 px @720 — as crisp as the encode allows; lines
  only soften where DOF blurs the background.
- The bridge: 0 of 20 scans showed a line. Its old ink (screen-space Laplacian of
  1/viewZ, threshold 0.06) could not see creases, and being merged into the same
  EffectPass as DOF got it overwritten. The shipped recipe (appendix of the report,
  implemented in `templates/bridge/ink.ts`) re-renders the world only (layer 0) to
  normal+depth targets, detects depth jumps (signed 2nd difference of 1/z, exactly 0
  on planes) and normal creases, and composites as its own pass BEFORE the blur;
  verified in a toy scene: silhouette EW 3.7 / 3.2 / 2.6 / 1.5 / 1.1 px at
  3 / 12 / 25 / 90 / 200 m.

## grade.md (380 lines) — colour and tone

Method: every 15th frame of all 20 videos (2,164 frames) vs 39 bridge stills;
Rec.709 luma on encoded values, caption rows masked, ink masked by black top-hat.

- Reference day: median Y' 0.571 (bridge 0.436); p99 0.967 (bridge 0.783 — no
  near-whites); non-ink p5 0.234 (bridge 0.026 — big pure-black areas); lit C* p50
  34 / p90 55 (bridge 23 / 37); vignette corners/centre 0.86 (bridge 1.46 — corners
  brighter than centre, no vignette).
- Black point: reference warm-lifted (35, 19, 20); bridge blue-black (2, 0, 13).
- Golden: reference median 0.52, HSV S p50 .45, shadows violet (b* -6), ~25% share of
  violet/blue/magenta/rose hues; bridge median 0.33, S p50 .71 over-saturated orange,
  shadows brown (b* +11).
- A grade fixes tone curve, blacks, saturation, cast and vignette; it cannot fix
  pastel/dark albedo, brown or black cast shadows, or missing hue families — those
  belong to the lighting and texture passes.

## Template map

### templates/bridge/ — the proven short's full source (copy to `src/videos/<name>/`)
- `story.ts` (348 lines): timeline — SHOTS, XFADE, FLASH_AT, CAMS camera keys, KICKS,
  DOF table, FOREGROUND props, plus the story physics (march phase at 1 Hz, SNAP
  34.62 s, deck drop times); everything timed to `words.json`.
- `world.ts` (578): sky shader, fog, river, per-frame posing, sun frozen per shot and
  camera-relative.
- `build.ts` (703): town/houses/Kenney CC0 props recoloured, sight-line culling.
- `paint.ts` (720): HD Canvas2D painted textures with seams painted in.
- `toon.ts` (909): Canvas2D `Pen` API, 600x1000 design canvas, superellipse bean
  heads, outfits, 14 expressions, effect sprites.
- `cast.ts` (473): billboards on NOINK, crowds, blinks, walk cycles.
- `ink.ts` (393): the world-only normal/depth ink pass (see outlines.md above).
- `lensblur.ts` (139) + `grade.ts` (179): DOF passes and the fitted grade.
- `lights.ts` (63): LIGHTS presets + LOOK palettes. `shade.ts` (77): two-tone shading
  + `untone()`. `cardshade.ts` (85): cards lit by scene light. `Bridge.tsx` (116):
  composer wiring (ink → lens pre → lens main → bloom → NEUTRAL → grade, MSAA 4).

### templates/audio/ — synthesized soundtrack (Python, numpy/scipy)
- `timeline.py` (169): the locked time constants and event table.
- `music.py` (389): an original march composed as note tables — B♭ major, 120 bpm,
  one quarter note = one footfall, sections following the picture (hook tutti,
  story march, tension climb, dead stop, silence through the snap and the joke,
  84 bpm sway section = the bridge's 0.7 Hz sway, music-box waltz locked to the
  swing, golden march, rule stabs, tourist ending).
- `instruments.py` (291) + `dsp.py` (350): synthesized instruments and DSP (own
  BS.1770 loudness, true peak, convolution, filters).
- `sfx_gen.py` (570) + `sfx.py` (348): synthesized effects placed from the event table.
- `mix.py` (354): voice + ducked score (duck -3 dB keyed to words.json; per-section
  levels relative to voice) + SFX; master to -15 LUFS integrated, own 4x-oversampled
  look-ahead limiter at -1.2 dBTP ceiling; exactly 67.500 s / 48 kHz / stereo /
  24-bit; stems cached so a crash never costs a full re-render. Deliverables:
  mix.wav, stem_voice/music/sfx.wav, cues.md (442 lines for the bridge: every event,
  the music map, the loudness report, cross-checked against ffmpeg ebur128).

### templates/scripts/ — QA and workflow helpers
- `short_qa.py` (78): frame-by-frame QA of the final mp4 (specs, ebur128 loudness,
  silence detection, per-frame luma/saturation/motion, black/white/frozen ≥12 f/pop
  detection with planned flashes and crossfades whitelisted, per-shot stats, 2 s
  contact sheets with frame numbers).
- `bridge-stills.mjs` (21): renders stills (sets the Remotion temp dir itself; sandbox
  entry via BRIDGE_ENTRY).
- `sbs_sheet.py` (32): side-by-side sheets, ours vs reference frames, for the verifier.
- `bridge_merge.py` (30): backs main up and merges sandbox owners' files.
- `bridge_shots.py` (19): shot list extraction for the QA shots JSON.
- `templates/sandbox_index_example.tsx`: a sandbox entry (only the import path changes).
