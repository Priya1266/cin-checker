# CIN Checker

Bulk format checker and decoder for Indian Corporate Identity Numbers (CINs) and LLP Identification Numbers (LLPINs).
An independent assignment project; not an official FileSure or MCA product.

**Live demo:** _add your link after deployment_

## Features
- Many entries at once (up to 10,000), one per line
- Every problem in a CIN reported together, with character positions and the bad parts highlighted
- Listing status, state / Registrar, year, company type, industry code and registration number
- Duplicate detection, filters, CSV download, copy to spreadsheet
- Responsive, keyboard friendly (Ctrl/Cmd + Enter), runs entirely in the browser

## Technology
HTML, CSS and JavaScript (ES modules). Tests use Node's built-in `node:test`. No framework, dependencies, backend or build step.

## Architecture
```
text -> inputProcessor -> analyzer -> cinValidator / llpinValidator -> results -> ui/render, export/csv
```
| Path | Responsibility |
| --- | --- |
| `js/data/` | State / RoC codes and company type codes |
| `js/core/inputProcessor.js` | Split lines, clean text, guess CIN or LLPIN |
| `js/core/cinValidator.js` | CIN rules, warnings, decoding |
| `js/core/llpinValidator.js` | LLPIN rules |
| `js/core/analyzer.js` | Duplicates and summary counts |
| `js/export/csv.js` | CSV and tab-separated output |
| `js/ui/`, `js/main.js` | Page rendering and events |

`core` and `export` never touch the page, so they are tested directly in Node.

## CIN format (21 characters)
`L 17110 MH 1973 PLC 019786`

| Position | Meaning | Rule used here |
| --- | --- | --- |
| 1 | Listing status | `L` or `U` |
| 2-6 | Industry (NIC) code | 5 digits |
| 7-8 | State / Registrar of Companies | Must be in `js/data/states.js` |
| 9-12 | Year of incorporation | 1850 to the current year |
| 13-15 | Company type | PLC PTC OPC GOI SGC NPL FTC FLC GAP GAT ULL ULT |
| 16-21 | Registration number | 6 digits, not all zero |

New Registrar offices opened from 16 February 2026. The `DC` and `MR` samples used here were found in third-party company listings; the government announcement confirms the new offices, but does not publish or confirm these CIN code mappings. `ME`, `UW` and `WR` are included from secondary reference lists only. Treat all five mappings as provisional until confirmed against authoritative MCA records.

## LLPIN format
Three letters, a hyphen, four digits (`AAA-1234`). It encodes no state, year or listing status. No check digit is known.

## Validation methodology
- **Invalid:** breaks a structural rule or uses a code that is not in the lists.
- **Note:** allowed but unusual (listed + private type, OPC before 2014, 2026 Registrar code with an older year, code backed only by secondary sources, LLPIN ending 0000).
- **Existence is never checked.** No free official verification API is used.

Input handling: lines are trimmed, ASCII letters upper-cased, zero-width characters removed and Unicode dashes converted to hyphens. Spaces or punctuation inside a number make it invalid.

## Limitations
- A "valid format" number may not exist. A single wrong digit that still fits the format cannot be detected.
- Government publications describe the 21-character CIN structure and its segments, but this research did not find a single current, comprehensive MCA-published list of every valid RoC/state code and company-type code. The code lists may therefore be incomplete; each RoC/state code is marked `observed` or `secondary` in `js/data/states.js`. Here, `observed` means a sample was found in a public listing/document, not that MCA has officially published the code mapping.
- The CIN shows details as encoded. Listing status or registered office may have changed since it was issued.
- The industry code is checked for digits only (several NIC editions are in use).
- The "not 000000" and year-range rules are this project's own sanity checks.
- Foreign company numbers (FCRN) are recognised but not validated.

## Run locally
Needs [Node.js](https://nodejs.org/) 20 or newer.
```
npm start      # http://localhost:3000
npm test
```
No `npm install` is needed. Opening `index.html` by double-click will not work, because browsers block JavaScript modules from `file://`.

## Deployment
See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## References
Checked during development (December 2026):
- [Government of India, Annual Survey of Industries manual: CIN structure and segments](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_manual_2022-23.pdf)
- [National Single Window System user guide: CIN is a 21-character identifier](https://www.nsws.gov.in/s3fs/2022-05/Fill%20Common%20Registration%20Form.pdf)
- [PIB: new Regional Directorates and Registrars from 16 February 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1)
- [FalconEbiz: CIN format, state and type codes](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html) (secondary)
- [IncorpX: CIN structure](https://www.incorpx.io/blog/cin-number-format-meaning-explained) and [LLPIN](https://www.incorpx.io/blog/llpin-llp-identification-number) (secondary)
- [Wikipedia: Corporate Identification Number](https://en.wikipedia.org/wiki/Corporate_Identification_Number) (overview)

Example identifiers used in tests:
- Reliance: [NSE filing](https://nsearchives.nseindia.com/corporate/RELIANCE_30112023185917_LossOfCert29112023.pdf)
- TCS: [annual return](https://www.tcs.com/content/dam/tcs/pdf/discover-tcs/investor-relations/faq/annual-return-2025-2026.pdf)
- HDFC Bank, Power Finance Corporation: [AMFI list](https://www.amfiindia.com/Themes/Theme1/downloads/EmpiricalListofGroupCompanieswithGIN_withoutPAN-20231103.pdf)
- KPIT: [NSE filing](https://nsearchives.nseindia.com/corporate/KPITTECH_30012026231440_coverpostal_Signed.pdf)
- TG example: [IBBI list](https://ibbi.gov.in/uploads/unclaimeddeposits/Details%20of%20unclaimed%20dividends%20undistributed%20proceeds%20deposited%20into%20Corporate%20Liquidation%20Account%20as%20on%2030th%20June%202025.pdf)
- TZ, DC, MR examples (third-party listings): [Tofler](https://tofler.in/lakshmi-machine-works-limited/company/L29269TZ1962PLC000463), [Tracxn](https://tracxn.com/d/legal-entities/india/sitac-dc-private-limited/__ACTloZeyTMgZTUbBGD_mlRxMQo5k23N772nD7wa983M), [IndiaFilings](https://www.indiafilings.com/search/enventil-private-limited-cin-U28192MR2026PTC473804)

Other test values are made-up format fixtures and are not claimed to be real companies. `AAA-1234` is the assignment's example.
