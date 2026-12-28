import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Accessibility, ArrowRight, Moon, Search, Star, Sun, X } from 'lucide-react';
import { CATALOG_ITEMS, type CatalogItem, type Lang, RESOURCE_ARTICLES } from '../data/catalog';
import { ToolIcon } from './IconBadge';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onOpenItem: (item: CatalogItem) => void;
  onOpenArticle: (id: string) => void;
  onToggleTheme: () => void;
  onOpenA11y: () => void;
  onShowFavorites: () => void;
  theme: 'light' | 'dark';
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  lang,
  onOpenItem,
  onOpenArticle,
  onToggleTheme,
  onOpenA11y,
  onShowFavorites,
  theme,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATALOG_ITEMS.slice(0, 7);
    return CATALOG_ITEMS.filter((item) => {
      const hay = [
        item.title[lang],
        item.description[lang],
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, lang]);

  const matchedArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return RESOURCE_ARTICLES.filter(
      (a) => a.title[lang].toLowerCase().includes(q) || a.excerpt[lang].toLowerCase().includes(q)
    );
  }, [query, lang]);

  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-[85] flex items-start justify-center bg-[#0F1429]/55 px-4 pt-[10vh] backdrop-blur-[3px] animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        className="animate-modal-pop relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border-[4px] border-[var(--edge)] bg-[var(--card)] shadow-[0_10px_0_var(--edge)]"
      >
        <div className="flex items-center gap-3 border-b-[3px] border-[var(--line)] px-5 py-4">
          <Search className="h-5 w-5 text-[var(--ink-soft)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'es'
                ? 'Buscar herramienta, juego o guía…'
                : lang === 'fr'
                ? 'Chercher un outil, jeu ou guide…'
                : 'Search any tool, game or guide…'
            }
            className="flex-1 bg-transparent text-base font-extrabold outline-none placeholder:text-[var(--ink-soft)]"
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--line-2)] hover:border-[var(--edge)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          <div className="mb-1.5 px-3 text-[11px] font-black uppercase tracking-wider text-[var(--ink-soft)]">
            {lang === 'es' ? 'Herramientas y juegos' : lang === 'fr' ? 'Outils et jeux' : 'Tools & games'}
          </div>
          {results.length === 0 ? (
            <p className="px-3 py-4 text-sm font-bold text-[var(--ink-soft)]">
              {lang === 'es' ? 'Sin resultados para esa búsqueda.' : 'No matches found.'}
            </p>
          ) : (
            <div className="flex flex-col gap-1">
              {results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onOpenItem(item);
                    onClose();
                  }}
                  className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition hover:bg-[var(--hl)] hover:text-[#1B2447] cursor-pointer"
                >
                  <span
                    className="flex h-10 w-10 flex-none items-center justify-center rounded-xl border-2 border-[var(--edge)] text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    <ToolIcon icon={item.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-black">{item.title[lang]}</div>
                    <div className="truncate text-xs font-semibold opacity-75">{item.description[lang]}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 flex-none opacity-60" />
                </button>
              ))}
            </div>
          )}

          {matchedArticles.length > 0 && (
            <div className="mt-3 border-t-2 border-[var(--line)] pt-2">
              <div className="mb-1 px-3 text-[11px] font-black uppercase tracking-wider text-[var(--ink-soft)]">
                {lang === 'es' ? 'Guías' : lang === 'fr' ? 'Guides' : 'Guides'}
              </div>
              {matchedArticles.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => {
                    onOpenArticle(art.id);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left text-sm font-extrabold hover:bg-[var(--hl)] hover:text-[#1B2447] cursor-pointer"
                >
                  <span className="truncate">{art.title[lang]}</span>
                  <ArrowRight className="h-4 w-4 flex-none opacity-60" />
                </button>
              ))}
            </div>
          )}

          <div className="mt-3 border-t-2 border-[var(--line)] pt-2">
            <div className="mb-1 px-3 text-[11px] font-black uppercase tracking-wider text-[var(--ink-soft)]">
              {lang === 'es' ? 'Acciones rápidas' : lang === 'fr' ? 'Actions rapides' : 'Quick actions'}
            </div>
            <div className="grid gap-1 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => {
                  onToggleTheme();
                  onClose();
                }}
                className="flex items-center gap-2 rounded-xl border-2 border-[var(--line)] px-3 py-2 text-xs font-black hover:border-[var(--edge)] hover:bg-[var(--bg)] cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4 text-[#FFC83D]" /> : <Moon className="h-4 w-4 text-[#8A5CF6]" />}
                {theme === 'dark'
                  ? lang === 'es' ? 'Modo claro' : 'Light mode'
                  : lang === 'es' ? 'Modo oscuro' : 'Dark mode'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenA11y();
                  onClose();
                }}
                className="flex items-center gap-2 rounded-xl border-2 border-[var(--line)] px-3 py-2 text-xs font-black hover:border-[var(--edge)] hover:bg-[var(--bg)] cursor-pointer"
              >
                <Accessibility className="h-4 w-4 text-[#2F8CFF]" />
                {lang === 'es' ? 'Accesibilidad' : 'Reading aids'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onShowFavorites();
                  onClose();
                }}
                className="flex items-center gap-2 rounded-xl border-2 border-[var(--line)] px-3 py-2 text-xs font-black hover:border-[var(--edge)] hover:bg-[var(--bg)] cursor-pointer"
              >
                <Star className="h-4 w-4 text-[#FF8A1F]" />
                {lang === 'es' ? 'Ver Mi Aula' : 'View My Class'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
