# Changelog — refinement v2

## Design and layout
- Reworked the main layout around a more consistent responsive grid and explicit container sizing.
- Collapsed the hero to one column earlier on tablet widths to prevent compressed columns and collisions.
- Removed fixed minimum widths from responsive grids and made media / form columns safely shrinkable.
- Rebuilt the project showcase to avoid image overlays and provide a clear, full-surface link to the project case study.
- Improved the timeline, technology tiles, interest cards, GitHub panel, contact form and footer at tablet and mobile breakpoints.
- Reworked all modal surfaces around viewport-safe dimensions, fixed positioning, internal scrolling and mobile-safe margins.

## Motion and interaction
- Added a continuously animated route line and moving beacon in the hero illustration.
- Added a slow marquee, instrument movement, floating stamp, interest-illustration motion and hover responses.
- Preserved scroll reveals, progress tracking, pointer parallax and reduced-motion support.
- Rebuilt the command palette and terminal interactions with keyboard navigation and a command for the project case study.

## Project architecture
- Moved MomentumBaby from a modal case summary to a dedicated route: `projects/momentumbaby/`.
- Gave the project page its own art direction, layout, palette, motion system and bilingual copy.
- Added a guide for giving future projects their own distinct page experience.

## Technical and content safeguards
- Kept the site framework-free; a migration is not needed for this static portfolio and GitHub Pages deployment.
- Retained original image assets and existing project links.
- The MomentumBaby technology list is documented as HTML5, CSS3 and JavaScript, including matching Skill Icons marks.
- Kept GitHub data live with an explicit offline fallback.
- Kept FormSubmit as the real contact delivery provider, with first-time activation caveat.
- Marked the CV as a preview until education details and dates are supplied.

## Final QA fixes
- Fixed the MomentumBaby premise layout by placing its orbit emblem inside the intended composition grid; this removes a zero-width title column and restores the intended headline scale.
- Corrected the logbook stamp sizing at tablet widths and stacked its layout on narrow screens to eliminate horizontal overflow.
- Added explicit Escape handling for all open overlay dialogs.
- Disabled SVG SMIL motion when the visitor requests reduced motion, in addition to the CSS animation fallback.
- Added the draft notice to the printable CV as well as the on-screen preview.

# Repair pass — same-document project navigation and SVG cleanup

## Navigation and project behaviour
- Changed MomentumBaby entry points to a same-document route (`#project-momentumbaby`) and mount the case-study template into `#project-host`.
- Removed the normal navigation fallback to `projects/momentumbaby/`; a missing embedded template now produces a translated in-page notice instead of sending the visitor to another document.
- Kept browser Back/Forward support, restored the previous scroll position, and restored keyboard focus to the project trigger when returning.
- Kept the old project folder URL as a compatibility redirect to the portfolio shell, not as the primary case-study experience.
- Removed new-tab behaviour from external project demo/source links so they open in the current tab.

## SVG and layout corrections
- Reworked the commercial aircraft silhouettes in the flight-map and aviation-interest SVGs with a narrower fuselage, swept wings, twin engine pods, tailplane and cabin detail.
- Rescaled and repositioned aircraft artwork so it stays inside its SVG viewBox instead of dominating or clipping the illustration.
- Removed decorative CSS circles that layered over the hero map and added clutter.
- Corrected the MomentumBaby marquee hover selector so it targets the actual `.case-marquee-track` element.
- Kept SVG animation in CSS and retained reduced-motion overrides.

## Documentation
- Updated the README and project guide to define same-document project routing as a requirement for future case studies.
- Replaced the old standalone MomentumBaby HTML page with a minimal redirect-only compatibility document and removed its unused standalone CSS/JS, preventing it from behaving like a second portfolio page.
- Removed `target="_blank"` behaviour from the remaining GitHub profile/repository links as well, so portfolio navigation stays in the same tab throughout.


# Typography and technology identity refinement

## Typography
- Replaced the extra-condensed Syne / Space Grotesk pairing with Manrope for display headings and Inter for body copy, keeping DM Mono for technical metadata.
- Relaxed extreme negative letter spacing and tight line heights in the hero, section headings, project titles, CV/contact headings and MomentumBaby case-study headings.
- Removed forced uppercase from the main hero headline so the actual title case reads naturally.
- Increased the size and reduced the tracking of small technical labels so they remain legible on mobile and desktop.

## Technology logos
- Replaced custom letter/symbol placeholders in the technology explorer with the same Skill Icons logos and icon identifiers used in the GitHub profile README: HTML, CSS, JavaScript, Java, Git and GitHub.
- Added the matching HTML, CSS and JavaScript marks to MomentumBaby's technology metadata.
- Kept technology names as real text, with decorative icon images using empty alt text so the controls retain clear accessible names.


## MomentumBaby technology stack correction

- Added JavaScript to the MomentumBaby technology list on the main project card, the embedded case-study hero metadata and the build-notes technology row.
- Added the official Skill Icons JavaScript mark (`js`) alongside the existing HTML and CSS marks in all three locations.
- Updated the project-card technology chips so each one presents its logo and readable text label consistently.
- Updated the README and changelog so the documented stack matches the portfolio presentation.


## MomentumBaby case-study follow-up

- Updated the project experience to use the same Manrope / Inter / DM Mono typography system as the main portfolio.
- Reduced oversized title scaling and corrected tight tracking so the full project name stays readable across desktop and mobile layouts.
- Removed the rectangular focus outline shown around the project title when it receives programmatic focus after route navigation. Keyboard focus indicators remain in place for actual controls.
- Rebuilt the MomentumBaby marquee as two identical, multi-repeat groups. Each group is wider than common desktop viewports and moves linearly by exactly one group width for a seamless infinite loop. It no longer pauses on hover.
- Kept the case study inside the portfolio document; no new tab or separate project document is introduced.


## MomentumBaby experience corrected

The previous visual pass focused on the main portfolio page and left the embedded MomentumBaby case-study stylesheet using its older Syne / Space Grotesk stack. This follow-up updates that page as well:

- MomentumBaby now uses the same loaded Manrope / Inter / DM Mono type system as the main portfolio, so it no longer falls back to system fonts.
- The oversized title has calmer sizing, line-height and letter spacing; its external-focus rectangle is removed because it is a programmatic navigation heading, not a control.
- The title's small external-arrow marker has been moved to the upper-right of the title block.
- The case-study marquee now contains two identical groups, each with eight repeated phrases. The track moves by exactly one group width, at a constant linear speed, with no hover pause. This makes the loop seamless and gives it enough content for wide desktop viewports.
- The case study remains mounted in the main document and keeps the existing in-page route.

# V4 — sidebar layout, time-of-day theme
- Desktop (>1100px): fixed left sidebar with name, role, one-line pitch, navigation, CV, language and theme controls. Below that width the original top bar and menu are kept.
- Theme now has three modes (auto, light, dark), cycled by the theme button. Auto follows the visitor's local time and the time of year: light by day, a warm paper palette near sunrise and sunset, dark at night. A manual choice is saved and overrides auto.
- Removed the command center (Ctrl/Cmd + K) and its styles, strings and handlers. The terminal remains.

# V5 — dark editorial redesign
- Navigation back on top (sidebar removed). Pill-style CV button.
- New hero: full-bleed photo with dark overlay, large uppercase headline, two actions and four real figures. The marquee under the hero was removed.
- All decorative SVG illustrations (flight map and interest drawings) removed; interests are now numbered cards. The favicon and social cover remain.
- Rounded surfaces, Outfit typeface, full-width coloured contact band with the form on a dark card.
- Auto theme is now always dark and shifts its accent with local time: orange by day, amber near sunrise/sunset, ice blue at night. Light and dark can still be forced with the theme button.

# V5.1
- Fixed the logbook layout: entries no longer collapse into a narrow column.
- Runway mode (type "runway" or use the terminal command) reworked as an airfield at night: brighter palette, glowing headings and cards, white edge lights with a sweeping "rabbit" strobe on both sides, blue taxiway lights under the header, and a 4-light PAPI indicator that changes with scroll position. Triggering it again turns it off.

# V6 — minimal pass
- Removed the pointer glow, the hero photo, the top progress line, the timeline line, the grain texture and all text shadows.
- Fixed over-tight letter spacing that made headings look blurred and glued words together.
- Hero is now plain and left-aligned; numbers in a hairline row.

# V6.1
- New "Find me online" section (GitHub and email active). LinkedIn and Ko-fi rows are ready but hidden: paste the URL in `index.html`, section `#social`, and remove the `hidden` attribute.

# V6.2
- Icons added to the social rows (GitHub, email; LinkedIn and Ko-fi ready for when their links are added).

# V6.3
- Contact form no longer depends on FormSubmit (it hung on "sending" when the page was opened from a file or before activation). Pressing send now opens Gmail's compose window in a new tab with recipient, subject and message filled in; if the browser blocks the pop-up it falls back to the default mail app.
