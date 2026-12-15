# 4Z3S TECHNOLOGY — Portfolio

Static GitHub Pages portfolio. No private source repositories or private endpoints are linked.

## Domain availability

- `domains.json`: approved public HTTPS URLs.
- `scripts/check_domains.py`: HTTPS GET; TLS verification and same-domain redirects only (with optional www alias).
- `domain-status.json`: latest result and UTC check timestamp.
- HTTP 2xx enables the Visit link; 401/403/429 or a cross-domain redirect indicates restricted access; 404/410, 5xx or connection failure indicates unavailable from the checker at that time. Other results remain unknown.
- Missing or older than 48 hours: no visit link. No public URL: contact owner for authorized access.
- HTTP availability does not prove app functionality, security or official endorsement.
- Browser reads the public raw status file, with the local copy as fallback, avoiding direct CORS probes. The raw copy can update independently of a GitHub Pages rebuild.
- GitHub Actions checks every six hours when enabled and permitted. Manual: `python scripts/check_domains.py`; commit only `domain-status.json` and push.
- Add a new public URL to `domains.json` and the matching article `data-domain` attribute only after publication is authorized.
- GitHub Pages must remain configured to deploy from main/root. If Actions permissions or branch rules prevent status commits, use manual checks or adjust the repository settings.

Existing photo, brand, navigation, responsive behavior, 10 projects and contact links are retained.
