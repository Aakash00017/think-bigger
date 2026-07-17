import { NAV_LINKS } from '../data/navLinks';
import { scrollToId } from '../lib/scrollTo';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-bold tracking-tight text-white">
              Think<span className="text-accent-blue">Bigger</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-slate-500">
              A cinematic tribute to ambition, engineering, and the future.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 sm:justify-end">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToId(link.href)}
                className="text-sm text-slate-400 transition-colors hover:text-accent-blue"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 text-center">
          <p className="mx-auto max-w-2xl text-xs leading-relaxed text-slate-500">
            This is an unofficial, fan-created website built purely to celebrate
            innovation and ambition. It is not affiliated with, endorsed by, or
            operated by Elon Musk, Tesla, SpaceX, Neuralink, The Boring Company,
            xAI, or any related entity. All company names and trademarks belong
            to their respective owners.
          </p>
          <p className="mt-4 text-xs text-slate-600">
            &copy; {new Date().getFullYear()} ThinkBigger — Fan Tribute. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
