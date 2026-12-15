# Project experience guide

Every portfolio project should feel like its own small digital product, not a repeated card template. Its visual language, motion and story should reflect the project itself.

## Navigation rule

A project case study must open **inside the existing portfolio document**, not in a second browser tab and not as an unrelated HTML page. The main card should use a same-document hash and a `data-project-route` attribute. JavaScript clones the project's `<template>` into `#project-host`, pushes the hash into the History API, and restores the original scroll position when the visitor returns. The browser Back button must also close the case study cleanly.

For consistency, follow the existing MomentumBaby implementation:

1. Add a `<template id="<slug>-template">` in `index.html`.
2. Add a card link with `href="#project-<slug>"` and `data-project-route="<slug>"`.
3. Add the slug to the route handling in `script.js` so the URL hash, direct entry and browser history all work.
4. Clone the template into `#project-host`; do not navigate the card to `projects/<slug>/index.html`.
5. Put project-specific styles in a separate CSS file and scope every selector under a unique project root class.
6. Add a route close/back control using `data-project-back`.

External live demos and source repositories are allowed, but they are clearly external destinations rather than case-study navigation. Do not set `target="_blank"` by default.

## Content to collect before building

- Project name and one-sentence purpose.
- Working live demo and source-code URL.
- Verified technologies.
- At least one real screenshot (ideally desktop and mobile).
- The user problem or idea behind the project.
- What the application actually does, without guessing at undocumented features.
- Your role and contributions, described accurately.
- One or two technical decisions or learning points you can explain honestly.

## Quality checklist

- Distinct visual direction; no generic repeated project cards.
- Semantic HTML and correctly nested layout containers.
- Keyboard access, visible focus, useful alternative text and labelled controls.
- Responsive at 320px, 390px, tablet and desktop widths; no horizontal overflow.
- `prefers-reduced-motion` support.
- No SVG overflow, clipped illustrations or unsupported SMIL-only animation.
- All same-document routes support direct hash entry, browser Back/Forward and focus restoration.
