import React, { useCallback, useEffect, useState } from 'react';
import { Flame, Play, RotateCcw, Trophy } from 'lucide-react';
import type { Lang } from '../../data/catalog';

type Mode = 'easy' | 'medium' | 'hard';

interface Question {
  text: string;
  answer: number;
  choices: number[];
}

function generateQuestion(mode: Mode): Question {
  const max = mode === 'easy' ? 12 : mode === 'medium' ? 30 : 12;
  const ops = mode === 'easy' ? ['+', '-'] : mode === 'medium' ? ['+', '-', '×'] : ['+', '-', '×', '÷'];
  const op = ops[Math.floor(Math.random() * ops.length)];

  let a = 1;
  let b = 1;
  let answer = 2;

  if (op === '+') {
    a = Math.floor(Math.random() * max) + 2;
    b = Math.floor(Math.random() * max) + 2;
    answer = a + b;
  } else if (op === '-') {
    a = Math.floor(Math.random() * max) + 6;
    b = Math.floor(Math.random() * (a - 1)) + 1;
    answer = a - b;
  } else if (op === '×') {
    a = Math.floor(Math.random() * (mode === 'hard' ? 12 : 9)) + 2;
    b = Math.floor(Math.random() * (mode === 'hard' ? 12 : 9)) + 2;
    answer = a * b;
  } else {
    b = Math.floor(Math.random() * 10) + 2;
    answer = Math.floor(Math.random() * 11) + 2;
    a = b * answer;
  }

  const choiceSet = new Set<number>([answer]);
  while (choiceSet.size < 4) {
    const delta = (Math.floor(Math.random() * 5) + 1) * (Math.random() < 0.5 ? -1 : 1);
    const candidate = Math.max(0, answer + delta);
    choiceSet.add(candidate);
  }
  const choices = Array.from(choiceSet).sort(() => Math.random() - 0.5);

  return { text: `${a} ${op} ${b}`, answer, choices };
}

export const FastMathGame: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [mode, setMode] = useState<Mode>('medium');
  const [status, setStatus] = useState<'idle' | 'playing' | 'done'>('idle');
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [question, setQuestion] = useState<Question>(() => generateQuestion('medium'));
  const [feedback, setFeedback] = useState<'ok' | 'bad' | null>(null);
  const [best, setBest] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('aulaviva.fastmath.best') || '0');
    } catch {
      return 0;
    }
  });

  const start = useCallback(
    (selectedMode = mode) => {
      setMode(selectedMode);
      setStatus('playing');
      setTimeLeft(60);
      setScore(0);
      setStreak(0);
      setFeedback(null);
      setQuestion(generateQuestion(selectedMode));
    },
    [mode]
  );

  useEffect(() => {
    if (status !== 'playing') return;
    const t = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setStatus('done');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [status]);

  useEffect(() => {
    if (status === 'done' && score > best) {
      setBest(score);
      try {
        localStorage.setItem('aulaviva.fastmath.best', String(score));
      } catch {
        // ignore storage errors
      }
    }
  }, [status, score, best]);

  const answer = (val: number) => {
    if (status !== 'playing') return;
    if (val === question.answer) {
      const nextStreak = streak + 1;
      const bonus = nextStreak >= 5 ? 3 : nextStreak >= 3 ? 2 : 1;
      setScore((s) => s + 10 * bonus);
      setStreak(nextStreak);
      setFeedback('ok');
    } else {
      setStreak(0);
      setFeedback('bad');
    }
    window.setTimeout(() => {
      setFeedback(null);
      setQuestion(generateQuestion(mode));
    }, 180);
  };

  const progressPct = (timeLeft / 60) * 100;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[3px] border-[var(--edge)] bg-[var(--bg)] px-4 py-3">
        <div className="flex items-center gap-4 text-sm font-black">
          <span className="inline-flex items-center gap-1.5 text-[#FF5FA2]">
            <Trophy className="h-4 w-4" />
            {lang === 'es' ? 'Récord' : lang === 'fr' ? 'Record' : 'Best'}: {best}
          </span>
          <span className="inline-flex items-center gap-1 text-[#FF8A1F]">
            <Flame className="h-4 w-4" />
            {lang === 'es' ? 'Racha' : lang === 'fr' ? 'Série' : 'Streak'}: {streak}
          </span>
        </div>
        <div className="flex gap-1.5">
          {(['easy', 'medium', 'hard'] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => (status === 'playing' ? start(m) : setMode(m))}
              className={`rounded-full border-2 border-[var(--edge)] px-3 py-1 text-xs font-black transition cursor-pointer ${
                mode === m
                  ? 'bg-[#FF5FA2] text-white shadow-[0_2px_0_var(--edge)]'
                  : 'bg-[var(--card)] hover:bg-[var(--hl)]'
              }`}
            >
              {m === 'easy'
                ? lang === 'es' ? 'Fácil' : lang === 'fr' ? 'Facile' : 'Easy'
                : m === 'medium'
                ? lang === 'es' ? 'Medio' : lang === 'fr' ? 'Moyen' : 'Medium'
                : lang === 'es' ? 'Reto' : lang === 'fr' ? 'Défi' : 'Hard'}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`relative overflow-hidden rounded-3xl border-[3px] border-[var(--edge)] p-6 text-center shadow-[0_6px_0_var(--edge)] transition-colors sm:p-10 ${
          feedback === 'ok'
            ? 'bg-[#D1FAE5] text-[#065F46]'
            : feedback === 'bad'
            ? 'bg-[#FFE4E6] text-[#9F1239]'
            : 'bg-[var(--card)] text-[var(--ink)]'
        }`}
      >
        {status === 'playing' && (
          <div className="absolute left-0 top-0 h-2.5 w-full bg-[var(--line)]">
            <div
              className={`h-full transition-all duration-1000 ease-linear ${
                timeLeft <= 10 ? 'bg-[#FF4D5E]' : 'bg-[#1FAF7A]'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}

        {status === 'idle' && (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="font-display text-4xl sm:text-5xl">
              {lang === 'es' ? 'Reto 60 segundos' : lang === 'fr' ? 'Défi 60 secondes' : '60-Second Sprint'}
            </div>
            <p className="max-w-md text-sm font-bold text-[var(--ink-soft)]">
              {lang === 'es'
                ? 'Resuelve tantas operaciones como puedas antes de que acabe el reloj. ¡Las rachas de 3 y 5 multiplican puntos!'
                : lang === 'fr'
                ? 'Résolvez un maximum d’opérations avant la fin du temps. Les séries multiplient vos points !'
                : 'Solve as many problems as you can before time runs out. Streaks of 3 and 5 multiply your score!'}
            </p>
            <button
              type="button"
              onClick={() => start(mode)}
              className="btn-sticker mt-2 bg-[#FF5FA2] px-8 py-3.5 text-lg text-white"
            >
              <Play className="h-5 w-5 fill-current" />
              {lang === 'es' ? 'Empezar ahora' : lang === 'fr' ? 'Commencer' : 'Start sprint'}
            </button>
          </div>
        )}

        {status === 'playing' && (
          <div className="flex flex-col items-center gap-6 pt-3">
            <div className="flex w-full items-center justify-between text-sm font-black">
              <span className="rounded-full border-2 border-[var(--edge)] bg-[var(--bg)] px-3.5 py-1 text-[var(--ink)]">
                ⏱ {timeLeft}s
              </span>
              <span className="rounded-full border-2 border-[var(--edge)] bg-[var(--sun)] px-3.5 py-1 text-[#1B2447]">
                {score} pts
              </span>
            </div>

            <div className="font-display text-5xl tracking-wide sm:text-7xl">
              {question.text} = ?
            </div>

            <div className="grid w-full grid-cols-2 gap-3 sm:gap-4">
              {question.choices.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => answer(c)}
                  className="btn-sticker rounded-2xl bg-[var(--bg)] py-5 font-display text-3xl text-[var(--ink)] hover:bg-[var(--hl)]"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {status === 'done' && (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="font-display text-5xl text-[#FF5FA2]">{score} pts</div>
            <p className="text-base font-extrabold text-[var(--ink-soft)]">
              {score >= best && score > 0
                ? lang === 'es'
                  ? '🏆 ¡Nuevo récord personal en este dispositivo!'
                  : lang === 'fr'
                  ? '🏆 Nouveau record personnel !'
                  : '🏆 New personal best on this device!'
                : lang === 'es'
                ? `¡Gran partida! Tu récord actual es ${best} pts.`
                : lang === 'fr'
                ? `Bravo ! Record actuel : ${best} pts.`
                : `Great round! Current best: ${best} pts.`}
            </p>
            <button
              type="button"
              onClick={() => start(mode)}
              className="btn-sticker mt-2 bg-[#1FAF7A] px-7 py-3 text-base text-white"
            >
              <RotateCcw className="h-5 w-5" />
              {lang === 'es' ? 'Jugar otra vez' : lang === 'fr' ? 'Rejouer' : 'Play again'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
