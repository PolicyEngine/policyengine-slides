import React, { ReactNode } from 'react';
import Image from '@/components/core/BasePathImage';
import { useSlideshowContextSafe } from './SlideshowContext';

export interface SlideProps {
  /** Vertically center the content column (opt-in per deck). */
  center?: boolean;
  children: ReactNode;
  className?: string;
  showFooter?: boolean;
  isCover?: boolean;
  isEnd?: boolean;
  footerText?: string;
  fullBleed?: boolean;
}

export default function Slide({
  children,
  className = '',
  center = false,
  showFooter = true,
  isCover = false,
  isEnd = false,
  footerText,
  fullBleed = false,
}: SlideProps) {
  const ctx = useSlideshowContextSafe();
  const resolvedFooterText = footerText ?? ctx?.footerText ?? '';

  return (
    <div className={`
      relative w-screen h-screen flex flex-col
      ${isCover || isEnd ? 'gradient-bg text-white justify-center items-center' : 'bg-white'}
      ${className}
    `}>
      {(isCover || isEnd) && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2">
          <Image
            src="/logos/white.svg"
            alt="PolicyEngine"
            width={350}
            height={100}
            className="opacity-100"
            priority
            style={{ height: 'auto' }}
          />
        </div>
      )}

      {fullBleed ? (
        <div className="absolute inset-0">{children}</div>
      ) : (
        <div className={`
          absolute inset-0
          ${isCover || isEnd ? 'flex items-center justify-center' : 'pt-24 pb-28'}
        `}>
          <div className={`
            w-full h-full
            ${isCover || isEnd ? 'max-w-6xl px-20 flex flex-col justify-center' : center ? 'px-16 flex flex-col justify-center' : 'px-16'}
          `}>
            {children}
          </div>
        </div>
      )}

      {showFooter && !isCover && !isEnd && (
        <div className="absolute bottom-0 left-0 right-0 h-20 gradient-footer flex items-center justify-between px-16">
          <div className="flex items-center gap-5">
            <Image
              src="/logos/white.svg"
              alt="PolicyEngine"
              width={180}
              height={50}
              className="opacity-90"
              style={{ height: 'auto' }}
            />
            {ctx?.partnerLogo && (
              <>
                <span className="h-7 w-px bg-white/25" aria-hidden="true" />
                <Image
                  src={ctx.partnerLogo.src}
                  alt={ctx.partnerLogo.alt}
                  width={1180}
                  height={440}
                  className="opacity-90"
                  style={{ height: ctx.partnerLogo.height ?? 40, width: 'auto' }}
                />
              </>
            )}
          </div>
          {resolvedFooterText && (
            <div className="text-white text-sm opacity-90 font-medium">
              {resolvedFooterText}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
