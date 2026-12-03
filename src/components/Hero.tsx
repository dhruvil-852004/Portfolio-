import { ArrowDownRight, Download } from 'lucide-react';
import { useState } from 'react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  const scrollToWork = () => {
    const el = document.querySelector('#work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="border-b border-zinc-200 bg-[#FAFAFA]">
      <div className="mx-auto max-w-[1280px] px-6 pt-10 pb-12 lg:px-10 lg:pt-14 lg:pb-16">
        {/* 2-Column Balanced Split Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-stretch">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7 py-2">
            <div>
              <p className="text-sm font-medium text-zinc-600 tracking-normal">
                Software &amp; Web Designer <span aria-hidden="true" className="mx-1.5 text-zinc-400">·</span> {PROFILE.city}
              </p>

              <h1
                className="mt-5 font-display font-semibold tracking-tight text-zinc-950"
                style={{
                  fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)',
                  lineHeight: 1.07,
                  textWrap: 'balance',
                }}
              >
                Designing digital interfaces that bridge visual craft and clean code.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 lg:text-[17px]">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.resumePdfPath}
                download="Dhruvil_Desai_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Visual Portrait Frame */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[380px] lg:h-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
              {!imgError ? (
                <img
                  src={PROFILE.portraitPath}
                  alt="Dhruvil Desai, Software Designer and Graphic Designer, working at a laptop"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 p-8 text-center">
                  <span className="font-display text-3xl font-semibold text-zinc-900">
                    Dhruvil Desai
                  </span>
                  <span className="mt-2 text-sm text-zinc-600">
                    Software Designer &amp; Graphic Designer
                  </span>
                </div>
              )}

              {/* Measured Scrim for Text Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-sm font-semibold tracking-tight">
                  Dhruvil Desai
                </p>
                <p className="mt-0.5 text-xs text-zinc-200">
                  Software Designer at Lynx Softech <span aria-hidden="true" className="mx-1">·</span> B.C.A. &amp; Frontend Master
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Metrics Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-2 border-t border-zinc-200 pt-8 lg:grid-cols-4">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-2 pr-6 ${
                idx > 0 ? 'lg:border-l lg:border-zinc-200 lg:pl-6' : ''
              } ${idx % 2 === 1 ? 'border-l border-zinc-200 pl-6 lg:border-l' : ''}`}
            >
              <div className="font-display text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums lg:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-medium text-zinc-800">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs text-zinc-500">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
