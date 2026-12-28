import React, { useState } from 'react';
import { RotateCcw, Sparkles, Target } from 'lucide-react';
import type { Lang } from '../../data/catalog';

const WEIGHTS = [1, 2, 3, 5, 10];
const WEIGHT_COLORS: Record<number, string> = {
  1: '#2F8CFF',
  2: '#1FAF7A',
  3: '#8A5CF6',
  5: '#FF8A1F',
  10: '#FF4D5E',
};

export const BalanceSimulation: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [left, setLeft] = useState<number[]>([5, 3]);
  const [right, setRight] = useState<number[]>([2, 2]);
  const [challengeTarget, setChallengeTarget] = useState<number | null>(null);

  const sumL = left.reduce((a, b) => a + b, 0);
  const sumR = right.reduce((a, b) => a + b, 0);
  const diff = sumR - sumL;
  const angle = Math.max(-18, Math.min(18, diff * 2.2));
  const balanced = sumL === sumR && sumL > 0;
  const challengeSolved = challengeTarget !== null && sumL === challengeTarget && sumR === challengeTarget;

  const startChallenge = () => {
    const targets = [9, 11, 12, 14, 15, 16, 18, 20];
    const next = targets[Math.floor(Math.random() * targets.length)];
    setChallengeTarget(next);
    setLeft([next]);
    setRight([]);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[3px] border-[var(--edge)] bg-[var(--bg)] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={startChallenge}
            className="btn-sticker bg-[#14A3B8] px-4 py-1.5 text-xs text-white"
          >
            <Target className="h-4 w-4" />
            {lang === 'es' ? 'Nuevo reto' : lang === 'fr' ? 'Nouveau défi' : 'New challenge'}
          </button>
          <button
            type="button"
            onClick={() => {
              setChallengeTarget(null);
              setLeft([]);
              setRight([]);
            }}
            className="btn-sticker bg-[var(--card)] px-4 py-1.5 text-xs text-[var(--ink)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {lang === 'es' ? 'Vaciar' : lang === 'fr' ? 'Vider' : 'Clear'}
          </button>
        </div>

        <div className="flex items-center gap-2 rounded-full border-2 border-[var(--edge)] bg-[var(--card)] px-4 py-1 font-display text-xl">
          <span className="text-[#2F8CFF]">{sumL}</span>
          <span className={balanced ? 'text-[#1FAF7A]' : 'text-[#FF4D5E]'}>
            {sumL === sumR ? '=' : sumL > sumR ? '>' : '<'}
          </span>
          <span className="text-[#FF8A1F]">{sumR}</span>
        </div>
      </div>

      {challengeTarget !== null && (
        <div
          className={`flex items-center justify-center gap-2 rounded-2xl border-[3px] px-4 py-2.5 text-sm font-black ${
            challengeSolved
              ? 'border-[#0B7A53] bg-[#D1FAE5] text-[#065F46]'
              : 'border-[#14A3B8] bg-[#CFFAFE] text-[#155E75]'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          {challengeSolved
            ? lang === 'es'
              ? `¡Equilibrio perfecto en ${challengeTarget}!`
              : lang === 'fr'
              ? `Équilibre parfait à ${challengeTarget} !`
              : `Perfectly balanced at ${challengeTarget}!`
            : lang === 'es'
            ? `Reto: Equilibra el lado derecho hasta sumar ${challengeTarget} usando varias pesas.`
            : lang === 'fr'
            ? `Défi : équilibrez à droite pour obtenir ${challengeTarget}.`
            : `Challenge: Balance the right side to equal ${challengeTarget} using smaller weights.`}
        </div>
      )}

      {/* Visual Balance Beam */}
      <div className="relative flex min-h-[260px] flex-col items-center justify-end overflow-hidden rounded-3xl border-[3px] border-[var(--edge)] bg-gradient-to-b from-[#EAF6FF] to-[#FFFDF8] px-4 pb-6 pt-12 text-[#1B2447] shadow-[0_5px_0_var(--edge)] dark:from-[#1A284A] dark:to-[#171E38]">
        {/* Beam assembly */}
        <div
          className="relative z-10 flex w-full max-w-2xl items-end justify-between transition-transform duration-500 ease-out"
          style={{ transform: `rotate(${angle}deg)` }}
        >
          {/* Left Pan */}
          <div
            className="flex w-[38%] flex-col items-center"
            style={{ transform: `rotate(${-angle}deg)`, transition: 'transform 0.5s ease-out' }}
          >
            <div className="flex min-h-[76px] w-full flex-wrap-reverse content-start justify-center gap-1.5 pb-1">
              {left.map((w, idx) => (
                <button
                  key={`${w}-${idx}`}
                  type="button"
                  title="Click to remove"
                  onClick={() => setLeft((prev) => prev.filter((_, i) => i !== idx))}
                  style={{ backgroundColor: WEIGHT_COLORS[w] || '#14A3B8' }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border-[3px] border-[#1B2447] text-sm font-black text-white shadow-[0_2px_0_#1B2447] transition hover:scale-95 cursor-pointer"
                >
                  {w}
                </button>
              ))}
            </div>
            <div className="h-4 w-full rounded-b-2xl rounded-t-md border-[3px] border-[#1B2447] bg-[#2F8CFF]" />
            <div className="h-7 w-1.5 bg-[#1B2447]" />
          </div>

          {/* Right Pan */}
          <div
            className="flex w-[38%] flex-col items-center"
            style={{ transform: `rotate(${-angle}deg)`, transition: 'transform 0.5s ease-out' }}
          >
            <div className="flex min-h-[76px] w-full flex-wrap-reverse content-start justify-center gap-1.5 pb-1">
              {right.map((w, idx) => (
                <button
                  key={`${w}-${idx}`}
                  type="button"
                  title="Click to remove"
                  onClick={() => setRight((prev) => prev.filter((_, i) => i !== idx))}
                  style={{ backgroundColor: WEIGHT_COLORS[w] || '#FF8A1F' }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border-[3px] border-[#1B2447] text-sm font-black text-white shadow-[0_2px_0_#1B2447] transition hover:scale-95 cursor-pointer"
                >
                  {w}
                </button>
              ))}
            </div>
            <div className="h-4 w-full rounded-b-2xl rounded-t-md border-[3px] border-[#1B2447] bg-[#FF8A1F]" />
            <div className="h-7 w-1.5 bg-[#1B2447]" />
          </div>

          {/* Bar */}
          <div className="pointer-events-none absolute bottom-0 left-[12%] right-[12%] h-4 rounded-full border-[3px] border-[#1B2447] bg-[#FFC83D] shadow-[0_3px_0_#1B2447]" />
          <div
            className={`pointer-events-none absolute -bottom-2 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full border-[3px] border-[#1B2447] transition-colors ${
              balanced ? 'bg-[#1FAF7A]' : 'bg-white'
            }`}
          />
        </div>

        {/* Fulcrum Triangle */}
        <div
          className="h-0 w-0 border-b-[52px] border-l-[38px] border-r-[38px] border-b-[#1B2447] border-l-transparent border-r-transparent dark:border-b-[#3A4780]"
          aria-hidden="true"
        />
        <div className="h-3 w-48 rounded-full border-[3px] border-[#1B2447] bg-[#FFC83D]" />
      </div>

      {/* Add Weight Controls */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border-[3px] border-[#2F8CFF] bg-[var(--card)] p-4">
          <div className="mb-2 text-xs font-black uppercase tracking-wider text-[#2F8CFF]">
            {lang === 'es' ? 'Añadir a la izquierda' : lang === 'fr' ? 'Ajouter à gauche' : 'Add to left pan'}
          </div>
          <div className="flex flex-wrap gap-2">
            {WEIGHTS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setLeft((prev) => (prev.length < 10 ? [...prev, w] : prev))}
                style={{ backgroundColor: WEIGHT_COLORS[w] }}
                className="btn-sticker h-11 w-11 rounded-xl text-base text-white"
              >
                +{w}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border-[3px] border-[#FF8A1F] bg-[var(--card)] p-4">
          <div className="mb-2 text-xs font-black uppercase tracking-wider text-[#FF8A1F]">
            {lang === 'es' ? 'Añadir a la derecha' : lang === 'fr' ? 'Ajouter à droite' : 'Add to right pan'}
          </div>
          <div className="flex flex-wrap gap-2">
            {WEIGHTS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setRight((prev) => (prev.length < 10 ? [...prev, w] : prev))}
                style={{ backgroundColor: WEIGHT_COLORS[w] }}
                className="btn-sticker h-11 w-11 rounded-xl text-base text-white"
              >
                +{w}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="text-center text-xs font-bold text-[var(--ink-soft)]">
        {lang === 'es'
          ? 'Toca cualquier pesa sobre los platillos para quitarla.'
          : lang === 'fr'
          ? 'Touchez un poids sur le plateau pour le retirer.'
          : 'Click any weight sitting on the pans to remove it.'}
      </p>
    </div>
  );
};
