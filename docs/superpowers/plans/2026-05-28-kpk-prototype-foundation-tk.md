# KPK Prototype Foundation + TK Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver clickable static-HTML prototype covering shared auth/hub + all 17 Sistem Tempahan Kenderaan (TK) screens, ready for Playwright screenshot capture into the Lampiran T2 PDF.

**Architecture:** Pure static HTML/CSS/JS, no build step. Shared app shell (topbar + side-rail + slide-over) is JS-injected by `app.js` based on `<body data-page data-role>` attributes — each page file owns only its unique content markup. Sample data lives in `assets/data.js` and is rendered inline at page load. Verification per task: open in browser, console clean, grep guards (no em-dashes, no company markers).

**Tech Stack:** HTML5, CSS3 (custom properties, flex/grid), vanilla ES6, Inter (self-hosted woff2), Heroicons sprite.

**Spec:** [2026-05-28-kpk-prototype-foundation-tk-design.md](../specs/2026-05-28-kpk-prototype-foundation-tk-design.md)

---

## Task 1: Scaffold directories, README, git init

**Files:**
- Create: `README.md`
- Create: `.gitignore`
- Create: `source/`, `source/assets/`, `source/tk/`, `screenshots/desktop/`, `screenshots/mobile/`

- [ ] **Step 1: Create directories**

Run from project root `kpk-sistemdalaman/`:
```bash
mkdir -p source/assets source/tk screenshots/desktop screenshots/mobile docs/superpowers/specs docs/superpowers/plans
```
Expected: directories exist, no errors.

- [ ] **Step 2: Write README**

Create `README.md` with:
```markdown
# KPK Sistem Dalaman — Prototype (Lampiran T2)

Static HTML prototype for KPK SH 05/2026 tender. Covers Sistem Tempahan Kenderaan (TK) + shared auth/hub. PS and ALP systems are separate passes.

## Run locally

Any static server works. Examples:

```bash
# Python 3
python -m http.server 8080 --directory source

# Node
npx serve source -l 8080
```

Open http://localhost:8080/login.html

## Structure

- `source/` — prototype HTML, CSS, JS
- `screenshots/` — Playwright output (generated)
- `sources/` — PRD reference
- `docs/superpowers/` — design specs and implementation plans

## Constraints

- No em-dashes (PRD §35.2)
- No company identity markers (PRD §35.1)
- Malay UI, Inter font, navy `#0a1e5c` + orange `#ff6b1a` palette
```

- [ ] **Step 3: Write .gitignore**

Create `.gitignore`:
```
.DS_Store
Thumbs.db
node_modules/
.tmp/
*.log
```

- [ ] **Step 4: git init and first commit**

```bash
git init
git add .gitignore README.md docs/ sources/
git commit -m "chore: scaffold prototype structure"
```
Expected: commit succeeds.

---

## Task 2: Design tokens (`assets/tokens.css`)

**Files:**
- Create: `source/assets/tokens.css`

- [ ] **Step 1: Write tokens.css**

Create `source/assets/tokens.css`:
```css
/* KPK design tokens — PRD §9, §10, §12 */
:root {
  /* Primary */
  --c-navy:        #0a1e5c;
  --c-brightblue:  #1e4fd6;
  --c-orange:      #ff6b1a;
  --c-bluepale:    #c7d7ff;
  --c-bluebg:      #e8efff;
  --c-orangepale:  #ffcea6;
  --c-orangebg:    #fff2e8;

  /* Neutrals */
  --n-900: #0f172a;
  --n-700: #334155;
  --n-500: #64748b;
  --n-300: #cbd5e1;
  --n-200: #e2e8f0;
  --n-100: #f1f5f9;
  --n-50:  #f8fafc;
  --n-0:   #ffffff;

  /* Status */
  --s-success: #15803d;
  --s-success-bg: #dcfce7;
  --s-warning: #b45309;
  --s-warning-bg: #fef3c7;
  --s-danger:  #b91c1c;
  --s-danger-bg: #fee2e2;
  --s-info:    #1e4fd6;
  --s-info-bg: #e8efff;

  /* Tiered (vehicle class, archive age) */
  --t-1: #0a1e5c;
  --t-2: #1e4fd6;
  --t-3: #6b8aff;
  --t-4: #c7d7ff;

  /* Spacing */
  --sp-1:4px;  --sp-2:8px;  --sp-3:12px; --sp-4:16px;
  --sp-6:24px; --sp-8:32px; --sp-12:48px; --sp-16:64px;

  /* Radius */
  --r-sm:4px; --r-md:8px; --r-lg:12px; --r-full:9999px;

  /* Elevation */
  --e-sm: 0 1px 2px rgba(10,30,92,0.06);
  --e-md: 0 4px 12px rgba(10,30,92,0.08);
  --e-lg: 0 12px 32px rgba(10,30,92,0.12);

  /* Type */
  --f-sans: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --fs-12:12px; --fs-13:13px; --fs-14:14px; --fs-16:16px;
  --fs-18:18px; --fs-22:22px; --fs-28:28px; --fs-36:36px;
  --lh-tight:1.2; --lh-normal:1.5;

  /* Layout */
  --side-rail-w: 240px;
  --side-rail-collapsed: 56px;
  --topbar-h: 56px;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; font-family: var(--f-sans); font-size: var(--fs-14); color: var(--n-900); background: var(--n-50); }
a { color: var(--c-brightblue); text-decoration: none; }
a:hover { text-decoration: underline; }
button { font-family: inherit; cursor: pointer; }
table { font-variant-numeric: tabular-nums; border-collapse: collapse; width: 100%; }
input, select, textarea { font-family: inherit; font-size: var(--fs-14); }
img { max-width: 100%; display: block; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
```

- [ ] **Step 2: Sanity check (visual)**

Create temp `source/_token-check.html`:
```html
<!doctype html><html lang="ms"><head><meta charset="utf-8"><link rel="stylesheet" href="assets/tokens.css"></head>
<body style="padding:24px"><h1 style="color:var(--c-navy)">Navy</h1><h1 style="color:var(--c-orange)">Orange</h1></body></html>
```
Open in browser. Expected: navy and orange headings render. Delete file after.

- [ ] **Step 3: Commit**
```bash
git add source/assets/tokens.css
git commit -m "feat(prototype): add design tokens"
```

---

## Task 3: Components CSS — buttons, inputs, chips (`assets/components.css` part 1)

**Files:**
- Create: `source/assets/components.css`

- [ ] **Step 1: Write components.css with button + input + chip + form helpers**

Create `source/assets/components.css`:
```css
/* Buttons */
.btn { display: inline-flex; align-items: center; gap: 8px; padding: 0 var(--sp-4); height: 40px; border-radius: var(--r-md); font-size: var(--fs-14); font-weight: 500; border: 1px solid transparent; transition: background .15s, transform .05s; white-space: nowrap; }
.btn:active { transform: translateY(1px); }
.btn-primary { background: var(--c-orange); color: var(--n-0); }
.btn-primary:hover { background: #e55a10; }
.btn-secondary { background: var(--c-brightblue); color: var(--n-0); }
.btn-secondary:hover { background: #1740b8; }
.btn-ghost { background: transparent; color: var(--c-navy); border-color: var(--n-300); }
.btn-ghost:hover { background: var(--n-100); }
.btn-danger { background: var(--s-danger); color: var(--n-0); }
.btn-danger:hover { background: #991616; }
.btn-sm { height: 32px; font-size: var(--fs-13); padding: 0 var(--sp-3); }
.btn-lg { height: 48px; font-size: var(--fs-16); padding: 0 var(--sp-6); }
.btn[disabled] { opacity: .5; cursor: not-allowed; }
.btn .icon { width: 16px; height: 16px; flex: none; }

/* Inputs */
.field { display: flex; flex-direction: column; gap: var(--sp-1); }
.field label { font-size: var(--fs-13); font-weight: 500; color: var(--n-700); }
.field label .req { color: var(--s-danger); margin-left: 2px; }
.field .help { font-size: var(--fs-12); color: var(--n-500); }
.field .err { font-size: var(--fs-12); color: var(--s-danger); }
.input, .select, .textarea {
  width: 100%; height: 40px; padding: 0 var(--sp-3);
  background: var(--n-0); color: var(--n-900);
  border: 1px solid var(--n-300); border-radius: var(--r-md);
  font-size: var(--fs-14);
}
.textarea { height: auto; min-height: 96px; padding: var(--sp-3); resize: vertical; }
.input:focus, .select:focus, .textarea:focus { outline: 2px solid var(--c-brightblue); outline-offset: -1px; border-color: var(--c-brightblue); }
.field.has-error .input, .field.has-error .select, .field.has-error .textarea { border-color: var(--s-danger); }
.input-group { display: flex; gap: var(--sp-2); }
.input-group .input { flex: 1; }

/* Status chips — PRD §13.3 */
.chip { display: inline-flex; align-items: center; gap: 6px; padding: 2px var(--sp-3); height: 24px; border-radius: var(--r-full); font-size: var(--fs-12); font-weight: 500; line-height: 1; }
.chip-draf      { background: var(--n-100);      color: var(--n-700); }
.chip-baharu    { background: var(--c-bluepale); color: var(--c-navy); }
.chip-menunggu  { background: var(--c-orangepale); color: var(--s-warning); }
.chip-diluluskan{ background: var(--s-success-bg); color: var(--s-success); }
.chip-perjalanan{ background: var(--s-success-bg); color: var(--s-success); }
.chip-selesai   { background: var(--c-bluebg);   color: var(--c-navy); }
.chip-ditolak   { background: var(--s-danger-bg); color: var(--s-danger); }
.chip-dibatalkan{ background: var(--s-danger-bg); color: var(--s-danger); }
.chip .dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }

/* Tier chip (vehicle class) */
.tier { display:inline-block; padding: 2px var(--sp-2); border-radius: var(--r-sm); font-size: var(--fs-12); color: var(--n-0); }
.tier-1 { background: var(--t-1); }
.tier-2 { background: var(--t-2); }
.tier-3 { background: var(--t-3); }
.tier-4 { background: var(--t-4); color: var(--c-navy); }
```

- [ ] **Step 2: Sanity check**

Create temp `source/_comp-check.html`:
```html
<!doctype html><html lang="ms"><head><meta charset="utf-8">
<link rel="stylesheet" href="assets/tokens.css"><link rel="stylesheet" href="assets/components.css"></head>
<body style="padding:24px;display:flex;gap:12px;flex-wrap:wrap">
<button class="btn btn-primary">Hantar</button>
<button class="btn btn-secondary">Simpan Draf</button>
<button class="btn btn-ghost">Batal</button>
<button class="btn btn-danger">Tolak</button>
<span class="chip chip-baharu"><span class="dot"></span>Baharu</span>
<span class="chip chip-menunggu"><span class="dot"></span>Menunggu Kelulusan</span>
<span class="chip chip-diluluskan"><span class="dot"></span>Diluluskan</span>
<span class="chip chip-ditolak"><span class="dot"></span>Ditolak</span>
<div class="field"><label>Email <span class="req">*</span></label><input class="input" type="email" placeholder="nama@kpk.gov.my"></div>
</body></html>
```
Open. Expected: 4 buttons, 4 chips, 1 input. Colors per spec §5.2. Delete temp file.

- [ ] **Step 3: Commit**
```bash
git add source/assets/components.css
git commit -m "feat(prototype): add base components (buttons, inputs, chips)"
```

---

## Task 4: Components CSS — tables, cards, modals, toast (`components.css` part 2)

**Files:**
- Modify: `source/assets/components.css` (append)

- [ ] **Step 1: Append to components.css**

Append to `source/assets/components.css`:
```css
/* Cards */
.card { background: var(--n-0); border: 1px solid var(--n-200); border-radius: var(--r-md); box-shadow: var(--e-sm); }
.card-pad { padding: var(--sp-6); }
.card-head { padding: var(--sp-4) var(--sp-6); border-bottom: 1px solid var(--n-200); display:flex; align-items:center; justify-content:space-between; }
.card-head h3 { font-size: var(--fs-16); font-weight: 600; color: var(--c-navy); }
.card-body { padding: var(--sp-6); }
.card-foot { padding: var(--sp-4) var(--sp-6); border-top: 1px solid var(--n-200); display:flex; justify-content:flex-end; gap: var(--sp-3); }

/* KPI metric card */
.kpi { display:flex; flex-direction:column; gap: var(--sp-2); padding: var(--sp-6); background: var(--n-0); border:1px solid var(--n-200); border-radius: var(--r-md); }
.kpi .label { font-size: var(--fs-13); color: var(--n-500); }
.kpi .value { font-size: var(--fs-28); font-weight: 700; color: var(--c-navy); }
.kpi .delta { font-size: var(--fs-12); color: var(--s-success); }
.kpi .delta.neg { color: var(--s-danger); }

/* Tables — PRD §13.4 */
.table-wrap { background: var(--n-0); border: 1px solid var(--n-200); border-radius: var(--r-md); overflow: hidden; }
.table { font-size: var(--fs-14); }
.table thead th { text-align:left; padding: var(--sp-3) var(--sp-4); background: var(--n-50); color: var(--n-700); font-weight: 600; font-size: var(--fs-13); border-bottom: 1px solid var(--n-200); }
.table tbody td { padding: var(--sp-3) var(--sp-4); border-bottom: 1px solid var(--n-100); color: var(--n-900); }
.table tbody tr:hover { background: var(--n-50); }
.table tbody tr:last-child td { border-bottom: 0; }
.table .sort { cursor: pointer; }
.table .sort::after { content: " ⇅"; color: var(--n-300); }
.table-empty { padding: var(--sp-12); text-align: center; color: var(--n-500); }
.table-foot { display:flex; justify-content:space-between; align-items:center; padding: var(--sp-3) var(--sp-4); border-top: 1px solid var(--n-100); font-size: var(--fs-13); color: var(--n-500); }

/* Tab strip */
.tabs { display:flex; gap: var(--sp-1); border-bottom: 1px solid var(--n-200); margin-bottom: var(--sp-6); }
.tabs button { background: transparent; border: 0; padding: var(--sp-3) var(--sp-4); font-size: var(--fs-14); color: var(--n-500); border-bottom: 2px solid transparent; margin-bottom: -1px; }
.tabs button.active { color: var(--c-navy); border-bottom-color: var(--c-orange); font-weight: 600; }

/* Modal — PRD §13.6 */
.modal-backdrop { position: fixed; inset: 0; background: rgba(10,30,92,0.5); display:none; align-items:center; justify-content:center; z-index: 100; padding: var(--sp-4); }
.modal-backdrop.open { display: flex; }
.modal { background: var(--n-0); border-radius: var(--r-lg); box-shadow: var(--e-lg); width: 100%; max-width: 480px; max-height: 90vh; overflow:auto; }
.modal-md { max-width: 640px; }
.modal-lg { max-width: 960px; }

/* Toast */
.toast-wrap { position: fixed; top: var(--sp-6); right: var(--sp-6); display:flex; flex-direction:column; gap: var(--sp-2); z-index: 200; }
.toast { background: var(--n-0); border-left: 4px solid var(--s-info); border-radius: var(--r-md); box-shadow: var(--e-md); padding: var(--sp-3) var(--sp-4); min-width: 280px; max-width: 360px; font-size: var(--fs-14); }
.toast.success { border-left-color: var(--s-success); }
.toast.error   { border-left-color: var(--s-danger); }

/* Banner */
.banner { padding: var(--sp-3) var(--sp-4); border-radius: var(--r-md); font-size: var(--fs-13); display:flex; gap: var(--sp-2); align-items:flex-start; }
.banner-info    { background: var(--c-bluebg);    color: var(--c-navy); }
.banner-warning { background: var(--c-orangebg);  color: var(--s-warning); }
.banner-danger  { background: var(--s-danger-bg); color: var(--s-danger); }

/* Avatar */
.avatar { width:32px; height:32px; border-radius:50%; background: var(--c-bluepale); color: var(--c-navy); display:inline-flex; align-items:center; justify-content:center; font-size: var(--fs-13); font-weight:600; }
```

- [ ] **Step 2: Visual sanity (extend `_comp-check.html` mentally — open after writing Task 5)**

Skip standalone check here; verified end-to-end in Task 5.

- [ ] **Step 3: Commit**
```bash
git add source/assets/components.css
git commit -m "feat(prototype): add tables, cards, modals, toasts"
```

---

## Task 5: App shell CSS (`assets/app.css`)

**Files:**
- Create: `source/assets/app.css`

- [ ] **Step 1: Write app.css**

Create `source/assets/app.css`:
```css
/* App shell layout */
.shell { display: grid; grid-template-columns: var(--side-rail-w) 1fr; grid-template-rows: var(--topbar-h) 1fr; grid-template-areas: "sidebar topbar" "sidebar main"; min-height: 100vh; }
.shell.collapsed { grid-template-columns: var(--side-rail-collapsed) 1fr; }

/* Topbar */
.topbar { grid-area: topbar; background: var(--n-0); border-bottom: 1px solid var(--n-200); display:flex; align-items:center; gap: var(--sp-4); padding: 0 var(--sp-6); position: sticky; top: 0; z-index: 10; }
.topbar .crumbs { font-size: var(--fs-13); color: var(--n-500); flex: 1; display:flex; gap: 6px; align-items:center; }
.topbar .crumbs .sep { color: var(--n-300); }
.topbar .crumbs .last { color: var(--c-navy); font-weight: 500; }
.topbar .search { flex: 0 0 320px; position: relative; }
.topbar .search input { width:100%; height: 36px; padding: 0 var(--sp-3) 0 36px; border: 1px solid var(--n-200); border-radius: var(--r-md); background: var(--n-50); font-size: var(--fs-13); }
.topbar .search .kbd { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); font-size: var(--fs-12); color: var(--n-500); background: var(--n-100); padding: 2px 6px; border-radius: var(--r-sm); }
.topbar .actions { display:flex; align-items:center; gap: var(--sp-3); }
.topbar .role-switch { position: relative; }
.topbar .role-switch select { background: var(--n-50); border: 1px solid var(--n-200); height: 32px; padding: 0 var(--sp-3); border-radius: var(--r-md); font-size: var(--fs-13); }
.topbar .bell { position: relative; width: 36px; height: 36px; display:inline-flex; align-items:center; justify-content:center; border-radius: var(--r-md); background: transparent; border: 0; color: var(--n-700); }
.topbar .bell:hover { background: var(--n-100); }
.topbar .bell .badge { position: absolute; top: 4px; right: 4px; background: var(--c-orange); color: var(--n-0); font-size: 10px; font-weight: 700; border-radius: var(--r-full); min-width: 16px; height: 16px; padding: 0 4px; display:inline-flex; align-items:center; justify-content:center; }

/* Side-rail */
.sidebar { grid-area: sidebar; background: var(--c-navy); color: rgba(255,255,255,0.85); display:flex; flex-direction:column; }
.sidebar .brand { padding: var(--sp-4) var(--sp-4); display:flex; align-items:center; gap: var(--sp-3); border-bottom: 1px solid rgba(255,255,255,0.08); }
.sidebar .brand .crest { width: 32px; height: 32px; background: var(--c-orange); color: var(--n-0); border-radius: var(--r-sm); display:inline-flex; align-items:center; justify-content:center; font-weight:700; font-size: var(--fs-14); }
.sidebar .brand .name { font-size: var(--fs-14); font-weight:600; color: var(--n-0); line-height: 1.2; }
.sidebar .brand .name small { display:block; font-weight: 400; font-size: var(--fs-12); color: rgba(255,255,255,0.6); }
.sidebar nav { padding: var(--sp-4) var(--sp-2); flex: 1; overflow-y: auto; }
.sidebar nav a { display:flex; align-items:center; gap: var(--sp-3); padding: var(--sp-3); border-radius: var(--r-md); color: rgba(255,255,255,0.85); font-size: var(--fs-14); border-left: 3px solid transparent; }
.sidebar nav a:hover { background: rgba(255,255,255,0.06); text-decoration: none; }
.sidebar nav a.active { background: rgba(255,255,255,0.08); border-left-color: var(--c-orange); color: var(--n-0); font-weight: 500; }
.sidebar nav a .icon { width: 18px; height: 18px; flex: none; }
.sidebar nav a .badge { margin-left: auto; background: var(--c-orange); color: var(--n-0); font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: var(--r-full); }
.sidebar .sys-switch { padding: var(--sp-3) var(--sp-4); border-top: 1px solid rgba(255,255,255,0.08); }
.sidebar .sys-switch select { width:100%; background: rgba(255,255,255,0.06); color: var(--n-0); border: 1px solid rgba(255,255,255,0.12); height: 36px; padding: 0 var(--sp-3); border-radius: var(--r-md); font-size: var(--fs-13); }

/* Main */
.main { grid-area: main; padding: var(--sp-8); overflow-x: hidden; }
.page-head { display:flex; align-items:flex-start; justify-content:space-between; gap: var(--sp-4); margin-bottom: var(--sp-8); }
.page-head h1 { font-size: var(--fs-28); font-weight: 700; color: var(--c-navy); line-height: 1.2; }
.page-head .sub { font-size: var(--fs-14); color: var(--n-500); margin-top: var(--sp-1); }
.page-head .actions { display:flex; gap: var(--sp-3); flex: none; }

/* Slide-over — PRD §13.9, TK-15 */
.slideover { position: fixed; top: 0; right: -440px; width: 400px; max-width: 100%; height: 100vh; background: var(--n-0); box-shadow: var(--e-lg); transition: right .2s ease-out; z-index: 90; display:flex; flex-direction:column; }
.slideover.open { right: 0; }
.slideover .head { padding: var(--sp-4) var(--sp-6); border-bottom: 1px solid var(--n-200); display:flex; align-items:center; justify-content:space-between; }
.slideover .head h3 { font-size: var(--fs-16); font-weight: 600; color: var(--c-navy); }
.slideover .body { flex: 1; overflow-y: auto; padding: var(--sp-4); }
.slideover .group { padding: var(--sp-3) 0; }
.slideover .group .group-title { font-size: var(--fs-12); font-weight:600; color: var(--n-500); text-transform: uppercase; letter-spacing: .04em; padding: 0 var(--sp-3) var(--sp-2); }
.slideover .notif { display:flex; gap: var(--sp-3); padding: var(--sp-3); border-radius: var(--r-md); }
.slideover .notif:hover { background: var(--n-50); }
.slideover .notif.unread { background: var(--c-bluebg); }
.slideover .notif .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--c-orange); margin-top: 6px; flex: none; }
.slideover .notif p { font-size: var(--fs-13); color: var(--n-900); }
.slideover .notif time { font-size: var(--fs-12); color: var(--n-500); }
.slideover-backdrop { position: fixed; inset: 0; background: rgba(10,30,92,0.3); display:none; z-index: 89; }
.slideover-backdrop.open { display: block; }

/* Login split layout */
.split { display: grid; grid-template-columns: 42% 58%; min-height: 100vh; }
.split .panel-left { background: linear-gradient(160deg, var(--c-navy), #061540); color: var(--n-0); padding: var(--sp-12); display:flex; flex-direction:column; justify-content:space-between; }
.split .panel-left .crest { width: 48px; height: 48px; background: var(--c-orange); color: var(--n-0); border-radius: var(--r-md); display:inline-flex; align-items:center; justify-content:center; font-weight: 700; font-size: var(--fs-22); }
.split .panel-left h1 { font-size: var(--fs-36); font-weight: 700; margin-top: var(--sp-12); line-height: var(--lh-tight); }
.split .panel-left .tagline { font-size: var(--fs-16); color: rgba(255,255,255,0.7); margin-top: var(--sp-3); max-width: 380px; }
.split .panel-left ul { list-style: none; margin-top: var(--sp-8); display:flex; flex-direction:column; gap: var(--sp-3); }
.split .panel-left ul li { font-size: var(--fs-14); color: rgba(255,255,255,0.8); padding-left: var(--sp-4); position: relative; }
.split .panel-left ul li::before { content:"›"; position:absolute; left:0; color: var(--c-orange); }
.split .panel-left footer { font-size: var(--fs-12); color: rgba(255,255,255,0.5); }
.split .panel-right { background: var(--n-50); display:flex; align-items:center; justify-content:center; padding: var(--sp-12); }
.split .login-card { width: 100%; max-width: 420px; background: var(--n-0); border-radius: var(--r-lg); box-shadow: var(--e-md); padding: var(--sp-8); }
.split .login-card h2 { font-size: var(--fs-22); font-weight: 600; color: var(--c-navy); }
.split .login-card .sub { font-size: var(--fs-13); color: var(--n-500); margin-top: var(--sp-1); }
.split .login-card form { display:flex; flex-direction:column; gap: var(--sp-4); margin-top: var(--sp-6); }
.split .login-card .row { display:flex; justify-content:space-between; align-items:center; font-size: var(--fs-13); }
.split .login-card .row label { display:flex; align-items:center; gap: var(--sp-2); color: var(--n-700); }
.split .login-card .lang-toggle { position: absolute; top: var(--sp-6); right: var(--sp-6); font-size: var(--fs-13); color: var(--n-500); }
.split .login-card .lang-toggle button { background:transparent; border:0; color: inherit; padding: 4px 8px; }
.split .login-card .lang-toggle button.active { color: var(--c-navy); font-weight: 600; }

/* OTP boxes (MFA) */
.otp { display:flex; gap: var(--sp-2); justify-content:center; }
.otp input { width: 48px; height: 56px; text-align:center; font-size: var(--fs-22); font-weight: 600; border: 1px solid var(--n-300); border-radius: var(--r-md); }
.otp input:focus { outline: 2px solid var(--c-brightblue); outline-offset: -1px; border-color: var(--c-brightblue); }

/* SSO hub tiles */
.hub-grid { display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--sp-6); }
.hub-tile { background: var(--n-0); border: 1px solid var(--n-200); border-radius: var(--r-lg); padding: var(--sp-6); display:flex; flex-direction:column; gap: var(--sp-3); min-height: 200px; transition: box-shadow .15s, transform .05s; }
.hub-tile.active { cursor:pointer; }
.hub-tile.active:hover { box-shadow: var(--e-md); transform: translateY(-2px); }
.hub-tile.disabled { opacity: .55; }
.hub-tile .icon-box { width: 48px; height: 48px; background: var(--c-bluebg); color: var(--c-navy); border-radius: var(--r-md); display:inline-flex; align-items:center; justify-content:center; font-size: 24px; }
.hub-tile h3 { font-size: var(--fs-18); font-weight: 600; color: var(--c-navy); }
.hub-tile p { font-size: var(--fs-13); color: var(--n-500); flex: 1; }
.hub-tile .stub { font-size: var(--fs-12); color: var(--c-orange); font-weight: 600; text-transform: uppercase; letter-spacing: .04em; }

/* Mobile responsive */
@media (max-width: 1023px) {
  .shell { grid-template-columns: var(--side-rail-collapsed) 1fr; }
  .sidebar .brand .name, .sidebar nav a span.label, .sidebar .sys-switch { display: none; }
  .sidebar nav a { justify-content: center; padding: var(--sp-3) 0; }
  .topbar .search { display: none; }
}
@media (max-width: 767px) {
  .shell { grid-template-columns: 1fr; grid-template-areas: "topbar" "main"; }
  .sidebar { display: none; position: fixed; top: 0; left: 0; width: 280px; height: 100vh; z-index: 95; grid-area: unset; }
  .sidebar .brand .name, .sidebar nav a span.label, .sidebar .sys-switch { display: revert; }
  .sidebar nav a { justify-content: flex-start; padding: var(--sp-3); }
  .sidebar.open { display: flex; }
  .sidebar-backdrop { display: none; position: fixed; inset: 0; background: rgba(10,30,92,0.4); z-index: 94; }
  .sidebar-backdrop.open { display: block; }
  .main { padding: var(--sp-4); }
  .page-head { flex-direction: column; }
  .split { grid-template-columns: 1fr; }
  .split .panel-left { display: none; }
  .split .panel-right { padding: var(--sp-6); }
  .table-wrap { overflow-x: auto; }
}
```

- [ ] **Step 2: Commit**
```bash
git add source/assets/app.css
git commit -m "feat(prototype): add app shell and login layout CSS"
```

---

## Task 6: App shell JS (`assets/app.js`)

**Files:**
- Create: `source/assets/app.js`

- [ ] **Step 1: Write app.js**

Create `source/assets/app.js`:
```js
/* KPK prototype shell renderer + interactions.
   Reads <body data-page="tk-02" data-role="pemohon" data-title="..." data-sub="..."> 
   and injects topbar + side-rail + slide-over notification. */

(function () {
  const NAV = {
    pemohon: [
      { id: 'tk-02', href: 'tk-02-dashboard-pemohon.html', label: 'Dashboard', icon: '◫' },
      { id: 'tk-04', href: 'tk-04-borang-tempahan.html', label: 'Tempah Baharu', icon: '+' },
      { id: 'tk-05', href: 'tk-05-senarai-tempahan.html', label: 'Tempahan Saya', icon: '≡' },
    ],
    pengurus: [
      { id: 'tk-03', href: 'tk-03-dashboard-pengurus.html', label: 'Dashboard', icon: '◫' },
      { id: 'tk-08', href: 'tk-08-kelulusan-inbox.html', label: 'Kelulusan', icon: '✓', badge: 4 },
      { id: 'tk-07', href: 'tk-07-kalendar.html', label: 'Kalendar', icon: '▦' },
      { id: 'tk-09', href: 'tk-09-pengurusan-kenderaan.html', label: 'Kenderaan', icon: '⛟' },
      { id: 'tk-11', href: 'tk-11-penugasan-pemandu.html', label: 'Penugasan Pemandu', icon: '◐' },
      { id: 'tk-13', href: 'tk-13-laporan.html', label: 'Laporan', icon: '▥' },
      { id: 'tk-14', href: 'tk-14-pengguna-peranan.html', label: 'Pengguna & Peranan', icon: '◉' },
    ],
    pemandu: [
      { id: 'tk-12', href: 'tk-12-tugasan-pemandu.html', label: 'Tugasan Saya', icon: '≡' },
    ],
  };

  const PERSONAS = {
    pemohon:  { name: 'Azman bin Ibrahim',   initials: 'AI', sub: 'Pemohon' },
    pengurus: { name: 'Mariam binti Sallehuddin', initials: 'MS', sub: 'Pengurus Sistem' },
    pemandu:  { name: 'Halim bin Saidin',    initials: 'HS', sub: 'Pemandu' },
  };

  function el(html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function renderShell() {
    const body = document.body;
    const page = body.dataset.page;
    const role = body.dataset.role || 'pemohon';
    const title = body.dataset.title || '';
    const sub = body.dataset.sub || '';

    if (!page) return; // login/mfa/hub pages opt out

    const nav = NAV[role] || [];
    const persona = PERSONAS[role];

    const shell = el(`
      <div class="shell">
        <aside class="sidebar">
          <div class="brand">
            <span class="crest">KPK</span>
            <div class="name">Sistem Tempahan Kenderaan<small>Bahagian Pengurusan Maklumat</small></div>
          </div>
          <nav>
            ${nav.map(n => `
              <a href="${n.href}" class="${n.id === page ? 'active' : ''}">
                <span class="icon" aria-hidden="true">${n.icon}</span>
                <span class="label">${n.label}</span>
                ${n.badge ? `<span class="badge">${n.badge}</span>` : ''}
              </a>`).join('')}
          </nav>
          <div class="sys-switch">
            <select onchange="if(this.value==='hub') location.href='index.html';">
              <option value="tk" selected>Sistem Tempahan Kenderaan</option>
              <option disabled>Sistem Pergerakan Surat (Akan Datang)</option>
              <option disabled>Sistem Ahli Lembaga Pengarah (Akan Datang)</option>
              <option value="hub">Hab Sistem</option>
            </select>
          </div>
        </aside>
        <header class="topbar">
          <div class="crumbs"><a href="index.html">Hab</a><span class="sep">›</span><span>TK</span><span class="sep">›</span><span class="last">${title}</span></div>
          <div class="search"><input placeholder="Cari..."/><span class="kbd">Ctrl+K</span></div>
          <div class="actions">
            <div class="role-switch">
              <select onchange="window.__setRole(this.value)">
                <option value="pemohon"  ${role==='pemohon' ?'selected':''}>Demo: Pemohon</option>
                <option value="pengurus" ${role==='pengurus'?'selected':''}>Demo: Pengurus</option>
                <option value="pemandu"  ${role==='pemandu' ?'selected':''}>Demo: Pemandu</option>
              </select>
            </div>
            <button class="bell" aria-label="Notifikasi" onclick="window.__openNotif()">
              🔔<span class="badge">3</span>
            </button>
            <div class="avatar" title="${persona.name}">${persona.initials}</div>
          </div>
        </header>
        <main class="main">
          <div class="page-head">
            <div><h1>${title}</h1><div class="sub">${sub}</div></div>
            <div class="actions" id="page-actions"></div>
          </div>
          <div id="page-body"></div>
        </main>
      </div>
    `);

    // Move existing body contents into #page-body
    const bodyContent = document.createElement('div');
    while (body.firstChild) bodyContent.appendChild(body.firstChild);
    body.appendChild(shell);
    const pageBody = shell.querySelector('#page-body');
    while (bodyContent.firstChild) pageBody.appendChild(bodyContent.firstChild);

    // Hoist any [data-page-action] elements into the page-actions slot
    pageBody.querySelectorAll('[data-page-action]').forEach(node => {
      shell.querySelector('#page-actions').appendChild(node);
    });

    // Append slide-over
    body.appendChild(buildNotif());
    body.appendChild(el('<div class="slideover-backdrop" onclick="window.__closeNotif()"></div>'));
    body.appendChild(el('<div class="toast-wrap" id="toast-wrap"></div>'));
  }

  function buildNotif() {
    return el(`
      <aside class="slideover" id="notif-pane">
        <div class="head"><h3>Pusat Notifikasi</h3><button class="btn btn-ghost btn-sm" onclick="window.__closeNotif()">Tutup</button></div>
        <div class="body">
          <div class="group">
            <div class="group-title">Hari Ini</div>
            <div class="notif unread"><span class="dot"></span><div><p>Tempahan #TK2026-0042 menunggu kelulusan anda.</p><time>10 minit lalu</time></div></div>
            <div class="notif unread"><span class="dot"></span><div><p>Kenderaan WPK 4521 K perlu servis dalam 7 hari.</p><time>1 jam lalu</time></div></div>
          </div>
          <div class="group">
            <div class="group-title">Minggu Ini</div>
            <div class="notif"><span class="dot" style="background:var(--n-300)"></span><div><p>Laporan bulanan utiliti kenderaan tersedia.</p><time>2 hari lalu</time></div></div>
          </div>
        </div>
      </aside>
    `);
  }

  window.__openNotif = function () {
    document.getElementById('notif-pane').classList.add('open');
    document.querySelector('.slideover-backdrop').classList.add('open');
  };
  window.__closeNotif = function () {
    document.getElementById('notif-pane').classList.remove('open');
    document.querySelector('.slideover-backdrop').classList.remove('open');
  };
  window.__setRole = function (role) {
    const map = { pemohon: 'tk-02-dashboard-pemohon.html', pengurus: 'tk-03-dashboard-pengurus.html', pemandu: 'tk-12-tugasan-pemandu.html' };
    location.href = map[role];
  };
  window.__toast = function (msg, kind = 'success') {
    const w = document.getElementById('toast-wrap');
    const t = el(`<div class="toast ${kind}">${msg}</div>`);
    w.appendChild(t);
    setTimeout(() => t.remove(), 4000);
  };
  window.__openModal = function (id) { document.getElementById(id).classList.add('open'); };
  window.__closeModal = function (id) { document.getElementById(id).classList.remove('open'); };

  // Tab strip helper
  document.addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]');
    if (tab) {
      const group = tab.closest('[data-tab-group]');
      group.querySelectorAll('[data-tab]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      group.parentElement.querySelectorAll('[data-tab-panel]').forEach(p => p.style.display = (p.dataset.tabPanel === target ? '' : 'none'));
    }
  });

  document.addEventListener('DOMContentLoaded', renderShell);
})();
```

- [ ] **Step 2: Commit**
```bash
git add source/assets/app.js
git commit -m "feat(prototype): add shell renderer and interaction helpers"
```

---

## Task 7: Sample data (`assets/data.js`)

**Files:**
- Create: `source/assets/data.js`

- [ ] **Step 1: Write data.js**

Create `source/assets/data.js`:
```js
/* Sample data — PRD §15.5, §28. No real KPK staff. No em-dashes. */
window.DATA = {
  vehicles: [
    { plate: 'WPK 4521 K', jenis: 'Sedan', model: 'Toyota Vios', kelas: 1, status: 'Tersedia', service: '2026-03-12' },
    { plate: 'WPK 4522 K', jenis: 'Sedan', model: 'Honda Civic', kelas: 1, status: 'Dalam Tempahan', service: '2026-01-20' },
    { plate: 'WPK 7710 K', jenis: 'MPV',   model: 'Toyota Innova', kelas: 2, status: 'Tersedia', service: '2026-04-02' },
    { plate: 'WPK 7711 K', jenis: 'MPV',   model: 'Toyota Innova', kelas: 2, status: 'Tersedia', service: '2026-02-18' },
    { plate: 'WPK 8830 K', jenis: 'Van',   model: 'Toyota Hiace', kelas: 3, status: 'Servis', service: '2026-05-20' },
    { plate: 'WPK 8831 K', jenis: 'Van',   model: 'Toyota Hiace', kelas: 3, status: 'Tersedia', service: '2026-04-15' },
    { plate: 'WPK 9920 K', jenis: '4WD',   model: 'Toyota Hilux', kelas: 4, status: 'Tersedia', service: '2026-03-30' },
    { plate: 'WPK 9921 K', jenis: '4WD',   model: 'Mitsubishi Triton', kelas: 4, status: 'Dalam Tempahan', service: '2026-04-25' },
  ],
  drivers: [
    { id: 'D001', name: 'Halim bin Saidin', license: 'D, E', status: 'Bertugas' },
    { id: 'D002', name: 'Rosli bin Karim', license: 'D', status: 'Tersedia' },
    { id: 'D003', name: 'Faiz bin Othman', license: 'D, E', status: 'Tersedia' },
    { id: 'D004', name: 'Suhaila binti Razak', license: 'D', status: 'Cuti' },
  ],
  users: [
    { id: 'U001', name: 'Azman bin Ibrahim',  bahagian: 'BPM',  peranan: 'Pemohon',         email: 'azman@kpk.gov.my' },
    { id: 'U002', name: 'Mariam binti Sallehuddin', bahagian: 'BPM',  peranan: 'Pengurus Sistem', email: 'mariam@kpk.gov.my' },
    { id: 'U003', name: 'Halim bin Saidin',   bahagian: 'BPM',  peranan: 'Pemandu',          email: 'halim@kpk.gov.my' },
    { id: 'U004', name: 'Aisyah binti Yusoff', bahagian: 'BKPP', peranan: 'Pemohon',         email: 'aisyah@kpk.gov.my' },
    { id: 'U005', name: 'Lim Wei Chong',      bahagian: 'PSM',  peranan: 'Pemohon',         email: 'limwc@kpk.gov.my' },
    { id: 'U006', name: 'Suhaila binti Razak', bahagian: 'BPM', peranan: 'Pemandu',          email: 'suhaila@kpk.gov.my' },
  ],
  bookings: [
    { id: 'TK2026-0042', pemohon: 'Azman bin Ibrahim',  destinasi: 'KLIA Terminal 1', tarikh: '2026-05-29', masa: '08:00', kenderaan: 'WPK 4521 K', status: 'menunggu' },
    { id: 'TK2026-0041', pemohon: 'Aisyah binti Yusoff', destinasi: 'Putrajaya, MOF',  tarikh: '2026-05-28', masa: '09:30', kenderaan: 'WPK 7710 K', status: 'diluluskan' },
    { id: 'TK2026-0040', pemohon: 'Lim Wei Chong',      destinasi: 'Cyberjaya MDEC',   tarikh: '2026-05-27', masa: '14:00', kenderaan: 'WPK 8831 K', status: 'perjalanan' },
    { id: 'TK2026-0039', pemohon: 'Azman bin Ibrahim',  destinasi: 'Shah Alam UiTM',  tarikh: '2026-05-26', masa: '10:00', kenderaan: 'WPK 4522 K', status: 'selesai' },
    { id: 'TK2026-0038', pemohon: 'Mariam binti Sallehuddin', destinasi: 'Putrajaya, KPK HQ', tarikh: '2026-05-25', masa: '13:00', kenderaan: 'WPK 9920 K', status: 'selesai' },
    { id: 'TK2026-0037', pemohon: 'Aisyah binti Yusoff', destinasi: 'Subang Airport', tarikh: '2026-05-24', masa: '07:00', kenderaan: 'WPK 7711 K', status: 'selesai' },
    { id: 'TK2026-0036', pemohon: 'Lim Wei Chong',      destinasi: 'Klang Port',     tarikh: '2026-05-23', masa: '08:30', kenderaan: 'WPK 9921 K', status: 'ditolak' },
    { id: 'TK2026-0035', pemohon: 'Azman bin Ibrahim',  destinasi: 'Bangi UKM',      tarikh: '2026-05-22', masa: '09:00', kenderaan: '-',           status: 'draf' },
    { id: 'TK2026-0034', pemohon: 'Azman bin Ibrahim',  destinasi: 'Senai Airport',  tarikh: '2026-05-30', masa: '06:00', kenderaan: 'WPK 7710 K', status: 'menunggu' },
    { id: 'TK2026-0033', pemohon: 'Mariam binti Sallehuddin', destinasi: 'Putrajaya, MOA', tarikh: '2026-06-02', masa: '14:30', kenderaan: 'WPK 4521 K', status: 'menunggu' },
    { id: 'TK2026-0032', pemohon: 'Aisyah binti Yusoff', destinasi: 'KLIA Terminal 2', tarikh: '2026-06-05', masa: '11:00', kenderaan: 'WPK 7711 K', status: 'diluluskan' },
    { id: 'TK2026-0031', pemohon: 'Lim Wei Chong',      destinasi: 'Genting Highlands', tarikh: '2026-06-08', masa: '08:00', kenderaan: 'WPK 9920 K', status: 'menunggu' },
  ],
  chipFor(status) {
    return {
      draf:        ['chip-draf', 'Draf'],
      menunggu:    ['chip-menunggu', 'Menunggu Kelulusan'],
      diluluskan:  ['chip-diluluskan', 'Diluluskan'],
      perjalanan:  ['chip-perjalanan', 'Dalam Perjalanan'],
      selesai:     ['chip-selesai', 'Selesai'],
      ditolak:     ['chip-ditolak', 'Ditolak'],
      dibatalkan:  ['chip-dibatalkan', 'Dibatalkan'],
    }[status];
  }
};
```

- [ ] **Step 2: Em-dash guard**

Run:
```bash
grep -P "—" source/assets/data.js && echo FAIL || echo OK
```
Expected: `OK`. If FAIL, replace `—` with `-`.

- [ ] **Step 3: Commit**
```bash
git add source/assets/data.js
git commit -m "feat(prototype): add sample vehicle/user/booking data"
```

---

## Task 8: Login page (`login.html`)

**Files:**
- Create: `source/login.html`

- [ ] **Step 1: Write login.html**

Create `source/login.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Log Masuk · KPK Sistem Dalaman</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/tokens.css">
  <link rel="stylesheet" href="assets/components.css">
  <link rel="stylesheet" href="assets/app.css">
</head>
<body>
  <div class="split">
    <aside class="panel-left">
      <div>
        <span class="crest">KPK</span>
        <h1>Sistem Dalaman Kementerian Perladangan dan Komoditi</h1>
        <p class="tagline">Platform tunggal untuk pengurusan tempahan kenderaan, pergerakan surat, dan Ahli Lembaga Pengarah.</p>
        <ul>
          <li>Aliran kerja kelulusan yang piawai</li>
          <li>Audit penuh dan rekod arkib 4 tahun</li>
          <li>Notifikasi serentak melalui e-mel, WhatsApp dan SMS</li>
        </ul>
      </div>
      <footer>© Kerajaan Malaysia · Versi Prototaip</footer>
    </aside>
    <section class="panel-right" style="position:relative">
      <div class="lang-toggle"><button class="active">MS</button><button>EN</button></div>
      <div class="login-card">
        <h2>Log Masuk</h2>
        <div class="sub">Sila masukkan kredensial rasmi anda.</div>
        <form onsubmit="event.preventDefault(); location.href='mfa.html';">
          <div class="field">
            <label>E-mel Rasmi <span class="req">*</span></label>
            <input class="input" type="email" value="azman@kpk.gov.my" required>
          </div>
          <div class="field">
            <label>Kata Laluan <span class="req">*</span></label>
            <input class="input" type="password" value="prototaip2026" required>
          </div>
          <div class="row">
            <label><input type="checkbox"> Ingat saya</label>
            <a href="#">Lupa kata laluan?</a>
          </div>
          <button class="btn btn-primary btn-lg" type="submit">Log Masuk</button>
          <div class="banner banner-info" style="font-size:12px">
            Akaun dilindungi oleh pengesahan dua faktor (MFA).
          </div>
        </form>
      </div>
    </section>
  </div>
</body>
</html>
```

- [ ] **Step 2: Render check**

Start server: `python -m http.server 8080 --directory source` (background). Open http://localhost:8080/login.html in browser. Expected: split layout, navy gradient left, white card right, no console errors.

- [ ] **Step 3: Em-dash guard**
```bash
grep -P "—" source/login.html && echo FAIL || echo OK
```
Expected: `OK`.

- [ ] **Step 4: Commit**
```bash
git add source/login.html
git commit -m "feat(prototype): add login page with split layout"
```

---

## Task 9: MFA page (`mfa.html`)

**Files:**
- Create: `source/mfa.html`

- [ ] **Step 1: Write mfa.html**

Create `source/mfa.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pengesahan Dua Faktor · KPK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/tokens.css">
  <link rel="stylesheet" href="assets/components.css">
  <link rel="stylesheet" href="assets/app.css">
</head>
<body>
  <div class="split">
    <aside class="panel-left">
      <div>
        <span class="crest">KPK</span>
        <h1>Pengesahan Dua Faktor</h1>
        <p class="tagline">Lapisan keselamatan tambahan untuk melindungi data dan transaksi rasmi anda.</p>
      </div>
      <footer>© Kerajaan Malaysia · Versi Prototaip</footer>
    </aside>
    <section class="panel-right">
      <div class="login-card" style="text-align:center">
        <h2>Masukkan Kod Pengesahan</h2>
        <div class="sub">Kami telah menghantar kod 6-digit ke nombor +60 1• ••••• 23</div>
        <form onsubmit="event.preventDefault(); location.href='index.html';" style="margin-top:24px">
          <div class="otp" id="otp">
            <input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric">
            <input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric">
          </div>
          <div style="font-size:13px; color:var(--n-500); margin-top:16px">
            Kod tamat dalam <strong id="cnt" style="color:var(--c-navy)">00:30</strong>
          </div>
          <button class="btn btn-primary btn-lg" style="width:100%; margin-top:24px" type="submit">Sahkan</button>
          <div style="font-size:13px; margin-top:16px">
            Tidak terima kod? <a href="#">Hantar Semula</a> · <a href="#">Gunakan Kod Pemulihan</a>
          </div>
        </form>
      </div>
    </section>
  </div>
  <script>
    // OTP auto-advance
    const boxes = document.querySelectorAll('#otp input');
    boxes.forEach((b, i) => {
      b.addEventListener('input', () => { if (b.value && boxes[i+1]) boxes[i+1].focus(); });
      b.addEventListener('keydown', e => { if (e.key === 'Backspace' && !b.value && boxes[i-1]) boxes[i-1].focus(); });
    });
    // Countdown
    let s = 30; const cnt = document.getElementById('cnt');
    setInterval(() => { if (s>0) s--; const m = String(Math.floor(s/60)).padStart(2,'0'); const ss = String(s%60).padStart(2,'0'); cnt.textContent = `${m}:${ss}`; }, 1000);
  </script>
</body>
</html>
```

- [ ] **Step 2: Render check**

Open http://localhost:8080/mfa.html. Expected: 6 OTP boxes auto-advance on typing, countdown ticks.

- [ ] **Step 3: Commit**
```bash
git add source/mfa.html
git commit -m "feat(prototype): add MFA OTP page"
```

---

## Task 10: SSO hub (`index.html`)

**Files:**
- Create: `source/index.html`

- [ ] **Step 1: Write index.html**

Create `source/index.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hab Sistem · KPK Sistem Dalaman</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/tokens.css">
  <link rel="stylesheet" href="assets/components.css">
  <link rel="stylesheet" href="assets/app.css">
</head>
<body style="background:var(--n-50)">
  <div style="max-width:1200px; margin: 0 auto; padding: 48px 32px;">
    <header style="display:flex; justify-content:space-between; align-items:center; margin-bottom:48px">
      <div style="display:flex; align-items:center; gap:12px">
        <span class="crest" style="width:40px;height:40px;background:var(--c-orange);color:#fff;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;font-weight:700">KPK</span>
        <div>
          <div style="font-size:14px;color:var(--n-500)">Hab Sistem Dalaman</div>
          <div style="font-size:18px;font-weight:600;color:var(--c-navy)">Kementerian Perladangan dan Komoditi</div>
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:12px">
        <span style="font-size:13px;color:var(--n-500)">Azman bin Ibrahim · BPM</span>
        <div class="avatar">AI</div>
        <a href="login.html" class="btn btn-ghost btn-sm">Log Keluar</a>
      </div>
    </header>

    <div class="card card-pad" style="margin-bottom:32px; background:linear-gradient(135deg,var(--c-bluebg),var(--n-0))">
      <h2 style="font-size:22px;color:var(--c-navy);font-weight:700">Selamat datang, Azman.</h2>
      <p style="color:var(--n-500); margin-top:4px">Anda mempunyai <strong style="color:var(--c-orange)">3 tindakan tertangguh</strong> di Sistem Tempahan Kenderaan.</p>
    </div>

    <h3 style="font-size:14px;font-weight:600;color:var(--n-500);text-transform:uppercase;letter-spacing:.04em;margin-bottom:16px">Sistem Tersedia</h3>
    <div class="hub-grid">
      <a class="hub-tile active" href="tk-02-dashboard-pemohon.html" style="text-decoration:none;color:inherit">
        <div class="icon-box">⛟</div>
        <h3>Sistem Tempahan Kenderaan</h3>
        <p>Permohonan, kelulusan, dan penugasan tempahan kenderaan rasmi.</p>
        <div style="font-size:12px;color:var(--c-brightblue);font-weight:600">Buka Sistem →</div>
      </a>
      <div class="hub-tile disabled">
        <div class="icon-box">✉</div>
        <h3>Sistem Pergerakan Surat</h3>
        <p>Pendaftaran, edaran, dan jejak audit surat masuk dan keluar.</p>
        <div class="stub">Akan Datang</div>
      </div>
      <div class="hub-tile disabled">
        <div class="icon-box">◉</div>
        <h3>Sistem Ahli Lembaga Pengarah</h3>
        <p>Pengurusan template jawatan, profil calon, dan kitaran lantikan.</p>
        <div class="stub">Akan Datang</div>
      </div>
    </div>

    <h3 style="font-size:14px;font-weight:600;color:var(--n-500);text-transform:uppercase;letter-spacing:.04em;margin:48px 0 16px">Aktiviti Terkini</h3>
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th>Bila</th><th>Sistem</th><th>Aktiviti</th></tr></thead>
        <tbody>
          <tr><td>10 min lalu</td><td>TK</td><td>Tempahan #TK2026-0042 dihantar untuk kelulusan.</td></tr>
          <tr><td>1 jam lalu</td><td>TK</td><td>Tempahan #TK2026-0041 telah diluluskan.</td></tr>
          <tr><td>Semalam</td><td>TK</td><td>Tempahan #TK2026-0039 ditandakan Selesai.</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</body>
</html>
```

- [ ] **Step 2: Render check**

Open http://localhost:8080/index.html. Expected: 3 tiles (TK live, 2 disabled), greeting card, recent activity table.

- [ ] **Step 3: Commit**
```bash
git add source/index.html
git commit -m "feat(prototype): add SSO hub with system tiles"
```

---

## Task 11: TK-02 Dashboard Pemohon

**Files:**
- Create: `source/tk/tk-02-dashboard-pemohon.html`

- [ ] **Step 1: Write tk-02 page**

Create `source/tk/tk-02-dashboard-pemohon.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dashboard · Sistem Tempahan Kenderaan</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/data.js" defer></script>
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-02" data-role="pemohon" data-title="Dashboard" data-sub="Ringkasan tempahan kenderaan anda">
  <a class="btn btn-primary" href="tk-04-borang-tempahan.html" data-page-action>+ Tempah Sekarang</a>

  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-bottom:32px">
    <div class="kpi"><div class="label">Tempahan Aktif</div><div class="value">2</div><div class="delta">+1 minggu ini</div></div>
    <div class="kpi"><div class="label">Menunggu Kelulusan</div><div class="value">1</div><div class="delta">Diserahkan semalam</div></div>
    <div class="kpi"><div class="label">Selesai Bulan Ini</div><div class="value">3</div><div class="delta">Sasaran 5</div></div>
    <div class="kpi"><div class="label">Draf Tersimpan</div><div class="value">1</div><div class="delta neg">Tindakan diperlukan</div></div>
  </div>

  <div class="card">
    <div class="card-head"><h3>Tempahan Terkini</h3><a href="tk-05-senarai-tempahan.html" style="font-size:13px">Lihat Semua →</a></div>
    <div class="table-wrap" style="border:0;border-radius:0">
      <table class="table" id="recent"></table>
    </div>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const mine = window.DATA.bookings.filter(b => b.pemohon === 'Azman bin Ibrahim').slice(0, 5);
      const t = document.getElementById('recent');
      t.innerHTML = `
        <thead><tr><th>ID</th><th>Tarikh</th><th>Destinasi</th><th>Kenderaan</th><th>Status</th><th></th></tr></thead>
        <tbody>${mine.map(b => {
          const [cls, lbl] = window.DATA.chipFor(b.status);
          return `<tr>
            <td><strong>${b.id}</strong></td>
            <td>${b.tarikh} ${b.masa}</td>
            <td>${b.destinasi}</td>
            <td>${b.kenderaan}</td>
            <td><span class="chip ${cls}"><span class="dot"></span>${lbl}</span></td>
            <td><a href="tk-06-detail-tempahan.html">Lihat</a></td>
          </tr>`;
        }).join('')}</tbody>`;
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Render check + em-dash guard**

Open http://localhost:8080/tk/tk-02-dashboard-pemohon.html. Expected: 4 KPI cards, recent bookings table populated from data.js, sidebar shows Pemohon nav, "Tempah Sekarang" button top-right.

```bash
grep -P "—" source/tk/tk-02-dashboard-pemohon.html && echo FAIL || echo OK
```

- [ ] **Step 3: Commit**
```bash
git add source/tk/tk-02-dashboard-pemohon.html
git commit -m "feat(prototype): add TK-02 Pemohon dashboard"
```

---

## Task 12: TK-03 Dashboard Pengurus

**Files:**
- Create: `source/tk/tk-03-dashboard-pengurus.html`

- [ ] **Step 1: Write tk-03 page**

Create `source/tk/tk-03-dashboard-pengurus.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dashboard Pengurus · Sistem Tempahan Kenderaan</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/data.js" defer></script>
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-03" data-role="pengurus" data-title="Dashboard Pengurus" data-sub="Operasi tempahan kenderaan ministry-wide">

  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin-bottom:32px">
    <div class="kpi"><div class="label">Permohonan Baharu</div><div class="value">4</div><div class="delta">Hari ini</div></div>
    <div class="kpi"><div class="label">Pending Kelulusan</div><div class="value">7</div><div class="delta neg">2 melebihi SLA</div></div>
    <div class="kpi"><div class="label">Kenderaan Keluar</div><div class="value">3</div><div class="delta">Daripada 8</div></div>
    <div class="kpi"><div class="label">Kenderaan Tersedia</div><div class="value">5</div><div class="delta">63% utiliti</div></div>
  </div>

  <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:24px">
    <div class="card">
      <div class="card-head"><h3>Permohonan Menunggu Kelulusan</h3><a href="tk-08-kelulusan-inbox.html" style="font-size:13px">Buka Inbox →</a></div>
      <div class="table-wrap" style="border:0;border-radius:0">
        <table class="table" id="pending"></table>
      </div>
    </div>
    <div class="card card-pad">
      <h3 style="font-size:16px;font-weight:600;color:var(--c-navy);margin-bottom:16px">Utiliti Kenderaan</h3>
      <svg viewBox="0 0 320 180" style="width:100%;height:auto">
        <g font-family="Inter" font-size="11" fill="#64748b">
          <text x="0" y="14">Sedan</text><rect x="80" y="4" width="140" height="14" fill="#1e4fd6"/><text x="226" y="14" fill="#0a1e5c">70%</text>
          <text x="0" y="44">MPV</text><rect x="80" y="34" width="170" height="14" fill="#1e4fd6"/><text x="256" y="44" fill="#0a1e5c">85%</text>
          <text x="0" y="74">Van</text><rect x="80" y="64" width="90" height="14" fill="#1e4fd6"/><text x="176" y="74" fill="#0a1e5c">45%</text>
          <text x="0" y="104">4WD</text><rect x="80" y="94" width="110" height="14" fill="#1e4fd6"/><text x="196" y="104" fill="#0a1e5c">55%</text>
        </g>
        <text x="0" y="160" font-family="Inter" font-size="11" fill="#64748b">Purata 14 hari · Sasaran 75%</text>
      </svg>
    </div>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const pend = window.DATA.bookings.filter(b => b.status === 'menunggu').slice(0, 5);
      document.getElementById('pending').innerHTML = `
        <thead><tr><th>ID</th><th>Pemohon</th><th>Tarikh</th><th>Destinasi</th><th></th></tr></thead>
        <tbody>${pend.map(b => `<tr>
          <td><strong>${b.id}</strong></td>
          <td>${b.pemohon}</td>
          <td>${b.tarikh} ${b.masa}</td>
          <td>${b.destinasi}</td>
          <td><a href="tk-08-kelulusan-inbox.html">Semak</a></td>
        </tr>`).join('')}</tbody>`;
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Render check**

Open `tk-03-dashboard-pengurus.html`. Expected: 4 KPI, pending table, static SVG utility bar chart, role-switcher shows "Pengurus", sidebar shows 7 Pengurus items including Kelulusan with `4` badge.

- [ ] **Step 3: Commit**
```bash
git add source/tk/tk-03-dashboard-pengurus.html
git commit -m "feat(prototype): add TK-03 Pengurus dashboard"
```

---

## Task 13: TK-04 Borang Tempahan Baharu

**Files:**
- Create: `source/tk/tk-04-borang-tempahan.html`

- [ ] **Step 1: Write tk-04**

Create `source/tk/tk-04-borang-tempahan.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Borang Tempahan Baharu · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/data.js" defer></script>
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-04" data-role="pemohon" data-title="Borang Tempahan Baharu" data-sub="Lengkapkan butiran perjalanan dan pilih kenderaan">

  <form onsubmit="event.preventDefault(); window.__toast('Tempahan #TK2026-0043 telah dihantar untuk kelulusan.'); setTimeout(()=>location.href='tk-05-senarai-tempahan.html',900);" style="max-width:880px">

    <div class="card" style="margin-bottom:16px">
      <div class="card-head"><h3>1. Maklumat Pemohon</h3></div>
      <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="field"><label>Nama Penuh</label><input class="input" value="Azman bin Ibrahim" readonly></div>
        <div class="field"><label>No. Pekerja</label><input class="input" value="KPK001234" readonly></div>
        <div class="field"><label>Bahagian</label><input class="input" value="Bahagian Pengurusan Maklumat" readonly></div>
        <div class="field"><label>No. Telefon</label><input class="input" value="012-345 6789"></div>
      </div>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div class="card-head"><h3>2. Butiran Perjalanan</h3></div>
      <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="field"><label>Tarikh Mula <span class="req">*</span></label><input class="input" type="date" value="2026-05-30" required></div>
        <div class="field"><label>Masa Mula <span class="req">*</span></label><input class="input" type="time" value="08:00" required></div>
        <div class="field"><label>Tarikh Tamat <span class="req">*</span></label><input class="input" type="date" value="2026-05-30" required></div>
        <div class="field"><label>Masa Tamat <span class="req">*</span></label><input class="input" type="time" value="17:00" required></div>
        <div class="field" style="grid-column:1/-1"><label>Destinasi <span class="req">*</span></label><input class="input" placeholder="contoh: KLIA Terminal 1" value="KLIA Terminal 1" required></div>
        <div class="field" style="grid-column:1/-1"><label>Tujuan Perjalanan <span class="req">*</span></label><textarea class="textarea" required>Menghadiri mesyuarat penyelarasan dengan agensi penerbangan.</textarea></div>
      </div>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div class="card-head"><h3>3. Pilihan Kenderaan</h3></div>
      <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="field">
          <label>Jenis Kenderaan <span class="req">*</span></label>
          <select class="select" required>
            <option>Sedan</option><option>MPV</option><option>Van</option><option>4WD</option>
          </select>
        </div>
        <div class="field">
          <label>Kenderaan Tersedia <span class="req">*</span></label>
          <select class="select" id="kend"></select>
          <span class="help">Hanya kenderaan tersedia pada tarikh dipilih dipaparkan.</span>
        </div>
        <div class="field"><label>Jumlah Penumpang</label><input class="input" type="number" min="1" value="2"></div>
        <div class="field"><label>Pemandu Diperlukan</label><select class="select"><option>Ya</option><option>Tidak (saya pandu sendiri)</option></select></div>
      </div>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div class="card-head"><h3>4. Lampiran (Pilihan)</h3></div>
      <div class="card-body">
        <div class="field"><label>Surat Sokongan / Jemputan</label><input class="input" type="file"></div>
      </div>
    </div>

    <div style="position:sticky;bottom:0;background:var(--n-50);border-top:1px solid var(--n-200);padding:16px 0;margin-top:24px;display:flex;justify-content:flex-end;gap:12px">
      <button type="button" class="btn btn-ghost">Batal</button>
      <button type="button" class="btn btn-secondary">Simpan Draf</button>
      <button type="submit" class="btn btn-primary">Hantar untuk Kelulusan</button>
    </div>
  </form>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const sel = document.getElementById('kend');
      sel.innerHTML = window.DATA.vehicles.filter(v => v.status === 'Tersedia').map(v => `<option>${v.plate} · ${v.model}</option>`).join('');
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Render check**

Open. Expected: 4 sectioned form cards, sticky footer bar with 3 buttons, dropdown of available vehicles populated. Hitting "Hantar" toasts + redirects to TK-05.

- [ ] **Step 3: Commit**
```bash
git add source/tk/tk-04-borang-tempahan.html
git commit -m "feat(prototype): add TK-04 new booking form"
```

---

## Task 14: TK-05 Senarai Tempahan Saya

**Files:**
- Create: `source/tk/tk-05-senarai-tempahan.html`

- [ ] **Step 1: Write tk-05**

Create `source/tk/tk-05-senarai-tempahan.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tempahan Saya · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/data.js" defer></script>
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-05" data-role="pemohon" data-title="Tempahan Saya" data-sub="Semua tempahan yang anda buat">
  <a class="btn btn-primary" href="tk-04-borang-tempahan.html" data-page-action>+ Tempah Baharu</a>

  <div style="display:flex;gap:12px;margin-bottom:16px;flex-wrap:wrap">
    <div style="flex:1; min-width:240px"><input class="input" placeholder="Cari ID, destinasi, kenderaan..."></div>
    <input class="input" type="date" style="flex:0 0 160px" value="2026-05-01">
    <input class="input" type="date" style="flex:0 0 160px" value="2026-06-30">
    <button class="btn btn-ghost">Tapis</button>
  </div>

  <div class="tabs" data-tab-group>
    <button data-tab="semua" class="active">Semua (8)</button>
    <button data-tab="aktif">Aktif (3)</button>
    <button data-tab="selesai">Selesai (3)</button>
    <button data-tab="draf">Draf (1)</button>
    <button data-tab="ditolak">Ditolak (1)</button>
  </div>

  <div class="table-wrap">
    <table class="table" id="tbl"></table>
    <div class="table-foot"><span>Menunjukkan 8 daripada 8 rekod</span><span>‹ 1 ›</span></div>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const mine = window.DATA.bookings.filter(b => b.pemohon === 'Azman bin Ibrahim');
      document.getElementById('tbl').innerHTML = `
        <thead><tr><th class="sort">ID</th><th class="sort">Tarikh</th><th>Destinasi</th><th>Kenderaan</th><th>Status</th><th></th></tr></thead>
        <tbody>${mine.map(b => {
          const [cls, lbl] = window.DATA.chipFor(b.status);
          return `<tr>
            <td><strong>${b.id}</strong></td>
            <td>${b.tarikh} ${b.masa}</td>
            <td>${b.destinasi}</td>
            <td>${b.kenderaan}</td>
            <td><span class="chip ${cls}"><span class="dot"></span>${lbl}</span></td>
            <td><a href="tk-06-detail-tempahan.html">Lihat</a></td>
          </tr>`;
        }).join('')}</tbody>`;
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

Open. Expected: filter bar, 5 tabs (Semua active), table 8 rows with status chips.
```bash
git add source/tk/tk-05-senarai-tempahan.html
git commit -m "feat(prototype): add TK-05 my bookings list"
```

---

## Task 15: TK-06 Detail Tempahan

**Files:**
- Create: `source/tk/tk-06-detail-tempahan.html`

- [ ] **Step 1: Write tk-06**

Create `source/tk/tk-06-detail-tempahan.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Detail Tempahan · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-05" data-role="pemohon" data-title="Tempahan #TK2026-0042" data-sub="Menunggu kelulusan Pengurus Sistem">
  <div data-page-action style="display:flex;gap:8px">
    <button class="btn btn-ghost">Cetak</button>
    <button class="btn btn-danger">Batalkan Tempahan</button>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:24px">
    <div class="card card-pad">
      <h3 style="font-size:14px;font-weight:600;color:var(--n-500);text-transform:uppercase;letter-spacing:.04em;margin-bottom:24px">Aliran Kelulusan</h3>
      <ol style="list-style:none;display:flex;flex-direction:column;gap:24px">
        <li style="display:flex;gap:12px"><div style="width:32px;height:32px;border-radius:50%;background:var(--s-success);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;flex:none">1</div><div><div style="font-weight:600;color:var(--c-navy)">Tempahan Dihantar</div><div style="font-size:13px;color:var(--n-500)">Azman bin Ibrahim · 28 Mei 2026, 09:42</div></div></li>
        <li style="display:flex;gap:12px"><div style="width:32px;height:32px;border-radius:50%;background:var(--c-orange);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;flex:none">2</div><div><div style="font-weight:600;color:var(--c-navy)">Menunggu Kelulusan</div><div style="font-size:13px;color:var(--n-500)">Mariam binti Sallehuddin · sedang menyemak</div></div></li>
        <li style="display:flex;gap:12px;opacity:.5"><div style="width:32px;height:32px;border-radius:50%;background:var(--n-200);color:var(--n-500);display:flex;align-items:center;justify-content:center;font-weight:700;flex:none">3</div><div><div style="font-weight:600">Penugasan Pemandu</div><div style="font-size:13px;color:var(--n-500)">Selepas kelulusan</div></div></li>
        <li style="display:flex;gap:12px;opacity:.5"><div style="width:32px;height:32px;border-radius:50%;background:var(--n-200);color:var(--n-500);display:flex;align-items:center;justify-content:center;font-weight:700;flex:none">4</div><div><div style="font-weight:600">Perjalanan</div><div style="font-size:13px;color:var(--n-500)">Pemandu mengesahkan mula</div></div></li>
        <li style="display:flex;gap:12px;opacity:.5"><div style="width:32px;height:32px;border-radius:50%;background:var(--n-200);color:var(--n-500);display:flex;align-items:center;justify-content:center;font-weight:700;flex:none">5</div><div><div style="font-weight:600">Selesai</div><div style="font-size:13px;color:var(--n-500)">Log perjalanan ditutup</div></div></li>
      </ol>
    </div>

    <div>
      <div class="card" style="margin-bottom:16px">
        <div class="card-head"><h3>Butiran Tempahan</h3><span class="chip chip-menunggu"><span class="dot"></span>Menunggu Kelulusan</span></div>
        <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:14px">
          <div><div style="color:var(--n-500);font-size:13px">Tarikh</div><div style="font-weight:500">29 Mei 2026, 08:00 – 17:00</div></div>
          <div><div style="color:var(--n-500);font-size:13px">Destinasi</div><div style="font-weight:500">KLIA Terminal 1</div></div>
          <div><div style="color:var(--n-500);font-size:13px">Kenderaan</div><div style="font-weight:500">WPK 4521 K · Toyota Vios</div></div>
          <div><div style="color:var(--n-500);font-size:13px">Penumpang</div><div style="font-weight:500">2 orang</div></div>
          <div style="grid-column:1/-1"><div style="color:var(--n-500);font-size:13px">Tujuan</div><div style="font-weight:500">Menghadiri mesyuarat penyelarasan dengan agensi penerbangan.</div></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><h3>Jejak Audit</h3></div>
        <div class="card-body" style="font-size:13px;color:var(--n-700);display:flex;flex-direction:column;gap:8px">
          <div><strong>28 Mei 2026, 10:05</strong> · Mariam binti Sallehuddin membuka rekod untuk semakan.</div>
          <div><strong>28 Mei 2026, 09:42</strong> · Azman bin Ibrahim menghantar tempahan baharu.</div>
          <div><strong>28 Mei 2026, 09:35</strong> · Azman bin Ibrahim mencipta draf #TK2026-0042.</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

Open via TK-05 → "Lihat". Expected: 2-col, left state-machine timeline, right details + audit trail.
```bash
git add source/tk/tk-06-detail-tempahan.html
git commit -m "feat(prototype): add TK-06 booking detail"
```

---

## Task 16: TK-07 Kalendar Ketersediaan

**Files:**
- Create: `source/tk/tk-07-kalendar.html`

- [ ] **Step 1: Write tk-07**

Create `source/tk/tk-07-kalendar.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kalendar Ketersediaan · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/data.js" defer></script>
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-07" data-role="pengurus" data-title="Kalendar Ketersediaan" data-sub="Pandangan minggu · 26 Mei – 1 Jun 2026">
  <div data-page-action style="display:flex;gap:8px">
    <button class="btn btn-ghost">‹ Minggu Lalu</button>
    <button class="btn btn-ghost">Hari Ini</button>
    <button class="btn btn-ghost">Minggu Hadapan ›</button>
  </div>

  <div style="display:flex;gap:16px;margin-bottom:16px;font-size:13px;color:var(--n-700)">
    <span><span class="tier tier-1">Sedan</span></span>
    <span><span class="tier tier-2">MPV</span></span>
    <span><span class="tier tier-3">Van</span></span>
    <span><span class="tier tier-4">4WD</span></span>
  </div>

  <div class="card" style="overflow:auto">
    <table class="table" style="min-width:880px">
      <thead>
        <tr>
          <th style="width:140px">Kenderaan</th>
          <th>Isn 26/5</th><th>Sel 27/5</th><th>Rab 28/5</th><th>Kha 29/5</th><th>Jum 30/5</th><th>Sab 31/5</th><th>Ahd 1/6</th>
        </tr>
      </thead>
      <tbody id="cal"></tbody>
    </table>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const cells = {
        'WPK 4521 K': ['-', '-', '-', 'Booked', '-', '-', '-'],
        'WPK 4522 K': ['Booked', '-', '-', '-', '-', '-', '-'],
        'WPK 7710 K': ['-', '-', 'Booked', '-', 'Booked', '-', '-'],
        'WPK 7711 K': ['-', 'Booked', '-', '-', '-', '-', '-'],
        'WPK 8830 K': ['Servis', 'Servis', '-', '-', '-', '-', '-'],
        'WPK 8831 K': ['-', '-', 'Booked', '-', '-', '-', '-'],
        'WPK 9920 K': ['-', '-', '-', '-', '-', '-', '-'],
        'WPK 9921 K': ['Booked', '-', '-', 'Booked', '-', '-', '-'],
      };
      const tierFor = plate => {
        const v = window.DATA.vehicles.find(x => x.plate === plate);
        return `tier-${v.kelas}`;
      };
      const rows = Object.entries(cells).map(([plate, days]) => `<tr>
        <td><strong>${plate}</strong></td>
        ${days.map(d => {
          if (d === 'Booked') return `<td><span class="tier ${tierFor(plate)}">Tempahan</span></td>`;
          if (d === 'Servis') return `<td><span class="chip chip-draf">Servis</span></td>`;
          return `<td style="color:var(--n-300)">-</td>`;
        }).join('')}
      </tr>`).join('');
      document.getElementById('cal').innerHTML = rows;
    });
  </script>
</body>
</html>
```

After write, run em-dash guard:
```bash
grep -P "—" source/tk/tk-07-kalendar.html && echo FAIL || echo OK
```
Expected: `OK`.

- [ ] **Step 2: Render check, commit**

Open. Expected: 8 vehicle rows × 7 day cols, booked cells colored by tier.
```bash
git add source/tk/tk-07-kalendar.html
git commit -m "feat(prototype): add TK-07 availability calendar"
```

---

## Task 17: TK-08 Kelulusan Inbox

**Files:**
- Create: `source/tk/tk-08-kelulusan-inbox.html`

- [ ] **Step 1: Write tk-08**

Create `source/tk/tk-08-kelulusan-inbox.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kelulusan Inbox · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/data.js" defer></script>
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-08" data-role="pengurus" data-title="Kelulusan Inbox" data-sub="Permohonan menunggu tindakan anda">
  <div data-page-action style="display:flex;gap:8px">
    <button class="btn btn-ghost">Pilih Semua</button>
    <button class="btn btn-primary" onclick="window.__toast('4 tempahan telah diluluskan secara pukal.')">Lulus Pukal (4)</button>
  </div>

  <div style="display:grid;grid-template-columns:340px 1fr;gap:16px;height:calc(100vh - 200px)">
    <div class="card" style="overflow-y:auto">
      <div class="card-head"><h3>4 Permohonan</h3></div>
      <div id="list" style="display:flex;flex-direction:column"></div>
    </div>
    <div class="card">
      <div class="card-head"><h3>TK2026-0042 · Azman bin Ibrahim</h3><span class="chip chip-menunggu"><span class="dot"></span>Menunggu Kelulusan</span></div>
      <div class="card-body" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div><div style="color:var(--n-500);font-size:13px">Tarikh</div><div style="font-weight:500">29 Mei 2026, 08:00 – 17:00</div></div>
        <div><div style="color:var(--n-500);font-size:13px">Destinasi</div><div style="font-weight:500">KLIA Terminal 1</div></div>
        <div><div style="color:var(--n-500);font-size:13px">Kenderaan Dipilih</div><div style="font-weight:500">WPK 4521 K · Toyota Vios</div></div>
        <div><div style="color:var(--n-500);font-size:13px">Penumpang</div><div style="font-weight:500">2 orang</div></div>
        <div style="grid-column:1/-1"><div style="color:var(--n-500);font-size:13px">Tujuan</div><div>Menghadiri mesyuarat penyelarasan dengan agensi penerbangan.</div></div>
        <div style="grid-column:1/-1">
          <div class="banner banner-info">Kenderaan WPK 4521 K tersedia pada slot dipilih. Tiada konflik tempahan.</div>
        </div>
      </div>
      <div class="card-foot">
        <button class="btn btn-ghost" onclick="window.__openModal('reject')">Tolak</button>
        <button class="btn btn-secondary">Minta Maklumat Tambahan</button>
        <button class="btn btn-primary" onclick="window.__toast('TK2026-0042 telah diluluskan.')">Luluskan</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="reject">
    <div class="modal modal-md">
      <div class="card-head"><h3>Tolak Permohonan</h3></div>
      <div class="card-body" style="display:flex;flex-direction:column;gap:12px">
        <div class="field"><label>Sebab Penolakan <span class="req">*</span></label>
          <select class="select"><option>Kenderaan tidak tersedia</option><option>Justifikasi tidak mencukupi</option><option>Bertindih dengan tempahan lain</option><option>Lain-lain</option></select>
        </div>
        <div class="field"><label>Catatan kepada Pemohon</label><textarea class="textarea" placeholder="Jelaskan supaya pemohon dapat memohon semula..."></textarea></div>
      </div>
      <div class="card-foot">
        <button class="btn btn-ghost" onclick="window.__closeModal('reject')">Batal</button>
        <button class="btn btn-danger" onclick="window.__closeModal('reject'); window.__toast('TK2026-0042 telah ditolak.','error');">Sahkan Tolak</button>
      </div>
    </div>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const items = window.DATA.bookings.filter(b => b.status === 'menunggu').slice(0,4);
      document.getElementById('list').innerHTML = items.map((b,i) => `
        <label style="display:flex;gap:12px;padding:12px 16px;border-bottom:1px solid var(--n-100);${i===0?'background:var(--c-bluebg)':''}">
          <input type="checkbox" ${i===0?'checked':''}>
          <div style="flex:1">
            <div style="font-size:13px;color:var(--n-500)">${b.id}</div>
            <div style="font-weight:600;color:var(--c-navy)">${b.pemohon}</div>
            <div style="font-size:13px;color:var(--n-700)">${b.destinasi}</div>
            <div style="font-size:12px;color:var(--n-500);margin-top:4px">${b.tarikh} ${b.masa}</div>
          </div>
        </label>`).join('');
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

Open. Expected: master-detail layout, modal opens on "Tolak".
```bash
git add source/tk/tk-08-kelulusan-inbox.html
git commit -m "feat(prototype): add TK-08 approval inbox with reject modal"
```

---

## Task 18: TK-09 Pengurusan Kenderaan

**Files:**
- Create: `source/tk/tk-09-pengurusan-kenderaan.html`

- [ ] **Step 1: Write tk-09**

Create `source/tk/tk-09-pengurusan-kenderaan.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pengurusan Kenderaan · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/data.js" defer></script>
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-09" data-role="pengurus" data-title="Pengurusan Kenderaan" data-sub="8 kenderaan rasmi · 5 tersedia">
  <a class="btn btn-primary" href="#" data-page-action>+ Tambah Kenderaan</a>

  <div style="display:flex;gap:12px;margin-bottom:16px">
    <input class="input" style="flex:1" placeholder="Cari plat, model...">
    <select class="select" style="flex:0 0 160px"><option>Semua Jenis</option><option>Sedan</option><option>MPV</option><option>Van</option><option>4WD</option></select>
    <select class="select" style="flex:0 0 160px"><option>Semua Status</option><option>Tersedia</option><option>Dalam Tempahan</option><option>Servis</option></select>
  </div>

  <div class="table-wrap">
    <table class="table" id="veh"></table>
    <div class="table-foot"><span>8 rekod</span><span>‹ 1 ›</span></div>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      document.getElementById('veh').innerHTML = `
        <thead><tr><th>No. Plat</th><th>Jenis</th><th>Model</th><th>Kelas</th><th>Status</th><th>Servis Terakhir</th><th></th></tr></thead>
        <tbody>${window.DATA.vehicles.map(v => {
          const statusChip = v.status === 'Tersedia' ? 'chip-diluluskan' : (v.status === 'Servis' ? 'chip-menunggu' : 'chip-baharu');
          return `<tr>
            <td><strong>${v.plate}</strong></td>
            <td>${v.jenis}</td>
            <td>${v.model}</td>
            <td><span class="tier tier-${v.kelas}">Kelas ${v.kelas}</span></td>
            <td><span class="chip ${statusChip}"><span class="dot"></span>${v.status}</span></td>
            <td>${v.service}</td>
            <td><a href="tk-10-profil-kenderaan.html">Lihat</a></td>
          </tr>`;
        }).join('')}</tbody>`;
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

```bash
git add source/tk/tk-09-pengurusan-kenderaan.html
git commit -m "feat(prototype): add TK-09 vehicle management"
```

---

## Task 19: TK-10 Profil Kenderaan

**Files:**
- Create: `source/tk/tk-10-profil-kenderaan.html`

- [ ] **Step 1: Write tk-10**

Create `source/tk/tk-10-profil-kenderaan.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Profil Kenderaan WPK 4521 K · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-09" data-role="pengurus" data-title="WPK 4521 K · Toyota Vios" data-sub="Kelas 1 · Sedan · Status: Tersedia">
  <div data-page-action style="display:flex;gap:8px">
    <button class="btn btn-ghost">Cetak</button>
    <button class="btn btn-secondary">Kemaskini</button>
  </div>

  <div class="card card-pad" style="margin-bottom:16px;display:grid;grid-template-columns:80px 1fr 1fr 1fr;gap:24px;align-items:center">
    <div style="width:80px;height:80px;background:var(--c-bluebg);color:var(--c-navy);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:32px">⛟</div>
    <div><div style="color:var(--n-500);font-size:13px">No. Pendaftaran</div><div style="font-weight:600;font-size:18px;color:var(--c-navy)">WPK 4521 K</div></div>
    <div><div style="color:var(--n-500);font-size:13px">Tahun</div><div style="font-weight:600;color:var(--c-navy)">2021</div></div>
    <div><div style="color:var(--n-500);font-size:13px">Pemilik Berdaftar</div><div style="font-weight:600;color:var(--c-navy)">KPK BPM</div></div>
  </div>

  <div class="tabs" data-tab-group>
    <button data-tab="maklumat" class="active">Maklumat</button>
    <button data-tab="servis">Log Penyelenggaraan</button>
    <button data-tab="sejarah">Sejarah Tempahan</button>
  </div>

  <div data-tab-panel="maklumat">
    <div class="card card-pad" style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
      <div><div style="color:var(--n-500);font-size:13px">Jenis</div><div style="font-weight:500">Sedan</div></div>
      <div><div style="color:var(--n-500);font-size:13px">Model</div><div style="font-weight:500">Toyota Vios 1.5G</div></div>
      <div><div style="color:var(--n-500);font-size:13px">Warna</div><div style="font-weight:500">Putih Mutiara</div></div>
      <div><div style="color:var(--n-500);font-size:13px">Kapasiti</div><div style="font-weight:500">5 penumpang</div></div>
      <div><div style="color:var(--n-500);font-size:13px">Cukai Jalan Sah Sehingga</div><div style="font-weight:500">31 Disember 2026</div></div>
      <div><div style="color:var(--n-500);font-size:13px">Insurans Sah Sehingga</div><div style="font-weight:500">31 Disember 2026</div></div>
    </div>
  </div>

  <div data-tab-panel="servis" style="display:none">
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th>Tarikh</th><th>Jenis Servis</th><th>Bengkel</th><th>Kos (RM)</th><th>Catatan</th></tr></thead>
        <tbody>
          <tr><td>2026-03-12</td><td>Servis Berkala 50,000km</td><td>Toyota Service Centre Putrajaya</td><td>650.00</td><td>Tukar minyak, brek, tayar.</td></tr>
          <tr><td>2025-09-10</td><td>Servis Berkala 40,000km</td><td>Toyota Service Centre Putrajaya</td><td>420.00</td><td>Tukar minyak dan air radiator.</td></tr>
          <tr><td>2025-03-08</td><td>Pembaikan Aircond</td><td>Aircond Specialist Bangi</td><td>280.00</td><td>Gas semula dan periksa kompresor.</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div data-tab-panel="sejarah" style="display:none">
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th>ID</th><th>Tarikh</th><th>Pemohon</th><th>Destinasi</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td>TK2026-0042</td><td>2026-05-29</td><td>Azman bin Ibrahim</td><td>KLIA Terminal 1</td><td><span class="chip chip-menunggu"><span class="dot"></span>Menunggu</span></td></tr>
          <tr><td>TK2026-0033</td><td>2026-06-02</td><td>Mariam binti Sallehuddin</td><td>Putrajaya, MOA</td><td><span class="chip chip-menunggu"><span class="dot"></span>Menunggu</span></td></tr>
          <tr><td>TK2026-0025</td><td>2026-05-15</td><td>Azman bin Ibrahim</td><td>Shah Alam UiTM</td><td><span class="chip chip-selesai"><span class="dot"></span>Selesai</span></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

Tab clicks switch panels (handled by app.js).
```bash
git add source/tk/tk-10-profil-kenderaan.html
git commit -m "feat(prototype): add TK-10 vehicle profile with tabs"
```

---

## Task 20: TK-11 Penugasan Pemandu

**Files:**
- Create: `source/tk/tk-11-penugasan-pemandu.html`

- [ ] **Step 1: Write tk-11**

Create `source/tk/tk-11-penugasan-pemandu.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Penugasan Pemandu · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/data.js" defer></script>
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-11" data-role="pengurus" data-title="Penugasan Pemandu" data-sub="Padankan tempahan diluluskan dengan pemandu tersedia">

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
    <div class="card">
      <div class="card-head"><h3>Tempahan Belum Ditugaskan (3)</h3></div>
      <div id="jobs" style="padding:8px;display:flex;flex-direction:column;gap:8px"></div>
    </div>
    <div class="card">
      <div class="card-head"><h3>Pemandu Tersedia (3)</h3></div>
      <div id="drv" style="padding:8px;display:flex;flex-direction:column;gap:8px"></div>
    </div>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const jobs = window.DATA.bookings.filter(b => b.status === 'diluluskan').concat(window.DATA.bookings.filter(b=>b.status==='menunggu').slice(0,2));
      document.getElementById('jobs').innerHTML = jobs.slice(0,3).map(b => `
        <div class="card card-pad" style="padding:12px;border-color:var(--n-200)">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong>${b.id}</strong>
            <span style="font-size:12px;color:var(--n-500)">${b.tarikh} ${b.masa}</span>
          </div>
          <div style="margin-top:4px">${b.destinasi}</div>
          <div style="font-size:13px;color:var(--n-500);margin-top:4px">${b.kenderaan} · ${b.pemohon}</div>
          <div style="margin-top:8px;display:flex;gap:8px">
            <select class="select" style="flex:1;height:32px;font-size:13px">
              <option>Pilih Pemandu...</option>
              ${window.DATA.drivers.filter(d => d.status==='Tersedia').map(d => `<option>${d.name}</option>`).join('')}
            </select>
            <button class="btn btn-primary btn-sm" onclick="window.__toast('Pemandu ditugaskan untuk ${b.id}.')">Tugaskan</button>
          </div>
        </div>`).join('');
      document.getElementById('drv').innerHTML = window.DATA.drivers.map(d => `
        <div class="card card-pad" style="padding:12px;border-color:var(--n-200);display:flex;align-items:center;gap:12px">
          <div class="avatar">${d.name.split(' ').map(s=>s[0]).slice(0,2).join('')}</div>
          <div style="flex:1">
            <div style="font-weight:600;color:var(--c-navy)">${d.name}</div>
            <div style="font-size:13px;color:var(--n-500)">Lesen: ${d.license}</div>
          </div>
          <span class="chip ${d.status==='Tersedia'?'chip-diluluskan':d.status==='Bertugas'?'chip-perjalanan':'chip-draf'}"><span class="dot"></span>${d.status}</span>
        </div>`).join('');
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

```bash
git add source/tk/tk-11-penugasan-pemandu.html
git commit -m "feat(prototype): add TK-11 driver assignment"
```

---

## Task 21: TK-12 Senarai Tugasan (Pemandu)

**Files:**
- Create: `source/tk/tk-12-tugasan-pemandu.html`

- [ ] **Step 1: Write tk-12**

Create `source/tk/tk-12-tugasan-pemandu.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tugasan Saya · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-12" data-role="pemandu" data-title="Tugasan Saya" data-sub="Halim bin Saidin · Jadual hari ini dan akan datang">

  <div class="card" style="margin-bottom:24px;border-left:4px solid var(--c-orange)">
    <div class="card-pad">
      <div style="display:flex;justify-content:space-between;align-items:start">
        <div>
          <div style="font-size:12px;color:var(--c-orange);font-weight:700;text-transform:uppercase;letter-spacing:.04em">Tugasan Aktif Hari Ini</div>
          <h2 style="font-size:22px;color:var(--c-navy);margin-top:4px">Putrajaya, MOF · 09:30 – 13:00</h2>
          <div style="margin-top:8px;color:var(--n-700)">Pemohon: <strong>Aisyah binti Yusoff</strong> · 2 penumpang</div>
          <div style="margin-top:4px;color:var(--n-500);font-size:14px">Kenderaan: WPK 7710 K · Toyota Innova</div>
        </div>
        <span class="chip chip-diluluskan"><span class="dot"></span>Sedia Mula</span>
      </div>
      <div style="display:flex;gap:12px;margin-top:24px">
        <button class="btn btn-primary btn-lg" style="flex:1" onclick="window.__toast('Perjalanan dimulakan. Selamat memandu.')">Mula Perjalanan</button>
        <button class="btn btn-ghost btn-lg">Hubungi Pemohon</button>
      </div>
    </div>
  </div>

  <h3 style="font-size:14px;font-weight:600;color:var(--n-500);text-transform:uppercase;letter-spacing:.04em;margin-bottom:12px">Akan Datang (2)</h3>

  <div style="display:flex;flex-direction:column;gap:12px">
    <div class="card card-pad" style="padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <strong>TK2026-0041</strong>
        <span style="font-size:13px;color:var(--n-500)">Esok, 14:00</span>
      </div>
      <div style="margin-top:4px;color:var(--c-navy);font-weight:500">Cyberjaya MDEC</div>
      <div style="font-size:13px;color:var(--n-500);margin-top:4px">Pemohon: Lim Wei Chong · WPK 8831 K</div>
    </div>
    <div class="card card-pad" style="padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <strong>TK2026-0033</strong>
        <span style="font-size:13px;color:var(--n-500)">2 Jun 2026, 14:30</span>
      </div>
      <div style="margin-top:4px;color:var(--c-navy);font-weight:500">Putrajaya, MOA</div>
      <div style="font-size:13px;color:var(--n-500);margin-top:4px">Pemohon: Mariam binti Sallehuddin · WPK 4521 K</div>
    </div>
  </div>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

```bash
git add source/tk/tk-12-tugasan-pemandu.html
git commit -m "feat(prototype): add TK-12 driver tasks (mobile-first)"
```

---

## Task 22: TK-13 Laporan & Statistik

**Files:**
- Create: `source/tk/tk-13-laporan.html`

- [ ] **Step 1: Write tk-13**

Create `source/tk/tk-13-laporan.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Laporan & Statistik · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-13" data-role="pengurus" data-title="Laporan & Statistik" data-sub="Tempoh: 1 Mei – 28 Mei 2026">
  <div data-page-action style="display:flex;gap:8px">
    <button class="btn btn-ghost">Eksport CSV</button>
    <button class="btn btn-secondary">Cetak PDF</button>
  </div>

  <div style="display:flex;gap:12px;margin-bottom:24px;flex-wrap:wrap">
    <select class="select" style="width:200px"><option>1 Mei – 28 Mei 2026</option><option>Bulan Lalu</option><option>Suku Tahun Ini</option></select>
    <select class="select" style="width:200px"><option>Semua Bahagian</option><option>BPM</option><option>BKPP</option><option>PSM</option></select>
    <select class="select" style="width:200px"><option>Semua Kenderaan</option><option>Sedan</option><option>MPV</option><option>Van</option><option>4WD</option></select>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
    <div class="card card-pad">
      <h3 style="font-size:16px;font-weight:600;color:var(--c-navy);margin-bottom:16px">Utiliti Kenderaan</h3>
      <svg viewBox="0 0 320 180" style="width:100%;height:auto">
        <g font-family="Inter" font-size="11" fill="#64748b">
          <text x="0" y="14">Sedan</text><rect x="80" y="4" width="140" height="14" fill="#1e4fd6"/><text x="226" y="14" fill="#0a1e5c">70%</text>
          <text x="0" y="44">MPV</text><rect x="80" y="34" width="170" height="14" fill="#1e4fd6"/><text x="256" y="44" fill="#0a1e5c">85%</text>
          <text x="0" y="74">Van</text><rect x="80" y="64" width="90" height="14" fill="#1e4fd6"/><text x="176" y="74" fill="#0a1e5c">45%</text>
          <text x="0" y="104">4WD</text><rect x="80" y="94" width="110" height="14" fill="#1e4fd6"/><text x="196" y="104" fill="#0a1e5c">55%</text>
        </g>
      </svg>
    </div>
    <div class="card card-pad">
      <h3 style="font-size:16px;font-weight:600;color:var(--c-navy);margin-bottom:16px">Jenis Tempahan</h3>
      <svg viewBox="0 0 320 180" style="width:100%;height:auto">
        <g transform="translate(160,90)">
          <circle r="70" fill="#e8efff"/>
          <path d="M0,-70 A70,70 0 0,1 60.6,-35 L0,0 Z" fill="#0a1e5c"/>
          <path d="M60.6,-35 A70,70 0 0,1 60.6,35 L0,0 Z" fill="#1e4fd6"/>
          <path d="M60.6,35 A70,70 0 0,1 -35,60.6 L0,0 Z" fill="#ff6b1a"/>
        </g>
        <g font-family="Inter" font-size="11" fill="#0a1e5c">
          <text x="0" y="172">■ Rasmi 45%   ■ Lapangan 30%   ■ Latihan 25%</text>
        </g>
      </svg>
    </div>
    <div class="card card-pad">
      <h3 style="font-size:16px;font-weight:600;color:var(--c-navy);margin-bottom:16px">Ranking Destinasi</h3>
      <ol style="list-style:none;display:flex;flex-direction:column;gap:8px;font-size:14px">
        <li style="display:flex;justify-content:space-between"><span>1. KLIA Terminal 1</span><strong>14 tempahan</strong></li>
        <li style="display:flex;justify-content:space-between"><span>2. Putrajaya, MOF</span><strong>11 tempahan</strong></li>
        <li style="display:flex;justify-content:space-between"><span>3. Cyberjaya MDEC</span><strong>8 tempahan</strong></li>
        <li style="display:flex;justify-content:space-between"><span>4. Shah Alam UiTM</span><strong>6 tempahan</strong></li>
        <li style="display:flex;justify-content:space-between"><span>5. Bangi UKM</span><strong>5 tempahan</strong></li>
      </ol>
    </div>
    <div class="card card-pad">
      <h3 style="font-size:16px;font-weight:600;color:var(--c-navy);margin-bottom:16px">Jam Puncak Tempahan</h3>
      <svg viewBox="0 0 320 180" style="width:100%;height:auto">
        <g font-family="Inter" font-size="10" fill="#64748b">
          <line x1="20" y1="160" x2="320" y2="160" stroke="#cbd5e1"/>
          ${[['08',60],['09',120],['10',90],['11',40],['12',30],['13',20],['14',100],['15',80],['16',50],['17',30]].map((d,i)=>`<rect x="${30+i*28}" y="${160-d[1]}" width="20" height="${d[1]}" fill="#1e4fd6"/><text x="${40+i*28}" y="175" text-anchor="middle">${d[0]}</text>`).join('')}
        </g>
      </svg>
    </div>
  </div>
</body>
</html>
```

After write, run em-dash guard (the `–` in the date range is en-dash U+2013, OK; check no em-dash):
```bash
grep -P "—" source/tk/tk-13-laporan.html && echo FAIL || echo OK
```

- [ ] **Step 2: Render check, commit**

```bash
git add source/tk/tk-13-laporan.html
git commit -m "feat(prototype): add TK-13 reports with static charts"
```

---

## Task 23: TK-14 Pengurusan Pengguna & Peranan

**Files:**
- Create: `source/tk/tk-14-pengguna-peranan.html`

- [ ] **Step 1: Write tk-14**

Create `source/tk/tk-14-pengguna-peranan.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pengurusan Pengguna & Peranan · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/data.js" defer></script>
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-14" data-role="pengurus" data-title="Pengurusan Pengguna & Peranan" data-sub="Kawalan akses berasaskan peranan (RBAC)">
  <a class="btn btn-primary" href="#" data-page-action>+ Tambah Pengguna</a>

  <div class="table-wrap">
    <table class="table" id="usr"></table>
    <div class="table-foot"><span>6 pengguna</span><span>‹ 1 ›</span></div>
  </div>

  <div class="modal-backdrop" id="roles">
    <div class="modal modal-lg">
      <div class="card-head"><h3>Matriks Peranan · Azman bin Ibrahim</h3></div>
      <div class="card-body" style="overflow:auto">
        <table class="table">
          <thead><tr><th>Modul</th><th>Lihat</th><th>Cipta</th><th>Edit</th><th>Padam</th><th>Lulus</th></tr></thead>
          <tbody>
            <tr><td>Tempahan Sendiri</td><td><input type="checkbox" checked></td><td><input type="checkbox" checked></td><td><input type="checkbox" checked></td><td><input type="checkbox"></td><td><input type="checkbox"></td></tr>
            <tr><td>Tempahan Bahagian</td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td></tr>
            <tr><td>Kelulusan</td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td></tr>
            <tr><td>Pengurusan Kenderaan</td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td></tr>
            <tr><td>Pengurusan Pemandu</td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td></tr>
            <tr><td>Laporan</td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td><td><input type="checkbox"></td></tr>
          </tbody>
        </table>
      </div>
      <div class="card-foot">
        <button class="btn btn-ghost" onclick="window.__closeModal('roles')">Batal</button>
        <button class="btn btn-primary" onclick="window.__closeModal('roles'); window.__toast('Peranan dikemaskini.')">Simpan</button>
      </div>
    </div>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      document.getElementById('usr').innerHTML = `
        <thead><tr><th>Nama</th><th>Bahagian</th><th>Peranan</th><th>E-mel</th><th></th></tr></thead>
        <tbody>${window.DATA.users.map(u => `<tr>
          <td><strong>${u.name}</strong></td>
          <td>${u.bahagian}</td>
          <td><span class="chip chip-baharu"><span class="dot"></span>${u.peranan}</span></td>
          <td>${u.email}</td>
          <td><a href="#" onclick="event.preventDefault();window.__openModal('roles')">Edit Peranan</a></td>
        </tr>`).join('')}</tbody>`;
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

```bash
git add source/tk/tk-14-pengguna-peranan.html
git commit -m "feat(prototype): add TK-14 users & roles management"
```

---

## Task 24: TK-15 Pusat Notifikasi (dedicated demo page)

**Files:**
- Create: `source/tk/tk-15-notifikasi.html`

- [ ] **Step 1: Write tk-15**

The slide-over component is already injected by `app.js` on every TK page. TK-15 is a dedicated demo screenshot target where the slide-over auto-opens.

Create `source/tk/tk-15-notifikasi.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pusat Notifikasi · TK</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
  <script src="../assets/data.js" defer></script>
  <script src="../assets/app.js" defer></script>
</head>
<body data-page="tk-02" data-role="pemohon" data-title="Dashboard" data-sub="Pusat Notifikasi dibuka di kanan">
  <div class="banner banner-info">Slide-over di sebelah kanan menunjukkan reka bentuk Pusat Notifikasi (TK-15) untuk semua peranan.</div>
  <script>
    window.addEventListener('load', () => setTimeout(() => window.__openNotif(), 100));
  </script>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

```bash
git add source/tk/tk-15-notifikasi.html
git commit -m "feat(prototype): add TK-15 notification center demo page"
```

---

## Task 25: TK-16 Mobile Borang Tempahan

**Files:**
- Create: `source/tk/tk-16-mobile-borang.html`

- [ ] **Step 1: Write tk-16**

A condensed mobile-only render. Force the viewport meta tight and the breakpoint behavior handles the rest. Screenshot at 390×844.

Create `source/tk/tk-16-mobile-borang.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=390, initial-scale=1">
  <title>Tempah Baharu · Mudah Alih</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
</head>
<body style="max-width:390px;margin:0 auto;background:var(--n-50)">
  <header style="background:var(--c-navy);color:#fff;padding:16px;display:flex;align-items:center;gap:12px">
    <button style="background:transparent;border:0;color:#fff;font-size:20px">‹</button>
    <div style="flex:1"><div style="font-size:12px;opacity:.7">TK · Tempahan</div><div style="font-weight:600">Borang Baharu</div></div>
    <button style="background:transparent;border:0;color:#fff">⋯</button>
  </header>

  <main style="padding:16px;padding-bottom:80px">
    <details open style="background:#fff;border:1px solid var(--n-200);border-radius:8px;margin-bottom:12px">
      <summary style="padding:16px;font-weight:600;color:var(--c-navy);cursor:pointer">1. Maklumat Pemohon</summary>
      <div style="padding:0 16px 16px;display:flex;flex-direction:column;gap:12px">
        <div class="field"><label>Nama</label><input class="input" value="Azman bin Ibrahim" readonly></div>
        <div class="field"><label>No. Telefon</label><input class="input" value="012-345 6789"></div>
      </div>
    </details>
    <details open style="background:#fff;border:1px solid var(--n-200);border-radius:8px;margin-bottom:12px">
      <summary style="padding:16px;font-weight:600;color:var(--c-navy);cursor:pointer">2. Butiran Perjalanan</summary>
      <div style="padding:0 16px 16px;display:flex;flex-direction:column;gap:12px">
        <div class="field"><label>Tarikh Mula</label><input class="input" type="date" value="2026-05-30"></div>
        <div class="field"><label>Masa Mula</label><input class="input" type="time" value="08:00"></div>
        <div class="field"><label>Destinasi</label><input class="input" value="KLIA Terminal 1"></div>
      </div>
    </details>
    <details style="background:#fff;border:1px solid var(--n-200);border-radius:8px;margin-bottom:12px">
      <summary style="padding:16px;font-weight:600;color:var(--c-navy);cursor:pointer">3. Pilihan Kenderaan</summary>
    </details>
    <details style="background:#fff;border:1px solid var(--n-200);border-radius:8px">
      <summary style="padding:16px;font-weight:600;color:var(--c-navy);cursor:pointer">4. Lampiran</summary>
    </details>
  </main>

  <footer style="position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:390px;background:#fff;border-top:1px solid var(--n-200);padding:12px 16px;display:flex;gap:8px">
    <button class="btn btn-ghost" style="flex:1">Draf</button>
    <button class="btn btn-primary" style="flex:2">Hantar</button>
  </footer>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

Resize browser to 390px wide. Expected: stacked accordion sections, sticky CTA bar.
```bash
git add source/tk/tk-16-mobile-borang.html
git commit -m "feat(prototype): add TK-16 mobile booking form"
```

---

## Task 26: TK-17 Mobile Dashboard

**Files:**
- Create: `source/tk/tk-17-mobile-dashboard.html`

- [ ] **Step 1: Write tk-17**

Create `source/tk/tk-17-mobile-dashboard.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=390, initial-scale=1">
  <title>Dashboard · Mudah Alih</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/components.css">
  <link rel="stylesheet" href="../assets/app.css">
</head>
<body style="max-width:390px;margin:0 auto;background:var(--n-50);padding-bottom:80px">
  <header style="background:var(--c-navy);color:#fff;padding:16px;display:flex;align-items:center;gap:12px">
    <button style="background:transparent;border:0;color:#fff;font-size:20px">☰</button>
    <div style="flex:1"><div style="font-size:12px;opacity:.7">TK</div><div style="font-weight:600">Dashboard</div></div>
    <button style="background:transparent;border:0;color:#fff;position:relative">🔔<span style="position:absolute;top:-2px;right:-4px;background:var(--c-orange);color:#fff;font-size:10px;font-weight:700;border-radius:50%;width:16px;height:16px;display:flex;align-items:center;justify-content:center">3</span></button>
    <div class="avatar">AI</div>
  </header>

  <main style="padding:16px;display:flex;flex-direction:column;gap:12px">
    <div style="background:linear-gradient(135deg,var(--c-bluebg),#fff);border-radius:12px;padding:16px">
      <div style="font-size:13px;color:var(--n-500)">Selamat pagi, Azman</div>
      <div style="font-weight:600;color:var(--c-navy);font-size:16px;margin-top:4px">3 tempahan menunggu tindakan</div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div class="kpi" style="padding:16px"><div class="label">Aktif</div><div class="value" style="font-size:22px">2</div></div>
      <div class="kpi" style="padding:16px"><div class="label">Menunggu</div><div class="value" style="font-size:22px">1</div></div>
    </div>

    <h3 style="font-size:13px;font-weight:600;color:var(--n-500);text-transform:uppercase;letter-spacing:.04em;margin-top:8px">Terkini</h3>
    <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:8px">
      <div class="card card-pad" style="min-width:240px;padding:12px">
        <div style="display:flex;justify-content:space-between"><strong>TK2026-0042</strong><span class="chip chip-menunggu"><span class="dot"></span>Menunggu</span></div>
        <div style="margin-top:8px;color:var(--c-navy);font-weight:500">KLIA Terminal 1</div>
        <div style="font-size:13px;color:var(--n-500)">29 Mei, 08:00</div>
      </div>
      <div class="card card-pad" style="min-width:240px;padding:12px">
        <div style="display:flex;justify-content:space-between"><strong>TK2026-0034</strong><span class="chip chip-menunggu"><span class="dot"></span>Menunggu</span></div>
        <div style="margin-top:8px;color:var(--c-navy);font-weight:500">Senai Airport</div>
        <div style="font-size:13px;color:var(--n-500)">30 Mei, 06:00</div>
      </div>
    </div>
  </main>

  <button style="position:fixed;bottom:16px;left:50%;transform:translateX(calc(-50% + 145px));width:56px;height:56px;border-radius:50%;background:var(--c-orange);color:#fff;border:0;font-size:24px;box-shadow:0 8px 20px rgba(255,107,26,0.4)">+</button>
</body>
</html>
```

- [ ] **Step 2: Render check, commit**

```bash
git add source/tk/tk-17-mobile-dashboard.html
git commit -m "feat(prototype): add TK-17 mobile dashboard"
```

---

## Task 27: TK-01 alias page (Login w/ MFA entry)

**Files:**
- Create: `source/tk/tk-01-login.html`

- [ ] **Step 1: Write tk-01 as a thin redirect/alias**

PRD lists TK-01 explicitly but it reuses the shared login. Provide a screenshot target.

Create `source/tk/tk-01-login.html`:
```html
<!doctype html>
<html lang="ms">
<head>
  <meta charset="utf-8">
  <meta http-equiv="refresh" content="0; url=../login.html">
  <title>Log Masuk · TK</title>
</head>
<body><p>Mengalih ke <a href="../login.html">log masuk</a>...</p></body>
</html>
```

- [ ] **Step 2: Commit**
```bash
git add source/tk/tk-01-login.html
git commit -m "feat(prototype): add TK-01 alias to shared login"
```

---

## Task 28: Pre-flight check + README polish

**Files:**
- Modify: `README.md`
- Create: `source/_preflight.sh`

- [ ] **Step 1: Write preflight script**

Create `source/_preflight.sh`:
```bash
#!/usr/bin/env bash
# Pre-flight checks per PRD §32.4 + §35

set -e
cd "$(dirname "$0")"

echo "Checking em-dashes (U+2014)..."
if grep -rlP "—" --include="*.html" --include="*.css" --include="*.js" .; then
  echo "FAIL: em-dashes found"
  exit 1
fi
echo "OK"

echo "Checking company identity leaks..."
for term in 'Anthropic' 'Claude' 'OpenAI' 'GPT'; do
  if grep -ril "$term" --include="*.html" --include="*.css" --include="*.js" .; then
    echo "FAIL: '$term' found"
    exit 1
  fi
done
echo "OK"

echo "Counting screens..."
echo "  shared: $(ls login.html mfa.html index.html 2>/dev/null | wc -l) / 3"
echo "  tk: $(ls tk/tk-*.html | wc -l) / 17"

echo "All pre-flight checks passed."
```

Make executable: `chmod +x source/_preflight.sh`

- [ ] **Step 2: Run preflight**

```bash
bash source/_preflight.sh
```
Expected: all OK, screen counts 3/3 and 17/17.

- [ ] **Step 3: Visual eyeball pass — all 22 pages**

For each page, open in browser at 1440×900 then 390×844, confirm:
- No horizontal scroll on desktop
- No content overflow on mobile
- Sidebar highlights correct nav item
- All status chips render distinctly
- Console clean (no JS errors)

Pages list:
```
http://localhost:8080/login.html
http://localhost:8080/mfa.html
http://localhost:8080/index.html
http://localhost:8080/tk/tk-01-login.html
http://localhost:8080/tk/tk-02-dashboard-pemohon.html
http://localhost:8080/tk/tk-03-dashboard-pengurus.html
http://localhost:8080/tk/tk-04-borang-tempahan.html
http://localhost:8080/tk/tk-05-senarai-tempahan.html
http://localhost:8080/tk/tk-06-detail-tempahan.html
http://localhost:8080/tk/tk-07-kalendar.html
http://localhost:8080/tk/tk-08-kelulusan-inbox.html
http://localhost:8080/tk/tk-09-pengurusan-kenderaan.html
http://localhost:8080/tk/tk-10-profil-kenderaan.html
http://localhost:8080/tk/tk-11-penugasan-pemandu.html
http://localhost:8080/tk/tk-12-tugasan-pemandu.html
http://localhost:8080/tk/tk-13-laporan.html
http://localhost:8080/tk/tk-14-pengguna-peranan.html
http://localhost:8080/tk/tk-15-notifikasi.html
http://localhost:8080/tk/tk-16-mobile-borang.html
http://localhost:8080/tk/tk-17-mobile-dashboard.html
```

- [ ] **Step 4: Update README with screen index**

Replace `## Run locally` section of `README.md` adding screen index below:
```markdown
## Screens (22 in this pass)

| Group | Screen | URL |
|---|---|---|
| Shared | SSO hub | `/index.html` |
| Shared | Login | `/login.html` |
| Shared | MFA | `/mfa.html` |
| TK | Dashboard Pemohon | `/tk/tk-02-dashboard-pemohon.html` |
| TK | Dashboard Pengurus | `/tk/tk-03-dashboard-pengurus.html` |
| TK | Borang Tempahan | `/tk/tk-04-borang-tempahan.html` |
| TK | Tempahan Saya | `/tk/tk-05-senarai-tempahan.html` |
| TK | Detail Tempahan | `/tk/tk-06-detail-tempahan.html` |
| TK | Kalendar | `/tk/tk-07-kalendar.html` |
| TK | Kelulusan Inbox | `/tk/tk-08-kelulusan-inbox.html` |
| TK | Pengurusan Kenderaan | `/tk/tk-09-pengurusan-kenderaan.html` |
| TK | Profil Kenderaan | `/tk/tk-10-profil-kenderaan.html` |
| TK | Penugasan Pemandu | `/tk/tk-11-penugasan-pemandu.html` |
| TK | Tugasan Pemandu | `/tk/tk-12-tugasan-pemandu.html` |
| TK | Laporan | `/tk/tk-13-laporan.html` |
| TK | Pengguna & Peranan | `/tk/tk-14-pengguna-peranan.html` |
| TK | Pusat Notifikasi (demo) | `/tk/tk-15-notifikasi.html` |
| TK | Mobile Borang | `/tk/tk-16-mobile-borang.html` |
| TK | Mobile Dashboard | `/tk/tk-17-mobile-dashboard.html` |
| TK | Login alias | `/tk/tk-01-login.html` |

## Pre-flight

`bash source/_preflight.sh` runs em-dash, company-identity, and screen-count guards.
```

- [ ] **Step 5: Final commit**
```bash
git add source/_preflight.sh README.md
git commit -m "chore(prototype): preflight script + screen index"
```

---

## Spec coverage check

| Spec section | Implemented by task |
|---|---|
| §4 Deliverable structure | Task 1 |
| §5 Design tokens | Task 2 |
| §6 Component inventory | Task 3, 4, 5 |
| §7 App shell + nav | Task 5, 6 |
| §8 Sitemap | Tasks 8-26 |
| §9.1 Shared (login/mfa/hub/notif) | Task 8, 9, 10, 24 |
| §9.2 TK-01..TK-17 | Tasks 27, 11-26 |
| §10 State machine | Task 15 (TK-06 visualization), Task 7 (data statuses) |
| §11 Demo affordances | Task 6 (helpers), used across all pages |
| §12 Responsive | Task 5 (media queries), Tasks 25/26 (mobile pages) |
| §13 Sample data | Task 7 |
| §14 Acceptance criteria | Task 28 (preflight + eyeball pass) |
| §15 Open follow-ups | Resolved during execution: Inter via Google Fonts CDN (Step 1 of every page), no real drag-drop on TK-11 (click select dropdown), TK-07 static week view, "KPK" text crest (no SVG), default screenshot dims `1440×900` desktop / `390×844` mobile |

## Self-review notes

- **Type consistency:** `chip-*` class names match between components.css (Task 3) and the `DATA.chipFor()` returns (Task 7). `window.__openModal/__closeModal/__toast/__openNotif` defined once in app.js, called consistently.
- **Em-dash discipline:** PRD §35.2 — no em-dashes in deliverable. All page texts use hyphens (`-`) for ranges except where en-dash (`–` U+2013) is grammatically correct; en-dash is allowed. Guard greps only U+2014.
- **Placeholders:** Every step has concrete code or commands. No "TBD" / "similar to". Every TK page task contains its full markup.
- **Frontend deps:** Inter from Google Fonts CDN. If Playwright runs offline later, the screenshot job swaps to self-hosted woff2 — flagged for that future task, not blocking this plan.

---

## Execution Handoff

Plan complete and saved to `docs/superpowers/plans/2026-05-28-kpk-prototype-foundation-tk.md`. Two execution options:

**1. Subagent-Driven (recommended)** — dispatch a fresh subagent per task, review between tasks, fast iteration.

**2. Inline Execution** — execute tasks in this session using executing-plans, batch execution with checkpoints.

Which approach?
