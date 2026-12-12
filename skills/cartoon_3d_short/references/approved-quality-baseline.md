# Approved quality baseline — generalized from the 13-round sparrow loop

Provenance: distilled 2026-12-11 from 13 Gemini / AI Studio (Gemini 4 Hydrogen,
Thinking High) improvement rounds on one Arabic story episode built with this
kit. The user approved the resulting quality verbatim: «ممتاز الجوده الان
مناسبة» and ordered the learning generalized at skill level so later episodes
start at the same level. Numbers below are reusable gates; the sparrow episode
is cited only as the measured example that produced them — its story, names,
script and shot list are episode-specific and do NOT transfer.

## The baseline and the honest ceiling

- Start every new episode at this baseline, not at the raw template: rich cast
  drawing (below), beat-matched staging, void budgets, rendered-color
  calibration and the acceptance gates at the end. The raw bean-card template
  look is below the approved level.
- State the ceiling plainly before promising parity with a painterly
  reference: characters and animals are flat 2D canvas cards (sprites) in a 3D
  scene. No real depth or rotation — turning, walking in perspective or
  volumetric prop interaction reads pasted-on; shading is painted, not lit by
  the scene, so light direction can mismatch backgrounds; limbs are drawn
  shapes, so poses beyond the coded set need new drawing code each time;
  backgrounds are textured planes/boxes, so parallax and close-ups expose
  flatness and repetition.
- What this kit CAN reach: "clean polished cartoon close to the reference
  composition" — framing, completeness, color and staging metrics can pass.
  What it cannot reach by tweaking: the reference's painterly softness,
  volumetric painted shading, atmospheric depth and expressive acting.
- Quality-jump paths, in order: (a) squeeze the kit — richer gradients, rim
  light, contact shadows, more pose variants, denser procedural textures,
  foreground/background layering; (b) hybrid — pre-rendered/painted detailed
  character sprites as textures on the same cards; (c) only if sprite
  flatness remains the blocker, simplified 3D toon models with the same
  proportions/outfits, accepting a character-layer rebuild.
- Name the ceiling when composition passes but painterly softness remains;
  do not sell another camera nudge as closing a drawing gap, and do not sell
  more texture as closing a void gap. Diagnose which wall you are at:
  drawing, background painting, color/light, beat staging, or acting/motion —
  in that ranked order of difficulty observed.

> Addendum 2026-12-12 (loop14): when the reference's characters are evolved stickmen, the rich cast below is NOT the target — use the hybrid cast
> (references/hybrid-cast.md). The composition, void, colour, camera and delivery gates in this file apply unchanged to both casts.

## Rich cast drawing (the loop-8 jump)

The single biggest quality jump came from redrawing the cast, not from
cameras. Require, for every principal character and animal card:

- Volume and multi-tone gradient shading: soft shadow side, highlight, cheek
  blush, hair highlights — never flat single-tone fills with a blob hair row.
- Volumetric hair masses with shading and strand/curl structure.
- Clothing detail that reads at 1080 wide: stitching, straps, pocket,
  buttons, cuffs, belt, skirt/bow/pattern where the design calls for it.
- Fuller limbs with defined joints (elbow/knee), sleeves ending at a wrist,
  and drawn hands — never stick limbs, tube-straight arms, mitten balls or
  ink-dot hands at hero scale. Legs one continuous path, no black knee-arc
  cut; forearms a smooth connected path from sleeve to wrist.
- Faces with lashes, cheeks, mouth interior/tongue where expressive; keep the
  plum variable-width outline (≈5.5 px at 1080 wide, thickest shadow side).
- Head coverings drawn as a full drape around the face — the failure mode is
  a dark disc + wide white ring that reads bald with a neck tab; check face
  crops specifically for it.
- Beards drawn along jawline/chin in dark brown with the mouth visible —
  never a solid black mask covering mouth/chin.
- Animals plump and soft with head/eyes/beak/legs all readable; a small
  animal that must read needs presence (see staging), not just completeness.
- Verify cast with 600×600 face crops and a cards-compare sheet (old cast vs
  new cast) every round the cast changes; an external model's own cast code
  is not automatically better — compare rows and keep whichever is closer.

## Composition and staging gates

- Match the reference subject per beat at the same second. Several rounds
  were lost to staging a different subject than the reference at that second
  (group vs lone figure, corridor medium vs animal close-up, interior vs
  sunset exterior, wide table vs extreme close-up). Shot-list rematch is a
  composition pass of its own; do not mix it with drawing changes.
- Hero fill: principal character 55–85% of frame height depending on shot
  (hero single ≈80–85%, family/group ≈44–50%, lone elder ≈60–68%, animal
  close-up ≈22–26%). Measure the rendered bbox as % of frame height; claims
  in code comments are not measurements (one round claimed 25%, rendered 13%).
- Zero unintended cropping: feet, head/hair, hands (including raised/waving
  hands at frame edges — switch to the inner arm if needed), tails, props
  (rocket/bucket equivalents) all inside frame with margin. Flip edge
  animals inward so tails do not exit the frame.
- Small-element presence: a complete-but-tiny element fails (a bird at 5–9%
  of frame height reads as a sticker). Enlarge until it reads (≈13% in a
  wide hero shot, 22–26% when it is the subject), keeping it complete and
  clear of occluders — in front of a fence cap / raised above it, never
  shrunk behind it.
- Void budgets — measure empty bands as % of frame height and % of pixels:
  - sky/top void: fill with story elements (houses, trees, hills, falling
    weather) or crop by camera; a smooth pale sky/hill band above ~25% is a
    defect even when textured. Textured voids are still voids.
  - ground/carpet/floor void: target ≤12–15%; a tabletop/newspaper insert
    must fill the frame (extreme close-up), wood/carpet pixels toward ≤15%,
    headline/text big and readable, nothing covering it.
  - wall/brick band: ≤18% of frame height, ledge in the lower third with
    street depth behind, not a repetitive slab.
  - wallpaper/corridor voids: doors/sets fill the background; no empty
    half-frame.
- Depth and stagger: groups and animal rows at varied depths/sizes/poses,
  never an even lineup row; legs/feet fully visible on the ledge/ground line
  with contact shadow; foreground/background layering to fill the frame.
- Backgrounds: painted texture everywhere (wood grain, stone/brick, snow,
  water, sky, grass, wallpaper, rug) with varied tones/lengths and softened
  repetition — mechanical tiling reads as code. Texture does not fix voids;
  composition does.
- Occluder management: a set piece built for one shot (e.g. a sunset hill
  sphere) can occlude another shot entirely (100% green frame). Hide
  occluding elements per-shot (`window.__hillM`-style flags), verify the
  donor shot still renders intact after, and check every new/changed camera
  for props closer than ~2 m becoming cut-off blobs.
- Readability of inserts: painted signs/newspapers need unlit or calibrated
  material, text non-mirrored and readable at final size, photo cards not
  covering headline/body text, paper not visibly stretched to fill frame.

## Color calibration — measure the render, not the code

- Scene lighting multiplies code color by roughly 0.65× in this kit; rendered
  colors are systematically darker/flatter than code hex. Never iterate color
  by code-value guessing: sample rendered pixels, compare to the target /
  reference samples, then solve for the code value.
- Worked example (royal-blue fence): target render #153caa, reference samples
  #1639a1/#203fac. Code #16389e rendered #0f286a (too dark); code #2450d8
  rendered #2d4899/#3c59a7 (lightness close, hue desaturated purple-grey, R too
  high); code ~#1a44c8 rendered #15348e/#142f7c (hue/saturation close, slightly
  dark) — accepted. Two corrections were needed: magnitude first, then
  saturation/hue.
- Expect 2–3 shades of residual error under golden lighting; do a final
  lighting/color tweak on rendered stills, and re-check card lighting balance
  whenever a beat moves to a different light preset.

## Camera arithmetic before editing

- Compute before sending any camera change: distance, lens/fov, frame height
  at subject = 2 × distance × tan(fov/2), subject height as % of that, void
  bands as fractions of visible span, edge margins in metres. The rounds
  that converged were the ones with arithmetic attached (e.g. wall band
  solved to exactly 18.0%, ground void 0.456/3.672 = 12.4%, animal
  0.536/2.27 = 23.6%).
- Beware coupled effects: pulling a camera back to uncrop can reveal more
  carpet/floor void than a smaller carpet plane saves (carpet regressed to
  45% of frame height that way); shrinking/lowering an element to fit can
  push it behind an occluder. Predict the whole frame, not one element.
- After rendering, verify by measurement: bbox % per subject, void % per
  band, rendered color samples, crop check at all four edges. Report
  measured vs claimed; a regression (subject smaller, void larger, new crop)
  is named as a regression even if other items improved.

## External-model improvement loop (proven protocol)

Use when matching a reference beyond internal iteration, with the user's
standing pattern: screenshots both sides → exhaustive edits → apply all at
once, miss no detail → render the same segment → return result → develop
further → repeat.

- Evidence package per round, at the quality the model requests: paired
  stills 1080×1920 at the same seconds/frames (ref left / ours right) plus a
  compare sheet, 600×600 face crops per principal, a 5–11 frame sequence
  strip, and a short clip of the hero segment (540×960, captions burned,
  AAC 44.1 kHz stereo, faststart). Local preview only; full render is Kaggle.
- Send the skill/file index and let the model choose which part to edit; it
  returns ready-to-install code. Request each file complete and alone —
  multi-file responses truncate (observed repeatedly: a 35 KB file returned
  at 24–27 KB); re-ask for the truncated file alone, first to last line, and
  check returned size vs sent size before installing. A smaller returned
  file is not automatically truncated — verify its export list and every
  symbol used.
- Install verbatim: backup each replaced file (`.pre-loopN`), copy, `cmp`
  identical, syntax-check, verify imports/exports, timings and captions
  unchanged. Fix only breakage, minimally, and report every fix (the one
  necessary fix in 13 rounds was the per-shot hill hide). Script, voice-over,
  audio and caption timing never change inside look loops.
- Measure the rendered round against the previous round's targets, write a
  CHECKLIST.md with measured numbers and honest gaps, deliver compare sheet +
  clip to the user, then return results + current files to the model for the
  next round with exact remaining items. One focus per round: drawing, then
  staging, then composition polish — mixed rounds regress.
- Model routing: Gemini chat first; when its quota blocks (limit banner),
  continue the same consultation in Google AI Studio on the same account with
  the strongest available thinking model (Gemini 4 Hydrogen, Thinking High
  was the proven fallback; locked/paid tiers are the user's decision, never
  assumed). Keep one continuous thread so context accumulates.
- Stop condition: composition gates pass and remaining gap is the named
  painterly ceiling, or the user approves quality — then full render and
  user verdict, regardless of residual ceiling gap. Do not loop forever on
  diminishing void percentages.

## Final render and delivery

- Native 1080×1920 at 30 fps for the final — never a 720-wide step-2
  (15 fps) render upscaled and presented as final. Heavy rendering on Kaggle
  (user's account); a new kernel slug per spec change with kernel-metadata id
  matching the slug Kaggle assigns; verify a new dataset version is actually
  served by a fresh download before pushing the kernel.
- Frame-sequence encoding must have no gaps: if frames render with a step
  (f0000, f0002, …), the ffmpeg input pattern must match that step or use a
  glob/renumber — a plain `f%04d.jpg` pattern stops at the first missing
  frame and silently produces a single-frame film (observed failure:
  0.067 s output). Verify duration and frame count, not just exit code.
- Audio: licensed real recordings only where the user's rule applies (no
  synthesized music), stereo, 44.1 kHz (or 48 kHz) for delivered files,
  mastered ≈ −14 LUFS integrated, true peak ≤ −1 dBTP, captions burned when
  the episode calls for them (Arabic captions 2–3 words bottom in the proven
  episode; caption language/presence is the user's per-episode call).
- MP4 with `-movflags +faststart` (moov at front) or the in-app player may
  refuse it. Verify before delivery: ffprobe specs, full decode, loudness,
  faststart position, caption frame spot-check.
- Pull Kaggle output immediately when complete (sessions die), upload to
  Google Drive anyone-with-the-link (reader) set at upload before sending,
  deliver link + contact sheet. A queued account-level queue is reported as
  queued — never substitute a local upscale as the final.

## Pre-render acceptance checklist

Do not push the full render until, on 1080×1920 stills at representative
seconds across the whole episode:

- [ ] Subject per beat matches the reference/intended staging at that second.
- [ ] Hero fill in range (55–85% by shot type); group/animal fills in range.
- [ ] Zero unintended cropping: feet, hair, hands, tails, props, text.
- [ ] Void budgets met: sky, ground/carpet/floor, wall band, wallpaper.
- [ ] Small elements present and readable, clear of occluders.
- [ ] Cast drawing rich: shading, hair, clothing detail, jointed limbs,
      drawn hands, covering/beard correct in face crops.
- [ ] Rendered colors sampled against targets (not code hex).
- [ ] Backgrounds textured, frame filled, no mechanical repetition slabs.
- [ ] No occluder covering a shot; donor shots verified after per-shot hides.
- [ ] Motion strip/clip shows acting, not a single arm cycle; camera glides,
      no static holds.
- [ ] Script/VO/audio/caption timing untouched by look loops; mix loudness
      and caption spec verified.
- [ ] Remaining gap, if any, is the named painterly ceiling — stated to the
      user before the render, with the render/verdict as the next step.
