import React, { useMemo, useState } from 'react';
import { Check, Eye, EyeOff, Printer, RefreshCw, Sparkles } from 'lucide-react';
import type { Lang } from '../../data/catalog';

interface PlacedWord {
  word: string;
  cells: string[]; // "r,c"
}

interface GeneratedGrid {
  grid: string[][];
  placed: PlacedWord[];
  answerSet: Set<string>;
}

const PRESETS: Record<Lang, { label: string; words: string[] }[]> = {
  es: [
    { label: 'Animales', words: ['DELFIN', 'JIRAFA', 'TORTUGA', 'AGUILA', 'LOBO', 'KOALA', 'TIGRE', 'CEBRA'] },
    { label: 'Espacio', words: ['PLANETA', 'COMETA', 'ORBITA', 'SATURNO', 'LUNA', 'GALAXIA', 'SOL', 'ESTRELLA'] },
    { label: 'Escuela', words: ['PIZARRA', 'CUADERNO', 'LAPIZ', 'MAPA', 'LIBRO', 'REGLA', 'CLASE', 'AULA'] },
  ],
  en: [
    { label: 'Animals', words: ['DOLPHIN', 'GIRAFFE', 'TURTLE', 'EAGLE', 'WOLF', 'KOALA', 'TIGER', 'ZEBRA'] },
    { label: 'Space', words: ['PLANET', 'COMET', 'ORBIT', 'SATURN', 'MOON', 'GALAXY', 'SUN', 'STAR'] },
    { label: 'School', words: ['BOARD', 'NOTEBOOK', 'PENCIL', 'MAP', 'BOOK', 'RULER', 'CLASS', 'DESK'] },
  ],
  fr: [
    { label: 'Animaux', words: ['DAUPHIN', 'GIRAFE', 'TORTUE', 'AIGLE', 'LOUP', 'KOALA', 'TIGRE', 'ZEBRE'] },
    { label: 'Espace', words: ['PLANETE', 'COMETE', 'ORBITE', 'SATURNE', 'LUNE', 'GALAXIE', 'SOLEIL', 'ETOILE'] },
    { label: 'École', words: ['TABLEAU', 'CAHIER', 'CRAYON', 'CARTE', 'LIVRE', 'REGLE', 'CLASSE', 'BUREAU'] },
  ],
};

const ALPHABET = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';

function normalizeWord(raw: string): string {
  return raw
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-ZÑ]/g, '');
}

function buildWordSearch(
  rawWords: string[],
  size: number,
  allowDiagonals: boolean,
  allowReverse: boolean,
  seed: number
): GeneratedGrid {
  // Deterministic-ish shuffle seeded by seed
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
  const words = [...new Set(rawWords.map(normalizeWord).filter((w) => w.length >= 2 && w.length <= size))]
    .sort((a, b) => b.length - a.length)
    .slice(0, 14);

  const dirs: [number, number][] = [
    [0, 1],
    [1, 0],
  ];
  if (allowDiagonals) {
    dirs.push([1, 1], [-1, 1]);
  }
  if (allowReverse) {
    dirs.push([0, -1], [-1, 0]);
    if (allowDiagonals) dirs.push([-1, -1], [1, -1]);
  }

  const placed: PlacedWord[] = [];
  const answerSet = new Set<string>();

  for (const word of words) {
    let ok = false;
    for (let attempt = 0; attempt < 180; attempt++) {
      const [dr, dc] = dirs[Math.floor(rand() * dirs.length)];
      const r0 = Math.floor(rand() * size);
      const c0 = Math.floor(rand() * size);
      const rEnd = r0 + dr * (word.length - 1);
      const cEnd = c0 + dc * (word.length - 1);
      if (rEnd < 0 || rEnd >= size || cEnd < 0 || cEnd >= size) continue;

      let canPlace = true;
      for (let i = 0; i < word.length; i++) {
        const r = r0 + dr * i;
        const c = c0 + dc * i;
        if (grid[r][c] !== '' && grid[r][c] !== word[i]) {
          canPlace = false;
          break;
        }
      }
      if (!canPlace) continue;

      const cells: string[] = [];
      for (let i = 0; i < word.length; i++) {
        const r = r0 + dr * i;
        const c = c0 + dc * i;
        grid[r][c] = word[i];
        const key = `${r},${c}`;
        cells.push(key);
        answerSet.add(key);
      }
      placed.push({ word, cells });
      ok = true;
      break;
    }
    if (!ok) continue;
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = ALPHABET[Math.floor(rand() * ALPHABET.length)];
      }
    }
  }

  return { grid, placed, answerSet };
}

export const WordSearchTool: React.FC<{ lang: Lang }> = ({ lang }) => {
  const presets = PRESETS[lang];
  const [title, setTitle] = useState(
    lang === 'es' ? 'Sopa de letras: Animales' : lang === 'fr' ? 'Mots mêlés : Animaux' : 'Word Search: Animals'
  );
  const [wordsInput, setWordsInput] = useState(presets[0].words.join('\n'));
  const [size, setSize] = useState(10);
  const [diagonals, setDiagonals] = useState(true);
  const [reverse, setReverse] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [seed, setSeed] = useState(1);

  // Interactive play state
  const [startCell, setStartCell] = useState<[number, number] | null>(null);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [foundCells, setFoundCells] = useState<Set<string>>(new Set());

  const generated = useMemo(
    () => buildWordSearch(wordsInput.split(/[\n,;]+/), size, diagonals, reverse, seed),
    [wordsInput, size, diagonals, reverse, seed]
  );

  const handleCellClick = (r: number, c: number) => {
    if (!startCell) {
      setStartCell([r, c]);
      return;
    }
    const [r0, c0] = startCell;
    if (r0 === r && c0 === c) {
      setStartCell(null);
      return;
    }
    const dr = r - r0;
    const dc = c - c0;
    const steps = Math.max(Math.abs(dr), Math.abs(dc));
    const sr = dr === 0 ? 0 : dr / Math.abs(dr);
    const sc = dc === 0 ? 0 : dc / Math.abs(dc);
    const isStraight = dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc);

    if (isStraight) {
      const coords: string[] = [];
      let letters = '';
      for (let i = 0; i <= steps; i++) {
        const rr = r0 + sr * i;
        const cc = c0 + sc * i;
        coords.push(`${rr},${cc}`);
        letters += generated.grid[rr][cc];
      }
      const rev = letters.split('').reverse().join('');
      const match = generated.placed.find(
        (p) => (p.word === letters || p.word === rev) && !foundWords.includes(p.word)
      );
      if (match) {
        setFoundWords((prev) => [...prev, match.word]);
        setFoundCells((prev) => {
          const next = new Set(prev);
          coords.forEach((k) => next.add(k));
          return next;
        });
      }
    }
    setStartCell(null);
  };

  const resetProgress = () => {
    setStartCell(null);
    setFoundWords([]);
    setFoundCells(new Set());
  };

  const allFound = generated.placed.length > 0 && foundWords.length === generated.placed.length;

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      {/* Controls */}
      <aside className="no-print flex flex-col gap-4 rounded-3xl border-[3px] border-[var(--edge)] bg-[var(--bg)] p-5">
        <div>
          <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            {lang === 'es' ? 'Título de la ficha' : lang === 'fr' ? 'Titre de la fiche' : 'Worksheet title'}
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-2xl border-2 border-[var(--line-2)] bg-[var(--card)] px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[var(--edge)]"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
              {lang === 'es' ? 'Bancos rápidos' : lang === 'fr' ? 'Listes rapides' : 'Quick presets'}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setTitle(`${lang === 'es' ? 'Sopa de letras' : lang === 'fr' ? 'Mots mêlés' : 'Word Search'}: ${p.label}`);
                  setWordsInput(p.words.join('\n'));
                  setSeed((n) => n + 1);
                  resetProgress();
                }}
                className="rounded-full border-2 border-[var(--edge)] bg-[var(--card)] px-3 py-1 text-xs font-extrabold transition hover:-translate-y-0.5 hover:bg-[var(--hl)] cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            {lang === 'es' ? 'Palabras (una por línea)' : lang === 'fr' ? 'Mots (un par ligne)' : 'Words (one per line)'}
          </label>
          <textarea
            rows={5}
            value={wordsInput}
            onChange={(e) => {
              setWordsInput(e.target.value);
              resetProgress();
            }}
            className="w-full rounded-2xl border-2 border-[var(--line-2)] bg-[var(--card)] px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[var(--edge)]"
          />
        </div>

        <div>
          <div className="mb-1.5 flex justify-between text-xs font-black uppercase tracking-wider text-[var(--ink-soft)]">
            <span>{lang === 'es' ? 'Tamaño de cuadrícula' : lang === 'fr' ? 'Taille' : 'Grid size'}</span>
            <span className="text-[var(--ink)]">{size} × {size}</span>
          </div>
          <input
            type="range"
            min={8}
            max={14}
            value={size}
            onChange={(e) => {
              setSize(Number(e.target.value));
              resetProgress();
            }}
            className="w-full accent-[#FF8A1F]"
          />
        </div>

        <div className="flex flex-col gap-2 text-sm font-bold">
          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={diagonals}
              onChange={(e) => {
                setDiagonals(e.target.checked);
                resetProgress();
              }}
              className="h-4 w-4 accent-[#FF8A1F]"
            />
            {lang === 'es' ? 'Incluir diagonales' : lang === 'fr' ? 'Inclure diagonales' : 'Allow diagonals'}
          </label>
          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={reverse}
              onChange={(e) => {
                setReverse(e.target.checked);
                resetProgress();
              }}
              className="h-4 w-4 accent-[#FF8A1F]"
            />
            {lang === 'es' ? 'Palabras al revés' : lang === 'fr' ? 'Mots inversés' : 'Allow reverse words'}
          </label>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setSeed((n) => n + 1);
              resetProgress();
            }}
            className="btn-sticker bg-[var(--card)] px-3 py-2 text-xs text-[var(--ink)]"
          >
            <RefreshCw className="h-4 w-4" />
            {lang === 'es' ? 'Mezclar' : lang === 'fr' ? 'Mélanger' : 'Shuffle'}
          </button>
          <button
            type="button"
            onClick={() => setShowSolution((s) => !s)}
            className="btn-sticker bg-[var(--hl)] px-3 py-2 text-xs text-[#1B2447]"
          >
            {showSolution ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {lang === 'es' ? 'Solución' : lang === 'fr' ? 'Corrigé' : 'Solution'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="btn-sticker bg-[#FF8A1F] px-4 py-3 text-sm text-[#1B2447]"
        >
          <Printer className="h-4 w-4" />
          {lang === 'es' ? 'Imprimir / Guardar PDF' : lang === 'fr' ? 'Imprimer / PDF' : 'Print / Save PDF'}
        </button>
      </aside>

      {/* Live Printable Sheet */}
      <div
        id="printable-sheet"
        className="flex flex-col items-center rounded-3xl border-[3px] border-[var(--edge)] bg-white p-5 text-[#1B2447] shadow-[0_5px_0_var(--edge)] sm:p-7"
      >
        <div className="mb-4 flex w-full flex-wrap items-end justify-between gap-2 border-b-2 border-dashed border-[#1B2447]/25 pb-3">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl leading-tight text-[#1B2447]">{title}</h3>
            <p className="no-print mt-0.5 text-xs font-bold text-[#4A5580]">
              {lang === 'es'
                ? 'Haz clic en la primera y última letra de una palabra para marcarla.'
                : lang === 'fr'
                ? 'Cliquez sur la première puis la dernière lettre d’un mot.'
                : 'Click the first and last letter of a word to highlight it.'}
            </p>
          </div>
          <div className="flex gap-4 text-xs font-bold text-[#4A5580]">
            <span>{lang === 'es' ? 'Nombre' : lang === 'fr' ? 'Nom' : 'Name'}: _______________</span>
            <span>{lang === 'es' ? 'Fecha' : lang === 'fr' ? 'Date' : 'Date'}: ________</span>
          </div>
        </div>

        {allFound && (
          <div className="no-print mb-3 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#1FAF7A] bg-[#E6FAF2] px-4 py-2 text-sm font-black text-[#0B7A53]">
            <Sparkles className="h-4 w-4" />
            {lang === 'es'
              ? '¡Excelente! Encontraste todas las palabras.'
              : lang === 'fr'
              ? 'Bravo ! Tous les mots ont été trouvés.'
              : 'Awesome! You found every single word.'}
          </div>
        )}

        <div
          className="grid w-full max-w-[490px] select-none gap-1 rounded-2xl border-[3px] border-[#1B2447] bg-[#FFFDF8] p-2.5"
          style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
        >
          {generated.grid.map((row, r) =>
            row.map((letter, c) => {
              const key = `${r},${c}`;
              const isStart = startCell && startCell[0] === r && startCell[1] === c;
              const isFound = foundCells.has(key);
              const isAnswer = showSolution && generated.answerSet.has(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleCellClick(r, c)}
                  className={`flex aspect-square items-center justify-center rounded-lg border text-sm font-black transition cursor-pointer sm:text-base ${
                    isStart
                      ? 'scale-105 border-[#1B2447] bg-[#FFC83D] text-[#1B2447] shadow-[0_2px_0_#1B2447]'
                      : isFound
                      ? 'border-[#0B7A53] bg-[#A7F3D0] text-[#065F46]'
                      : isAnswer
                      ? 'border-[#FF8A1F] bg-[#FFEDD5] text-[#9A3412]'
                      : 'border-transparent bg-transparent text-[#1B2447] hover:border-[#1B2447]/30 hover:bg-[#FFF1B8]'
                  }`}
                >
                  {letter}
                </button>
              );
            })
          )}
        </div>

        {/* Word bank */}
        <div className="mt-5 w-full">
          <div className="mb-2 flex items-center justify-between text-xs font-black uppercase tracking-wider text-[#4A5580]">
            <span>
              {lang === 'es' ? 'Palabras a encontrar' : lang === 'fr' ? 'Mots à trouver' : 'Words to find'} (
              {foundWords.length}/{generated.placed.length})
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {generated.placed.map(({ word }) => {
              const done = foundWords.includes(word);
              return (
                <span
                  key={word}
                  className={`inline-flex items-center gap-1 rounded-full border-2 px-3 py-1 text-xs font-black tracking-wide ${
                    done
                      ? 'border-[#0B7A53] bg-[#A7F3D0] text-[#065F46] line-through'
                      : 'border-[#1B2447] bg-[#FFF8EC] text-[#1B2447]'
                  }`}
                >
                  {done && <Check className="h-3.5 w-3.5" />}
                  {word}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
