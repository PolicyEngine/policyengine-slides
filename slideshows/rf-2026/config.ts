import type { SlideshowConfig } from "@/lib/types";
import {
  BreakdownsSlide,
  BudgetDashboardSlide,
  BudgetObrSlide,
  CalibrationSlide,
  CalibrationDashboardSlide,
  ClosingSlide,
  CoverageSlide,
  DataCompareSlide,
  EnergySlide,
  InBriefSlide,
  LimitsSlide,
  MicrocosmBuildSlide,
  ModelSlide,
  NuffieldSlide,
  OptionsSlide,
  PilotSlide,
  QuestionsSlide,
  RoutesSlide,
  RulesSlide,
  StepsSlide,
  TitleSlide,
  UsesSlide,
  WhoSlide,
  whole,
} from "./slides";

// 23 slides in six parts, shown by the part tracker along the top of each
// slide; there are no divider slides. Builds only where the order carries
// meaning (slides 11, 20 and 21); reference slides,
// which are jumped to in discussion, are shown whole ("whole"). Slides with
// "builds" reveal their content in steps when presented live;
// "exportBuilds: 1" gives each one page in a PDF export, where every step is
// shown (slides/Reveal.tsx).
export const rf2026Config: SlideshowConfig = {
  id: "rf-2026",
  title: "PolicyEngine UK and the Resolution Foundation's modelling",
  description:
    "The Nuffield Foundation grants, PolicyEngine UK and its Microcosm data, RF's published analyses mapped to PolicyEngine, and checks against official figures.",
  date: "2026-11-30",
  location: "Resolution Foundation",
  footerText: "Resolution Foundation · 30 November 2026",
  countSlides: true,
  hideNavHint: true,
  slides: [
    // Part 1. Introduction.
    TitleSlide,
    InBriefSlide,
    whole(WhoSlide),
    // Part 2. The model and the data.
    whole(ModelSlide),
    whole(RulesSlide),
    whole(CoverageSlide),
    whole(MicrocosmBuildSlide),
    whole(CalibrationSlide),
    CalibrationDashboardSlide,
    whole(BreakdownsSlide),
    // Part 3. What the Nuffield Foundation funds.
    { component: NuffieldSlide, builds: 2, exportBuilds: 1 },
    BudgetDashboardSlide,
    // Part 4. The Resolution Foundation's uses.
    whole(UsesSlide),
    whole(StepsSlide),
    whole(EnergySlide),
    // Part 5. Checks.
    whole(BudgetObrSlide),
    whole(DataCompareSlide),
    LimitsSlide,
    // Part 6. Routes in and a possible pilot.
    whole(RoutesSlide),
    { component: OptionsSlide, builds: 3, exportBuilds: 1 },
    { component: PilotSlide, builds: 3, exportBuilds: 1 },
    QuestionsSlide,
    ClosingSlide,
  ],
};
