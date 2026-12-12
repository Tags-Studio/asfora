# Stickman Video Director (`stickman_video_director`)

Distilled 2026-12-11 from kaomei/stickman-video-director
(https://github.com/kaomei/stickman-video-director, MIT License,
© 2026 Stickman Video Director contributors). Learned read-only:
README + `skills/directing-stickman-videos/SKILL.md` and its B2/B10/A
references inspected as text; **no repo code was run or installed**.
The upstream repo is ~968 MB (bundled audio/style assets) — never
full-clone it; sparse-checkout the skill text only if re-reading.
Upstream scripts include optional network/API helpers
(e.g. `apimart-image.mjs`, `gemini-media.mjs`) that need paid keys —
do not run them without explicit user approval and a key he supplies
through the secure flow.

Turn a topic, article, or script into a finished stickman animated
video for faceless YouTube / Shorts / TikTok, with voiceover,
captions, and SFX, in 16:9 or 9:16.

## Two engines — choose before planning

### A · Model Engine (A1–A10)
Storyboard + self-contained prompts fed to a video-generation model
(Google Flow recommended upstream; Seedance etc. via paid APIs).
Fluid motion and cinematic light, but **consumes paid generation
credits/points and re-roll overhead grows with length**. Workflow:
confirm story/style/ratio/duration/sound → storyboard → standalone
scene prompts with reference/settings guidance → optional low-res
representative test → after acceptance confirm final resolution and
total credit budget → produce, repair, finish. Prompt delivery alone
is a complete stopping point. Never start paid generation without the
user's explicit budget approval.

### B · Code Engine / Autopilot (B1–B10)
Layered visual assets animated and rendered locally by code + FFmpeg.
Stable character consistency, precise timeline/layout control, zero
video-model credits; costs agent quota and basic image/TTS tools.
Some styles are zero-API pure code (B3/B7/B9 upstream). Workflow:
confirm script + style → **20–30 s acceptance sample with picture,
narration, semantic captions and action SFX** → user verdict →
assets, code, animation, captions, audio, full local render →
inspect the actual encoded MP4 (frames, contact, pacing, mix)
before calling it done. Targeted edits fix one section and keep
approved parts; never revoice accepted audio.

## The 20 styles (one line each)

Model Engine: A1 Classic Black & White (white line on black
explainer) · A2 Modern Pop · A3 Prehistoric Cave · A4 Cozy
Storytelling (warm everyday scenes, relatable moments — closest A
style to emotional story shorts) · A5 Historical Cartoon · A6 Amber
Noir (warm-lit city, deep shadows) · A7 Rubber Hose (1930s ink) ·
A8 Studio Ghibli (hand-painted; last-frame continuity between
generations) · A9 Voxel Sandbox · A10 Paper Stop Motion.

Code Engine: B1 Minimal Line Art · **B2 Colorful Hand-Drawn** ·
B3 Retro TV · B4 Survival Thriller (≤3 s shots, first-3-seconds
escalation gate) · B5 Avatar Explainer (presenter + relay staging) ·
B6 Meme Story Animation · B7 Pixel Theater · B8 Greek Mythology ·
B9 Whiteboard Animation · **B10 Slice of Life**.

### B2 · Colorful Hand-Drawn (focus style)
Warm paper ground (`#EFE9DC`), uniform fine ink contours
(`#2B2622`), flat muted sage/terracotta/slate palette, colorful
everyday settings, handwritten scene headings, dark-ink captions on
a compact ivory paper label (short semantic phrases, no karaoke).
Ordinary round-headed stickmen, sparse dot eyes, short line mouth;
pose/gaze/expression/context carry identity — no mascot costume.
Simple graphic depth with negative space; no glossy 3D, no sterile
dashboard. Plan from the complete voice recording and its pauses;
meaningful scene/prop/viewpoint changes carry rhythm (principal
picture progression at least every ~2.5 s), not constant limb
fidgeting. Maintain physical contact and object ownership across
cuts. Suits everyday psychology, habits, relatable explainers.

### B10 · Slice of Life (focus style)
Native dark or warm everyday scenes, semantic animated captions
(up to two lines, restrained text motion), Foley + music + ambience
carrying the film; **default no narration** — an action/caption
timeline. Suits quiet emotional life moments and philosophy shorts.

### A4 · Cozy Storytelling (focus style)
Model-Engine warm colorful everyday scenes and relatable moments;
use when fluid generated motion matters more than code-level control,
accepting paid credits and re-rolls.

## Evolved-stickman character grammar (the hybrid lesson)

The sparrow competitor's cast reads as this family, not as detailed
bean-heads: **big round head, thin stick arms/legs with small circle
hands and simple ellipse shoes, minimal face** (dot or closed-arc
eyes, small smile, soft blush, no nose/brows/ears detail), **flat
single-color clothes** with one identity marker each (overall +
headband, hijab drape, beard jaw-shape, grey cap + moustache),
hair as a flat silhouette shape, thick dark outline, no gradients,
stitching, or jointed anatomy. Identity comes from silhouette +
clothes color + one marker, kept identical across the film.

Hybrid use (proven 2026-12-11, `~/workspace/sparrow/hybrid-test/`):
this cast layer can sit on a painted 3D/2.5D world from another
skill (cartoon_3d_short world/cameras unchanged) — swap only the
character-drawing function, keep script/VO/captions frozen, and
judge with same-second stills: competitor | hybrid | current.
Remaining gap vs the competitor even then: his torso is rounder and
more compact, head larger relative to body, hair more volumetric,
outline heavier, and his backgrounds are painterly-soft — character
simplification closes the drawing-family gap, not the painting gap.

## Production rules carried over

- Sample gate first (20–30 s voiced sample, user verdict) before any
  full build; a technical render pass is not acceptance.
- Author natively per ratio (16:9 and 9:16 are separate layouts,
  caption sizes and safe areas; never crop one into the other).
- Captions semantic phrases; single line for most B styles, up to
  two for B10; readable at 1× phone size in portrait.
- Sound is story-led: restrained action SFX under narration,
  music/ambience on their own timeline; verify the actual mix.
- Keep projects outside the skill folder; retain script, voice,
  alignment, layered assets and manifest so local fixes never force
  whole-film regeneration.
- Optional thumbnail/title/description kit only after video approval.
- House rules still apply: real licensed music/SFX only, delivered
  MP4 `-movflags +faststart`, audio 44.1/48 kHz, Drive links
  anyone-with-the-link (reader).
