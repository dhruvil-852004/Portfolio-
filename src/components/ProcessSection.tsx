import { Check } from 'lucide-react';
import { useState } from 'react';
import { PROCESS_PHASES } from '../data/portfolioData';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhase = PROCESS_PHASES[activeIndex];

  return (
    <section id="process" className="bg-[#FAFAFA] py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#2563EB]">
            Design Methodology
          </p>
          <h2
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 lg:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            A structured four-week sprint from initial wireframe to production hand-off.
          </h2>
          <p className="mt-3 text-base text-zinc-600">
            Every web interface follows a disciplined progression—aligning audience goals, visual clarity, and responsive code fidelity.
          </p>
        </div>

        {/* Interactive 4-Step Phase Selector */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Phase Tabs */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-zinc-200 border-y border-zinc-200">
            {PROCESS_PHASES.map((phase, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={phase.week}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`flex w-full items-start justify-between gap-4 py-4 px-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isSelected ? 'bg-white' : 'hover:bg-white/60'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${
                        isSelected ? 'text-[#2563EB]' : 'text-zinc-500'
                      }`}
                    >
                      {phase.week}
                    </span>
                    <h3
                      className={`mt-1 font-display text-base font-semibold ${
                        isSelected ? 'text-zinc-950' : 'text-zinc-700'
                      }`}
                    >
                      {phase.title}
                    </h3>
                  </div>
                  <span
                    className={`mt-1 text-xs font-medium whitespace-nowrap ${
                      isSelected ? 'text-[#2563EB]' : 'text-zinc-400'
                    }`}
                  >
                    {isSelected ? 'Viewing' : 'Inspect'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Active Phase Panel */}
          <div className="lg:col-span-7 rounded-2xl border border-zinc-200 bg-white p-6 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4">
              <span className="font-mono text-xs font-medium text-[#2563EB] tabular-nums">
                {activePhase.week}
              </span>
              <span className="text-xs text-zinc-500">
                {activePhase.tools}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-zinc-950">
              {activePhase.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-zinc-600">
              {activePhase.summary}
            </p>

            <div className="mt-6 border-t border-zinc-200 pt-5">
              <p className="text-xs font-semibold text-zinc-900">
                Stage Deliverables
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activePhase.outputs.map((output) => (
                  <li
                    key={output}
                    className="flex items-start gap-2.5 text-sm text-zinc-700"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{output}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
