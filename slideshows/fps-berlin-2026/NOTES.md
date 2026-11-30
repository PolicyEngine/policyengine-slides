# Speaker notes: Who bears the AI shock?

2026 Franco-German Fiscal Policy Seminar, "AI and the Future of Public
Finances", Federal Ministry of Finance, Berlin, 1–2 December 2026. 25
minutes of presentation, then 20 minutes of open discussion.

The ministry runs the deck from its own machine, so it is sent as a PDF
by 27 November. No slide has build steps. Slide 25 embeds the live
dashboard in the browser deck; the PDF shows a screenshot (no QR code: the dashboard is not yet published).

Every number on the slides is the merged paper's (PolicyEngine/uk-ai-study main at
c42be9f, tax year 2027–28). The unmerged revision on PR #26 (calibrated
spells, and a closed capital account built into every run) is not in the
deck; slide 22 is the merged paper's own static closed account. If asked about spell
length, say it is the main revision under way. The paper's 9.5-month
spell break-even (see "If asked how solid the £7.3bn is") varies spell
length alone, so it does not preview the revision.
The two sections at the end ("If pressed for revised figures" and "If asked
what forecasters now expect") are not from the paper.

Keep "stress test" out of the talk: a ministry may hear it as severe but
plausible. Say "a scenario, not a forecast" instead.

If the ministry shows the PDF sent on 27 November rather than a
replacement, correct three slides aloud as you reach them (the lines are
in the notes for slides 10, 15 and 16).

## Timing

26 slides (five of them section dividers) in 25 minutes is under a minute each, so pace by part rather
than by slide:

| Part | Slides | Minutes | Ends by |
|---|---|---|---|
| Opening | 1–3 | 1.5 | 1:30 |
| 1 The question | 4–6 | 2.5 | 4:00 |
| 2 Data and method | 7–11 | 4.5 | 8:30 |
| 3 The central case | 12–16 | 5.5 | 14:00 |
| 4 Who and how | 17–19 | 4 | 18:00 |
| 5 What moves it | 20–23 | 4 | 22:00 |
| Close | 24–26 | 3 | 25:00 |

Slides 4, 7, 12, 17 and 20 are section dividers: say the part's title and
move on (a few seconds each).

The slides carry one headline per slide; the detail behind each is in
these notes. Spend about 15 seconds each on slides 14 and 15 (one
sentence, then move on), with the time going to slides 13, 16, 18, 19 and 22.
Slide numbers are in the footer for questions.

The slides call each random pick of who loses the job a "run" (the paper says "draw"). If asked: one run picks one set of displaced workers; repeating and averaging smooths out the luck of the pick.

Three bases appear, and the slides label them: 50-draw means (the central
case, the five rules, the reforms), 20-draw means (the channel split, the
margin comparison, the take-up and capital variants) and single draws at
seed 0 (the grid, the survivor-wage panel, the index table, the closure,
the decomposition); the half-year-spell policy run uses 5 draws. The
central cost is £7.3bn over 50 draws and £7.2bn over 20. Seed 0 ranks 19th
of 50 on cost, and 2nd lowest on the poverty and Gini changes.

## Opening

**1. Title.** Thank the organisers. One sentence: I take an AI
labour-market shock of a given size and ask how much the UK tax-benefit
system absorbs, and who bears the rest.

**2. Agenda.** A short introduction to PolicyEngine, then five parts.
Give the three results quickly so the audience knows where it is
going: who loses the job moves the Exchequer cost (£1.9bn to £11.3bn a year
across four rules for the same 7 per cent); how the loss arrives sets who
bears it (as wage cuts, poverty +0.3 points instead of +2.4, at £12bn more
cost); and the sign rests on assumed offsets. One speculative scenario,
applied all at once: a scenario, not a forecast.

**3. PolicyEngine.** Who we are, before the paper. A nonprofit; the rules,
data pipeline and analysis code are open source; UK and US models in one
Python package (JOSS 2026). In the UK, No 10's data science team built a
microsimulation tool on it, the Treasury ran a pilot evaluation, the OBR
engaged with it in 2025–26, and a Lords debate cited House of Commons
Library research that used it. In the
US, the Bureau of Economic Analysis runs it for its distribution of personal
income (2021 onwards), Joint Economic Committee Republicans built an
immigration fiscal impact calculator on it, and the Atlanta Fed works with
us on its Policy Rules Database. Use by these bodies is not endorsement of
this paper. Keep it to 30 seconds: the point is that the model is open and
can be checked.

## 1. The question

**4. Section: The question.** Divider; name the part and move on.

**5. Exposure by occupation.** The most exposed groups (administrative,
managerial, professional) pay well and carry much of the income tax and
NI base. Universal Credit, the UK's main means-tested benefit, mainly
helps low earners, so well-paid workers who lose income often get little
from it (savings, a working partner). Job-loss rates are the central quotas, proportional to
employment times exposure.

**6. Two open questions.** Incidence is unsettled (exposure, expertise
compression, juniors), and so is the margin (job loss or relative wage
decline). I hold the size fixed and vary both.

## 2. Data and method

**7. Section: Data and method.** Divider; name the part and move on.

**8. Overview.** Four steps: microdata, exposure, a person-level shock, the
tax-benefit model, run twice on the same records. PolicyEngine UK under the rules legislated or
announced for 2027–28 (frozen thresholds; higher dividend, savings and
property rates). The cost is the fall in the government balance, including
employer NI, with no VAT response. Absolute poverty uses the official
fixed line; 12.0 per cent before housing costs at baseline. The Gini uses
equivalised HBAI disposable income with negatives set to zero.

**9. Microcosm.** The FRS 2024–25 plus SPI records for top incomes,
imputations, and weights calibrated to 1,514 targets (98.7 per cent within
10 per cent). 29 million employees in 2027–28; 99.7 per cent have an
occupation group.

**10. Exposure.** The slide has no formulas; if asked, the adjusted score is AIOE × (1 − (θ − θmin)), shifted so the least exposed group is zero. Felten et al.'s AIOE times a complementarity factor from
Pizzinelli et al., rebuilt from O*NET and mapped to UK SOC2020 through the
DfE crosswalk, weighted by ASHE employment. I shift the score so the least
exposed group is zero, my normalisation. θ enters only relative to its
minimum and mean, so the rebuilt series' level offset does not matter.
Exposure varies between nine groups only. If asked: for the four groups
with a negative AIOE, a higher θ raises the score; the unadjusted AIOE
gives £8.0bn against £8.2bn after the displaced-count adjustment (see "If asked about other exposure scores").
If the PDF from 27 November is on screen, correct it aloud: it says a
higher θ lowers exposure, but for the four groups with a negative AIOE
(caring, skilled trades, process, elementary) a higher θ moves the score
towards zero, so it raises exposure. Say: "a higher θ moves the score
towards zero".

**11. The shock (scenario inputs).** Say: "We take the shock from an
Irish Department of Finance and ESRI study. Its job loss comes from a 2023
Goldman Sachs note: AI could replace 7% of US jobs if it took every job
with at least half its tasks exposed to automation. We treat it as one
speculative scenario, not a prediction. Like the Irish authors, we apply
it all at once, with nobody back in work within the year, to see how the
UK tax-benefit system responds. In the OBR's displacement scenario, about
a quarter as many people end up out of work." If asked whether 7 per cent
in one year is plausible, or whether it is an upper bound: we claim
neither. The rise in the return on capital comes from Doorley et al., who
motivate it with Cazzaniga et al., not from the Goldman note. The 2.6 per cent averages over all
baseline employees; paid to survivors only, their mean uplift runs 2.56–2.74
per cent by decile. Doorley et al.'s Irish inputs: 7 per cent displaced, 2.6
per cent survivor wage rise, interest and dividends up 39.8 per cent (the
return on capital up 0.4 points from 1.005 per cent; read it as a 39.8 per
cent uplift). If asked why +40 per cent: it is large only because the
starting return is low; from 4 per cent the same 0.4-point rise would be
+10 per cent. Name what is left out. No redundancy pay and no spell
length: the displaced are out of work for the whole year (a model limit). The newly displaced get UC only if
their benefit unit (adult, any partner and children, assessed together)
is simulated as a claimant. Job losses allocated by employment times shifted
exposure; survivor wages rise in proportion to complementarity; capital
income scaled by 1.398. Within each group, systematic sampling picks the
displaced. The model takes no spell length: the displaced are out all year.
(The last chip, on draws:) 72,504 employee records, but uneven weights give an
effective sample of about 5,810, so one draw's displaced count runs from
1.85 to 2.25 million. "±" is the spread across draws, not a confidence
interval.

## 3. The central case

**12. Section: The central case.** Divider; name the part and move on.

**13. Central case.** 2.04 million displaced, £7.3bn a year, poverty +2.4
points, Gini +1.8. The £7.3bn nets £42.5bn of displacement cost against
about £18bn from each offsetting channel, so the sign depends on the offset
assumptions. If asked why the chart says 7.2: the channel split needs extra runs, so it uses 20 of the 50 runs, whose average is £7.2bn; the bars add to 7.1 because the channels interact by about £0.1bn. Say (no longer on the slide): the cost and the poverty rise both assume a
full year out of work, and shorter spells lower both (the cost breaks
even at 9.5 months or less). Also say the cost leaves out corporation tax,
VAT and the £26.6bn pay bill of displaced public-sector staff; +0.82
on the relative line; +1.99 with full take-up and JSA. Then say: "In a
provisional rerun with shorter spells out of work, a different treatment
of capital income and other changes, we estimate a much lower cost and a
much smaller rise in poverty." If you mention the 9.5-month break-even,
say it comes from varying spell length alone, so it does not preview the rerun.
If pressed for figures, see "If pressed for revised figures" below.

**14. By decile.** 1.31 per cent of the second decile against 5.57 per
cent of the top move into unemployment (decile 1 is left blank on slides
14 and 15 because it depends on how households are ranked; the paper's
figure for it is 0.78 per cent), mostly because that is where
employees are. Giving every employee an equal chance of losing the job
gives a similar pattern. Women are 53 per cent of the displaced. Losses peak in the upper-middle deciles; on this
draw decile 8 loses 3.7 per cent of disposable income, 2.9 per cent over
20 draws, and which of deciles 6–9 loses most depends on the ranking. Ignore decile 1: its gain reverses
under another household ranking.

**15. Where the income loss falls.** One draw. Decile 8 loses most:
market income −5.0 per cent of baseline disposable income, benefits +0.3,
lower taxes +0.7 and other items +0.3 (council tax and pension
deductions), so −3.7 per cent (−2.9 per cent over 20 draws). Benefits and
lower taxes offset about a fifth of the market-income loss there. Market
income includes the capital gain. If the 27 November PDF is on screen,
say "market income" where it says "earnings".
At the top, the capital gain offsets lost earnings. Decile 1 depends on how
households are ranked; don't read much into it.

**16. Absorption.** Job loss alone, OBR-sized. Tax and benefits absorb 29
per cent: 1.8p per pound lost from higher benefits in total (3.0p in
cash benefits alone; 8.7p with full take-up and JSA), and the rest from
lower income tax and NI. The slide's "71p not replaced" is on that same
tax-benefit basis; counting lost pension contributions too, households
bear 66p (paper). Germany and France pay earnings-related unemployment
insurance and the UK does not; slide 23 tests a 50% wage insurance.
The model pays new-style JSA only where the
survey reports an award, so the newly displaced get none. If the 27
November PDF is on screen, correct it aloud: its "3p … lower taxes do the
rest" mixes bases (3p is cash benefits only; on the 29 per cent basis it is
1.8p), and it says the model has no JSA, which is wrong as above. The displaced are
better off than the existing unemployed: capital, partners' earnings, owned
homes. This audience will know Dolls et al.: 47 per cent in the EU and 34
in the US, but they assume full take-up and add people like the existing
unemployed, so the numbers are not comparable. If asked about the OBR benchmark: £10.2bn against the OBR's £9bn, close only because
the lines offset: more lost receipts, less welfare.

## 4. Who loses the job, and how

**17. Section: Who loses the job, and how.** Divider; name the part and move on.

**18. Five rules.** Cost runs from £1.9bn to £11.3bn (£27.7bn under the
top-loaded rule) and tracks the earnings of those displaced. Poverty varies
much less; the uniform-versus-exposure gap fails a 2,000-draw check. Every rule displaces more in the upper half. Ten seconds.

**19. Margin.** Same gross loss: job loss £7.18bn and +2.38
points; wage cuts £19.13bn and +0.28 points (channels on in both). Without
the channels, +2.88 against +0.92. Per pound, 42p against 55p. Why: wage
cuts remove pounds at the margin; job loss removes whole earnings and
concentrates the loss. A result for this shock, not a property of the UK
system; shorter spells narrow the cost gap.

## 5. What moves the cost, and policy

**20. Section: What moves the cost, and policy.** Divider; name the part and move on.

**21. Pay rise against job loss.** One draw, capital shock on, central
rule. At 7 per cent job loss, average household disposable income falls
with pay rises up to 4 per cent (−0.32 per cent) and rises at 5 per cent
(+0.15). With no pay rise, it already falls at 4 per cent job loss
(−0.38). The pay assumption drives living standards as well as the budget.

**22. Closure.** The capital uplift is not tied to the labour shock. If a
share of the £68.3bn net labour-income fall becomes profit taxed at 25 per
cent, the result runs from a £0.9bn gain to a £14.4bn cost. The range runs
from half the fall becoming profit, half of it UK-owned (£14.4bn cost), to
all of it becoming UK-owned profit (£0.9bn gain); the cells between are
£12.1bn and £3.6bn. This is where
the tax-base question for this audience sits. On the first point: the
central case assumes savings income rises ~40%, adding £38.2bn of dividends;
even if every lost pound became profit paid to UK households, the lost
wages would fund only £25.6bn. So £12.6bn of the central dividend gain has
no source in the shock, and its tax lowers the £7.3bn, which may be too low.

**23. Policy.** Three stylised responses, compared on cost and poverty only.
The slide names the reforms without codes; the paper calls them R1 (wage insurance), R2 (UC allowance +20%) and R3 (no benefit cap, lower taper). R1 replaces 50 per cent of lost earnings (capped at £15,000): poverty −1.89
points at £26.9bn, £14.3bn per point; R2 and R3 cost £8.6bn and £6.7bn per
point. They aim at different things: R1 replaces earnings for the
displaced, R2 and R3 pay all UC claimants. Static, no behavioural response.
Per-point costs are the paper's, from unrounded means. If asked where the money goes: at seed 0, 63 per cent of R1 spending
reaches deciles 8–10; R2 and R3 place 77 and 73 per cent in deciles 1–5.

## Close

**24. Conclusions and next steps.** Three findings, quickly: who
loses the job drives the budget cost (£1.9bn to £11.3bn across four rules)
while poverty moves far less; job loss raises poverty far more than wage
cuts of the same size (+2.4 against +0.3 points); and whether the state
loses at all depends on where the lost wages go (a £0.9bn gain to a
£14.4bn cost). Say it is a scenario, not a forecast. Then where next.
Present Germany and France as a possible extension, not an offer: the method and
code carry over and the UK run is a benchmark; what is missing is
household data with incomes and occupations (EU-SILC through Eurostat,
SOEP by contract) and their tax-benefit rules; both countries' earnings-
related insurance is the test that matters for this audience. For accuracy: detailed
occupations from the Labour Force Survey, spells and re-employment
calibrated to UK evidence (Upward and Wright 2019), contributory JSA and
take-up for the newly displaced. Hiring and retraining: the entry margin
for young workers (Brynjolfsson et al. 2026) and the cost of retraining
(Hyman et al. 2025).

**25. Beyond this research (with the live dashboard).** Not results: directions for the same tools. The
macro model next to this study; firms and production networks linked to
households; what a slower US pace of AI development would mean for
government, people and firms. Name them quickly. PolicyEngine's dashboard "AI and the
UK economy: Beyond the forecast" (OG-UK with this household study). Leave
it for the discussion; scroll it only if asked. The PDF shows its first
screen only. Frame the dashboard first: a different model (OG-UK, no
unemployment) asking a different question, so its slower pay growth
(−1.27 per cent by 2030 against the OBR's forecast path: slower growth,
not a cut) and this paper's 7 per cent job loss are not two answers to one question. Say the dashboard results are preliminary and not yet published.

**26. Thank you.** Leave this up for the discussion. Two QR codes: the
paper on SSRN (abstract 7174479, revised with the 2027–28 version) and my LinkedIn. The PDF is also in the uk-ai-study repository (github.com/PolicyEngine/uk-ai-study, paper/main.pdf).

## If asked about other exposure scores (not on the slides)

 Explain "same number displaced": each
measure's single run displaces a slightly different number of people by
chance, and each extra million displaced adds £11.6bn, so every run is
corrected to the average number displaced before comparing. Adjusted,
five scores give £4bn to £8bn; Felten's AIOE (£8.0bn) and the
C-AIOE (£8.2bn) are within single-draw scatter (£1.7bn). If asked why the
adjusted C-AIOE is above the 50-draw mean of £7.3bn: seed 0 sits above
the fitted cost-count line.

## Hardest questions, with answers from the paper

1. **"On a realistic base, isn't the capital uplift far too large, so the
   true cost is much higher?"** The 1.005 per cent base return is the
   Irish calibration; the same 0.4 points on a 4 per cent base is a 10 per
   cent uplift. With 10 per cent the cost is £20.6bn, with 20 per cent
   £16.2bn, with the uplift on dividends only £11.0bn (20 draws). That is
   why slide 22 replaces the uplift with an explicit account.
2. **"Dolls et al. find unemployment shocks absorbed more than income
   shocks; you find the reverse."** For this shock the job losses fall on
   above-average earners with capital, working partners and owned homes,
   and the wage cuts are graded to exposure, so they hit higher marginal
   rates. With full UC take-up and JSA the seed-0 job-loss figure rises
   from 43p to 48p per pound, still below 55p. The comparison neither
   confirms nor contradicts their result: take-up, who becomes unemployed,
   contributory benefits and incidence all differ.
3. **"Would earnings-related insurance, as in Germany or France, change
   the ranking?"** The closest runs: full take-up plus JSA raises cash
   benefits from 3.0p to 8.7p per pound lost, and R1 (50 per cent of lost
   earnings, capped at £15,000 a year) costs £26.9bn and cuts poverty by
   1.89 points. R1 is not a model of any country's scheme; the paper does
   not model other systems.
4. **"Has the framework been validated?"** A backcast displacing 2.6 per
   cent uniformly (the 2008–10 unemployment rise) gives +0.99pp absolute
   poverty and +0.33 Gini, where outturns were roughly flat: uprating with
   high inflation, mixed spell lengths and behavioural responses are outside
   the model. Per point of displacement it gives +0.38pp against +0.36pp for
   the uniform 7 per cent rule. The OBR benchmark (in the notes for slide 16) is the other
   check. Microcosm's 98.7 per cent is in-sample fit, not validation.
5. **"What if less of the wage bill becomes profit, or more is foreign
   owned?"** Payouts not reaching UK households go to overseas owners and
   pension funds, untaxed here. Simulated with the whole payout UK-owned,
   the cost is −£1.6bn at φ = 1, £11.7bn at φ = 0.5 and £18.4bn at
   φ = 0.25 (20 draws).
6. **"Can you run this for Germany or France?"** Not yet with the same
   quality. The method carries over, but the data doesn't: the German files
   it needs most (the 10 per cent income-tax sample, the EVS, the
   Mikrozensus) leave the statistical offices only for institutions seated
   in the EU. From the UK or US we could build on EU-SILC through Eurostat
   (no tax microdata, and no region for Germany) or the SOEP international
   edition by contract. Qualitatively: both countries pay earnings-related
   unemployment insurance, so more of a job loss would be absorbed than in
   the UK; the paper does not model their systems.

## If asked how solid the £7.3bn is (the break-even slide was cut)

The £7.3bn is a small net of large flows, so each of three assumptions can
turn it to zero: a survivor pay rise of 3.7 per cent instead of 2.6 (one
draw), a capital-income uplift of 55 per cent instead of 39.8 (20 draws),
or spells of at most 9.5 months instead of a full year (20 draws; spell
length alone, so it does not preview the revision). The other way: with
no survivor pay rise the cost is £24.9bn, with a 2.6 per cent pay fall
£42.4bn (one draw), with a 10 per cent capital uplift £20.6bn (20 draws).
Full UC take-up gives £9.9bn and adding contributory JSA £12.6bn (20
draws); with both, each break-even moves further from the central value.

## If pressed for revised figures (not from the paper)

From a provisional run with no standard errors yet: about £3bn a year, and
about half a point of absolute poverty rather than 2.4. Say it is
provisional and give only those two numbers.

## If asked what forecasters now expect (not from the paper)

Fortune reports newer estimates from Goldman, whose 2023 note the Irish
study cites for the 7 per cent. In August 2025 two Goldman economists
estimated that, under wide adoption, AI could displace 6 to 7 per cent of
the US workforce, and gave a range of 3 to 14 per cent. By June 2026 one of
them, Joseph Briggs, put the figure at about 9 per cent, or 15 million
workers, over a decade. He said that, even if AI displaced 9 per cent, he
would still expect unemployment to rise by less than one percentage point
in any given year. In an October note Goldman said that AI could displace
up to 9 per cent of workers during the AI transition, with slower hiring
weighing on employment by another 3 per cent. In that note Goldman assumes
that AI eventually raises productivity by 15 per cent in the US and other
developed economies, and counts gross job losses, not unemployment. The two
economists used the same 15 per cent in August 2025. Fortune gives no
period for either October figure. Metaculus forecasters, as of mid-November,
expect US employment about flat to 2030 and 1.3 per cent below 2025 by
2035. In a Forecasting Research Institute survey (a Chicago Fed working
paper), economists put US unemployment at 5 per cent in 2030, or 6 per
cent under rapid AI progress. For the UK, the Bank of England finds close
to zero effect of AI on employment so far.

## For the discussion

- **How Microcosm is built (if asked).** What the FRS lacks (wealth from
  the Wealth and Assets Survey, spending from the Living Costs and Food
  Survey, and others) is imputed with chained quantile-regression forests,
  drawing from the conditional distribution, not the mean. One weight per
  household is fitted to 1,514 official totals (38 families weighted
  equally, errors capped at 1,000 per cent, no weight above ten times its
  survey value); 98.7 per cent end within 10 per cent, in sample. The price
  is uneven weights: an effective sample of about 7,200 households, 5,810
  for employees. The 19 misses are 15 SPI income bands, 3 Universal Credit
  and 1 student support.
- **Historical benchmark.** A 2008–10 backcast over-predicts the poverty
  response; uprating and mixed spell lengths are outside the model.
- **Public sector.** Displaced public-sector employees cost £26.6bn a year
  in pay, employer NI and employer pensions (20 draws), not netted from the
  cost.
- **Earnings-related unemployment insurance.** The UK has none: new-style
  JSA is flat (£95.55 a week, 26 weeks), and UC is means-tested with a
  £16,000 capital limit. That limits the benefit response here; the paper does not
  model other countries' systems.
