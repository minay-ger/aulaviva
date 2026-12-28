import React, { useEffect, useState } from 'react';
import { RotateCcw, Sparkles, Undo2 } from 'lucide-react';
import type { Lang } from '../../data/catalog';

const DISK_COLORS = ['#FF4D5E', '#FF8A1F', '#FFC83D', '#1FAF7A', '#2F8CFF', '#8A5CF6'];

function initialPegs(n: number): number[][] {
  return [Array.from({ length: n }, (_, i) => n - i), [], []];
}

export const HanoiGame: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [diskCount, setDiskCount] = useState(4);
  const [pegs, setPegs] = useState<number[][]>(() => initialPegs(4));
  const [selectedPeg, setSelectedPeg] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [history, setHistory] = useState<number[][][]>([]);
  const [seconds, setSeconds] = useState(0);
  const [invalidPeg, setInvalidPeg] = useState<number | null>(null);

  const optimal = Math.pow(2, diskCount) - 1;
  const won = pegs[2].length === diskCount;

  useEffect(() => {
    if (moves === 0 || won) return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [moves, won]);

  const reset = (n = diskCount) => {
    setDiskCount(n);
    setPegs(initialPegs(n));
    setSelectedPeg(null);
    setMoves(0);
    setHistory([]);
    setSeconds(0);
    setInvalidPeg(null);
  };

  const handlePegClick = (index: number) => {
    if (won) return;
    if (selectedPeg === null) {
      if (pegs[index].length > 0) {
        setSelectedPeg(index);
      }
      return;
    }
    if (selectedPeg === index) {
      setSelectedPeg(null);
      return;
    }

    const from = pegs[selectedPeg];
    const to = pegs[index];
    const disk = from[from.length - 1];
    const topDest = to[to.length - 1];

    if (topDest !== undefined && topDest < disk) {
      setInvalidPeg(index);
      window.setTimeout(() => setInvalidPeg(null), 320);
      setSelectedPeg(null);
      return;
    }

    setHistory((h) => [...h, pegs.map((p) => [...p])]);
    setPegs((prev) => {
      const next = prev.map((p) => [...p]);
      next[selectedPeg].pop();
      next[index].push(disk);
      return next;
    });
    setMoves((m) => m + 1);
    setSelectedPeg(null);
  };

  const undo = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setPegs(last);
    setMoves((m) => Math.max(0, m - 1));
    setSelectedPeg(null);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[3px] border-[var(--edge)] bg-[var(--bg)] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            {lang === 'es' ? 'Discos' : lang === 'fr' ? 'Disques' : 'Disks'}:
          </span>
          {[3, 4, 5, 6].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => reset(n)}
              className={`h-8 w-8 rounded-full border-2 border-[var(--edge)] text-sm font-black transition cursor-pointer ${
                diskCount === n
                  ? 'bg-[#8A5CF6] text-white shadow-[0_2px_0_var(--edge)]'
                  : 'bg-[var(--card)] hover:bg-[var(--hl)]'
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-black">
          <span>
            {lang === 'es' ? 'Movimientos' : lang === 'fr' ? 'Coups' : 'Moves'}:{' '}
            <strong className="text-[#8A5CF6]">{moves}</strong>{' '}
            <span className="text-xs text-[var(--ink-soft)]">/ {optimal}</span>
          </span>
          <span>⏱ {formatTime(seconds)}</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={undo}
              disabled={history.length === 0}
              className="btn-sticker bg-[var(--card)] px-3 py-1.5 text-xs"
            >
              <Undo2 className="h-3.5 w-3.5" />
              {lang === 'es' ? 'Deshacer' : lang === 'fr' ? 'Annuler' : 'Undo'}
            </button>
            <button
              type="button"
              onClick={() => reset(diskCount)}
              className="btn-sticker bg-[var(--sun)] px-3 py-1.5 text-xs text-[#1B2447]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {lang === 'es' ? 'Reiniciar' : lang === 'fr' ? 'Rejouer' : 'Reset'}
            </button>
          </div>
        </div>
      </div>

      {won && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[3px] border-[#0B7A53] bg-[#D1FAE5] px-5 py-3 text-[#065F46]">
          <span className="flex items-center gap-2 font-black">
            <Sparkles className="h-5 w-5" />
            {moves === optimal
              ? lang === 'es'
                ? `¡Solución perfecta en ${moves} movimientos!`
                : lang === 'fr'
                ? `Solution parfaite en ${moves} coups !`
                : `Perfect optimal solve in ${moves} moves!`
              : lang === 'es'
              ? `¡Completado en ${moves} movimientos! (Óptimo: ${optimal})`
              : lang === 'fr'
              ? `Terminé en ${moves} coups ! (Optimal : ${optimal})`
              : `Completed in ${moves} moves! (Optimal: ${optimal})`}
          </span>
          <button
            type="button"
            onClick={() => reset(Math.min(6, diskCount + 1))}
            className="btn-sticker bg-[#1FAF7A] px-4 py-1.5 text-xs text-white"
          >
            {diskCount < 6
              ? lang === 'es'
                ? 'Probar con +1 disco'
                : lang === 'fr'
                ? 'Essayer +1 disque'
                : 'Try +1 disk'
              : lang === 'es'
              ? 'Jugar otra vez'
              : 'Play again'}
          </button>
        </div>
      )}

      {/* Board */}
      <div className="grid grid-cols-3 gap-3 rounded-3xl border-[3px] border-[var(--edge)] bg-[var(--card)] p-4 pt-8 shadow-[0_5px_0_var(--edge)] sm:gap-6 sm:p-8 sm:pt-12">
        {pegs.map((peg, pegIdx) => {
          const isSelected = selectedPeg === pegIdx;
          const isInvalid = invalidPeg === pegIdx;
          return (
            <button
              key={pegIdx}
              type="button"
              onClick={() => handlePegClick(pegIdx)}
              aria-label={`Tower ${pegIdx + 1}`}
              className={`group relative flex h-64 flex-col items-center justify-end rounded-2xl border-[3px] pb-3 pt-4 transition cursor-pointer sm:h-72 ${
                isSelected
                  ? 'border-[#8A5CF6] bg-[#8A5CF6]/10 shadow-[0_0_0_3px_#8A5CF644]'
                  : isInvalid
                  ? 'border-[#FF4D5E] bg-[#FF4D5E]/15'
                  : 'border-dashed border-[var(--line-2)] bg-[var(--bg)]/60 hover:border-[var(--edge)] hover:bg-[var(--hl)]/40'
              }`}
            >
              {/* Pole */}
              <div className="absolute bottom-3 left-1/2 h-[78%] w-3 -translate-x-1/2 rounded-t-full border-2 border-[var(--edge)] bg-[var(--card-2)]" />
              {/* Label */}
              <span className="absolute top-2.5 rounded-full border-2 border-[var(--edge)] bg-[var(--card)] px-2.5 py-0.5 text-[11px] font-black text-[var(--ink-soft)]">
                {pegIdx === 0 ? 'A' : pegIdx === 1 ? 'B' : 'C'}
              </span>
              {/* Disks stack */}
              <div className="relative z-10 flex w-full flex-col-reverse items-center gap-1 px-2">
                {peg.map((disk, dIdx) => {
                  const isTop = dIdx === peg.length - 1;
                  const lifted = isSelected && isTop;
                  const widthPct = 28 + (disk / diskCount) * 68;
                  return (
                    <div
                      key={disk}
                      style={{
                        width: `${widthPct}%`,
                        backgroundColor: DISK_COLORS[(disk - 1) % DISK_COLORS.length],
                        transform: lifted ? 'translateY(-18px) scale(1.04)' : undefined,
                      }}
                      className="flex h-8 items-center justify-center rounded-xl border-[3px] border-[var(--edge)] text-xs font-black text-white shadow-[0_3px_0_var(--edge)] transition-transform duration-150 sm:h-9"
                    >
                      {disk}
                    </div>
                  );
                })}
              </div>
              {/* Base */}
              <div className="relative z-10 mt-1 h-3 w-[90%] rounded-full border-2 border-[var(--edge)] bg-[var(--edge)]" />
            </button>
          );
        })}
      </div>

      <p className="text-center text-xs font-bold text-[var(--ink-soft)]">
        {lang === 'es'
          ? 'Mueve toda la torre desde A hasta C. Nunca coloques un disco grande encima de uno pequeño.'
          : lang === 'fr'
          ? 'Déplacez toute la tour de A vers C sans poser un grand disque sur un petit.'
          : 'Move the entire tower from A to C. Never place a larger disk on top of a smaller one.'}
      </p>
    </div>
  );
};
