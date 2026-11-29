import type { SlideshowConfig } from "@/lib/types";
import {
  BreakdownsSlide,
  BudgetDashboardSlide,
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
  OptionsSlide,
  PilotSlide,
  QuestionsSlide,
  RoutesSlide,
  RulesSlide,
  StepsSlide,
  TitleSlide,
  WhoSlide,
  whole,
} from "./slides";

// 20 slides in five parts, shown by the part tracker along the top of each
// slide; there are no divider slides. Builds only where the order carries
// meaning (slides 16 and 17); reference slides,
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
    BudgetDashboardSlide,
    // Part 3. The Resolution Foundation's uses.
    whole(StepsSlide),
    whole(EnergySlide),
    // Part 4. Checks.
    whole(DataCompareSlide),
    LimitsSlide,
    // Part 5. Routes in and a possible pilot.
    whole(RoutesSlide),
    { component: OptionsSlide, builds: 3, exportBuilds: 1 },
    { component: PilotSlide, builds: 3, exportBuilds: 1 },
    QuestionsSlide,
    ClosingSlide,
  ],
};
