import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { SITE_CONFIG } from '../data/site';
import { RESEARCH_AREAS } from '../data/researchAreas';
import { RESEARCH_PROJECTS } from '../data/projects';
import { PUBLICATIONS } from '../data/publications';
import { TEAM_MEMBERS } from '../data/people';
import { NEWS_ITEMS } from '../data/news';
import { Publication } from '../data/types';
import { ResearchVisual } from '../components/ResearchVisual';
import { PublicationRow } from '../components/PublicationRow';

interface HomePageProps {
  onInspectPublication: (pub: Publication) => void;
}

const STATUS_BADGE_MAP: Record<string, string> = {
  Active: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  'Open-Source Tool & Dataset': 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/25',
  Collaborative: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25',
  Completed: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/25'
};

export function HomePage({ onInspectPublication }: HomePageProps) {
  const featuredProjects = RESEARCH_PROJECTS.filter((p) => p.featured);
  const recentPublications = PUBLICATIONS.slice(0, 4);
  const latestNews = NEWS_ITEMS.slice(0, 4);

  const labStats = [
    { label: 'Research Pillars', value: String(RESEARCH_AREAS.length).padStart(2, '0'), to: '/research' },
    { label: 'Active & Open Projects', value: String(RESEARCH_PROJECTS.length).padStart(2, '0'), to: '/projects' },
    { label: 'Publications Index', value: String(PUBLICATIONS.length).padStart(2, '0'), to: '/publications' },
    { label: 'Team Profiles', value: String(TEAM_MEMBERS.length).padStart(2, '0'), to: '/people' }
  ];

  return (
    <div>
      {/* 1. Modern AI Lab Hero */}
      <section className="relative overflow-hidden bg-[#060913] text-white border-b border-white/[0.08]">
        <div className="absolute inset-0">
          <img
            src={SITE_CONFIG.heroImage}
            alt="Abstract multimodal representation showing interconnected linguistic and visual manifolds"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#060913]/85 via-[#060913]/80 to-[#060913]"
          />
          <div
            aria-hidden="true"
            className="absolute -top-32 -left-24 w-[40rem] h-[40rem] rounded-full bg-blue-600/20 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="absolute top-12 right-0 w-[32rem] h-[32rem] rounded-full bg-cyan-500/15 blur-[120px]"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-14 sm:pt-28 sm:pb-16 lg:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-[0.16em] uppercase bg-white/[0.07] border border-white/[0.14] text-blue-200 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>{SITE_CONFIG.eyebrow}</span>
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight text-white leading-[1.08] text-balance">
              {SITE_CONFIG.heroHeadline}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {SITE_CONFIG.heroDescription}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/research"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white text-slate-950 hover:bg-blue-50 shadow-lg shadow-blue-950/30 transition-all whitespace-nowrap shrink-0"
              >
                <span>Explore Our Research</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/people"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white/[0.06] border border-white/[0.18] text-white hover:bg-white/[0.12] backdrop-blur-md transition-all whitespace-nowrap shrink-0"
              >
                <span>Meet Our Team</span>
              </Link>
            </div>
          </motion.div>

          {/* Lab Snapshot Bento Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {labStats.map((stat) => (
              <Link
                key={stat.label}
                to={stat.to}
                className="group rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] hover:border-white/[0.2] backdrop-blur-md p-4 sm:p-5 transition-all flex items-end justify-between"
              >
                <div>
                  <span className="font-editorial text-2xl sm:text-3xl font-semibold text-white tabular-nums block">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-xs font-medium text-slate-300 block">
                    {stat.label}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. Laboratory Mission & Pillars */}
      <section className="relative border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#080D1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.15em] bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300">
                Laboratory Mission
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-slate-950 dark:text-white leading-tight text-balance">
                {SITE_CONFIG.introHeading}
              </h2>
              <div className="space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {SITE_CONFIG.introParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 space-y-3">
                {SITE_CONFIG.introPillars.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="rounded-2xl bg-[#FBFBF9] dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] p-4 sm:p-5 flex items-start gap-4 hover:border-blue-500/40 transition-colors"
                  >
                    <span className="px-2.5 py-1 rounded-lg font-mono text-xs font-semibold bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 tabular-nums shrink-0">
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <figure className="rounded-3xl bg-[#FBFBF9] dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] p-3 sm:p-4 shadow-sm">
                <ResearchVisual
                  src={SITE_CONFIG.labEnvironmentImage}
                  alt="University AI research laboratory and seminar room with natural daylight"
                  aspectClass="aspect-[16/10]"
                />
                <figcaption className="mt-3 px-2 pb-1 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between gap-4">
                  <span>
                    Fig. 0 — Collaborative seminar &amp; computational research environment
                  </span>
                  <span className="font-mono text-[11px] shrink-0 text-slate-400 dark:text-slate-500">
                    {SITE_CONFIG.shortName}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Research Areas */}
      <section className="relative border-b border-slate-200/80 dark:border-white/[0.08] bg-[#FBFBF9] dark:bg-[#060913]">
        <div aria-hidden="true" className="absolute inset-0 bg-lab-dots opacity-50 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.15em] bg-blue-50 dark:bg-blue-500/10 border border-blue-200/70 dark:border-blue-400/20 text-blue-800 dark:text-blue-300">
                Research Directions
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-slate-950 dark:text-white">
                Core Research Areas
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/[0.1] text-slate-800 dark:text-slate-200 hover:border-blue-600 dark:hover:border-blue-400 transition-all whitespace-nowrap shrink-0"
            >
              <span>Explore full research agenda</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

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
                    aspectClass="aspect-[16/10]"
                    className="mb-5"
                  />
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300">
                      {area.index}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider">Pillar</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white leading-snug group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {area.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
                  <Link
                    to={`/research/${area.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 group-hover:gap-2.5 transition-all"
                  >
                    <span>Explore research area</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Research Projects */}
      <section className="border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#080D1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.15em] bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300">
                Selected Inquiries
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-slate-950 dark:text-white">
                Featured Research Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#FBFBF9] dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/[0.1] text-slate-800 dark:text-slate-200 hover:border-blue-600 dark:hover:border-blue-400 transition-all whitespace-nowrap shrink-0"
            >
              <span>All laboratory projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {featuredProjects.map((project) => {
              const linkedPubs = PUBLICATIONS.filter((p) => project.relatedPublicationIds.includes(p.id));
              const badgeStyle = STATUS_BADGE_MAP[project.status] ?? STATUS_BADGE_MAP.Completed;

              return (
                <article
                  key={project.id}
                  className="group rounded-2xl bg-[#FBFBF9] dark:bg-[#0D1424]/80 border border-slate-200/80 dark:border-white/[0.08] hover:border-blue-500/40 dark:hover:border-blue-400/35 p-6 sm:p-8 transition-all"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-3 space-y-2.5 text-xs">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[11px] font-medium border ${badgeStyle}`}>
                        {project.status}
                      </span>
                      <p className="font-medium text-slate-700 dark:text-slate-200">{project.domain}</p>
                      <p className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {project.timeframe}
                      </p>
                    </div>

                    <div className="lg:col-span-9 space-y-3">
                      <h3 className="text-xl font-semibold text-slate-950 dark:text-white leading-snug">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                        {project.abstract}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">Team:</span>
                        {project.teamMembers.map((member) => (
                          <span
                            key={member}
                            className="px-2.5 py-0.5 rounded-full bg-white dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300"
                          >
                            {member}
                          </span>
                        ))}
                        {linkedPubs.length > 0 && (
                          <span className="ml-1 font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            · {linkedPubs.length} linked {linkedPubs.length === 1 ? 'paper' : 'papers'} (
                            {linkedPubs.map((p) => p.year).join(', ')})
                          </span>
                        )}
                      </div>

                      <div className="pt-2">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 group-hover:gap-2.5 transition-all"
                        >
                          <span>View project dossier</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Recent Publications */}
      <section className="border-b border-slate-200/80 dark:border-white/[0.08] bg-[#FBFBF9] dark:bg-[#060913]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.15em] bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300">
                Scholarly Output
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-slate-950 dark:text-white">
                Recent Publications
              </h2>
            </div>
            <Link
              to="/publications"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/[0.1] text-slate-800 dark:text-slate-200 hover:border-blue-600 dark:hover:border-blue-400 transition-all whitespace-nowrap shrink-0"
            >
              <span>Search publication database</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#0D1424]/90 border border-slate-200/80 dark:border-white/[0.08] px-5 sm:px-8 py-3 shadow-xs">
            {recentPublications.map((pub) => (
              <PublicationRow key={pub.id} publication={pub} onInspect={onInspectPublication} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Latest News */}
      <section className="border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#080D1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.15em] bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300">
                Dispatches &amp; Events
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-slate-950 dark:text-white">
                Latest News &amp; Updates
              </h2>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#FBFBF9] dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/[0.1] text-slate-800 dark:text-slate-200 hover:border-blue-600 dark:hover:border-blue-400 transition-all whitespace-nowrap shrink-0"
            >
              <span>All news &amp; announcements</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {latestNews.map((item) => (
              <article
                key={item.id}
                className="group rounded-2xl bg-[#FBFBF9] dark:bg-[#0D1424]/80 border border-slate-200/80 dark:border-white/[0.08] hover:border-blue-500/40 dark:hover:border-blue-400/35 p-6 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <time
                      dateTime={item.isoDate}
                      className="px-2.5 py-0.5 rounded-full font-mono tabular-nums bg-white dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300"
                    >
                      {item.date}
                    </time>
                    <span className="px-2.5 py-0.5 rounded-full font-medium bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-lg font-semibold text-slate-950 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {item.linkPath && item.linkLabel && (
                  <div className="mt-5 pt-4 border-t border-slate-200/60 dark:border-white/[0.06]">
                    <Link
                      to={item.linkPath}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 group-hover:gap-2.5 transition-all"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Join the Laboratory CTA */}
      <section className="bg-[#FBFBF9] dark:bg-[#060913] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#081226] via-[#0B1D3A] to-[#0E294D] text-white p-8 sm:p-12 lg:p-14 border border-white/10 shadow-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-cyan-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.16em] bg-white/10 border border-white/15 text-blue-200">
                  Prospective Researchers
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white text-balance">
                  Collaborate and Conduct Research at CLMI Lab
                </h2>
                <p className="text-base text-slate-200/90 max-w-2xl leading-relaxed">
                  We welcome curious undergraduate, master’s, and doctoral students as well as visiting scholars
                  passionate about language understanding, multimodal learning, and trustworthy machine intelligence.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3.5">
                <Link
                  to="/join"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white text-slate-950 hover:bg-blue-50 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore Open Positions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-white/25 bg-white/[0.06] text-white hover:bg-white/[0.14] transition-all whitespace-nowrap shrink-0"
                >
                  <span>Contact the Lab</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
