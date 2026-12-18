import { ArrowLeft, Code2, Database } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { RESEARCH_PROJECTS } from '../data/projects';
import { PUBLICATIONS } from '../data/publications';
import { Publication } from '../data/types';
import { ResearchVisual } from '../components/ResearchVisual';
import { PublicationRow } from '../components/PublicationRow';

interface ProjectDetailPageProps {
  slug: string;
  onInspectPublication: (pub: Publication) => void;
}

export function ProjectDetailPage({ slug, onInspectPublication }: ProjectDetailPageProps) {
  const project = RESEARCH_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-3xl bg-white dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] p-10 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Project Not Found
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">
            The requested project dossier could not be found.
          </h1>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-slate-950 dark:bg-white text-white dark:text-slate-950"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all projects</span>
          </Link>
        </div>
      </div>
    );
  }

  const relatedPubs = PUBLICATIONS.filter((p) => project.relatedPublicationIds.includes(p.id));

  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#080D1B]">
        <div aria-hidden="true" className="absolute inset-0 bg-lab-dots opacity-60" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Laboratory Projects</span>
          </Link>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200/70 dark:border-blue-400/20 text-blue-800 dark:text-blue-300 uppercase tracking-wider">
                  {project.status}
                </span>
                <span className="text-slate-600 dark:text-slate-300">{project.domain}</span>
                <span className="text-slate-400 dark:text-slate-500 tabular-nums">· {project.timeframe}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold text-slate-950 dark:text-white leading-tight text-balance">
                {project.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.abstract}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-slate-950 hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400 text-white transition-all"
                  >
                    <Code2 className="w-4 h-4" />
                    <span>Code Repository</span>
                  </a>
                )}
                {project.datasetUrl && (
                  <a
                    href={project.datasetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/[0.1] text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-white/30 transition-all"
                  >
                    <Database className="w-4 h-4" />
                    <span>Dataset &amp; Artifacts</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#FBFBF9] dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] p-3 sm:p-4 space-y-4">
                <ResearchVisual
                  src={project.image}
                  alt={project.title}
                  aspectClass="aspect-[4/3]"
                />
                <div className="px-2 pb-1 text-xs space-y-2.5">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500 dark:text-slate-400">Research Area</span>
                    <Link
                      to={`/research/${project.researchAreaSlug}`}
                      className="font-semibold text-blue-700 dark:text-blue-400 hover:underline text-right"
                    >
                      {project.domain}
                    </Link>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-slate-200/70 dark:border-white/[0.06] pt-2.5">
                    <span className="text-slate-500 dark:text-slate-400">Contributors</span>
                    <span className="text-slate-800 dark:text-slate-200 text-right">
                      {project.teamMembers.join(', ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200/80 dark:border-white/[0.08] bg-[#FBFBF9] dark:bg-[#060913]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
                Research Methodology
              </h2>
              <ul className="mt-5 space-y-4">
                {project.methodology.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="px-2 py-0.5 rounded-md font-mono text-xs bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
                Research Deliverables &amp; Outcomes
              </h2>
              <ul className="mt-5 space-y-3">
                {project.expectedOutcomes.map((outcome, idx) => (
                  <li
                    key={idx}
                    className="py-3 border-b border-slate-100 dark:border-white/[0.06] last:border-b-0 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {relatedPubs.length > 0 && (
        <section className="bg-white dark:bg-[#080D1B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white mb-6">
              Associated Publications
            </h2>
            <div className="rounded-3xl bg-[#FBFBF9] dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] px-5 sm:px-8 py-2">
              {relatedPubs.map((pub) => (
                <PublicationRow key={pub.id} publication={pub} onInspect={onInspectPublication} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
