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

## 0.4.2 marketing event-study update
A preloaded Duolingo campaign case displays on every Marketing page, explicitly separate from the selected company. It uses five source-linked return checkpoints, not a redistributed daily series. Returns are measured from February 10, 2025 close; difference is company price return less benchmark price return. February 27 earnings are a confounder. Custom daily comparisons accept two local CSVs or cached data; no network backend required. Other campaign histories are not supplied.

## 0.4.3 two-year financial reporting view
In release 0.4.3, Financials defaulted to the latest two stored annual periods per company. Only metrics and ratios with valid values in both periods are shown in the main tables. An explicit disclosure lists omitted fields; Full history & all fields restores every row and period including N/A. The full historical dataset, source links, ratios, CSV exports, and other analytical models are unchanged. Companies with no statements display a data availability explanation instead of empty tables. This update does not add or independently validate financial facts.

## 0.4.4 consolidated release
This complete repository combines the PWA, 0.4.1 data, 0.4.2 marketing case and 0.4.3 financial presentation updates. Upload every extracted file and the assets folder into your existing GitHub repository root, including .nojekyll. No earlier patches are needed. Marketing now offers a manual closing-value comparison for companies with historical public reporting and a clearly hypothetical practice example for every selection. Daily event studies still require authorized matching daily price histories. Companies without standalone share prices show an explicit not-applicable message. Pricing default input step fixed. Service-worker cache version updated. No new actual market price observations are claimed.


## 0.4.5 strict two-year financial reporting
The Financials page and both of its CSV exports are limited to the latest two stored fiscal years (2024 and 2025 for all eight companies with annual reports). The full-history switch is removed. All historical records remain in the snapshot for prior-year calculations and other research modules. Unavailable fields are disclosed separately; no financial values were added. Versioned script URLs and a new offline cache version distinguish the deployment. Confirm that the header and status display 0.4.5.
