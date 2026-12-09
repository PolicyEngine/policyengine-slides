# Scottish Government meeting, 9 December 2026

19 slides at `/slides/scottish-government-2026-12`, a follow-up to the
[9 October deck](../scottish-government-2026). Helen Price asked to "catch up
and compare modelling" after seeing the Scottish Budget 2027-28 dashboard.
Call: 14:15 to 15:00 UK time, with Vahid, Max and María.

| Part | Slides | Presenter | What it covers |
| - | - | - | - |
| 1 · The Scottish Budget 2027-28 | 3–6 | Vahid | The live dashboard (embedded), the four posts of 4 December, our estimates beside the official ones |
| 2 · Property income in Scotland | 7–9 | Vahid, María | Helen's 16 November comparison with outturn; Microcosm #1145, #1535 and #1872 |
| 3 · Scotland's microdata | 10–12 | María | 1,684 FRS households, pooling FRS years (#1838, #1765), new Scottish targets, the live calibration dashboard |
| 4 · Council Tax Reduction | 13–15 | Vahid | What policyengine-uk simulates; the Pension Tax Allowance and pensioner CTR finding (#3011, fix #3013) |
| 5 · Axiom and benchmarking | 16–17 | Max | Axiom's rule files, and how a government can run its own model against them |
| 6 · Next steps | 18 | All | Where working together would help |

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
  fixed the overestimate at £40k–£49,999 and £90k+ that Helen found.
- **#1872 and the published dashboard:** the dashboard's build (3 December)
  predates #1872's merge (7 December). The dashboard's method note says its
  build is calibrated to the same factsheet figures, giving £1.62bn in 2027-28.
- **Pooled FRS:** #1838 is open and covers the local-area line only. The
  national release is still one FRS year. There's no published Scottish sample
  figure for the pooled data.
- **Calibration dashboard:** a Scotland geography filter was agreed on 8 December
  but isn't built yet.
- **Scottish CTR:** the band E to H relief (reg 79(2)) and a second adult rebate
  are not modelled. English working-age CTR is simulated for 5 councils only.
- **Axiom:** 100 English councils' working-age schemes are encoded, out of 296.
  The Scottish award isn't assembled yet (rulespec-uk #442).
- **Landfall:** its figures (6,619 cases on 19 November, no unexplained
  differences) are from its own methodology page.
