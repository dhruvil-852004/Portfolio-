import { Check, ChevronLeft, ChevronRight, ExternalLink, Layers, Monitor, PenTool, Smartphone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectMockup, type MockupFidelity, type MockupViewport } from './ProjectMockup';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  initialFidelity: MockupFidelity;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenLive: (project: ProjectItem) => void;
}

export function CaseStudyModal({
  project,
  initialFidelity,
  onClose,
  onSelectProject,
  onOpenLive,
}: CaseStudyModalProps) {
  const [fidelity, setFidelity] = useState<MockupFidelity>(initialFidelity);
  const [viewport, setViewport] = useState<MockupViewport>('desktop');

  useEffect(() => {
    setFidelity(initialFidelity);
    setViewport('desktop');
  }, [project?.id, initialFidelity]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 bg-[#FAFAFA] px-6 py-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>
            <h3
              id="case-study-title"
              className="mt-1 font-display text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {project.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenLive(project)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
            >
              <span>Open Live</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {/* Viewport Switcher */}
            <div
              role="group"
              aria-label="Preview device viewport"
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-1"
            >
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  viewport === 'desktop'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  viewport === 'mobile'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>

            {/* Fidelity Switcher */}
            <div
              role="group"
              aria-label="Design fidelity mode"
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-1"
            >
              <button
                type="button"
                onClick={() => setFidelity('hifi')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  fidelity === 'hifi'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>High-Fi</span>
              </button>
              <button
                type="button"
                onClick={() => setFidelity('wireframe')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  fidelity === 'wireframe'
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Wireframe</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 lg:p-8 space-y-8">
          {/* Interactive Artboard Showcase */}
          <ProjectMockup
            project={project}
            fidelity={fidelity}
            viewport={viewport}
            featured
          />

          {/* Case Study Details Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Overview & Strategy */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h4 className="font-display text-lg font-semibold text-zinc-950">
                  Project Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-2">
                <div>
                  <h5 className="text-sm font-semibold text-zinc-950">
                    UX Architecture
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    {project.uxFocus}
                  </p>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-zinc-950">
                    Brand &amp; Visual Identity
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    {project.brandNote}
                  </p>
                </div>
              </div>

              {/* 4-Week Execution Timeline */}
              <div className="border-t border-zinc-200 pt-6">
                <h4 className="font-display text-lg font-semibold text-zinc-950">
                  4-Week Sprint Timeline
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.timeline.map((step) => (
                    <div
                      key={step.week}
                      className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-medium text-[#2563EB] tabular-nums">
                          {step.week}
                        </span>
                        <span className="font-medium text-zinc-900">
                          {step.phase}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Deliverables & Tools */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5">
                <h4 className="font-display text-base font-semibold text-zinc-950">
                  Key Deliverables
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-zinc-200 pt-4">
                  <h5 className="text-xs font-semibold text-zinc-900">
                    Tools &amp; Technologies
                  </h5>
                  <p className="mt-1.5 text-sm text-zinc-600">
                    {project.tools.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation Between Projects */}
        <div className="flex items-center justify-between border-t border-zinc-200 bg-[#FAFAFA] px-6 py-3.5">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 min-h-[36px] px-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous: {prevProject.title}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 min-h-[36px] px-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span>Next: {nextProject.title}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
