interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
}

export function PageHeader({ kicker, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#080D1B]">
      {/* Subtle AI lab dot matrix & ambient gradient */}
      <div aria-hidden="true" className="absolute inset-0 bg-lab-dots opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-[36rem] h-72 rounded-full bg-gradient-to-br from-blue-500/12 via-cyan-400/10 to-transparent blur-3xl dark:from-blue-500/20 dark:via-cyan-500/10"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] bg-blue-50/90 dark:bg-blue-500/10 border border-blue-200/70 dark:border-blue-400/20 text-blue-800 dark:text-blue-300">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
          {kicker}
        </span>

        <h1 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight text-slate-950 dark:text-white max-w-4xl leading-[1.12] text-balance">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
