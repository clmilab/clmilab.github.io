import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { RESEARCH_AREAS } from '../data/researchAreas';
import { RESEARCH_PROJECTS } from '../data/projects';
import { PUBLICATIONS } from '../data/publications';
import { Publication } from '../data/types';
import { PageHeader } from '../components/PageHeader';
import { ResearchVisual } from '../components/ResearchVisual';
import { PublicationRow } from '../components/PublicationRow';

interface ResearchPageProps {
  slug?: string;
  onInspectPublication: (pub: Publication) => void;
}

export function ResearchPage({ slug, onInspectPublication }: ResearchPageProps) {
  if (slug) {
    const area = RESEARCH_AREAS.find((a) => a.slug === slug);
    if (!area) {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="rounded-3xl bg-white dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] p-10 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Research Area Not Found
            </span>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">
              The requested research direction could not be located.
            </h1>
            <Link
              to="/research"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-slate-950 dark:bg-white text-white dark:text-slate-950"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to all research areas</span>
            </Link>
          </div>
        </div>
      );
    }

    const relatedProjects = RESEARCH_PROJECTS.filter((p) => p.researchAreaSlug === area.slug);
    const relatedPubs = PUBLICATIONS.filter((p) => p.researchAreaSlug === area.slug);

    return (
      <div>
        <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#080D1B]">
          <div aria-hidden="true" className="absolute inset-0 bg-lab-dots opacity-60" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-72 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/20"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <Link
              to="/research"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Research Areas</span>
            </Link>

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.15em] bg-blue-50 dark:bg-blue-500/10 border border-blue-200/70 dark:border-blue-400/20 text-blue-800 dark:text-blue-300 tabular-nums">
                  Research Theme {area.index}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-950 dark:text-white leading-[1.12] text-balance">
                  {area.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  {area.overview}
                </p>
              </div>

              <div className="lg:col-span-5">
                <figure className="rounded-3xl bg-[#FBFBF9] dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] p-3">
                  <ResearchVisual
                    src={area.image}
                    alt={area.title}
                    motif={area.motif}
                    aspectClass="aspect-[4/3]"
                  />
                  <figcaption className="mt-3 px-2 pb-1 text-xs italic text-slate-500 dark:text-slate-400">
                    {area.figureCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200/80 dark:border-white/[0.08] bg-[#FBFBF9] dark:bg-[#060913]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8">
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
                  Core Research Questions
                </h2>
                <ul className="mt-5 space-y-4">
                  {area.keyQuestions.map((question, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      <span className="px-2 py-0.5 rounded-md font-mono text-xs bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8">
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
                  Methodological Foundations
                </h2>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {area.methodologies.map((method) => (
                    <span
                      key={method}
                      className="px-3.5 py-2 rounded-xl bg-[#FBFBF9] dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className="border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#080D1B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
                Associated Projects
              </h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedProjects.map((proj) => (
                  <article
                    key={proj.id}
                    className="group rounded-2xl border border-slate-200/80 dark:border-white/[0.08] p-6 bg-[#FBFBF9] dark:bg-[#0D1424] hover:border-blue-500/40 transition-all"
                  >
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {proj.status} · {proj.timeframe}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">
                      {proj.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {proj.abstract}
                    </p>
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 group-hover:gap-2.5 transition-all"
                    >
                      <span>Project dossier</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {relatedPubs.length > 0 && (
          <section className="bg-[#FBFBF9] dark:bg-[#060913]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white mb-6">
                Selected Publications in {area.shortTitle}
              </h2>
              <div className="rounded-3xl bg-white dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] px-5 sm:px-8 py-2">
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

  return (
    <div>
      <PageHeader
        kicker="Research Agenda"
        title="Research Areas"
        description="CLMI Lab investigates nine interconnected pillars spanning foundational machine learning, natural language pragmatics, multimodal perception, retrieval grounding, and trustworthy deployment."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESEARCH_AREAS.map((area) => (
            <article
              key={area.id}
              className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#0D1424]/90 border border-slate-200/80 dark:border-white/[0.08] p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-all"
            >
              <div>
                <ResearchVisual
                  src={area.image}
                  alt={area.title}
                  motif={area.motif}
                  aspectClass="aspect-[4/3]"
                  className="mb-5"
                />
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300">
                    {area.index}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider">Research Pillar</span>
                </div>
                <h2 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white leading-snug group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                  {area.title}
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {area.summary}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                  {area.methodologies.slice(0, 3).map((m) => (
                    <span
                      key={m}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100/80 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-2">
                <Link
                  to={`/research/${area.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 group-hover:gap-2.5 transition-all"
                >
                  <span>Explore area</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
