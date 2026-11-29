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
  OffersSlide,
  OptionsSlide,
  AdaptSlide,
  PilotSlide,
  QuestionsSlide,
  RoutesSlide,
  RulesSlide,
  TitleSlide,
  WhoSlide,
  whole,
} from "./slides";

// 21 slides: 18 in four parts, then three backup slides, shown by the part tracker along the top of each
// slide; there are no divider slides. Builds only where the order carries
// meaning (slide 16, the first project); reference slides,
// which are jumped to in discussion, are shown whole ("whole"). Slides with
// "builds" reveal their content in steps when presented live;
// "exportBuilds: 1" gives each one page in a PDF export, where every step is
// shown (slides/Reveal.tsx).
export const rf2026Config: SlideshowConfig = {
  id: "rf-2026",
  title: "PolicyEngine UK and the Resolution Foundation's modelling",
  description:
    "PolicyEngine UK and its Microcosm data, how RF's projections map onto it, a comparison with the IPPR model and UKMOD, and next steps.",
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
    // Part 3. Working together.
    whole(OptionsSlide),
    whole(OffersSlide),
    whole(AdaptSlide),
    whole(EnergySlide),
    { component: PilotSlide, builds: 3, exportBuilds: 1 },
    // Part 4. Questions.
    QuestionsSlide,
    ClosingSlide,
    // Backup.
    whole(DataCompareSlide),
    LimitsSlide,
    whole(RoutesSlide),
  ],
};
