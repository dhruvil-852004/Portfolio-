import { SKILL_GROUPS } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="bg-[#FAFAFA] py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#2563EB]">
            Capabilities &amp; Tooling
          </p>
          <h2
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 lg:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Graphic craft, UI architecture, and modern front-end implementation.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.index}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <div className="border-b border-zinc-200 pb-4">
                <span className="font-mono text-xs font-medium text-[#2563EB] tabular-nums">
                  {group.index}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-zinc-950">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  {group.subtitle}
                </p>
              </div>

              <ul className="mt-4 divide-y divide-zinc-100">
                {group.items.map((skill) => (
                  <li key={skill.name} className="py-3 first:pt-1 last:pb-0">
                    <div className="text-sm font-semibold text-zinc-950">
                      {skill.name}
                    </div>
                    <div className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                      {skill.focus}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
