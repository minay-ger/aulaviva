import React, { useEffect, useState } from 'react';
import { Accessibility, Check, RotateCcw, X } from 'lucide-react';
import type { Lang } from '../data/catalog';

export interface A11yPrefs {
  scale: number;
  spacing: boolean;
  legible: boolean;
  contrast: boolean;
  reduced: boolean;
  ruler: boolean;
}

export const DEFAULT_A11Y: A11yPrefs = {
  scale: 1,
  spacing: false,
  legible: false,
  contrast: false,
  reduced: false,
  ruler: false,
};

export const ReadingRuler: React.FC<{ active: boolean }> = ({ active }) => {
  const [y, setY] = useState(260);

  useEffect(() => {
    if (!active) return;
    const onMove = (e: MouseEvent) => setY(e.clientY);
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [active]);

  if (!active) return null;

  return (
    <div
      className="no-print pointer-events-none fixed left-0 right-0 z-[90] border-y-2 border-[#FFC83D] bg-[#FFC83D]/18 shadow-[0_0_24px_rgba(255,200,61,0.22)]"
      style={{ top: y - 20, height: 40 }}
      aria-hidden="true"
    />
  );
};

export const AccessibilityDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  prefs: A11yPrefs;
  onChange: (next: A11yPrefs) => void;
  lang: Lang;
}> = ({ open, onClose, prefs, onChange, lang }) => {
  if (!open) return null;

  const toggles: { key: keyof Omit<A11yPrefs, 'scale'>; label: string; desc: string }[] = [
    {
      key: 'ruler',
      label: lang === 'es' ? 'Regla de lectura' : lang === 'fr' ? 'Règle de lecture' : 'Reading ruler',
      desc:
        lang === 'es'
          ? 'Franja guía que sigue suavemente el cursor.'
          : lang === 'fr'
          ? 'Bandeau lumineux qui suit le curseur.'
          : 'Highlighted horizontal strip that tracks your pointer.',
    },
    {
      key: 'spacing',
      label: lang === 'es' ? 'Espaciado amplio' : lang === 'fr' ? 'Espacement large' : 'Wide letter spacing',
      desc:
        lang === 'es'
          ? 'Más aire entre letras, palabras y líneas.'
          : lang === 'fr'
          ? 'Plus d’air entre les lettres et les lignes.'
          : 'Extra breathing room between letters and lines.',
    },
    {
      key: 'legible',
      label: lang === 'es' ? 'Tipografía de alta legibilidad' : lang === 'fr' ? 'Police haute lisibilité' : 'High-legibility font',
      desc:
        lang === 'es'
          ? 'Cambia a formas más abiertas para lectura fácil.'
          : lang === 'fr'
          ? 'Formes de lettres plus ouvertes.'
          : 'Switches to open sans-serif letterforms.',
    },
    {
      key: 'contrast',
      label: lang === 'es' ? 'Alto contraste' : lang === 'fr' ? 'Contraste élevé' : 'High contrast',
      desc:
        lang === 'es'
          ? 'Refuerza bordes y contraste de texto.'
          : lang === 'fr'
          ? 'Renforce le contraste texte et bordures.'
          : 'Boosts foreground-background contrast and borders.',
    },
    {
      key: 'reduced',
      label: lang === 'es' ? 'Reducir movimiento' : lang === 'fr' ? 'Réduire les animations' : 'Reduce motion',
      desc:
        lang === 'es'
          ? 'Desactiva animaciones y transiciones.'
          : lang === 'fr'
          ? 'Désactive les animations.'
          : 'Minimizes motion and transitions across the app.',
    },
  ];

  return (
    <div className="no-print fixed inset-0 z-[80] flex justify-end bg-[#0F1429]/50 backdrop-blur-[2px] animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'es' ? 'Ayudas de lectura' : 'Reading aids'}
        className="relative z-10 flex h-full w-full max-w-sm flex-col gap-5 overflow-y-auto border-l-[4px] border-[var(--edge)] bg-[var(--card)] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-[3px] border-[var(--edge)] bg-[var(--sun)] text-[#1B2447]">
              <Accessibility className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-2xl leading-none">
                {lang === 'es' ? 'Ayudas de lectura' : lang === 'fr' ? 'Aides de lecture' : 'Reading aids'}
              </h2>
              <p className="text-xs font-bold text-[var(--ink-soft)]">
                {lang === 'es' ? 'Guardadas automáticamente' : lang === 'fr' ? 'Enregistrées automatiquement' : 'Saved automatically'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--line-2)] hover:border-[var(--edge)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="rounded-2xl border-[3px] border-[var(--edge)] bg-[var(--bg)] p-4">
          <div className="mb-2 flex justify-between text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            <span>{lang === 'es' ? 'Tamaño de texto' : lang === 'fr' ? 'Taille du texte' : 'Text scale'}</span>
            <span className="text-[var(--ink)]">{Math.round(prefs.scale * 100)}%</span>
          </div>
          <input
            type="range"
            min={0.9}
            max={1.25}
            step={0.05}
            value={prefs.scale}
            onChange={(e) => onChange({ ...prefs, scale: Number(e.target.value) })}
            className="w-full accent-[#2F8CFF]"
          />
        </div>

        <div className="flex flex-col gap-2.5">
          {toggles.map((t) => {
            const active = prefs[t.key];
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => onChange({ ...prefs, [t.key]: !active })}
                aria-pressed={active}
                className={`flex items-start justify-between gap-3 rounded-2xl border-[3px] p-3.5 text-left transition cursor-pointer ${
                  active
                    ? 'border-[var(--edge)] bg-[var(--hl)] text-[#1B2447] shadow-[0_3px_0_var(--edge)]'
                    : 'border-[var(--line-2)] bg-[var(--card)] hover:border-[var(--edge)]'
                }`}
              >
                <div>
                  <div className="text-sm font-black">{t.label}</div>
                  <div className={`text-xs font-semibold ${active ? 'text-[#1B2447]/80' : 'text-[var(--ink-soft)]'}`}>
                    {t.desc}
                  </div>
                </div>
                <span
                  className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full border-2 border-[var(--edge)] ${
                    active ? 'bg-[#1FAF7A] text-white' : 'bg-[var(--bg)]'
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onChange(DEFAULT_A11Y)}
          className="btn-sticker mt-auto bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--ink)]"
        >
          <RotateCcw className="h-4 w-4" />
          {lang === 'es' ? 'Restablecer valores' : lang === 'fr' ? 'Réinitialiser' : 'Reset all'}
        </button>
      </aside>
    </div>
  );
};
