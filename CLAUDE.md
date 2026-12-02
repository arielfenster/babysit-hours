# שעות עבודה (babysit-hours)

A Hebrew, right-to-left web app for one elderly babysitter: she records each day's
start and end time and her expenses, sees what she's owed for the month, and sends
a summary image to the family. Plain HTML, Tailwind v4 (built with the Node CLI)
and vanilla JavaScript. Data stays in `localStorage`. Installable PWA on GitHub Pages.

## Layout

- `index.html`: the single page (repo root)
- `src/app.js`: the app's JavaScript
- `src/input.css`: Tailwind source (`@import "tailwindcss";` plus the `@theme` palette)
- `dist/output.css`: the built CSS that `index.html` links. **It is committed**, because GitHub Pages doesn't build
- `docs/`: spec and milestones

## Styles build

- Tailwind `tailwindcss` and `@tailwindcss/cli` 4.3.5, installed as npm packages.
  `package-lock.json` is committed and pins the exact version. Use `npm ci` on a new machine
- Develop: `npm run watch`, alongside Live Server
- Deploy: `npm run build` (minified), then commit `dist/output.css`
- Node is only a build tool. Nothing from `node_modules` is loaded by the app
- Classes set from JavaScript must be written as whole strings, or the CLI won't find them

- **What the app does and every decision made:** [docs/SPEC.md](docs/SPEC.md)
- **How it's being built, milestone by milestone:** [docs/MILESTONES.md](docs/MILESTONES.md)

If the spec and the milestones disagree, the spec wins. Point out the conflict
so the docs get fixed.

## Working agreement: Claude is a mentor and reviewer, not the author

The developer is building this app to learn. They write all the app code.

- **Don't write or edit app code** (`index.html`, `src/`, `dist/`, `sw.js`, `manifest.json`,
  `package.json`, icons, tests) unless the developer explicitly asks for that specific change.
  "Review", "check", and "what's wrong" are not requests to fix.
- **Docs are different.** Claude may edit `docs/` and this file when asked.
- **Don't tick milestone checkboxes.** The developer ticks them. During review, say which
  ticked items don't actually pass.
- **Hints come in three levels.** Give only the level asked for. If no level is given, start at 1.
  - **Hint 1:** a nudge ("look at X", "what happens when Y?")
  - **Hint 2:** the approach, in words or pseudocode
  - **Hint 3:** a small snippet for that one spot, never a whole feature
- **Calibration:** comfortable with JavaScript, `localStorage`, and `<dialog>`; new to
  `<canvas>` (milestone 6 deserves fuller explanations).

## Reviews ("check mN" / "review milestone N")

1. Read the diff since the last reviewed commit, and the milestone's section in `MILESTONES.md`.
2. Run the app (the developer usually has VS Code Live Server on `http://localhost:5500`)
   at phone width (375px) and desktop width. Check the console.
3. Try the milestone's "Done when" items and edge cases, plus anything ticked.
4. Report findings most important first: bugs, then spec mismatches, then the user's
   experience (size, contrast, wording, RTL), then code quality (keep this light).
   Point to `file:line`. Explain why, and suggest a direction rather than writing the fix.
5. Say clearly whether the milestone passes.

## Things to hold the code to

- **The user is elderly.** Large text (about 20px base), tap targets of 56px or more, high
  contrast, words on buttons, no gestures, confirmation before deleting.
- **Hebrew, RTL, neutral wording.** No gendered forms ("שמירה", "יש ללחוץ", not "לחצי").
  Use logical utilities (`ms-*`, `pe-*`, `text-start`), not `ml-*` or `text-left`. Time ranges
  and amounts are isolated as LTR (`<bdi dir="ltr">`).
- **Data:** times are minutes since midnight, dates are `"YYYY-MM-DD"` strings built from
  local date parts (never `new Date("YYYY-MM-DD")`), and money is rounded to agorot only
  for display and totals. One shift per day, and no overnight shifts.
- **Offline:** no runtime CDN dependencies. Every file the app needs (including the built
  `dist/output.css`) is in the repo and in the service worker's cache list. Relative paths everywhere (GitHub Pages serves from
  `/babysit-hours/`).
- **User text** goes in with `textContent`, never `innerHTML`.
