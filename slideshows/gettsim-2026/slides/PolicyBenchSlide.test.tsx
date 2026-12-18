import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PolicyBenchSlide from './PolicyBenchSlide';

// The slide's left column is a snapshot of PolicyBench's board of 22 August 2026 (v1.1). It prints one line with the
// date of those figures and the policyengine-us version behind their reference answers; the pane at right loads the
// live board.
const AS_OF = 'As of 22 August 2026: reference answers from policyengine-us 1.755.4.';

const slide = () => new DOMParser().parseFromString(renderToStaticMarkup(<PolicyBenchSlide />), 'text/html');
const words = (node: Element | null) => (node?.textContent ?? '').replace(/\s+/g, ' ');

describe('GETTSIM PolicyBench slide', () => {
  it('prints one as-of line, heading the column of snapshot figures and not the live board', () => {
    const lines = [...slide().querySelectorAll('p')].filter((p) => p.textContent?.startsWith('As of '));
    expect(lines.map((p) => p.textContent)).toEqual([AS_OF]);
    const column = lines[0].parentElement;
    expect(words(column)).toContain('PolicyBench.org · v1.1 · 2026-08-22');
    expect(words(column)).toContain('1 in 9');
    expect(column?.querySelector('iframe')).toBeNull();
  });

  it('keeps the figures of the 22 August 2026 board', () => {
    const text = words(slide().body);
    expect(text).toContain('32 frontier models are scored on 100 real households');
    expect(text).toContain('88.7% exact (GPT-5.6 Sol)');
    expect(text).toContain('62.3% exact');
    expect(text).toContain('more than 1 in 20 right');
  });

  it('still loads the live board beside the snapshot', () => {
    expect(slide().querySelector('iframe')?.getAttribute('src')).toBe('https://policybench.org');
  });
});
