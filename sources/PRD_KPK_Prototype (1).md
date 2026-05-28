# PRD · KPK Internal Systems Prototype

> Product Requirements Document for the Lampiran T2 mock-up deliverable
> **Tender:** KPK SH 05/2026 · No. Sebut Harga QT260000000013214
> **Client:** Kementerian Perladangan dan Komoditi (KPK), Bahagian Pengurusan Maklumat
> **Document version:** 1.0 · Draft for internal team review

---

## 0. Document Control

### 0.1 Purpose
This PRD instructs the internal design and prototype team to build a **clickable HTML prototype** covering three KPK internal systems, then export it as the static screen artefacts that will be embedded into the official **Lampiran T2 (Cadangan Reka Bentuk / Mock-Up)** PDF submitted with the tender response.

This document is the single source of truth for:
- What screens to build
- How they should look
- What content they should contain
- How they integrate with the wider proposal design system
- How the team will know the work is done

### 0.2 Audience
- Lead product designer
- UI/UX designers (2 to 3 people)
- Front-end engineers building the prototype
- Proposal writer responsible for the surrounding narrative
- Project manager driving the tender response
- Reviewer / sign-off owner

### 0.3 Out of scope of this PRD
- Backend implementation of the actual KPK systems
- Database schema, infrastructure, hosting
- The full tender response (Borang T1, T3, T4, T5, T6, K5 and the technical narrative)
- Anything inside the financial response

### 0.4 Glossary
| Term | Meaning |
| --- | --- |
| KPK | Kementerian Perladangan dan Komoditi (Ministry of Plantation and Commodities, Malaysia) |
| BPM | Bahagian Pengurusan Maklumat (Information Management Division, system administrator owner) |
| BKPP | Bahagian Khidmat Pengurusan dan Pembangunan |
| PSM | Pejabat Sumber Manusia / Pengurusan Sumber Manusia |
| ALP | Ahli Lembaga Pengarah (Board Member) |
| URS / BRS | User / Business Requirement Study |
| UAT / FAT | User Acceptance Test / Final Acceptance Test |
| KRISA | Garis Panduan Pembangunan Aplikasi Kerajaan |
| RBAC | Role-Based Access Control |
| MFA | Multi-Factor Authentication |
| PQC | Post-Quantum Cryptography |
| SST | Surat Setuju Terima (Letter of Acceptance) |
| Lampiran T2 | Tender appendix requiring the mock-up submission |
| Mock-up / Prototype | The visual artefact we are producing, used interchangeably here |

---

# PART A · STRATEGIC CONTEXT

## 1. Executive Summary

### 1.1 The ask in one paragraph
KPK is procuring the build of three internal applications over 12 months: a vehicle booking system, a mail movement system, and a board member management system. The tender requires every bidder to submit, as part of Lampiran T2, a mock-up of the **main interface** of each of the three systems. Our prototype must do far more than meet the literal requirement. It must convince the evaluation panel that we already understand their workflow, that our visual language is clean and government-appropriate, and that we can ship modern responsive applications using the mandated Laravel / PHP / MySQL stack.

### 1.2 Why we are going beyond the minimum
The tender literally requires one mock-up screen per system. Three screens. We will build approximately **30 to 45 screens** across the three systems, organised as a clickable prototype, then surfaced in Lampiran T2 with narration. Reasoning:

- Evaluators read dozens of bids. The bidder who shows the deepest workflow understanding scores higher on technical evaluation.
- Clause 32 of the SOC requires URS and design documentation deliverables. A rich prototype is **evidence we already think this way** and lowers the perceived delivery risk for the client.
- The PQC-ready, MFA, RBAC, archive, integration and audit-trail requirements are easier to *show* in a UI than to *describe* in prose.

### 1.3 Three sharp goals for the prototype
1. **Show competence:** The UI must feel like government-grade software that is genuinely usable, not a slide deck.
2. **Show workflow mastery:** Every screen must map to a real module listed in the SOC and reflect the actor flow in Lampiran T6.
3. **Show consistency:** All three systems must share a single design language so KPK sees them as a coherent product family, not three random apps.

### 1.4 What success looks like at submission
- One clickable HTML prototype, hosted internally and demonstrable to the team
- A folder of high-resolution PNG screenshots for each screen
- A Lampiran T2 PDF (landscape A4) embedding the screenshots with narration, per the wider proposal design system
- Zero appearance of our company name, logo, or any other identity marker anywhere in the deliverable
- Zero em-dashes anywhere in the deliverable

---

## 2. Tender Background

### 2.1 Procurement reference
- **Tender number:** KPK SH 05/2026
- **No. Sebut Harga:** QT260000000013214
- **Procuring entity:** Bahagian Pengurusan Maklumat, Kementerian Perladangan dan Komoditi
- **Title:** Sebut Harga Perolehan Perkhidmatan Pembangunan Sistem Aplikasi Dalaman Kementerian Perladangan dan Komoditi (KPK) Bagi Tempoh 12 Bulan

### 2.2 Scope of the underlying engagement
- Build, install, test, certify, train, and warranty-support three internal KPK systems
- Build duration: **nine (9) months** from SST signature
- Warranty: starts post-go-live, three (3) months
- Total engagement: twelve (12) months
- Hosting: Pusat Data Kerajaan Malaysia (government data centre), specified at URS/BRS sessions
- Domain and SSL: registered under the government name

### 2.3 The three systems and their phasing
| Phase | System | Duration in SOC | Owner Division |
| --- | --- | --- | --- |
| Fasa 1 | Sistem Tempahan Kenderaan (Vehicle Booking) | 3 months | Pengurusan Pengangkutan |
| Fasa 1 | Sistem Pergerakan Surat (Mail Movement) | 2 months | BKPP, via Unit Registri |
| Fasa 2 | Sistem Ahli Lembaga Pengarah KPK (Board Member) | 4 months | Bahagian Pengurusan Sumber Manusia |

Then UAT, FAT, training, warranty, and documentation across the remaining months.

### 2.4 Mandatory technology stack
- Framework: **Laravel** (latest stable, open source)
- Language: **PHP** (latest stable)
- Database: **MySQL** (latest stable)
- Server OS: **Windows**
- Browsers: **Firefox, Chrome, Edge** (latest)
- **Mobile responsive** (mandatory)
- **PQC-ready** cryptography path
- **MFA or security question** at login
- **SSL** on production domain
- **Audit trail** for current year plus prior year minimum
- **Archive** capable of retaining records for at least four (4) years in cold storage
- **Notification** via email, WhatsApp, SMS, and in-system as required

### 2.5 What Lampiran T2 literally requires
Quoting the appendix: *"Penyebut Harga WAJIB menyediakan satu (1) cadangan rekabentuk/mock-up bagi antaramuka halaman utama ketiga-tiga sistem."* Plus the standing rule: *"DILARANG memaparkan sebarang nama syarikat, logo, atau sebarang pengenalan identiti syarikat di dalam dokumen ini."*

Translation: one mock-up of the main page per system, with no bidder identity visible. We will exceed this by depth, not by ignoring the rule on identity.

---

## 3. Why the Prototype Matters to Win

### 3.1 Where the prototype scores in evaluation
Public sector technical evaluations weight mock-up quality through criteria like:
- Understanding of the requirement (does the bidder grasp the workflow?)
- User experience design (does it look usable?)
- Mobile responsiveness (visible in the mock-up)
- Module coverage (are all listed modules represented?)
- Security awareness (is MFA, audit log, role separation visible?)

A strong prototype lifts marks across all of these.

### 3.2 The unfair advantage we are buying
Most bidders submit:
- Three half-baked mock-up images
- Generic dashboard templates pulled from a Figma marketplace
- No narrative tying screen to module

We will submit:
- A coherent design language across all three systems
- Real workflows traced from Lampiran T6
- Realistic Malay-language sample data
- Module coverage visible at a glance
- Mobile views shown alongside desktop
- Narration in the surrounding pages explaining the design rationale

This is what closes the gap between an average score and a top score on technical evaluation.

### 3.3 What loses points
- Visible Lorem Ipsum
- English-only labels (the system is for Malaysian civil service)
- Inconsistent fonts and colors across the three systems
- Flat icon sets that look like a 2014 admin template
- Overlapping or clipped elements at screenshot resolution
- Any visible company identity, watermark, or logo

---

## 4. Prototype Philosophy

### 4.1 Design DNA, in one breath
Refined navy, blue, and orange palette. Poppins font. Clean white backgrounds. Generous whitespace. Borders over fills. Visible state. Honest icons. No gradients on data surfaces. No drop shadows on content cards. The look should feel like a careful government product, not a fintech landing page.

### 4.2 Principles, applied
1. **Workflow first, decoration last.** Every screen exists because a real user role does a real task on it.
2. **Show the role.** A small role chip in the top bar tells the evaluator who is logged in for each screen.
3. **Show the module.** A breadcrumb or section label maps each screen back to a module in the SOC.
4. **Show the state.** Status pills, badges, and color-coded chips communicate what is happening at a glance.
5. **One bold action per screen.** Primary buttons are orange. Secondary actions are outlined blue. Destructive actions are outlined red.
6. **Density without claustrophobia.** Use grids and tables, but keep row height comfortable (44 to 56 pixels at native zoom).
7. **Accessibility is non-optional.** Contrast must pass WCAG AA. Tap targets must be at least 40 pixels on mobile.
8. **Malay is the primary language.** English appears only in technical terms (SSO, MFA, RBAC) and in column headers like ID.

### 4.3 Tone of voice in copy
- Direct, polite, neutral
- Short labels, never sentences in buttons
- "Hantar" not "Hantarkan permohonan tempahan ini sekarang"
- Error states are corrective, not blaming: "Tarikh tamat mesti selepas tarikh mula"
- Confirmation modals use plain Malay: "Pasti ingin batalkan tempahan ini?"

---

# PART B · SCOPE AND DELIVERABLES

## 5. In-Scope Screen Inventory

Screen priority follows MoSCoW: **M = Must build**, **S = Should build**, **C = Could build if time permits**.

### 5.1 Sistem Tempahan Kenderaan (Vehicle Booking)
| # | Screen | Priority | Module mapped |
| --- | --- | --- | --- |
| TK-01 | Login with MFA | M | Keselamatan & Akses |
| TK-02 | Dashboard (Pemohon view) | M | Dashboard |
| TK-03 | Dashboard (Pengurus Sistem view) | M | Dashboard |
| TK-04 | Borang Tempahan Baharu (multi-step) | M | Tempahan / Permohonan |
| TK-05 | Senarai Tempahan Saya | M | Tempahan / Permohonan |
| TK-06 | Detail Tempahan with timeline | M | Tracking |
| TK-07 | Kalendar Ketersediaan Kenderaan | M | Penjadualan / Calendar |
| TK-08 | Kelulusan inbox (Pengurus Sistem) | M | Kelulusan Tempahan |
| TK-09 | Pengurusan Kenderaan (CRUD list) | S | Pengurusan Kenderaan |
| TK-10 | Profil Kenderaan with maintenance log | S | Penyelenggaraan Kenderaan |
| TK-11 | Penugasan Pemandu screen | S | Pengurusan Pemandu |
| TK-12 | Senarai Tugasan (Pemandu view) | S | Pengurusan Pemandu |
| TK-13 | Laporan & Statistik with charts | S | Laporan & Statistik |
| TK-14 | Pengurusan Pengguna & Peranan | C | Pengurusan Pengguna |
| TK-15 | Notifikasi center (slide-over) | C | Notifikasi |
| TK-16 | Mobile view: borang tempahan | M | Mobile responsive proof |
| TK-17 | Mobile view: dashboard | M | Mobile responsive proof |

### 5.2 Sistem Pergerakan Surat (Mail Movement)
| # | Screen | Priority | Module mapped |
| --- | --- | --- | --- |
| PS-01 | Login with MFA | M | Keselamatan & Akses |
| PS-02 | Dashboard (Setiausaha Pejabat view) | M | Dashboard |
| PS-03 | Daftar Surat Masuk (form) | M | Pengurusan Rekod Masuk |
| PS-04 | Daftar Surat Keluar (form) | M | Pengurusan Rekod Keluar |
| PS-05 | Inbox Bahagian (list with filters) | M | Pengedaran & Inbox Bahagian |
| PS-06 | Detail Surat with action history | M | Tracking Rekod |
| PS-07 | Edaran Surat (multi-bahagian selector) | M | Pengedaran & Inbox Bahagian |
| PS-08 | Semakan Duplikasi modal | M | Semakan & Pengesahan Rekod |
| PS-09 | Kemaskini Status & Tindakan | S | Kemaskini Status & Tindakan |
| PS-10 | Carian Lanjutan (advanced search) | S | Pengurusan Rekod Bahagian |
| PS-11 | Audit Trail viewer | S | Audit & Log Sistem |
| PS-12 | Arkib Rekod (read-only archive) | S | Arkib Rekod |
| PS-13 | Laporan & Statistik | S | Laporan & Statistik |
| PS-14 | Pentadbiran Sistem | C | Pentadbiran Sistem |
| PS-15 | Mobile view: daftar surat masuk | M | Mobile responsive proof |
| PS-16 | Mobile view: inbox bahagian | M | Mobile responsive proof |

### 5.3 Sistem Ahli Lembaga Pengarah KPK (Board Member)
| # | Screen | Priority | Module mapped |
| --- | --- | --- | --- |
| ALP-01 | Login with MFA | M | Pengguna & Peranan |
| ALP-02 | Dashboard (Penyedia view) | M | Dashboard |
| ALP-03 | Dashboard (Pelulus view) | M | Dashboard |
| ALP-04 | Pengurusan Template Jawatan | M | Pengurusan Template |
| ALP-05 | Profil Calon (tabbed form: peribadi, pendidikan, pengalaman, politik, sosial, sejarah) | M | Profil Calon |
| ALP-06 | Penyediaan Pencalonan (wizard) | M | Penyediaan & Penyerahan Pencalonan |
| ALP-07 | Kelulusan inbox with stack of pencalonan | M | Kelulusan |
| ALP-08 | Detail Pencalonan side-by-side with profil | M | Kelulusan |
| ALP-09 | Pengurusan Tempoh Lantikan with countdown chips | M | Pengurusan Tempoh Lantikan |
| ALP-10 | Senarai Jawatan Kosong | S | Pengurusan Tempoh Lantikan |
| ALP-11 | Carta Hierarki Lembaga Pengarah | S | Pengurusan Template |
| ALP-12 | Laporan Pelantikan | S | Laporan & Statistik |
| ALP-13 | Audit Log viewer | S | Audit & Log Sistem |
| ALP-14 | Notifikasi peringatan tamat tempoh | S | Notifikasi |
| ALP-15 | Mobile view: profil calon | M | Mobile responsive proof |
| ALP-16 | Mobile view: kelulusan inbox | M | Mobile responsive proof |

### 5.4 Cross-system shared screens
| # | Screen | Priority | Purpose |
| --- | --- | --- | --- |
| SH-01 | Hub portal (landing after SSO) | M | Single sign-on landing showing all three system tiles |
| SH-02 | Profil Pengguna | S | Personal profile, password change |
| SH-03 | Pusat Notifikasi unified | C | Combined notifications across systems |
| SH-04 | 404 / Permission denied / Empty state set | M | Negative-path coverage |

**Total in-scope screens:** roughly 50 screen states. Critical Must-build count: **30**. The Should and Could items expand the prototype depth if time allows.

---

## 6. Out of Scope

- Backend logic, database, API calls (the prototype is front-end only with stubbed data)
- Login authentication actually verifying credentials (the MFA screen is visual only)
- Real file upload functionality
- Real chart computation (charts use static SVG with realistic-looking data)
- Print-friendly layouts (we only need on-screen plus mobile)
- Browser support beyond Chrome, Firefox, Edge (we test in Chrome only for prototype)
- The wider tender narrative (other Lampiran responses)

---

## 7. Deliverable Specifications

### 7.1 The prototype itself
The prototype is a **fidelity contract, not a stack contract**. The team picks the tool. What the prototype must *do* is fixed; *how* it is built is open.

**Acceptable approaches (pick one, or mix):**
- High-fidelity design files in Figma, Sketch, Adobe XD, Penpot or equivalent, with one frame per screen and clickable hotspots between them
- A real coded prototype in any modern web stack (vanilla HTML+CSS+JS, React, Vue, Svelte, Next.js, Astro, Webflow, Framer, take your pick)
- A hybrid: design everything in Figma, code only the signature screens for the live demo

**Non-negotiables regardless of tool:**
- One artefact per screen ID in the inventory (Part 5), at the priority assigned (Must / Should / Could)
- Desktop screens designed for **1440x900** viewport
- Mobile screens designed for **390x844** viewport (iPhone 14 class)
- The design tokens, type scale, components, and copy specified in Parts 9 to 13 are followed faithfully regardless of tool
- Every Must-build screen can be demonstrated end-to-end in an internal walkthrough (clickable in Figma prototype mode, or live in browser if coded)
- The prototype must export cleanly to high-resolution PNG for the screenshot bundle (Part 7.2)

**Fidelity expectations:**
- Visual: pixel-final. No grey-box placeholders, no Lorem Ipsum, no "TBD" labels
- Interaction: enough to demonstrate the primary user journeys in Part K. Forms do not need to truly submit; modals and tabs do need to open and switch
- States: at minimum, a default state and one "with data" state per screen. Empty and error states are Must-build for the screens listed in Part 25

### 7.2 The screenshot bundle
- One PNG per screen at 2x retina resolution
- Naming: `system-screencode-shortname.png`, e.g. `tk-04-borang-tempahan.png`
- File sizes optimised to under 500 KB each
- Captured with no browser chrome or design-tool chrome (use Figma export, headless-browser capture, or whatever fits the chosen tool)
- Stored in `/screenshots/desktop/` and `/screenshots/mobile/`

### 7.3 The Lampiran T2 PDF
- Built using the existing tender proposal design system (landscape A4, Poppins, navy/blue/orange palette)
- One cover page in the Cover pattern (Pattern F)
- Per system: one section divider, then one page per screen using the prototype-narrative template (`template.html` provided in the design system project)
- Each screen page contains: kicker, H1, H2, lede paragraph, full-width screenshot, narration column, analogy box, footer
- No mention of company name, logo, or any identifying mark anywhere
- No em-dashes anywhere
- Page numbers sequential and correct
- Final file naming: `KPK_SH_05_2026_Lampiran_T2_Mockup.pdf`

### 7.4 Source artefacts handed over
- All design or code source for the prototype (Figma file link, repo URL, or whatever the source of truth is)
- All PNG screenshots
- Final Lampiran T2 PDF
- A short README explaining how to open / run / inspect the prototype source
- The build script that generates the PDF from the Lampiran T2 HTML template
- Brand contract reference: design tokens documented per Parts 9 to 13, regardless of where they live (Figma styles, CSS variables, JSON tokens, etc.)

---

# PART C · DESIGN SYSTEM REFERENCE

## 8. Brand and Visual Language

### 8.1 Tone
Cool, calm, governmental. The user is at work, not at play. The interface should help the user finish a task and leave, not entertain them. Avoid anything that suggests SaaS, fintech, or consumer mobile.

### 8.2 Logo treatment
No bidder logo, anywhere. For the prototype itself we can use a neutral KPK-style placeholder mark in the system header: a small navy circle with the system initials inside, paired with the full system name in Poppins SemiBold. Example: a navy circle with "TK" inside, then "Sistem Tempahan Kenderaan" beside it.

When screenshots are embedded in Lampiran T2, the system header is visible. This is acceptable because it represents the client's system, not the bidder.

---

## 9. Color Palette

### 9.1 Primary colors
| Token | Hex | Usage |
| --- | --- | --- |
| `--c-navy` | #0a1e5c | App header, page titles, primary headings, dark text |
| `--c-brightblue` | #1e4fd6 | Primary accents, links, secondary buttons, normal flow arrows |
| `--c-orange` | #ff6b1a | Primary CTA button, critical accents, urgent badges |
| `--c-bluepale` | #c7d7ff | Hover states, selection backgrounds, pale borders |
| `--c-bluebg` | #e8efff | Light blue wash for info banners |
| `--c-orangepale` | #ffcea6 | Pale orange border for warning chips |
| `--c-orangebg` | #fff2e8 | Light orange wash for alert banners |

### 9.2 Neutrals
| Token | Hex | Usage |
| --- | --- | --- |
| `--c-slate` | #374151 | Body text |
| `--c-slate-2` | #4b5563 | Softer body text, sub-labels |
| `--c-slate-3` | #6b7280 | Captions, meta text |
| `--c-line` | #D7D7D7 | Dividers, table borders |
| `--c-bg` | #FAFAFB | Application background |
| `--c-card` | #FFFFFF | Card and table backgrounds |

### 9.3 Status colors
| Token | Hex | Usage |
| --- | --- | --- |
| `--c-green` | #0f9d5f | Success, approved, completed |
| `--c-amber` | #d4af37 | Pending, in-review |
| `--c-red` | #c0392b | Rejected, failed, destructive |
| `--c-gray-status` | #9ca3af | Cancelled, archived, inactive |

### 9.4 Tiered colors (for archive age, vehicle class, etc.)
| Tier | Background | Border | Text |
| --- | --- | --- | --- |
| Bronze | #fff8ed | #ffb366 | #b85500 |
| Silver | #f3f4f6 | #9ca3af | #374151 |
| Gold | #fffbea | #d4af37 | #8b6f00 |

### 9.5 Color usage rules
- One primary action per screen, orange
- Information banners use blue wash, never solid blue
- Destructive actions never use solid red fill, always outlined
- Status chips use border plus pale fill, never solid color with white text
- Hover states change background tint, not fill color

---

## 10. Typography

### 10.1 Font family
**Poppins**. The font family is the contract; how it is loaded is the team's choice (Google Fonts, self-hosted woff2, Figma installed font, Adobe Fonts, etc.). Weights used: 400 Regular, 500 Medium, 600 SemiBold, 700 Bold. No italic except for inline orange emphasis where called for in the proposal template.

### 10.2 Web type scale (prototype)
| Token | Size | Weight | Usage |
| --- | --- | --- | --- |
| Display | 28 px | 700 | Login screen system title |
| H1 | 22 px | 700 | Page title |
| H2 | 18 px | 600 | Section heading |
| H3 | 15 px | 600 | Card heading, table caption |
| Body | 14 px | 400 | Body text |
| Body Small | 13 px | 400 | Helper text, captions |
| Label | 12 px | 600 | Form labels, table headers |
| Micro | 11 px | 500 | Status chip text, footer |

### 10.3 Print type scale (proposal embedding)
Inherits from the existing design system. Lede paragraphs in 10pt, h1.title in 20pt, screen captions in 9 to 10pt. See the existing `styles.css` and `patches.css` referenced in the design system project.

### 10.4 Constraints from user feedback
- **SVG text in the proposal must not drop below 10pt.** Apply this rule to anything that appears in screenshots that will be embedded.
- Inside the prototype itself, screen-level text starts at 11 px minimum, though most interface text is 13 to 14 px.

---

## 11. Iconography

### 11.1 Library
**Lucide icons** (the open-source successor to Feather). Stroke width 1.75. Size 16 px in tables, 18 px next to labels, 20 px for primary nav, 24 px for empty states.

### 11.2 Custom icons we need
- Sistem Tempahan Kenderaan logo mark: TK
- Sistem Pergerakan Surat logo mark: PS
- Sistem Ahli Lembaga Pengarah KPK logo mark: ALP
- Use simple monogram in navy circle, no bespoke illustration

### 11.3 What to avoid
- Cartoonish icons
- Filled icons mixed with outlined icons in the same view
- Brand logos of third-party products (no Microsoft, Google, Facebook icons unless they represent a real integration)

---

## 12. Layout Grid

### 12.1 Desktop (1440 px)
- 12 columns
- 24 px gutter
- 80 px outer margin on app shell
- App shell: left rail nav 240 px, top bar 56 px, content area fluid

### 12.2 Mobile (390 px)
- 4 columns
- 16 px gutter
- 16 px outer margin
- Bottom tab bar 56 px high with 4 to 5 items

### 12.3 Spacing scale
4, 8, 12, 16, 20, 24, 32, 40, 56, 72, 96. Use these multiples consistently. No 14, 18, 22 etc.

### 12.4 Corner radius
- Buttons and chips: 6 px
- Cards: 8 px
- Modals: 12 px
- Inputs: 6 px

### 12.5 Elevation
Use very sparingly. Only modals get a real shadow: `0 12px 32px rgba(10,30,92,0.16)`. Cards in the content area use a 1 px border instead of a shadow.

---

## 13. Component Library

### 13.1 Buttons
| Variant | Style |
| --- | --- |
| Primary | Orange fill `--c-orange`, white text, 6 px radius, 40 px height |
| Secondary | White fill, blue border `--c-brightblue`, blue text |
| Tertiary | Transparent, blue text, no border |
| Destructive | White fill, red border, red text |
| Disabled | Gray fill `--c-line`, slate-3 text, no border |

### 13.2 Inputs
- Height 40 px, padding 12 px horizontal, 6 px radius
- Border `--c-line` default, `--c-brightblue` on focus, `--c-red` on error
- Helper text 13 px slate-2 below the input
- Required marker: small orange dot, not asterisk
- Label always above the input, never inside (no float-label pattern)

### 13.3 Status chips
| State | Background | Border | Text |
| --- | --- | --- | --- |
| Lulus / Diterima / Selesai | #e8f7ef | #0f9d5f | #0f9d5f |
| Menunggu Kelulusan | #fff8e8 | #d4af37 | #8b6f00 |
| Ditolak / Gagal | #fdecea | #c0392b | #c0392b |
| Sedang Diproses | #e8efff | #1e4fd6 | #1e4fd6 |
| Dibatalkan / Diarkib | #f3f4f6 | #9ca3af | #6b7280 |
| Kritikal | #fff2e8 | #ff6b1a | #b85500 |

### 13.4 Tables
- Header row: 48 px tall, slate-2 text, label weight, bluebg fill
- Body row: 56 px tall on desktop, 64 px on mobile (touch comfort)
- Zebra striping off by default. Use hover-row background `--c-bluepale` at 20 percent opacity
- Row actions appear in a dropdown menu triggered by a 3-dot icon at the row's right edge
- Sortable columns show a tiny chevron next to the header label
- Empty state: centered icon + heading + helper text + primary action

### 13.5 Cards
- 8 px radius, 1 px border `--c-line`, 16 px or 24 px inner padding
- Card title: H3, 12 px gap below, then body
- Card metadata bar at the top, optional: kicker label left, action right

### 13.6 Modals
- 480 px wide standard, 640 px wide for forms, 800 px for review
- 12 px radius, real shadow
- Backdrop: navy at 40 percent opacity
- Header: H2 title, close button at top right
- Footer: secondary action left, primary action right (right-aligned cluster)

### 13.7 Side-rail nav
- 240 px wide, white background, 1 px right border
- Logo block top: small navy circle with system monogram + system name + role chip
- Nav items: 40 px tall, 12 px icon padding, label, optional badge
- Active state: bluepale background, brightblue left border 3 px, navy text
- Hover state: light gray background

### 13.8 Top bar
- 56 px tall, white background, 1 px bottom border
- Left: breadcrumb (current section)
- Right cluster: search input, notifications bell with dot, user avatar, kebab menu
- Optional: a small "Mod Demo" chip in slate, far-right, to make clear this is a prototype during internal demos. Remove this chip before screenshotting for tender.

### 13.9 Notifications and toasts
- Toast: top-right of viewport, 360 px wide, 4 second auto-dismiss, with icon and one-line message
- Bell dropdown: list of last 8 notifications, link to "Lihat semua"

### 13.10 Forms
- Sections separated by 32 px gap and a thin slate-3 underline
- Two-column on desktop where field length permits, single column on mobile
- Field group label uses H3, 16 px gap to first field
- Submit button row: always at bottom, sticky on long forms, primary on right, "Batal" tertiary on left

---

## 14. Responsive Behavior

### 14.1 Breakpoints
| Name | Min width | Layout |
| --- | --- | --- |
| Mobile | 0 | Bottom tab bar, single column, slide-in side menu |
| Tablet | 768 | Two-column content where natural, top tab nav |
| Desktop | 1024 | Left rail nav, multi-column tables |
| Wide | 1440 | Same as desktop, more breathing room |

### 14.2 What we deliberately show in the mobile mockups
- Bottom tab navigation
- Compact form fields full-width
- Sticky primary action at bottom of screen
- Compressed list cards instead of table rows
- Modal becomes full-screen sheet

### 14.3 What stays the same
- Color palette
- Typography family
- Status chip patterns
- Empty-state layout

---

# PART D · PER-SYSTEM SPECIFICATIONS

## 15. Sistem Tempahan Kenderaan (Vehicle Booking)

### 15.1 Background
The vehicle booking system replaces the existing manual workflow of paper booking forms and log books. It manages the booking and use of office vehicles across the ministry in a systematic, centralised way. The system covers requestor application, manager approval, driver assignment, vehicle availability, and reporting.

Source of truth: Lampiran T6, pages 14 to 16.

### 15.2 User roles
| Role | Who | What they do |
| --- | --- | --- |
| Pentadbir Sistem | Technical admin (BPM) | System configuration, user management |
| Pengurus Sistem | Transport unit officer | Review applications, assign driver and vehicle, generate reports |
| Pengguna VIP | Senior officer | View reports only |
| Pemandu | Driver | View assigned tasks, mark trip start and end |
| Pemohon | Any KPK staff | Submit vehicle booking requests, track status |

### 15.3 Modules represented in the prototype
- Modul Pengurusan Pengguna & Peranan
- Modul Pengurusan Kenderaan
- Modul Tempahan / Permohonan
- Modul Kelulusan Tempahan
- Modul Dashboard
- Modul Penjadualan / Calendar
- Modul Pengurusan Pemandu
- Modul Penyelenggaraan Kenderaan
- Modul Laporan & Statistik
- Modul Notifikasi
- Modul Keselamatan & Akses (visible at login)

### 15.4 Screen specifications

#### TK-01 · Login with MFA
- **Purpose:** First screen the evaluator sees. Establish security posture immediately.
- **Layout:** Two-pane. Left pane navy gradient with system monogram and short tagline "Pengurusan Tempahan Kenderaan Kementerian". Right pane white card with: username, password, dropdown "Masuk sebagai" with role options, "Log Masuk" primary button, link "Lupa kata laluan?".
- **After login:** Second screen shows MFA. Six-digit OTP input boxes, "Hantar semula kod dalam 30 saat" helper text, primary "Sahkan" button.
- **Sample data:** Username field pre-filled `azman.bin.ibrahim@kpk.gov.my`.
- **Footer text:** "Disokong dengan ciri keselamatan MFA dan log audit penuh"

#### TK-02 · Dashboard (Pemohon view)
- **Purpose:** Show that a regular staff member can quickly request a vehicle and track existing requests.
- **Layout:** App shell. Header strip with greeting "Selamat pagi, Azman" + today's date. Below that a 3-card hero row:
  - Card 1: "Tempahan Aktif" with big number `2`, link to list
  - Card 2: "Menunggu Kelulusan" with big number `1`, link to detail
  - Card 3: "Tempahan Akan Datang" with big number `3`, link to calendar
- Primary CTA below hero: orange button "Tempah Kenderaan Baharu"
- Two-column main:
  - Left: "Tempahan Terkini" list of last 5 bookings, with status chips
  - Right: "Notifikasi" feed showing OTP code, approval notification, driver assignment notification
- Bottom: small "Tip" card explaining how to use the calendar to avoid overlap

#### TK-03 · Dashboard (Pengurus Sistem view)
- **Purpose:** Show the back-office workload at a glance.
- **Layout:**
  - 4-card metric row: "Permohonan Baharu Hari Ini" (8), "Menunggu Kelulusan" (12), "Kenderaan Digunakan" (5 of 14), "Penyelenggaraan Tertunggak" (1, orange critical chip)
  - Bigger section: "Aliran Permohonan Minggu Ini" mini bar chart showing Mon to Fri stacked bars (approved, pending, rejected)
  - "Kelulusan Pantas" inbox: top 5 pending applications, with quick approve / reject inline buttons
  - "Ketersediaan Kenderaan" snapshot table: vehicle ID, model, current status (Tersedia, Digunakan, Penyelenggaraan), driver assigned

#### TK-04 · Borang Tempahan Baharu
- **Purpose:** The signature screen. Shows our understanding of the booking workflow.
- **Layout:** Multi-step wizard with progress bar at top:
  1. Maklumat Tempahan: tarikh mula, tarikh tamat, masa mula, masa tamat, tujuan, lokasi destinasi
  2. Penumpang: jumlah penumpang, senarai nama dan jawatan penumpang (add row)
  3. Pilihan Kenderaan: list of available vehicles for the chosen window, with photo card per vehicle (Toyota Hilux, Toyota Vellfire, Perodua Bezza, Toyota Hiace), shows seat capacity, fuel type, and a "Pilih" button
  4. Pengesahan: review summary with all entered info, "Hantar Permohonan" primary button at the bottom
- Each step shows the wizard progress visually
- Validation: orange warning if end time before start time
- Right-side context panel: small calendar showing vehicle availability for the selected vehicle on the selected day, helping the user avoid clashes

#### TK-05 · Senarai Tempahan Saya
- **Purpose:** Filter and find personal bookings.
- **Layout:** Filter bar at top: status filter chips (Semua, Menunggu, Diluluskan, Dalam Perjalanan, Selesai, Dibatalkan), date range picker, search box. Table below with columns: Rujukan, Tarikh, Kenderaan, Pemandu, Status, Tindakan. Pagination at the bottom.
- Show one row with each status to demonstrate the chip variations.

#### TK-06 · Detail Tempahan
- **Purpose:** Show traceability and audit-friendliness.
- **Layout:** Header with rujukan number, status chip, kicker "Sistem Tempahan Kenderaan / Tempahan TK-2026-00214".
- Left column: trip details card (date, time, destination, passengers, purpose), then vehicle card (photo, plate, model, capacity), then driver card (name, phone, photo placeholder).
- Right column: vertical timeline showing every state change with timestamp and actor: "Dihantar oleh Azman bin Ibrahim", "Diluluskan oleh Mariam binti Sallehuddin", "Pemandu ditugaskan: En. Halim", "Tempahan dimulakan", "Tempahan ditamatkan". Future steps shown in gray with dotted line.
- Bottom: action bar with secondary "Cetak Borang" and destructive "Batalkan Tempahan" with confirmation modal.

#### TK-07 · Kalendar Ketersediaan Kenderaan
- **Purpose:** Show the prevention-of-clash workflow visually.
- **Layout:** Month or week toggle at top. For week view: 7 columns (Isnin to Ahad), rows of 14 vehicles (one per vehicle). Each cell shows colored blocks for the time range the vehicle is booked, with hover popover showing details. Color of block matches status (blue for confirmed, amber for pending).
- Left filter: vehicle type filter, driver filter.
- Right side: "Jadual Saya" filter toggle to show only the current user's bookings.

#### TK-08 · Kelulusan Inbox (Pengurus Sistem)
- **Purpose:** The approval queue.
- **Layout:** Master-detail. Left: scrollable list of pending bookings sorted by submission time, each card showing: requester name, date and time of trip, vehicle requested, purpose, age of request (e.g. "2 jam lalu"). Right: detail panel for the currently selected request, with full info plus large orange "Luluskan" and outlined red "Tolak" buttons at the bottom. Includes a comment box "Justifikasi penolakan" that becomes mandatory when Tolak is clicked.
- Counter at top: "12 menunggu kelulusan"

#### TK-09 · Pengurusan Kenderaan (CRUD list)
- **Purpose:** Cover the vehicle inventory management module.
- **Layout:** Filter bar + table with columns: No. Pendaftaran, Model, Jenis, Tahun, Kapasiti, Status, Penyelenggaraan Akan Datang. Primary "Tambah Kenderaan" button top right opens a side-sheet form.

#### TK-10 · Profil Kenderaan with maintenance log
- **Purpose:** Show the maintenance module integration.
- **Layout:** Top card with vehicle photo, plate number, model, year. Tabs: "Maklumat Asas", "Sejarah Tempahan", "Penyelenggaraan", "Insurans & Cukai". Penyelenggaraan tab shows table of past services and a card "Penyelenggaraan Akan Datang" highlighted orange if overdue.

#### TK-11 · Penugasan Pemandu
- **Purpose:** Show the driver-assignment workflow.
- **Layout:** Left: list of confirmed bookings without driver. Right: list of available drivers for the time slot, with current workload indicator (number of trips today). Drag-and-drop or click-to-assign metaphor. After assignment, the booking moves out of the unassigned list.

#### TK-12 · Senarai Tugasan (Pemandu view)
- **Purpose:** Show the driver-facing experience.
- **Layout:** Vertical card list of trips, grouped by day. Each card: time range, pickup point, passenger lead name, vehicle assigned, "Mula Perjalanan" primary button. Below the card list, a "Sejarah Hari Ini" collapsed section.

#### TK-13 · Laporan & Statistik
- **Purpose:** Demonstrate the reporting module.
- **Layout:** Filter bar: bulan, tahun, jenis kenderaan, bahagian peminta. Below: 4-card KPI row (Jumlah Tempahan, Kadar Kelulusan, Purata Tempoh Tempahan, Kenderaan Paling Sibuk). Two charts side by side: bar chart "Tempahan Mengikut Bahagian" and donut chart "Tujuan Tempahan". "Muat Turun Laporan" button cluster: PDF, Excel, CSV.

#### TK-14 · Pengurusan Pengguna & Peranan
- **Purpose:** Cover the RBAC module.
- **Layout:** Tabs: Pengguna, Peranan, Hak Akses. Pengguna tab: searchable table with name, email, bahagian, peranan, status, last login. Peranan tab: list of roles with permission matrix.

#### TK-15 · Pusat Notifikasi (slide-over)
- **Purpose:** Show notification capability touching all systems.
- **Layout:** Right-side slide-over 400 px wide. Tabs: Semua, Belum Dibaca, Penting. List of notifications with icon, message, timestamp, action link. "Tandakan semua sebagai dibaca" at the top.

#### TK-16 · Mobile view: Borang Tempahan
- **Purpose:** Proof of mobile responsiveness.
- **Layout:** Single-column form on iPhone-sized viewport. Sticky "Hantar" button at the bottom. Bottom tab bar visible.

#### TK-17 · Mobile view: Dashboard
- **Purpose:** Proof of mobile responsiveness.
- **Layout:** Stacked metric cards, then "Tempahan Terkini" list, then a Floating Action Button "+" for new booking.

### 15.5 Sample data for TK
- **Vehicles:** Toyota Hilux WPK 1234, Toyota Vellfire WPK 5678, Perodua Bezza WPK 9012, Toyota Hiace WPK 3456, Proton X70 WPK 7890.
- **Drivers:** En. Halim bin Saidin, En. Razak bin Ahmad, En. Faizal bin Mokhtar.
- **Requesters:** Azman bin Ibrahim, Siti Nurhaliza binti Othman, Tan Wei Ming, Kavitha a/p Subramaniam.
- **Approvers:** Mariam binti Sallehuddin (Pengurus Sistem), Datuk Roslan bin Hamzah (Pengguna VIP).
- **Destinations:** Putrajaya Presint 2, Kuala Selangor, KLIA, Bangunan Sultan Abdul Samad, Felda Headquarters.

### 15.6 User flow narrative (for the proposal narration)
- Pemohon Azman submits a booking for 3 October to Putrajaya for a meeting
- System checks the calendar, no clash
- Application enters the inbox of Pengurus Sistem Mariam
- Mariam reviews and approves, assigns Toyota Vellfire WPK 5678 and Pemandu Halim
- Notifications fire to Azman (email + in-system) and Halim (mobile)
- On the day, Halim sees the task on his mobile, starts the trip, ends the trip
- Trip closes, audit log records every step

---

## 16. Sistem Pergerakan Surat (Mail Movement)

### 16.1 Background
The mail movement system manages the recording and tracking of incoming and outgoing letters and documents across the ministry. The owners are the office secretaries (Setiausaha Pejabat, "PA"), administered through Unit Registri under BKPP. It replaces manual logbooks.

Source of truth: Lampiran T6, pages 3 to 8.

### 16.2 User roles
| Role | Who | What they do |
| --- | --- | --- |
| Pentadbir Sistem | Technical admin (BPM) | System configuration |
| Pengguna | Setiausaha Pejabat Bahagian, Perekod Surat | Daily letter recording, distribution |
| Pengganti | Backup PA | Same as Pengguna, with delegation |
| Pengurus | Pegawai Arkib dan Rekod | Oversight, reporting, archiving |

### 16.3 Modules represented in the prototype
- Modul Pengurusan Pengguna & Peranan
- Modul Keselamatan & Akses
- Modul Semakan & Pengesahan Rekod (duplicate check)
- Modul Pengurusan Rekod Masuk dan Keluar
- Modul Pengedaran & Inbox Bahagian
- Modul Tracking Rekod
- Modul Kemaskini Status & Tindakan
- Modul Notifikasi
- Modul Audit & Log Sistem
- Modul Laporan & Statistik
- Modul Arkib Rekod
- Modul Integrasi (visible by showing AD/LDAP at login)

### 16.4 Screen specifications

#### PS-01 · Login
- **Layout:** Same two-pane pattern as TK-01 but with PS monogram and tagline "Pengurusan Pergerakan Surat & Rekod Kementerian".
- **Twist:** Below the password field show a small "Log masuk dengan SSO Kerajaan" outlined button to demonstrate AD/LDAP integration.

#### PS-02 · Dashboard (Setiausaha Pejabat view)
- **Layout:**
  - 4-card metrics: "Surat Masuk Hari Ini" (14), "Surat Keluar Hari Ini" (6), "Belum Diedar" (3, orange critical), "Tindakan Tertunggak" (1)
  - Hero CTA row: two primary buttons side by side, "Daftar Surat Masuk" and "Daftar Surat Keluar"
  - Below: "Pergerakan Terkini" timeline card showing the latest 6 letter movements with sender, recipient, time, status

#### PS-03 · Daftar Surat Masuk
- **Purpose:** The form for logging an incoming letter.
- **Layout:** Form sections:
  1. Maklumat Surat: jenis surat, no. rujukan surat asal, tarikh surat, tarikh diterima, perkara
  2. Pengirim: nama, jawatan, agensi, alamat
  3. Penerima Cadangan: pilih bahagian destinasi (multi-select with chips)
  4. Lampiran: drag-and-drop area + list of attached files
  5. Catatan tambahan (optional)
- Primary "Daftar" button at bottom-right, "Batal" tertiary on the left
- Top right: small "Mod Cepat" toggle for power users

#### PS-04 · Daftar Surat Keluar
- **Purpose:** Form for outgoing letter.
- **Layout:** Similar to PS-03 with sections: Maklumat Surat, Pengirim Dalaman (pre-filled with user's bahagian), Penerima Luaran (agensi, alamat), Lampiran. Bottom action bar similar.

#### PS-05 · Inbox Bahagian
- **Purpose:** The shared inbox of letters routed to a bahagian.
- **Layout:** Filter bar: status (Belum Dibuka, Sedang Disemak, Tindakan Diambil, Selesai), tarikh range, jenis surat, carian kata kunci. Table columns: No. Rujukan, Tarikh, Pengirim, Perkara, Diterima Oleh, Status, Tindakan. Multi-select checkboxes for bulk action.
- Empty state for new bahagian: friendly icon and copy "Tiada surat dalam inbox. Surat akan muncul di sini apabila diedarkan."

#### PS-06 · Detail Surat
- **Purpose:** Show full history and tracking.
- **Layout:** Header: no. rujukan, jenis surat chip, status chip. Two-column body.
  - Left: surat details (pengirim, tarikh, perkara, lampiran with preview thumbnails)
  - Right: Sejarah Pergerakan vertical timeline showing every hop (daftar, edaran, terima, kemaskini, tutup) with actor and timestamp
- Action bar at bottom: Edar Semula, Kemaskini Status, Tutup Rekod (each with appropriate role guard)

#### PS-07 · Edaran Surat
- **Purpose:** Multi-bahagian distribution interface.
- **Layout:** Two-column. Left: list of bahagian, multi-select with checkboxes, search box at top. Right: selected bahagian chips, per-bahagian instructions textarea (the action expected). Bottom: "Edar Sekarang" primary, "Simpan Draf" secondary.

#### PS-08 · Semakan Duplikasi modal
- **Purpose:** Demonstrate the duplicate-check module.
- **Layout:** Modal triggered when user enters a no. rujukan that already exists. Title "Rekod hampir sama dijumpai". Body: card showing the existing record with no. rujukan, tarikh, perkara, and a small thumbnail of pengirim. Bottom: "Gunakan rekod sedia ada" primary, "Teruskan sebagai rekod baharu" secondary, "Batal" tertiary.

#### PS-09 · Kemaskini Status & Tindakan
- **Purpose:** Show the post-receipt action tracking.
- **Layout:** Side-sheet or modal. Dropdown for new status (Dalam Tindakan, Selesai, Memerlukan Susulan), tarikh tindakan, catatan textarea, "Simpan" primary button. Below the form, the existing action history as a vertical list.

#### PS-10 · Carian Lanjutan
- **Purpose:** Power-user search.
- **Layout:** Form with multiple filters: julat tarikh, jenis surat, pengirim, penerima, status, bahagian, kata kunci dalam perkara, kata kunci dalam lampiran. Results table below.

#### PS-11 · Audit Trail viewer
- **Purpose:** Show the audit & log module.
- **Layout:** Filter bar: pengguna, tindakan, julat tarikh. Table: timestamp, pengguna, peranan, tindakan, objek terlibat, alamat IP. Default sort: most recent first.

#### PS-12 · Arkib Rekod
- **Purpose:** Demonstrate the cold-storage archive module and the 4-year retention requirement.
- **Layout:** Banner at top: "Anda sedang melihat rekod arkib. Mod baca sahaja." Search bar with date range default to "Sebelum 2024". Results table similar to PS-05 but with a small "Diarkib" gray chip on every row.

#### PS-13 · Laporan & Statistik
- **Purpose:** Reporting module.
- **Layout:** KPI cards, charts (bar chart "Surat mengikut bulan", donut "Surat mengikut bahagian"), download buttons.

#### PS-14 · Pentadbiran Sistem
- **Purpose:** Cover the system admin module.
- **Layout:** Side tabs: Konfigurasi Sistem, Jenis Surat, Bahagian, Peranan, Notifikasi Template. Each tab shows a manageable list with CRUD.

#### PS-15 · Mobile view: Daftar Surat Masuk
- **Layout:** Single-column form, mobile keyboard friendly, sticky "Daftar" button.

#### PS-16 · Mobile view: Inbox Bahagian
- **Layout:** Stacked cards instead of table rows. Filter triggers a bottom-sheet.

### 16.5 Sample data for PS
- **Letter types:** Surat Rasmi, Memo Dalaman, Pekeliling Perkhidmatan, Notis Mesyuarat, Surat Persaraan.
- **Sample senders (external):** Jabatan Perdana Menteri, Kementerian Kewangan, Lembaga Hasil Dalam Negeri, MARDI, FELDA, MPOB.
- **Sample senders (internal):** Pejabat Menteri, Pejabat KSU, Bahagian Pengurusan Maklumat, Bahagian Khidmat Pengurusan.
- **Sample recipients (bahagian):** BPM, BKPP, Bahagian Sumber Manusia, Sektor Komoditi, Sektor Perladangan, Unit Komunikasi Korporat.
- **Sample staff:** Datin Mariam binti Sallehuddin (PA KSU), Encik Roslan bin Hamzah (Pegawai Arkib & Rekod), Cik Siti Nurhaliza (PA Bahagian).
- **Sample rujukan format:** `KPK/BPM/100-1/2/2 Jld.1 (3)` to look authentic.

### 16.6 User flow narrative
- A letter from MPOB arrives at the registry, addressed to Sektor Komoditi
- Pengguna Mariam (PA) opens "Daftar Surat Masuk"
- System detects a near-duplicate (similar rujukan logged last week), Mariam confirms it is a new letter
- Mariam fills the form, attaches the scanned PDF, selects Sektor Komoditi as recipient bahagian
- The letter appears in Sektor Komoditi's inbox
- The receiving PA marks "Diterima", updates status to "Dalam Tindakan", logs follow-up actions over the next week
- Pegawai Arkib views the full audit trail and generates a monthly report
- After 4 years the record moves to arkib automatically

---

## 17. Sistem Ahli Lembaga Pengarah KPK (Board Member)

### 17.1 Background
The board member management system is a centralised platform for managing the appointment data and service records of Board Members across KPK agencies. It supports end-to-end nomination, approval, appointment, term tracking, and reporting. Owner: Bahagian Pengurusan Sumber Manusia (PSM).

Source of truth: Lampiran T6, pages 9 to 13. This is Fasa 2 of the build (4 months).

### 17.2 User roles
| Role | Who | What they do |
| --- | --- | --- |
| Pentadbir Sistem | BPM | System configuration |
| Pengguna VIP | SUB, KSU, TKSU, SU SK Menteri | View dashboards, reports |
| Pengurus | SUB PSM, KPSU PSM | Coordinate, oversight, reporting |
| Penyelaras | PSU PSM, PPT PSM | Coordinate at officer level |
| Pengesah | KPSU or SUB di Sektor Komoditi | Verify nominations |
| Penyedia | PSU or PT di Sektor Komoditi | Prepare and submit nominations |

### 17.3 Modules represented in the prototype
- Modul Pengurusan Sistem
- Modul Pengurusan Template Jawatan
- Modul Profil Calon
- Modul Penyediaan dan Penyerahan Pencalonan
- Modul Kelulusan
- Modul Pengurusan Tempoh Lantikan
- Modul Pengguna & Peranan
- Modul Notifikasi (with the critical 30-day, 5-day, expired alerts)
- Modul Dashboard
- Modul Laporan & Statistik
- Modul Audit & Log Sistem
- Modul Arkib Rekod

### 17.4 Screen specifications

#### ALP-01 · Login
- Same pattern. Monogram ALP. Tagline "Sistem Pengurusan Ahli Lembaga Pengarah Kementerian".

#### ALP-02 · Dashboard (Penyedia view)
- **Layout:**
  - 4 metric cards: "Pencalonan Draf" (3), "Menunggu Pengesahan" (5), "Lantikan Aktif" (47), "Lantikan Akan Tamat 30 Hari" (4, orange critical chip)
  - Hero CTA: "Mula Pencalonan Baharu" primary button
  - Two columns: Left "Pencalonan Terkini" list with status. Right "Notifikasi Penting" showing the 30-day and 5-day expiry alerts as colored cards (amber and red)

#### ALP-03 · Dashboard (Pelulus view)
- **Layout:**
  - 4 metric cards: "Menunggu Kelulusan" (8, blue), "Diluluskan Bulan Ini" (12), "Ditolak Bulan Ini" (2), "Tempoh Hampir Tamat" (4, orange)
  - Inbox-style card: "Kelulusan Terkini" with thumbnails of calon avatars and quick info
  - Mini chart: "Pencalonan Mengikut Agensi" bar chart for the last 6 months

#### ALP-04 · Pengurusan Template Jawatan
- **Purpose:** Show our understanding of the Template module, which is the schema of positions per agency.
- **Layout:** Master-detail. Left: list of agencies under KPK (FELDA, MARDI, MPOB, RISDA, Lembaga Getah Malaysia, etc.). Right: per-agency template tree showing position categories (Pengurusan Tertinggi, Ahli Lembaga Pengarah) grouped by Seksyen of the relevant Akta. Add Position, Edit, Reorder buttons.

#### ALP-05 · Profil Calon (tabbed form)
- **Purpose:** The deepest screen, shows our understanding of the comprehensive candidate data.
- **Layout:** Top header card with candidate photo placeholder, name, IC, age (auto-calculated). Tabs: Maklumat Peribadi, Pendidikan, Pengalaman Kerja, Aktiviti Politik, Aktiviti Sosial, Sejarah Pelantikan.
- Each tab shows a structured form. Pengalaman Kerja and Aktiviti Politik use timeline tables with add-row capability.
- Sejarah Pelantikan tab is read-only and shows a horizontal timeline of past appointments with overlap detection.

#### ALP-06 · Penyediaan Pencalonan (wizard)
- **Purpose:** End-to-end nomination flow.
- **Layout:** Wizard with 5 steps:
  1. Pilih Calon (search existing or "Daftar Calon Baharu")
  2. Pilih Agensi & Jawatan (driven by template)
  3. Pilih Akta dan Seksyen (auto-suggested from template)
  4. Status Lantikan (politik or bukan politik radio, tarikh mula, tempoh)
  5. Pengesahan dan Penyerahan (review and submit to Pengesah)
- Show progress bar at top, save-as-draft option always available

#### ALP-07 · Kelulusan inbox
- **Layout:** Stack of pencalonan cards on the left, each showing calon photo, jawatan, agensi, submission date, age of request. Click a card to load detail on the right.

#### ALP-08 · Detail Pencalonan side-by-side
- **Purpose:** Help the Pelulus decide quickly.
- **Layout:** Two columns. Left: pencalonan summary (jawatan, agensi, akta, seksyen, status politik, tempoh cadangan). Right: candidate profile snapshot (top 3 qualifications, last 3 positions, current commitments, conflict-of-interest flags if any). Action bar at the bottom: "Luluskan" orange primary, "Tolak" red outlined, with mandatory "Justifikasi" textarea.

#### ALP-09 · Pengurusan Tempoh Lantikan
- **Purpose:** Show the critical lifecycle module with countdown chips.
- **Layout:** Table of active appointments. Columns: Nama Calon, Jawatan, Agensi, Tarikh Mula, Tarikh Tamat, Tempoh Tinggal (color-coded chip: green > 90 days, amber 30 to 90 days, orange 5 to 30 days, red < 5 days), Tindakan.
- Filter bar: by tempoh tinggal threshold, by agensi.
- Bulk action: send reminder, mark as bubar.

#### ALP-10 · Senarai Jawatan Kosong
- **Layout:** Card grid of vacant positions, one card per jawatan, showing agensi, akta seksyen, tempoh kosong, "Mulakan Pencalonan" primary button.

#### ALP-11 · Carta Hierarki Lembaga Pengarah
- **Layout:** Per agency, an org chart (top-down tree) showing Pengerusi, Timbalan, Ahli Lembaga with their photos and term-remaining chips. Click a node opens the profile.

#### ALP-12 · Laporan Pelantikan
- **Layout:** Filter bar (agensi, tarikh, status politik), KPI cards, chart "Pelantikan Mengikut Agensi", download buttons.

#### ALP-13 · Audit Log
- **Layout:** Same pattern as PS-11.

#### ALP-14 · Notifikasi peringatan tamat tempoh
- **Purpose:** Show the multi-channel notification scenario.
- **Layout:** Settings page showing notification rules with toggles: 30 hari sebelum tamat (Email + In-system), 5 hari sebelum tamat (Email + WhatsApp + In-system), tamat tempoh (Email + WhatsApp + SMS, marked critical orange).

#### ALP-15 · Mobile view: Profil Calon
- **Layout:** Single column, tabs become a horizontal scrollable strip at top.

#### ALP-16 · Mobile view: Kelulusan inbox
- **Layout:** List of pencalonan cards, tap to drill into detail. Approval action sheet at bottom.

### 17.5 Sample data for ALP
- **Agensi:** Lembaga Getah Malaysia (LGM), Lembaga Minyak Sawit Malaysia (MPOB), Lembaga Kemajuan Tanah Persekutuan (FELDA), Lembaga Pertubuhan Peladang (LPP), Pihak Berkuasa Kemajuan Pekebun Kecil Perusahaan Getah (RISDA), Institut Penyelidikan dan Kemajuan Pertanian Malaysia (MARDI).
- **Akta:** Akta Lembaga Getah Malaysia 1996, Akta Lembaga Minyak Sawit Malaysia 1998, Akta Lembaga Kemajuan Tanah Persekutuan 1956.
- **Jawatan:** Pengerusi, Timbalan Pengerusi, Ahli Lembaga, Pengarah Urusan, Ahli Tetap, Ahli Ganti.
- **Sample candidate names:** Tan Sri Dr. Ahmad bin Daud, Datuk Seri Norizan binti Hassan, Dato Lim Beng Hock, Dr. Kavitha a/p Krishnan, En. Mohd Faridz bin Yusoff.
- **Sample dates:** Tempoh lantikan typical 3 years from mula tarikh.

### 17.6 User flow narrative
- Penyedia En. Faridz from Sektor Komoditi starts a new pencalonan for a vacant ALP position at MPOB
- Picks the candidate (existing profile of Dato Lim Beng Hock), selects jawatan (Ahli Lembaga), system suggests Akta MPOB 1998 Seksyen 5
- Sets status bukan politik, tempoh 3 tahun mulai 1 Januari 2026
- Submits to Pengesah Dato Roslan
- Dato Roslan reviews the candidate profile, flags no conflict, forwards to Pelulus KSU
- KSU approves, system fires notifications to candidate via email and to BPM via in-system
- Tarikh lantikan recorded. System auto-monitors expiry, sends 30-day and 5-day reminders
- After tempoh tamat, candidate moves to "Bekas Ahli Lembaga", position appears in Senarai Jawatan Kosong

---

# PART E · CROSS-CUTTING COMPONENTS AND PATTERNS

## 18. The Login & MFA Pattern (shared by all three systems)

### 18.1 First screen: credentials
- Two-pane split, navy gradient on left with system monogram, white card on right with form
- Form fields: Pengguna ID or Email, Kata Laluan, "Masuk sebagai" dropdown with role options
- Below the form, two buttons: primary "Log Masuk", secondary outlined "Log Masuk dengan SSO Kerajaan"
- Helper text and link below: "Lupa kata laluan?" and small footer "Disahkan dengan MFA dan log audit"

### 18.2 Second screen: MFA
- Same two-pane layout
- Right card shows 6 separate digit input boxes, a "Hantar semula kod dalam 30s" countdown, and the primary "Sahkan" button
- Helper text: "Kod telah dihantar ke nombor xxxx-xxxx-1234"

### 18.3 Why this matters
- Directly addresses SOC clause 31 (MFA at login)
- Demonstrates integration awareness (SSO Kerajaan / AD-LDAP per clause 14, 22)
- Sets the security tone for the entire prototype

---

## 19. The Dashboard Pattern (shared structure)

Every system's main dashboard follows the same skeleton, so the three systems feel like one product family.

### 19.1 Anatomy
1. **Greeting strip:** "Selamat pagi, {Nama}" + today's date + role chip
2. **Metric cards row:** 4 cards. The fourth card is always the "critical attention" card in orange when there is something urgent
3. **Hero CTA:** the primary action specific to that system
4. **Two-column main:**
   - Left: most-recent activity list
   - Right: notifications feed
5. **Tip card at the bottom:** a short helpful tip about the system

### 19.2 Critical-card rule
Only one orange critical card per dashboard. If the system has multiple urgent items, group them into one card and let the user drill in.

---

## 20. The List View Pattern

Every list view in every system follows this:
- **Filter bar** at the top: status chips, date range, search input, "Tapisan Lanjutan" link
- **Table** with sortable column headers, hover row state, row actions in a kebab menu
- **Pagination** at the bottom right showing total count and current page
- **Empty state** when no records: friendly icon, headline, helper, primary action
- **Bulk action** bar appears at the top when rows are selected

---

## 21. The Form Pattern

- Sections separated by 32 px gap and a 1 px slate-3 underline below the section heading
- Two-column on desktop where the field length permits, single column on mobile
- Required indicator: small orange dot before the label
- Inline validation: error text appears below the field in red, never as a modal alert
- Save state: "Disimpan secara automatik 3 saat lalu" small caption in slate-3 below the form, for long forms only
- Submit row sticky at the bottom for long forms, otherwise inline. Primary "Hantar" on the right, "Batal" tertiary on the left.

---

## 22. The Approval Workflow Pattern

- Master-detail layout: list of pending items on the left, detail on the right
- Detail shows everything needed to decide without further navigation
- Action bar always at the bottom of the detail: green-fill or orange-fill "Luluskan", red-outline "Tolak"
- "Tolak" reveals a mandatory "Justifikasi" textarea
- After action, a toast confirms and the next item in the queue auto-loads
- Counter at the top of the list: "12 menunggu kelulusan"

---

## 23. The Notification Pattern

- **Bell icon** in the top bar, with a small dot when unread items exist
- **Slide-over panel** opens from the right, 400 px wide
- **Tabs:** Semua, Belum Dibaca, Penting
- **Each item:** icon, single-line message, timestamp, link to source
- **Empty state:** "Tiada notifikasi baharu"
- **Settings link:** at the bottom of the panel, "Tetapan Notifikasi"
- **Multi-channel display:** for ALP system, items can show small channel icons (mail, WhatsApp, SMS) to demonstrate clause 41

---

## 24. The Audit Trail Pattern

- Read-only table, default sort by timestamp descending
- Columns: Timestamp, Pengguna, Peranan, Tindakan, Objek Terlibat, Alamat IP
- Filter bar: pengguna search, tindakan dropdown, date range
- Export button cluster: CSV, PDF
- Helper banner at the top: "Audit log disimpan untuk tahun semasa dan satu tahun lepas"

---

## 25. Empty States and Error States

### 25.1 Empty state template
- 96 px illustration or icon, slate-2 stroke
- H2 heading, max 8 words
- 1-line helper text in slate-2
- Primary CTA

### 25.2 Examples
- Empty inbox: "Belum ada surat dalam inbox" / "Surat akan muncul di sini apabila diedarkan dari Unit Registri"
- No search results: "Tiada rekod sepadan" / "Cuba ubah penapis atau kata kunci"
- Permission denied (403): "Anda tidak mempunyai akses ke halaman ini" / "Hubungi pentadbir sistem untuk akses"
- Page not found (404): "Halaman tidak dijumpai"
- Network error: "Sambungan terputus. Cuba semula."

### 25.3 Error toast text rules
- One sentence, no jargon
- Direct: "Ralat. Tarikh tamat mesti selepas tarikh mula."
- Never blame the user: "Maaf, sistem mengalami masalah. Cuba semula."

---

# PART F · CONTENT AND DATA

## 26. Sample Data Guidelines

### 26.1 Why this matters
Lorem Ipsum is the single biggest tell that a prototype was rushed. Realistic, Malay-language, government-tone data is the cheapest way to look credible.

### 26.2 Rules
- All UI labels in Malay (Bahasa Melayu)
- Personal names follow Malaysian conventions: Malay (bin/binti), Chinese (3-part), Indian (a/l, a/p)
- Phone numbers in Malaysian format: 03-8888 1234 (landline), 012-345 6789 (mobile)
- Email domains end in `@kpk.gov.my`
- Dates in Malay or ISO format: "3 Oktober 2026" or "2026-10-03"
- Times in 24-hour format: "14:30"
- Currency in RM with comma separators: "RM 1,250.00"
- Reference numbers in real government format: `KPK/BPM/100-1/2/2 Jld.1 (3)`

### 26.3 Tone of the sample copy
- Polite, neutral, professional civil-service style
- Subjects feel real: "Mesyuarat Jawatankuasa Kewangan Bulanan", "Kursus Asas Audit Dalaman", "Lawatan Kerja ke Felda Jengka"

### 26.4 Diversity
- Names should reflect the demographic mix of the Malaysian civil service
- Both male and female names in roles like Pemandu, Setiausaha, Pengurus, Ahli Lembaga
- Mix of seniority titles: Datuk, Datin, Dr., En., Cik, Puan, Tan Sri (sparingly, for ALP only)

---

## 27. Malay Language Style Guide

### 27.1 Source of truth
Dewan Bahasa dan Pustaka standard Malay. When in doubt, look at how kerajaan websites like jpa.gov.my or mampu.gov.my phrase things.

### 27.2 Button labels (canonical list)
| English intent | Malay label |
| --- | --- |
| Submit | Hantar |
| Save | Simpan |
| Cancel | Batal |
| Approve | Luluskan |
| Reject | Tolak |
| Delete | Padam |
| Edit | Sunting |
| Add | Tambah |
| View | Lihat |
| Search | Cari |
| Filter | Tapis |
| Download | Muat Turun |
| Upload | Muat Naik |
| Print | Cetak |
| Export | Eksport |
| Confirm | Sahkan |
| Back | Kembali |
| Next | Seterusnya |
| Login | Log Masuk |
| Logout | Log Keluar |

### 27.3 Phrases NOT to use (sound translated)
- "Sila log masuk" → use "Log Masuk"
- "Hantarkan" → use "Hantar"
- "Tekan butang ini" → just say what the button does
- "Sila tunggu sebentar" → "Sedang dimuatkan"

### 27.4 Headings and titles
- Use noun phrases, not verb phrases: "Tempahan Kenderaan", not "Tempah Kenderaan" (unless it is a button)
- Capitalise Title Case for screen titles: "Senarai Tempahan Saya"
- Sentence case for body text and helpers

---

## 28. Sample Personas

These personas appear consistently across the prototype to give the evaluator a single thread to follow.

### 28.1 Azman bin Ibrahim (Pemohon, TK)
- Pegawai Tadbir N41 at Bahagian Pengurusan Maklumat
- Books vehicles 3 to 5 times a month for site visits
- Uses mobile and desktop interchangeably

### 28.2 Mariam binti Sallehuddin (Pengurus Sistem TK, Pengguna PS)
- Pengurus Pengangkutan N48
- Reviews 20+ bookings daily
- Also a Setiausaha Pejabat in PS context

### 28.3 En. Halim bin Saidin (Pemandu, TK)
- Pemandu R3, drives Toyota Vellfire WPK 5678
- Mobile-first user, never opens the desktop app

### 28.4 Roslan bin Hamzah (Pegawai Arkib & Rekod, PS)
- Pengurus Sistem level for PS
- Generates monthly reports for KSU

### 28.5 Faridz bin Yusoff (Penyedia, ALP)
- PPT at Sektor Komoditi
- Prepares 2 to 5 pencalonan per month

### 28.6 Datuk Norizan binti Hassan (Pelulus, ALP)
- KSU level, decides board appointments
- Uses dashboard view exclusively

---

# PART G · BUILD AND DELIVERY

## 29. Tooling

### 29.1 The team chooses the prototype tooling
There is no mandated stack for the prototype source. Pick what fits the team's strengths and the time budget. Common options and when each makes sense:

| Approach | Good when | Watch-out |
| --- | --- | --- |
| **Figma / Sketch / XD / Penpot** | Designer-heavy team, fastest path to high fidelity, hotspots cover the demo | Need discipline on components and styles to stay consistent across 50 screens |
| **Vanilla HTML + CSS + JS** | Lightweight, no build pipeline, easy to screenshot | Requires a competent front-end engineer |
| **React / Next.js / Vue / Svelte** | Real-feeling interactions, future-reusable in the actual build | Build pipeline overhead, slower screenshot capture, risk of over-engineering |
| **Webflow / Framer / Plasmic** | Visual editor with real responsive output | Subscription cost, export friction |

### 29.2 What stays locked regardless of tool
These are brand contracts, not implementation details. They apply whether the team uses Figma styles, CSS variables, design tokens JSON, or anything else:

- Color palette tokens (Part 9)
- Typography family **Poppins** and the scale (Part 10)
- Iconography library **Lucide** (Part 11). Pick the equivalent in any other library only if Lucide is unavailable in the chosen tool
- Layout grid and spacing scale (Part 12)
- Component visual specs (Part 13)
- Screen inventory IDs and priorities (Part 5)
- Malay copy, sample data, personas (Parts 26 to 28)
- Final screenshot resolution and naming (Part 7.2)
- Final Lampiran T2 PDF format (Part 7.3)

### 29.3 Screenshot capture
The capture method depends on the chosen tool. The output specification (PNG, 2x retina, 1440x900 and 390x844, named per convention) is fixed. Common patterns:
- **Figma:** Frame export at 2x
- **Sketch:** Slice export at 2x
- **Coded prototype:** Headless browser script (Playwright, Puppeteer), manual Chrome screenshots, or browser dev-tools "Capture full size screenshot"
- **Hybrid:** Whatever combination keeps the screenshot files consistent

### 29.4 Lampiran T2 PDF generation
This part is fixed because it reuses the existing tender proposal design system already in the project:
- The screenshot PNGs are embedded into `template.html` from the design system
- One HTML file per system, then `build.py` renders via Playwright to landscape A4 PDF
- `pdftk` or `pdfmerge` concatenates into the final Lampiran T2 file

### 29.5 Source control
Single repository or design file URL, referenced from the README. Branching, file structure, and PR process follow the team's normal practice. The PRD does not prescribe Git workflow.

---

## 30. Suggested Folder Structure

The structure below is a *reference template*, not a mandate. Adapt freely. The only paths that are fixed are the screenshot output paths and the proposal output path, because the build pipeline depends on them.

```
kpk-prototype/
├─ README.md
├─ source/                              # team chooses what lives here
│  └─ ...                                # Figma file link, or HTML/CSS/JS, or React app, or whatever
├─ screenshots/                         # FIXED structure - build pipeline depends on this
│  ├─ desktop/                           # naming: {system}-{screen}-{shortname}.png
│  └─ mobile/
└─ proposal/                            # FIXED - reuses the design system
   ├─ template.html
   ├─ styles.css
   ├─ patches.css
   ├─ build.py
   ├─ pages/
   │  ├─ cover.html
   │  ├─ tk/
   │  ├─ ps/
   │  └─ alp/
   └─ output/
      └─ KPK_SH_05_2026_Lampiran_T2_Mockup.pdf
```

---

## 31. Naming Conventions

### 31.1 Source files (team's choice)
Naming of source files (Figma frames, HTML files, React components, whatever) is up to the team. Use whatever convention fits the chosen tool.

### 31.2 Fixed output naming (do not deviate)
The screenshot and proposal pipeline depends on these:
- Screenshots: `{system-code}-{screen-id}-{shortname}.png` example `tk-04-borang-tempahan.png`
- Screenshot codes: `tk`, `ps`, `alp`, `sh` (shared)
- Screen IDs come from Part 5 (TK-01, PS-03, ALP-06, etc.)

### 31.3 Screen titles inside the Lampiran T2 PDF
- Kicker: `SKRIN {code}` example `SKRIN TK-04`
- H1: the actual screen name in Malay
- H2: a one-line clarifier in English or Malay

### 31.4 Final deliverable filename
`KPK_SH_05_2026_Lampiran_T2_Mockup.pdf`

---

## 32. Build Process

### 32.1 Local development
Depends entirely on the chosen tool. Document the steps in the project README so any team member can open the prototype. Examples:
- Figma: a shared link with edit or view access
- Coded prototype: standard `npm install && npm run dev` or `python3 -m http.server`, whatever the stack needs
- Webflow: project URL

### 32.2 Screenshot generation
Run whatever capture method the team chose. The output contract (Part 7.2) is the only thing that matters: PNGs at 2x retina, named per convention, sized correctly, sitting in `/screenshots/desktop/` and `/screenshots/mobile/`.

### 32.3 Lampiran T2 PDF generation
This part is fixed because it reuses the existing tender design system.
```
cd proposal
python3 build.py
# Output: KPK_SH_05_2026_Lampiran_T2_Mockup.pdf
```

### 32.4 Pre-flight check before sending the PDF
- Open every page in Adobe Reader to verify rendering
- Grep for em-dashes in the proposal HTML: `grep -R "—\|&mdash;" proposal/pages/` should return nothing
- Grep for the company name and any vendor identifier: should return nothing
- Open the PDF in a fresh Chrome window, verify no missing fonts
- Print one copy to A4 landscape, eyeball it
- Strip PDF metadata (author, producer, creator) so it does not leak the bidder's tool chain

---

# PART H · QUALITY

## 33. Acceptance Criteria

A screen is "done" when ALL of the following are true:

### 33.1 Visual
- Renders cleanly at 1440x900 with no clipping or overlap
- Renders cleanly at 390x844 (mobile)
- All text reads at the intended size
- All colors match the token palette
- All icons are from the chosen library, single stroke width
- No drop shadows except on modals
- No gradients except on the navy login pane

### 33.2 Content
- Every label is in Malay (except technical acronyms)
- Sample data is realistic and consistent with personas
- No Lorem Ipsum anywhere
- No em-dashes anywhere

### 33.3 Interaction
- Primary user journeys in Part K are demonstrable end-to-end. In coded prototype: real navigation links. In design tool: clickable hotspots between frames
- Modal dialogs and slide-overs open and close in the demo (overlay frame in design tool, or live JS in code)
- Tab components switch between content panels (alternate frames in design tool, or live JS in code)
- For coded prototypes: every clickable element has a hover and focus state
- For design-tool prototypes: hover and focus states shown as separate variant frames, at least for the primary CTAs on each screen

### 33.4 Mobile
- Layout adapts at breakpoint without horizontal scroll
- Tap targets at least 40 px
- Forms usable with on-screen keyboard

### 33.5 Accessibility
- WCAG AA color contrast for all text
- Form fields have labels and ARIA attributes
- Keyboard navigation works through the main flows

### 33.6 Cross-system consistency
- Header, side rail, top bar identical in structure across systems
- Color tokens identical
- Type scale identical
- Status chip patterns identical

---

## 34. Quality Checklist (run before submission)

| # | Check | Owner | Pass / Fail |
| --- | --- | --- | --- |
| 1 | All Must-build screens delivered | Lead designer | |
| 2 | All Must-build mobile screens delivered | Lead designer | |
| 3 | Zero em-dashes in the proposal PDF | Proposal writer | |
| 4 | Zero appearance of company name, logo, identity | Proposal writer | |
| 5 | All Malay copy passes review by a native speaker | Reviewer | |
| 6 | All sample data is consistent across screens (same name for same persona) | Lead designer | |
| 7 | All SVG text inside screenshots is at least 10 pt at final size | Lead designer | |
| 8 | Footer does not overlap content on any page | Build engineer | |
| 9 | Whitespace consistent, no page feels cramped | Lead designer | |
| 10 | Lede paragraphs reach the right edge of the screenshot box | Proposal writer | |
| 11 | Page numbers sequential and correct | Build engineer | |
| 12 | PDF opens cleanly in Acrobat Reader and Chrome | Build engineer | |
| 13 | PDF file size under 50 MB | Build engineer | |
| 14 | Mobile screens visibly demonstrate responsive design | Lead designer | |
| 15 | Each screen page narration explains: what the screen does, how it works, why it matters | Proposal writer | |
| 16 | Analogy box in proposal narration uses a familiar physical system | Proposal writer | |
| 17 | Cover page has correct tender reference, no company name | Proposal writer | |
| 18 | All hyperlinks in PDF are removed (no live links) | Build engineer | |

---

## 35. Constraints and Anti-Requirements (the Do-Nots)

### 35.1 Hard prohibitions
- **DO NOT** include the bidder's company name, logo, address, email, phone, or any identity marker anywhere in the deliverable
- **DO NOT** use the names "unijaya" or "URSB" or any other vendor-specific name
- **DO NOT** use em-dashes anywhere (use commas, periods, middot, or words like "iaitu" / "yang itu")
- **DO NOT** use SVG text smaller than 10 pt at final rendered size
- **DO NOT** overlap the footer with content on any page
- **DO NOT** use Lorem Ipsum or English-only placeholder data
- **DO NOT** use stock corporate phrases ("in today's fast-paced world", "revolutionary solution")
- **DO NOT** use gaudy gradients, drop shadows on content cards, or solid colored boxes with white text for actor labels

### 35.2 Style prohibitions
- No emoji in any production screen
- No bedazzled illustrations (no isometric cartoon people, no laptops with pie charts)
- No "trust badges", "social proof", or any consumer-marketing patterns
- No animated splash screens or loaders that look celebratory
- No skeuomorphic textures (paper, leather, etc.)

### 35.3 Workflow prohibitions
- No screens that exist purely for visual impressiveness without a real module behind them
- No invented features that the SOC does not require (we are showing competence, not over-promising)
- No system names other than the three approved ones

---

## 36. Risk Register

| # | Risk | Impact | Mitigation | Owner |
| --- | --- | --- | --- | --- |
| R1 | Mock-up reveals our company identity by accident (font, watermark, file metadata) | Disqualification | PDF strip metadata, font check, review checklist | Build engineer |
| R2 | Malay copy reads as translated, not native | Lower technical score | Native Malay speaker review pass | Reviewer |
| R3 | Screens look generic, evaluator confuses us with another bidder | Lower distinctiveness | Use the locked Design DNA consistently, lean on the navy/orange palette as a signature | Lead designer |
| R4 | We over-build and run out of time before quality polish | Submission risk | Strict MoSCoW, freeze scope by D-10 | PM |
| R5 | Screen content shows real KPK staff names by accident | Privacy and procurement risk | Use fictional personas only, document in this PRD as the canonical sample data | Lead designer |
| R6 | PDF file too large to upload via tender portal | Submission risk | Optimise PNGs, target under 50 MB | Build engineer |
| R7 | Mobile screens forgotten | Lower responsive-design score | Mobile screens are Must-build, not Should | Lead designer |
| R8 | Inconsistent design language across the three systems | Loss of distinctiveness | Single shared component library, single design system reviewer | Lead designer |
| R9 | Em-dashes slip in through copy-paste from external sources | Style violation flagged | Automated grep in pre-flight check | Build engineer |
| R10 | SVG text in screenshots renders below 10 pt after PDF export | Readability fail | Render PDF, eyeball every page, re-export oversized if needed | Build engineer |

---

# PART I · TIMELINE

## 37. Suggested Milestones

Assumes a 3-week build window. Adjust to your own tender deadline.

| Week | Days | Milestone | Deliverable |
| --- | --- | --- | --- |
| 1 | D1 to D2 | Kickoff and design system finalisation | Shared CSS tokens, components, app shell |
| 1 | D3 to D5 | Sistem Tempahan Kenderaan Must-build screens | TK-01 to TK-08 working |
| 2 | D6 to D8 | Sistem Pergerakan Surat Must-build screens | PS-01 to PS-08 working |
| 2 | D9 to D11 | Sistem ALP Must-build screens | ALP-01 to ALP-09 working |
| 3 | D12 to D14 | Mobile screens for all three systems | TK-16, TK-17, PS-15, PS-16, ALP-15, ALP-16 working |
| 3 | D15 | Should and Could screens (best-effort) | As many as time permits |
| 3 | D16 | Internal walkthrough with PM and proposal writer | Feedback list |
| 3 | D17 | Polish, fixes, screenshot regeneration | Final PNGs ready |
| 3 | D18 | Lampiran T2 PDF assembly | First PDF draft |
| 3 | D19 | Pre-flight quality checklist | Pass on all items |
| 3 | D20 | Final review and freeze | Signed-off PDF |
| 3 | D21 | Buffer for any last-minute fixes | Submission-ready |

---

## 38. Roles and Responsibilities

Role names below describe responsibility, not job title. One person may wear multiple hats.

| Role | Responsibility |
| --- | --- |
| Project Manager | Timeline, scope policing, risk register, daily standup |
| Lead Designer | Design system stewardship, screen design quality, cross-system consistency, tool choice sign-off |
| UI Designer 1 | TK screens (desktop + mobile) |
| UI Designer 2 | PS and ALP screens (desktop + mobile) |
| Prototype Builder | Whoever turns the designs into the screenshot bundle. May be the designer (if Figma-only), a front-end engineer (if coded), or both |
| Proposal Writer | Lampiran T2 narrative copy, screen captions, analogy boxes |
| Reviewer | Malay copy review, accessibility check, pre-flight checklist sign-off |
| Build Engineer | PDF generation, file-size optimisation, metadata scrubbing, submission packaging |

---

## 39. Review Gates

Each gate is a Go / No-Go for the next stage.

| Gate | When | What is checked | Sign-off |
| --- | --- | --- | --- |
| G1: Design language | End of D2 | Tokens, components, app shell match this PRD | Lead Designer |
| G2: TK system | End of D5 | Must-build TK screens visually correct, content realistic | Lead Designer + PM |
| G3: PS system | End of D8 | Must-build PS screens correct | Lead Designer + PM |
| G4: ALP system | End of D11 | Must-build ALP screens correct | Lead Designer + PM |
| G5: Mobile | End of D14 | All mobile screens correct | Lead Designer |
| G6: Walkthrough | D16 | Full prototype demoed end-to-end, no blockers | PM + Proposal Writer |
| G7: PDF draft | D18 | Lampiran T2 PDF assembled, narration in place | PM |
| G8: Pre-flight | D19 | Quality checklist 100 percent pass | Reviewer |
| G9: Final | D20 | Signed off for submission | PM |

---

# PART J · APPENDICES

## 40. Reference Materials

- **Lampiran T2** (Cadangan Reka Bentuk / Mock-Up): the literal requirement
- **Lampiran T6** (Dokumentasi Aliran Proses Sistem): the workflow source of truth for all three systems, including the carta alir process flow diagrams
- **SOC 57** (Spesifikasi dan Skop Kerja): items 14, 15, 40 list the modules; items 7, 8, 9, 12, 21, 22, 25, 31 list the technical and security requirements that should be visible in the prototype
- **Lampiran T5** (Pelan Perkhidmatan Meja Bantuan): for any "Bantuan" or "Hubungi Kami" links shown in the prototype
- **Existing tender proposal design system project**: `styles.css`, `patches.css`, `template.html`, `build.py`, the system prompt and skill files

---

## 41. KPK Glossary (for the proposal writer)

| Acronym | Meaning |
| --- | --- |
| KPK | Kementerian Perladangan dan Komoditi |
| BPM | Bahagian Pengurusan Maklumat |
| BKPP | Bahagian Khidmat Pengurusan dan Pembangunan |
| PSM | Bahagian Pengurusan Sumber Manusia |
| KSU | Ketua Setiausaha |
| TKSU | Timbalan Ketua Setiausaha |
| SUB | Setiausaha Bahagian |
| KPSU | Ketua Penolong Setiausaha |
| PSU | Penolong Setiausaha |
| PPT | Penolong Pegawai Tadbir |
| PT | Pembantu Tadbir |
| PA | Pembantu Akauntan or Pegawai Akaun (here used as Setiausaha Pejabat / "Personal Assistant") |
| ALP | Ahli Lembaga Pengarah |
| ICU | Implementation Coordination Unit (under Jabatan Perdana Menteri) |
| MPOB | Malaysian Palm Oil Board |
| MARDI | Malaysian Agricultural Research and Development Institute |
| FELDA | Federal Land Development Authority |
| LGM | Lembaga Getah Malaysia |
| LPP | Lembaga Pertubuhan Peladang |
| RISDA | Rubber Industry Smallholders Development Authority |
| DDMS | Digital Document Management System |

---

## 42. Sign-Off

This PRD is approved when the following parties sign:

| Role | Name | Signature | Date |
| --- | --- | --- | --- |
| Project Manager | | | |
| Lead Designer | | | |
| Proposal Writer | | | |
| Reviewer | | | |
| Account Owner | | | |

---

## 43. Open Questions for the Team

These are decisions still pending. Resolve before D2.

1. **Prototype tool:** Figma, coded HTML, or hybrid? Drives the timeline more than any other decision. Recommendation: Figma for ~80 percent of screens (faster, more iteration), code only the 3 to 5 signature screens (one per system) if there is time and a strong demo case. The deliverable (PNG bundle + Lampiran T2 PDF) does not change either way.
2. Single SSO landing (SH-01) or three separate logins? Recommendation: SSO landing, because it demonstrates AD/LDAP awareness in clause 14.
3. KPK official seal or logo in the prototype's system header? Recommendation: no, use a neutral monogram. KPK logo can appear only if the client explicitly provides assets after award.
4. The "Mod Demo" chip in the top bar? Recommendation: include during internal walkthrough, remove before screenshot capture.
5. Date format: Malay long form ("3 Oktober 2026") or numeric ("03/10/2026")? Recommendation: long form in body text, numeric in tables for column-width reasons.
6. Analogy boxes in the Lampiran T2 narration: Malay analogies (warung, pasar) or universal ones (bank, library)? Recommendation: universal, because they translate to a wider evaluator audience.
7. Component library: build from scratch, or start from an existing kit (Untitled UI, Carbon, Ant Design, Tailwind UI, shadcn/ui) and re-skin to the locked tokens? Recommendation: re-skin an existing kit. Faster, fewer bugs, easier handoff. The locked brand contract is what matters, not where the primitives originate.

---

*End of PRD. Total in-scope screens: ~50. Must-build screens: ~30. Estimated build effort with a team of 4: 3 weeks. Prototype tool is the team's call; the brand contract and the deliverables are not.*


# PART K · USER FLOWS, SITEMAPS, AND STATE MACHINES

> This part is the workflow backbone of the PRD. Every flow here ties back to (a) a module listed in SOC items 14, 15, 40; (b) a process flow shown in Lampiran T6; and (c) one or more screen IDs from Part D. Use this section as the source of truth when the team asks "what comes after this screen" or "what statuses can this entity have".

## 44. Information Architecture Overview

### 44.1 The cross-system hub
The user logs in once via SSO at the hub portal (SH-01). From the hub they choose one of three systems. The top bar is shared across all three; switching systems is one click via a system-switcher dropdown next to the system monogram.

```mermaid
flowchart LR
    SSO[SSO Kerajaan / AD-LDAP] --> HUB[SH-01 Hub Portal]
    HUB --> TK[Sistem Tempahan Kenderaan]
    HUB --> PS[Sistem Pergerakan Surat]
    HUB --> ALP[Sistem Ahli Lembaga Pengarah]
    HUB --> PROFILE[SH-02 Profil Pengguna]
    HUB --> NOTIF[SH-03 Pusat Notifikasi]
```

### 44.2 Navigation principles
- **One left rail per system.** Modules appear as nav items, not nested menus
- **Breadcrumb on every interior page.** Format: `Sistem > Modul > Halaman > Rekod`
- **No deep nesting.** Maximum 3 levels from system root to any leaf screen
- **System switcher always visible.** Top bar, next to the monogram, one click away

---

## 45. Sistem Tempahan Kenderaan · Flows

### 45.1 Sitemap

```mermaid
flowchart TD
    TK01[TK-01 Login + MFA] --> TK02{Role?}
    TK02 -- Pemohon --> TK02P[TK-02 Dashboard Pemohon]
    TK02 -- Pengurus --> TK03[TK-03 Dashboard Pengurus]
    TK02 -- Pemandu --> TK12[TK-12 Senarai Tugasan]

    TK02P --> TK04[TK-04 Borang Tempahan Baharu]
    TK02P --> TK05[TK-05 Senarai Tempahan Saya]
    TK02P --> TK07[TK-07 Kalendar Kenderaan]
    TK05 --> TK06[TK-06 Detail Tempahan]
    TK04 --> TK06

    TK03 --> TK08[TK-08 Kelulusan Inbox]
    TK03 --> TK09[TK-09 Pengurusan Kenderaan]
    TK03 --> TK11[TK-11 Penugasan Pemandu]
    TK03 --> TK13[TK-13 Laporan & Statistik]
    TK03 --> TK14[TK-14 Pengurusan Pengguna]
    TK09 --> TK10[TK-10 Profil Kenderaan]

    TK12 --> TK06
```

### 45.2 Primary user journey: Pemohon end-to-end booking

```mermaid
sequenceDiagram
    autonumber
    actor Pemohon
    participant System as Sistem TK
    actor Pengurus
    actor Pemandu

    Pemohon->>System: Login + MFA (TK-01)
    System-->>Pemohon: Dashboard (TK-02)
    Pemohon->>System: Klik "Tempah Kenderaan Baharu"
    System-->>Pemohon: Borang wizard (TK-04)
    Pemohon->>System: Isi tarikh, masa, tujuan, penumpang
    System->>System: Semak kalendar untuk pertindihan
    System-->>Pemohon: Senarai kenderaan tersedia
    Pemohon->>System: Pilih kenderaan, sahkan
    System-->>Pemohon: Tempahan dihantar, status "Menunggu Kelulusan"
    System->>Pengurus: Notifikasi (in-system + email)
    Pengurus->>System: Buka Kelulusan Inbox (TK-08)
    Pengurus->>System: Semak & Luluskan
    System->>Pengurus: Buka Penugasan Pemandu (TK-11)
    Pengurus->>System: Tugaskan Pemandu
    System->>Pemohon: Notifikasi tempahan diluluskan
    System->>Pemandu: Notifikasi tugasan baharu (mobile)
    Pemandu->>System: Lihat tugasan (TK-12, mobile)
    Pemandu->>System: Tanda "Mula Perjalanan"
    Pemandu->>System: Tanda "Tamat Perjalanan"
    System->>Pemohon: Notifikasi tempahan selesai
    System->>System: Rekod tertutup, audit log lengkap
```

### 45.3 Approval flow (Pengurus Sistem decision tree)

```mermaid
flowchart TD
    INBOX[TK-08 Inbox: 12 menunggu] --> PICK[Pilih satu permohonan]
    PICK --> REVIEW[Semak butiran, kalendar, penumpang]
    REVIEW --> CHECK{Sah & ada kenderaan?}
    CHECK -- Tidak --> REJECT[Tolak + Justifikasi]
    REJECT --> NOTIF1[Notifikasi ke Pemohon: Ditolak]
    NOTIF1 --> NEXT[Buka permohonan seterusnya]
    CHECK -- Ya --> APPROVE[Luluskan]
    APPROVE --> ASSIGN[TK-11 Tugaskan Pemandu & Kenderaan]
    ASSIGN --> NOTIF2[Notifikasi: Pemohon + Pemandu]
    NOTIF2 --> NEXT
```

### 45.4 Driver flow (Pemandu, mobile-first)

```mermaid
flowchart LR
    LOGIN[TK-01 Mobile Login] --> LIST[TK-12 Senarai Tugasan]
    LIST --> TODAY[Tugasan Hari Ini]
    TODAY --> CARD[Tap kad tugasan]
    CARD --> DETAIL[TK-06 Detail Tempahan mobile]
    DETAIL --> START[Tap 'Mula Perjalanan']
    START --> TIMER[Timer berjalan, status: Dalam Perjalanan]
    TIMER --> END[Tap 'Tamat Perjalanan']
    END --> CONFIRM[Sahkan jarak & catatan]
    CONFIRM --> CLOSED[Status: Selesai]
```

### 45.5 State machine: Tempahan status

```mermaid
stateDiagram-v2
    [*] --> Draf : Pemohon mula isi borang
    Draf --> Menunggu_Kelulusan : Hantar
    Draf --> [*] : Buang draf
    Menunggu_Kelulusan --> Diluluskan : Pengurus luluskan
    Menunggu_Kelulusan --> Ditolak : Pengurus tolak (+ justifikasi)
    Diluluskan --> Pemandu_Ditugaskan : Pengurus tugaskan pemandu
    Pemandu_Ditugaskan --> Dalam_Perjalanan : Pemandu mula
    Dalam_Perjalanan --> Selesai : Pemandu tamat
    Diluluskan --> Dibatalkan : Pemohon batal sebelum perjalanan
    Pemandu_Ditugaskan --> Dibatalkan : Pemohon batal sebelum perjalanan
    Selesai --> [*]
    Ditolak --> [*]
    Dibatalkan --> [*]
```

**Visible status chips** (per Part 13.3): Menunggu_Kelulusan = amber; Diluluskan / Pemandu_Ditugaskan = blue; Dalam_Perjalanan = blue; Selesai = green; Ditolak = red; Dibatalkan = gray.

### 45.6 Notification trigger map (TK)

| Event | Channel(s) | Recipient | SOC clause |
| --- | --- | --- | --- |
| Tempahan dihantar | In-system | Pengurus | 22 |
| Tempahan diluluskan | Email + In-system | Pemohon | 22 |
| Tempahan ditolak | Email + In-system | Pemohon | 22 |
| Pemandu ditugaskan | WhatsApp + In-system (mobile push) | Pemandu | 22 |
| Pemandu ditugaskan | Email + In-system | Pemohon | 22 |
| 24 jam sebelum perjalanan | Email + WhatsApp | Pemohon + Pemandu | 22 |
| Tempahan selesai | In-system | Pemohon | 22 |
| Penyelenggaraan kenderaan tertunggak | Email | Pengurus | 22 |

---

## 46. Sistem Pergerakan Surat · Flows

### 46.1 Sitemap

```mermaid
flowchart TD
    PS01[PS-01 Login + SSO] --> PS02{Role?}
    PS02 -- Pengguna/Pengganti --> PS02D[PS-02 Dashboard PA]
    PS02 -- Pengurus --> PSREP[PS-13 Laporan]

    PS02D --> PS03[PS-03 Daftar Surat Masuk]
    PS02D --> PS04[PS-04 Daftar Surat Keluar]
    PS02D --> PS05[PS-05 Inbox Bahagian]

    PS03 --> PS08[PS-08 Semakan Duplikasi modal]
    PS08 -- Baharu --> PS07[PS-07 Edaran Surat]
    PS08 -- Sedia ada --> PS06[PS-06 Detail Surat]
    PS04 --> PS07

    PS05 --> PS06
    PS06 --> PS09[PS-09 Kemaskini Status & Tindakan]
    PS06 --> PS11[PS-11 Audit Trail]

    PS02D --> PS10[PS-10 Carian Lanjutan]
    PS02D --> PS12[PS-12 Arkib Rekod]
    PSREP --> PS13[PS-13 Laporan & Statistik]
    PSREP --> PS14[PS-14 Pentadbiran Sistem]
```

### 46.2 Primary user journey: Surat masuk end-to-end

```mermaid
sequenceDiagram
    autonumber
    actor Pengirim as Pengirim Luaran
    actor PA as PA Registri (Pengguna)
    participant System as Sistem PS
    actor PABahagian as PA Bahagian
    actor Pegawai as Pegawai Tindakan
    actor Arkib as Pegawai Arkib

    Pengirim->>PA: Hantar surat fizikal
    PA->>System: Login (PS-01)
    PA->>System: Buka Daftar Surat Masuk (PS-03)
    PA->>System: Isi no. rujukan asal
    System->>System: Semak duplikasi
    System-->>PA: Modal (PS-08): rekod hampir sama
    PA->>System: Sahkan rekod baharu
    PA->>System: Isi perkara, pengirim, lampiran
    PA->>System: Pilih bahagian destinasi (PS-07)
    PA->>System: Edar
    System->>PABahagian: Notifikasi: surat baharu
    PABahagian->>System: Buka Inbox Bahagian (PS-05)
    PABahagian->>System: Buka Detail (PS-06)
    PABahagian->>Pegawai: Edar fizikal/PDF
    Pegawai->>PABahagian: Tindakan diambil
    PABahagian->>System: Kemaskini Status (PS-09): Dalam Tindakan
    PABahagian->>System: Kemaskini Status: Selesai
    System->>Arkib: Selepas 4 tahun, pindah ke Arkib (PS-12)
```

### 46.3 Distribution flow (multi-bahagian edaran)

```mermaid
flowchart LR
    REGISTER[PS-03 Daftar Surat] --> SELECT[PS-07 Pilih bahagian]
    SELECT --> MULTI{Bilangan bahagian?}
    MULTI -- 1 --> SINGLE[Hantar terus ke 1 inbox]
    MULTI -- Banyak --> COPIES[Cipta rekod salinan + 1 induk]
    COPIES --> INBOX1[Inbox Bahagian A]
    COPIES --> INBOX2[Inbox Bahagian B]
    COPIES --> INBOX3[Inbox Bahagian C]
    INBOX1 --> ACTION1[Tindakan A]
    INBOX2 --> ACTION2[Tindakan B]
    INBOX3 --> ACTION3[Tindakan C]
    ACTION1 --> ROLLUP[Status induk: dikira dari semua salinan]
    ACTION2 --> ROLLUP
    ACTION3 --> ROLLUP
```

### 46.4 State machine: Surat status

```mermaid
stateDiagram-v2
    [*] --> Didaftar : PA daftar surat
    Didaftar --> Diedar : PA edar ke bahagian
    Diedar --> Diterima : PA Bahagian terima
    Diterima --> Dalam_Tindakan : Mula tindakan
    Dalam_Tindakan --> Memerlukan_Susulan : Tindakan tertunggak
    Memerlukan_Susulan --> Dalam_Tindakan : Sambung tindakan
    Dalam_Tindakan --> Selesai : Tindakan tamat
    Selesai --> Diarkib : Selepas 4 tahun
    Diarkib --> [*]
```

**Visible status chips**: Didaftar / Diedar = blue; Diterima / Dalam_Tindakan = amber; Memerlukan_Susulan = orange; Selesai = green; Diarkib = gray.

### 46.5 Duplicate-check decision tree (the PS-08 modal)

```mermaid
flowchart TD
    INPUT[PA masukkan no. rujukan asal] --> CHECK{Wujud dalam sistem?}
    CHECK -- Tidak --> NEW[Teruskan daftar baharu]
    CHECK -- Ya, padanan tepat --> MATCH[Buka rekod sedia ada PS-06]
    CHECK -- Ya, hampir sama --> MODAL[PS-08 Modal Semakan]
    MODAL --> DECISION{Keputusan PA?}
    DECISION -- Gunakan sedia ada --> MATCH
    DECISION -- Daftar baharu --> NEW
    DECISION -- Batal --> BACK[Kembali ke borang]
```

### 46.6 Notification trigger map (PS)

| Event | Channel(s) | Recipient | SOC clause |
| --- | --- | --- | --- |
| Surat baharu diedar ke bahagian | In-system | PA Bahagian | 22 |
| Surat menunggu tindakan > 3 hari | Email + In-system | PA Bahagian | 22 |
| Surat menunggu tindakan > 7 hari | Email | Pengurus | 22 |
| Status dikemaskini ke "Selesai" | In-system | PA asal | 22 |
| Audit log dieksport | Email | Pengurus | 21, 28 |
| Rekod dipindahkan ke Arkib | In-system | Pengurus | 12, 18 |

---

## 47. Sistem Ahli Lembaga Pengarah · Flows

### 47.1 Sitemap

```mermaid
flowchart TD
    ALP01[ALP-01 Login + MFA] --> ALP02{Role?}
    ALP02 -- Penyedia --> ALP02P[ALP-02 Dashboard Penyedia]
    ALP02 -- Pengesah/Pelulus --> ALP03[ALP-03 Dashboard Pelulus]
    ALP02 -- Pengurus/VIP --> ALP12[ALP-12 Laporan]

    ALP02P --> ALP06[ALP-06 Penyediaan Pencalonan wizard]
    ALP02P --> ALP05[ALP-05 Profil Calon]
    ALP02P --> ALP04[ALP-04 Pengurusan Template]
    ALP06 --> ALP05

    ALP03 --> ALP07[ALP-07 Kelulusan Inbox]
    ALP07 --> ALP08[ALP-08 Detail Pencalonan + Profil]
    ALP08 --> ALP05

    ALP02P --> ALP09[ALP-09 Pengurusan Tempoh Lantikan]
    ALP09 --> ALP10[ALP-10 Senarai Jawatan Kosong]
    ALP10 --> ALP06

    ALP02P --> ALP11[ALP-11 Carta Hierarki]
    ALP02P --> ALP14[ALP-14 Tetapan Notifikasi]
    ALP03 --> ALP13[ALP-13 Audit Log]
```

### 47.2 Primary user journey: Pencalonan end-to-end

```mermaid
sequenceDiagram
    autonumber
    actor Penyedia
    participant System as Sistem ALP
    actor Pengesah
    actor Pelulus
    actor Calon

    Penyedia->>System: Login + MFA (ALP-01)
    Penyedia->>System: Buka Senarai Jawatan Kosong (ALP-10)
    Penyedia->>System: Klik "Mulakan Pencalonan"
    System-->>Penyedia: Wizard Step 1 (ALP-06): pilih calon
    Penyedia->>System: Cari calon sedia ada / daftar baharu
    System-->>Penyedia: Step 2: pilih agensi & jawatan dari template
    Penyedia->>System: Step 3: pilih akta & seksyen
    Penyedia->>System: Step 4: status lantikan, tempoh
    Penyedia->>System: Step 5: sahkan & hantar
    System->>Pengesah: Notifikasi: pencalonan baharu
    Pengesah->>System: Buka Detail (ALP-08)
    Pengesah->>System: Semak profil calon
    Pengesah->>System: Sahkan (atau tolak)
    System->>Pelulus: Notifikasi: untuk kelulusan
    Pelulus->>System: Buka Kelulusan Inbox (ALP-07)
    Pelulus->>System: Luluskan
    System->>Calon: Notifikasi: emel surat pelantikan
    System->>Penyedia: Notifikasi: pencalonan diluluskan
    System->>System: Pencalonan jadi Lantikan Aktif
    System->>System: Mulakan kira tempoh
    System->>Pelulus: 30 hari sebelum tamat: notifikasi
    System->>Pelulus: 5 hari sebelum tamat: notifikasi kritikal
    System->>Pelulus: Tamat tempoh: Email + WhatsApp + SMS
    System->>System: Jawatan masuk ke Senarai Jawatan Kosong
```

### 47.3 Approval flow (Pengesah → Pelulus two-tier)

```mermaid
flowchart TD
    SUBMIT[Penyedia hantar pencalonan] --> ESAH_INBOX[Pengesah inbox]
    ESAH_INBOX --> ESAH_REVIEW[Semak profil calon]
    ESAH_REVIEW --> ESAH_DECISION{Pengesah?}
    ESAH_DECISION -- Tolak --> RETURN1[Pulang ke Penyedia + justifikasi]
    ESAH_DECISION -- Sahkan --> LULUS_INBOX[Pelulus inbox]
    LULUS_INBOX --> LULUS_REVIEW[Semak + bandingkan dengan ALP semasa]
    LULUS_REVIEW --> LULUS_DECISION{Pelulus?}
    LULUS_DECISION -- Tolak --> RETURN2[Pulang ke Penyedia + justifikasi]
    LULUS_DECISION -- Luluskan --> ACTIVE[Lantikan Aktif + emel calon]
    RETURN1 --> SUBMIT
    RETURN2 --> SUBMIT
```

### 47.4 State machine: Pencalonan + Lantikan lifecycle

```mermaid
stateDiagram-v2
    [*] --> Draf : Penyedia mula wizard
    Draf --> Menunggu_Pengesahan : Hantar ke Pengesah
    Menunggu_Pengesahan --> Disahkan : Pengesah sahkan
    Menunggu_Pengesahan --> Dipulangkan : Pengesah tolak
    Dipulangkan --> Draf : Penyedia perbaiki
    Disahkan --> Menunggu_Kelulusan : Auto-route ke Pelulus
    Menunggu_Kelulusan --> Diluluskan : Pelulus luluskan
    Menunggu_Kelulusan --> Ditolak : Pelulus tolak
    Diluluskan --> Lantikan_Aktif : Tarikh mula tercapai
    Lantikan_Aktif --> Hampir_Tamat_30 : 30 hari sebelum tarikh tamat
    Hampir_Tamat_30 --> Hampir_Tamat_5 : 5 hari sebelum tarikh tamat
    Hampir_Tamat_5 --> Tamat_Tempoh : Tarikh tamat tercapai
    Lantikan_Aktif --> Dibubar : Penyedia bubarkan awal
    Tamat_Tempoh --> [*]
    Dibubar --> [*]
    Ditolak --> [*]
```

**Visible status chips**: Draf = gray; Menunggu_Pengesahan / Menunggu_Kelulusan = amber; Diluluskan / Lantikan_Aktif = green; Hampir_Tamat_30 = amber; Hampir_Tamat_5 = orange critical; Tamat_Tempoh / Dibubar = gray; Ditolak = red.

### 47.5 Notification trigger map (ALP, the critical one)

| Event | Channel(s) | Recipient | SOC clause |
| --- | --- | --- | --- |
| Pencalonan dihantar | In-system | Pengesah | 22, 41 |
| Pencalonan disahkan | In-system | Pelulus | 22, 41 |
| Pencalonan diluluskan | Email + In-system | Penyedia + Calon | 22 |
| Pencalonan ditolak/dipulang | Email + In-system | Penyedia | 22 |
| 30 hari sebelum tamat tempoh | Email + In-system | Penyedia + Pengurus | 22, 41 |
| 5 hari sebelum tamat tempoh | Email + WhatsApp + In-system | Penyedia + Pengurus + Pelulus | 22, 41 |
| Tarikh tamat tercapai | Email + WhatsApp + SMS (kritikal) | Penyedia + Pengurus + Pelulus + VIP | 22, 41 |
| Jawatan kosong dibuka | In-system | Semua Penyedia bahagian berkaitan | 22 |

This clause-41 escalation is the single most important security/governance feature in the ALP system. The prototype must make it visible on at least three screens: ALP-02 dashboard (critical card), ALP-09 tempoh table (countdown chip), and ALP-14 settings (toggle matrix).

---

## 48. Cross-Cutting Flows

### 48.1 Login + MFA flow (shared across all three systems)

```mermaid
flowchart TD
    START[Pelawat akses URL sistem] --> LOGIN[Login screen]
    LOGIN --> CRED{Pilihan?}
    CRED -- Username + Password --> VERIFY[Sahkan kredensial]
    CRED -- SSO Kerajaan --> SSO[AD-LDAP redirect]
    SSO --> VERIFY
    VERIFY -- Gagal --> ERROR[Ralat: cuba semula]
    ERROR --> LOGIN
    VERIFY -- Berjaya --> MFA[MFA: 6-digit OTP]
    MFA -- Salah --> RETRY{Cuba ke-3?}
    RETRY -- Tidak --> MFA
    RETRY -- Ya --> LOCK[Akaun dikunci 15 minit]
    MFA -- Betul --> ROUTE[Route ikut peranan]
    ROUTE --> DASH[Dashboard yang berkenaan]
```

### 48.2 SSO hub flow (SH-01)

```mermaid
flowchart LR
    LOGIN[Login + MFA sekali] --> HUB[SH-01 Hub: 3 jubin sistem]
    HUB --> CARD1[Kad TK + ringkasan: '3 tempahan aktif']
    HUB --> CARD2[Kad PS + ringkasan: '5 surat menunggu']
    HUB --> CARD3[Kad ALP + ringkasan: '2 pencalonan draf']
    CARD1 --> TK[Sistem TK app shell]
    CARD2 --> PS[Sistem PS app shell]
    CARD3 --> ALP[Sistem ALP app shell]
    TK -. Switcher di top bar .-> PS
    PS -. Switcher di top bar .-> ALP
    ALP -. Switcher di top bar .-> TK
```

### 48.3 Notification consumption flow

```mermaid
flowchart TD
    EVENT[Event berlaku dalam mana-mana sistem] --> ENGINE[Notifikasi engine]
    ENGINE --> RULES{Rujuk peraturan di Tetapan Notifikasi}
    RULES --> EMAIL[Hantar emel]
    RULES --> WA[Hantar WhatsApp]
    RULES --> SMS[Hantar SMS]
    RULES --> INSYS[Cipta in-system notification]
    INSYS --> BELL[Loceng top bar: dot merah]
    BELL --> PANEL[Slide-over panel]
    PANEL --> CLICK[User klik notifikasi]
    CLICK --> TARGET[Bawa user terus ke rekod berkenaan]
```

### 48.4 Audit log generation flow (SOC clause 21)

```mermaid
flowchart LR
    ACTION[User lakukan apa-apa tindakan] --> CAPTURE[Middleware tangkap event]
    CAPTURE --> META[Tambah metadata: timestamp, IP, role, object ID]
    META --> WRITE[Tulis ke audit_log table]
    WRITE --> VIEW[Pengurus boleh lihat di Audit Trail viewer]
    VIEW --> EXPORT[Eksport CSV/PDF]
    WRITE --> RETAIN[Simpan tahun semasa + 1 tahun lepas]
    RETAIN --> PURGE[Auto-purge selepas 2 tahun]
```

---

## 49. Flow-to-Screen Reverse Lookup

When the team is deep in a screen build and needs to know "which flow does this serve", use this table.

| Screen ID | Appears in flow | Role |
| --- | --- | --- |
| TK-01 | 45.2, 45.4, 48.1 | All TK users |
| TK-02 | 45.2 | Pemohon |
| TK-03 | 45.3 | Pengurus |
| TK-04 | 45.2 | Pemohon |
| TK-05 | navigation only | Pemohon |
| TK-06 | 45.2, 45.4 | Pemohon, Pemandu |
| TK-07 | 45.2 (calendar check) | Pemohon, Pengurus |
| TK-08 | 45.3 | Pengurus |
| TK-11 | 45.3 | Pengurus |
| TK-12 | 45.4 | Pemandu |
| PS-01 | 46.2, 48.1 | All PS users |
| PS-02 | 46.2 | PA |
| PS-03 | 46.2, 46.5 | PA |
| PS-05 | 46.2 | PA Bahagian |
| PS-06 | 46.2 | PA Bahagian, Pegawai |
| PS-07 | 46.2, 46.3 | PA |
| PS-08 | 46.5 | PA |
| PS-09 | 46.2 | PA Bahagian |
| PS-11 | navigation only | Pengurus |
| PS-12 | 46.2 (after 4 years) | Arkib |
| ALP-01 | 47.2, 48.1 | All ALP users |
| ALP-02 | 47.2 | Penyedia |
| ALP-03 | 47.3 | Pelulus |
| ALP-06 | 47.2 | Penyedia |
| ALP-07 | 47.3 | Pelulus |
| ALP-08 | 47.2, 47.3 | Pengesah, Pelulus |
| ALP-09 | 47.4 lifecycle | Penyedia, Pengurus |
| ALP-10 | 47.2 (start) | Penyedia |
| ALP-14 | 47.5 | Pengurus |
| SH-01 | 48.2 | All users |

---

## 50. How to Use Part K During Build

1. **Designer starting a screen:** look it up in 49 to find which flow(s) it serves, then read the flow to understand what comes before and after.
2. **Engineer wiring navigation:** use the sitemap (45.1, 46.1, 47.1) as the link-graph. Every link in the sitemap is a real `<a href>` in the prototype.
3. **Proposal writer narrating a screen page:** open the relevant sequence diagram (45.2, 46.2, 47.2) and describe the actor handoff that happens *because of* that screen.
4. **Lead designer reviewing consistency:** the three state machines (45.5, 46.4, 47.4) should use the same chip colors per state family (amber for waiting, green for active, red for rejected, gray for terminal).
5. **PM checking module coverage:** the three notification trigger maps (45.6, 46.6, 47.5) should collectively show every SOC clause 22 + 41 channel (email, WhatsApp, SMS, in-system) in use somewhere.

*End of Part K. Flows are now first-class citizens of this PRD.*
