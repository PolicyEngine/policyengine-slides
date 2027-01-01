import type { SlideshowConfig } from "@/lib/types";
import {
  AdoptionSlide,
  BreakdownsSlide,
  BudgetDashboardSlide,
  ClosingSlide,
  CompareSlide,
  CostingsSlide,
  CoverageSlide,
  MicrocosmBuildSlide,
  ModelSlide,
  NuffieldSlide,
  QuestionsSlide,
  ReadinessSlide,
  ReplicationSlide,
  ResultsSlide,
  RoutesSlide,
  TitleSlide,
  WhoSlide,
  whole,
} from "./slides";

// Ten slides for the talk, the closing slide, then six backup slides.
// "whole" shows a slide without build steps.
export const rf2026Config: SlideshowConfig = {
  id: "rf-2026",
  title: "PolicyEngine UK, for the Resolution Foundation",
  description:
    "What PolicyEngine UK does, how its results compare with official statistics, and a route to running it in-house.",
  date: "2027-01-04",
  location: "Resolution Foundation",
  footerText: "Resolution Foundation · 4 January 2027",
  countSlides: true,
  hideNavHint: true,
  slides: [
    TitleSlide,
    whole(NuffieldSlide),
    whole(ModelSlide),
    whole(MicrocosmBuildSlide),
    whole(ResultsSlide),
    whole(ReplicationSlide),
    whole(ReadinessSlide),
    whole(RoutesSlide),
    whole(AdoptionSlide),
    whole(QuestionsSlide),
    ClosingSlide,
    // Backup.
    whole(CompareSlide),
    whole(CostingsSlide),
    whole(CoverageSlide),
    whole(BreakdownsSlide),
    BudgetDashboardSlide,
    whole(WhoSlide),
  ],
};
