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
long, pass slides 5 and 9 with a sentence each. The live look at slide 10
is optional and not in these times.

Use the arrow key, not the mouse: a click anywhere on a slide moves on one
step. Slides 10 and 12 hold live pages, where a click inside the frame goes
to the page instead, and so do the arrow keys until you click outside the
frame. No slide builds. If time is short, cut slides 3 and 5 to a sentence
each, give only the child-poverty line on slide 9, and keep 13 to 17 whole.

Years: the weights are fitted to calendar 2025 (fiscal-year sources are
converted to 2025, 3/12 of 2024–25 plus 9/12 of 2025–26; DWP caseloads
are averaged over 2025), on FRS 2024–25 data. The rules the model runs for
2025 are 2025–26 rules, and "to 2031–32" for uprating is a financial year.
The HBAI comparison is for 2024–25, HBAI's latest year.

Where the deck describes the IPPR tax-benefit model or the Resolution
Foundation's method, it relies on published sources only, each dated.
"Not found in published sources" means only that, not that the thing does
not exist. Corrections are welcome throughout.

One Microcosm build is used for every data figure: the certified national
build of 22 November 2026 (b891aa69, certified in policyengine.py 6.20.3 on
24 November; "certified" means the build passed the release gates that
policyengine.py checks before it ships a dataset), with the local-area
build of 23 November (7081d968). Against the 15 November build in the BIST
deck: 1,536 targets (two more), 78,450 records, an effective sample of
about 7,500, and 57 source stages (a new-claimant UC draw; the build manifest names microcosm 41053d9, on main, clean); 98.8% within
10% is unchanged. Results run on other builds carry a run label: the
Autumn Budget 2026 dashboard (slide 12) and the Billing me softly
dashboard (slide 16) on the slide; the OBR costings, the scorecard rows
and the £46k example in the notes to slide 20.

Behaviour, in one wording everywhere: no labour-supply response by
default; two responses are on (capital gains realisations, employer NI
passed through to pay).

Terms: ETB, the ONS's Effects of Taxes and Benefits on household income;
NTS, the National Travel Survey; BRMA, Broad Rental Market Area (the areas
LHA rates are set for); PIPR, the ONS Price Index of Private Rents; a run
receipt, the record a run writes of the package versions, data build and
forecast it used.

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

Each parameter is a dated YAML file with a reference; each variable a short
Python formula; each test a YAML case. The counts are for policyengine-uk
2.179.0 and the registry line for 2.180.0; both are labelled. A structural
change is a pull request to a public repository, reviewed before it merges.

### 7. What the UK model covers (reference)

- Council Tax Reduction: Scotland, Wales, England's pensioner scheme and
  five English working-age schemes (Merton, Kingston, Newham, Westminster,
  Oxford) are simulated. Other English working-age claimants keep reported
  amounts.
- Local Housing Allowance is in the code, by BRMA, though not yet a
  registry entry.
- The registry lists alcohol, tobacco and gambling duties as partial; the
  code models them on imputed spending. Slide 15 follows the registry.
- Firms and corporation tax are tagged "In progress": not in the model
  today.
- Wealth tax, land value tax and carbon tax exist only as hypothetical
  reforms.

### 8. Microcosm UK 2024–25: how the household file is built (reference)

The reason for two "Could work on together" tiles on slide 15: one calibrated year
and take-up drawn at build. Three choices:

1. Top incomes come from the SPI 2022–23 public-use file at record level:
   10,000 copies of FRS households whose adults take SPI incomes, plus more
   copies in the bands above £200k, £500k, £1m and £2m.
2. Wealth (Wealth and Assets Survey round 8) and spending (Living Costs and
   Food Survey 2024–25, with the ETB and the NTS) are imputed onto the same
   records with quantile-regression forests (a machine-learning method that
   predicts a whole distribution, not just an average), so one file serves
   direct taxes, indirect taxes and wealth.
3. The weights are fitted to 1,536 official totals, each weight bounded at
   10 times its starting weight.

Take-up: people who report a benefit always claim; others are drawn to DWP
and HMRC rates or caseloads. Every benefit unit carries a stored claim
flag, including units not entitled today, so people a reform newly
entitles claim at a rate fixed at build (for Pension Credit, DWP's Savings
Credit-only take-up; for Universal Credit and Child Benefit, the early
single-rate draw). It cannot be set per run.

The costs: an effective sample size of about 7,500 from 78,450 records; the
SPI copies' industry is imputed; the targets are for 2025. The build has
57 source stages, each survey file pinned by SHA-256. The records are not
public: we offer full access to Microcosm UK to anyone with UK Data Service
access, by token. Slide 20 sets this beside the IPPR model and
UKMOD.

### 9. Calibration: weights fitted to official statistics (spoken, 55 seconds)

Say first what this is not. It is how well the weights reproduce the totals
they were fitted to. So 98.8% is not accuracy on anything else.

Its value is two things. Every target and its fit is on a public page. And
benefit caseloads match DWP's: for Universal Credit, 18% of targets within
10% at the starting weights, 97% after, in-sample.

Then the foot, plainly. This is the one place to give the figures. On the
fitted file, 3.40m children are below the after-housing-costs line. HBAI
has 3.97m, for 2024–25. At the starting weights the file gives 4.02m.
Calibration opens the gap, and we are working on it.

If asked: the 19 targets outside 10% are 15 HMRC SPI rows, 3 UC
household-type rows and 1 student-support row. One held-out check is
public: NEET 16–24, left out of the solve, came out 3.0% below ONS. Each
weight is bounded at 10 times its starting value. The 78,450 records
include the SPI copies of FRS households; the raw FRS 2024–25 household
count is not on the slide until it is sourced.

Untargeted checks against HBAI, which is not a calibration target. Q1
under "Likely questions" has the all-person figures and which targets move
the weights. Also:

- 19 October build (microcosm#1334): absolute poverty before housing costs
  12.2% against HBAI's 15.9%; median income about 6% high. At the FRS
  grossing weights the same rows reproduce HBAI (absolute BHC 16.0%, AHC
  19.5%), so the gap comes from calibration (pensioner absolute BHC poverty
  falls from 15.9% to 10.7%).
- microcosm#1344 changed UC take-up draws and the income targets. On an
  uncertified run it moved relative BHC poverty from 13.7% to 14.3% (HBAI
  15.9%) and relative AHC child poverty from 24.5% to 25.3% (27.4%).
- 22 November build (microcosm#1710, children only): 3.40m (23.7%) below
  the AHC line against 3.97m (27%); 2.42m below the BHC line against 3.09m.
  Calibration removes about 0.6m. Within groups it moves weight from poor
  to non-poor families: workless families are 61% below the AHC line at the
  starting weights and 46% after, against HBAI's 58%. The benefit cap rows
  explain only a small part so far.
- HBAI's 15.9% is both absolute and relative BHC poverty: its absolute line
  is referenced to FYE 2025 that year, so the two coincide.

Do not argue that RF's anchoring to outturn makes the level gap harmless:
the two-child limit check in the notes to slide 15 shows policy effects are
affected too.

### 10. The calibration dashboard, live (reference; optional 30 to 60 seconds)

The public dashboard, pinned to the 22 November build. It needs a network
connection; load it once before the meeting. To pass it, press the arrow
key and do not click inside the page.

If showing it, 30 seconds: one target that fits, such as a Universal Credit
caseload, with its official figure beside the fitted one; then one that
misses (19 of the 1,536 are outside 10%, 15 of them HMRC SPI rows). With a
full minute, name the other pages: pipeline (57 source stages), datasets
(each survey file, pinned) and variables. "Expand" fills the screen; "Back
to the slide" returns.

To leave, click once on the slide outside the frame, such as its title.
That click moves on to slide 11, so do not also press the arrow key. In a
PDF the slide shows a card of the four pages.

### 11. How far results break down (reference)

The local-area file is a separate build (7081d968, 23 November 2026):
150,000 households, 28,725 targets, 98.6% within 10%, effective sample
about 97,000, weights bounded at 10 times their start; all seven local
gates passed.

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

The dashboard models the Budget's household measures, including the energy
payment, zero VAT on electricity, fuel duty, the Pension Tax Allowance,
property income tax, the trading allowance and the Carer's Allowance taper.
Sources differ on the count, so the slide gives none. The run that produced
all the measures took 8.1 minutes with one machine per measure in parallel;
it is not a single-run speed. The web app's own estimate for a UK national
run is three minutes. It needs a network connection; if presenting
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
4. Poverty closer to HBAI. Poverty on the fitted file runs below HBAI's.
   The figures were on slide 9; do not repeat them.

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
  duties are partial in the registry (slide 7). On the 15 November build,
  imputed spending in the bottom income decile ran about a quarter above
  the LCF's (microcosm#1717). Which way that moves a result depends on the
  measure: shares of spending come out too low (#1717) and, on our reading,
  cash effects of duties too high. Not yet re-measured on the 22 November
  build.

Partly:

- **B1. Latest FRS and HBAI.** Microcosm UK on FRS 2024–25;
  HBAI-definition income and equivalisation computed in the model. HBAI is
  not a calibration target, and checks against it are made case by case:
  they find poverty below HBAI's (see slide 9).
- **B3. PIP caseloads.** Calibrated for 2025 only (England, six age bands);
  later years move only with population weights.
- **B5. Earnings and pensions.** Private pensions follow an OBR
  private-pension index, not RPI capped at 5%. A minimum-wage floor with
  spillovers was not found.
- **B7. Rents.** Private rents follow ONS PIPR by region to 2025–26, then
  the OBR's UK private-rents forecast for every region; social rents follow
  Regulator of Social Housing outturn, then England's rent cap (September
  CPI plus 1 point). An after-housing-costs deflator (CPI less rents,
  repairs and water, as in HBAI) is in the model
  (`consumer_price_index_ahc`). RF moves rents with earnings at a 12-month
  lag, which PolicyEngine does not.
- **B8. Take-up** (the IPPR model). Flags are drawn when the data are built: reporters
  claim, others are drawn to fit DWP 2025 UC caseloads, Pension Credit
  rates for 2023–24 and HMRC Child Benefit rates. Units not entitled today
  also carry a flag, used when a reform entitles them. The take-up
  parameters do not move a run.
- **B11. Council Tax Support** (local variation is not modelled in RF's
  projections). Simulated for English pensioners, Scotland,
  Wales and five English working-age schemes; other English working-age
  claimants keep reported amounts. Council Tax Reduction (slide 7)
  is the same scheme; RF's annex uses "Support".

Not yet:

- **B2. Future-year weights** (RF's own step). One calibrated dataset, fitted to 2025
  targets. Later years uprate money values only; household weights grow
  uniformly with ONS population. Microcosm's static-ageing reweighter has
  no UK projection reader.
- **B10. Anchoring to outturn** (RF's own step). Not in the model; runs give levels by
  year, so it would stay in RF's own code or be added.
- **B12. Rules on RF's own file.** Possible in Python:
  `UKSingleYearDataset` takes person, benefit-unit and household tables,
  and `UKMultiYearDataset` loads year-by-year tables as they are, so RF's
  reweighted and uprated file for each year could be run without
  PolicyEngine's uprating. The file must be mapped to PolicyEngine's
  variable names, and take-up flags must be supplied: without them the main
  claim flags, such as Universal Credit's and Child Benefit's, default to
  claiming. Not tried on an RF file. (policyengine-uk
  `data/dataset_schema.py`; docs `usage/simulations.md`.)

Not on the slide, if asked:

- **B6. Savings income.** A different method, not a better one. Wealth
  (property, financial, pension, ISA, debts) is imputed from WAS round 8.
  Savings interest comes from the FRS, with SPI donors at high incomes,
  grown by OBR savings income per head. RF models savings income in WAS.
- Behaviour: no labour-supply response by default; two responses are on
  (capital gains realisations, employer NI passed through to pay). RF's
  method describes none.
- Managed migration to Universal Credit is modelled year by year.
  Sanctions are modelled in neither (a search of policyengine-uk found
  none).

RF's method as we read it (Living Standards Outlook 2026, Annex 1), if
asked. It is our reading; ask to be corrected:

1. Base data: FRS and HBAI 2023–24 (2024–25 in the October 2026 work).
   That HBAI incomes carry DWP's SPI adjustment is our inference; Annex 1
   does not mention the SPI.
2. Reweight (RF): to ONS population projections, OBR participation and
   unemployment, and PIP caseload projections.
3. Uprate and impute: market incomes are projected "largely through the
   IPPR Tax Benefit Model". Earnings follow OBR average earnings with a
   minimum-wage floor and spillovers; private pensions RPI capped at 5%.
   The WAS savings imputation is RF's own. Annex 1 does not say whose code
   does rents.
4. Taxes and benefits (the IPPR model): each year's rules, with benefit
   deductions; Universal Credit take-up 80%, Pension Credit 65% rising to
   70%.
5. Anchor (RF): modelled growth rates, and absolute changes in poverty,
   applied to outturn.

Two questions worth asking if it comes up: has the method changed since
February, and is "the IPPR model" still the right name for what RF runs?

RF's published analyses in PolicyEngine today, if asked (checked against
policyengine-uk 5987eb3, microcosm cac12ab, policyengine.py 81bac43 and
policyengine-app-v2 d27867f, 25 November 2026):

- Done. Budget measures by decile (Spread thin, Fig 8): in the web app and
  Python; vigintiles in Python only. The LHA freeze (Spread thin, Fig 9):
  rates by BRMA, and a freeze parameter.
- Partly. Ranking income: unequivalised by default; equivalised HBAI
  deciles are built in, and any grouping can be passed in Python.
  Projections (LSO 2026): OBR uprating to 2031–32, no future reweighting.
  Non-take-up (Billing me softly): full entitlement in Python for Universal
  Credit, Pension Credit, Child Benefit, pension-age Housing Benefit and
  Council Tax Reduction where simulated; no switch in the web app. Pensions
  costings (What a ratchet; RF's figure is about £650m net saving in
  2029–30): the smoothed earnings link is an index path not yet written.
- Partly, child poverty (LSO 2026, Fig 15). The with-and-without difference
  runs, but larger families are under-represented (microcosm#1710), so
  effects are likely understated. On the 22 November build, removing a
  fully rolled-out two-child limit takes about a fifth fewer children out
  of absolute poverty than the IFS's published estimate (630,000, 2025–26;
  about a quarter fewer if the IFS figure is adjusted for UC take-up). On
  the 15 November build, cost and the count of affected families were
  within about 5% of official figures (UC households by number of children
  run 9–13% short of DWP's). The two-child limit is abolished from 6 April
  2026 in the baseline. The standard output counts everyone aged 17 or
  under; HBAI's dependent children are a filter in Python
  (`is_hbai_dependent_child`). In the code, `in_poverty_bhc` is absolute
  poverty and `in_relative_poverty_bhc` relative.
- Not yet. Cumulative impact of a Parliament (Spread thin, Fig 20): no
  "earlier policy, uprated" baseline; it has to be written by hand.
  Counterfactual histories (Counting the cost): the file projects forward
  from 2024–25 only, so earlier years are untested. Council tax reform
  (Home economics; RF's page does not state the model used): council tax
  and WAS property wealth are held; a proportional property tax is not
  written.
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
code. The proposal, for Great Britain, passports households on a
means-tested benefit or applies a test on the highest individual income in a household. RF's "about 40%" is the
income test alone; PolicyEngine's 42% counts households passported or
passing the test, and its income test alone gives 35% in 2026–27 (38% on
2024–25 incomes). It is not validation: the two figures share the FRS and
say nothing about which model is closer to the truth. It is a smaller
alternative for the pilot on slide 17. The analysis code is at
uk-energy-reforms 14bf3b0, `analyses/rf-billing-me-softly`; its README
gives 28.6m Great Britain households in the run for 2026–27, the base of
the 42%.

### 17. A suggested pilot project, together (spoken, 1 minute)

"The smallest useful step: reproduce one RF chart in PolicyEngine and
investigate the differences; scope and timing are for us to agree." Walk the four steps in a breath: choose one chart,
reproduce it with the same measures and year, reconcile, decide.

The output that matters is the reconciliation, not agreement: the
differences traced, as far as we can, to data, rules, take-up and uprating. Then the tiles. RF
brings the chart, its definitions and a reviewer. PolicyEngine brings the
run, the code and a reconciliation note.

A possible first chart is the Budget distribution chart, Spread thin Fig 8.
The first job would be agreeing the list of measures, because the two
headlines differ in scope. End: no commitment on timing; the choice of
chart is RF's. Which analysis to try first is question 2 on slide 18.

If asked: we know of no published reconciled comparison between
PolicyEngine and the IPPR model; the scorecard sets published figures side
by side and reconciles nothing.

Detail, for questions:

- The Autumn Budget 2026 distribution chart (Spread thin, Fig 8). Both sides have published on the same Budget, but the headlines
  differ in scope: RF's £4.4bn cost-of-living package against PolicyEngine's
  seven measures (£3.11bn in 2026–27). The pilot would start by agreeing the
  list of measures. What it needs exists in Python: vigintiles, with RF's
  equivalised ranking passed in as a grouping, and indirect taxes on LCF
  2024–25 spending. Thin cells at vigintile level are a risk, so deciles
  would be shown alongside. Two things to check first: the bottom-decile spending
  level (microcosm#1717) and where UC receipt sits in the income
  distribution on the current build.
- A smaller alternative, not on the slide: Billing me softly. The proposal is already encoded (slide
  16); the pilot would add the report's non-take-up method. PolicyEngine can
  run full entitlement for Universal Credit, Pension Credit, Child Benefit,
  pension-age Housing Benefit and Council Tax Reduction, not for working-age
  Housing Benefit or legacy benefits.
- Not suggested first: the Living Standards Outlook projection (it rests on
  future-year reweighting), the cumulative-Parliament chart (it needs a
  hand-written earlier-policy baseline) and reconciling the two-child limit
  rows (RF's figures predate the April 2026 abolition now in PolicyEngine's
  baseline, so it needs a rebuilt baseline).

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

"Three models on the same survey. These are design differences, not a
ranking." Then one row, "Weights". PolicyEngine fits
weights to official totals, so benefit caseloads match DWP's, in-sample. The cost is an effective sample of about 7,500 from
78,450 records, and the poverty gap from slide 9. UKMOD keeps the FRS
grossing weights, or HBAI's weights in its HBAI extension, so results stay
traceable to the survey; it also offers three years pooled for thin cells. RF reweights
projection years in its own code. Leave the other five rows to read.

All three inherit the FRS's thin coverage of top incomes and handle it
differently. The IPPR column is what we found
published; "Not found in published sources" means only that.

The cells are a few words each. Fuller wording, row by row:

- Base survey, UKMOD: input data on the 2024 wave of the FRS (2024–25)
  since release B2026.03 of 22 June 2026, single-year and three-year
  pooled. The April 2026 country report (CeMPA working paper 8/26)
  documents FRS 2023–24: 36,248 individuals and 16,754 households.
- Top incomes, UKMOD: the HBAI extension swaps in HBAI incomes and weights,
  with "adjustments that account for high income tax payers" (p.85). It is
  off by default (p.31); CeMPA recommends it for cross-sections (p.101).
  The report does not name the SPI.
- Benefit take-up, IPPR model: a partial take-up algorithm since 2017,
  calibrated so that modelled take-up matches DWP and HMRC statistics
  (Scottish Government, 2018); UC 80% and Pension Credit 65% rising to 70%
  in LSO 2026. UKMOD: on by default (p.79), rates by claimant type,
  reported recipients first (p.31), editable. CeMPA calls its rates "now
  somewhat dated".
- Weights, PolicyEngine: 1,536 targets (HMRC 776, ONS 366, DWP 234, MHCLG
  82, others 78); 98.8% within 10%, in-sample. UKMOD: FRS grossing weights;
  a three-year pooled dataset (UK_2023_b2: 58,163 households, p.82) eases
  thin cells. IPPR model: in the Fraser of Allander's 2025 run, FRS grossing
  weights (gross4), with each household's income calibrated to HBAI.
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
  onto FRS records. UKMOD holds financial capital for the means tests and
  no data on capital gains, inheritances or property sales, so it excludes
  capital gains tax, inheritance tax and stamp duty.
- Geography: IPPR published results for all 12 regions and nations from its
  model (10 June 2024). UKMOD has region of residence and extensions for
  the nations and London, off by default (p.31).
- Validation: UKMOD publishes an annual country report validating against
  administrative data and HBAI.
- The Scottish Government's 2018 text describes the "IPPR/Resolution
  Foundation/Landman Economics" model, before PERU took it on, so cells
  drawn from it may be out of date.
- TAXBEN is not a column because we hold too little published detail for a
  fair one.

Limits and checks, if asked "how do you know it is right" (no slide):

- Not claimed: no reconciled comparison with another model yet (a
  scorecard is in progress); the calibration fit is in-sample, with
  untargeted checks made case by case.
- HM Treasury's pilot (record of December 2024): National Insurance results
  close, income tax comparisons "less promising"; not deployed. Say what
  the record says and no more.
- Known limits: poverty below HBAI's (slide 9); firms and corporation tax
  in progress; one set of weights, fitted to 2025; an effective sample of
  about 7,500, and local areas need 10 or more survey households; the SPI
  copies' industry is imputed.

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

- Scrap the two-child limit, Exchequer cost, 2029–30: RF £3.5bn;
  PolicyEngine £3.19bn (−9%).
- Scrap the two-child limit, fewer children in relative poverty after
  housing costs, 2029–30: RF 480,000; PolicyEngine 445,000 (−7%).
- A three-child limit instead, fewer children in relative poverty after
  housing costs, 2029–30: RF 350,000; PolicyEngine 318,000 (−9%).

Two counts, measured differently. The scorecard's lanes file lists 2,649
claims harvested for the Autumn Budget 2025 from UKMOD, IPPR, RF and the
IFS, 628 of them with a PolicyEngine counterpart, and 758 UKMOD statistics.
Its populations file has 755 Autumn Budget 2025 rows with a result against
RF, UKMOD, the IFS, IPPR or four others: 633 carry a PolicyEngine value
(628 on policyengine-uk 2.89.2, 5 on 2.132.6) and 122 are marked as a gap. These three are the only reform runs the scorecard labels
"comparable" against RF: `populations.json` has 14 "comparable" RF rows,
and the other 11 are benefit uprating rates in the baseline (from Catching
up? and the Living Standards Outlook 2026), not reform runs. Most others
ran on policyengine-uk 2.89.2 and an earlier data build (bundle dated 19
June 2026), including the example of cutting the higher-rate threshold and
the NI upper earnings limit to £46,000 (RF £9.0bn, PolicyEngine £6.62bn).
The scorecard grades nothing, and the deck quotes no agreement rate from
it.

On calibration: untargeted checks against HBAI are made case by
case (microcosm#1334 on the 19 October build; microcosm#1710 on the 22
November build, children only; figures in the notes to slide 9), and the
OBR costings below are untargeted too. What is missing is a standing,
published method, not checks.

The OBR comparison, if asked. PolicyEngine's published
costings of the seven Autumn Budget 2026 measures ran from 52% to 134% of
the OBR's (briefing of 31 October 2026: policyengine 6.11.1, Microcosm
build of 25 October 2026). Two gaps are not yet explained.

| Measure, year | PE as % of OBR | Main reason for the gap |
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
- Pension Tax Allowance: income tax only (£42m, £112m and £193m against the
  OBR's £44m, £83m and £144m for 2027–28 to 2029–30). The briefing's Table
  6 shows a smaller net cost after Pension Credit, Housing Benefit and
  Council Tax Reduction (−30, −83, −144). That net figure equals the OBR's
  income tax line in two years, not yet confirmed as more than a
  coincidence, so quote no net figure.
- Carer's Allowance taper: before income tax (£79m, like the OBR's £69m
  spending line); net of income tax, £48m.
- Years: the income tax measures are compared in 2029–30, after the Self
  Assessment timing gap; the trading allowance is 53% in 2028–29, the OBR's
  catch-up year. 2031–32 is the taper's first full year.
- The briefing calls the run static. None of the seven measures changes
  capital gains tax or employer NI, so the two default responses should not
  move these figures (not yet confirmed in the run's code).
- We make no claim about accuracy relative to the IPPR model, UKMOD or
  TAXBEN.

## Likely questions, with what we can say

Short answers for the five questions most likely to come up. "Say we will
follow up" marks what is not sourced; do not guess.

### Q1. Why does calibration lower poverty, and what are all-person poverty, the median and the Gini against HBAI?

If asked for all-person figures: none is public on the 22 November build; say we will follow up. On the 19 October build (microcosm#1334, uk-living-standards-outlook#1 and #4): median BHC income £762 a week against HBAI's £719; relative AHC poverty 18.1% against 19.6%; Gini 0.302 against 0.327. At the FRS grossing weights the same rows reproduce HBAI (absolute BHC 16.0% against 15.9%; the median matches), so the gap is the weights, not the incomes or the rules.

Which targets do it: #1334 named three families that pull weight off low-income households (HMRC income bands below £30k, UC caseloads through the take-up draw, pensioner benefit caseloads). On the 22 November build, #1710's attribution of the children's gap gives OBR spending lines 0.10m, UC payment bands 0.08m, the benefit cap 0.05m, and disability, carer and LCWRA rows 0.13m as a block. It is not fully traced.

### Q2. How many of the 78,450 are real FRS households, and how precise is a decile or vigintile?

If asked how many records are real FRS households: 10,000 are SPI copies, plus more copies in the four top bands; the raw FRS 2024–25 count and the number of band copies are not sourced, so say we will follow up. Every record has a positive weight. Weights are concentrated: the top 1% of records hold 24% of the weight, and the largest weight sits at the 10 times bound. On the 19 October build, calibration roughly halved the effective sample from the FRS's own weights (#1334).

Precision: the national effective sample is about 7,500; we have not computed it per decile or vigintile on RF's grouping. We publish no standard errors for national results; the 90% intervals are for local areas only. Say we will follow up on national intervals.

### Q3. Which benefits are simulated and which taken as reported, and what take-up rate does the file imply?

If asked what is simulated: Universal Credit, Pension Credit, Child Benefit, pension-age Housing Benefit and Council Tax Reduction (where the scheme is modelled) are computed from the rules and gated by a stored claim flag. Working-age Housing Benefit and the legacy benefits are continuing awards only and cannot rise under a reform. Other English working-age Council Tax Reduction keeps reported amounts. For PIP, DLA, Attendance Allowance, Carer's Allowance and the State Pension, say we will follow up with a simulated-or-reported list; do not guess.

If asked for the take-up rate: there is no single rate to quote. Reporters claim; others are drawn to DWP's 2025 UC caseloads by family type and award band, Pension Credit rates for 2023–24 and HMRC's Child Benefit rates. The UC take-up parameter is read by no formula (checked at policyengine-uk 2.177.7, microcosm#1710), so "80%" cannot be set for a run today; a full-take-up run can (the claim flag set to true). The implied UC rate on this build: say we will follow up.

### Q4. What external evidence is there beyond the in-sample fit, and what has changed since HM Treasury's pilot?

If asked what has changed since the pilot: the record is dated 17 December 2024 and predates the Microcosm UK builds used here. Whether its income tax finding still holds has not been re-tested with HMT; say so. Do not claim it is fixed. Whether the pilot used the earlier Enhanced FRS file: say we will follow up.

External checks we can point to, none of them a calibration target: the seven OBR costings in the notes to slide 20 (52% to 134% of the OBR's figure, two gaps not yet explained); one held-out statistic, NEET 16–24, 3.0% below ONS; the HBAI checks on slide 9, which the file fails on poverty levels. There is no out-of-sample page for the UK and no reconciled comparison with another model. That is what the pilot on slide 17 is for.

If asked how the constituency figures are made: a separate file of 150,000 records fitted to 28,725 local targets (98.6% within 10%, in-sample; effective sample about 97,000), published only where 10 or more survey households lie behind a number, with 90% intervals. How the intervals are computed, whether copies count towards the 10, and any out-of-sample check of local results: say we will follow up.

### Q5. How would RF reproduce a number in a year, on what terms are the records held, and who maintains it?

If asked about reproducing a result: each run records the package versions, the data build and the forecast (the run receipt). A build is named by a release ID that resolves to a fixed revision, with its files pinned by SHA-256, and policyengine.py ships a manifest naming the certified build at each version. So a result can be rerun on the versions and build it was made with. How long old builds stay available: say we will follow up.

Be straight on movement: builds change often (15 and 22 November), and results move with them. In microcosm#1710 a three-child-limit result moved from 336,000 to 300,000 between two builds, not yet traced. A user who needs a stable series pins one version and one build.

If asked on what terms we hold and share the records: they are FRS-derived under the UK Data Service licence, kept in a private repository, reached by token; we publish tables, not records. We offer full access to Microcosm UK to anyone with UK Data Service access; RF's analysts would need their own UK Data Service registration. Do not describe the licence terms from memory.
