# Build notes: AI-assisted development

The first version of the code, tests and docs was written by an AI assistant (Claude) from my brief. Below is what happened, so I can explain it.

## Stages
| Stage | What to understand | How to verify |
| --- | --- | --- |
| Research | Which facts are official, observed or secondary | Open the links in README |
| Data | Codes live apart from logic | Read `js/data/` |
| Validators | One rule per segment; errors are collected, not thrown one at a time | `node --test` |
| Input and results | Line numbers, duplicates, format guessing | `tests/analyzer.test.js` |
| Interface | Text is never inserted as HTML | Paste `<img src=x>` |
| Export | Formula injection in spreadsheets | Paste `=1+1`, download CSV |

## A real bug found by testing
`L17110` (a cut-off CIN) was classed as an LLPIN, so the error described the wrong format. Cause: "letters then digits" was tested before "L/U followed by 5 digits". Fix: test for CIN first in `detectKind`. A regression test covers it.

## Research finding that changed the design
New Registrar codes from February 2026 (such as `DC`, `MR`). A list built from older references would reject newly incorporated companies.

## Judgement calls (be ready to defend these)
- Unusual combinations warn instead of failing, because the rules behind them are not certain.
- With a wrong length, later positions are not judged, since they may have shifted.
- `AAA1234` is invalid but the fix is suggested.
- Unknown codes are invalid; the trade-off is that a newly introduced code would be rejected until added.

## Possible next steps
Official verification through a licensed data source; FCRN support; NIC industry names.

## My own changes and review
I have created the CIN checker, tested its main features and sorted out any issues I had. I ran the program locally to make sure all the tests were ok.
When I finished I pushed the project up to GitHub and then used GitHub pages to deploy it. I also did the README and made sure the site worked.
In general I have learnt about developing, testing and putting code into GitHub and deploying a web app.
