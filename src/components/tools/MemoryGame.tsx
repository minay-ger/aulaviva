import React, { useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import type { Lang } from '../../data/catalog';

type DeckKey = 'space' | 'animals' | 'fractions' | 'geometry';

interface PairDef {
  key: string;
  a: string;
  b: string;
  accent: string;
}

const DECKS: Record<DeckKey, { label: Record<Lang, string>; pairs: PairDef[] }> = {
  space: {
    label: { es: 'Espacio', en: 'Space', fr: 'Espace' },
    pairs: [
      { key: 'sun', a: '☀️', b: 'Sol', accent: '#FFC83D' },
      { key: 'moon', a: '🌙', b: 'Luna', accent: '#8A5CF6' },
      { key: 'saturn', a: '🪐', b: 'Saturno', accent: '#FF8A1F' },
      { key: 'earth', a: '🌍', b: 'Tierra', accent: '#1FAF7A' },
      { key: 'rocket', a: '🚀', b: 'Cohete', accent: '#2F8CFF' },
      { key: 'comet', a: '☄️', b: 'Cometa', accent: '#FF5FA2' },
    ],
  },
  animals: {
    label: { es: 'Animales', en: 'Animals', fr: 'Animaux' },
    pairs: [
      { key: 'fox', a: '🦊', b: 'Zorro', accent: '#FF8A1F' },
      { key: 'whale', a: '🐳', b: 'Ballena', accent: '#2F8CFF' },
      { key: 'owl', a: '🦉', b: 'Búho', accent: '#8A5CF6' },
      { key: 'turtle', a: '🐢', b: 'Tortuga', accent: '#1FAF7A' },
      { key: 'bee', a: '🐝', b: 'Abeja', accent: '#FFC83D' },
      { key: 'dolphin', a: '🐬', b: 'Delfín', accent: '#14A3B8' },
    ],
  },
  fractions: {
    label: { es: 'Fracciones', en: 'Fractions', fr: 'Fractions' },
    pairs: [
      { key: 'half', a: '1/2', b: '50%', accent: '#2F8CFF' },
      { key: 'quarter', a: '1/4', b: '25%', accent: '#1FAF7A' },
      { key: 'threeq', a: '3/4', b: '75%', accent: '#FF8A1F' },
      { key: 'tenth', a: '1/10', b: '0.1', accent: '#8A5CF6' },
      { key: 'fifth', a: '1/5', b: '20%', accent: '#FF5FA2' },
      { key: 'whole', a: '4/4', b: '100%', accent: '#FFC83D' },
    ],
  },
  geometry: {
    label: { es: 'Geometría', en: 'Geometry', fr: 'Géométrie' },
    pairs: [
      { key: 'tri', a: '▲', b: '3 lados', accent: '#FF8A1F' },
      { key: 'sq', a: '■', b: '4 lados', accent: '#2F8CFF' },
      { key: 'pent', a: '⬠', b: '5 lados', accent: '#1FAF7A' },
      { key: 'hex', a: '⬢', b: '6 lados', accent: '#8A5CF6' },
      { key: 'circ', a: '●', b: '0 vértices', accent: '#FF5FA2' },
      { key: 'diam', a: '◆', b: 'Rombo', accent: '#14A3B8' },
    ],
  },
};

interface Card {
  id: string;
  pairKey: string;
  content: string;
  accent: string;
}

function buildDeck(deckKey: DeckKey, seed: number): Card[] {
  const cards: Card[] = [];
  DECKS[deckKey].pairs.forEach((p) => {
    cards.push({ id: `${p.key}-a`, pairKey: p.key, content: p.a, accent: p.accent });
    cards.push({ id: `${p.key}-b`, pairKey: p.key, content: p.b, accent: p.accent });
  });
  // deterministic shuffle per seed
  let s = seed * 4099 + 19;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export const MemoryGame: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [deckKey, setDeckKey] = useState<DeckKey>('fractions');
  const [seed, setSeed] = useState(1);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const cards = useMemo(() => buildDeck(deckKey, seed), [deckKey, seed]);
  const won = matched.length === DECKS[deckKey].pairs.length;

  const reset = (nextDeck = deckKey) => {
    setDeckKey(nextDeck);
    setSeed((s) => s + 1);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  };

  const flipCard = (card: Card) => {
    if (locked || flipped.includes(card.id) || matched.includes(card.pairKey)) return;
    const nextFlipped = [...flipped, card.id];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = cards.find((c) => c.id === nextFlipped[0]);
      if (first && first.pairKey === card.pairKey) {
        setMatched((m) => [...m, card.pairKey]);
        setFlipped([]);
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 760);
      }
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[3px] border-[var(--edge)] bg-[var(--bg)] px-4 py-3">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(DECKS) as DeckKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => reset(key)}
              className={`rounded-full border-2 border-[var(--edge)] px-3.5 py-1 text-xs font-black transition cursor-pointer ${
                deckKey === key
                  ? 'bg-[#FF5FA2] text-white shadow-[0_2px_0_var(--edge)]'
                  : 'bg-[var(--card)] hover:bg-[var(--hl)]'
              }`}
            >
              {DECKS[key].label[lang]}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 text-sm font-black">
          <span>
            {lang === 'es' ? 'Parejas' : lang === 'fr' ? 'Paires' : 'Pairs'}: {matched.length}/6
          </span>
          <span>
            {lang === 'es' ? 'Intentos' : lang === 'fr' ? 'Essais' : 'Moves'}: {moves}
          </span>
          <button
            type="button"
            onClick={() => reset(deckKey)}
            className="btn-sticker bg-[var(--sun)] px-3 py-1.5 text-xs text-[#1B2447]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {lang === 'es' ? 'Barajar' : lang === 'fr' ? 'Mélanger' : 'Shuffle'}
          </button>
        </div>
      </div>

      {won && (
        <div className="flex items-center justify-center gap-2 rounded-2xl border-[3px] border-[#0B7A53] bg-[#D1FAE5] px-5 py-3 font-black text-[#065F46]">
          <Sparkles className="h-5 w-5" />
          {lang === 'es'
            ? `¡Completado en ${moves} intentos!`
            : lang === 'fr'
            ? `Terminé en ${moves} essais !`
            : `All pairs matched in ${moves} moves!`}
        </div>
      )}

      <div className="mx-auto grid w-full max-w-3xl grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4">
        {cards.map((card) => {
          const isOpen = flipped.includes(card.id) || matched.includes(card.pairKey);
          const isDone = matched.includes(card.pairKey);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => flipCard(card)}
              className="memory-card aspect-[4/3] cursor-pointer"
              aria-label={isOpen ? card.content : 'Hidden card'}
            >
              <div className={`memory-inner ${isOpen ? 'is-flipped' : ''}`}>
                <div className="memory-face flex items-center justify-center rounded-2xl border-[3px] border-[var(--edge)] bg-gradient-to-br from-[#8A5CF6] to-[#6366F1] font-display text-3xl text-white shadow-[0_4px_0_var(--edge)]">
                  ?
                </div>
                <div
                  className={`memory-face memory-back flex items-center justify-center rounded-2xl border-[3px] px-2 text-center font-display text-xl shadow-[0_4px_0_var(--edge)] sm:text-2xl ${
                    isDone
                      ? 'border-[#0B7A53] bg-[#D1FAE5] text-[#065F46]'
                      : 'border-[var(--edge)] bg-white text-[#1B2447]'
                  }`}
                  style={!isDone ? { borderTopColor: card.accent, borderTopWidth: 6 } : undefined}
                >
                  {card.content}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
