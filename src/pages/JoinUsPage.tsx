import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { OPPORTUNITY_ROLES } from '../data/opportunities';
import { SITE_CONFIG } from '../data/site';
import { Link } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { ResearchVisual } from '../components/ResearchVisual';

export function JoinUsPage() {
  const [selectedRoleId, setSelectedRoleId] = useState(OPPORTUNITY_ROLES[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeRole =
    OPPORTUNITY_ROLES.find((r) => r.id === selectedRoleId) ?? OPPORTUNITY_ROLES[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('join@clmi-lab.org');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div>
      <PageHeader
        kicker="Research Opportunities"
        title="Join CLMI Lab"
        description="We recruit motivated students and researchers excited to investigate casual language, multimodal intelligence, retrieval grounding, and trustworthy AI in a collaborative academic setting."
      />

      {/* Research Environment */}
      <section className="border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#080D1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.15em] bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300">
                Research Environment
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-white">
                Mentorship, Open Science &amp; Shared Inquiry
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                CLMI Lab fosters a collegial, intellectually rigorous culture emphasizing first-principles thinking,
                open-source reproducibility, and close faculty-student mentorship. Researchers participate in weekly
                reading groups, cross-disciplinary project teams, and collaborative benchmark engineering.
              </p>
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-[#FBFBF9] dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] p-3.5">
                  <span className="block font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Seminar Cadence
                  </span>
                  <span className="mt-1 block font-medium text-slate-900 dark:text-slate-100">
                    {SITE_CONFIG.contact.seminarSchedule}
                  </span>
                </div>
                <div className="rounded-xl bg-[#FBFBF9] dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] p-3.5">
                  <span className="block font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Admissions Inquiries
                  </span>
                  <span className="mt-1 block font-medium text-slate-900 dark:text-slate-100">
                    {SITE_CONFIG.contact.admissionsEmail}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#FBFBF9] dark:bg-[#0D1424] border border-slate-200/80 dark:border-white/[0.08] p-3">
                <ResearchVisual
                  src={SITE_CONFIG.labEnvironmentImage}
                  alt="CLMI Lab collaborative research space and seminar room"
                  aspectClass="aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Role Tracks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="mb-8">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.15em] bg-blue-50 dark:bg-blue-500/10 border border-blue-200/70 dark:border-blue-400/20 text-blue-800 dark:text-blue-300">
            Available Tracks
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-white">
            Opportunities by Academic Stage
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Track Selector */}
          <div
            role="tablist"
            aria-label="Academic opportunity tracks"
            className="lg:col-span-4 flex flex-col gap-2"
          >
            {OPPORTUNITY_ROLES.map((role) => {
              const selected = role.id === activeRole.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedRoleId(role.id)}
                  className={`text-left px-5 py-4 rounded-2xl border transition-all ${
                    selected
                      ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950 shadow-sm'
                      : 'bg-white dark:bg-[#0D1424]/80 border-slate-200/80 dark:border-white/[0.08] hover:border-blue-500/40 text-slate-900 dark:text-slate-100'
                  }`}
                >
                  <span className="block text-sm font-semibold">{role.title}</span>
                  <span
                    className={`mt-1 block text-xs ${
                      selected
                        ? 'text-slate-300 dark:text-slate-600'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {role.level}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Track Details */}
          <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#0D1424]/90 border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="pb-5 border-b border-slate-200/80 dark:border-white/[0.08]">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300">
                {activeRole.level} · {activeRole.commitment}
              </span>
              <h3 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">
                {activeRole.title}
              </h3>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeRole.summary}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Expected Qualifications
              </h4>
              <ul className="mt-3.5 space-y-3">
                {activeRole.qualifications.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="px-2 py-0.5 rounded-md font-mono text-xs bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Application Instructions
              </h4>
              <ul className="mt-3.5 space-y-3">
                {activeRole.applicationSteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="font-mono text-xs text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                      →
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-slate-950 hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400 text-white transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Submit Research Inquiry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-white/25 transition-all"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied join@clmi-lab.org' : 'Copy Admissions Email'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
