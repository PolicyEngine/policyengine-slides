import { SlideshowConfig, SlideshowMetadata, flattenSlides } from "./types";
import { jrcSevilleHarness2026Config } from "@/slideshows/jrc-seville-harness-2026/config";
import { aiWebinarConfig } from "@/slideshows/ai-webinar/config";
import { abundanceDmvConfig } from "@/slideshows/abundance-dmv/config";
import { vanderbilt2025Config } from "@/slideshows/vanderbilt-2025/config";
import { mnHouse2025Config } from "@/slideshows/mn-house-2025/config";
import { riCtcWebinarConfig } from "@/slideshows/ri-ctc-webinar/config";
import { modelScopeConfig } from "@/slideshows/model-scope/config";
import { georgetown2026Config } from "@/slideshows/georgetown-2026/config";
import { cio4goodPanelConfig } from "@/slideshows/cio4good-panel/config";
import { cio4goodTalkConfig } from "@/slideshows/cio4good-talk/config";
import { cio4goodWorkshopConfig } from "@/slideshows/cio4good-workshop/config";
import { aeaReproducibilityConfig } from "@/slideshows/aea-reproducibility-2026-04-21/config";
import { pwbm2026Config } from "@/slideshows/pwbm-2026/config";
import { eagxdc2026Config } from "@/slideshows/eagxdc-2026/config";
import { codeForAmerica2026Config } from "@/slideshows/code-for-america-2026/config";
import { cliffwatchWebinarConfig } from "@/slideshows/cliffwatch-webinar/config";
import { cbo2026Config } from "@/slideshows/cbo-2026/config";
import { civicBuilders2026Config } from "@/slideshows/civic-builders-2026/config";
import { policybenchWebinarConfig } from "@/slideshows/policybench-webinar/config";
import { nefBik2026Config } from "@/slideshows/nef-bik-2026/config";
import { aspenBenefits2026Config } from "@/slideshows/aspen-benefits-2026/config";
import { l0Ima2026Config } from "@/slideshows/l0-ima-2026/config";
import { iariw2026Config } from "@/slideshows/iariw-2026/config";
import { gettsim2026Config } from "@/slideshows/gettsim-2026/config";
import { cpidWebinar2026Config } from "@/slideshows/cpid-webinar-2026/config";
import { overhang2026Config } from "@/slideshows/overhang-2026/config";
import { overhang2026BackupConfig } from "@/slideshows/overhang-2026-backup/config";
import { overhang2026LightningConfig } from "@/slideshows/overhang-2026-lightning/config";
import { blsTaxsim2026Config } from "@/slideshows/bls-taxsim-2026/config";
import { scottishGovernment2026Config } from "@/slideshows/scottish-government-2026/config";
import { scottishGovernment202612Config } from "@/slideshows/scottish-government-2026-12/config";
import { goodGrowthFoundation2026Config } from "@/slideshows/good-growth-foundation-2026/config";
import { bist2026Config } from "@/slideshows/bist-2026/config";
import { fpsBerlin2026Config } from "@/slideshows/fps-berlin-2026/config";
import { autumnBudget2026Config } from "@/slideshows/autumn-budget-2026/config";
import { prop40Webinar2026Config } from "@/slideshows/prop40-webinar-2026/config";
import { appam2026Config } from "@/slideshows/appam-2026/config";
import { studentDebt2026Config } from "@/slideshows/student-debt-2026/config";
import { ncitWebinar2026Config } from "@/slideshows/ncit-webinar-2026/config";

export const slideshows: SlideshowConfig[] = [
  ncitWebinar2026Config,
  scottishGovernment202612Config,
  fpsBerlin2026Config,
  jrcSevilleHarness2026Config,
  bist2026Config,
  appam2026Config,
  prop40Webinar2026Config,
  autumnBudget2026Config,
  goodGrowthFoundation2026Config,
  scottishGovernment2026Config,
  blsTaxsim2026Config,
  overhang2026Config,
  overhang2026LightningConfig,
  overhang2026BackupConfig,
  cpidWebinar2026Config,
  gettsim2026Config,
  iariw2026Config,
  l0Ima2026Config,
  nefBik2026Config,
  aspenBenefits2026Config,
  policybenchWebinarConfig,
  civicBuilders2026Config,
  cliffwatchWebinarConfig,
  cbo2026Config,
  codeForAmerica2026Config,
  eagxdc2026Config,
  pwbm2026Config,
  aeaReproducibilityConfig,
  cio4goodWorkshopConfig,
  cio4goodPanelConfig,
  cio4goodTalkConfig,
  aiWebinarConfig,
  abundanceDmvConfig,
  vanderbilt2025Config,
  mnHouse2025Config,
  riCtcWebinarConfig,
  modelScopeConfig,
  georgetown2026Config,
  studentDebt2026Config,
];

export function getSlideshowById(id: string): SlideshowConfig | undefined {
  return slideshows.find((s) => s.id === id);
}

export function getAllSlideshowMetadata(): SlideshowMetadata[] {
  return slideshows.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.description,
    date: s.date,
    location: s.location,
    speakers: s.speakers,
    private: s.private,
    // The printed count: a step that only works live adds no page.
    slideCount: flattenSlides(s.slides, { exportMode: true }).length,
  }));
}
