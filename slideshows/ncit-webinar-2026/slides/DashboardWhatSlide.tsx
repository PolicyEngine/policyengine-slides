import Slide from '@/components/core/Slide';
import SlideHeader from '@/components/layout/SlideHeader';
import SlideTitle from '@/components/layout/SlideTitle';
import { IconAdjustments, IconChartBar, IconLink, type Icon } from '@tabler/icons-react';

/**
 * The launch deck's slide of the same name, with the reform list matched to
 * the dashboard's controls as of December 2026: state income tax levers
 * appear only where the state has an income tax.
 */
const cards: { icon: Icon; title: string; items: string[] }[] = [
  {
    icon: IconAdjustments,
    title: 'Pick a reform',
    items: [
      'A federal proposal, such as restoring the 2021 child tax credit or the American Family Act',
      'A child allowance, with age tiers and an optional income phase-out',
      'A state EITC or dependent exemption, where the state has an income tax',
      'SNAP income limits and benefit rules',
    ],
  },
  {
    icon: IconChartBar,
    title: 'See what it does',
    items: [
      'Child poverty, overall and ages 0 to 3',
      'Cost to the state and federal budgets',
      'Who gains, by income decile',
      'Average change per resident, by congressional district',
    ],
  },
  {
    icon: IconLink,
    title: 'Take it with you',
    items: [
      'Every result has a short shareable link',
      'Free to use',
      'Estimates come from PolicyEngine’s open-source model',
    ],
  },
];

export default function DashboardWhatSlide() {
  return (
    <Slide>
      <SlideHeader>
        <SlideTitle>What the dashboard does</SlideTitle>
      </SlideHeader>
      <div className="mt-6 grid grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.title} className="content-card px-6 py-6">
            <card.icon size={32} stroke={1.5} className="text-pe-teal mb-3" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{card.title}</h3>
            <ul className="space-y-2">
              {card.items.map((item) => (
                <li key={item} className="text-lg text-gray-700 leading-snug">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Slide>
  );
}
