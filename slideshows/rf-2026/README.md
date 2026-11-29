# PolicyEngine UK and the Resolution Foundation's modelling, 30 November 2026

23 slides at `/slides/rf-2026`, for a meeting with the Resolution
Foundation. The deck is public: anyone with the link can open it, and this
folder is public on GitHub, so everything here is written to be read
publicly.

Six parts, shown by the part tracker along the top of every slide; there
are no divider slides. Slides carry little text: icon tiles, status columns
and one chart. Presenter notes, with the full wording and source behind
every tile, are in [NOTES.md](NOTES.md).

1 · Introduction

1. PolicyEngine UK and the Resolution Foundation's modelling (title)
2. Outline (the six parts)
3. Who we are (government and Parliament, published research, other users)

2 · The model and the data

4. PolicyEngine UK computes household incomes after taxes and benefits
5. How the rules are encoded
6. What the UK model covers
7. Microcosm UK 2024–25: how the household file is built
8. Calibration: weights fitted to official statistics
9. The calibration dashboard, live (live page; a summary card in a PDF
   export)
10. How far results break down

3 · What the Nuffield Foundation funds

11. What the Nuffield Foundation funds (two grants, as tiles)
12. The Autumn Budget 2026 dashboard, by constituency (live page; a
    summary card in a PDF export)

4 · The Resolution Foundation's research

13. RF's published analyses, in PolicyEngine today (Done, Partly, Not yet)
14. Projecting incomes: each step in PolicyEngine today (the same columns)
15. An RF proposal already modelled: the targeted energy bill discount

5 · Checks

16. Autumn Budget 2026: PolicyEngine's costings beside the OBR's (bar
    chart)
17. PolicyEngine, the IPPR model and UKMOD (seven rows)
18. What we do not claim, and known limits

6 · Routes in and a possible pilot

19. Four routes in: web app, connector, plugin, Python
20. Three ways the Resolution Foundation could use PolicyEngine
21. A possible pilot: one published analysis, side by side
22. Questions for discussion
23. Thank you

The spoken path, about 12 minutes, is 1, 2, 3, 4, 8, 11, 13, 14, 16, 17,
20, 21 and 22. The deck only steps forward, so the reference slides are
clicked through on the way; a live look at slide 9 is optional. NOTES.md
has the timings and checkpoints.

## Files

- `config.ts`: slide order, build steps (live only; every slide is one page
  in a PDF export) and the meeting metadata.
- `content.ts`: every figure, label, status tag and source, with a comment
  on where each comes from, and a `sources` map of links pinned to commits
  or publication dates.
- `slides/index.tsx`: the slides and their building blocks (part tracker,
  frame, flow, tiles, status columns, rules-only table, bar chart), adapted
  from the BIST deck (`slideshows/bist-2026`).
- `slides/deck.module.css`: copied from the BIST deck, with classes added at
  the end for this deck.
- `slides/Reveal.tsx`, `slides/Embed.tsx`: build steps and the frame for a
  live page.

## Where the figures come from

- **Microcosm UK data (slides 7, 8, 9, 10, 17)**: one build only, the
  certified national build of 22 November 2026 (b891aa69, policyengine.py
  6.20.3), with the local-area build of 23 November (7081d968), as the
  public calibration dashboard reports it.
- **Untargeted checks against HBAI (slides 8, 14, 18)**: microcosm#1334
  (19 October build) and microcosm#1710 (22 November build, children).
- **Rule-base counts (slide 5)**: policyengine-uk 2.179.0, from the BIST
  deck; the programme registry line from `programs.yaml` at 2.180.0.
- **Coverage (slide 6)**: `programs.yaml` at policyengine-uk 2.180.0.
- **Status columns and routes (slides 13, 14, 19)**: code read on
  25 November 2026 at policyengine-uk 5987eb3, microcosm cac12ab,
  policyengine.py 81bac43 and policyengine-app-v2 d27867f. These describe
  what the code can do, not a build's results.
- **Nuffield grants (slide 11)**: the Nuffield project pages for the two
  grants and policyengine.org/uk/supporters.
- **RF reports and method (notes to slides 13 and 14)**: the reports and
  their figure notes, each dated; the method from the Living Standards
  Outlook 2026, Annex 1.
- **IPPR model and UKMOD cells (slide 17)**: the Scottish Government's 2018
  description, CeMPA working paper 7/21 and Manchester Metropolitan
  University's staff page for the IPPR model; CeMPA's UKMOD Country Report
  2023–2030 (working paper 8/26, April 2026) and microsimulation.ac.uk for
  UKMOD.
- **Results run on other builds**: Autumn Budget 2026 against the OBR
  (slides 12 and 16: policyengine 6.11.1, Microcosm build of 25 October
  2026, as published 31 October); the Billing me softly dashboard (slide
  15: policyengine-uk 2.102.3); the scorecard rows in the notes to slide 18
  (policyengine-uk 2.132.6, Microcosm build of 19 October 2026); the £46k
  example there (policyengine-uk 2.89.2, an earlier data build, bundle
  dated 19 June 2026).
- **Scorecard (notes to slides 11 and 18)**: policyengine-scorecard 771c028
  (`app/public/data/lanes.json` and `populations.json`).

## Decisions

- Part order: PolicyEngine first (who we are, the model, the data), then
  what Nuffield funds, then RF's uses. The summary of our reading is on
  slide 22, above the questions, not on slide 2: RF sees the detail first,
  and question 1 asks whether it is right.
- Less text: tiles of a title and one short line. The full wording, code
  paths and reasons are in NOTES.md.
- Builds only where the order carries meaning (slides 11, 20 and 21).
  Every other slide is shown whole, and slide 22 shows all six questions at
  once.
- Slide 3 shows cards for government, Parliament and published research,
  each linked to a public source, and no official logos. The chip row lists
  other organisations on policyengine.org's users page; the site states no
  specific use for them, so the slide claims none.
- One Microcosm build for every data figure; results from other builds
  carry a run label on the slide or in the notes.
- Slide 8's figures are static (no count-up), to match the in-sample tag.
- Slide 9 is the live calibration dashboard, pinned to the 22 November
  build.
- Behaviour has one wording (slides 4 and 17, and the notes): no
  labour-supply response by default; two responses are on (capital gains
  realisations, employer NI passed through to pay). Slide 16's foot says
  the briefing calls its run static.
- Status tags: Done, Partly, Not yet; In progress (firms, slide 6); muted
  Preview (the Claude connector) and In-sample (calibration). No tally of
  statuses anywhere.
- Slide 11 shows what each grant funds, with no status tags. It does not
  say what was delivered within a grant period; the notes hold that detail.
- Slides 13 and 14 group tiles by status. Slide 13 lists RF's published
  analyses; slide 14 lists the steps of a projection, plus indirect taxes,
  Council Tax Support and running PolicyEngine's rules on RF's own file.
  Neither says whose code does each step today; that is in the notes.
- Slide 14 keeps one foot line, the known gap, which also makes slide 7's
  point. Savings income (a different method), behaviour, managed migration
  and sanctions are in NOTES.md.
- The two slides on RF's 2026 reports and on RF's projection method (Annex
  1) were removed. What other slides need from them is in the notes to
  slides 13 and 14.
- Slide 16 is a paired bar chart of all seven measures and the package,
  with PolicyEngine as a percentage of the OBR. Each row gives its year:
  2026–27 for the three with a figure that year; 2029–30 for the three
  income tax measures; 2031–32 for the Carer's Allowance taper. The reason
  for each gap and the three footnotes are in NOTES.md. The Pension Tax
  Allowance is shown as income tax only and the Carer's Allowance taper
  before income tax; the slide gives no Pension Tax Allowance net figure
  until the coincidence below is confirmed.
- Slide 17 is one comparison table of seven rows. The rows left off
  (wealth, spending, geography, years ahead, platform, data access,
  coverage, validation) stay in `content.ts` and, briefly, in the notes.
- IPPR model column: headed "what we found published", with "please
  correct us"; empty cells read "Not found in published sources". No quote
  from the 2018 description.
- UKMOD column: headed "as we read CeMPA's 2026 country report and website".
- TAXBEN has no column: too little is published for a fair one. NOTES.md
  says so on slide 17.
- Slide 18 has no scorecard panel: RF's three rows (No half measures,
  October 2025) predate the two-child limit's abolition and use an earlier
  forecast, data year and baseline, so they are not like-for-like. They are
  in the notes to slide 18, for questions only.
- HM Treasury's pilot is stated as its record has it (slides 3 and 18),
  with no year the record does not give.
- Slide 12 gives no count of Budget measures, because sources differ.
- The 1p basic-rate comparison is left off slide 16 until the build behind
  it is named.
- Slide 21 gives an indicative scope (one chart; who does what) and no
  dates, prices or commitments.
- Slide 23 has links and contacts only.
- Commit hashes and file pins sit in the notes, except the "Checked
  against" foot on slide 13 and the version labels on slides 5 and 15.
- The config description is shorter than first drafted, to fit the
  200-character limit the registry tests set.

## Open checks

- Nuffield (slide 11): whether each grant 1 area was delivered inside the
  grant's dates; whether Nuffield's disclaimer wording is needed where the
  deck names it as funder; what AI interface work counts under grant 1;
  whether the scorecard counts as grant 1's comparison dashboard; whether
  training and beta testing have a public record.
- Scorecard: re-read the counts at the commit shown before the meeting.
- Slide 8: the raw FRS 2024–25 household count, as a comparator for
  78,450 records and an effective sample of about 7,500, once sourced.
- Slide 16: the Pension Tax Allowance net cost in the briefing's Table 6
  equals the OBR's income tax line in 2028–29 and 2029–30; confirm that it
  is a coincidence and not a copying error in the briefing.
- Slide 16: the briefing calls the run static. None of the seven measures
  changes capital gains tax or employer NI, so the two default responses
  would not move these figures either way; confirm in the run's code.
- Slide 17: whether UKMOD's regional models use reweighted data (not found
  in the 2026 country report).
- Rows in the notes to slides 13 and 14 to confirm in code: A7 (whether
  "The adjusted Triple Lock" post is a model costing), A8 (running the file
  on counterfactual earlier paths), B4 (series for dividends and property
  income), B5 (no minimum-wage floor), B10 (nothing in policyengine.py
  anchors to outturn), B12 (running PolicyEngine's rules on an outside file
  has not been tried on an RF-shaped file), and whether alcohol, tobacco
  and gambling duties should be "partial" in the registry.
- Billing me softly (slide 15): which benefits its non-take-up estimate
  covers; the dashboard pin (policyengine-uk 2.102.3) and its Microcosm
  build.
- 1p basic-rate comparison: the build and ready-reckoner edition, before it
  goes back on slide 16.
- Comparison cells (slide 17): any public description of the IPPR model
  newer than 2018; whether Home economics states the model it used; whether
  RF's top-income treatment can be described more precisely than "HBAI
  incomes".
- Spread thin: figure numbers and 27.7% to 25.1% (no PDF saved; read once).
- The Claude connector's status on the day (slide 19).
- Live frames (slides 9 and 12): load each once on the day (they need a
  network connection). On slide 12 no view button opens the constituency
  map tab directly, so open that tab inside the frame.
- Re-read the version pins on the morning of the meeting.

## Exporting

```bash
bun run export rf-2026 rf-2026.pdf --size 1440x810 --scale 2
```
