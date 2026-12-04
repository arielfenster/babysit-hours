# שעות עבודה: product spec

A small web app for one person (an elderly babysitter) to record her monthly
work hours and expenses, see what she's owed, and send a summary image to the
family she works for.

This file records **what** the app does and the decisions already made.
`MILESTONES.md` describes **how to build it**, step by step.

---

## The user

- Elderly, not tech-savvy. Uses it mainly on her phone; a computer should work too.
- Every screen must be readable and usable without help: large text, large tap
  targets, plain words, nothing hidden behind gestures.

## Decisions already made

| Topic | Decision |
|---|---|
| Language | Hebrew only, right-to-left |
| Tone | Neutral wording, no gendered forms. Use "יש ללחוץ" or "שמירה", not "לחצי" |
| Currency | ₪ only |
| Pay | One flat hourly rate, set once in settings |
| Shifts | **One shift per day.** Start and end time. **No overnight shifts** (end must be after start) |
| Time entry | Typing **and** big − / + buttons that step by 30 minutes |
| Default times | New shift opens with **empty** time boxes. No "smart" defaults |
| Wage | Exact, including agorot (₪187.50), never rounded |
| Expenses | Entered manually every time: date, description, amount |
| Storage | On the device only (`localStorage`). No server, no account, no sync |
| Backup | Manual: download a JSON backup file and restore from it |
| Export | A PNG image listing every day (date, times, hours), the expenses, and the totals. Shared through the phone's share sheet, downloaded on desktop |
| Hosting | Free static host with HTTPS (GitHub Pages). Needed for the service worker, not for a backend |
| Styling | Tailwind CSS v4 through the **npm CLI** (version pinned by `package-lock.json`). It builds one minified `dist/output.css` containing only the classes used, which is committed and deployed. No CDN; Node is a build tool only |
| Install | Installable PWA (manifest and service worker), works offline |
| Time display | Plain `14:00-18:30` (inside an LTR-isolated element so it doesn't flip) |

## Still open (decide before the relevant milestone)

1. **Stepper starting point.** When a time box is empty and she presses + or −,
   where does it start? Proposed: **07:00** for start. For end: the start time if
   one is set, otherwise 07:00. *(Milestone 3)*
2. **Date picker.** Native `<input type="date">` with "היום" and "אתמול" shortcut buttons,
   limited to the viewed month (proposed), or a custom large calendar grid. *(Milestone 3)*
3. **Name on the summary.** Should her name, or the family's, appear on the
   exported image? If so, it becomes a setting. *(Milestone 6)*
4. **Expense description.** Required, or can she enter only an amount? *(Milestone 5)*

---

## Screens

### Main screen

From top to bottom:

1. **Header:** month name and year (`נובמבר 2026`) with ‹ › arrows. In RTL the
   "previous month" arrow is on the **right** and points right (›).
   When viewing another month, show a "חזרה לחודש הנוכחי" link.
2. **Summary card:**
   - סה״כ שעות
   - שכר (₪X לשעה)
   - הוצאות
   - **סה״כ לתשלום**, the largest number on the screen
3. **Two big buttons:** `+ יום עבודה` (primary) and `+ הוצאה` (secondary).
4. **Work days list**, sorted by date. Each row is one big tappable element:
   `שלישי 3.11` / `14:00-18:30` / `4.5 שעות`. Tapping opens it for editing.
   If there are none, show a short empty-state sentence.
5. **Expenses list**, sorted by date: description, date, amount. Tapping opens it.
6. **`שליחת סיכום החודש`**: big button in the accent color.
7. **`הגדרות`**: a small link at the bottom.

### Work-day screen (dialog)

- Title: `יום עבודה חדש` or `עריכת יום עבודה`
- **Date**, plus "היום" and "אתמול" shortcut buttons
- **Start time:** `[ − ] [ typing box ] [ + ]`
- **End time:** same
- A live line under the times: `4.5 שעות · ₪225` (only when both times are valid)
- An error line in red, in plain Hebrew
- Buttons: `שמירה` (primary, big), `ביטול`, and `מחיקה` (edit mode only, asks for confirmation)

### Expense screen (dialog)

- Date (defaults to today)
- Description (free text)
- Amount (₪), numeric keyboard
- `שמירה`, `ביטול`, `מחיקה` (edit mode only)

### Settings (dialog)

- Hourly rate (required, greater than 0)
- *(optional, see open question 3)* name for the summary
- Backup: "שמירת קובץ גיבוי" and "שחזור מקובץ גיבוי"
- A short note: the data lives only on this device; save a backup monthly.
- **First launch:** if no rate is set, open settings automatically with a short
  welcome line asking for the rate.

### Summary preview (full-screen)

- Header: `סיכום החודש` and `סגירה`
- The generated image at the full width of the screen. The image area scrolls vertically;
  nothing else does
- A fixed bottom bar, always visible:
  - `שליחה` (share sheet), shown only if the device can share files
  - `שמירת התמונה` (download)

## Exported image

- Title `סיכום שעות עבודה`, month and year (and the name, if decided)
- Table of days: date, time range, hours. Alternate row shading
- Table of expenses: date, description, amount. **Leave it out** when there are none
- Totals box: total hours, hourly rate, wage, expenses, **total to pay** (emphasized)
- About 1080px wide, one column, and as tall as the month needs. Fonts are sized so the text
  stays readable when the image is shown at phone width (about 360px), in the preview and in WhatsApp

## Behaviour rules

- **Autosave.** Every confirmed change is written to storage immediately. No "save all" button.
- **One shift per day.** Choosing a date that already has a shift must not create a
  second one. Either open the existing shift for editing, or block it with a clear message.
- **Validation messages** (examples):
  - `יש לבחור תאריך`
  - `שעת ההתחלה לא ברורה. לדוגמה: 14:00`
  - `שעת הסיום צריכה להיות אחרי שעת ההתחלה`
  - `כבר יש יום עבודה בתאריך הזה`
- **Deleting** always asks for confirmation.
- **Typed times** accept: `14:30`, `14.30`, `1430`, `14`, `9`, `930`. They're shown as `HH:MM` when the box loses focus.
- **Moving between months** never changes data. Saving an entry dated in another month
  shows that month afterwards.

## Accessibility and visual design

- Base font size about 20px. Totals larger
- Tap targets at least 56px high; − / + buttons about 64px
- High contrast (WCAG AA at minimum). Don't rely on color alone
- Words on buttons, not icon-only
- Visible focus outline for keyboard users
- Works from 320px wide up to desktop (content max width about 640px, centered)
- Respect the iPhone safe areas (`env(safe-area-inset-*)`) in the installed app
- Proposed palette: background `#f6f4ef`, primary green `#2f6f5e`, accent terracotta
  `#b8502a` (send button only), danger `#b3261e`. Define these once as Tailwind
  theme variables (`@theme`), not as arbitrary values repeated in classes

## Out of scope

- Multiple babysitters, multiple families, or multiple rates
- Sync between devices, accounts, a server
- Languages other than Hebrew
- Overnight shifts, multiple shifts per day
