import { Code2, ExternalLink, FileText, Quote } from 'lucide-react';
import { Publication } from '../data/types';

interface PublicationRowProps {
  publication: Publication;
  onInspect: (pub: Publication) => void;
}

export function PublicationRow({ publication, onInspect }: PublicationRowProps) {
  return (
    <article className="group py-6 px-4 sm:px-6 -mx-2 sm:-mx-4 rounded-2xl hover:bg-slate-50/90 dark:hover:bg-white/[0.03] transition-colors border-b border-slate-200/70 dark:border-white/[0.06] last:border-b-0">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-0.5 rounded-full font-mono tabular-nums font-semibold bg-slate-900 text-white dark:bg-blue-500/20 dark:text-blue-300 dark:border dark:border-blue-400/25">
              {publication.year}
            </span>
            <span className="px-2.5 py-0.5 rounded-full font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300">
              {publication.publicationType}
            </span>
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {publication.researchArea}
            </span>
            {publication.isPlaceholderRecord && (
              <span className="px-2 py-0.5 rounded-full font-mono text-[11px] bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-400/20">
                Sample Entry
              </span>
            )}
          </div>

          <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-50 leading-snug">
            <button
              type="button"
              onClick={() => onInspect(publication)}
              className="text-left hover:text-blue-700 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:underline"
            >
              {publication.title}
            </button>
          </h3>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {publication.authors.join(', ')}
          </p>

          <p className="mt-1 text-sm italic text-slate-500 dark:text-slate-400">
            {publication.venue}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 pt-1">
          <button
            type="button"
            onClick={() => onInspect(publication)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-all whitespace-nowrap shrink-0"
          >
            <Quote className="w-3.5 h-3.5" />
            <span>Abstract &amp; BibTeX</span>
          </button>

          <button
            type="button"
            onClick={() => onInspect(publication)}
            title={`DOI: ${publication.doi}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-slate-900 dark:hover:border-white/30 transition-all whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>DOI</span>
          </button>

          <button
            type="button"
            onClick={() => onInspect(publication)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:border-slate-900 dark:hover:border-white/30 transition-all whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>PDF</span>
          </button>

          {publication.codeUrl && (
            <a
              href={publication.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-slate-900 dark:bg-white/15 text-white hover:bg-blue-700 dark:hover:bg-blue-500 transition-all whitespace-nowrap shrink-0"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Code</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
