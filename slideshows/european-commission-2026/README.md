# Microcosm: how PolicyEngine builds survey microdata, 9 December 2026

33 slides at `/slides/european-commission-2026`, presented by María Juaristi
and Max Ghenis at a meeting with the European Commission that compares how
each side builds survey microdata for tax-benefit models. The deck walks through Microcosm
([microcosm.institute](https://microcosm.institute)) stage by stage, shows
how it is used in the US and the UK, and sets out the Belgian transfer
dataset.

1. Title and agenda (slides 1–2)
2. Why we build our own microdata (3–5): what surveys miss, and what a
   tax-benefit model needs from its data
3. Microcosm, the stack (6–10): the site, the frame and its operators, six
   strategies with their papers, and the shared core with each country's
   declaration
4. The pipeline, step by step (11–20): harmonise, build the support (with a
   slide on the imputation method), choose targets, calibrate, select, check
   and release
5. Microcosm in the US and the UK (21–24): what each national file is
   calibrated to, and the calibration dashboard
6. Belgium: a transfer dataset (25–30): the method, the build, the release,
   the two rules engines and how a transfer is tested
7. Discussion questions, papers and code, and thank you (31–33)

No slide has build steps. Every link opens in a new tab and leaves the slide
in place. To send the deck as a PDF:

```bash
bun run export european-commission-2026 european-commission-2026.pdf --size 1440x810 --scale 2
```

- `config.ts` sets the slide order and the meeting metadata.
- `content.ts` holds every figure, list and link, with a comment on where
  each comes from.
- `slides/index.tsx` contains the slides. `slides/figures.tsx` draws the
  survey-gap bars, the frame, the pipeline, the support lanes, the imputation
  flow, the L0 bars, the target tables and the distance axis in HTML, and
  typesets the imputation draw and the calibration loss with KaTeX.
- `slides/deck.module.css` sizes everything in em from one font size tied to
  the screen height. The slides were checked at 1280×720, 1280×800,
  1440×810, 1470×956 and 1920×1080.

Figures and sources:

- The survey-gap chart repeats the JRC Seville deck's
  (`jrc-seville-harness-2026/text.ts`), with its sources on the slide.
- Microcosm's packages, concepts, strategies and their status, pipeline,
  calibration loss, release gates and transfer method come from
  microcosm.institute (site source at 6f87053) and Microcosm main at
  c32b2aae, read on 9 December 2026. Links into the Microcosm code are
  pinned to that commit.
- The L0 comparison is Table 5 of the L0 paper (Microcosm 558e46c1, pooled
  CPS ASEC support for 2024).
- Target counts and fit come from the public calibration dashboard's API,
  read on 9 December 2026: the US release of 15 September 2026, the UK
  release of 22 November 2026 and the Belgian release of 23 August 2026. UK
  figures cover the whole national file: its record count, its targets by
  theme, the share of targets within 10% and the weight bound. The fit of
  each UK target is left to the dashboard.
- That the Belgian file uses no EU-SILC records rests on the manifest of the
  23 August 2026 release (its support is the US CPS ASEC donor pool, and
  surveys only validate it) and on Microcosm's changelog, which records the
  Belgian package's move from a BE-SILC design to donor transport.
- The engine comparison comes from the Belgian pilot (microcosm#259), Axiom's
  record-by-record comparison of 6 July 2026 (axiom-oracles) and
  rulespec-be#118 for the income tax of test couples. The pilot population
  is built from public-use US households.
- The screenshots in `public/images/european-commission-2026/` show the
  microcosm.institute home page and the dashboard's US and Belgian views, as
  they stood on 9 December 2026.
