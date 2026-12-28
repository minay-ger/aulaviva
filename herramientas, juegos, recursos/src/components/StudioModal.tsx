import React, { useEffect } from 'react';
import { Star, X } from 'lucide-react';
import { CATALOG_ITEMS, type BuiltInId, type Lang } from '../data/catalog';
import { ToolIcon } from './IconBadge';
import { WordSearchTool } from './tools/WordSearchTool';
import { MathWorksheetTool } from './tools/MathWorksheetTool';
import { HandwritingTool } from './tools/HandwritingTool';
import { HanoiGame } from './tools/HanoiGame';
import { FastMathGame } from './tools/FastMathGame';
import { MemoryGame } from './tools/MemoryGame';
import { BalanceSimulation } from './tools/BalanceSimulation';

interface StudioModalProps {
  toolId: BuiltInId | null;
  onSelectTool: (id: BuiltInId) => void;
  onClose: () => void;
  lang: Lang;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export const StudioModal: React.FC<StudioModalProps> = ({
  toolId,
  onSelectTool,
  onClose,
  lang,
  favorites,
  onToggleFavorite,
}) => {
  const builtIns = CATALOG_ITEMS.filter((i): i is typeof i & { builtInId: BuiltInId } => Boolean(i.builtInId));
  const activeItem = builtIns.find((i) => i.builtInId === toolId);

  useEffect(() => {
    if (!toolId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [toolId, onClose]);

  if (!toolId || !activeItem) return null;

  const isFav = favorites.includes(activeItem.id);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F1429]/60 p-2 backdrop-blur-[3px] sm:p-5 animate-fade-in">
      <div className="no-print fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={activeItem.title[lang]}
        className="animate-modal-pop relative z-10 flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-[28px] border-[4px] border-[var(--edge)] bg-[var(--paper)] shadow-[0_10px_0_var(--edge)]"
      >
        {/* Top bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-[var(--edge)] bg-[var(--card)] px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl border-[3px] border-[var(--edge)] text-white shadow-[0_2px_0_var(--edge)]"
              style={{ backgroundColor: activeItem.color }}
            >
              <ToolIcon icon={activeItem.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate font-display text-2xl leading-tight sm:text-3xl">
                {activeItem.title[lang]}
              </h2>
              <p className="hidden truncate text-xs font-bold text-[var(--ink-soft)] sm:block">
                {activeItem.description[lang]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleFavorite(activeItem.id)}
              className={`btn-sticker h-10 px-3.5 text-xs ${
                isFav ? 'bg-[var(--sun)] text-[#1B2447]' : 'bg-[var(--bg)] text-[var(--ink)]'
              }`}
              aria-pressed={isFav}
            >
              <Star className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">
                {isFav
                  ? lang === 'es' ? 'Guardado' : lang === 'fr' ? 'Enregistré' : 'Saved'
                  : lang === 'es' ? 'Guardar' : lang === 'fr' ? 'Garder' : 'Save'}
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[var(--edge)] bg-[var(--card)] hover:bg-[var(--hl)] hover:text-[#1B2447] cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[2.8]" />
            </button>
          </div>
        </div>

        {/* Quick switcher strip */}
        <div className="no-print flex gap-2 overflow-x-auto border-b-2 border-[var(--line)] bg-[var(--bg)] px-5 py-2.5">
          {builtIns.map((item) => {
            const active = item.builtInId === toolId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTool(item.builtInId)}
                className={`inline-flex flex-none items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-black transition cursor-pointer ${
                  active
                    ? 'border-[var(--edge)] bg-[var(--card)] text-[var(--ink)] shadow-[0_2px_0_var(--edge)]'
                    : 'border-transparent text-[var(--ink-soft)] hover:border-[var(--line-2)] hover:text-[var(--ink)]'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-[var(--edge)]"
                  style={{ backgroundColor: item.color }}
                />
                {item.title[lang]}
              </button>
            );
          })}
        </div>

        {/* Workspace body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {toolId === 'word-search' && <WordSearchTool lang={lang} />}
          {toolId === 'math-worksheets' && <MathWorksheetTool lang={lang} />}
          {toolId === 'handwriting' && <HandwritingTool lang={lang} />}
          {toolId === 'hanoi' && <HanoiGame lang={lang} />}
          {toolId === 'fast-math' && <FastMathGame lang={lang} />}
          {toolId === 'memory' && <MemoryGame lang={lang} />}
          {toolId === 'balance' && <BalanceSimulation lang={lang} />}
        </div>
      </div>
    </div>
  );
};
