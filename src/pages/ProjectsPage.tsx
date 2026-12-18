import { useState } from 'react';
import { ArrowRight, Code2, Database } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { RESEARCH_PROJECTS } from '../data/projects';
import { PUBLICATIONS } from '../data/publications';
import { ProjectStatus } from '../data/types';
import { PageHeader } from '../components/PageHeader';
import { ResearchVisual } from '../components/ResearchVisual';

const PROJECT_FILTERS: Array<ProjectStatus | 'All'> = [
  'All',
  'Active',
  'Completed',
  'Collaborative',
  'Open-Source Tool & Dataset'
];

const STATUS_BADGE_MAP: Record<string, string> = {
  Active: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  'Open-Source Tool & Dataset': 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/25',
  Collaborative: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25',
  Completed: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/25'
};

export function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectStatus | 'All'>('All');

  const filtered =
    filter === 'All'
      ? RESEARCH_PROJECTS
      : RESEARCH_PROJECTS.filter((project) => project.status === filter);

  return (
    <div>
      <PageHeader
        kicker="Research Portfolio"
        title="Projects & Open-Source Initiatives"
        description="Active investigations, completed research programs, collaborative working groups, and open-source software and benchmarks developed at CLMI Lab."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div
          role="tablist"
          aria-label="Filter projects by status"
          className="flex flex-wrap items-center gap-2 pb-8 border-b border-slate-200/80 dark:border-white/[0.08]"
        >
          {PROJECT_FILTERS.map((status) => {
            const count =
              status === 'All'
                ? RESEARCH_PROJECTS.length
                : RESEARCH_PROJECTS.filter((p) => p.status === status).length;
            return (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={filter === status}
                onClick={() => setFilter(status)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all whitespace-nowrap shrink-0 ${
                  filter === status
                    ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950 shadow-xs'
                    : 'bg-white dark:bg-white/[0.04] border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-white/25'
                }`}
              >
                <span>{status === 'All' ? 'All Projects' : status}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                    filter === status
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

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filtered.map((project) => {
            const linkedCount = PUBLICATIONS.filter((p) =>
              project.relatedPublicationIds.includes(p.id)
            ).length;
            const badgeStyle = STATUS_BADGE_MAP[project.status] ?? STATUS_BADGE_MAP.Completed;

            return (
              <article
                key={project.id}
                className="group rounded-2xl bg-white dark:bg-[#0D1424]/90 border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-blue-500/40 dark:hover:border-blue-400/35 transition-all"
              >
                <div>
                  <ResearchVisual
                    src={project.image}
                    alt={project.title}
                    aspectClass="aspect-[16/9]"
                    className="mb-6"
                  />

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium border ${badgeStyle}`}>
                      {project.status}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300 font-medium">{project.domain}</span>
                    <span className="font-mono tabular-nums text-slate-400 dark:text-slate-500">
                      · {project.timeframe}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white leading-snug">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.abstract}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-200 mr-1">Team:</span>
                    {project.teamMembers.map((member) => (
                      <span
                        key={member}
                        className="px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300"
                      >
                        {member}
                      </span>
                    ))}
                    {linkedCount > 0 && (
                      <span className="ml-1 font-mono tabular-nums">
                        · {linkedCount} linked {linkedCount === 1 ? 'paper' : 'papers'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 group-hover:gap-2.5 transition-all"
                  >
                    <span>View project details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center gap-2 text-xs font-medium">
                    {project.repositoryUrl && (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:bg-slate-900 hover:text-white dark:hover:bg-blue-500 transition-colors"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.datasetUrl && (
                      <a
                        href={project.datasetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:bg-slate-900 hover:text-white dark:hover:bg-blue-500 transition-colors"
                      >
                        <Database className="w-3.5 h-3.5" />
                        <span>Dataset</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
