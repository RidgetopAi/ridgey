# Ridgey (formerly Manny)

Mascot character for Mandrel / livestream session overlay. Exploring refined poses, subtle animations, and Tamagotchi-like presence.

**Naming history**: originated as "Manny" in mandrelv2, briefly called "Ridge", now "Ridgey". All active code uses `ridgey-*` identifiers. Reference copies under `reference/` preserve original mandrelv2 names.

## Layout

```
ridgey/
├── playground/
│   └── index.html          # standalone multi-state view (open directly, no build)
├── reference/
│   ├── react-component/    # current Ridgey (from mandrelv2), SVG + CSS keyframes
│   ├── existing-playground.html   # old GSAP playground (blue variant)
│   └── existing-editor.html       # old editor HTML
└── PLAN.md
```

## Run the playground

```bash
# Just open the file in a browser — no build step
xdg-open ~/projects/ridgey/playground/index.html
```

Or WSL:
```bash
explorer.exe "$(wslpath -w ~/projects/ridgey/playground/index.html)"
```

## Current baseline

- **Form**: boxy orange/red forge-worker robot (head, chest screen, belt, feet, arms)
- **Tech**: inline SVG + CSS keyframe animations (no libraries)
- **States**: idle, thinking, working, success, alert, sleeping
- **Silhouette drift**: WORKING state swaps left arm for hammer arm — breaks pose consistency
- **Face**: square eyes w/ pupils; mouth varies by state; alert eyes go red, sleeping eyes close

## Goals

1. **Consistent silhouette** — same base shape across all 6 states (change comes from face, color, particles, not body shape)
2. **Alive idle** — micro-animations (breathing, blinking, occasional look-around) so he never feels frozen
3. **Refined look** — palette, edges, proportions
4. **Tamagotchi feel** — readable emotions, quick to love
