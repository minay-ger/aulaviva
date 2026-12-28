import React, { useEffect } from 'react';
import { ArrowRight, Clock, Lightbulb, X } from 'lucide-react';
import type { BuiltInId, Lang, ResourceArticle } from '../data/catalog';

interface ResourceModalProps {
  article: ResourceArticle | null;
  onClose: () => void;
  lang: Lang;
  onLaunchTool: (id: BuiltInId) => void;
}

export const ResourceModal: React.FC<ResourceModalProps> = ({
  article,
  onClose,
  lang,
  onLaunchTool,
}) => {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div className="no-print fixed inset-0 z-[75] flex items-center justify-center bg-[#0F1429]/60 p-3 backdrop-blur-[3px] animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <article
        role="dialog"
        aria-modal="true"
        className="animate-modal-pop relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border-[4px] border-[var(--edge)] bg-[var(--card)] shadow-[0_10px_0_var(--edge)]"
      >
        <div
          className="flex items-start justify-between gap-4 border-b-[3px] border-[var(--edge)] p-6 text-white"
          style={{ backgroundColor: article.color }}
        >
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-wider">
              <span className="rounded-full border-2 border-[var(--edge)] bg-white px-2.5 py-0.5 text-[#1B2447]">
                {article.category[lang]}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-black/20 px-2.5 py-0.5">
                <Clock className="h-3.5 w-3.5" /> {article.readTime}
              </span>
              <span className="opacity-90">{article.date[lang]}</span>
            </div>
            <h2 className="font-display text-2xl leading-tight sm:text-3xl stroke-sm">
              {article.title[lang]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 flex-none items-center justify-center rounded-full border-[3px] border-[var(--edge)] bg-white text-[#1B2447] hover:bg-[var(--hl)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col gap-5 p-6">
          <p className="text-base font-extrabold text-[var(--ink-soft)]">{article.excerpt[lang]}</p>

          {article.sections.map((sec, idx) => (
            <section key={idx} className="rounded-2xl border-2 border-[var(--line)] bg-[var(--bg)] p-4">
              <h3 className="font-display text-xl text-[var(--ink)]">{sec.heading[lang]}</h3>
              <p className="mt-1.5 text-sm font-bold leading-relaxed text-[var(--ink-soft)]">
                {sec.body[lang]}
              </p>
            </section>
          ))}

          <div className="flex gap-3 rounded-2xl border-[3px] border-[var(--edge)] bg-[var(--hl)] p-4 text-[#1B2447]">
            <Lightbulb className="mt-0.5 h-5 w-5 flex-none text-[#C2410C]" />
            <p className="text-sm font-extrabold">{article.promptTip[lang]}</p>
          </div>

          {article.relatedToolId && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => {
                  const id = article.relatedToolId!;
                  onClose();
                  onLaunchTool(id);
                }}
                className="btn-sticker px-6 py-3 text-sm text-white"
                style={{ backgroundColor: article.color }}
              >
                {lang === 'es'
                  ? 'Abrir herramienta relacionada'
                  : lang === 'fr'
                  ? 'Ouvrir l’outil associé'
                  : 'Launch related tool'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};
