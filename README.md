# INM320 — CSS Framework: Purity UI Dashboard

Dashboard page from the Figma file **“INM 320 CSS Framework”** (Purity UI
Dashboard), rebuilt with **Bootstrap 5.3**, **SCSS** and **lite-server**.

- **Course:** INM320
- **Due:** Sunday 22 November 2026
- **Weight:** 25% of the final grade

## The required change

In the original Figma design, **Active Users** comes before **Sales Overview**.
This build **swaps them and makes each 50% of the row**:

| Position | Card | Width |
| --- | --- | --- |
| Left / first | Sales Overview | `col-12 col-xl-6` — 50% at `xl` and up |
| Right / second | Active Users | `col-12 col-xl-6` — 50% at `xl` and up |

On mobile and tablet the two cards stack full-width (`col-12`), then sit
side-by-side at 50% each from the `xl` breakpoint.

## How to run

```bash
npm install
npm run build:css   # compiles scss/custom.scss -> css/custom.css
npm start           # lite-server on http://localhost:3000
```

Then open **http://localhost:3000** in a browser.

> `npm run build` is the same as `npm run build:css`.
> Re-run `npm run build:css` after any change to `scss/custom.scss`.

## File structure

```
inm320-dashboard/
├── index.html            # Dashboard page (semantic HTML, Bootstrap utilities)
├── scss/
│   └── custom.scss       # SCSS source of truth: Bootstrap variable overrides + custom styles
├── css/
│   └── custom.css        # Compiled CSS (generated — do not edit by hand)
├── js/
│   └── dashboard.js      # Chart.js charts, live project search, New Project form + toast
├── bs-config.json        # lite-server config (port 3000, serves project root)
├── package.json          # Bootstrap 5.3, Bootstrap Icons, lite-server, sass
└── README.md
```

`node_modules/` is git-ignored and is not part of the submission — run
`npm install` to restore it.

## What is on the page

- **Sidebar** — Purity UI Dashboard logo, Dashboard (active) / Tables /
  Billing / RTL, then Account Pages: Profile / Sign In / Sign Up.
  Fixed on desktop (`lg` and up); a Bootstrap **offcanvas** below `lg`.
- **Header** — “Pages / Dashboard” breadcrumb, “Dashboard” title, search
  pill, Sign In button, settings, and a bell **dropdown** with 3 notifications.
- **Stat cards** — Today's Money $53,000 (+55%), Today's Users 2,300 (+5%),
  New Clients +3,052 (−14%), Total Sales $173,000 (+8%).
- **Sales Overview** (left, 50%) — two-line Chart.js chart, Jan–Dec, Y 0–500,
  teal line/area peaking ~470 in June, dipping in July, ~430 in Nov–Dec,
  with a dark-navy line below it. “(+5) more in 2021”.
- **Active Users** (right, 50%) — dark navy panel with a white bar chart,
  “(+23) than last week”, plus Users 32,984 / Clicks 2.42m / Sales 2,400$ /
  Items 320, each with a thin teal progress bar.
- **Projects** — 6 rows (Chakra Soft UI Version $14,000, 60%; Add Progress
  Track $3,000, 10%; Fix Platform Errors, Not set, 100%; Launch our Mobile
  App $32,000, 100%; Add the New Pricing Page $400, 25%; Redesign New
  Online Shop $7,600, 40%), with company icons, overlapping member avatars
  and teal completion bars. The header search filters this table live.
- **Orders Overview** — 6-item vertical timeline, 22 Dec → 18 Dec.
- **New Project** — a Bootstrap **modal** with a working **form** (project
  name, company, budget, status, completion slider). Submitting adds the
  row to the Projects table, closes the modal and shows a Bootstrap
  **toast** (“Project added”).

## Marking checklist

| Requirement | How it is met |
| --- | --- |
| Consistent code style | Semantic HTML, section comments, Bootstrap utility classes, one SCSS source of truth |
| Bootstrap CSS framework | Bootstrap 5.3 via npm (`node_modules/bootstrap`), Bootstrap Icons, grid / cards / table / modal / toast / dropdown / offcanvas |
| Modified default Bootstrap design | `$primary: #4FD1C5`, `$dark: #171E37`, `$body-bg: #F8F9FA`, Inter/system font, ~16px card radius and soft card shadow in `scss/custom.scss` |
| Mobile-first responsive | Stat cards `col-12 col-sm-6 col-xl-3`; charts stack then 50/50 at `xl`; sidebar → offcanvas below `lg`; table in `.table-responsive` |
| CSS precompiler | SCSS (`scss/custom.scss`) overriding Bootstrap variables before importing Bootstrap SCSS, compiled with `npm run build:css` |
| Advanced Bootstrap components | Modal + form (New Project), toast, dropdown (notifications), offcanvas (mobile sidebar) |
| lite-server | `lite-server` dev server, `npm start`, `bs-config.json`, port 3000 |
| Remote repo (optional) | Not created here — to add one: `git init`, `git add .`, `git commit -m "INM320 dashboard"`, create an empty repo on GitHub, then `git remote add origin <url>` and `git push -u origin main` |

## Notes / deviations

- **Chart.js is loaded from a CDN** (`cdn.jsdelivr.net`, v4.4.1) for the two
  charts only; Bootstrap, Bootstrap Icons and lite-server are all local
  npm packages. An internet connection is needed for the charts to render.
- The Figma file could not be read pixel-for-pixel without a Figma account,
  so colours, text and values follow the brief supplied with the assignment
  (teal `#4FD1C5`, dark panel `#171E37`, page `#F8F9FA`).
- Member avatars use initials in coloured circles (the Figma photos were
  not available as assets); company icons use the same dark rounded-square
  style with initials.
- A minimal muted footer line was added under the rows — the design has no
  footer — to close the page.
