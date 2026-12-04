import { ArrowUpRight, ExternalLink, Layers, PenTool } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectMockup, type MockupFidelity } from './ProjectMockup';

interface WorkShowcaseProps {
  onOpenLive: (project: ProjectItem) => void;
  onSelectProject: (project: ProjectItem, fidelity: MockupFidelity) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects (8)' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'hospitality', label: 'Food & Hospitality' },
  { id: 'saas', label: 'SaaS & Editorial' },
];

export function WorkShowcase({ onOpenLive, onSelectProject }: WorkShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [fidelity, setFidelity] = useState<MockupFidelity>('hifi');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="bg-white py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Heading & Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2563EB]">
              Selected Portfolio
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Web interfaces designed from wireframe architecture to launch.
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Click any project card to launch its interactive live preview, or switch to Wireframe Blueprint mode to inspect the grid structure.
            </p>
          </div>

          {/* Interactive Design Fidelity Lens Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Design preview mode"
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-1"
            >
              <button
                type="button"
                onClick={() => setFidelity('hifi')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  fidelity === 'hifi'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>High-Fidelity</span>
              </button>
              <button
                type="button"
                onClick={() => setFidelity('wireframe')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  fidelity === 'wireframe'
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Wireframe Blueprint</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-zinc-200 pb-6">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-zinc-100 p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    active
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isWide =
              activeCategory === 'all' && (index === 0 || index === 3);

            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-5 transition-colors duration-150 hover:border-zinc-300 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  {/* Live UI / Wireframe Artboard — Clicking opens project LIVE */}
                  <button
                    type="button"
                    onClick={() => onOpenLive(project)}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl cursor-pointer"
                    aria-label={`Open ${project.title} live website`}
                  >
                    <ProjectMockup
                      project={project}
                      fidelity={fidelity}
                      featured={isWide}
                    />
                  </button>

                  {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                  <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-950">
                    <button
                      type="button"
                      onClick={() => onOpenLive(project)}
                      className="text-left hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-zinc-200/80 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, fidelity)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 transition-colors duration-150 hover:text-zinc-950 whitespace-nowrap shrink-0 min-h-[36px] px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenLive(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <span>Open Live</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
