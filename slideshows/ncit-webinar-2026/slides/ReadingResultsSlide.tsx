import Slide from '@/components/core/Slide';
import SlideHeader from '@/components/layout/SlideHeader';
import SlideTitle from '@/components/layout/SlideTitle';
import BulletList from '@/components/content/BulletList';

const items = [
  {
    text: 'Child poverty here follows the Supplemental Poverty Measure',
    subtext: 'It counts taxes and benefits such as SNAP and tax credits as family resources.',
  },
  { text: '“Ages 0 to 3” means children under 4' },
  {
    text: 'Districts show the average change in income per resident',
    subtext: 'Not district poverty rates: those estimates carry too much sampling uncertainty.',
  },
  {
    text: 'Baselines can differ from Census’s published rates',
    subtext: 'PolicyEngine computes benefits from program rules rather than taking survey reports.',
  },
  {
    text: 'Estimates are static',
    subtext: 'They leave out changes in work or migration.',
  },
];

export default function ReadingResultsSlide() {
  return (
    <Slide>
      <SlideHeader>
        <SlideTitle>Reading the results</SlideTitle>
      </SlideHeader>
      <div className="mt-4">
        <BulletList items={items} size="sm" />
      </div>
    </Slide>
  );
}
