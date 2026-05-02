# Ridgey — Tonight's Exploration Plan

## What we have (baseline)

Existing Ridgey (from mandrelv2): SVG-based, 6 states, CSS keyframe animations. Copied into `reference/react-component/`. Functional but has issues we want to fix.

## Problems to solve tonight

### 1. Silhouette inconsistency (breaks pose lock)
- WORKING state swaps the left arm for a hammer arm — the character's outline changes between states
- Fix direction: keep base body, arms, head FIXED across all states. State differences come from:
  - Face (eyes, mouth)
  - Color accents / glow
  - Particles around character (sparks, stars, zzz)
  - Subtle posture tweaks (lean, tilt) — NOT shape changes

### 2. No baseline "alive" layer
- Current idle = bob + glow. Nothing subtle. Character stops being interesting after 3 seconds
- Add: breathing (scale 1.015/0.99), blink variance (single + double blinks, random cadence), micro-look-arounds, occasional idle pose breaks
- This layer should run UNDER every state

### 3. Look refinement (open-ended)
- Palette: is orange/red the right read on stream? Evaluate alternates
- Edges: currently smooth rounded rects. Try pixel-art edges (hard pixels, no gradients) as an option
- Proportions: head/body ratio, is he "cute" enough for Tamagotchi vibe?

## Tonight's path

1. ✅ Set up workspace (this folder)
2. ✅ Standalone playground: all 6 states visible at once
3. → Open playground, look at current state together
4. → Identify the 2-3 most-pressing issues to fix first
5. → Iterate: refine one state at a time, or refine the base layer everyone shares
6. → Decide: stick with SVG vector OR try pixel-art variant

## Open questions

- **Vector vs pixel art?** Vector = easy animation, crisp scaling. Pixel = Tamagotchi charm, nostalgic. Could also do hybrid: SVG but styled to look pixelated (hard fills, pixel palette).
- **How much of Ridgey should be visible at once?** Full body vs just head-and-shoulders?
- **Where does Ridgey live during a stream?** Corner overlay, bottom bar, standalone scene?

## Not tonight

- Integration with real session events (tool-call hooks, state transitions) — design first, wire later
- Tamagotchi stats (hunger, mood, stakes) — needs the character to feel right first
