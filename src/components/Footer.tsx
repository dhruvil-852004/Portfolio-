import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-[#FAFAFA] py-10">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
        <div>
          <p className="font-display text-base font-semibold text-zinc-950">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Software Designer &amp; Graphic Designer <span aria-hidden="true" className="mx-1">·</span> {PROFILE.city}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600">
          <a href="#work" className="hover:text-zinc-950 transition-colors">
            Work
          </a>
          <a href="#process" className="hover:text-zinc-950 transition-colors">
            Process
          </a>
          <a href="#experience" className="hover:text-zinc-950 transition-colors">
            Experience
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.resumePdfPath}
            download="Dhruvil_Desai_Resume.pdf"
            className="hover:text-zinc-950 transition-colors"
          >
            Resume
          </a>
        </div>

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
