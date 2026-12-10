# María Uslé — Portfolio

Portfolio of María Uslé, graphic designer and illustrator based in Santander, Spain.
Branding, packaging, advertising, illustration and photography.

Live site: https://YOURUSERNAME.github.io

## Contact

mariausledesign@gmail.com · [Behance](https://www.behance.net/mariausle)

## About the site

Static website, no build step, no dependencies:

```
index.html            markup only; loads CSS in <head> and JS at the end of <body>
css/
  main.css            base styles
  ajustes.css         later adjustments (cascade on top of main.css)
  proyecto.css        project detail page
  components/         one file per component, mobile rules included (pill-button loads first: it is the shared base; then header, carousel, about-tags, work-card)
js/
  data.js             projects: cards, carousel and project pages (edit here to add/change a project)
  settings.js         effect settings, one set for desktop and one for mobile (< 620 px): koi, rain, lily pads, small fish, carousel
  lib/                shared helpers that define globals (load first)
  effects/            canvas/animation effects (sea, koi pond, fish, pointer…)
  sections/           behaviour of each page section (work grid, carousel, about, project…)
img/                  images
```

Scripts are classic (non-module) and share globals, so **their order in `index.html` matters**: it is the original execution order.

Typefaces: Instrument Serif and Geist (Google Fonts).

## Rights

© 2026 María Uslé. All rights reserved.
The designs, illustrations and photographs in this repository may not be copied, reused or redistributed without written permission.
