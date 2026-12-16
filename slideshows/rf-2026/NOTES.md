# Presenter notes: PolicyEngine UK and the Resolution Foundation's modelling

20 slides: 19 in the talk, then one backup slide after "Thank you". About
10 minutes of talk, then discussion on slide 18. Eleven slides are spoken:
1, 2, 3, 4, 5, 9, 13, 14, 15, 17 and 18. Seven are passed without stopping:
6, 7, 8, 10, 11, 12 and 16. Slide 19 closes; slide 20 is shown only if
asked.

Slide 4 walks through the Nuffield work and ends by asking RF how it uses
the IPPR model; slides 13 and 15 then follow RF's answer. Working together
(slides 13 to 17) takes 6:15. Spoken time is about 10:00; passing the
reference slides adds about 30 seconds. Checkpoints, on arriving: slide 5
at 1:50, slide 9 at 2:40, slide 13 at 3:50, slide 14 at 5:20, slide 15 at
6:50, slide 17 at 9:10, slide 18 at 10:10. If RF's answer on slide 4 runs
long, pass slides 5 and 9 with a sentence each. Slide 10 is optional and
outside these times.

Use the arrow key. A click on a slide moves on one step. Slide 12 holds a
live page. Clicks and arrow keys inside its frame go to the page until you
click outside it. No slide builds. If time is short, cut slides 3 and 5 to
a sentence each, give only the child-poverty line on slide 9, and keep 13
to 17 whole.

Years: the weights are fitted to calendar 2025 (fiscal-year sources are
converted to 2025, 3/12 of 2024–25 plus 9/12 of 2025–26; DWP caseloads
are averaged over 2025), on FRS 2024–25 data. The rules the model runs for
2025 are 2025–26 rules, and "to 2031–32" for uprating is a financial year.
The HBAI comparison is for 2024–25, HBAI's latest year.

Where the deck describes the IPPR tax-benefit model or the Resolution
Foundation's method, it relies on published sources only, each dated.
"Not found in published sources" means only that, not that the thing does
not exist. Corrections are welcome throughout.

The policyengine.py 6.28.3 bundle pins the 11 December 2026 national
build (`e735f9c8`) and 10 December local build (`d9b525cf`). It certifies
the national build for policyengine-uk 3.0.1. Slides 6 and 7 describe
the rules in 3.6.9.

The national build has 79,266 household records and 67 source stages.
Of 1,540 published fits for 2025, 1,525 (99.0%) are within 10% of target.
The poverty, Budget, energy and scorecard comparisons use the earlier
runs named alongside them.

Behaviour, in one wording everywhere: no labour-supply response by
default; two responses are on (capital gains realisations, employer NI
passed through to pay).

Terms: ETB, the ONS's Effects of Taxes and Benefits on household income;
NTS, the National Travel Survey; BRMA, Broad Rental Market Area (the areas
LHA rates are set for), PIPR, the ONS Price Index of Private Rents.
A run receipt records the versions and build. In Python, request it
explicitly (Q5).

## Part 1. Introduction

### 1. Title (spoken, 15 seconds)

Thank the Resolution Foundation for the time. The deck has 20 slides: the
talk follows about half, and the last one is backup. What we say about
RF's method comes from published sources; please correct us.

### 2. Outline (spoken, 20 seconds)

One sentence on the four parts: the model and its data, then how we could
work together, then questions. One sentence on the word on screen:
Microcosm is PolicyEngine's household file, built from the FRS.

### 3. Who we are (spoken, 30 seconds)

"We are a non-profit, funded in the UK by the Nuffield Foundation. The
models are open source. They have been used, trialled or cited in
government and Parliament, and used in published research." Do not read the
cards. The bottom row is other organisations that have used or validated
PolicyEngine; the slide gives no specific use for each.

If asked:

- 10 Downing Street: its data science team, with PolicyEngine co-founder
  Nikhil Woodruff as a No10 Innovation Fellow, built the 10ds-microsim
  package on PolicyEngine; its results are described as supplementary,
  experimental analysis.
- HM Treasury: its transparency record (17 December 2024) describes a pilot
  alongside its own model and says HMT does not currently use PolicyEngine.
  The record gives no start date, so do not quote one. The notes to slide
  20 give the record's findings.
- House of Lords: the debate cited House of Commons Library research that
  used PolicyEngine.
- Mosley and Cornforth (2023) is an LSE Centre for Macroeconomics paper
  that combined PolicyEngine UK with NIESR's NiGEM model; both authors
  were at NIESR. NIESR's own card is its UK Living Standards Review 2025.
- The OBR's annual report lists PolicyEngine among organisations it engaged
  with. That is too weak a link to show, so it is left off.
- The Nuffield Foundation, two grants. Grant 1, £251,296, September 2024 to
  September 2025: local-area data (650 constituencies, 361 local
  authorities), childcare and public services in household incomes, a
  public scorecard of Budget results, and AI tools (a Claude Code plugin; a
  connector in preview). Grant 2, £300,000, July 2026 to June 2029: Budget
  analysis by constituency (slide 12), local Council Tax Reduction schemes
  and results for local journalists. This is what exists today; we do not
  claim each item was completed inside a grant period.

### 4. Our Nuffield Foundation work (spoken, 45 seconds)

"The first Nuffield grant, from September 2024 to September 2025, covered
local-area data, childcare and public services in household incomes,
comparison with other models, and tools for AI. Today we have data for 650
constituencies and 361 local authorities, a public scorecard that sets
published Budget results side by side, and a Claude Code plugin. The
second, from July 2026 to June 2029, funds Budget analysis by constituency, which you will see on slide 12,
local Council Tax Reduction schemes and results for local journalists."
What exists today is described; do not claim each item was finished inside
a grant period.

Then ask RF: "Before we go on, how does RF use the IPPR model today, and
which uses matter most?" Listen, and use slides 13 and 15 to follow the
answer.

## Part 2. The model and the data

### 5. PolicyEngine UK computes household incomes after taxes and benefits (spoken, 40 seconds)

"The architecture is the familiar one: rules applied to a household file,
under current law and under a reform, and the difference." What differs is
the household file: it is reweighted to official statistics (slide 9).

Behaviour, as the foot says: no labour-supply response by default; two
responses are on. Capital gains realisations use an elasticity of 1.0 from
Advani, Lonsdale and Summers (2024); employer NI is passed through to pay.
Either can be set to zero. The optional hours response follows the OBR's
labour-supply note. There is no general equilibrium.

### 6. How the rules are encoded (reference)

In policyengine-uk 3.6.9, 1,091 of 1,179 parameter files cite a source.
The model has 1,612 variables and 7,667 YAML test cases. The example
tapers the personal allowance before a Marriage Allowance election.
The formula then deducts any allowance the taxpayer gives up.

### 7. What the UK model covers (reference)

- The 3.6.9 registry lists 64 programmes, 38 complete and 26 partial.
  The model handles Welsh income tax separately.
- Household Energy Payment is partial in England and Wales. It omits
  exemptions and discretionary funds. The registry adds six partial
  Scottish benefits covering disability, Best Start and heating.
- Council Tax Reduction covers Scotland, Wales, English pensioners and
  five English working-age schemes (Merton, Kingston, Newham, Westminster
  and Oxford). Other English working-age claimants keep their reported
  award, limited to their share of the bill where another claim in the
  household is simulated.
- Local Housing Allowance is in the code, by BRMA, though not yet a
  registry entry.
- The registry lists alcohol, tobacco and gambling duties as partial.
  Slide 15 follows the registry.
- Firms and corporation tax are tagged "In progress": not in the model
  today.
- Wealth tax, land value tax and carbon tax exist only as hypothetical
  reforms.

### 8. Microcosm UK 2024–25: how the household file is built (reference)

Two choices matter for slide 15. We fit one year and draw take-up when
we build the file.

1. The released build places 2022–23 SPI income donors on FRS records.
2. Wealth comes from the Wealth and Assets Survey, round 8. For spending,
   the model draws a budget from a regression forest and a spending mix
   from one donor, then checks each decile. It uses the Living Costs and
   Food Survey 2024–25, ETB and NTS.
3. The build publishes 1,540 fits for 2025. Each weight can rise to
   10 times its starting value.

The build draws claim flags against DWP and HMRC figures, including for
families a reform might make eligible. UC has a separate housing costs
flag. Child Benefit has a separate payment opt-out. A run cannot set an
arbitrary take-up rate.

The 2024–25 FRS has 16,288 households. Microcosm has 79,266 household
records and 67 source stages. SHA-256 hashes identify the survey files.
We offer full access to Microcosm UK by token to anyone with UK Data
Service access.

### 9. Calibration: weights fitted to official statistics (spoken, 55 seconds)

On the 11 December build, 1,525 of 1,540 published fits are within 10%
of target. That 99.0% measures how well the weights reproduce the totals
we fitted them to. It says little about outcomes outside those targets.

For Universal Credit, all 107 published fits are within 10% of DWP's
figures. The same holds for all 13 Pension Credit and 18 PIP fits.

Now turn to the earlier check. On the 22 November build, calibration took the number of
children below HBAI's fixed after-housing-costs line from 4.02m to 3.40m,
against HBAI's 3.97m for 2024–25. We are investigating that gap.

If asked, 15 fits miss by over 10% on the 11 December build. Thirteen
are HMRC SPI rows, one is student support and one is Employment and
Support Allowance.
None is UC. Each weight has a ceiling of 10 times its starting value.
The 79,266 records draw on 16,288 FRS households.

For an out-of-sample test, Microcosm compares seven reforms with HMRC's
tax ready reckoner. Certification requires all seven comparisons and
sets no limit on the gaps.

HBAI sits outside the calibration targets. Q1 gives more detail.

- On the 19 October build (microcosm#1334), absolute BHC poverty was
  12.2% against HBAI's 15.9% and median income was about 6% high.
  With FRS grossing weights the 19 October build gave 16.0% BHC and
  19.5% AHC. On that 19 October build, pensioner absolute BHC poverty
  fell from 15.9% to 10.7% with calibration.
- Microcosm#1344 changed UC draws and income measurement. In the
  23 October comparison with uncertified build `e399d21ef`, relative
  BHC poverty rose from 13.7% to 14.3% (HBAI 15.9%) and relative AHC
  child poverty from 24.5% to 25.3% (HBAI 27.4%).
- On the 22 November build (microcosm#1710), 3.40m children (23.7%) fell
  below HBAI's fixed AHC line against 3.97m (27%), and 2.42m below the
  BHC line against 3.09m. Calibration cut the 22 November AHC count by
  about 0.6m. For workless families on the 22 November build, the AHC
  rate fell from 61% to 46%, against HBAI's 58%.
- In FYE 2025, HBAI's absolute and relative BHC rates both equal 15.9%
  because that year sets the absolute line.

Do not argue that RF's anchoring to outturn makes the level gap harmless:
the two-child limit check in the notes to slide 15 shows policy effects are
affected too.

### 10. Calibration diagnostics (reference, optional 30 to 60 seconds)

The slide and PDF show the same four cards for the 11 December build.
In 30 seconds, contrast one close fit with one miss. For example, the UC
count for three-child households was 0.045% below DWP's figure. The
Employment and Support Allowance count missed by more than 10%.

Of 1,540 published fits, 15 miss by over 10%, including 13 HMRC SPI rows.
With a full minute, mention the 67 source stages, the survey files and
the variables. Press the arrow key to move on.

### 11. How far results break down (reference)

The 10 December 2026 local build (`d9b525cf`) pools 58,087 FRS households
from 2022–23 to 2024–25. It makes five geographic copies per household
before selecting 150,000 records. Of the local targets, 98.9% are
within 10%. The effective sample share is 0.681. Weights can rise to
10 times their start. Certification covered six local checks with
reviewed exceptions.

Local results need at least 10 distinct survey households. Copies count
once. The 90% intervals use 1,000 Poisson bootstrap replicates with
calibration weights fixed, so they omit calibration uncertainty.

Household type, tenure and number of children are variables without a
standard output, so a breakdown by them is custom analysis. Vigintiles come
from `calculate_decile_impacts(..., quantiles=20)` in Python; the default
ranking income is unequivalised household net income, and a pre-computed
grouping can be passed with `decile_variable=`. Relative poverty is 60% of
the contemporary median; the absolute line is the 2024–25 line held in real
terms; "child" in the standard output is age 17 or under, and HBAI's
dependent children (`is_hbai_dependent_child`) can be used in Python
through the poverty output's `filter_variable`.

### 12. The Autumn Budget 2026 dashboard, by constituency (reference, live page)

Passed on the way to slide 13: press the arrow key and do not wait for the
page to load. Do not click inside the page. Stop only if asked what local
output looks like.

The dashboard uses the 25 October 2026 build and policyengine 6.11.1.
The 31 October briefing covers the energy payment, zero VAT on electricity,
fuel duty, the Pension Tax Allowance, property income tax, the trading
allowance and the Carer's Allowance taper. A separate 26 October test
took 8.1 minutes with one machine per measure in parallel. The web app
estimates three minutes for a UK national run.
The dashboard needs a network connection. If presenting
remotely, share the browser tab if the embed lags. In a PDF the slide shows
a summary card of the page's tabs and its run label.

The Nuffield Foundation's second grant funds this constituency-level
analysis.

## Part 3. Working together

### 13. Three ways to work together (spoken, 1 minute 30)

The heart of the talk starts here. "Three ways to work together. They can
be combined, and we would agree the scope and timing of any of them
together." One
sentence a card:

- A, use our public tools: the web app, the Budget dashboards and published
  analyses, as a second source. It needs nothing: no data access, no code.
- B, analyses together: RF specifies an analysis; PolicyEngine could run it
  and return the tables and the code. It needs a specification and time to
  review.
- C, run it in-house: RF's analysts run PolicyEngine, in Python or with an
  AI assistant. It needs data access, onboarding, and the steps on slide
  15.

Be even-handed on C: a change of model breaks the continuity of RF's
published series, and past figures would need reconciling. The lighter form
of C is RF's own prepared file run through PolicyEngine's rules (notes to
slide 15, B12).

If asked how an analyst would start, four routes in (no slide):

- The web app, policyengine.org/uk: parametric reforms and standard
  outputs, with no data access. Deciles, not vigintiles; no entitlement
  switch; no structural reforms.
- A Claude connector, asked in plain English: a preview, not yet launched.
- A Claude Code plugin: an assistant writes and runs the code; the analyst
  reviews.
- Python: `pip install policyengine`. Population runs need a token for
  Microcosm UK.

A reform is a parameter path and a value; the code around it stays in a
repository where it can be reviewed and rerun. An API exists; its UK
endpoints are not in the deck.

### 14. What PolicyEngine can bring (spoken, 1 minute 30)

"Whichever way RF chooses, this is what we bring." Do not read all eight
tiles. Pick four:

- Open model and code. Rules, data pipeline and tests are public; changes
  go through public pull requests.
- Microcosm UK data. The records are FRS-derived and not public; we offer
  full access to anyone with UK Data Service access, by token.
- New features, scoped with RF and built in the open. The next slide lists
  the candidates.
- Joint checks. One RF result reproduced and reconciled: slide 17.

The others, a word each: Python and AI tools (policyengine.py; a Claude
Code plugin), walk-throughs for analysts new to the model, the dashboards
(slide 12) and direct support from the team.

The top row is available now; the bottom row is what we would scope with
RF. Give no price, date or commitment.

### 15. Adapting PolicyEngine to RF's projections (spoken, 2 minutes 15)

"For RF's projections: what is ready, what we could work on together, and
what could stay with RF. This is our reading of your method, mainly from
Annex 1 of the Living Standards Outlook 2026, with Spread thin for the
Budget charts. Please correct us."

Ready now, one breath: OBR uprating to 2031–32, VAT and fuel duty, the four
HBAI poverty measures and deciles, and the benefit rules, including the LHA
freeze.

Could work on together, the four that matter. Take them in this order:

1. Future-year weights. PolicyEngine fits its weights to one year, 2025. It
   uprates incomes with OBR growth rates. It does not reweight to projected
   populations, employment or caseloads, which is central to RF's method.
2. Take-up per run. Take-up is drawn when the data are built. So an
   assumption such as "UC take-up of 80%" cannot be set for a run today
   (slide 8).
3. An earlier-policy baseline, for a Parliament's cumulative impact. Today
   it has to be written by hand.
4. Poverty closer to HBAI. On the 22 November build, calibration widened
   the child poverty gap on slide 9. Do not repeat the figures.

Say what "could work on together" means and no more: open work in our repositories,
shaped by what RF needs. No dates.

Could stay with RF: anchoring modelled growth to outturn, which could also be
added as an option, and RF's own assumptions, which are set as parameters
in a run. Which steps would stay in RF's code is question 3 on slide 18.

Full wording, if asked. These are the steps of an RF projection as we read
Annex 1 of the Living Standards Outlook 2026, grouped by what PolicyEngine
does today: done, partly, not yet. The slide regroups them by who would do
the work.

Done:

- **B4. OBR uprating** (largely the IPPR model, per Annex 1). OBR October 2026 forecast for 2026–27 to 2031–32;
  earnings follow OBR average earnings; benefit rates follow September CPI.
- **B9. VAT and fuel duty** (in the IPPR model, per the 2018 description;
  indirect taxes are not in Annex 1). Spending imputed from LCF 2024–25; VAT (split
  from the ETB) and fuel duty are complete; alcohol, tobacco and gambling
  duties are partial in the registry (slide 7). The build draws a budget
  from a regression forest and a mix from one donor, then checks each decile.
  On the 15 November build, bottom-decile spending was about a quarter
  above the LCF's (microcosm#1717). Recheck that gap for December.

Partly:

- **B1. Latest FRS and HBAI.** Microcosm UK on FRS 2024–25;
  the model computes HBAI income and equivalisation. HBAI lies outside
  the calibration targets. Slide 9 dates the child poverty check.
- **B3. PIP caseloads.** For England we fit six age bands in 2025 only.
  Later projections use population growth. In Scotland, transferred
  cases use Adult Disability Payment.
- **B5. Earnings and pensions.** Private pensions rise by the previous
  year's RPI, capped at 5%. We found no minimum-wage floor with spillovers.
- **B7. Rents.** Private rents follow ONS PIPR by region to 2025–26, then
  the OBR's UK private-rents forecast for every region; social rents follow
  Regulator of Social Housing outturn, then England's rent cap (September
  CPI plus 1 point). An after-housing-costs deflator (CPI less rents,
  repairs and water, as in HBAI) is in the model
  (`consumer_price_index_ahc`). In LSO 2026, RF moves rents with earnings
  at a 12-month lag.
- **B8. Take-up.** The build draws flags using DWP's 2025 UC caseloads,
  its 2023–24 Pension Credit rates and HMRC Child Benefit rates. The UC
  claim flag alone can leave housing costs unpaid. Child Benefit has a
  separate payment opt-out.
- **B11. Council Tax Support.** RF's LSO 2026 omits local variation.
  We model Scotland, Wales, English pensioners and five English
  working-age schemes. Other English working-age claimants keep their
  reported award, limited to their share of the bill where another claim
  in the household is simulated. RF calls Council Tax Reduction "Support".

Not yet:

- **B2. Future-year weights** (RF's own step). We fit 2025 and grow
  weights uniformly with ONS population. Uprating covers money and
  quantities of tobacco and alcohol. Microcosm's static-ageing code has
  no UK projection reader.
- **B10. Anchoring to outturn** (RF's own step). Not in the model; runs give levels by
  year, so it would stay in RF's own code or be added.
- **B12. Rules on RF's own file.** `UKSingleYearDataset` takes person,
  benefit-unit and household tables. `UKMultiYearDataset` needs the same
  people, units, households and memberships every year. It orders each
  year's rows by ID to match the first year. RF could supply its own
  weights and uprated values. Map the variables and supply claim flags,
  since UC defaults to claiming. We have yet to try this on an RF file
  (policyengine-uk `data/entity_contract.py` and `simulation.py`).

Not on the slide, if asked:

- **B6. Savings income.** We impute wealth from WAS round 8. The specified
  OBR path grows savings income per head from 2022–23 to 2025–26, then
  uses GDP per head. In LSO 2026 RF models savings income in WAS.
- Behaviour: no labour-supply response by default; two responses are on
  (capital gains realisations, employer NI passed through to pay). RF's
  method describes none.
- Managed migration to Universal Credit is modelled year by year.
  Sanctions are modelled in neither (a search of policyengine-uk found
  none).

RF's method as we read it (Living Standards Outlook 2026, Annex 1), if
asked. It is our reading; ask to be corrected:

1. LSO 2026 starts with FRS and HBAI 2023–24. RF's October 2026 work
   uses 2024–25.
2. Reweight (RF): to ONS population projections, OBR participation and
   unemployment, and PIP caseload projections.
3. In LSO 2026 the IPPR model projects most market incomes. Earnings
   follow OBR average earnings with a minimum-wage floor and spillovers.
   LSO 2026 uses RPI capped at 5% for private pensions. RF imputes
   savings from WAS. Annex 1 does not say whose code handles rents.
4. In LSO 2026 the IPPR model applies each year's rules and deductions,
   with UC take-up at 80% and Pension Credit at 65% rising to 70%.
5. Anchor (RF): modelled growth rates, and absolute changes in poverty,
   applied to outturn.

Two questions worth asking if it comes up: has the method changed since
February, and is "the IPPR model" still the right name for what RF runs?

RF's published analyses in PolicyEngine, if asked. Code references as of
16 December 2026 are in the README.

- Done. Budget measures by decile (Spread thin, 29 October 2026, Fig 8)
  in the web app and Python, with vigintiles in Python only. The LHA
  freeze (Spread thin, 29 October 2026, Fig 9) uses rates by BRMA and
  a freeze parameter.
- Partly. Ranking income: unequivalised by default; equivalised HBAI
  deciles are built in, and any grouping can be passed in Python.
  Projections (LSO 2026): OBR uprating to 2031–32, no future reweighting.
  Non-take-up (Billing me softly, 10 August 2026) needs Python. Check UC
  housing costs and the Child Benefit opt-out separately. RF's What a
  ratchet! (10 June 2026) puts the net saving at about £650m in 2029–30.
  We would need to write the smoothed earnings path.
- Partly, child poverty (LSO 2026, Fig 15). With full UC take-up on the
  22 November build (#1710), removing a fully rolled-out two-child limit
  lifted about a fifth fewer children out of absolute poverty than the
  IFS estimate of 630,000 for 2025–26. With modelled take-up on the
  22 November build, the gap was about a quarter if the IFS adjusted for
  take-up. On the 15 November build, cost and affected families were
  within about 5% of official figures.

  On the 11 December build, fitted 2025 UC household counts were below
  DWP's figures by 0.173% for two children, 0.045% for three and 0.036%
  for four. These fits measure caseloads only.
  The baseline abolishes the two-child limit from 6 April 2026.
  The standard output counts everyone aged 17 or
  under; HBAI's dependent children are a filter in Python
  (`is_hbai_dependent_child`). In the code, `in_poverty_bhc` is absolute
  poverty and `in_relative_poverty_bhc` relative.
- Not yet. Cumulative impact of a Parliament (Spread thin, 29 October
  2026, Fig 20) needs a hand-written earlier-policy baseline.
  For Counting the cost (8 October 2026), the file projects forward
  from 2024–25 only, so earlier years are untested. Council tax reform
  (Home economics, 24 September 2026, model unspecified) would use
  council tax and WAS property wealth. We would need to write the
  proportional property tax.
- RF's child poverty figures in different reports are on different bases.
  Quote Spread thin only: 27.7% to 25.1% over the Parliament (29 October
  2026).
- Breakdowns by family type, tenure or number of children are custom
  analysis in Python (slide 11).

Smaller steps are part-built and not on the slide: the minimum-wage floor,
rents after 2025–26 and PIP caseloads beyond 2025. They would join the
work-on-together list.

### 16. An RF proposal already modelled: the targeted energy bill discount (reference)

Passed without comment. The two pills open the dashboard and the analysis
code. RF's 10 August 2026 proposal for Great Britain covers households
on a means-tested benefit or below the £24,000 test on the highest
individual income. RF's August estimate of about 40% covers the test alone.

PolicyEngine's 5 October 2026 run covered 42% of 28.6m GB households
through either route. In the 5 October run the test alone covered 35%
in 2026–27 and 38% on 2024–25 incomes. Both analyses use the FRS.
This could be a smaller pilot for slide 17. See uk-energy-reforms
`14bf3b0`, `analyses/rf-billing-me-softly`.

### 17. A suggested pilot project, together (spoken, 1 minute)

"The smallest useful step: reproduce one RF chart in PolicyEngine and
investigate the differences; scope and timing are for us to agree." Walk the four steps in a breath: choose one chart,
reproduce it with the same measures and year, reconcile, decide.

The output that matters is the reconciliation, not agreement: the
differences traced, as far as we can, to data, rules, take-up and uprating. Then the tiles. RF
brings the chart, its definitions and a reviewer. PolicyEngine brings the
run, the code and a reconciliation note.

A possible first chart is the Budget distribution chart (Spread thin, 29 October 2026, Fig 8).
The first job would be agreeing the list of measures, because the two
headlines differ in scope. End: no commitment on timing; the choice of
chart is RF's. Which analysis to try first is question 2 on slide 18.

If asked: we know of no published reconciled comparison between
PolicyEngine and the IPPR model; the scorecard sets published figures side
by side and reconciles nothing.

Detail, for questions:

- RF's Spread thin (29 October 2026, Fig 8) covers a £4.4bn package.
  PolicyEngine's 31 October briefing covers seven measures costing
  £3.11bn in 2026–27. First agree on which measures to include.
  What we need exists in Python, including vigintiles with RF's
  equivalised ranking passed in as a grouping, and indirect taxes on LCF
  2024–25 spending. Thin cells at vigintile level are a risk, so deciles
  would be shown alongside. Recheck the bottom-decile spending gap from
  15 November (microcosm#1717) and where UC receipt sits in the income
  distribution on the current build.
- A smaller alternative is Billing me softly (10 August 2026, slide 16).
  A full take-up test needs separate checks for UC housing costs and
  the Child Benefit opt-out. Housing Benefit and Council Tax Reduction
  can default to reported receipt. Working-age Housing Benefit allows
  new claims in specified or temporary accommodation.
- Not suggested first: the Living Standards Outlook projection (it rests on
  future-year reweighting), the cumulative-Parliament chart (it needs a
  hand-written earlier-policy baseline) and reconciling the two-child limit
  rows (RF's October 2025 figures predate the April 2026 abolition now
  in PolicyEngine's baseline, so we would need to rebuild the baseline).

## Part 4. Questions

### 18. Questions for discussion (spoken, 20 seconds, then discussion)

Stop presenting and leave this slide up. Read question 1 aloud: "Which way
of working suits RF: public tools, joint analyses or in-house?" The other
four follow from the answer: which analysis to try first, which projection
steps stay in RF's code, what RF would need to see to trust the results,
and who would use it.

The backup slide, the model comparison, is past "Thank you" (slide 20).
Press on to reach it; the left arrow steps back.

### 19. Thank you (closing)

Offer to send the deck as a PDF, with the notes behind slide 15 updated
once the remaining checks finish. If asked who maintains the model
after grant 2 ends, say PolicyEngine maintains it in the open and changes
go through public pull requests; make no commitment beyond that.

## Backup

### 20. PolicyEngine, the IPPR model and UKMOD (backup)

Backup. Show it if asked how PolicyEngine differs from the IPPR model or
UKMOD.

"Three models use the same survey." Start with weights. PolicyEngine fits
weights for 79,266 records against official totals. Slide 9 shows the
child poverty gap on the 22 November build. UKMOD's April 2026 report
describes FRS grossing weights, HBAI weights in its extension and a
three-year pool for thin cells. In LSO 2026, RF reweights projection
years in its own code. Leave the other five rows to read.

All three inherit the FRS's thin coverage of top incomes and handle it
differently. The IPPR column is what we found
published; "Not found in published sources" means only that.

The cells are a few words each. Fuller wording, row by row:

- Base survey, UKMOD: input data on the 2024 wave of the FRS (2024–25)
  since release B2026.03 of 22 June 2026, single-year and three-year
  pooled. The April 2026 country report (CeMPA working paper 8/26)
  documents FRS 2023–24: 36,248 individuals and 16,754 households.
- UKMOD's April 2026 report describes an optional HBAI extension that
  substitutes HBAI incomes and weights, including high-income adjustments
  (pp.31, 85). It recommends the extension for cross-sections (p.101).
- Benefit take-up, IPPR model: a partial take-up algorithm since 2017,
  calibrated so that modelled take-up matches DWP and HMRC statistics
  (Scottish Government, 2018); UC 80% and Pension Credit 65% rising to 70%
  in LSO 2026. UKMOD's April 2026 report describes editable rates by
  claimant type, on by default, with reported recipients first (pp.31, 79).
  CeMPA calls its rates "now somewhat dated".
- The 11 December build has 1,540 published fits for 2025 (HMRC 777,
  ONS 364, DWP 234, MHCLG 82, others 83), with 99.0% within 10% in sample.
  UKMOD's April 2026 report gives 58,163 households in the three-year
  pool UK_2023_b2 (p.82). The Fraser of Allander's March 2025 IPPR run
  used FRS grossing weights (gross4) and calibrated incomes to HBAI.
- Licence and maintainer, IPPR model: from CeMPA working paper 7/21 (2021),
  written by UKMOD's developers. It says the model is "licensed to users
  for a hefty fee" and that structural reforms are commissioned from PERU
  at Manchester Metropolitan University, which maintains it. It also says
  that, with UKMOD, it completes the list of "publicly available" UK
  tax-benefit models. It does not call the IPPR model closed, so neither do
  we. PolicyEngine: rules, tests and data pipeline open source under AGPL
  and MIT; changes go through public pull requests.

Not on the slide, if asked:

- Published work using it: WP 7/21 names IPPR, RF, JRF, NEF and Legatum for
  the IPPR model; the Fraser of Allander Institute used it (v2.7.8) for
  Scottish child poverty modelling (March 2025). "Mosley and Cornforth
  (with NiGEM)" is the paper on slide 3.
- Wealth and spending: PolicyEngine imputes WAS round 8 and LCF 2024–25
  onto FRS records. UKMOD's April 2026 report lists financial capital for means tests and
  no data on capital gains, inheritances or property sales, so it excludes
  capital gains tax, inheritance tax and stamp duty.
- Geography: IPPR published results for all 12 regions and nations from its
  model (10 June 2024). UKMOD's April 2026 report lists region of residence
  and optional extensions for the nations and London (p.31).
- Validation: UKMOD publishes an annual country report validating against
  administrative data and HBAI.
- The Scottish Government's 2018 text describes the "IPPR/Resolution
  Foundation/Landman Economics" model, before PERU took it on, so cells
  drawn from it may be out of date.
- TAXBEN is not a column because we hold too little published detail for a
  fair one.

Limits and checks, if asked "how do you know it is right" (no slide):

- The fit is in sample. Microcosm also checks seven reforms against
  HMRC's tax ready reckoner out of sample. We have yet to reconcile
  results with another model.
- HM Treasury's pilot (record of December 2024): National Insurance results
  close, income tax comparisons "less promising"; not deployed. Say what
  the record says and no more.
- Limits include the child poverty gap on the 22 November build (slide 9),
  firms and corporation tax in progress, and weights fitted to 2025 only.
  Local results need at least 10 distinct survey households.

The scorecard rows are not in the deck, because they are not like-for-like
with RF: RF's figures predate the two-child limit's abolition and use an
earlier forecast, data year and baseline, and reconciling them needs a
rebuilt baseline (slide 17). If asked, give the figures but do not quote
the gaps as agreement. These are the only model runs on the scorecard
labelled "comparable" against RF (policyengine-scorecard 771c028, `app/public/data/
populations.json`, built 30 October 2026; harvest
`sources/harvest-uk-ab2025-2026-09-24/`). PolicyEngine's runs used
policyengine-uk 2.132.6 on the Microcosm UK 2024–25 build of 19 October
2026 (20261019T083323Z-6cba5d71). RF's figures are from No half measures
(October 2025), before the two-child limit was abolished from April 2026:

| 2029–30 result | RF, 30 October 2025 | PolicyEngine, 19 October 2026 build | Gap |
| --- | --- | --- | --- |
| Scrap the two-child limit, Exchequer cost | £3.5bn | £3.19bn | −9% |
| Scrap it, fewer children in relative AHC poverty | 480,000 | 445,000 | −7% |
| Three-child limit instead, fewer children in relative AHC poverty | 350,000 | 318,000 | −9% |

The scorecard counts two things. The 24 September 2026 harvest in
`lanes.json` lists 2,649 Autumn Budget 2025 claims from eight modellers,
among them UKMOD, IPPR, RF and the IFS, 628 with a PolicyEngine
counterpart. The 30 October 2026
scorecard also lists 758 UKMOD statistics.

The 30 October 2026 `populations.json` has 755 Autumn Budget 2025 rows
from eight modellers. Of those October rows, 633 have a PolicyEngine
value (628 on policyengine-uk 2.89.2, five on 2.132.6) and 122 have gaps.
The 30 October file marks 14 RF rows comparable, the three reforms above
and 11 baseline uprating rates from Catching up? and LSO 2026. Most others
ran on policyengine-uk 2.89.2 and an earlier data build (bundle dated 19
June 2026), including the example of cutting the higher-rate threshold and
the NI upper earnings limit to £46,000 (RF £9.0bn, PolicyEngine £6.62bn).
The scorecard grades nothing, and the deck quotes no agreement rate from
it.

Certification requires all seven HMRC comparisons to be complete.
The size of the gap does not determine certification. Other checks
include HBAI on the 19 October build (#1334) and the 22 November build
(#1710, children), and the October Budget comparison below.

The OBR comparison, if asked. PolicyEngine's published
costings of the seven Autumn Budget 2026 measures ran from 52% to 134% of
the OBR's (briefing of 31 October 2026: policyengine 6.11.1, Microcosm
build of 25 October 2026). Two gaps are not yet explained.

| Measure, year | PE as % of OBR, 31 Oct 2026 briefing | Main reason for the gap |
| --- | --- | --- |
| Household Energy Payment, 2026–27 | 75% | The devolved share and £100m for English councils are not modelled |
| Zero VAT on electricity, 2026–27 | 114% | A different spending base (ONS series 10–12% lower) |
| Fuel duty, 2026–27 | 52% | Household fuel only: about £13bn of a £24bn base |
| Pension Tax Allowance, 2029–30 | 134% | Not yet explained; 670,000 gainers against HMT's 500,000 (2027–28) |
| Property income tax, 2029–30 | 109% | The OBR includes small behavioural responses (about £0.1bn) |
| Trading allowance, 2029–30 | 72% | Expense switching; no gross receipts in the data |
| Carer's Allowance taper, 2031–32 | 114% | Not yet explained |
| All seven, run together, 2026–27 | 79% | Only the first three are non-zero that year, so the total is their sum |

- Fuel duty: the official figure is the government's estimate, which the
  OBR used but could not certify.
- The 31 October 2026 briefing gives Pension Tax Allowance income tax
  costs of £42m, £112m and £193m against the OBR's £44m, £83m and £144m
  for 2027–28 to 2029–30. Its Table 6 (31 October) gives net costs after
  Pension Credit, Housing Benefit and Council Tax Reduction of −£30m,
  −£83m and −£144m. That net figure equals the OBR's
  income tax line in two years, not yet confirmed as more than a
  coincidence, so quote no net figure.
- The 31 October 2026 briefing puts the Carer's Allowance taper at £79m
  before income tax against the OBR's £69m, and £48m net of income tax.
- The 31 October 2026 comparison uses 2029–30 for income tax measures,
  after the Self Assessment timing gap. In the October comparison, the
  trading allowance is 53% in the OBR's 2028–29 catch-up year.
  The taper's first full year is 2031–32.
- The briefing calls the run static. None of the seven measures changes
  capital gains tax or employer NI, so the two default responses should not
  move these figures (not yet confirmed in the run's code).
- We make no claim about accuracy relative to the IPPR model, UKMOD or
  TAXBEN.

## Likely questions, with what we can say

Short answers for the five questions most likely to come up. "Say we will
follow up" marks what is not sourced; do not guess.

### Q1. Why does calibration lower poverty, and what are all-person poverty, the median and the Gini against HBAI?

Keep the October comparisons separate from December's fitted targets.
On the 19 October 2026 build, absolute BHC poverty was 12.2% against
HBAI's 15.9% and relative AHC poverty was 18.1% against 19.6%. On the
19 October build, median BHC income was £762 a week against £719 (about
6% high) and the Gini was 0.302 against 0.327. At FRS grossing weights
the 19 October build matched HBAI's median and gave 16.0% absolute BHC
poverty against 15.9% (microcosm#1334, uk-living-standards-outlook#1
and #4).

On the 19 October build, #1334 traced the shift to HMRC incomes below
£30k, UC caseloads through the take-up draw and pensioner benefit
caseloads. On the 22 November build, #1710's linear check reduced the
child gap by 0.10m when it dropped OBR spending lines, 0.08m for UC
payment bands, 0.05m for the benefit cap and 0.13m for disability,
carer and LCWRA rows together. It tested one group at a time. The
effects do not add up to the full gap.

### Q2. How many of the 79,266 are real FRS households, and how precise is a decile or vigintile?

All 79,266 records come from the 16,288 households in the 2024–25 FRS.
The other 62,978 are copies of FRS households: SPI income donors and
capital-gains support rows. Say we will follow up on the split. Each weight has a ceiling of 10 times
its start. On the 19 October build, calibration roughly halved the
effective sample compared with FRS weights (#1334).

We have no effective sample by decile or vigintile for RF's grouping.
The 90% intervals cover results below national level only. Say we will follow up on
national precision.

### Q3. Which benefits are simulated and which taken as reported, and what take-up rate does the file imply?

The model calculates UC, Pension Credit and Child Benefit using claim
flags. Housing Benefit and Council Tax Reduction can default to reported
receipt. Working-age Housing Benefit allows continuing awards and new
claims in specified or temporary accommodation. Unsupported English
Council Tax Reduction awards can be capped at a share of the bill.
For PIP, DLA, Attendance Allowance, Carer's Allowance and the State
Pension, say we will follow up with a simulated-or-reported list.

Reported recipients always claim. There is no single take-up rate. The build uses DWP's 2025 UC caseloads
by family type and award band, 2023–24 Pension Credit rates and HMRC
Child Benefit rates. A run cannot set UC take-up to 80%. Overriding
the UC claim alone can leave housing costs unpaid. Child Benefit has
a separate payment opt-out. Say we will follow up on the implied UC rate.

### Q4. What external evidence is there beyond the in-sample fit, and what has changed since HM Treasury's pilot?

If asked what has changed since the pilot: the record is dated 17 December 2024 and predates the Microcosm UK builds used here. Whether its income tax finding still holds has not been re-tested with HMT; say so. Do not claim it is fixed. Whether the pilot used the earlier Enhanced FRS file: say we will follow up.

Microcosm checks seven reforms against HMRC's tax ready reckoner out of
sample. Certification requires complete results, whatever the gaps.
The 31 October 2026 briefing puts seven Budget costings at 52% to 134%
of the OBR's figures, with two unexplained gaps. Slide 9 dates the HBAI
checks. We have yet to reconcile a result with another model (slide 17).

The 10 December local build pools three FRS years, 2022–23 to 2024–25,
with five geographic copies per household. The file has 150,000 records,
98.9% of its local targets within 10% (in sample) and an effective
sample share of 0.681.
Publication needs at least 10 distinct survey households. Copies count
once. The 90% intervals use 1,000 Poisson bootstrap replicates with
calibration weights fixed. Follow up on local out-of-sample checks.

### Q5. How would RF reproduce a number in a year, on what terms are the records held, and who maintains it?

In Python, call `build_execution_receipt_for_microsimulation` explicitly
with the years, reform and baseline. Keep the receipt and forecast.
The policyengine.py manifest pins the certified build, revision and
SHA-256 hashes. Pin the versions and build to reproduce a result.
Say we will follow up on how long older builds stay available.

In microcosm#1710, the three-child-limit estimate fell from 336,000 on
the 7 November build to 300,000 on the 15 November build.

We keep FRS-derived records in a private repository and publish tables.
We offer Microcosm UK by token to analysts with UK Data Service access.
PolicyEngine maintains the model through public pull requests.
