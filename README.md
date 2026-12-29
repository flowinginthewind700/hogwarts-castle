# Hogwarts Castle - static mirror

Live demo: https://flowinginthewind700.github.io/hogwarts-castle/

A source-faithful static capture of
https://gptaiacademy.com/experiments/hogwarts-castle/. The original production
HTML, JavaScript, stylesheet, textures, sky maps, lunar map, portrait atlas and
Cinzel font are served unchanged.

## Contents

`site/` contains all 21 files loaded by the published application:

- Original entry HTML, 750,402-byte JavaScript application and stylesheet
- 17 material, sky and astronomical textures
- Original Cinzel WOFF2 font
- `capture-manifest.json`, with each file's source URL, byte count, SHA-256,
  status code and content type

The 20,826,995 bytes of captured files total approximately 20.8 MB. The
application generates the complete castle procedurally in the browser, with no
external model server or runtime API dependency.

All application resources resolve relative to the page URL, so no JavaScript
rewriting is required for GitHub Pages' repository subpath. `build.mjs` copies
`site/` to `dist/` unchanged.

## Run Locally

```sh
npm ci
npm run build
npm run preview
```

Open http://127.0.0.1:4175/hogwarts-castle/.

## Controls

- Drag: orbit the castle
- Scroll or pinch: zoom
- Right-drag: pan
- Left and right arrows: move through 22 viewpoints
- `V`: walk the viaduct
- `G`, `O`, `T`: enter the Great Hall, observatory or stairwell
- `X`: cycle architectural cutaways
- `L`: cycle lighting modes
- `M`: open the castle map
- `R`: reset the view
- `H`: hide the interface

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, builds the verbatim
copy, and deploys `dist/` to GitHub Pages.

## Attribution

All captured application code, artwork, textures and fonts are the work of the
original authors at GPT AI Academy. This repository only preserves and
statically hosts their publicly published production files. The application
bundles Three.js r182 (MIT).
