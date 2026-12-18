import { ReactNode } from 'react';
import Slide from '@/components/core/Slide';
import SlideHeader from '@/components/layout/SlideHeader';
import styles from './deck.module.css';

/** Sizes scale with the window so a slide fits a laptop and a projector alike. */
export default function Frame({ title, children, asOf }: { title: string; children: ReactNode; asOf?: string }) {
  return (
    <Slide className={styles.deck}>
      <div className={`flex h-full flex-col ${styles.frame}`}>
        <SlideHeader>
          <h1
            className="font-display font-bold leading-tight tracking-tight text-pe-dark"
            style={{ fontSize: 'clamp(28px, 4.4vh, 48px)' }}
          >
            {title}
          </h1>
        </SlideHeader>
        <div
          className={`min-h-0 flex-1 text-gray-800 ${styles.body}`}
          style={{ fontSize: 'clamp(14px, 2.25vh, 28px)' }}
        >
          {children}
        </div>
        {asOf && (
          // A zero-height slot under the body: the line hangs into the gap above the footer, so it
          // takes no room from the slide's figures. It sits at the right, where no slide's content
          // runs past its box (slide 8's code block does on the left at 1280 by 720).
          <div className={`relative h-0 shrink-0 ${styles.asOfSlot}`}>
            <p
              className={`absolute inset-x-0 text-right leading-none text-gray-500 ${styles.asOf}`}
              style={{ bottom: 'calc(2px - 2rem)', fontSize: 'clamp(11px, 1.55vh, 18px)' }}
            >
              {asOf}
            </p>
          </div>
        )}
      </div>
    </Slide>
  );
}

/** One line of small type with the date and model version behind a slide's figures. */
export function AsOf({ children, className = '' }: { children: string; className?: string }) {
  return (
    <p className={`text-gray-500 ${className}`} style={{ fontSize: 'clamp(11px, 1.55vh, 18px)' }}>
      {children}
    </p>
  );
}
