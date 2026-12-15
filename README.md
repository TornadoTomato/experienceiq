# ExperienceIQ Portfolio — deployment package

Static website based on the supplied non-quantum V0.4.0 release. No build tools required.

## Publish
Use a static HTTPS host. Cloudflare Pages Direct Upload accepts the ZIP as-is (review its account eligibility and terms first; use a parent/guardian's assistance if needed). The root contains index.html. Alternatively use a GitHub Pages repository with these files at its publishing root.

## Local preview
Extract the ZIP. In the extracted folder, with Python installed, run `python -m http.server 8000 --bind 127.0.0.1` (Windows: `py -m http.server 8000 --bind 127.0.0.1`). Open http://localhost:8000/ in your browser. Opening index.html directly from disk is not supported because the app loads JSON via fetch.

## Offline installation
Visit the HTTPS site online once and wait for “Offline copy ready” in the footer. On compatible browsers use the browser's install feature or the Install app button when shown. The bundled app and data are intended to work offline; external references and images require internet. This has not been verified in a live browser because the test environment blocks navigation. For future changes, update the service worker cache version and precache list when assets change.

## Review before sharing
This release retains the original data and analytics, adds PWA assets and a project methodology guide, and does not contain a live backend. Use the guide to explain assumptions and limitations. Verify source data, licensing, functionality, and public deployment before putting the URL on your résumé. No original files were altered.


## Data expansion (portfolio 0.4.1)
Duolingo annual facts expanded from SEC filings and notes (2019–2025); historical financial ratios recomputed. Eight annual macro factors are preloaded, with source links. Published annual averages are not daily market prices; the eight remaining comparison factors and candlestick chart require authorized CSV histories. BLS 2025 annual averages exclude October. Other companies retain their original financial archives. No missing facts were estimated.
