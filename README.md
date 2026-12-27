# CIN Checker

**Live demo:** https://priya1266.github.io/cin-checker/

A browser-based bulk format checker and decoder for Indian Corporate Identity Numbers (CINs) and LLP Identification Numbers (LLPINs).

This is an independent assignment project. It is not an official FileSure or Ministry of Corporate Affairs (MCA) product, and it does not verify whether a company or LLP exists or is active.

## Features

- Validate multiple CINs and LLPINs at once (up to 10,000 entries), one identifier per line.
- Report multiple CIN format issues together, including character positions and highlighted segments.
- Decode CIN details such as listing status, state / Registrar of Companies (RoC), incorporation year, company type, industry code and registration number.
- Detect duplicate entries.
- Filter results by valid, invalid, entries with notes and repeated entries.
- Copy results as tab-separated values or download them as CSV.
- Handle common copy-and-paste artefacts, including lowercase letters, zero-width characters and Unicode dashes.
- Responsive, keyboard-friendly interface. `Ctrl + Enter` (Windows/Linux) or `Cmd + Enter` (macOS) runs validation.
- Runs entirely in the browser; submitted identifiers are not sent to a backend.

## Technology

- HTML
- CSS
- JavaScript (ES modules)
- Node.js built-in test runner (`node:test`)

No third-party runtime dependencies or build step are required.

## Project structure

```text
cin-checker/
├── index.html
├── favicon.svg
├── css/
│   └── styles.css
├── js/
│   ├── core/
│   │   ├── analyzer.js
│   │   ├── cinValidator.js
│   │   ├── inputProcessor.js
│   │   ├── issues.js
│   │   └── llpinValidator.js
│   ├── data/
│   │   ├── companyTypes.js
│   │   └── states.js
│   ├── export/
│   │   └── csv.js
│   ├── ui/
│   │   ├── actions.js
│   │   ├── dom.js
│   │   └── render.js
│   └── main.js
├── docs/
│   ├── BUILD_NOTES.md
│   ├── DEPLOYMENT.md
│   └── TESTING_CHECKLIST.md
├── tests/
│   ├── analyzer.test.js
│   ├── cin.test.js
│   └── llpin.test.js
├── package.json
└── README.md
```

## How it works

```text
Input
  └── inputProcessor
        └── analyzer
              ├── cinValidator
              └── llpinValidator
        └── UI rendering and export
```

| Path | Responsibility |
| --- | --- |
| `js/data/` | State / RoC codes and company-type codes |
| `js/core/inputProcessor.js` | Splits input into lines, normalises supported copy-and-paste artefacts and identifies the likely identifier type |
| `js/core/cinValidator.js` | Checks CIN segments, reports issues and decodes details |
| `js/core/llpinValidator.js` | Checks LLPIN structure |
| `js/core/analyzer.js` | Coordinates validation, duplicate detection and summary counts |
| `js/export/csv.js` | Creates CSV and tab-separated output, including spreadsheet-formula safeguards |
| `js/ui/` and `js/main.js` | Browser interface, rendering and event handling |
| `tests/` | Automated tests for the validation and analysis modules |

The core validation and export modules do not depend on the browser DOM, so they can be tested directly with Node.js.

## CIN format checked by this project

The project checks the 21-character CIN structure:

```text
L 17110 MH 1973 PLC 019786
│ └─┬─┘ │  └┬┘ └┬┘ └──┬──┘
│   │   │   │   │     └─ Registration number (6 digits)
│   │   │   │   └─────── Company type (3 characters)
│   │   │   └─────────── Year of incorporation (4 digits)
│   │   └─────────────── State / RoC code (2 characters)
│   └─────────────────── Industry code (5 digits)
└─────────────────────── Listing status (L or U)
```

| Position | Meaning | Rule used by this project |
| --- | --- | --- |
| 1 | Listing status | `L` or `U` |
| 2–6 | Industry (NIC) code | Five digits |
| 7–8 | State / Registrar code | Must exist in `js/data/states.js` |
| 9–12 | Incorporation year | 1850 through the current year used by the validator |
| 13–15 | Company type | Must exist in `js/data/companyTypes.js` |
| 16–21 | Registration number | Six digits and not `000000` |

The validator reports structural problems and can report notes for unusual combinations. The code lists are maintained as project data and may not be complete.

### Registrar-code evidence

New Registrar offices were announced to start operating from 16 February 2026. The `DC` and `MR` examples included in this project were found in third-party company listings; the government announcement confirms the new offices but does not itself publish or confirm these CIN code mappings. `ME`, `UW` and `WR` are included from secondary reference lists only.

In `js/data/states.js`:

- `observed` means a sample CIN was found in a public listing or document checked during research. It does **not** mean MCA has officially published or endorsed the mapping.
- `secondary` means the code was taken from a secondary reference list and a sample CIN was not independently checked during this research.

Treat these mappings as provisional until confirmed against authoritative MCA records.

## LLPIN format checked by this project

The project checks the assignment's example structure of three letters, a hyphen and four digits:

```text
AAA-1234
```

An LLPIN does not encode the state, incorporation year or listing status in this format. The project does not use a check digit.

## Validation approach and limitations

- **Invalid** means an identifier fails one of the structural or code-list checks implemented by this project.
- **Notes** flag combinations that may be unusual but are not rejected because the available evidence is not conclusive.
- A format-valid identifier is not proof that a company or LLP exists, is active, or is correctly represented in current MCA records.
- A single incorrect character may still produce a structurally valid identifier; this project does not verify identifiers against a live MCA database.
- The state / RoC and company-type lists may be incomplete or change over time.
- The industry segment is checked for five digits; the project does not map it to a specific NIC edition or industry description.
- The `000000` registration-number rejection and the year range are sanity checks implemented by this project.
- Foreign Company Registration Numbers (FCRNs) are recognised but are not validated.
- Listing status and registered-office information encoded in an identifier may not reflect later changes.

## Run locally

Requirements: [Node.js](https://nodejs.org/) 20 or newer.

1. Clone or download this repository.
2. Open a terminal in the project directory.
3. Start the local server:

```bash
npm start
```

4. Open http://localhost:3000 in a browser.

Run the automated tests:

```bash
npm test
```

No `npm install` is needed because the project has no third-party dependencies.

Opening `index.html` directly with a `file://` URL may not work because browsers restrict JavaScript ES modules opened that way. Use the local server instead.

## Deployment

The live demo is hosted using GitHub Pages:

https://priya1266.github.io/cin-checker/

For deployment instructions, see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## References

Research checked during development (December 2026):

- [Government of India, Annual Survey of Industries manual](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_manual_2022-23.pdf) — reference describing the CIN structure and segments.
- [National Single Window System — Common Registration Form user guide](https://www.nsws.gov.in/s3fs/2022-05/Fill%20Common%20Registration%20Form.pdf) — describes CIN as a 21-character identifier.
- [PIB: New Regional Directorates and Registrars from 16 February 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1) — announcement about new Registrar offices; it does not provide a complete CIN code mapping.
- [FalconEbiz: CIN number meaning, format and state codes](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html) — secondary reference.
- [IncorpX: CIN structure](https://www.incorpx.io/blog/cin-number-format-meaning-explained) and [LLPIN structure](https://www.incorpx.io/blog/llpin-llp-identification-number) — secondary references.
- [Wikipedia: Corporate Identification Number](https://en.wikipedia.org/wiki/Corporate_Identification_Number) — general overview.

Examples used in tests were sourced from publicly available company, exchange or regulator documents/listings where noted in `tests/cin.test.js` and the code comments. Other test values are synthetic format fixtures and are not claimed to represent real companies. `AAA-1234` is the assignment's example.
