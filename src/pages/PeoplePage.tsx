import { useState } from 'react';
import { ExternalLink, Globe, GraduationCap } from 'lucide-react';
import { MEMBER_CATEGORIES, TEAM_MEMBERS } from '../data/people';
import { MemberCategory } from '../data/types';
import { PageHeader } from '../components/PageHeader';

export function PeoplePage() {
  const [selectedCategory, setSelectedCategory] = useState<MemberCategory | 'All'>('All');

  const visibleCategories =
    selectedCategory === 'All'
      ? MEMBER_CATEGORIES
      : MEMBER_CATEGORIES.filter((cat) => cat === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="Research Community"
        title="People"
        description="Faculty, postdoctoral fellows, graduate and undergraduate researchers, and alumni contributing to CLMI Lab. Profile entries below are clearly marked placeholders awaiting verified member biographies and photographs."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter team members by academic role"
          className="flex flex-wrap items-center gap-2 pb-8 border-b border-slate-200/80 dark:border-white/[0.08]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all whitespace-nowrap shrink-0 ${
              selectedCategory === 'All'
                ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950 shadow-xs'
                : 'bg-white dark:bg-white/[0.04] border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-white/25'
            }`}
          >
            <span>All Members</span>
            <span
              className={`font-mono text-[10px] px-1.5 rounded-full ${
                selectedCategory === 'All'
                  ? 'bg-white/20 dark:bg-slate-900/15'
                  : 'bg-slate-100 dark:bg-white/[0.07] text-slate-500 dark:text-slate-400'
              }`}
            >
              {TEAM_MEMBERS.length}
            </span>
          </button>

          {MEMBER_CATEGORIES.map((category) => {
            const count = TEAM_MEMBERS.filter((m) => m.category === category).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950 shadow-xs'
                    : 'bg-white dark:bg-white/[0.04] border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-white/25'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 rounded-full ${
                    selectedCategory === category
                      ? 'bg-white/20 dark:bg-slate-900/15'
                      : 'bg-slate-100 dark:bg-white/[0.07] text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Team Groups */}
        <div className="mt-12 space-y-14">
          {visibleCategories.map((category) => {
            const members = TEAM_MEMBERS.filter((m) => m.category === category);
            if (members.length === 0) return null;

            return (
              <div key={category}>
                <div className="flex items-baseline justify-between pb-4 border-b border-slate-200/80 dark:border-white/[0.08]">
                  <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
                    {category}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 tabular-nums">
                    {members.length} {members.length === 1 ? 'Profile' : 'Profiles'}
                  </span>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {members.map((member) => (
                    <article
                      key={member.id}
                      className="rounded-2xl bg-white dark:bg-[#0D1424]/90 border border-slate-200/80 dark:border-white/[0.08] hover:border-blue-500/40 dark:hover:border-blue-400/35 p-6 flex flex-col sm:flex-row gap-6 shadow-xs transition-all"
                    >
                      {/* Portrait Placeholder Frame */}
                      <div className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-2xl bg-gradient-to-br from-slate-100 via-blue-50/70 to-cyan-50/60 dark:from-slate-900 dark:via-blue-950/50 dark:to-cyan-950/30 border border-slate-200/80 dark:border-white/[0.1] flex flex-col items-center justify-center text-center p-2">
                        <span className="font-editorial text-2xl font-semibold text-blue-900 dark:text-blue-300">
                          {member.initials}
                        </span>
                        <span className="mt-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Photo Slot
                        </span>
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-950 dark:text-white leading-snug">
                            {member.name}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-blue-700 dark:text-blue-400">
                            {member.position}
                          </p>
                          {member.affiliationNote && (
                            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                              {member.affiliationNote}
                            </p>
                          )}

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {member.interests.map((interest) => (
                              <span
                                key={interest}
                                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100/90 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300"
                              >
                                {interest}
                              </span>
                            ))}
                          </div>

                          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {member.biography}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/[0.06] flex flex-wrap items-center gap-2 text-xs font-medium">
                          {member.links.googleScholar && (
                            <a
                              href={member.links.googleScholar}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/90 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:bg-slate-900 hover:text-white dark:hover:bg-blue-500 transition-colors"
                            >
                              <GraduationCap className="w-3.5 h-3.5" />
                              <span>Scholar</span>
                            </a>
                          )}
                          {member.links.orcid && (
                            <a
                              href={member.links.orcid}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/90 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:bg-slate-900 hover:text-white dark:hover:bg-blue-500 transition-colors"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>ORCID</span>
                            </a>
                          )}
                          {member.links.github && (
                            <a
                              href={member.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/90 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:bg-slate-900 hover:text-white dark:hover:bg-blue-500 transition-colors"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {member.links.website && (
                            <a
                              href={member.links.website}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/90 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 hover:bg-slate-900 hover:text-white dark:hover:bg-blue-500 transition-colors"
                            >
                              <Globe className="w-3.5 h-3.5" />
                              <span>Website</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
