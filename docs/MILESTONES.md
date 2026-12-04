# Milestones

Build the app in these steps. Each milestone ends with a working app, a commit,
and a review.

**How we work**

- You write all the code. Claude doesn't edit your files unless you ask.
- Stuck? Ask for a hint and say how much help you want:
  - **Hint 1:** a nudge ("look at X")
  - **Hint 2:** the approach, in words or pseudocode
  - **Hint 3:** a small snippet for that one spot
- Finished? Commit and say **"review milestone N"**. Claude reads the diff,
  runs the app at phone and desktop sizes, tries the edge cases listed here, and
  reports findings, most important first.
- The product decisions live in [`SPEC.md`](SPEC.md). If a milestone and the spec
  disagree, the spec wins. Tell Claude so the docs get fixed.

---

## Milestone 0: project setup

**Goal:** an empty page with the right foundations, under git, served locally.

### Tasks
- [x] `git init`, and a `.gitignore` (at least `.DS_Store`)
- [x] `index.html` in the root, `src/app.js`
- [x] Remove the browser build (`vendors/`) and its `<script>` tag
- [x] Install `tailwindcss` and `@tailwindcss/cli` with npm. `node_modules` in `.gitignore`;
  `package.json` and `package-lock.json` committed (the lockfile pins the exact version)
- [x] `npm run watch` and `npm run build` (minified) scripts, written down in `CLAUDE.md`
- [x] `src/input.css` containing `@import "tailwindcss";` (the `@theme` block will go here in milestone 1)
- [x] Build it to `dist/output.css` and **commit it**.
  GitHub Pages serves files as they are and doesn't build anything
- [x] `<html lang="he" dir="rtl">`
- [x] Viewport meta, including `viewport-fit=cover` (needed later for the iPhone safe areas)
- [x] `<title>` with the app name
- [x] `dist/output.css` linked in `<head>` with a relative path, and no other CSS output
  lying around (a stale second file is what hid your styles once already)
- [x] `app.js` loaded so it runs after the page is parsed (`defer`, or at the end of `<body>`)
- [x] One visible heading
- [x] Serve it locally: `python3 -m http.server 8000`, `npx serve .`, or VS Code Live Server
- [x] `CLAUDE.md` in the root: the working agreement above, plus links to `docs/SPEC.md` and `docs/MILESTONES.md`
- [x] First commit

### Done when
- [x] `http://localhost:8000` shows the heading, right-aligned
- [x] A `console.log` from `app.js` appears, and there are no console errors

### Know this now
Opening the page on your phone through your computer's network address
(`http://192.168.x.x:8000`) is fine for checking layout, but it is neither
`localhost` nor HTTPS, so **service workers won't register there.** You'll test
installing the app on a phone after deploying, in milestone 7.

Tailwind's reset (preflight) removes default heading sizes and margins, so an `<h1>`
looks like body text until you give it classes. That's expected.

**The daily routine** is two processes: Live Server, plus `npm run watch`. If a new
class has no effect, check the watcher is running and that `index.html` links the file
it writes (`dist/output.css`). Before committing for a deploy, run `npm run build`.

The CLI finds class names by scanning the project's files, skipping anything in
`.gitignore`. That includes `docs/`, so class names mentioned in these docs end up in
the CSS. It's harmless, but you can exclude the folder with `@source not "../docs";`
in `src/input.css`.

---

## Milestone 1: static main screen

**Goal:** the main screen from the spec, in HTML and Tailwind classes only, filled with
hard-coded sample data. No JavaScript behaviour yet.

### Tasks
- [x] Header with month title and ‹ › buttons (previous month on the **right** in RTL)
- [x] Summary card: hours, wage, expenses, total to pay (the biggest number)
- [x] `+ יום עבודה` and `+ הוצאה` buttons side by side
- [x] Work days list with 3–4 sample rows, and expenses list with 2 rows
- [x] Empty-state sentences (you can hide them for now)
- [x] `שליחת סיכום החודש` button, `הגדרות` link
- [x] Theme variables for the palette (and any custom sizes) in `src/input.css` with
  `@theme`, so you write `bg-primary`, not `bg-[#2f6f5e]` everywhere
- [x] Repeated button styles kept in one place: a small `@layer components` rule, or a
  consistent class list you reuse. Don't let five slightly different buttons appear

### Concepts
- **Logical utilities.** Use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`,
  `text-start`, and `text-end` instead of `ml-*`, `mr-*`, `left-*`, `right-*`, `text-left`, and `text-right`.
  They follow `dir="rtl"` automatically. Tailwind's `rtl:` and `ltr:` variants exist for the rare exception.
- **Flexbox in RTL.** The first child sits on the **right**. Check your header.
- **Mixed-direction text.** `14:00-18:30` inside Hebrew text can display in the wrong order.
  Wrap it in `<bdi dir="ltr">` or a `<span dir="ltr">` (which also isolates it).
- **Buttons, not divs.** List rows will be tappable, so make each row a `<button>`
  (or contain one). That gives you keyboard and screen-reader support for free.

### Done when
- [ ] It looks right at 375px wide (DevTools device mode) and at desktop width
- [ ] No horizontal scrolling at 320px
- [ ] Every tappable thing is at least 56px tall
- [ ] Time ranges display as `14:00-18:30`, not reversed

### Review will check
Contrast, text sizes, RTL order of the header and rows, semantic elements.

---

## Milestone 2: data and storage

**Goal:** a real data model saved in `localStorage`, plus the settings dialog
with the hourly rate and the first-launch flow.

### Tasks
- [ ] Design the data shape. Write it as a comment at the top of `app.js` before coding
- [ ] `load()` and `save()` functions. `load()` must survive missing or corrupted data
- [ ] A version number in the stored data (or in the key) so you can migrate later
- [ ] Settings `<dialog>`: hourly rate (required, greater than 0)
- [ ] First launch: no rate means settings opens automatically with a welcome line
- [ ] The rate is shown in the summary card label: `שכר (₪50 לשעה)`
- [ ] Ask the browser to keep the data: `navigator.storage.persist()` (feature-detect it)

### Design guidance
- **Store times as minutes since midnight** (integers): `14:30` → `870`. Duration is a
  subtraction, and you format only for display.
- **Store dates as `"YYYY-MM-DD"` strings.** They sort correctly as strings, and
  `"2026-11-03".startsWith("2026-11")` is an easy month filter.
- **Pitfall:** `new Date("2026-11-03")` is parsed as **UTC midnight**. In Israel that's
  still the 3rd, but it's a classic trap. To build a local date, use
  `new Date(year, monthIndex, day)` and build strings from `getFullYear()`, `getMonth()`, `getDate()`.
- **Money:** floating point lies (`0.1 + 0.2`). Keep minutes and the rate as they are,
  compute the wage once, and round to 2 decimals for display and totals. Or work in agorot.
  Pick one approach and use it everywhere.
- Give each record an `id` so editing and deleting don't depend on array positions.

### Done when
- [ ] Clear site data, reload: settings opens and asks for the rate
- [ ] Set the rate, reload: it's remembered
- [ ] Put garbage in the storage key by hand (DevTools → Application), reload: no crash

---

## Milestone 3: the work-day screen

**Goal:** add, edit, and delete shifts through a dialog, with typed and stepped times.
This is the trickiest logic in the app.

### Decide first
Open questions 1 (stepper starting point) and 2 (date picker) in `SPEC.md`.

### Tasks
- [ ] `parseTime(text)` → minutes, or `null` if invalid
- [ ] `formatTime(minutes)` → `"HH:MM"`
- [ ] Dialog: date, "היום" and "אתמול" buttons, start and end rows `[ − ][ input ][ + ]`
- [ ] − / + step to the **previous or next half hour** (`14:15` → + → `14:30`, not `14:45`)
- [ ] Clamp to the day (`00:00`–`23:30`). No wrapping
- [ ] On blur, normalize a valid typed value to `HH:MM`
- [ ] Live line: `4.5 שעות · ₪225` when both times are valid and end is after start
- [ ] Validation on save, with the Hebrew messages from the spec
- [ ] One shift per day (see the spec's behaviour rules)
- [ ] Edit mode: open with existing values, show a delete button with a confirmation step
- [ ] The main screen's work days list and the summary now come from real data

### Concepts and hints
- **Keyboard on phones.** `inputmode="decimal"` shows a number pad that includes `.`;
  iPhone's number pad has no `:`. That's why `14.30` and `1430` must parse.
  Don't use `<input type="time">`. Its picker is small and inconsistent.
- **Classes set from JavaScript** must appear as whole strings in `app.js`, because the
  CLI only reads text. `` `text-${kind}` `` is never found; `isError ? 'text-danger' : 'text-primary'` is.
- **Focus on open.** `showModal()` focuses the first focusable element. If that's
  the date input, the phone may pop a picker immediately. Consider making the
  dialog heading focusable (`tabindex="-1"`) and `autofocus` it.
- **Form submission.** Using a `<form>` inside the dialog makes Enter-to-save work.
  Remember `preventDefault()` if you validate yourself.

### Test cases for `parseTime`
Write these as a tiny test (a `tests.html` page that logs pass/fail is enough):

| Input | Expected |
|---|---|
| `14:30` | 870 |
| `14.30` | 870 |
| `1430` | 870 |
| `14` | 840 |
| `9` | 540 |
| `930` | 570 |
| `09:05` | 545 |
| ` 14:30 ` (spaces) | 870 |
| `7:3` | decide: 7:03 or 7:30? Document it |
| `24:00` | null |
| `14:60` | null |
| `abc` | null |
| `` (empty) | null |

### Done when
- [ ] Add a shift by typing only, and another by tapping only
- [ ] Edit a shift, delete a shift (with confirmation)
- [ ] `18:00` → `14:00` is rejected with the right message
- [ ] A second shift on the same date isn't created
- [ ] The list and totals update immediately and survive a reload

---

## Milestone 4: lists, totals, and months

**Goal:** the main screen is fully data-driven, and you can move between months.

### Tasks
- [ ] A single `render()` that rebuilds the screen from state. Call it after every change
- [ ] Month navigation with ‹ ›, and the title from `Intl.DateTimeFormat('he-IL', { month: 'long', year: 'numeric' })`
- [ ] Weekday names from `Intl.DateTimeFormat('he-IL', { weekday: 'long' })`
- [ ] "חזרה לחודש הנוכחי" when not on the current month
- [ ] Totals for the viewed month only
- [ ] Money formatting helper: `₪800`, `₪813.50`, `₪1,250`. One function, used everywhere
- [ ] Hours formatting: `4.5`, `2`, `16.25`
- [ ] Empty states when a month has no data
- [ ] Saving an entry dated in another month switches the view to that month
- [ ] Decide how the new-shift date defaults when you're viewing a past month

### Pitfalls
- Build list rows with `textContent`, not `innerHTML` with user text (an expense
  description could contain `<`).
- `Intl` Hebrew output may contain invisible direction marks. Fine on screen, but
  watch for them if you compare strings.

### Done when
- [ ] Go back three months and forward three: titles and data are correct
- [ ] December → January crosses the year correctly
- [ ] Totals match a hand calculation for a test month

---

## Milestone 5: expenses

**Goal:** add, edit, and delete expenses. Mostly reuses patterns from milestones 3 and 4.

### Decide first
Open question 4 (is the description required?).

### Tasks
- [ ] Expense dialog: date (defaults to today), description, amount (`inputmode="decimal"`)
- [ ] Accept `8`, `5.5`, `5.50`, and `5,50` (comma decimal)
- [ ] Reject empty, zero, negative, and non-numbers with a clear message
- [ ] Edit and delete with confirmation
- [ ] The expenses list and the summary card use real data

### Done when
- [ ] Wage + expenses = total to pay, correct to the agora, across several entries
- [ ] Sums like `₪5.10 + ₪0.20` don't show `₪5.300000000001`

### Review will check
How much code is duplicated between the two dialogs. Some duplication is fine.
Claude will point out only what's worth extracting.

---

## Milestone 6: exporting the summary image

**Goal:** generate a PNG of the month's summary, preview it, and share or download it.

You haven't used canvas before, so this milestone has a warm-up.

### Warm-up (throwaway file, e.g. `scratch/canvas.html`, don't commit it)
1. Create a `<canvas>` 600×400 and get its 2D context.
2. Fill the background white with `fillRect` (a canvas is transparent by default,
   and a transparent PNG looks black in some chat apps).
3. Draw a Hebrew sentence with `fillText`. Try `ctx.direction = 'rtl'` and
   `ctx.textAlign = 'right'`, and draw it at an `x` near the right edge.
4. Draw a number on the left with `textAlign = 'left'`.
5. Draw a filled rectangle behind a line of text (a table row).
6. Call `canvas.toBlob(...)`, make an object URL, and show it in an `<img>`.

You now know everything the real export needs.

### Concepts
- **Canvas has no layout engine.** You place every piece of text at an x/y coordinate
  yourself. Keep a `y` variable and increase it as you draw rows.
- **The height depends on the data.** Compute it before you draw (a canvas is cleared
  when resized). Two approaches: calculate it from the row counts, or run your
  layout code once in a "measure only" mode, then again to draw.
- **Fonts.** `ctx.font = '500 32px system-ui, sans-serif'`. Set it before every
  `fillText` or `measureText` that needs a different style.
- **Text baseline.** `fillText`'s `y` is the baseline by default. `ctx.textBaseline = 'middle'`
  makes centering text in a row easier.
- **Resolution.** Draw at about 1080px wide. It looks sharp on phones and is a normal size for WhatsApp.
- **Readable at phone width.** On a phone, the image is shown about 360px wide, a third of
  its real size, in both the preview and WhatsApp. Size the fonts so they still read well
  at that scale: about **45–50px** for body text in a 1080px canvas, which comes out at about
  15–16px on screen, and larger for the title and the total. Keep it one column, narrow
  and tall. A long month makes a taller image, not smaller text.
- **Long text.** Use `measureText` to truncate long expense descriptions with `…`.
- **Bidi.** Draw values that mix numbers and symbols (`₪813.50`, `14:00-18:30`) with
  `ctx.direction = 'ltr'`, and Hebrew labels with `'rtl'`.

### The preview screen
A small dialog with the image scaled to fit doesn't work: a whole month shrinks to
unreadable text. Make the preview **full-screen** instead:
- **Header:** the title `סיכום החודש` and a `סגירה` button. It doesn't scroll.
- **Middle:** the image at the **full width of the screen** with automatic height. Only this
  area scrolls, vertically, with a finger. No pinch-to-zoom needed.
- **Bottom bar:** `שליחה` and `שמירת התמונה`, fixed, so they're visible at any scroll position.

Approach: make the dialog fill the viewport, lay it out as a flex column (header, scroll area,
button bar), and give only the middle part vertical scrolling. Mind the iPhone safe area
under the bottom bar.

### Sharing
- `navigator.canShare({ files: [file] })` tells you if file sharing works. If not,
  hide the share button and keep download.
- `navigator.share()` must be called **directly from a click handler**. Generate the
  image *before* the click (when the preview opens), not inside the share handler
  after an `await`, or the browser may refuse.
- A user cancelling the share sheet rejects with `AbortError`. That isn't an error to show.
- Use an ASCII file name (`hours-2026-11.png`). Hebrew file names cause problems in some apps.

### Tasks
- [ ] `drawSummary(monthData)` → canvas, following the spec's "Exported image" section
- [ ] Full-screen summary preview: fixed header and button bar, the image at full width in a scrolling middle area
- [ ] Share button (when supported) and download button
- [ ] Empty month: show a message instead of an empty image

### Done when
- [ ] The image matches the spec and the totals on screen
- [ ] Hebrew reads correctly and numbers aren't reversed
- [ ] A month with 25 shifts still fits and looks fine
- [ ] On a 360px-wide phone, the preview's text is readable without zooming, and scrolling
  reaches the totals while the send and save buttons stay visible
- [ ] Share works on a real phone (after milestone 7, or through your network address,
  since `navigator.share` needs HTTPS. Desktop Chrome and Safari on `localhost` work)

---

## Milestone 7: an installable app

**Goal:** a manifest, icons, a service worker, deployment, and installing it on her phone.

### Tasks
- [ ] `manifest.json`: `name`, `short_name` (12 characters or fewer), `lang: "he"`, `dir: "rtl"`,
  `start_url`, `scope`, `display: "standalone"`, `theme_color`, `background_color`, icons
- [ ] Icons: 192×192 and 512×512 PNG, plus a 180×180 `apple-touch-icon`. Keep the
  design inside the central 80% so it survives "maskable" cropping
- [ ] iOS meta tags (`apple-mobile-web-app-title`, etc.) and `theme-color`
- [ ] `sw.js`: cache the app files on `install`, delete old caches on `activate`,
  serve from cache on `fetch`
- [ ] Include `dist/output.css` in the service worker's cache list. Without it the offline
  app opens unstyled
- [ ] Deploy a **minified** `dist/output.css` (`npm run build` before the deploy commit)
- [ ] Register the service worker from `app.js` (feature-detect it)
- [ ] Deploy to GitHub Pages
- [ ] Install it on her phone and on yours

### Concepts
- **Caching strategy.** *Cache-first* is fast and offline-proof, but updates only arrive
  when you change the cache name. *Stale-while-revalidate* serves the cache and updates
  it in the background, so changes appear on the next launch. Pick one deliberately.
- **Updating.** Know what has to change for her phone to get a new version, and
  write it down in `CLAUDE.md` or a README. You'll forget otherwise.
- **Paths.** GitHub Pages serves from `/babysit-hours/`, not `/`. Use relative paths
  (`./src/app.js`) everywhere, including the manifest and the service worker's cache list.
- **A stale `dist/output.css`.** If you deploy without rebuilding, new classes are missing on
  her phone. Check the built file is part of every deploy commit.
- **Upgrading Tailwind** means `npm install` of the new version (which updates the lockfile),
  rebuilding, updating the version in `CLAUDE.md`, and bumping the service worker's cache name.
- **`node_modules` isn't deployed.** It's gitignored, so nothing in the app may load from it.
- **iOS install** is done through Safari → Share → "הוספה למסך הבית". There's no install
  prompt. Plan to show her once.

### Done when
- [ ] DevTools → Application shows the manifest without warnings and the service worker activated
- [ ] Turn on airplane mode, open the installed app: it works
- [ ] Deploy a visible change and confirm it reaches the installed app

---

## Milestone 8: backup, restore, and a final pass

**Goal:** protect her data, then make sure the whole thing holds up in real use.

### Tasks
- [ ] "שמירת קובץ גיבוי": download the stored data as `hours-backup-YYYY-MM-DD.json`
- [ ] "שחזור מקובץ גיבוי": pick a file, validate it, confirm ("זה יחליף את כל הנתונים"), replace
- [ ] Reject a wrong or corrupted file with a clear message, leaving the data untouched
- [ ] Accessibility pass: keyboard only, VoiceOver or TalkBack on the main flows,
  phone text size set to large
- [ ] Hand it to her: watch her add a day, an expense, and send a summary without help.
  Note every hesitation; those are your bugs

### Done when
- [ ] Backup → clear site data → restore brings everything back
- [ ] She completes a month on her own

---

## Ideas for later (not part of v1)

- Mark a month as "sent" and show when
- Copy last week's shifts to this week
- A larger custom calendar instead of the native date picker
- Optional sync between devices
