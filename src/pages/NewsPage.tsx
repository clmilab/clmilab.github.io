import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { NEWS_ITEMS } from '../data/news';
import { NewsCategory } from '../data/types';
import { PageHeader } from '../components/PageHeader';

const NEWS_CATEGORIES: Array<NewsCategory | 'All'> = [
  'All',
  'Publications',
  'Conference Acceptances',
  'Research Awards',
  'Team',
  'Workshops & Seminars',
  'Collaborations',
  'Releases'
];

export function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | 'All'>('All');

  const filtered =
    selectedCategory === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="Dispatches & Milestones"
        title="News & Updates"
        description="Laboratory announcements covering manuscript acceptances, open-source releases, seminars, visiting collaborations, and new researchers joining CLMI Lab."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div
          role="tablist"
          aria-label="Filter news by category"
          className="flex flex-wrap items-center gap-2 pb-8 border-b border-slate-200/80 dark:border-white/[0.08]"
        >
          {NEWS_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-all whitespace-nowrap shrink-0 ${
                selectedCategory === category
                  ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950 shadow-xs'
                  : 'bg-white dark:bg-white/[0.04] border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-white/25'
              }`}
            >
              {category === 'All' ? 'All Updates' : category}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-4">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <article
                key={item.id}
                className="group rounded-2xl bg-white dark:bg-[#0D1424]/90 border border-slate-200/80 dark:border-white/[0.08] hover:border-blue-500/40 dark:hover:border-blue-400/35 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-start transition-all"
              >
                <div className="md:col-span-3 flex flex-wrap md:flex-col items-start gap-2 text-xs">
                  <time
                    dateTime={item.isoDate}
                    className="px-3 py-1 rounded-full font-mono tabular-nums font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200"
                  >
                    {item.date}
                  </time>
                  <span className="px-3 py-1 rounded-full font-medium bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300">
                    {item.category}
                  </span>
                </div>

                <div className="md:col-span-9 space-y-2.5">
                  <h2 className="text-lg font-semibold text-slate-950 dark:text-white leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                    {item.summary}
                  </p>
                  {item.linkPath && item.linkLabel && (
                    <div className="pt-2">
                      <Link
                        to={item.linkPath}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 group-hover:gap-2.5 transition-all"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-3xl bg-white dark:bg-[#0D1424]/90 border border-slate-200/80 dark:border-white/[0.08] p-12 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                No updates currently listed under {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-4 px-5 py-2.5 rounded-full text-xs font-semibold bg-slate-950 dark:bg-white text-white dark:text-slate-950"
              >
                Show all updates
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
