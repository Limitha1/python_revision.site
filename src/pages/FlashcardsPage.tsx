import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Layers,
  RotateCw,
  Shuffle,
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { useApp } from '../context/AppContext';
import { FLASHCARDS } from '../data/banks';
import { CHAPTER_SEED_META } from '../data/syllabusMeta';

interface FlashcardsPageProps {
  initialChapterId?: number;
}

export const FlashcardsPage: React.FC<FlashcardsPageProps> = ({ initialChapterId }) => {
  const { state, setFlashcardStatus } = useApp();
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>(initialChapterId ?? 'all');
  const [onlyDifficult, setOnlyDifficult] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    let cards = FLASHCARDS.filter((c) => {
      if (chapterFilter !== 'all' && c.chapterId !== chapterFilter) return false;
      if (onlyDifficult && state.flashcardStatus[c.id] !== 'difficult') return false;
      return true;
    });

    if (shuffleSeed > 0) {
      const scoreId = (id: string) => {
        let h = shuffleSeed * 2654435761;
        for (let i = 0; i < id.length; i++) h = (h ^ id.charCodeAt(i)) * 16777619;
        return h >>> 0;
      };
      cards = [...cards].sort((a, b) => scoreId(a.id) - scoreId(b.id));
    }
    return cards;
  }, [chapterFilter, onlyDifficult, shuffleSeed, state.flashcardStatus]);

  const card = deck[idx % Math.max(1, deck.length)];
  const knownCount = Object.values(state.flashcardStatus).filter((v) => v === 'known').length;
  const difficultCount = Object.values(state.flashcardStatus).filter((v) => v === 'difficult').length;

  const move = (delta: number) => {
    setFlipped(false);
    setIdx((prev) => (prev + delta + Math.max(1, deck.length)) % Math.max(1, deck.length));
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-violet-500" />
              Active Recall Flashcards ({FLASHCARDS.length} Cards)
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Click a card to flip. Mark cards Known or Difficult for rapid last-minute revision.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              Known: {knownCount}
            </span>
            <span className="px-3 py-1 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
              Difficult: {difficultCount}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <select
            value={chapterFilter}
            onChange={(e) => {
              setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value));
              setIdx(0);
              setFlipped(false);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
          >
            <option value="all">All 17 Chapters ({FLASHCARDS.length})</option>
            {CHAPTER_SEED_META.map((c) => (
              <option key={c.id} value={c.id}>
                Ch {c.id}: {c.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setOnlyDifficult((v) => !v);
              setIdx(0);
              setFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
              onlyDifficult
                ? 'bg-rose-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            Review Difficult Only ({difficultCount})
          </button>

          <button
            type="button"
            onClick={() => {
              setShuffleSeed((s) => s + 1);
              setIdx(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle Deck
          </button>
        </div>
      </div>

      {!card ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
          <div className="font-bold text-slate-900 dark:text-white">No cards in this filter</div>
          <p className="text-xs text-slate-500">Switch off &ldquo;Review Difficult Only&rdquo; to browse all cards.</p>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Card {(idx % deck.length) + 1} of {deck.length} • Ch {card.chapterId} ({card.category})
            </span>
            <span>
              Status:{' '}
              <strong className="text-slate-700 dark:text-slate-200">
                {state.flashcardStatus[card.id] ?? 'Unmarked'}
              </strong>
            </span>
          </div>

          {/* 3D Flip Card */}
          <div
            onClick={() => setFlipped((f) => !f)}
            className="perspective-1000 cursor-pointer select-none"
          >
            <div
              className={`relative min-h-[290px] w-full transition-transform duration-500 preserve-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden rounded-2xl border-2 border-indigo-500/30 bg-white dark:bg-slate-900 p-8 flex flex-col justify-between shadow-md">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold">
                    {card.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <RotateCw className="w-3.5 h-3.5" /> Click to flip
                  </span>
                </div>
                <div className="space-y-3 my-auto">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white text-center leading-snug">
                    {card.front}
                  </h2>
                  {card.code && <CodeBlock code={card.code} showLineNumbers={false} compact />}
                </div>
                <div className="text-center text-[11px] text-slate-400">Chapter {card.chapterId}</div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-2 border-emerald-500/40 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-900 dark:to-emerald-950/30 p-8 flex flex-col justify-between shadow-md">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold">
                    Answer &amp; Exam Tip
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <RotateCw className="w-3.5 h-3.5" /> Flip back
                  </span>
                </div>
                <div className="space-y-3 my-auto text-center">
                  <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
                    {card.back}
                  </p>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 rounded-xl p-3">
                    <strong>Exam Tip:</strong> {card.tip}
                  </p>
                </div>
                <div className="text-center text-[11px] text-slate-400">Chapter {card.chapterId}</div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFlashcardStatus(card.id, 'difficult');
                  move(1);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5" /> Mark Difficult
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlashcardStatus(card.id, 'known');
                  move(1);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Mark Known
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
