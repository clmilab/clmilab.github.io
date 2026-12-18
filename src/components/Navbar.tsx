import { useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Research', to: '/research' },
  { label: 'Publications', to: '/publications' },
  { label: 'People', to: '/people' },
  { label: 'Projects', to: '/projects' },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' }
];

export function Navbar() {
  const { path } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FBFBF9]/80 dark:bg-[#060913]/80 backdrop-blur-xl border-b border-slate-200/70 dark:border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand mark & laboratory name */}
        <Link
          to="/"
          aria-label="CLMI Lab — Casual Language and Multimodal Intelligence Lab"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 rounded-lg"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 dark:from-blue-500 dark:via-blue-600 dark:to-cyan-500 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <svg viewBox="0 0 32 32" className="w-4.5 h-4.5" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
              <circle cx="22" cy="22" r="3" stroke="currentColor" strokeWidth="2" />
              <circle cx="22" cy="10" r="2" fill="currentColor" />
              <circle cx="10" cy="22" r="2" fill="currentColor" />
              <path d="M12.5 12.5 L19.5 19.5 M20.5 11.5 L11.5 20.5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-editorial text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
              CLMI Lab
            </span>
            <span className="hidden xl:inline text-[11px] font-medium text-slate-500 dark:text-slate-400 border-l border-slate-200 dark:border-white/10 pl-2.5">
              Casual Language &amp; Multimodal Intelligence
            </span>
          </div>
        </Link>

        {/* Pill-grouped navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/[0.07]"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white dark:bg-white/12 text-slate-950 dark:text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Theme toggle & Join Us primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="p-2 rounded-full text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white bg-slate-100/80 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20 transition-all"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/join"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-slate-950 hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400 dark:hover:text-slate-950 text-white shadow-xs transition-all whitespace-nowrap shrink-0"
          >
            <span>Join Us</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-full text-slate-700 dark:text-slate-200 bg-slate-100/80 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.08]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200/80 dark:border-white/[0.08] bg-[#FBFBF9]/95 dark:bg-[#060913]/95 backdrop-blur-xl px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {[...NAV_LINKS, { label: 'Join Us', to: '/join' }].map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-white/12 dark:text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
