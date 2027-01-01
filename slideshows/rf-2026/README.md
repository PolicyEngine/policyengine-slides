# PolicyEngine UK, for the Resolution Foundation, 4 January 2027

17 slides at `/slides/rf-2026`. The deck and this folder are public.

The talk is slides 1 to 10. Slide 11 closes, and slides 12 to 17 are
backup, shown only if a question calls for them.

1. PolicyEngine UK (title)
2. What the Nuffield Foundation's support built
3. PolicyEngine applies the law to a file of households
4. We build the household file from the Family Resources Survey
5. Close on relative poverty after housing costs, lower on a fixed line
6. Billing me softly: RF's figures beside ours
7. What you can run today, and what we could build together
8. An analyst can start without writing Python
9. A route to running PolicyEngine at RF
10. Questions for you
11. Thank you
12. Three UK tax-benefit models
13. Our Autumn Budget 2026 costings beside official estimates
14. What the UK model covers
15. How results break down
16. The Autumn Budget 2026 dashboard (live page; a summary in the PDF)
17. Who we are

## Files

- `config.ts`: slide order and meeting details.
- `content.ts`: every figure, label and source.
- `slides/`: the components and styles.
- `NOTES.md`: what to say, likely questions, and a table of sources.

## Choices

- Each results slide names its build or run date. Slide 5 separates the totals we
  fit the weights to from HBAI, which we don't.
- Slide 6 compares income tests only, and averages the £2bn as the report
  does. The notes give the other basis.
- The IPPR model column on slide 12 uses published sources only.
- Slide 9 is a proposal: its scope, timing and data access are for both sides
  to agree.

## Exporting

```bash
bun run export rf-2026 rf-2026.pdf --size 1440x810 --scale 2
```
