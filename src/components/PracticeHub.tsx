import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  RotateCcw,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import { ALL_FLASHCARDS, ALL_QUIZ, CHAPTERS } from '../data';
import type { ChapterId } from '../types/study';

interface PracticeHubProps {
  masteredCardIds: string[];
  onToggleMastered: (cardId: string) => void;
}

export function PracticeHub({ masteredCardIds, onToggleMastered }: PracticeHubProps) {
  const [mode, setMode] = useState<'flashcards' | 'quiz'>('flashcards');
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');

  // Flashcards state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const cards = useMemo(
    () =>
      chapterFilter === 'all'
        ? ALL_FLASHCARDS
        : ALL_FLASHCARDS.filter((c) => c.chapterId === chapterFilter),
    [chapterFilter]
  );

  const questions = useMemo(
    () =>
      chapterFilter === 'all'
        ? ALL_QUIZ
        : ALL_QUIZ.filter((q) => q.chapterId === chapterFilter),
    [chapterFilter]
  );

  const safeIndex = cards.length > 0 ? cardIndex % cards.length : 0;
  const activeCard = cards[safeIndex];
  const isCardMastered = activeCard ? masteredCardIds.includes(activeCard.id) : false;

  const masteredInView = cards.filter((c) => masteredCardIds.includes(c.id)).length;
  const quizScore = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const changeFilter = (f: 'all' | ChapterId) => {
    setChapterFilter(f);
    setCardIndex(0);
    setIsFlipped(false);
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section className="fade-in-up space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
            <span>Active Recall</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {ALL_FLASHCARDS.length} flashcards &middot; {ALL_QUIZ.length} quiz questions
            </span>
          </div>
          <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#171717] dark:text-[#F3F4F6]">
            Flashcards &amp; Quiz
          </h2>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-[#F2EDE6] dark:bg-[#181B22] p-1">
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'flashcards'
                ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                : 'text-[#52504C] dark:text-[#A1A7B3]'
            }`}
          >
            Flashcards
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'quiz'
                ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                : 'text-[#52504C] dark:text-[#A1A7B3]'
            }`}
          >
            Practice Quiz
          </button>
        </div>
      </div>

      {/* Chapter filters */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => changeFilter('all')}
          className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
            chapterFilter === 'all'
              ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
              : 'bg-[#F2EDE6] text-[#45433F] dark:bg-[#181B22] dark:text-[#B9BFC9]'
          }`}
        >
          All Chapters
        </button>
        {CHAPTERS.filter((c) => !c.isStub).map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => changeFilter(ch.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer whitespace-nowrap ${
              chapterFilter === ch.id
                ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                : 'bg-[#F2EDE6] text-[#45433F] dark:bg-[#181B22] dark:text-[#B9BFC9]'
            }`}
          >
            Ch {ch.number} · {ch.tabLabel}
          </button>
        ))}
      </div>

      {mode === 'flashcards' && activeCard && (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
            <span className="tabular-nums">
              Card {safeIndex + 1} of {cards.length}
            </span>
            <span className="tabular-nums">
              {masteredInView} / {cards.length} mastered
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsFlipped((f) => !f)}
            className="w-full min-h-[270px] rounded-[28px] bg-white dark:bg-[#161920] border border-black/[0.07] dark:border-white/[0.09] p-8 sm:p-10 text-left shadow-[0_12px_36px_-22px_rgba(23,23,23,0.2)] transition-transform duration-200 hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[#6B675F] dark:text-[#9CA3AF]">
              <span>
                {activeCard.topic} · {isFlipped ? 'Answer' : 'Question'}
              </span>
              <span className="inline-flex items-center gap-1">
                <RefreshCw className="h-3.5 w-3.5" />
                Click to flip
              </span>
            </div>

            <div className="py-6 text-[1.18rem] sm:text-[1.32rem] font-semibold leading-relaxed text-[#171717] dark:text-[#F3F4F6]">
              {isFlipped ? activeCard.back : activeCard.front}
            </div>

            <div className="text-xs text-[#78736A] dark:text-[#8890A0]">
              {isFlipped ? 'Click card to return to question' : 'Think through the answer before flipping'}
            </div>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsFlipped(false);
                  setCardIndex((i) => (i - 1 + cards.length) % cards.length);
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] text-[#171717] dark:text-white hover:bg-[#E7E0D6] cursor-pointer"
                aria-label="Previous card"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsFlipped(false);
                  setCardIndex((i) => (i + 1) % cards.length);
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] text-[#171717] dark:text-white hover:bg-[#E7E0D6] cursor-pointer"
                aria-label="Next card"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleMastered(activeCard.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                isCardMastered
                  ? 'bg-[#E6FAEF] text-[#1E5A3E] dark:bg-[#1D352B] dark:text-[#86EFAC]'
                  : 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isCardMastered ? 'Mastered' : 'Mark Mastered'}</span>
            </button>
          </div>
        </div>
      )}

      {mode === 'quiz' && (
        <div className="space-y-5 max-w-3xl">
          {submitted && (
            <div className="rounded-[24px] bg-[#E6FAEF] dark:bg-[#1D352B] p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#1E5A3E] dark:text-[#BCEED4]">
                  Quiz Result
                </div>
                <div className="text-2xl font-bold tabular-nums text-[#171717] dark:text-white">
                  {quizScore} / {questions.length} correct (
                  {Math.round((quizScore / questions.length) * 100)}%)
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-white dark:bg-[#F3F4F6] dark:text-[#101216] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retake Quiz</span>
              </button>
            </div>
          )}

          {questions.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-[24px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
                    Question {qIdx + 1} · {CHAPTERS.find((c) => c.id === q.chapterId)?.tabLabel}
                  </div>
                  <h3 className="text-[1.03rem] font-bold text-[#171717] dark:text-[#F3F4F6]">
                    {q.question}
                  </h3>
                </div>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    let cls =
                      'bg-[#FAF8F5] text-[#2F2D2A] border-black/[0.06] hover:bg-[#F2EDE6] dark:bg-[#111419] dark:text-[#E5E7EB] dark:border-white/[0.08] dark:hover:bg-[#1E222B]';
                    if (submitted) {
                      if (optIdx === q.correctIndex) {
                        cls =
                          'bg-[#E6FAEF] text-[#1E5A3E] border-[#1E5A3E]/30 font-semibold dark:bg-[#1D352B] dark:text-[#86EFAC]';
                      } else if (selected) {
                        cls =
                          'bg-[#FDECEC] text-[#8C2626] border-[#8C2626]/30 dark:bg-[#3A2327] dark:text-[#FCA5A5]';
                      }
                    } else if (selected) {
                      cls =
                        'bg-[#171717] text-white border-[#171717] dark:bg-[#F3F4F6] dark:text-[#101216] dark:border-[#F3F4F6]';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="flex items-start gap-2 rounded-xl bg-[#FAF8F5] dark:bg-[#111419] px-4 py-3 text-xs leading-relaxed text-[#45433F] dark:text-[#CBD5E1]">
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E5A3E] dark:text-[#86EFAC] mt-0.5" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-[#8C2626] dark:text-[#FCA5A5] mt-0.5" />
                    )}
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}

          {!submitted && (
            <button
              type="button"
              disabled={Object.keys(answers).length === 0}
              onClick={() => setSubmitted(true)}
              className="rounded-full bg-[#171717] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2F2E2B] disabled:opacity-40 dark:bg-[#F3F4F6] dark:text-[#101216] cursor-pointer"
            >
              Grade Quiz ({Object.keys(answers).length}/{questions.length} answered)
            </button>
          )}
        </div>
      )}
    </section>
  );
}
