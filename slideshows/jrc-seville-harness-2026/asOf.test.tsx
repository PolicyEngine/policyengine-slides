import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import DashboardSlide from './slides/DashboardSlide';
import ForecastSlide from './slides/ForecastSlide';
import PolicyBenchNonzeroSlide from './slides/PolicyBenchNonzeroSlide';
import { ThesisBill, ThesisConditional, ThesisUnconditional } from './slides/ThesisSlides';
import { dashboard, forecast, pbNonzero, thesisSlides } from './text';

vi.mock('next/navigation', () => ({ useSearchParams: () => new URLSearchParams() }));

const words = (slide: ReactElement) =>
  renderToStaticMarkup(slide)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;|&apos;/g, '’')
    .replace(/\s+/g, ' ');

// The deck is a snapshot of the talk of 23 November 2026. Each slide whose figures come from a PolicyEngine model or
// dataset build prints one line with the date of those figures and the policyengine-us version behind them.
const lines = [
  { name: 'PolicyBench', asOf: pbNonzero.asOf, versions: ['2.41.0'] },
  { name: 'calibration dashboard', asOf: dashboard.asOf, versions: ['2.2.1', '1.764.6'] },
  { name: 'poverty forecast', asOf: forecast.asOf, versions: ['2.0.0'] },
  { name: 'conditional forecast', asOf: thesisSlides.conditional.asOf, versions: ['1.764.6'] },
  { name: 'bill forecast', asOf: thesisSlides.bill.asOf, versions: ['1.764.6'] },
];

describe('as-of lines', () => {
  it.each(lines)('dates the $name figures and names the policyengine-us version', ({ asOf, versions }) => {
    expect(asOf).toMatch(/^As of \d{1,2}(?: and \d{1,2})? [A-Z][a-z]+ 2026[:,] /);
    for (const version of versions) expect(asOf).toContain(`policyengine-us ${version}`);
    expect(asOf.match(/policyengine-us \d+\.\d+\.\d+/g)).toHaveLength(versions.length);
  });

  it('prints the PolicyBench line on both builds', () => {
    expect(words(<PolicyBenchNonzeroSlide buildStep={1} />)).toContain(pbNonzero.asOf);
    expect(words(<PolicyBenchNonzeroSlide buildStep={2} />)).toContain(pbNonzero.asOf);
  });

  it('prints the line under the calibration map, the forecast chart and the two forecasts that use PolicyEngine', () => {
    expect(words(<DashboardSlide />)).toContain(dashboard.asOf);
    expect(words(<ForecastSlide />)).toContain(forecast.asOf);
    expect(words(<ThesisConditional />)).toContain(thesisSlides.conditional.asOf);
    expect(words(<ThesisBill />)).toContain(thesisSlides.bill.asOf);
  });

  it('prints no line on the SNAP forecast, which uses no PolicyEngine estimate', () => {
    expect(words(<ThesisUnconditional />)).not.toContain('As of');
  });
});

describe('the snapshot', () => {
  it('keeps the PolicyBench scores of the 23 November 2026 deck', () => {
    expect(pbNonzero.rows).toEqual([
      { model: 'GPT-6 Sol', alone: '67.4%', withTool: '96.8%' },
      { model: 'Claude Opus 5.5', alone: '70.1%', withTool: '98.9%' },
      { model: 'Gemini 4 Argon', alone: '46.5%', withTool: '99.5%' },
    ]);
  });

  it('keeps the registered and reported poverty changes', () => {
    expect(forecast.alt).toContain('All people: plus 0.22 registered, plus 0.07 reported.');
    expect(forecast.alt).toContain('Children: plus 0.86 and minus 0.06.');
    expect(forecast.alt).toContain('People 65 and over: minus 0.52 and plus 0.24.');
  });
});
