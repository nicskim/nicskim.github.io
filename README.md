# Nicole’s Notes

[Public site](https://nicskim.github.io/). GitHub Pages serves the static export in this branch. Keep `.nojekyll` in the root and preserve the trailing-slash routes.

## Code and editing

This repository contains the complete current **deployable static website**, including its HTML, CSS, JavaScript, page data, artwork, photographs, and scene assets. The interactive site uses a compiled Next.js static export, not the original uncompiled React/TypeScript project. The original component-level working project is not in this repository.

- `index.html`: home page
- `about/`, `journal/`, `recipes/`, `apples/`, and `events/`: static pages and route data
- `_next/static/chunks/`: compiled interaction code and styles
- `scenes/`, `covers/`, `paper/`, and photo folders: artwork and other media

To download everything, use GitHub's Code → Download ZIP or clone this repository. To preview locally, run `python3 -m http.server 8000` in the repository root and open `http://localhost:8000/`. For content changes, keep the rendered HTML and matching Next.js route data in sync, rather than editing just one file. GitHub Pages serves this repository directly.

## The Garden Path

Claude Monet’s [*The Artist’s House at Argenteuil*, 1873](https://www.artic.edu/artworks/16554) (Art Institute of Chicago, 1933.1153, public domain) is the home painting. The Journal doorway leads into Pierre Bonnard’s [*Dining Room in the Country*, 1913](https://collections.artsmia.org/art/1240) (Minneapolis Institute of Art, 54.15, No Copyright – United States). The room and garden are two paintings, not a reconstruction of one house.

To build a scene in the source project: obtain the museum reproduction, match the camera, trace independent depth planes and feather/inpaint their edges. Export glTF for offline review; generate WebP plates, binary geometry and camera JSON for the website. Derive the 16-color palette and paint LUT from the image, then add the brushes, lighting and lettered DOM controls. Keep the uncropped poster as the first frame. Only the outdoor scene loads on entry; the second scene loads at its doorway. The source project’s scene README contains the exact authoring commands. The site’s rendering is native WebGL, not Three.js; there is a three-band parallax fallback and a reduced-motion mode. All blog sections are reachable outside the scene.

The three discovery stamps stay in each browser. There is no tracking service or sign-in.
