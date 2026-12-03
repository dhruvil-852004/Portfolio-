import { CERTIFICATES, EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-white py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Professional Experience */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#2563EB]">
              Professional Journey
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950">
              Experience
            </h2>

            <div className="mt-8 divide-y divide-zinc-200 border-t border-zinc-200">
              {EXPERIENCES.map((exp) => (
                <article key={`${exp.company}-${exp.period}`} className="py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-zinc-950">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-zinc-700">
                    {exp.company} <span aria-hidden="true" className="mx-1.5 text-zinc-400">·</span> {exp.location}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-600">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Education, Certificates & Languages */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#2563EB]">
              Academic Foundation
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950">
              Education &amp; Credentials
            </h2>

            <div className="mt-8 divide-y divide-zinc-200 border-t border-zinc-200">
              {EDUCATION.map((edu) => (
                <div key={`${edu.degree}-${edu.period}`} className="py-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-base font-semibold text-zinc-950">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-600">
                    {edu.institution} <span aria-hidden="true" className="mx-1 text-zinc-400">·</span> {edu.location}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-6">
              <h3 className="font-display text-lg font-semibold text-zinc-950">
                Certifications
              </h3>
              <ul className="mt-3 space-y-2.5">
                {CERTIFICATES.map((cert) => (
                  <li key={cert.title} className="text-sm text-zinc-700">
                    <span className="font-medium text-zinc-950">{cert.title}</span>
                    <span className="block text-xs text-zinc-500">{cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-6 grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-xs font-semibold text-zinc-900">
                  Languages
                </h3>
                <p className="mt-1.5 text-sm text-zinc-600">
                  {PROFILE.languages.join(' · ')}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-zinc-900">
                  Interests
                </h3>
                <p className="mt-1.5 text-sm text-zinc-600">
                  {PROFILE.interests.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
