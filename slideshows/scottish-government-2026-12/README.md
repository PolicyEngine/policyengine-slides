# Scottish Government meeting, 9 December 2026

18 slides at `/slides/scottish-government-2026-12`, a follow-up to the
[9 October deck](../scottish-government-2026). Helen Price asked to "catch up
and compare modelling" after seeing the Scottish Budget 2027-28 dashboard.
Call: 14:15 to 15:00 UK time, with Vahid, Max and María.

| Part | Slides | Presenter | What it covers |
| - | - | - | - |
| 1 · The Scottish Budget 2027-28 | 3–6 | Vahid | The live dashboard (embedded), the four posts of 4 December, our estimates beside the official ones |
| 2 · Property income in Scotland | 7–9 | Vahid, María | Helen's 16 November comparison with outturn; Microcosm #1145, #1535 and #1872 |
| 3 · Scotland's microdata | 10–12 | María | 1,684 FRS households, pooling FRS years (#1838, #1765), new Scottish data, the live calibration dashboard |
| 4 · Council Tax Reduction | 13–14 | Vahid | What policyengine-uk simulates in Scotland, Wales and England, and Axiom's rule files |
| 5 · Axiom and benchmarking | 15–16 | Max | Axiom's rule files, and how a government can compare its model with PolicyEngine and trace the gaps to the law |
| 6 · Next steps | 17 | All | Tools and access for benchmarking data, simulations and policy scoring |

## Sources, checked on 9 December 2026

- policyengine-uk main `c83449d5` (v2.182.0). The published Budget runs use
  2.179.2 through policyengine 6.22.0, so #2984's later changes and #3008 are not
  in them.
- Microcosm main `c32b2aae`.
- Axiom rulespec-uk main `268bf066`.
- Dashboard figures are from the four posts and the dashboard as published.

## What not to claim

- **Scottish property income by income band:** we calibrate a Scottish total
  only (#1872). No published table gives Scottish counts by band, so we haven't
  fixed the overestimate at £40k–£49,999 and £90k+ that Helen found, and we
  haven't re-run her comparison on the 3 December build. No work on the split
  is under way: #1327 is the October tool behind the tables she checked.
- **#1872's targets:** they apply the 2023-24 outturn shares in the Scottish
  Government's [Scottish Income Tax 2027 to 2028: technical factsheet](https://www.gov.scot/publications/scottish-income-tax-2027-to-2028-technical-factsheet/)
  (3 December 2026: about 4.5% of Scottish taxpayers have property income, and
  it is about 1.2% of their total income) to SPI 2023-24 Table 3.11's Scottish
  taxpayers and total income, uprated to 2025. The shares are rounded, so quote
  the targets rounded.
- **#1872 and the published dashboard:** the dashboard's build (3 December)
  predates #1872's merge (7 December). The dashboard's method note says its
  build is calibrated to the same factsheet figures, giving £1.62bn in 2027-28.
- **#1145:** until it merged on 12 October, Microcosm left the SPI's UK property
  income amounts by income band out of calibration; they are calibration
  targets now. Receipts (PRIS 2024-25 Table 13) and finance costs (the SPI tape)
  are built before calibration.
- **Council tax (#1550):** Scottish bills are levelled to the official 2024-25
  total before calibration. It isn't a calibration target.
- **Rents (#1305):** the Broad Rental Market Area rows bind in the local-area
  build only.
- **Pooled FRS:** #1838 is open and the pooled file isn't calibrated yet. Today's
  releases are each one FRS year, so the published Budget figures don't use
  pooling. Its Scottish sample, about 5,400 households, is quoted rounded. Their
  distributional analysis divides the weights by three; ours ages the older
  years and calibrates. Present that as what we do, not as a criticism.
- **Calibration dashboard:** the embed opens on "Latest", the 22 November
  release, which predates the Scottish property income targets. Pick the
  3 December release (`6608c43f`) in its Release menu; the page has no link to a
  release.
- **Scottish CTR:** the band E to H relief (reg 79(2)) is not modelled. English working-age CTR is simulated for 5 councils only.
- **Axiom:** 100 English councils' working-age schemes are encoded, out of 296.
  The Scottish award isn't assembled yet (rulespec-uk #442).
- **Benchmarking (slide 16):** don't say Axiom can run the full set of Scottish
  benchmark cases yet. The Scottish CTR award isn't assembled, and its Scottish
  income tax pipeline takes one person's earnings at 2026-27 rates. PolicyEngine
  runs the cases, and Axiom's citations help trace the gaps. Don't say every
  value carries its effective dates or cites its source either: 674 of the 1,500
  start dates in rulespec-uk's `uk/` (test files excluded) are the placeholder
  0001-01-01 (rulespec-uk #548), and some generated constants aren't grounded
  in the source they cite (rulespec-uk `docs/ENCODING-GAPS.md`).
