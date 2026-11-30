# PolicyEngine UK and the Resolution Foundation's modelling, 30 November 2026

19 slides at `/slides/rf-2026`, for a meeting with the Resolution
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
10. The calibration dashboard, live (live page; a summary card in a PDF
   export)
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

The spoken path, about 10 minutes, is 1, 2, 3, 4, 8, 12, 13, 14, 16 and
17; slides 13 to 17 take most of it. The other slides before 17 are clicked
through on the way, a live look at slide 10 is optional, and the backup
slide is shown only if asked. NOTES.md has the timings and checkpoints.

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

- **Microcosm UK data (slides 8, 9, 10, 11, 20)**: one build only, the
  certified national build of 22 November 2026 (b891aa69, policyengine.py
  6.20.3), with the local-area build of 23 November (7081d968), as the
  public calibration dashboard reports it.
- **Untargeted checks against HBAI (slide 9 and the notes to 14 and 19)**: microcosm#1334
  (19 October build) and microcosm#1710 (22 November build, children).
- **Rule-base counts (slide 6)**: policyengine-uk 2.179.0, from the BIST
  deck; the programme registry line from `programs.yaml` at 2.180.0.
- **Coverage (slide 7)**: `programs.yaml` at policyengine-uk 2.180.0.
- **What the code does today (slide 15 and the notes to 12 and 14)**:
  code read on 25 November 2026 at policyengine-uk 5987eb3, microcosm
  cac12ab, policyengine.py 81bac43 and policyengine-app-v2 d27867f. These
  describe what the code can do, not a build's results.
- **Nuffield grants (notes to slide 3)**: the Nuffield project pages for
  the two grants and policyengine.org/uk/supporters.
- **RF reports and method (slide 15 and its notes)**: the reports and their
  figure notes, each dated; the method from the Living Standards Outlook
  2026, Annex 1.
- **IPPR model and UKMOD cells (slide 20)**: the Scottish Government's 2018
  description, CeMPA working paper 7/21 and Manchester Metropolitan
  University's staff page for the IPPR model; CeMPA's UKMOD Country Report
  2023–2030 (working paper 8/26, April 2026) and microsimulation.ac.uk for
  UKMOD.
- **Results run on other builds**: the Autumn Budget 2026 dashboard (slide
  11) and the comparison with the OBR in the notes to slide 20
  (policyengine 6.11.1, Microcosm build of 25 October 2026, as published 31
  October); the Billing me softly dashboard (slide 16: policyengine-uk
  2.102.3); the scorecard rows in the notes to slide 20 (policyengine-uk
  2.132.6, Microcosm build of 19 October 2026); the £46k example there
  (policyengine-uk 2.89.2, an earlier data build, bundle dated 19 June
  2026).
- **Scorecard (notes to slide 20)**: policyengine-scorecard 771c028
  (`app/public/data/lanes.json` and `populations.json`).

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
  organisations in policyengine.org's home-page logo strip; the site states
  no specific use for those, so the slide claims none.
- One Microcosm build for every data figure; results from other builds
  carry a run label on the slide or in the notes.
- Slide 9's figures are static (no count-up), to match the in-sample tag.
- Slide 10 is the live calibration dashboard, pinned to the 22 November
  build. Slide 12, the live Budget dashboard, sits with the model's
  outputs.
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
- Commit hashes and file pins sit in the notes, except the version labels
  on slides 6 and 16.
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
- Slide 9: the raw FRS 2024–25 household count, as a comparator for
  78,450 records and an effective sample of about 7,500, once sourced.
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
- Billing me softly (slide 16): which benefits its non-take-up estimate
  covers; the dashboard pin (policyengine-uk 2.102.3) and its Microcosm
  build.
- Comparison cells (slide 20): any public description of the IPPR model
  newer than 2018; whether RF's top-income treatment can be described more
  precisely than "HBAI incomes".
- Spread thin: figure numbers and 27.7% to 25.1% (no PDF saved; read once).
- The Claude connector's status on the day (notes to slide 13).
- Live frames (slides 10 and 12): load each once on the day (they need a
  network connection). On slide 12 no view button opens the constituency
  map tab directly, so open that tab inside the frame.
- Re-read the version pins on the morning of the meeting.

## Exporting

```bash
bun run export rf-2026 rf-2026.pdf --size 1440x810 --scale 2
```
