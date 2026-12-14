'use client';

import React, { useState } from 'react';
import Slide from '@/components/core/Slide';
import SlideHeader from '@/components/layout/SlideHeader';
import SlideTitle from '@/components/layout/SlideTitle';

/** The six reports David ran before the webinar, each embedded live from the
 * dashboard so the presenters stay in the deck instead of switching to a
 * browser. Each slide shows the report's own results, so the deck carries no
 * numbers of its own. */
const REPORT_BASE =
  'https://www.policyengine.org/us/child-poverty-impact-dashboard/report/results';

function ReportSlide({ title, reportId }: { title: string; reportId: number }) {
  const [expanded, setExpanded] = useState(false);
  const src = `${REPORT_BASE}?r=${reportId}`;

  return (
    <Slide>
      <SlideHeader>
        <div className="flex items-baseline justify-between gap-6">
          <SlideTitle>{title}</SlideTitle>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="font-mono text-lg text-pe-teal whitespace-nowrap pointer-events-auto"
          >
            Open report {reportId}
          </a>
        </div>
      </SlideHeader>

      <div
        className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white pointer-events-auto mt-4 h-[calc(100vh-300px)]"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(true);
          }}
          className="absolute top-3 right-3 z-10 bg-white/90 hover:bg-white border border-gray-300 rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm transition-colors"
        >
          Expand
        </button>
      </div>

      {expanded && (
        <div
          className="fixed inset-0 z-[200] bg-black/60 flex items-center justify-center p-8"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(false);
          }}
        >
          <div
            className="relative w-full h-full max-w-[95vw] max-h-[90vh] rounded-2xl overflow-hidden bg-white shadow-2xl pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={src}
              title={`${title} (expanded)`}
              className="w-full h-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                setExpanded(false);
              }}
              className="absolute top-4 right-4 z-10 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 shadow-md transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </Slide>
  );
}

export function AlabamaAllowanceSlide() {
  return <ReportSlide title="Alabama: a $1,000 allowance per child under 18" reportId={111} />;
}

export function MississippiUnder4Slide() {
  return <ReportSlide title="Mississippi: a $2,000 allowance per child under 4" reportId={112} />;
}

export function TexasCtcSlide() {
  return <ReportSlide title="Texas: restoring the 2021 child tax credit" reportId={114} />;
}

export function FloridaAfaSlide() {
  return <ReportSlide title="Florida: the American Family Act" reportId={115} />;
}

export function TexasSnapSlide() {
  return <ReportSlide title="Texas: SNAP's income limit from 165% to 200% of poverty" reportId={116} />;
}

export function ArkansasEitcSlide() {
  return <ReportSlide title="Arkansas: a state EITC at 20% of the federal credit" reportId={113} />;
}
