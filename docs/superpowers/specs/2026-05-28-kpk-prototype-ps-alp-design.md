# KPK Prototype — PS + ALP Extension

**Date:** 2026-05-28
**Builds on:** [2026-05-28-kpk-prototype-foundation-tk-design.md](2026-05-28-kpk-prototype-foundation-tk-design.md)
**Status:** Approved scope, both systems back-to-back

## 1. Goal

Extend prototype with the remaining two systems per PRD:

1. **PS — Sistem Pergerakan Surat** (16 screens, PS-01..PS-16)
2. **ALP — Sistem Ahli Lembaga Pengarah** (16 screens, ALP-01..ALP-16)

Reuses the foundation built in the TK pass: same tokens, components, shell, login flow, persona switcher.

## 2. What carries over (locked)

- Palette PRD §9 (navy/orange + Inter)
- Static HTML stack, no build pipeline
- `assets/tokens.css`, `assets/components.css`, `assets/app.css`, `assets/app.js` reused
- Sample data lives in `assets/data.js` extended with PS + ALP datasets
- Login + MFA + SSO hub pages updated to route to PS/ALP roles too
- Mobile responsive rules carry over
- Em-dash guard + identity guard carry over

## 3. Hub updates

`index.html` (SSO hub):
- TK tile: live (current)
- **PS tile: enable** → `ps/ps-02-dashboard.html`
- **ALP tile: enable** → routes based on role (penyedia → ALP-02, pelulus → ALP-03)
- Both tiles previously "Akan Datang" — flip to live

## 4. Login persona dropdown — expansion

| Value | Email shown | Role | Lands on |
|---|---|---|---|
| `pemohon` (TK) | azman@kpk.gov.my · Pemohon (BPM) | TK Pemohon | tk/tk-02 |
| `pengurus` (TK) | mariam@kpk.gov.my · Pengurus Sistem TK | TK Pengurus | tk/tk-03 |
| `pemandu` (TK) | halim@kpk.gov.my · Pemandu | TK Pemandu | tk/tk-12 |
| `ps-pengguna` | roslan@kpk.gov.my · Pengguna PS (BPM) | PS Setiausaha Pejabat | ps/ps-02 |
| `ps-pengurus` | siti@kpk.gov.my · Pengurus PS (Pegawai Arkib & Rekod) | PS Pengurus | ps/ps-13 |
| `alp-penyedia` | faridz@kpk.gov.my · Penyedia ALP (Sektor Komoditi) | ALP Penyedia | alp/alp-02 |
| `alp-pelulus` | norizan@kpk.gov.my · Pelulus ALP (KSU) | ALP Pelulus | alp/alp-03 |

## 5. Sistem Pergerakan Surat (PS)

### 5.1 Roles (PRD §16.2)
- Pentadbir Sistem (BPM)
- Pengguna (Setiausaha Pejabat, Perekod Surat)
- Pengganti (Backup PA)
- Pengurus (Pegawai Arkib & Rekod)

### 5.2 Side-rail nav per role

**Pengguna (Setiausaha Pejabat):**
- Dashboard (PS-02)
- Daftar Surat Masuk (PS-03)
- Daftar Surat Keluar (PS-04)
- Inbox Bahagian (PS-05) — with badge
- Carian Lanjutan (PS-10)
- Arkib Rekod (PS-12)

**Pengurus (Pegawai Arkib & Rekod):**
- Dashboard (PS-02)
- Inbox Bahagian (PS-05)
- Audit Trail (PS-11)
- Arkib Rekod (PS-12)
- Laporan (PS-13)
- Pentadbiran Sistem (PS-14)

### 5.3 Screen briefs

| ID | Screen | Anchor content |
|---|---|---|
| PS-01 | Login + MFA | Alias to shared `/login.html` |
| PS-02 | Dashboard Setiausaha Pejabat | KPI: surat masuk hari ini, menunggu tindakan, tertangguh >3 hari, surat keluar minggu ini. Recent surat masuk table. CTA "+ Daftar Surat Masuk". |
| PS-03 | Daftar Surat Masuk | 4 sections form: Maklumat Surat (no rujukan, tarikh, perkara), Pengirim Luaran (agensi, alamat), Klasifikasi (jenis, prioriti, keselamatan), Lampiran. Sticky CTA: Simpan Draf / Daftar. |
| PS-04 | Daftar Surat Keluar | Similar to PS-03: Maklumat Surat, Pengirim Dalaman (pre-fill), Penerima Luaran, Lampiran. |
| PS-05 | Inbox Bahagian | Tabbed list (Belum Dibaca / Dalam Tindakan / Tertangguh / Selesai). Filters: tarikh range, prioriti, jenis. Row click → PS-06. |
| PS-06 | Detail Surat | 2-col: left = timeline tindakan (state machine viz), right = data + audit trail. Actions per state. |
| PS-07 | Edaran Surat | Multi-bahagian selector: left = bahagian tree with checkboxes, right = selected list with role per bahagian. Add note + send. |
| PS-08 | Semakan Duplikasi modal | Modal triggered from PS-03 when rujukan exists. Title "Rekod hampir sama dijumpai". Body: card with existing record. Buttons: Gunakan rekod sedia ada / Teruskan sebagai rekod baharu / Batal. |
| PS-09 | Kemaskini Status & Tindakan | Modal/page to update status: dropdown + catatan + lampiran. |
| PS-10 | Carian Lanjutan | Filter panel: tarikh, jenis, status, pengirim, bahagian, fts. Results table. |
| PS-11 | Audit Trail viewer | Full audit log table: Bila / Siapa / Apa / IP / Surat. Filters by user, action, date. |
| PS-12 | Arkib Rekod | Read-only table of arkib (>4 thn). Tier-colored chips per age bucket. |
| PS-13 | Laporan & Statistik | Filter bar + 4 charts: volume masuk/keluar, jenis surat pie, jam puncak daftar, masa purata tindakan per bahagian. Export. |
| PS-14 | Pentadbiran Sistem | Settings: jenis surat, bahagian, role mapping, retention policy. Tabs. |
| PS-15 | Mobile: Daftar Surat Masuk | Accordion sections, sticky CTA. |
| PS-16 | Mobile: Inbox Bahagian | Card list, tab strip, swipe actions stub. |

### 5.4 State machine — Surat status

```
Didaftar → Diedar → Diterima → Dalam Tindakan ⇄ Memerlukan Susulan → Selesai → Diarkib
```

### 5.5 Status chip palette
- Didaftar / Diedar: `chip-baharu` (blue)
- Diterima / Dalam Tindakan: `chip-menunggu` (amber)
- Memerlukan Susulan: `chip-ditolak`-like orange-critical (custom class)
- Selesai: `chip-diluluskan` (green)
- Diarkib: `chip-draf` (gray)

### 5.6 Sample data
Per PRD §16.5: 8 letters, 5 letter types, 6 external senders, 6 bahagian recipients, 4 staff, rujukan format `KPK/BPM/100-1/2/2 Jld.1 (3)`.

## 6. Sistem Ahli Lembaga Pengarah (ALP)

### 6.1 Roles (PRD §17.2)
- Pentadbir Sistem (BPM)
- Pengguna VIP (SUB, KSU, TKSU)
- Pengurus (SUB PSM)
- Penyelaras (PSU PSM)
- Pengesah (KPSU Sektor)
- Penyedia (PSU Sektor)
- Pelulus (top tier)

### 6.2 Side-rail nav per role

**Penyedia:**
- Dashboard (ALP-02)
- Senarai Jawatan Kosong (ALP-10)
- Pencalonan Baharu wizard (ALP-06)
- Profil Calon (ALP-05)
- Template Jawatan (ALP-04)
- Tempoh Lantikan (ALP-09)
- Carta Hierarki (ALP-11)

**Pelulus:**
- Dashboard (ALP-03)
- Kelulusan Inbox (ALP-07) — with badge
- Tempoh Lantikan (ALP-09)
- Laporan (ALP-12)
- Audit Log (ALP-13)

### 6.3 Screen briefs

| ID | Screen | Anchor content |
|---|---|---|
| ALP-01 | Login + MFA | Alias to shared `/login.html` |
| ALP-02 | Dashboard Penyedia | KPI: draf saya, menunggu pengesahan, diluluskan bulan ini, jawatan kosong. CTA "+ Mulakan Pencalonan". Recent pencalonan table. Critical card: "Tempoh hampir tamat (5)" — orange. |
| ALP-03 | Dashboard Pelulus | KPI: menunggu kelulusan (8 blue), diluluskan bulan ini (12), ditolak (2), tempoh hampir tamat (4 orange). Inbox preview with avatars. Bar chart "Pencalonan mengikut agensi" 6 months. |
| ALP-04 | Pengurusan Template Jawatan | CRUD list of jawatan templates: agensi, akta, jawatan, seksyen, tempoh default. Modal to edit. |
| ALP-05 | Profil Calon (tabbed) | 6 tabs: Peribadi / Pendidikan / Pengalaman / Politik / Sosial / Sejarah. Hero card with avatar + name + agensi current. Each tab has form with sample fields. |
| ALP-06 | Penyediaan Pencalonan wizard | 5-step wizard: 1 Pilih Calon (search/new) → 2 Agensi & Jawatan → 3 Akta & Seksyen → 4 Tempoh Lantikan → 5 Sahkan & Hantar. Progress stepper top. |
| ALP-07 | Kelulusan Inbox | Master-detail similar to TK-08. Stack of pencalonan left, detail right. |
| ALP-08 | Detail Pencalonan side-by-side | 2-col: left = pencalonan info + actions, right = calon profil tab strip mini-version. |
| ALP-09 | Tempoh Lantikan | Table of active appointments. Countdown chip per row (e.g. "Tamat dalam 23 hari"). Orange critical for <30, red for <5. Filter by agensi. |
| ALP-10 | Senarai Jawatan Kosong | Card grid: agensi + jawatan + tarikh kosong + button "Mulakan Pencalonan". |
| ALP-11 | Carta Hierarki Lembaga Pengarah | SVG hierarchy tree: Pengerusi → Timbalan → Ahli Lembaga (avatars + names). Per agensi tab. |
| ALP-12 | Laporan Pelantikan | Filter bar + charts: pelantikan per agensi, tempoh purata, status mix, kelulusan rate. |
| ALP-13 | Audit Log | Full log table similar to PS-11. |
| ALP-14 | Notifikasi peringatan tamat tempoh | Toggle matrix: events × channels (Email/WhatsApp/SMS/In-system) × recipients. SOC clause 41 visible. |
| ALP-15 | Mobile: Profil Calon | Stacked tabs as accordion. |
| ALP-16 | Mobile: Kelulusan Inbox | Card list, swipe-action stub. |

### 6.4 State machine — Pencalonan + Lantikan

```
Draf → Menunggu Pengesahan ⇄ Dipulangkan → Disahkan → Menunggu Kelulusan → Diluluskan → Lantikan Aktif → Hampir Tamat 30 → Hampir Tamat 5 → Tamat Tempoh
                                                                          ↘ Ditolak                                          ↘ Dibubar
```

### 6.5 Status chip palette
- Draf: `chip-draf`
- Menunggu Pengesahan / Menunggu Kelulusan: `chip-menunggu`
- Disahkan / Diluluskan / Lantikan Aktif: `chip-diluluskan`
- Hampir Tamat 30: `chip-menunggu` (amber)
- Hampir Tamat 5: custom orange-critical (red-orange bg)
- Tamat Tempoh / Dibubar: `chip-draf`
- Ditolak / Dipulangkan: `chip-ditolak`

### 6.6 Notification criticality (PRD §47.5)
30-day / 5-day / expired alerts must be visible on:
- ALP-02 dashboard (critical card with countdown)
- ALP-09 tempoh table (countdown chip per row)
- ALP-14 settings (toggle matrix)

### 6.7 Sample data
Per PRD §17.5: 6 agensi (LGM, MPOB, FELDA, LPP, RISDA, MARDI), 3 akta, 6 jawatan types, 5 candidate names (Tan Sri Ahmad, Datuk Norizan, Dato Lim, Dr Kavitha, Faridz), 3-year typical tempoh.

## 7. File structure additions

```
source/
├─ index.html                  UPDATE: enable PS, ALP tiles
├─ login.html                  UPDATE: 7-option persona dropdown
├─ mfa.html                    UPDATE: route map covers 7 roles
├─ assets/
│  ├─ app.js                   UPDATE: add NAV.ps_pengguna, NAV.ps_pengurus, NAV.alp_penyedia, NAV.alp_pelulus + PERSONAS
│  ├─ data.js                  UPDATE: add DATA.surat, DATA.pencalonan, DATA.lantikan, DATA.jawatan, DATA.agensi
│  └─ components.css           UPDATE: add chip-kritikal (red-orange) for ALP 5-day alert
├─ ps/
│  ├─ ps-01-login.html         alias
│  ├─ ps-02-dashboard.html
│  ├─ ps-03-daftar-masuk.html
│  ├─ ps-04-daftar-keluar.html
│  ├─ ps-05-inbox-bahagian.html
│  ├─ ps-06-detail-surat.html
│  ├─ ps-07-edaran-surat.html
│  ├─ ps-08-semakan-duplikasi.html
│  ├─ ps-09-kemaskini-status.html
│  ├─ ps-10-carian-lanjutan.html
│  ├─ ps-11-audit-trail.html
│  ├─ ps-12-arkib-rekod.html
│  ├─ ps-13-laporan.html
│  ├─ ps-14-pentadbiran.html
│  ├─ ps-15-mobile-daftar.html
│  └─ ps-16-mobile-inbox.html
└─ alp/
   ├─ alp-01-login.html         alias
   ├─ alp-02-dashboard-penyedia.html
   ├─ alp-03-dashboard-pelulus.html
   ├─ alp-04-template-jawatan.html
   ├─ alp-05-profil-calon.html
   ├─ alp-06-wizard-pencalonan.html
   ├─ alp-07-kelulusan-inbox.html
   ├─ alp-08-detail-pencalonan.html
   ├─ alp-09-tempoh-lantikan.html
   ├─ alp-10-jawatan-kosong.html
   ├─ alp-11-carta-hierarki.html
   ├─ alp-12-laporan.html
   ├─ alp-13-audit-log.html
   ├─ alp-14-notifikasi.html
   ├─ alp-15-mobile-profil.html
   └─ alp-16-mobile-inbox.html
```

## 8. Acceptance (post-build)

- All 32 new screens render at 1440×900 + 390×844 without overflow
- All 7 personas in login route to correct landing page
- Hub tiles for PS + ALP active (no longer "Akan Datang")
- Role-switcher in topbar exposes PS + ALP roles where relevant
- Em-dash + identity guards still pass
- Sitemap follows PRD §46.1 (PS) + §47.1 (ALP)
- ALP-02 / ALP-09 / ALP-14 surface 30/5/expired alerts visibly
