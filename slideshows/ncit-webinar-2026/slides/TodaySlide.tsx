import Slide from '@/components/core/Slide';
import SlideHeader from '@/components/layout/SlideHeader';
import SlideTitle from '@/components/layout/SlideTitle';

const steps: string[] = [
  'PolicyEngine and the Child Poverty Impact Dashboard',
  'A finished report: an Alabama child allowance',
  'Building one live: a Mississippi allowance for children under 4',
  'Three more: Texas and Florida',
  'Your states and policies',
  'Questions',
];

export default function TodaySlide() {
  return (
    <Slide>
      <SlideHeader>
        <SlideTitle>Today</SlideTitle>
      </SlideHeader>
      <ol className="mt-6 content-card divide-y divide-gray-200">
        {steps.map((step, i) => (
          <li key={step} className="grid grid-cols-[60px_1fr] items-baseline gap-4 px-8 py-4">
            <span className="font-mono text-xl text-pe-teal">{i + 1}</span>
            <span className="text-2xl text-gray-800">{step}</span>
          </li>
        ))}
      </ol>
    </Slide>
  );
}
