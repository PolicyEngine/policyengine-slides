# PolicyEngine UK and the Resolution Foundation's modelling, 4 January 2027

20 slides at `/slides/rf-2026`, for a meeting with the Resolution
Foundation. The deck is public: anyone with the link can open it, and this
folder is public on GitHub, so everything here is written to be read
publicly.

Four parts, shown by the part tracker along the top of every slide, then
one backup slide after the closing slide; there are no divider slides.
Slides carry little text: icon tiles, columns and one table. Presenter
notes, with the full wording and source behind every tile, are in
[NOTES.md](NOTES.md).

1 · Introduction

1. PolicyEngine UK and the Resolution Foundation's modelling (title)
2. Outline (the four parts)
3. Who we are (government and Parliament, published research, other users)

2 · The model and the data

4. Our Nuffield Foundation work (progress on the two grants)
5. PolicyEngine UK computes household incomes after taxes and benefits
6. How the rules are encoded
7. What the UK model covers
8. Microcosm UK 2024–25: how the household file is built
9. Calibration: weights fitted to official statistics
10. The calibration dashboard (four summary cards in the talk and PDF)
11. How far results break down
12. The Autumn Budget 2026 dashboard, by constituency (live page; a
    summary card in a PDF export)

3 · Working together

13. Three ways to work together (public tools; analyses together; in-house)
14. What PolicyEngine can bring (eight tiles)
15. Adapting PolicyEngine to RF's projections (ready now; could work on together;
    could stay with RF)
16. An RF proposal already modelled: the targeted energy bill discount
17. A suggested pilot project, together

4 · Questions

18. Questions for discussion
19. Thank you

Backup

20. PolicyEngine, the IPPR model and UKMOD (six short rows)

The talk takes about 10 minutes. Speak on slides 1–5, 9, 13–15, 17
and 18. Slide 10 is optional. Show the backup only if asked.
[NOTES.md](NOTES.md) gives the timings and checkpoints.

## Files

- `config.ts`: slide order, build steps (live only; every slide is one page
  in a PDF export) and the meeting metadata.
- `content.ts`: every figure, label, status tag and source, with a comment
  on where each comes from, and a `sources` map of links pinned to commits
  or publication dates.
- `slides/index.tsx`: the slides and their building blocks (part tracker,
  frame, flow, tiles, status columns, rules-only table), adapted
  from the BIST deck (`slideshows/bist-2026`).
- `slides/deck.module.css`: copied from the BIST deck, with classes added at
  the end for this deck.
- `slides/Reveal.tsx`, `slides/Embed.tsx`: build steps and the frame for a
  live page.

## Where the figures come from

### December releases

- **National data (slides 8–10, 15 and 20).** The [policyengine.py 6.28.3
  manifest](https://github.com/PolicyEngine/policyengine.py/blob/118cd935/src/policyengine/data/bundle/manifest.json#L17-L128)
  released on 15 December 2026 pins the 11 December build `e735f9c8`
  and certifies it for policyengine-uk 3.0.1. The [compatibility record](https://github.com/PolicyEngine/policyengine.py/blob/118cd935/src/policyengine/data/compatibility/uk.json)
  gives 79,266 household records. [Microcosm `810055eb0`](https://github.com/PolicyEngine/microcosm/tree/810055eb0/packages/microcosm-build/src/microcosm/build)
  lists 67 stages in `uk/source_stages.json`. The national file uses
  FRS 2024–25 and places 2022–23 SPI income donors on FRS records.
- **Calibration (slides 8–10, 15 and 20).** On 16 December the
  [public diagnostics](https://app.policyengine.org/api/calibration-targets?country=uk&all=1&geography=United%20Kingdom,Great%20Britain,England%20and%20Wales,England,Wales,Scotland,Northern%20Ireland,North%20East,North%20West,Yorkshire%20and%20The%20Humber,East%20Midlands,West%20Midlands,East%20of%20England,London,South%20East,South%20West)
  returned `e735f9c8` and 1,540 distinct fits for 2025 across 16
  geographies. We count published rows with absolute relative error at
  most 0.10. That gives 1,525 (99.0%). We group by source for publishers
  and by variable for benefits. Slide 15 uses the signed errors for
  UC households with two, three and [four children](https://github.com/PolicyEngine/microcosm/blob/810055eb0/packages/microcosm-build/src/microcosm/build/uk/target_references.json#L7336-L7376). The seven
  [HMRC reform checks](https://github.com/PolicyEngine/microcosm/blob/810055eb0/packages/microcosm-build/src/microcosm/build/uk_runtime/reform_validation.py)
  are out of sample. Certification checks completeness.
- **Local data (slide 11 and Q4).** The same bundle pins `d9b525cf`
  (10 December). The [FRS inputs](https://github.com/PolicyEngine/microcosm/blob/810055eb0/packages/microcosm-build/src/microcosm/build/uk_runtime/local_doctrine.py#L176-L198)
  cover 16,288 households in 2024–25 and 58,087 across 2022–23 to
  2024–25. The local build uses the three years and five geographic
  copies. The [certified comparison](https://github.com/PolicyEngine/microcosm/pull/1838#issuecomment-7619111051)
  gives 150,000 records, 98.9% within 10% and an effective sample share
  of 0.681. See the [disclosure rules and intervals](https://github.com/PolicyEngine/policyengine.py/blob/118cd935/docs/disclosure.md#L54-L103).
- **Rules and coverage (slides 6–7).** We counted [policyengine-uk
  3.6.9](https://github.com/PolicyEngine/policyengine-uk/tree/147c40b2/policyengine_uk)
  on 16 December. Of 1,179 YAML files in `parameters/gov`, 1,091 have a
  `reference:` key. We counted 1,612 `Variable` subclasses in `variables`
  and 7,667 named YAML cases in `tests/policy`. The 64 entries in
  `programs.yaml` include 38 complete and 26 partial programmes.
  The code notes use these December versions and
  [policyengine-app-v2 `f8a2bd2d`](https://github.com/PolicyEngine/policyengine-app-v2/tree/f8a2bd2d).

### Dated comparisons

- **Poverty (slides 9 and 15, Q1, Q2 and Q5).** [Microcosm #1334](https://github.com/PolicyEngine/microcosm/issues/1334)
  and [Outlook #1](https://github.com/PolicyEngine/uk-living-standards-outlook/issues/1)
  and [#4](https://github.com/PolicyEngine/uk-living-standards-outlook/pull/4)
  cover the 19 October 2026 build and FYE 2025 HBAI. The paired test in
  [#1344](https://github.com/PolicyEngine/microcosm/pull/1344) used an
  uncertified build reviewed on 23 October. [#1710](https://github.com/PolicyEngine/microcosm/issues/1710)
  compares the [7 and 15 November builds](https://github.com/PolicyEngine/policyengine.py/commit/10125b77)
  for the three-child limit. Its [fixed-line
  child counts](https://github.com/PolicyEngine/microcosm/issues/1710#issuecomment-7133021113)
  and [breakdown by target group](https://github.com/PolicyEngine/microcosm/issues/1710#issuecomment-7159306628)
  use the 22 November build. The cost and caseload check used 15 November.
- **Spending and sample checks.** [#1717](https://github.com/PolicyEngine/microcosm/issues/1717)
  measured the spending gap on 15 November. The December sources give no
  equivalent for November's effective sample counts, weight concentration,
  starting fits, held-out check, local target count or realised copies.
- **Budget (slides 12, 17 and 20).** The [dashboard receipt](https://github.com/PolicyEngine/uk-autumn-budget-dashboard-2026/blob/c5c286a5/public/data/artifacts/combined--7baf4e89377bcc9c/dd5d4843f7f76782/receipt.json#L788-L835)
  names the 25 October 2026 build `a6299504`, policyengine 6.11.1 and UK 2.151.0.
  The [26 October timing test](https://github.com/PolicyEngine/uk-autumn-budget-dashboard-2026/pull/178)
  ran in parallel. The seven measures and OBR comparisons come from the
  [31 October briefing](https://github.com/PolicyEngine/policyengine-app-v2/blob/9cdc75a/app/src/data/posts/articles/uk-autumn-budget-2026-briefing.md).
- **Energy (slide 16).** RF published Billing me softly on 10 August
  2026. The [5 October analysis](https://github.com/PolicyEngine/uk-energy-reforms/tree/14bf3b0/analyses/rf-billing-me-softly)
  used policyengine-uk 2.102.3 and the 4 October release `5c6b3f68`.
- **Scorecard (slide 20 notes).** [Scorecard `771c028`](https://github.com/PolicyEngine/policyengine-scorecard/tree/771c028/app/public/data)
  records the 24 September harvest and 30 October 2026 comparison rows.
  The three [RF comparisons](https://github.com/PolicyEngine/policyengine-scorecard/pull/225)
  pair No half measures (30 October 2025) with UK 2.132.6 on the
  19 October 2026 build. The £46,000 example used UK 2.89.2 and the
  19 June 2026 bundle.
- **Published sources (slides 3–4, 15–17 and 20).** Nuffield project
  pages and [PolicyEngine supporters](https://www.policyengine.org/uk/supporters)
  supply the grant dates and amounts. RF's Living Standards Outlook
  (10 February 2026, Annex 1) and Spread thin (29 October 2026) describe
  its projections and Budget results. The IPPR column draws on the
  Scottish Government (2018), CeMPA WP 7/21 (2021), IPPR (June 2024)
  and the Fraser of Allander Institute (March 2025). UKMOD figures come
  from CeMPA WP 8/26 (April 2026) and release B2026.03 (22 June 2026).
  `content.ts` links to the publications.

## Decisions

- Part order: PolicyEngine first (who we are, the model, the data), then
  working together, then questions. The model comparison is the one backup slide, after the closing slide.
- Working together is the heart of the deck: three ways to work together,
  what PolicyEngine can bring, what RF's projections would need, and a
  suggested pilot. Nothing in it gives a price, a date or a commitment; each offer
  is something that exists today or is open work in our repositories.
- Less text: tiles of a title and one short line. The full wording, code
  paths and reasons are in NOTES.md.
- Removed slides, and where their facts now sit as "if asked" notes: what
  the Nuffield Foundation funds (slide 3); the steps of a projection, RF's
  published analyses and RF's method from Annex 1 (slide 15); the costings
  beside the OBR's, and limits (slide 20); routes in (slide 13).
- No slide builds; every slide is shown whole.
- Slide 3 shows cards for government, Parliament and published research,
  each linked to a public source, and a row of logos for other
  organisations that have used or validated PolicyEngine.
- National and local builds have separate figures. Earlier results carry
  their run or publication dates.
- Slide 9's figures are static (no count-up), to match the in-sample tag.
- Slide 10 uses the export cards in both modes. Slide 12 shows the live
  Budget dashboard and a summary in the PDF.
- Behaviour has one wording (slides 5 and 20, and the notes): no
  labour-supply response by default; two responses are on (capital gains
  realisations, employer NI passed through to pay).
- Slide 15 groups by who would do the work: ready now, build together,
  could stay with RF. The notes keep the step-by-step wording, grouped by what
  the code does today (done, partly, not yet), with whose code does each
  step in RF's method. Savings income (a different method), behaviour,
  managed migration and sanctions are in NOTES.md.
- Other tags: In progress (firms, slide 7) and In-sample (calibration). No
  tally of statuses anywhere.
- Slide 20 is one comparison table of six rows with cells of a few words.
  The fuller cells and the rows left off stay in `content.ts` and the
  notes.
- IPPR model column: what we found published; the subtitle asks RF to
  correct us. No quote from the 2018 description.
- TAXBEN has no column: too little is published for a fair one. NOTES.md
  says so on slide 20.
- The deck shows no scorecard rows: RF's three rows (No half measures,
  October 2025) predate the two-child limit's abolition and use an earlier
  forecast, data year and baseline, so they are not like-for-like. They are
  in the notes to slide 20, for questions only.
- The OBR comparison in the notes to slide 20 gives the Pension Tax
  Allowance as income tax only and the Carer's Allowance taper before
  income tax, and no Pension Tax Allowance net figure until the coincidence
  below is confirmed. The 1p basic-rate comparison is left out until the
  build behind it is named.
- HM Treasury's pilot is stated as its record has it (slide 3 and the notes
  to slide 20), with no year the record does not give.
- Slide 12 gives no count of Budget measures, because sources differ.
- Slide 17 suggests one pilot: four steps, who brings what and one
  possible first chart, with no dates, prices or commitments. The smaller
  alternative, Billing me softly, is in the notes.
- Slide 18 shows five questions and no summary. Slide 19 has links and
  contacts only.
- The notes and source map give the commit hashes. Slides 6–8, 12 and
  16 identify the relevant versions or builds.
- The config description is shorter than first drafted, to fit the
  200-character limit the registry tests set.

## Open checks

- Nuffield (notes to slide 3): whether each grant 1 area was delivered
  inside the grant's dates; whether Nuffield's disclaimer wording is needed
  where the deck names it as funder; whether training and beta testing have
  a public record.
- Slide 14: what "training" and "direct support" would mean in practice,
  agreed before either is offered in detail.
- Scorecard: re-read the counts at the commit shown before the meeting.
- OBR comparison (notes to slide 20): the Pension Tax Allowance net cost in
  the briefing's Table 6 equals the OBR's income tax line in 2028–29 and
  2029–30; confirm that it is a coincidence and not a copying error in the
  briefing. The briefing calls the run static; confirm in the run's code
  that the two default responses do not move the seven figures.
- Slide 20: whether UKMOD's regional models use reweighted data (not found
  in the 2026 country report).
- Rows in the notes to slide 15 to confirm in code: whether "The adjusted
  Triple Lock" post is a model costing; running the file on counterfactual
  earlier paths; B4 (series for dividends and property income); B5 (no
  minimum-wage floor); B10 (nothing in policyengine.py anchors to outturn);
  B12 (running PolicyEngine's rules on an outside file has not been tried
  on an RF-shaped file); and whether alcohol, tobacco and gambling duties
  should be "partial" in the registry.
- Check which benefits RF's Billing me softly non-take-up estimate covers.
- Comparison cells (slide 20): any public description of the IPPR model
  newer than 2018; whether RF's top-income treatment can be described more
  precisely than "HBAI incomes".
- Recheck the 27.7% to 25.1% comparison and figure numbers in Spread
  thin (29 October 2026).
- The Claude connector's status on the day (notes to slide 13).
- Load the Budget dashboard on slide 12 on the day. Open the constituency
  map inside the frame.
- Re-read the version pins on the morning of the meeting.

## Exporting

```bash
bun run export rf-2026 rf-2026.pdf --size 1440x810 --scale 2
```

## Before 4 January

- On 2 January 2027, recheck the default UK build and the slide 6 counts.
  If the default has moved from `e735f9c8`, refresh the national figures
  on slides 8–10, 15 and 20, and the SPI year named in this README.
- Recheck the slide 9 and Q1 poverty comparisons once a decision is made.
