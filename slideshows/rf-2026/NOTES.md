# Presenter notes: PolicyEngine UK, for the Resolution Foundation

4 January 2027, 45 minutes. Ten slides, then
"Thank you", then six backup slides. The ten slides take about 13 minutes,
which leaves about 30 for discussion and next steps.

| Slides | Minutes |
|---|---|
| 1 to 4: what we built | 3 |
| 5 and 6: how it compares | 5 |
| 7 to 9: using it | 5 |
| 10: questions | the rest |

If time is short, show slides 2, 6, 9 and 10.

Use the arrow keys. Only slide 16 holds a live page; it needs a network
connection, and arrow keys inside its frame go to that page until you click
outside it.

## The talk

### 1. PolicyEngine UK

"Thanks for making the time. We'd like to show you what the model does now,
then hear how RF works."

### 2. What the Nuffield Foundation's support built

"The first grant ran from September 2024 to September 2025. It covered local
data, childcare and public services, comparison with other models, and tools
for AI. The second runs to June 2029 and covers Budgets by constituency, local
Council Tax Reduction schemes and results for local journalists."

Then ask question 1 from slide 10: which uses of the IPPR model matter most?
The answer decides which slides to dwell on.

What is partial, if asked:

- Childcare: England's entitlements and Tax-Free Childcare are in; the Welsh
  offer is partial. NHS, education and transport spending are in; adult social
  care is not.
- Model comparison: the grant named a dashboard comparing models household by
  household. We have published comparisons of totals, not that.
- Council Tax Reduction: Scotland, Wales, English pensioners and five English
  working-age schemes (Kingston upon Thames, Merton, Newham, Oxford and
  Westminster).

### 3. PolicyEngine applies the law to a file of households

"Every rule is a parameter or a formula you can read. We run the file once
under current law and once under the reform, and the difference is the
result."

Two behavioural responses are on by default: capital gains realisations, and
employer National Insurance passed through to pay. There is no labour-supply
response unless you switch one on.

### 4. We build the household file from the Family Resources Survey

"We start from 16,288 survey households. We add top incomes from HMRC's
survey, impute wealth and spending, draw benefit claims and fit the weights to
1,553 targets, mostly HMRC and DWP totals."

All 77,868 records come from those 16,288 survey households. The rest are copies that
carry top incomes or capital gains.

### 5. Close on relative poverty after housing costs, lower on a fixed line

"On the left, totals we fit to, so a close match is expected. On the right, a
check we don't fit to. Relative poverty after housing costs comes out at
19.6%, which is also DWP's rate. But our median income after housing costs is
5.7% higher than DWP's, so our poverty line is higher too. On DWP's own line we're about three points lower."

On DWP's fixed line we have 16.7% against 19.6% after housing costs, and 12.4%
against 15.9% before. We have yet to establish the full cause. The evidence so far points to the weights. In October we ran the survey's own households at the survey's
own weights, and the model reproduced HBAI's median and poverty rates, though
not its Gini
([review of 20 October](https://github.com/PolicyEngine/uk-living-standards-outlook/issues/1)).
We haven't repeated that test on the December build. On that build, counting
each survey household once gives 16.0% and a median of £702, against £753 with
the fitted weights. Equal weights are not the survey's weights, so this shows
how much the weights matter and no more.

The left side is in-sample: we fit the weights to those totals. The
right side is not: no HBAI figure is a target, though HBAI and our file start
from the same survey. Both are on the 19 December
2026 build. The eight totals outside 10% are six HMRC income cells, one student
support total and one legacy benefit total.

### 6. Billing me softly: RF's figures beside ours

"Your report has about 40% of households passing the individual test. We get
38%. On the household test we get 36%, and our family counts are about a fifth
higher. We'd like to understand those differences with you."

Make the scope clear at the start: these are income tests on survey data. They compare
household data and income definitions, not our tax and benefit rules with the
IPPR model's.

- Both sides use 2024–25 survey incomes. Family counts are benefit units.
  Our income deciles are person-weighted; the report doesn't name its
  weighting, so ask which it used. Deciles are of income after housing costs.
- The £185 divides £2bn among households that pass the income test, as page 9
  of the report does. Adding households that qualify through benefits gives
  £160, with benefit receipt as our model estimates it. On the income-test basis the tiered amounts are £220 and £85, the same
  as the report's.
- Households that qualify through benefits: about 25% in the report. Here it's
  24% on reported receipt and 26% on modelled receipt.
- Some families that pass only one test would get the discount either way,
  because they receive a qualifying benefit. Leaving them out gives 296,000
  working-age couples with children and 878,000 pensioner families. The report doesn't
  publish those two figures.
- We use annual income. The report's scheme would look at the last three months.
- Pensioner families: the Enhanced FRS, our earlier data file, gives 824,000. It has fewer
  homes with more than one family, 9% against 21%, which points to household
  composition. We haven't tested that against RF's data.
- Working-age couples with children: we find fewer that pass the household test, 1.4
  million against 1.8 million, but more of those fail the individual test.
- The run is from 5 October 2026. We haven't rerun it on the December build.

### 7. What you can run today, and what we could build together

"The left column is in the web app. The middle needs some Python. The right is
open work, and we'd like to hear which of it matters to you."

- Weights: we fit one year, 2025. After that the weights grow with the
  projected population, and incomes grow with the OBR's October 2026 forecast.
  We don't refit them to the projected age mix, employment or caseloads.
- We haven't tried to reproduce RF's Living Standards Outlook. Our public demo
  projection of October 2026 shows smaller changes: 1.3% average income growth
  for lower-income non-pensioner households against RF's 4.7% typical growth,
  and a fall in child poverty of 1.6 points against 3. The two are not like
  for like. They use different forecasts, survey years and measures, and ours
  has no refitted weights.
- Take-up: claims are drawn when we build the data. In Python you can change
  the claim of any benefit unit, but there is no switch that sets a rate such as
  80%.
- Earlier-policy baseline: possible today only by writing it by hand.
- Earnings: uprated with OBR average earnings, with no minimum-wage floor.

### 8. An analyst can start without writing Python

"The web app needs nothing installed. For your own charts, an AI coding
assistant can write and run the Python, and your analyst checks the result."

The published web app returns aggregate results only. The Python routes need
the household file. Access to it is by request, and needs UK Data Service
access first. Always have a person who knows the policy review what an assistant
produces.

### 9. A route to running PolicyEngine at RF

"The first step is small: you pick one chart you have published. We reproduce
it and trace each difference. Then one of your analysts reruns it, so you can
see the time it takes. If that holds up, run both models on a fiscal event."

Agree three things first: the chart and its definitions, how close is close
enough, and who reviews it. A chart from a past report works best, because its
answer is known. Scope and timing are for both sides to agree.

### 10. Questions for you

Leave this slide up for the discussion.

## Backup

- **12. Three UK tax-benefit models.** The IPPR column uses published sources
  only, dated where they describe one analysis. Ask RF to correct it. Sources
  are listed above the table in `content.ts`.
- **13. Autumn Budget 2026 costings.** Seven measures, 52% to 134% of the
  official estimate, as published on 31 October 2026. Six are the OBR's
  estimates; fuel duty is the government's. Two gaps are not yet
  explained. Fuel duty covers household petrol and diesel only, and £50m of
  our £301m is VAT: duty alone is 44% of the government's estimate, which the
  OBR did not certify. The Pension Tax Allowance row is income tax only. The Carer's Allowance row is
  before income tax on both sides; net of it, ours is £48m.
- **14. Coverage.** Counts are from policyengine-uk 3.35.33 (1 January 2027).
  The certified data build runs with 3.11.1.
- **15. Breakdowns.** The local 90% intervals hold the weights fixed, so they
  are too narrow.
- **16. Autumn Budget 2026 dashboard.** Live page; a summary in the PDF.
- **17. Who we are.** HM Treasury's record of its pilot is dated December
  2024. It found National Insurance close and income tax "less promising". We
  have not retested with them.

## Likely questions

**Does this test your tax and benefit rules against the IPPR model?**
Not yet. Slide 6 compares income tests, and slide 13 compares costings with
official estimates. A distributional chart from RF would be the first real test.

**Could one of our analysts do a chart on Budget day?**
Not on day one. The browser gives aggregate results now. A bespoke chart needs
the household file and somebody who can check the code. Step 2 on slide 9 is
there to measure how long it takes.

**Why is your poverty rate different from HBAI's?**
After housing costs the overall relative rate is the same, 19.6%. Ours is higher for children
(28.9% against 27.4%) and for pensioners (15.0% against 13.9%), and lower for
other adults (17.7% against 18.6%). We find fewer people below DWP's fixed
line: 16.7% against 19.6%. Our higher median raises our relative line, which
offsets that. The evidence points to the fitted weights, but we haven't
established the full cause. Both sets of figures start from
the same survey. DWP weights it to population totals; we also weight it to tax
and benefit totals. Work to bring the two closer is public, in
[microcosm#1710](https://github.com/PolicyEngine/microcosm/issues/1710).

On the 19 October 2026 build, relative poverty after housing costs was 18.1% and
the fixed-line rate before housing costs was 12.2%. So the first has moved to DWP's rate since, and the
second has barely moved.

For children after housing costs, compare like with like. The 23.7% for
November's build in microcosm#1710 is on DWP's fixed line. On that line the
December build gives 24.5%, against DWP's 27.4%. The 28.9% on slide 5 is on
our own relative line.

**Which benefits do you simulate, and which do you take as reported?**
Universal Credit, Pension Credit and Child Benefit are simulated, with drawn
claims. Disability benefits, Carer's Allowance and the State Pension rest on
reported receipt. Housing Benefit normally rests on reported claims too.

**How precise are results for small groups?**
All 77,868 records come from 16,288 survey households, and copies add no new
observations. Local results need at least 10 survey households and carry 90%
intervals, which hold the weights fixed and so are too narrow. We do not
publish intervals for national breakdowns yet. Offer effective sample sizes
with the first chart.

**Can we reproduce a number next year?**
Yes. Each release pins the model, the data build and the file's checksum.
Record the version with the result.

**Who maintains it?**
PolicyEngine does, through public pull requests. Anyone can read, run and
change the code under the AGPL.

**What does it cost?**
The model and the web app are free. Say that any paid support would need a
separate conversation.

## Sources

The main sources are in the `sources` map of [content.ts](content.ts).

| Figures | Source | Read |
|---|---|---|
| Grants | Nuffield Foundation project pages | 1 January 2027 |
| 1,553 targets and fits | Calibration results the web app serves, build `ec078bb0` | 1 January 2027 |
| PolicyEngine poverty, income and Gini | Our run on build `ec078bb0`, policyengine.py 6.31.7, policyengine-uk 3.11.1 | 1 January 2027 |
| HBAI | DWP, 26 March 2026, tables for 2024–25 | 1 January 2027 |
| Billing me softly | RF, 10 August 2026, pages 1, 3, 6, 7, 8 and 9 | 1 January 2027 |
| Our rebuild of it | uk-energy-reforms `14bf3b0`, run 5 October 2026, policyengine-uk 2.102.3 | 1 January 2027 |
| Budget costings | Autumn Budget 2026 briefing, 31 October 2026 | 16 December 2026 |
| Parameters, variables, test cases | policyengine-uk 3.35.33 | 1 January 2027 |
