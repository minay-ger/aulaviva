import React, { useMemo, useState } from 'react';
import { Eye, EyeOff, Printer, RefreshCw } from 'lucide-react';
import type { Lang } from '../../data/catalog';

type Op = '+' | '-' | '×' | '÷' | 'mix';
type Level = 'easy' | 'medium' | 'hard';

interface Problem {
  a: number;
  b: number;
  op: '+' | '-' | '×' | '÷';
  answer: number;
}

function makeProblems(op: Op, level: Level, count: number, seed: number): Problem[] {
  let s = seed * 16807 + 137;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
  const int = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min;

  const ops: ('+' | '-' | '×' | '÷')[] = op === 'mix' ? ['+', '-', '×', '÷'] : [op];
  const maxAdd = level === 'easy' ? 12 : level === 'medium' ? 60 : 250;
  const maxMul = level === 'easy' ? 5 : level === 'medium' ? 10 : 12;

  return Array.from({ length: count }, () => {
    const chosen = ops[Math.floor(rand() * ops.length)];
    if (chosen === '+') {
      const a = int(1, maxAdd);
      const b = int(1, maxAdd);
      return { a, b, op: chosen, answer: a + b };
    }
    if (chosen === '-') {
      const a = int(2, maxAdd);
      const b = int(1, a);
      return { a, b, op: chosen, answer: a - b };
    }
    if (chosen === '×') {
      const a = int(2, maxMul);
      const b = int(2, level === 'easy' ? 9 : 12);
      return { a, b, op: chosen, answer: a * b };
    }
    const b = int(2, maxMul);
    const ans = int(2, level === 'easy' ? 8 : 12);
    return { a: b * ans, b, op: chosen, answer: ans };
  });
}

export const MathWorksheetTool: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [title, setTitle] = useState(
    lang === 'es' ? 'Práctica de cálculo mental' : lang === 'fr' ? 'Fiche de calcul' : 'Math Practice Sheet'
  );
  const [op, setOp] = useState<Op>('mix');
  const [level, setLevel] = useState<Level>('medium');
  const [count, setCount] = useState(16);
  const [vertical, setVertical] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);
  const [seed, setSeed] = useState(3);

  const problems = useMemo(() => makeProblems(op, level, count, seed), [op, level, count, seed]);

  return (
    <div className="grid gap-6 lg:grid-cols-[310px_minmax(0,1fr)]">
      <aside className="no-print flex flex-col gap-4 rounded-3xl border-[3px] border-[var(--edge)] bg-[var(--bg)] p-5">
        <div>
          <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            {lang === 'es' ? 'Título' : lang === 'fr' ? 'Titre' : 'Title'}
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-2xl border-2 border-[var(--line-2)] bg-[var(--card)] px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[var(--edge)]"
          />
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            {lang === 'es' ? 'Operación' : lang === 'fr' ? 'Opération' : 'Operation'}
          </span>
          <div className="grid grid-cols-5 gap-1.5">
            {(['+', '-', '×', '÷', 'mix'] as Op[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setOp(item)}
                className={`rounded-xl border-2 border-[var(--edge)] py-2 text-sm font-black transition cursor-pointer ${
                  op === item
                    ? 'bg-[#2F8CFF] text-white shadow-[0_2px_0_var(--edge)]'
                    : 'bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--hl)]'
                }`}
              >
                {item === 'mix' ? 'Mix' : item}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            {lang === 'es' ? 'Dificultad' : lang === 'fr' ? 'Niveau' : 'Difficulty'}
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                ['easy', lang === 'es' ? 'Fácil' : lang === 'fr' ? 'Facile' : 'Easy'],
                ['medium', lang === 'es' ? 'Medio' : lang === 'fr' ? 'Moyen' : 'Medium'],
                ['hard', lang === 'es' ? 'Reto' : lang === 'fr' ? 'Défi' : 'Hard'],
              ] as [Level, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setLevel(k)}
                className={`rounded-xl border-2 border-[var(--edge)] py-2 text-xs font-black transition cursor-pointer ${
                  level === k
                    ? 'bg-[var(--sun)] text-[#1B2447] shadow-[0_2px_0_var(--edge)]'
                    : 'bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--hl)]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex justify-between text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            <span>{lang === 'es' ? 'Ejercicios' : lang === 'fr' ? 'Exercices' : 'Problems'}</span>
            <span className="text-[var(--ink)]">{count}</span>
          </div>
          <input
            type="range"
            min={8}
            max={24}
            step={4}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full accent-[#2F8CFF]"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-bold">
          <input
            type="checkbox"
            checked={vertical}
            onChange={(e) => setVertical(e.target.checked)}
            className="h-4 w-4 accent-[#2F8CFF]"
          />
          {lang === 'es' ? 'Formato vertical (en columna)' : lang === 'fr' ? 'Format posé (vertical)' : 'Vertical column layout'}
        </label>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="btn-sticker bg-[var(--card)] px-3 py-2 text-xs text-[var(--ink)]"
          >
            <RefreshCw className="h-4 w-4" />
            {lang === 'es' ? 'Nuevas' : lang === 'fr' ? 'Nouvelles' : 'Shuffle'}
          </button>
          <button
            type="button"
            onClick={() => setShowAnswers((v) => !v)}
            className="btn-sticker bg-[var(--hl)] px-3 py-2 text-xs text-[#1B2447]"
          >
            {showAnswers ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {lang === 'es' ? 'Respuestas' : lang === 'fr' ? 'Corrigé' : 'Answers'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="btn-sticker bg-[#2F8CFF] px-4 py-3 text-sm text-white"
        >
          <Printer className="h-4 w-4" />
          {lang === 'es' ? 'Imprimir / Guardar PDF' : lang === 'fr' ? 'Imprimer / PDF' : 'Print / Save PDF'}
        </button>
      </aside>

      <div
        id="printable-sheet"
        className="rounded-3xl border-[3px] border-[var(--edge)] bg-white p-6 text-[#1B2447] shadow-[0_5px_0_var(--edge)]"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b-2 border-dashed border-[#1B2447]/25 pb-3">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl leading-tight">{title}</h3>
            <p className="text-xs font-bold text-[#4A5580]">
              AulaViva · {count}{' '}
              {lang === 'es' ? 'operaciones' : lang === 'fr' ? 'opérations' : 'problems'}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-bold text-[#4A5580]">
            <span>{lang === 'es' ? 'Nombre' : lang === 'fr' ? 'Nom' : 'Name'}: _______________</span>
            <span>{lang === 'es' ? 'Nota' : lang === 'fr' ? 'Score' : 'Score'}: ____ / {count}</span>
          </div>
        </div>

        <div
          className={`grid gap-4 ${
            vertical ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {problems.map((p, idx) =>
            vertical ? (
              <div
                key={idx}
                className="relative flex flex-col items-end rounded-2xl border-2 border-[#1B2447]/20 bg-[#FFFDF8] px-5 py-4 font-mono text-xl font-black text-[#1B2447]"
              >
                <span className="absolute left-3 top-2 font-sans text-[11px] font-black text-[#4A5580]">
                  {idx + 1}.
                </span>
                <span>{p.a}</span>
                <div className="flex w-full items-center justify-between border-b-[3px] border-[#1B2447] pb-1">
                  <span className="text-[#2F8CFF]">{p.op}</span>
                  <span>{p.b}</span>
                </div>
                <span
                  className={`mt-1.5 min-h-[1.6rem] text-lg ${
                    showAnswers ? 'text-[#0B7A53]' : 'text-transparent'
                  }`}
                >
                  {showAnswers ? p.answer : '0'}
                </span>
              </div>
            ) : (
              <div
                key={idx}
                className="flex items-center justify-between rounded-2xl border-2 border-[#1B2447]/20 bg-[#FFFDF8] px-4 py-3 font-mono text-lg font-black text-[#1B2447]"
              >
                <span className="flex items-center gap-2">
                  <span className="font-sans text-xs text-[#4A5580]">{idx + 1}.</span>
                  {p.a} <span className="text-[#2F8CFF]">{p.op}</span> {p.b} =
                </span>
                <span
                  className={`min-w-[3.2rem] border-b-2 border-[#1B2447]/40 text-center ${
                    showAnswers ? 'text-[#0B7A53]' : 'text-transparent'
                  }`}
                >
                  {showAnswers ? p.answer : '0'}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
