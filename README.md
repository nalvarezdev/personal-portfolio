# Nicolás Álvarez — Runway / Runtime

A complete redesign of Nicolás's personal portfolio. Built with semantic HTML, native CSS and vanilla JavaScript; no frontend framework or build step is required.

## Files

- `index.html` — page structure, dialogs, printable CV and SVG hero illustration.
- `style.css` — responsive visual system, motion, dark theme and print styles.
- `script.js` — bilingual content, theme/language persistence, command palette, terminal, GitHub data, contact form, project case study and easter egg.
- `recursos/` — supplied project artwork and original portfolio image. `momentumbaby.png` is used in the project presentation; the previous code photo is retained in the package but not used in the new hero.

## Run locally

Open `index.html` directly in a modern browser, or use a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

Upload `index.html`, `style.css`, `script.js` and the complete `recursos/` folder to the root of the repository used by GitHub Pages. Keep the folder name and relative image paths unchanged. No build command is needed.

## Included interactions

- English / Spanish switch; choice is remembered in local storage.
- Light / dark theme; choice is remembered in local storage.
- `Ctrl + K` (Windows/Linux) or `⌘ + K` (macOS) opens the command center.
- Interactive terminal commands: `help`, `about`, `projects`, `skills`, `contact`, `cv`, `theme`, `language`, `easteregg`, `runway`, `clear`.
- Project case-study dialog for MomentumBaby.
- Technology explorer: select a tile to see how the tool is used in the current workflow.
- GitHub public profile statistics and recent repositories fetched from the GitHub REST API. If the API is unavailable or rate-limited, the page displays a fallback state.
- Printable CV preview. Select **Print / Save as PDF** to open the browser print dialog and choose “Save as PDF”. The CV is intentionally marked as a draft because the education centre, study dates and additional experience were not supplied.
- Scroll reveal, route drawing, instrument motion and pointer tilt. Reduced-motion preferences are respected.
- Easter egg: type `RUNWAY` anywhere outside a form field, or enter `easteregg` in the terminal.

## Contact form activation (required)

The contact form posts to FormSubmit's AJAX endpoint for `nicolasalvareztrabajo@gmail.com`. FormSubmit requires the address to be activated the first time: submit a test message from the published site, then open the activation email sent to that inbox and confirm the form. Until that is done, delivery is not fully enabled. See the [FormSubmit AJAX documentation](https://formsubmit.co/ajax-documentation) and [main documentation](https://formsubmit.co/documentation).

The site itself does not store contact submissions or include an email password/API key. The form endpoint contains the public contact email already shown on the portfolio.

## Before publishing

1. Review the project description and links for MomentumBaby.
2. Complete the CV with the education centre, study dates and any experience/certificates that should be listed. Do not treat the supplied draft as a final job-application CV yet.
3. Submit a test contact message and activate FormSubmit as described above.
4. Check the GitHub API panel after publishing; public API rate limits can temporarily prevent the live data from loading.
5. Test the page at desktop and mobile widths, and with both themes and languages.
