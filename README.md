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

## Screens (52 total)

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
| PS | Dashboard | `/ps/ps-02-dashboard.html` |
| PS | Daftar Surat Masuk | `/ps/ps-03-daftar-masuk.html` |
| PS | Daftar Surat Keluar | `/ps/ps-04-daftar-keluar.html` |
| PS | Inbox Bahagian | `/ps/ps-05-inbox-bahagian.html` |
| PS | Detail Surat | `/ps/ps-06-detail-surat.html` |
| PS | Edaran Surat | `/ps/ps-07-edaran-surat.html` |
| PS | Semakan Duplikasi (demo) | `/ps/ps-08-semakan-duplikasi.html` |
| PS | Kemaskini Status | `/ps/ps-09-kemaskini-status.html` |
| PS | Carian Lanjutan | `/ps/ps-10-carian-lanjutan.html` |
| PS | Audit Trail | `/ps/ps-11-audit-trail.html` |
| PS | Arkib Rekod | `/ps/ps-12-arkib-rekod.html` |
| PS | Laporan | `/ps/ps-13-laporan.html` |
| PS | Pentadbiran | `/ps/ps-14-pentadbiran.html` |
| PS | Mobile Daftar | `/ps/ps-15-mobile-daftar.html` |
| PS | Mobile Inbox | `/ps/ps-16-mobile-inbox.html` |
| PS | Login alias | `/ps/ps-01-login.html` |
| ALP | Dashboard Penyedia | `/alp/alp-02-dashboard-penyedia.html` |
| ALP | Dashboard Pelulus | `/alp/alp-03-dashboard-pelulus.html` |
| ALP | Template Jawatan | `/alp/alp-04-template-jawatan.html` |
| ALP | Profil Calon | `/alp/alp-05-profil-calon.html` |
| ALP | Wizard Pencalonan | `/alp/alp-06-wizard-pencalonan.html` |
| ALP | Kelulusan Inbox | `/alp/alp-07-kelulusan-inbox.html` |
| ALP | Detail Pencalonan | `/alp/alp-08-detail-pencalonan.html` |
| ALP | Tempoh Lantikan | `/alp/alp-09-tempoh-lantikan.html` |
| ALP | Jawatan Kosong | `/alp/alp-10-jawatan-kosong.html` |
| ALP | Carta Hierarki | `/alp/alp-11-carta-hierarki.html` |
| ALP | Laporan Pelantikan | `/alp/alp-12-laporan.html` |
| ALP | Audit Log | `/alp/alp-13-audit-log.html` |
| ALP | Notifikasi Tamat Tempoh | `/alp/alp-14-notifikasi.html` |
| ALP | Mobile Profil | `/alp/alp-15-mobile-profil.html` |
| ALP | Mobile Inbox | `/alp/alp-16-mobile-inbox.html` |
| ALP | Login alias | `/alp/alp-01-login.html` |

## Pre-flight

`bash source/_preflight.sh` runs em-dash, company-identity, and screen-count guards.

## Constraints

- No em-dashes (PRD sec 35.2)
- No company identity markers (PRD sec 35.1)
- Malay UI, Inter font, navy `#0a1e5c` + orange `#ff6b1a` palette
