# RUNWAY / RUNTIME — Nicolás Álvarez Portfolio

A bilingual, responsive portfolio built with plain HTML, CSS and JavaScript. No build step or framework is required, so it can be published directly with GitHub Pages.

## Project navigation (important)

Project case studies are rendered **inside the portfolio document**, in the `#project-host` region. Selecting MomentumBaby changes the URL to `#project-momentumbaby` and mounts its case-study template without loading a second HTML page or opening a new tab. The browser Back button closes the case study and restores the previous portfolio position.

The links to the project's external live demo and source repository are external destinations, but they open in the current tab. They do not spawn pop-up tabs.

The old `projects/momentumbaby/` address is retained only as a compatibility redirect back to the portfolio's same-document project view. It is not the normal project navigation route.

## Structure

```text
.
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── favicon.svg
│   ├── og-cover.svg
│   ├── flight-map.svg
│   ├── interest-aviation.svg
│   ├── interest-automotive.svg
│   └── interest-physics.svg
├── recursos/
│   ├── imagen_foto_hero.png
│   └── momentumbaby.png
└── projects/
    ├── PROJECT-PAGE-GUIDE.md
    └── momentumbaby/
        ├── index.html       # redirect-only compatibility route
        └── experience.css   # styles scoped to the embedded case study
```

## Run locally

From this directory, start a static HTTP server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish on GitHub Pages

Upload the **contents** of this folder to the root of the repository connected to GitHub Pages. Keep the directory structure unchanged. The site uses relative paths and does not require a build command.

## Typography and technology marks

- Display typography uses Manrope for expressive but more readable headlines.
- Body copy uses Inter for longer text and interface labels; DM Mono remains for technical annotations.
- The technology explorer uses the same official Skill Icons artwork and icon identifiers as the GitHub profile README (`html`, `css`, `js`, `java`, `git`, `github`), instead of letter-based placeholders. The MomentumBaby case study displays its confirmed HTML5, CSS3 and JavaScript stack with the corresponding Skill Icons marks in the project card, hero metadata and build notes.
- Skill Icons are served by `skillicons.dev`, so those logo images require an internet connection. If the external service is unavailable, the technology names remain visible and accessible.

## Included interactions

- English / Spanish language switch, persisted in local storage.
- Light / dark theme switch, persisted in local storage.
- Command palette with `Ctrl + K` / `⌘ + K` and arrow-key navigation.
- Interactive terminal with `help`, `about`, `projects`, `skills`, `contact`, `cv`, `theme`, `language`, `runway` and `clear` commands.
- `runway` keyboard easter egg.
- Scroll progress, section reveals, animated route, marquee and restrained ambient motion.
- Selectable technology descriptions.
- Public GitHub profile / repository data from the GitHub REST API, with an offline fallback.
- Contact form wired to FormSubmit. First-time email activation may be required by FormSubmit; verify its activation before relying on delivery.
- Print-to-PDF CV preview. It is intentionally labelled as a preview because education centre and dates have not been supplied.
- MomentumBaby case study mounted into the main portfolio view, with independent art direction and responsive layout.
- MomentumBaby case study shares the portfolio typography system (Manrope / Inter / DM Mono), uses a readable responsive title, and includes a seamless wide-group marquee.

## Adding another project

Do not make the main project card link to a separate HTML document. Add the new case-study markup as a `<template>` in `index.html`, give its trigger a `data-project-route` value, add a same-document hash route in `script.js`, and mount the cloned template into `#project-host`. Scope its stylesheet under a project root class so its visual language can differ without leaking styles into the homepage. See `projects/PROJECT-PAGE-GUIDE.md` for the checklist.

A project may link out to a live demo or source repository, but those are deliberate external destinations. Keep them in the current tab unless there is a specific accessibility or user-experience reason to change that behaviour.

## Notes before going live

1. Confirm that the public GitHub username is `nalvarezdev`.
2. Test the FormSubmit activation email, then send a real test message.
3. Complete the CV with the education centre, study dates and any additional verified experience before using it as a formal CV.
4. Add more portfolio projects only when their demo, source repository, screenshots and descriptions are available.


## MomentumBaby case-study finish

The embedded MomentumBaby page now uses the portfolio's Manrope / Inter / DM Mono typography, avoids the misleading focus frame around its programmatically focused heading, and runs an uninterrupted marquee built from paired identical groups with enough repeated content for wide viewports. The case study remains in the same document under `#project-momentumbaby`.
