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
