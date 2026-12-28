import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import type { Lang } from '../../data/catalog';

type GuideType = 'montessori' | 'grid' | 'single';

const PHRASES: Record<Lang, string[]> = {
  es: ['a e i o u', 'Hola clase', 'Me gusta leer', 'Sol, luna y mar'],
  en: ['a e i o u', 'Hello class', 'I love reading', 'Sun, moon and sea'],
  fr: ['a e i o u', 'Bonjour la classe', 'J’aime lire', 'Soleil, lune et mer'],
};

export const HandwritingTool: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [text, setText] = useState(PHRASES[lang][1]);
  const [guide, setGuide] = useState<GuideType>('montessori');
  const [rows, setRows] = useState(5);
  const [fontSize, setFontSize] = useState(44);
  const [opacity, setOpacity] = useState(42);
  const [firstSolid, setFirstSolid] = useState(true);

  const lineHeight = fontSize * 1.9;
  const svgHeight = rows * lineHeight + 24;

  return (
    <div className="grid gap-6 lg:grid-cols-[310px_minmax(0,1fr)]">
      <aside className="no-print flex flex-col gap-4 rounded-3xl border-[3px] border-[var(--edge)] bg-[var(--bg)] p-5">
        <div>
          <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            {lang === 'es' ? 'Texto a repasar' : lang === 'fr' ? 'Texte à tracer' : 'Text to trace'}
          </label>
          <input
            type="text"
            value={text}
            maxLength={32}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-2xl border-2 border-[var(--line-2)] bg-[var(--card)] px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[var(--edge)]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PHRASES[lang].map((phrase) => (
            <button
              key={phrase}
              type="button"
              onClick={() => setText(phrase)}
              className="rounded-full border-2 border-[var(--edge)] bg-[var(--card)] px-3 py-1 text-xs font-extrabold hover:bg-[var(--hl)] cursor-pointer"
            >
              {phrase}
            </button>
          ))}
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            {lang === 'es' ? 'Tipo de pauta' : lang === 'fr' ? 'Type de réglure' : 'Guide style'}
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                ['montessori', 'Montessori'],
                ['grid', lang === 'es' ? 'Cuadrícula' : lang === 'fr' ? 'Quadrillé' : 'Grid'],
                ['single', lang === 'es' ? 'Línea' : lang === 'fr' ? 'Ligne' : 'Ruled'],
              ] as [GuideType, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setGuide(k)}
                className={`rounded-xl border-2 border-[var(--edge)] py-2 text-xs font-black transition cursor-pointer ${
                  guide === k
                    ? 'bg-[#FF8A1F] text-[#1B2447] shadow-[0_2px_0_var(--edge)]'
                    : 'bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--hl)]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            <span>{lang === 'es' ? 'Filas' : lang === 'fr' ? 'Lignes' : 'Rows'}</span>
            <span className="text-[var(--ink)]">{rows}</span>
          </div>
          <input type="range" min={3} max={8} value={rows} onChange={(e) => setRows(Number(e.target.value))} className="w-full accent-[#FF8A1F]" />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            <span>{lang === 'es' ? 'Tamaño de letra' : lang === 'fr' ? 'Taille' : 'Letter size'}</span>
            <span className="text-[var(--ink)]">{fontSize}px</span>
          </div>
          <input type="range" min={30} max={60} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-[#FF8A1F]" />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            <span>{lang === 'es' ? 'Opacidad del trazo' : lang === 'fr' ? 'Opacité' : 'Guide opacity'}</span>
            <span className="text-[var(--ink)]">{opacity}%</span>
          </div>
          <input type="range" min={18} max={80} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full accent-[#FF8A1F]" />
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-bold">
          <input
            type="checkbox"
            checked={firstSolid}
            onChange={(e) => setFirstSolid(e.target.checked)}
            className="h-4 w-4 accent-[#FF8A1F]"
          />
          {lang === 'es' ? 'Primera línea como modelo sólido' : lang === 'fr' ? 'Première ligne modèle' : 'First row as solid model'}
        </label>

        <button
          type="button"
          onClick={() => window.print()}
          className="btn-sticker bg-[#FF8A1F] px-4 py-3 text-sm text-[#1B2447]"
        >
          <Printer className="h-4 w-4" />
          {lang === 'es' ? 'Imprimir / Guardar PDF' : lang === 'fr' ? 'Imprimer / PDF' : 'Print / Save PDF'}
        </button>
      </aside>

      <div
        id="printable-sheet"
        className="rounded-3xl border-[3px] border-[var(--edge)] bg-white p-6 text-[#1B2447] shadow-[0_5px_0_var(--edge)]"
      >
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b-2 border-dashed border-[#1B2447]/25 pb-3">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl leading-tight">
              {lang === 'es' ? 'Ficha de caligrafía' : lang === 'fr' ? 'Fiche d’écriture' : 'Handwriting Practice'}
            </h3>
            <p className="text-xs font-bold text-[#4A5580]">AulaViva · {guide.toUpperCase()}</p>
          </div>
          <div className="flex gap-4 text-xs font-bold text-[#4A5580]">
            <span>{lang === 'es' ? 'Nombre' : lang === 'fr' ? 'Nom' : 'Name'}: _______________</span>
            <span>{lang === 'es' ? 'Fecha' : lang === 'fr' ? 'Date' : 'Date'}: ________</span>
          </div>
        </div>

        <svg
          viewBox={`0 0 720 ${svgHeight}`}
          className="w-full rounded-2xl border-2 border-[#1B2447]/15 bg-[#FFFDF8]"
          role="img"
          aria-label={text}
        >
          <defs>
            <pattern id="gridPattern" width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#93C5FD" strokeWidth="0.9" opacity="0.65" />
            </pattern>
          </defs>

          {guide === 'grid' && <rect x="0" y="0" width="720" height={svgHeight} fill="url(#gridPattern)" />}

          {Array.from({ length: rows }).map((_, i) => {
            const baseline = (i + 1) * lineHeight - fontSize * 0.42;
            const xHeight = baseline - fontSize * 0.52;
            const ascender = baseline - fontSize * 0.85;
            const descender = baseline + fontSize * 0.25;
            const isModel = firstSolid && i === 0;

            return (
              <g key={i}>
                {guide === 'montessori' && (
                  <>
                    <rect
                      x="20"
                      y={xHeight}
                      width="680"
                      height={baseline - xHeight}
                      fill="#DBEAFE"
                      opacity="0.45"
                    />
                    <line x1="20" y1={ascender} x2="700" y2={ascender} stroke="#93C5FD" strokeWidth="1.2" />
                    <line
                      x1="20"
                      y1={xHeight}
                      x2="700"
                      y2={xHeight}
                      stroke="#60A5FA"
                      strokeWidth="1.2"
                      strokeDasharray="6 4"
                    />
                    <line x1="20" y1={baseline} x2="700" y2={baseline} stroke="#2563EB" strokeWidth="1.8" />
                    <line x1="20" y1={descender} x2="700" y2={descender} stroke="#FCA5A5" strokeWidth="1.2" />
                  </>
                )}

                {guide === 'single' && (
                  <>
                    <line x1="20" y1={baseline} x2="700" y2={baseline} stroke="#2563EB" strokeWidth="1.8" />
                    <line
                      x1="20"
                      y1={xHeight}
                      x2="700"
                      y2={xHeight}
                      stroke="#94A3B8"
                      strokeWidth="1"
                      strokeDasharray="5 5"
                    />
                  </>
                )}

                {guide === 'grid' && (
                  <line x1="20" y1={baseline} x2="700" y2={baseline} stroke="#2563EB" strokeWidth="1.3" opacity="0.6" />
                )}

                <text
                  x="36"
                  y={baseline}
                  fontSize={fontSize}
                  fontFamily="Nunito, sans-serif"
                  fontWeight={isModel ? 800 : 700}
                  letterSpacing="2"
                  fill={isModel ? '#1B2447' : 'none'}
                  stroke={isModel ? 'none' : '#1B2447'}
                  strokeWidth={isModel ? 0 : 1.7}
                  strokeDasharray={isModel ? 'none' : '2.2 3.2'}
                  strokeLinecap="round"
                  opacity={isModel ? 0.92 : opacity / 100}
                >
                  {text || ' '}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
