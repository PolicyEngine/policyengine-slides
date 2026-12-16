import Slide from '@/components/core/Slide';
import SlideHeader from '@/components/layout/SlideHeader';
import SlideTitle from '@/components/layout/SlideTitle';

const items: { text: string; subtext?: string }[] = [
  {
    text: 'Child poverty follows the Supplemental Poverty Measure',
    subtext: 'It counts taxes and benefits, such as SNAP and tax credits, as family resources, and its poverty line varies with local rents.',
  },
  { text: '“Ages 0 to 3” means children under 4' },
  {
    text: 'Poverty results are statewide',
    subtext: 'The Districts tab shows the average change in income per resident, not district poverty rates.',
  },
  {
    text: 'Baselines can differ from Census’s published rates',
    subtext: 'PolicyEngine computes benefits from program rules rather than taking survey reports.',
  },
  {
    text: 'Estimates are static',
    subtext: 'They leave out behavioral responses, such as changes in work or migration.',
  },
];

export default function ReadingResultsSlide() {
  return (
    <Slide>
      <SlideHeader>
        <SlideTitle>Reading the results</SlideTitle>
      </SlideHeader>
      <ul className="mt-2 space-y-5">
        {items.map((item) => (
          <li key={item.text} className="flex items-start gap-6">
            <span className="mt-3 h-3 w-3 flex-shrink-0 rounded-full bg-pe-teal" />
            <div>
              <p className="text-2xl text-gray-800 leading-snug">{item.text}</p>
              {item.subtext && <p className="text-lg text-gray-600 mt-1 leading-snug">{item.subtext}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Slide>
  );
}
