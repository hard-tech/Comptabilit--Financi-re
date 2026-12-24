'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, BookOpen, CheckCircle2, CircleDashed, XCircle } from 'lucide-react';
import type { QcmQuestion } from '@/types/accounting';
import { getChapterById } from '@/data/allCourses';

interface Props {
  question: QcmQuestion;
  selected: number[];
  onToggle?: (idx: number) => void;
  revealed: boolean;
  index?: number;
  total?: number;
  hideMeta?: boolean;
}

export function isAnswerCorrect(q: QcmQuestion, selected: number[]): boolean {
  const correct = q.options.map((o, i) => (o.isCorrect ? i : -1)).filter((i) => i >= 0);
  if (correct.length !== selected.length) return false;
  return correct.every((i) => selected.includes(i));
}

const DIFF_LABEL: Record<number, string> = {
  1: 'Fondamental',
  2: 'Application',
  3: 'Piège du professeur',
};

export function QcmQuestionView({ question, selected, onToggle, revealed, index, total, hideMeta }: Props) {
  const chapter = getChapterById(question.chapterId);
  const correct = isAnswerCorrect(question, selected);

  return (
    <div className="space-y-4">
      {!hideMeta && (
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
          {index !== undefined && total !== undefined && (
            <span className="font-mono-num px-2 py-0.5 rounded bg-[#14213d] text-[#f7f4ec]">
              Question {index + 1} / {total}
            </span>
          )}
          <span className="px-2 py-0.5 rounded bg-[var(--surface)]">{question.theme}</span>
          <span className="px-2 py-0.5 rounded bg-[var(--surface)]">{question.formatTag}</span>
          <span
            className={`px-2 py-0.5 rounded ${
              question.difficulty === 3
                ? 'bg-[var(--crimson-bg)] text-[var(--crimson)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)]'
            }`}
          >
            {DIFF_LABEL[question.difficulty]}
          </span>
          <span className="px-2 py-0.5 rounded bg-[var(--brass-soft)] text-[var(--amber)]">{question.source}</span>
        </div>
      )}

      <p className="text-base sm:text-lg font-medium leading-relaxed whitespace-pre-line">{question.stem}</p>
      <p className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        Cochez toutes les propositions exactes (1 à 5) — barème tout ou rien
      </p>

      <div className="space-y-2">
        {question.options.map((opt, idx) => {
          const picked = selected.includes(idx);
          let cls = 'border-[var(--border)] bg-[var(--surface-low)] hover:border-[var(--brass)]';
          let badge: React.ReactNode = null;
          if (revealed) {
            if (opt.isCorrect && picked) {
              cls = 'border-[var(--teal)] bg-[var(--teal-bg)]/60';
              badge = <Badge icon={<CheckCircle2 className="w-3.5 h-3.5" />} text="Juste (coché)" tone="teal" />;
            } else if (opt.isCorrect && !picked) {
              cls = 'border-[var(--amber)] bg-[var(--amber-bg)]/60';
              badge = <Badge icon={<AlertTriangle className="w-3.5 h-3.5" />} text="Oubli (était vraie)" tone="amber" />;
            } else if (!opt.isCorrect && picked) {
              cls = 'border-[var(--crimson)] bg-[var(--crimson-bg)]/60';
              badge = <Badge icon={<XCircle className="w-3.5 h-3.5" />} text="Erreur (était fausse)" tone="crimson" />;
            } else {
              cls = 'border-[var(--border)] bg-[var(--surface-low)] opacity-80';
              badge = <Badge icon={<CircleDashed className="w-3.5 h-3.5" />} text="Écartée à raison" tone="muted" />;
            }
          } else if (picked) {
            cls = 'border-[var(--navy)] ring-2 ring-[var(--brass)] bg-[var(--surface)]/60';
          }

          return (
            <div key={idx} className={`rounded border transition ${cls}`}>
              <button
                type="button"
                disabled={revealed || !onToggle}
                onClick={() => onToggle?.(idx)}
                className="w-full text-left p-3 flex items-start gap-3 cursor-pointer disabled:cursor-default"
              >
                <span
                  className={`mt-0.5 w-6 h-6 shrink-0 rounded border flex items-center justify-center font-mono-num text-xs font-bold ${
                    picked ? 'bg-[#14213d] text-[#f7f4ec] border-[#14213d]' : 'border-[var(--border)]'
                  }`}
                >
                  {opt.letter}
                </span>
                <span className="text-sm flex-1">{opt.text}</span>
                {badge}
              </button>
              {revealed && (
                <div className="px-3 pb-3 pl-12 text-xs text-[var(--ink-muted)]">{opt.explanation}</div>
              )}
            </div>
          );
        })}
      </div>

      {revealed && (
        <div
          className={`p-4 rounded border space-y-2 text-sm ${
            correct ? 'border-[var(--teal)] bg-[var(--teal-bg)]/40' : 'border-[var(--crimson)] bg-[var(--crimson-bg)]/40'
          }`}
        >
          <div className="font-bold">
            {correct ? '✓ Question réussie (1 point)' : '✗ Question perdue (0 point — barème tout ou rien)'}
          </div>
          <div>
            <strong>Règle :</strong> {question.ruleSummary}
          </div>
          <div className="text-[var(--crimson)]">
            <strong>Le mot / détail piège :</strong> {question.trapWordOrDetail}
          </div>
          <div className="text-[var(--teal)]">
            <strong>Le repérer la prochaine fois :</strong> {question.howToSpotNextTime}
          </div>
          {chapter && (
            <Link
              href={`/cours/${chapter.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--navy)] underline"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Revoir le chapitre {chapter.number} — {chapter.title}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

function Badge({ icon, text, tone }: { icon: React.ReactNode; text: string; tone: 'teal' | 'amber' | 'crimson' | 'muted' }) {
  const map = {
    teal: 'bg-[var(--teal-bg)] text-[var(--teal)]',
    amber: 'bg-[var(--amber-bg)] text-[var(--amber)]',
    crimson: 'bg-[var(--crimson-bg)] text-[var(--crimson)]',
    muted: 'bg-[var(--surface)] text-[var(--ink-muted)]',
  };
  return (
    <span className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${map[tone]}`}>
      {icon}
      {text}
    </span>
  );
}
