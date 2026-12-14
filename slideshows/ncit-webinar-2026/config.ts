import { SlideshowConfig } from '@/lib/types';
import { speakers } from '@/lib/speakers';
import WhatIsPESlide from '@/slideshows/cpid-webinar-2026/slides/WhatIsPESlide';
import DashboardLiveSlide from '@/slideshows/cpid-webinar-2026/slides/DashboardLiveSlide';
import CoverSlide from './slides/CoverSlide';
import TodaySlide from './slides/TodaySlide';
import DashboardWhatSlide from './slides/DashboardWhatSlide';
import ReadingResultsSlide from './slides/ReadingResultsSlide';
import QuestionsSlide from './slides/QuestionsSlide';
import {
  AlabamaAllowanceSlide,
  MississippiUnder4Slide,
  TexasCtcSlide,
  FloridaAfaSlide,
  TexasSnapSlide,
  ArkansasEitcSlide,
} from './slides/ReportSlides';
import EndSlide from './slides/EndSlide';

/**
 * Short framing deck for the December 15, 2026 NCIT webinar. The session runs
 * live in the dashboard: David drives, Max narrates. Three slides come
 * unchanged from the September 15 launch deck (cpid-webinar-2026). The deck
 * carries no estimates, so a model or data update can't leave a stale number
 * on a slide.
 */
export const ncitWebinar2026Config: SlideshowConfig = {
  id: 'ncit-webinar-2026',
  // The cover slide carries a longer title; the gallery card allows 80 characters.
  title: 'Estimating how state and federal policies affect child poverty',
  description:
    'Webinar for the National Collaborative for Infants & Toddlers: the Child Poverty Impact Dashboard, with policy scenarios run live.',
  date: '2026-12-15',
  location: 'Webinar',
  footerText: 'NCIT webinar · December 15, 2026',
  speakers: [
    { ...speakers['david-trimmer'], title: 'Research Analyst, PolicyEngine' },
    { ...speakers['max-ghenis'], title: 'CEO, PolicyEngine' },
  ],
  slides: [
    CoverSlide,
    TodaySlide,
    WhatIsPESlide,
    DashboardWhatSlide,
    ReadingResultsSlide,
    AlabamaAllowanceSlide,
    MississippiUnder4Slide,
    TexasCtcSlide,
    FloridaAfaSlide,
    TexasSnapSlide,
    ArkansasEitcSlide,
    DashboardLiveSlide,
    QuestionsSlide,
    EndSlide,
  ],
};
