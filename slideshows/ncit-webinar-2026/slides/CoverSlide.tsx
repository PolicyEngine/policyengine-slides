import CoverSlideTemplate from '@/components/layout/CoverSlide';
import { speakers } from '@/lib/speakers';

export default function CoverSlide() {
  return (
    <CoverSlideTemplate
      title="Modeling what works: using data to assess child tax credit, EITC, SNAP, and other child poverty policies"
      subtitle="The Child Poverty Impact Dashboard, with policy scenarios run live"
      contentClassName="pt-28"
      event="National Collaborative for Infants & Toddlers webinar"
      date="Tuesday, December 15, 2026 · 3:00 pm ET"
      speakers={[
        { ...speakers['david-trimmer'], title: 'Research Analyst, PolicyEngine' },
        { ...speakers['max-ghenis'], title: 'CEO, PolicyEngine' },
      ]}
    />
  );
}
