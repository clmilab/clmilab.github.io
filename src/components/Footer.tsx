import { ArrowUpRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { RESEARCH_AREAS } from '../data/researchAreas';
import { SITE_CONFIG } from '../data/site';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#050811] text-slate-600 dark:text-slate-400">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-48 rounded-full bg-gradient-to-r from-blue-500/10 via-cyan-400/10 to-indigo-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200/80 dark:border-white/[0.08]">
          {/* Branding & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 dark:from-blue-500 dark:via-blue-600 dark:to-cyan-500 flex items-center justify-center text-white shrink-0">
                <svg viewBox="0 0 32 32" className="w-4.5 h-4.5" fill="none" aria-hidden="true">
                  <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                  <circle cx="22" cy="22" r="3" stroke="currentColor" strokeWidth="2" />
                  <path d="M12.5 12.5 L19.5 19.5 M20.5 11.5 L11.5 20.5" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>
              <span className="font-editorial text-lg font-semibold text-slate-900 dark:text-white">
                {SITE_CONFIG.shortName}
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {SITE_CONFIG.fullName}
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-sm">
              Advancing foundational and applied research in natural language processing, multimodal intelligence,
              computer vision, and trustworthy AI systems.
            </p>
            <div className="pt-1 text-xs text-slate-500 dark:text-slate-500 leading-relaxed max-w-sm">
              <p>{SITE_CONFIG.affiliation.department}</p>
              <p>{SITE_CONFIG.affiliation.university}</p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Laboratory
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Research Areas', to: '/research' },
                { label: 'Publications', to: '/publications' },
                { label: 'People', to: '/people' },
                { label: 'Projects', to: '/projects' },
                { label: 'News & Updates', to: '/news' },
                { label: 'Join Us', to: '/join' }
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Research Areas */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Research Themes
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {RESEARCH_AREAS.slice(0, 6).map((area) => (
                <li key={area.id}>
                  <Link
                    to={`/research/${area.slug}`}
                    className="hover:text-slate-950 dark:hover:text-white transition-colors"
                  >
                    {area.shortTitle}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/research"
                  className="inline-flex items-center gap-1 text-blue-700 dark:text-blue-400 font-medium hover:underline"
                >
                  <span>All {RESEARCH_AREAS.length} research areas</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Academic Profiles */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Contact &amp; Profiles
            </h3>
            <div className="text-sm space-y-1.5">
              <p>{SITE_CONFIG.affiliation.building}</p>
              <p>{SITE_CONFIG.affiliation.cityRegion}</p>
              <p className="pt-1">
                <Link
                  to="/contact"
                  className="text-blue-700 dark:text-blue-400 font-medium hover:underline"
                >
                  {SITE_CONFIG.contact.generalEmail}
                </Link>
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              {SITE_CONFIG.socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100/90 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-white/25 hover:text-slate-950 dark:hover:text-white transition-all"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.fullName} ({SITE_CONFIG.shortName}). All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right">{SITE_CONFIG.placeholderNotice}</p>
        </div>
      </div>
    </footer>
  );
}
