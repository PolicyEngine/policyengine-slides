'use client';

import React, { useState } from 'react';
import Slide from '@/components/core/Slide';
import SlideHeader from '@/components/layout/SlideHeader';
import SlideTitle from '@/components/layout/SlideTitle';

/** The four reports run before the webinar, each embedded live from the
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
        <SlideTitle>{title}</SlideTitle>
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
        <div className="absolute top-3 right-3 z-10 flex gap-2">
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="bg-white/90 hover:bg-white border border-gray-300 rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm transition-colors"
          >
            Open
          </a>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(true);
            }}
            className="bg-white/90 hover:bg-white border border-gray-300 rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm transition-colors"
          >
            Expand
          </button>
        </div>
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
  return <ReportSlide title="Alabama: $1,000 per child under 18" reportId={111} />;
}

export function NewYorkEitcSlide() {
  return <ReportSlide title="New York: a state EITC worth 50% of the federal" reportId={122} />;
}

export function FloridaCtcSlide() {
  return <ReportSlide title="Florida: restoring the 2021 Child Tax Credit" reportId={29} />;
}

export function TexasSnapSlide() {
  return <ReportSlide title="Texas: a SNAP income limit of 200% of poverty" reportId={116} />;
}
