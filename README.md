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

## Constraints

- No em-dashes (PRD sec 35.2)
- No company identity markers (PRD sec 35.1)
- Malay UI, Inter font, navy `#0a1e5c` + orange `#ff6b1a` palette
