# KPK Sistem Dalaman Prototype — Foundation + TK End-to-End

**Date:** 2026-05-28
**Source PRD:** `sources/PRD_KPK_Prototype (1).md`
**Tender:** KPK SH 05/2026 · QT260000000013214
**Status:** Approved design, ready for implementation plan

---

## 1. Goal

Deliver a clickable, screenshot-ready HTML prototype covering:

1. **Foundation** — shared design tokens, component library, app shell, login + MFA, SSO hub, notification slide-over.
2. **Sistem Tempahan Kenderaan (TK)** — all 17 screens per PRD §15 (TK-01..TK-17).

Total: **~22 screens** in this pass. Sistem Pergerakan Surat (PS) and Sistem Ahli Lembaga Pengarah (ALP) deferred to future passes that will reuse this design system.

## 2. Non-goals

- Sistem Pergerakan Surat (PS) screens — separate spec.
- Sistem Ahli Lembaga Pengarah (ALP) screens — separate spec.
- Backend, database, real auth, real charts, real email/WhatsApp/SMS.
- Lampiran T2 PDF build pipeline (`proposal/build.py`) — separate phase after screenshots exist.
- Playwright screenshot automation — runs after screens stable.
- Any company-identity marker (PRD §35.1 hard prohibition).

## 3. Design constraints (locked)

| Constraint | Source | Value |
|---|---|---|
| Palette | PRD §9 | Navy `#0a1e5c` + Orange `#ff6b1a` signature; full token set below |
| Typography | PRD §10 | Inter family, scale 13/14/16/18/22/28/36 px, tabular-nums on tables |
| Language | PRD §27 | Malay throughout, EN toggle stub only on login |
| Logo | PRD §8.2 | Generic gov crest placeholder, NO company mark |
| Mobile | PRD §14 | Responsive `<640` / `<1024` / `≥1024`; ≥2 mobile screens (TK-16, TK-17) |
| Stack | PRD §29.1 | Team's choice → **static HTML + CSS + tiny JS**. (Production system itself is Laravel-mandated; mock-up is flexible.) |
| Em-dashes | PRD §35.2 | Banned anywhere in deliverable; pre-flight grep |
| Sample personas | PRD §28 | Azman (Pemohon), Mariam (Pengurus Sistem), Halim (Pemandu) for TK |

## 4. Deliverable structure

```
kpk-sistemdalaman/
├─ README.md                           NEW · how to run + screenshot
├─ docs/superpowers/specs/             this file
├─ sources/                            PRD (existing)
├─ source/                             NEW · prototype HTML
│  ├─ index.html                       SSO hub (SH-01)
│  ├─ login.html                       credentials
│  ├─ mfa.html                         OTP
│  ├─ assets/
│  │  ├─ tokens.css                    palette, type scale, spacing
│  │  ├─ components.css                buttons, inputs, chips, tables, cards, modals
│  │  ├─ app.css                       shell, sidebar, topbar, slide-over, mobile drawer
│  │  ├─ app.js                        modal/dropdown/tab/slide-over/role-switcher
│  │  ├─ data.js                       PRD §15.5 sample data (vehicles, bookings, users)
│  │  └─ icons.svg                     sprite from Heroicons / Tabler
│  └─ tk/
│     ├─ tk-02-dashboard-pemohon.html
│     ├─ tk-03-dashboard-pengurus.html
│     ├─ tk-04-borang-tempahan.html
│     ├─ tk-05-senarai-tempahan.html
│     ├─ tk-06-detail-tempahan.html
│     ├─ tk-07-kalendar.html
│     ├─ tk-08-kelulusan-inbox.html
│     ├─ tk-09-pengurusan-kenderaan.html
│     ├─ tk-10-profil-kenderaan.html
│     ├─ tk-11-penugasan-pemandu.html
│     ├─ tk-12-tugasan-pemandu.html
│     ├─ tk-13-laporan.html
│     ├─ tk-14-pengguna-peranan.html
│     ├─ tk-15-notifikasi.html         (anchor target; slide-over lives in shell)
│     ├─ tk-16-mobile-borang.html
│     └─ tk-17-mobile-dashboard.html
└─ screenshots/                        FIXED structure per PRD §30
   ├─ desktop/
   └─ mobile/
```

Naming for screenshots (PRD §31.2): `{system}-{screen}-{shortname}.png`, e.g. `tk-04-borang-tempahan.png`.

## 5. Design tokens

### 5.1 Color (`tokens.css`)

```css
:root {
  /* Primary — PRD §9.1 */
  --c-navy:        #0a1e5c;
  --c-brightblue:  #1e4fd6;
  --c-orange:      #ff6b1a;
  --c-bluepale:    #c7d7ff;
  --c-bluebg:      #e8efff;
  --c-orangepale:  #ffcea6;
  --c-orangebg:    #fff2e8;

  /* Neutrals — PRD §9.2 */
  --n-900: #0f172a;
  --n-700: #334155;
  --n-500: #64748b;
  --n-300: #cbd5e1;
  --n-200: #e2e8f0;
  --n-100: #f1f5f9;
  --n-50:  #f8fafc;
  --n-0:   #ffffff;

  /* Status — PRD §9.3 */
  --s-success: #15803d;
  --s-warning: #b45309;
  --s-danger:  #b91c1c;
  --s-info:    #1e4fd6;

  /* Tiered — PRD §9.4 (archive age, vehicle class) */
  --t-1: #0a1e5c;
  --t-2: #1e4fd6;
  --t-3: #6b8aff;
  --t-4: #c7d7ff;

  /* Spacing */
  --sp-1:4px;  --sp-2:8px;  --sp-3:12px; --sp-4:16px;
  --sp-6:24px; --sp-8:32px; --sp-12:48px; --sp-16:64px;

  /* Radius */
  --r-sm:4px; --r-md:8px; --r-lg:12px;

  /* Elevation */
  --e-sm: 0 1px 2px rgba(10,30,92,0.06);
  --e-md: 0 4px 12px rgba(10,30,92,0.08);
  --e-lg: 0 12px 32px rgba(10,30,92,0.12);

  /* Type */
  --f-sans: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --fs-12:12px; --fs-13:13px; --fs-14:14px; --fs-16:16px;
  --fs-18:18px; --fs-22:22px; --fs-28:28px; --fs-36:36px;
}
```

### 5.2 Status chip → color map

| Status | Background | Text |
|---|---|---|
| Draf | `--n-100` | `--n-700` |
| Baharu / Dihantar | `--c-bluepale` | `--c-navy` |
| Menunggu Kelulusan | `--c-orangepale` | `--s-warning` |
| Diluluskan / Dalam Perjalanan | `#dcfce7` | `--s-success` |
| Selesai | `--c-bluebg` | `--c-navy` |
| Ditolak / Dibatalkan | `#fee2e2` | `--s-danger` |

## 6. Component inventory (`components.css`)

- **Button** — primary-orange, secondary-blue, ghost, danger, icon-only. Sizes sm/md/lg. Icon-left slot.
- **Input** — text, select, date, time, textarea, file. Error state + helper text + label + required asterisk.
- **Status chip** — pill, 12px text, color per §5.2.
- **Table** — sortable header (caret), sticky first col on overflow, row hover `--n-50`, zebra optional, pagination footer, empty state slot, density toggle (skipped for prototype).
- **Card** — metric (KPI), list-item, detail-block. Border `--n-200`, radius `--r-md`, shadow `--e-sm`.
- **Modal** — sm (confirm), md (form), lg (side-by-side). Backdrop rgba(10,30,92,0.5). Focus-trap not required for prototype.
- **Side-rail nav** — expanded 240px / collapsed 56px. Active item: navy bg + white text + 3px orange left border.
- **Topbar** — 56px. Breadcrumbs · search (`Ctrl+K` hint, no real search) · notif bell w/ badge · avatar dropdown.
- **Toast** — success/error/info. Top-right. Auto-dismiss 4s.
- **Slide-over** — right edge, 400px wide, used for TK-15 Pusat Notifikasi from any page.
- **Form layout** — 2-col desktop / 1-col mobile, section dividers, sticky action footer with cancel + primary.

## 7. App shell + navigation

### 7.1 Shell anatomy

```
┌─────────────────────────────────────────────────────────┐
│ Topbar 56px · crumbs · search · notif · avatar          │
├──────┬──────────────────────────────────────────────────┤
│      │  Page                                            │
│ Side │   h1 + subtitle                                  │
│ rail │   primary CTA (orange) top-right                 │
│ 240  │   content                                        │
│  px  │                                                  │
│ ─── │                                                  │
│ Sys  │                                                  │
│ swit │                                                  │
└──────┴──────────────────────────────────────────────────┘
```

### 7.2 Side-rail TK (Pemohon visible items)
- Dashboard (TK-02)
- Tempah Baharu (TK-04)
- Tempahan Saya (TK-05)

Pusat Notifikasi (TK-15) accessed via topbar bell from any page, all roles.

### 7.3 Side-rail TK (Pengurus Sistem visible items)
- Dashboard (TK-03)
- Kelulusan Inbox (TK-08) — with count badge
- Kalendar Ketersediaan (TK-07)
- Pengurusan Kenderaan (TK-09)
- Penugasan Pemandu (TK-11)
- Laporan & Statistik (TK-13)
- Pengurusan Pengguna (TK-14)

### 7.4 Side-rail TK (Pemandu visible items, mobile-first)
- Tugasan Saya (TK-12)

### 7.5 Role switcher
Topbar dropdown swaps active persona + visible side-rail. Demo affordance only.

### 7.6 System switcher (side-rail footer)
Dropdown → TK (active), PS (disabled, "Akan Datang"), ALP (disabled, "Akan Datang"), Hab Sistem (→ SH-01).

## 8. Sitemap (this pass)

```
SH-01  SSO hub
  ├─ login.html
  ├─ mfa.html
  └─ index.html → TK tile (live)  | PS, ALP tiles ("Akan Datang")

TK
  Pemohon:       TK-02, TK-04, TK-05, TK-06
  Pengurus:      TK-03, TK-07, TK-08, TK-09, TK-10, TK-11, TK-13, TK-14
  Pemandu:       TK-12
  Shared:        TK-15 (slide-over from any page)
  Mobile:        TK-16, TK-17
```

## 9. Screen briefs

### 9.1 Shared

| ID | Page | Anchor elements |
|---|---|---|
| SH-01 | SSO hub | 3 tiles (TK live, PS/ALP disabled), recent activity strip, greeting card |
| LOGIN | Credentials | Split 42/58: left navy gradient + crest + tagline, right card (email, kata laluan, "Lupa kata laluan", language toggle MS/EN) |
| MFA | OTP | 6-digit input boxes auto-advance, 30s countdown + resend, recovery link |
| TK-15 | Pusat Notifikasi | Slide-over right 400px, grouped Hari Ini / Minggu Ini / Lebih Awal, mark-read, deep link |

### 9.2 TK (per PRD §15.4, condensed)

| ID | Screen | Primary content |
|---|---|---|
| TK-01 | Login w/ MFA | Reuse shared LOGIN→MFA |
| TK-02 | Dashboard Pemohon | KPI cards: tempahan aktif, menunggu kelulusan, selesai bulan ini. CTA "Tempah Sekarang" orange. Recent bookings table. |
| TK-03 | Dashboard Pengurus | KPI: permohonan baharu, pending review, kenderaan keluar, kenderaan tersedia. Approval-queue preview. Utilization mini-chart (SVG stub). |
| TK-04 | Borang Tempahan Baharu | 4 sections: Maklumat Pemohon (auto-fill), Butiran Perjalanan, Pilihan Kenderaan (live availability dropdown), Lampiran. Sticky footer: Simpan Draf, Hantar. |
| TK-05 | Senarai Tempahan Saya | Tabbed table: Semua / Aktif / Selesai / Draf. Filters: tarikh range, status, destinasi. |
| TK-06 | Detail Tempahan | 2-col: left = state-machine timeline, right = data panel + audit trail tail. Actions per state. |
| TK-07 | Kalendar Ketersediaan | Week-view: rows=kenderaan, cols=hari × jam. Cells colored by vehicle-class tier (`--t-1..--t-4`). Click cell → quick-book modal. |
| TK-08 | Kelulusan Inbox | Master-detail: list left, preview right. Bulk-select + bulk-approve. Reject modal requires "Sebab". |
| TK-09 | Pengurusan Kenderaan | CRUD table: no.plate, jenis, status, last service. Row → TK-10. CTA "Tambah Kenderaan". |
| TK-10 | Profil Kenderaan | Hero card top. Tabs: Maklumat / Log Penyelenggaraan / Sejarah Tempahan. |
| TK-11 | Penugasan Pemandu | Drag-list left (approved bookings) → drop on driver card right. Click-to-assign fallback. |
| TK-12 | Senarai Tugasan (Pemandu) | Mobile-first cards: today's job hero + upcoming. Buttons: "Mula Perjalanan", "Tamat Perjalanan". |
| TK-13 | Laporan & Statistik | Filter bar + 4 chart cards (SVG static): utilization, jenis, destinasi ranking, jam puncak. Export PDF/CSV stub. |
| TK-14 | Pengurusan Pengguna & Peranan | User table + role-matrix modal (checkbox grid modul × peranan). |
| TK-15 | Pusat Notifikasi | Slide-over (shared shell). |
| TK-16 | Mobile: Borang Tempahan | Single-col stacked, accordion sections, sticky CTA. |
| TK-17 | Mobile: Dashboard | KPI stack, swipeable recent strip, FAB "Tempah". |

## 10. State machine — Tempahan status

```
Draf → Dihantar → Menunggu Kelulusan → Diluluskan ⇄ Dalam Perjalanan → Selesai
                                     ↘ Ditolak
                  ↘ Dibatalkan (any pre-approval state)
```

Chip color per §5.2. Action buttons per state (Hantar from Draf, Batal from Dihantar, Mula/Tamat Perjalanan from Diluluskan, etc.).

## 11. Demo affordances (static-prototype)

- Forms never POST. "Hantar" → toast success → redirect to next logical screen.
- Role switcher in topbar swaps demo persona (Azman / Mariam / Halim).
- Modals/slide-overs open via `[data-open="#id"]` selector, ~10 lines JS.
- Tables pre-populated from PRD §15.5 sample data; no filtering logic needed (filters render but inert).
- Charts: SVG static, not data-bound.
- "Akan Datang" stubs for PS / ALP system tiles — disabled state, tooltip.

## 12. Responsive (PRD §14)

| Breakpoint | Behavior |
|---|---|
| `≥1024px` | Full shell: side-rail 240px + content + topbar 56px |
| `<1024px` | Side-rail collapses to 56px icon-only; tables horizontal scroll |
| `<768px` | Side-rail → off-canvas drawer behind hamburger; tables → card list; forms → single-col; sticky CTA bar bottom |
| Touch targets | ≥44×44 px |

## 13. Sample data (PRD §15.5, §28)

Pre-populate `assets/data.js` with:
- 8 vehicles (mix: Toyota Vios sedan, Hilux pickup, Hiace van, Civic), plate numbers `WPK xxxx K`
- 12 bookings across all statuses, dates spanning 2026-05-15 to 2026-06-10
- 4 drivers including Halim bin Saidin
- 6 users: Azman (Pemohon), Mariam (Pengurus Sistem), Halim (Pemandu), plus 3 more for table demo

Names: PRD §28 personas + plausible Malay names (Aisyah, Faiz, Lim, Suhaila). No real KPK staff. No em-dashes anywhere.

## 14. Acceptance criteria (PRD §33, scoped to this pass)

- All 22 screens render at 1440×900 desktop with no horizontal scroll.
- All shell pages render at 390×844 mobile without overflow.
- Side-rail nav highlights active item correctly per current page.
- Role switcher changes visible nav items + persona name in topbar.
- Notification slide-over opens from any page's bell icon.
- Login → MFA → SSO hub → TK dashboard navigable without errors.
- Zero em-dashes (`—` U+2014) anywhere in source (grep check).
- Zero company-identity markers (logo, name, email domain).
- Inter font loads (self-hosted woff2 or Google Fonts).
- All status chips visually distinct per §5.2.

## 15. Open follow-ups (post-spec, raised in plan phase)

- Self-host Inter vs Google Fonts CDN (offline screenshot requirement).
- Drag-drop on TK-11 — vanilla JS HTML5 DnD or click-to-assign only?
- TK-07 calendar: static week view or interactive month navigation?
- Generic gov crest source (placeholder SVG or none — text mark only)?
- Screenshot dimensions: PRD §29.3 to confirm (default 1440×900 desktop / 390×844 mobile).
