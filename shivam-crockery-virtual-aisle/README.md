# Shivam Crockery — 3D Virtual Aisle

A single-file, production-ready 3D scroll experience for **Shivam Crockery**
(Premium Kitchenware, Home Essentials & Pooja Samagri — Sector 3, Sabzi Mandi,
Malviya Nagar, Jaipur).

## Run it

Open `index.html` in any modern browser (or serve the folder with any static
server). Everything loads from CDN — no build step, no asset files.

```bash
npx serve shivam-crockery-virtual-aisle
```

## What's inside

- **Three.js (r160, ES modules via import map)** — procedurally generated
  corridor and product stations; all textures are drawn at runtime onto
  canvases (thermocol speckle, moulded plastic, polished floor, hammered
  brass). Metallic reflections come from a PMREM-baked `RoomEnvironment`.
- **GSAP ScrollTrigger** — scrubs the camera rig forward along the Z-axis as
  the user scrolls a 640vh track.
- **Four stations:**
  1. *Kitchenware* — mirror-finish stainless steel (torus knot, thali stack, tumbler & lota)
  2. *Ice Boxes* — matte rough thermocol vs. semi-gloss vibrant-blue plastic, in multiple sizes
  3. *Home Essentials* — translucent transmission-material utility shapes
  4. *Pooja Samagri* — lathe-turned brass diya and ghanti (bell) with a
     flickering warm point light; the whole zone dims as the camera approaches
- **HTML info cards** fade in on the right as each station enters view, with
  copy drawn from the business strategy (see `STRATEGY.md`).
- **Mouse-tracking inertia** — the camera drifts subtly with the cursor so the
  metallic surfaces shimmer. Honors `prefers-reduced-motion`.
- Fully responsive: cards drop to a bottom sheet on small screens, DPR capped
  at 2 for performance.

## Files

| File | Purpose |
|---|---|
| `index.html` | The entire experience (markup, styles, WebGL, animation) |
| `STRATEGY.md` | Multi-tier advisory playbook for the business |
