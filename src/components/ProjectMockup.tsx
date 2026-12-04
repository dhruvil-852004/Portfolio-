import { useState } from 'react';
import { type ProjectItem } from '../data/portfolioData';

export type MockupFidelity = 'hifi' | 'wireframe';
export type MockupViewport = 'desktop' | 'mobile';

interface ProjectMockupProps {
  project: ProjectItem;
  fidelity: MockupFidelity;
  viewport?: MockupViewport;
  featured?: boolean;
}

export function ProjectMockup({
  project,
  fidelity,
  viewport = 'desktop',
  featured = false,
}: ProjectMockupProps) {
  const [imgError, setImgError] = useState(false);
  const isWireframe = fidelity === 'wireframe';
  const isMobile = viewport === 'mobile';

  const containerHeight = featured ? 'h-[300px] sm:h-[360px]' : 'h-[235px]';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border transition-colors duration-200 ${containerHeight} ${
        isWireframe
          ? 'border-blue-200 bg-[#F8FAFC]'
          : 'border-zinc-200/90 bg-zinc-100'
      }`}
      style={
        isWireframe
          ? {
              backgroundImage:
                'linear-gradient(to right, rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.06) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }
          : undefined
      }
    >
      {isWireframe ? (
        <div className="flex h-full w-full items-center justify-center p-3 sm:p-4">
          <div
            className={`h-full overflow-hidden rounded-lg border border-blue-300/80 bg-white shadow-xs transition-all duration-200 ${
              isMobile ? 'w-[220px]' : 'w-full'
            }`}
          >
            <div className="flex items-center justify-between border-b border-blue-200 bg-blue-50/50 px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-200" />
                <span className="h-2 w-2 rounded-full bg-blue-200" />
                <span className="h-2 w-2 rounded-full bg-blue-200" />
              </div>
              <span className="font-mono text-[10px] text-blue-500 truncate max-w-[140px]">
                {project.id}.wireframe
              </span>
              <span className="font-mono text-[9px] text-blue-400">
                {isMobile ? '390px' : '1440px'}
              </span>
            </div>
            <WireframeCanvas projectId={project.id} isMobile={isMobile} featured={featured} />
          </div>
        </div>
      ) : project.imagePath && !imgError ? (
        <div
          className={`relative flex h-full w-full items-center justify-center ${
            isMobile ? 'p-4 bg-zinc-100' : ''
          }`}
        >
          <div
            className={`relative h-full overflow-hidden ${
              isMobile
                ? 'w-[220px] rounded-xl border-4 border-zinc-900 shadow-lg'
                : 'w-full'
            }`}
          >
            <img
              src={project.imagePath}
              alt={`${project.title} — ${project.categoryLabel} web design preview`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
              <div>
                <p className="font-display text-sm font-semibold tracking-tight">
                  {project.title}
                </p>
                <p className="text-[11px] text-zinc-200">{project.categoryLabel}</p>
              </div>
              <span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-medium text-zinc-950 shadow-xs">
                Open Live
              </span>
            </div>
          </div>
        </div>
      ) : (
        <EditorialArtboardFallback project={project} isMobile={isMobile} featured={featured} />
      )}
    </div>
  );
}

function EditorialArtboardFallback({
  project,
  isMobile,
  featured,
}: {
  project: ProjectItem;
  isMobile: boolean;
  featured: boolean;
}) {
  return (
    <div className="flex h-full w-full items-center justify-center p-3 sm:p-4 bg-zinc-50">
      <div
        className={`h-full overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-xs ${
          isMobile ? 'w-[220px]' : 'w-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-zinc-100 bg-zinc-50 px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-300" />
            <span className="h-2 w-2 rounded-full bg-zinc-300" />
            <span className="h-2 w-2 rounded-full bg-zinc-300" />
          </div>
          <span className="font-mono text-[10px] text-zinc-400">
            {project.id}.design
          </span>
          <span className="font-mono text-[9px] text-zinc-400">
            {isMobile ? '390px' : '1440px'}
          </span>
        </div>

        {project.id === 'glossary-go' ? (
          <div className="flex h-[calc(100%-26px)] flex-col justify-between bg-[#EEF2FF]/50 p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-bold text-indigo-950">Glossary Go</span>
              <span className="font-mono text-[10px] text-indigo-700">A — Z Index</span>
            </div>
            <div className="my-2 rounded-lg border border-indigo-200/80 bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-zinc-950">Design System</span>
                <span className="text-[10px] text-indigo-600">UI Architecture</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                A shared language of typography, spacing tokens, and reusable interface components.
              </p>
            </div>
            <div className="flex items-center justify-between text-[11px] text-zinc-600">
              <span>240+ Verified Terms</span>
              <span className="font-medium text-indigo-700">Open Live →</span>
            </div>
          </div>
        ) : (
          <div className="flex h-[calc(100%-26px)] flex-col justify-between bg-white p-3.5">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
              <span className="font-display text-xs font-bold text-emerald-700">
                {project.title}
              </span>
              <span className="text-[10px] font-medium text-emerald-700">
                Express Delivery · 4 PM
              </span>
            </div>
            <div className={`my-2 grid gap-2 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/40 p-2.5">
                <p className="text-xs font-semibold text-zinc-900">Organic Produce</p>
                <p className="mt-0.5 font-mono text-[11px] text-emerald-700">₹120 / kg</p>
                <div className="mt-2 inline-flex items-center gap-2 rounded border border-emerald-200 bg-white px-2 py-0.5 text-[10px] font-mono">
                  <span>−</span>
                  <span>2</span>
                  <span>+</span>
                </div>
              </div>
              {!isMobile && (
                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5">
                  <p className="text-xs font-semibold text-zinc-900">Dairy &amp; Bakery</p>
                  <p className="mt-0.5 font-mono text-[11px] text-zinc-700">₹85 / pack</p>
                  <div className="mt-2 inline-flex items-center rounded bg-emerald-700 px-2.5 py-0.5 text-[10px] text-white">
                    + Add
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-zinc-100 pt-2 text-[11px] text-zinc-600">
              <span>{featured ? 'Weekly Basket Ready' : 'Weekly Basket'}</span>
              <span className="font-mono font-semibold text-zinc-950">Open Live →</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WireframeCanvas({
  projectId,
  isMobile,
  featured,
}: {
  projectId: string;
  isMobile: boolean;
  featured: boolean;
}) {
  return (
    <div className="flex h-[calc(100%-26px)] flex-col justify-between p-3 text-blue-600">
      <div className="flex items-center justify-between rounded border border-dashed border-blue-300 bg-blue-50/40 px-2.5 py-1.5">
        <div className="h-2.5 w-14 rounded-xs bg-blue-200" />
        {!isMobile && (
          <div className="flex gap-2">
            <div className="h-2 w-8 rounded-xs bg-blue-100" />
            <div className="h-2 w-8 rounded-xs bg-blue-100" />
            <div className="h-2 w-8 rounded-xs bg-blue-100" />
          </div>
        )}
        <div className="h-3.5 w-12 rounded-xs border border-blue-400 bg-blue-100/70" />
      </div>

      <div className={`my-2 grid flex-1 gap-2 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
        <div
          className={`flex flex-col justify-between rounded border border-dashed border-blue-300 bg-blue-50/20 p-2.5 ${
            isMobile ? '' : 'col-span-7'
          }`}
        >
          <div className="space-y-1.5">
            <span className="font-mono text-[9px] text-blue-500">
              HERO / {projectId.toUpperCase()}
            </span>
            <div className="h-3 w-4/5 rounded-xs bg-blue-200/80" />
            <div className="h-3 w-3/5 rounded-xs bg-blue-200/60" />
            <div className="mt-1 h-1.5 w-full rounded-xs bg-blue-100" />
            <div className="h-1.5 w-5/6 rounded-xs bg-blue-100" />
          </div>
          <div className="mt-2 flex gap-1.5">
            <div className="h-4 w-16 rounded-xs bg-blue-500/80" />
            <div className="h-4 w-12 rounded-xs border border-blue-300" />
          </div>
        </div>

        {!isMobile && (
          <div className="relative col-span-5 flex flex-col items-center justify-center rounded border border-dashed border-blue-300 bg-blue-50/30 p-2">
            <svg
              aria-hidden="true"
              className="h-full w-full text-blue-200"
              viewBox="0 0 100 80"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="0" x2="100" y2="80" stroke="currentColor" strokeWidth="1" />
              <line x1="100" y1="0" x2="0" y2="80" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span className="absolute rounded-xs border border-blue-200 bg-white/90 px-1.5 py-0.5 font-mono text-[9px] text-blue-600">
              MEDIA SLOT
            </span>
          </div>
        )}
      </div>

      <div className={`grid gap-2 ${isMobile ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {[1, 2, 3].slice(0, isMobile ? 2 : 3).map((n) => (
          <div
            key={n}
            className={`rounded border border-blue-200 bg-blue-50/20 p-2 ${
              featured ? 'space-y-1.5' : 'space-y-1'
            }`}
          >
            <div className="h-2 w-1/2 rounded-xs bg-blue-200" />
            <div className="h-1.5 w-full rounded-xs bg-blue-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
