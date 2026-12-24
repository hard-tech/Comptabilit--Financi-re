'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  Timer,
} from 'lucide-react';
import { QCM_BANK } from '@/data/qcmBank';
import { generateDynamicQcmBatch } from '@/data/qcmGenerator';
import { getChapterById, THEME_LABELS } from '@/data/allCourses';
import { isAnswerCorrect, QcmQuestionView } from '@/components/QcmQuestionView';
import { useProgress } from '@/context/ProgressContext';
import type { ActiveExamSession, ExamTheme, MockExamResult, QcmQuestion } from '@/types/accounting';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOfficialExam(preset: 'standard' | 'pcg2025' | 'hard' | 'dynamic' | 'sprint'): {
  title: string;
  mode: 'partiel' | 'sprint';
  durationSeconds: number;
  questions: QcmQuestion[];
} {
  const byTheme = (t: ExamTheme) => QCM_BANK.filter((q) => q.theme === t);

  if (preset === 'sprint') {
    const qs = [
      ...shuffle(byTheme('T1')).slice(0, 4),
      ...shuffle(byTheme('T2')).slice(0, 3),
      ...shuffle(byTheme('T3')).slice(0, 3),
    ];
    return {
      title: 'Mode Sprint Chronométré (10 QCM — 25 min)',
      mode: 'sprint',
      durationSeconds: 25 * 60,
      questions: qs,
    };
  }

  if (preset === 'dynamic') {
    const qs = [
      ...shuffle(byTheme('T1')).slice(0, 7),
      ...generateDynamicQcmBatch(3, 'T1'),
      ...shuffle(byTheme('T2')).slice(0, 7),
      ...generateDynamicQcmBatch(3, 'T2'),
      ...shuffle(byTheme('T3')).slice(0, 7),
      ...generateDynamicQcmBatch(3, 'T3'),
    ];
    return {
      title: 'Partiel Blanc Dynamique Inédit (30 QCM — 1h30)',
      mode: 'partiel',
      durationSeconds: 90 * 60,
      questions: qs,
    };
  }

  if (preset === 'standard') {
    return {
      title: 'Partiel Blanc n°1 — Sujet Standard Sorbonne (30 QCM)',
      mode: 'partiel',
      durationSeconds: 90 * 60,
      questions: [
        ...byTheme('T1').slice(0, 10),
        ...byTheme('T2').slice(0, 10),
        ...byTheme('T3').slice(0, 10),
      ],
    };
  }

  if (preset === 'pcg2025') {
    return {
      title: 'Partiel Blanc n°2 — Focus Réforme PCG 2025 & Inventaire (30 QCM)',
      mode: 'partiel',
      durationSeconds: 90 * 60,
      questions: [
        ...byTheme('T1').slice(10, 20),
        ...byTheme('T2').slice(10, 20),
        ...byTheme('T3').slice(10, 20),
      ],
    };
  }

  // hard: prioritize difficulty 3 traps
  const pickHard = (t: ExamTheme) =>
    [...byTheme(t)].sort((a, b) => b.difficulty - a.difficulty).slice(0, 10);
  return {
    title: 'Partiel Blanc n°3 — Niveau Final Difficile & Pièges (30 QCM)',
    mode: 'partiel',
    durationSeconds: 90 * 60,
    questions: [...pickHard('T1'), ...pickHard('T2'), ...pickHard('T3')],
  };
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function PartielPage() {
  const { state, hydrated, saveActiveExam, recordMockExam, recordQcmAttempt, logError } =
    useProgress();

  const [session, setSession] = useState<ActiveExamSession | null>(null);
  const [finishedReport, setFinishedReport] = useState<{
    result: MockExamResult;
    questions: QcmQuestion[];
    answers: Record<string, number[]>;
    timePerQuestion: Record<string, number>;
  } | null>(null);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  // Restore saved active exam once hydrated
  useEffect(() => {
    if (hydrated && state.activeExam && !session && !finishedReport) {
      setSession(state.activeExam);
    }
  }, [hydrated, state.activeExam, session, finishedReport]);

  // Countdown timer + auto-save every 5 seconds
  useEffect(() => {
    if (!session) return;
    const interval = setInterval(() => {
      setSession((prev) => {
        if (!prev) return null;
        const nextRem = Math.max(0, prev.remainingSeconds - 1);
        const curQ = prev.questions[prev.currentIndex];
        const nextTimes = curQ
          ? { ...prev.timePerQuestion, [curQ.id]: (prev.timePerQuestion[curQ.id] ?? 0) + 1 }
          : prev.timePerQuestion;
        const updated: ActiveExamSession = {
          ...prev,
          remainingSeconds: nextRem,
          timePerQuestion: nextTimes,
        };
        if (nextRem % 5 === 0) {
          saveActiveExam(updated);
        }
        return updated;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [session, saveActiveExam]);

  // Auto-submit if time hits 0
  useEffect(() => {
    if (session && session.remainingSeconds === 0) {
      handleFinishExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.remainingSeconds]);

  const startPreset = (preset: 'standard' | 'pcg2025' | 'hard' | 'dynamic' | 'sprint') => {
    const built = buildOfficialExam(preset);
    const fresh: ActiveExamSession = {
      examId: `exam_${Date.now()}`,
      examTitle: built.title,
      mode: built.mode,
      questions: built.questions,
      answers: {},
      flagged: {},
      currentIndex: 0,
      remainingSeconds: built.durationSeconds,
      totalDurationSeconds: built.durationSeconds,
      timePerQuestion: {},
      startedAt: Date.now(),
    };
    setFinishedReport(null);
    setConfirmSubmit(false);
    setSession(fresh);
    saveActiveExam(fresh);
  };

  const toggleAnswer = (qId: string, optIdx: number) => {
    setSession((prev) => {
      if (!prev) return null;
      const cur = prev.answers[qId] ?? [];
      const next = cur.includes(optIdx) ? cur.filter((i) => i !== optIdx) : [...cur, optIdx];
      const updated = { ...prev, answers: { ...prev.answers, [qId]: next } };
      saveActiveExam(updated);
      return updated;
    });
  };

  const toggleFlag = (qId: string) => {
    setSession((prev) => {
      if (!prev) return null;
      const updated = { ...prev, flagged: { ...prev.flagged, [qId]: !prev.flagged[qId] } };
      saveActiveExam(updated);
      return updated;
    });
  };

  const handleFinishExam = () => {
    if (!session) return;
    const themeScores: MockExamResult['themeScores'] = {
      T1: { correct: 0, total: 0 },
      T2: { correct: 0, total: 0 },
      T3: { correct: 0, total: 0 },
    };
    let totalCorrect = 0;
    const missedIds: string[] = [];

    for (const q of session.questions) {
      const sel = session.answers[q.id] ?? [];
      const ok = isAnswerCorrect(q, sel);
      themeScores[q.theme].total += 1;
      recordQcmAttempt(q.id, q.theme, ok);

      if (ok) {
        totalCorrect += 1;
        themeScores[q.theme].correct += 1;
      } else {
        missedIds.push(q.id);
        const userLetters = sel
          .slice()
          .sort((a, b) => a - b)
          .map((i) => q.options[i]?.letter)
          .join(', ');
        const rightLetters = q.options
          .filter((o) => o.isCorrect)
          .map((o) => o.letter)
          .join(', ');

        logError({
          sourceType: 'partiel',
          questionId: q.id,
          theme: q.theme,
          chapterId: q.chapterId,
          title: q.stem,
          userAnswerSummary: userLetters ? `Coché : ${userLetters}` : 'Aucune réponse',
          correctAnswerSummary: `Attendu : ${rightLetters}`,
          explanation: q.trapWordOrDetail,
          ruleToRetain: q.ruleSummary,
          category: q.defaultErrorCategory,
        });
      }
    }

    const totalQ = session.questions.length;
    const gradeOn20 = Number(((totalCorrect / totalQ) * 20).toFixed(2));
    const durationUsed = session.totalDurationSeconds - session.remainingSeconds;

    const savedResult = recordMockExam({
      examTitle: session.examTitle,
      scoreOn30: totalCorrect,
      gradeOn20,
      totalQuestions: totalQ,
      durationSeconds: durationUsed,
      themeScores,
      missedQuestionIds: missedIds,
    });

    setFinishedReport({
      result: savedResult,
      questions: session.questions,
      answers: session.answers,
      timePerQuestion: session.timePerQuestion,
    });
    setSession(null);
    setConfirmSubmit(false);
  };

  const handleAbortExam = () => {
    setSession(null);
    saveActiveExam(null);
    setConfirmSubmit(false);
  };

  const weakChaptersFromReport = useMemo(() => {
    if (!finishedReport) return [];
    const counts: Record<string, number> = {};
    for (const q of finishedReport.questions) {
      if (finishedReport.result.missedQuestionIds.includes(q.id)) {
        counts[q.chapterId] = (counts[q.chapterId] ?? 0) + 1;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([chId, misses]) => ({ chapter: getChapterById(chId), misses }))
      .filter((x) => x.chapter);
  }, [finishedReport]);

  // ==================== VIEW 1: ACTIVE EXAM ====================
  if (session) {
    const q = session.questions[session.currentIndex];
    const sel = session.answers[q.id] ?? [];
    const answeredCount = session.questions.filter(
      (item) => (session.answers[item.id]?.length ?? 0) > 0
    ).length;
    const urgent = session.remainingSeconds < 300;

    return (
      <div className="space-y-5">
        {/* Top Exam Status Bar */}
        <div className="sorbonne-card p-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--brass)]">
              {session.examTitle} • Aucun document • Aucune calculatrice • Aucun PCG
            </div>
            <div className="text-xs text-[var(--ink-muted)] mt-0.5">
              Répondues : <strong className="font-mono-num">{answeredCount} / {session.questions.length}</strong> • Question actuelle :{' '}
              <strong className="font-mono-num">{session.currentIndex + 1}</strong> ({q.theme})
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded font-mono-num text-lg font-bold ${
                urgent
                  ? 'bg-[var(--crimson)] text-white animate-pulse'
                  : 'bg-[#14213d] text-[#e6c891]'
              }`}
            >
              <Clock className="w-5 h-5" />
              {formatClock(session.remainingSeconds)}
            </div>

            {!confirmSubmit ? (
              <button
                type="button"
                onClick={() => setConfirmSubmit(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-[var(--teal)] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Send className="w-4 h-4" /> Rendre la copie
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleFinishExam}
                  className="px-3.5 py-2 rounded bg-[var(--crimson)] text-white text-xs font-bold cursor-pointer"
                >
                  Confirmer la soumission ({answeredCount}/{session.questions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(false)}
                  className="px-2.5 py-2 rounded bg-[var(--surface)] text-xs font-semibold cursor-pointer"
                >
                  Annuler
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Question + 30-cell Navigator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 sorbonne-card p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
              <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded bg-[#14213d] text-[#f7f4ec]">
                Question {session.currentIndex + 1} / {session.questions.length} — {q.theme}
              </span>
              <button
                type="button"
                onClick={() => toggleFlag(q.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold border cursor-pointer ${
                  session.flagged[q.id]
                    ? 'bg-[var(--amber-bg)] border-[var(--amber)] text-[var(--amber)]'
                    : 'border-[var(--border)] text-[var(--ink-muted)]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {session.flagged[q.id] ? 'Signalée à revoir' : 'Signaler à revoir'}
              </button>
            </div>

            <QcmQuestionView
              question={q}
              selected={sel}
              onToggle={(idx) => toggleAnswer(q.id, idx)}
              revealed={false}
              hideMeta
            />

            <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
              <button
                type="button"
                disabled={session.currentIndex === 0}
                onClick={() =>
                  setSession((s) => (s ? { ...s, currentIndex: Math.max(0, s.currentIndex - 1) } : null))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-[var(--border)] text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Question précédente
              </button>
              <button
                type="button"
                disabled={session.currentIndex === session.questions.length - 1}
                onClick={() =>
                  setSession((s) =>
                    s ? { ...s, currentIndex: Math.min(s.questions.length - 1, s.currentIndex + 1) } : null
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                Question suivante <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 sorbonne-card p-5 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Grille d’examen ({session.questions.length} questions indépendantes)
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {session.questions.map((item, i) => {
                const hasAns = (session.answers[item.id]?.length ?? 0) > 0;
                const isFlagged = Boolean(session.flagged[item.id]);
                const isCur = i === session.currentIndex;
                let cls = 'bg-[var(--surface)] text-[var(--ink)]';
                if (isCur) cls = 'bg-[#14213d] text-[#f7f4ec] ring-2 ring-[var(--brass)]';
                else if (isFlagged) cls = 'bg-[var(--amber-bg)] text-[var(--amber)] border border-[var(--amber)] font-bold';
                else if (hasAns) cls = 'bg-[var(--teal-bg)] text-[var(--teal)] font-bold';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSession((s) => (s ? { ...s, currentIndex: i } : null))}
                    className={`p-2 rounded text-xs font-mono-num cursor-pointer ${cls}`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] space-y-1 border-t border-[var(--border)] pt-3">
              <div>• Vert : réponse enregistrée</div>
              <div>• Orange : signalée à revoir</div>
              <div>• Rappel : 1 à 5 réponses justes ; une seule erreur = 0.</div>
            </div>
            <button
              type="button"
              onClick={handleAbortExam}
              className="w-full py-2 rounded border border-[var(--crimson)]/40 text-[var(--crimson)] text-xs font-semibold hover:bg-[var(--crimson-bg)] cursor-pointer"
            >
              Abandonner sans enregistrer
            </button>
          </aside>
        </div>
      </div>
    );
  }

  // ==================== VIEW 2: POST-EXAM REPORT ====================
  if (finishedReport) {
    const { result, questions, answers } = finishedReport;
    const avgSec = Math.round(result.durationSeconds / Math.max(1, result.totalQuestions));

    return (
      <div className="space-y-6">
        <div className="sorbonne-card p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
                Relevé Officiel de Correction — Barème Tout ou Rien
              </div>
              <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">{result.examTitle}</h2>
            </div>
            <button
              type="button"
              onClick={() => setFinishedReport(null)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Nouveau partiel blanc
            </button>
          </div>

          {/* Scores */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="p-4 rounded bg-[#14213d] text-[#f7f4ec]">
              <div className="text-[10px] uppercase tracking-wider text-[#e6c891]">Note finale</div>
              <div className="font-mono-num text-3xl font-bold mt-1">
                {result.gradeOn20.toFixed(1)} <span className="text-base">/ 20</span>
              </div>
            </div>
            <div className="sorbonne-panel p-4">
              <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Questions validées</div>
              <div className="font-mono-num text-2xl font-bold mt-1">
                {result.scoreOn30} / {result.totalQuestions}
              </div>
            </div>
            {(['T1', 'T2', 'T3'] as const).map((t) => (
              <div key={t} className="sorbonne-panel p-4">
                <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">{t}</div>
                <div className="font-mono-num text-2xl font-bold mt-1">
                  {result.themeScores[t].correct} / {result.themeScores[t].total}
                </div>
              </div>
            ))}
          </div>

          <div className="text-xs text-[var(--ink-muted)] flex flex-wrap gap-4">
            <span>Temps utilisé : <strong className="font-mono-num">{formatClock(result.durationSeconds)}</strong></span>
            <span>Temps moyen / question : <strong className="font-mono-num">{avgSec} s</strong> (cible Sorbonne ≤ 180 s)</span>
          </div>

          {/* Targeted Revision Program Generated from Errors */}
          {weakChaptersFromReport.length > 0 && (
            <div className="p-4 rounded bg-[var(--amber-bg)]/60 border border-[var(--amber)]/40 space-y-2.5">
              <div className="font-bold text-sm text-[var(--amber)] flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" />
                Programme de révision ciblé généré à partir de vos {result.missedQuestionIds.length} erreurs :
              </div>
              <div className="flex flex-wrap gap-2">
                {weakChaptersFromReport.map(({ chapter, misses }) =>
                  chapter ? (
                    <Link
                      key={chapter.id}
                      href={`/cours/${chapter.slug}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[var(--surface-low)] border border-[var(--border)] text-xs font-semibold hover:border-[var(--brass)]"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[var(--brass)]" />
                      Ch.{chapter.number} ({misses} err.) — {chapter.title}
                    </Link>
                  ) : null
                )}
                <Link
                  href="/qcm?mode=errors"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[var(--crimson)] text-white text-xs font-bold"
                >
                  Refaire uniquement mes erreurs →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Full Correction Question by Question */}
        <div className="space-y-4">
          <h3 className="font-serif-title text-xl">Correction détaillée question par question</h3>
          {questions.map((q, idx) => (
            <div key={q.id} className="sorbonne-card p-5">
              <QcmQuestionView
                question={q}
                selected={answers[q.id] ?? []}
                revealed
                index={idx}
                total={questions.length}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==================== VIEW 3: EXAM LAUNCH LOBBY ====================
  return (
    <div className="space-y-6">
      <div className="sorbonne-card p-6 space-y-4">
        <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
          Simulateur d’Épreuve Universitaire • Paris 1 Panthéon-Sorbonne
        </div>
        <h2 className="font-serif-title text-2xl sm:text-3xl">
          Simulateur Réaliste de Partiel (1h30 — 30 Questions)
        </h2>
        <p className="text-sm text-[var(--ink-muted)] max-w-3xl">
          Reproduit fidèlement les conditions du partiel de L1 Gestion : <strong>90 minutes</strong>, <strong>30 questions indépendantes</strong> réparties strictement en <strong>10 Écritures courantes + 10 Inventaire + 10 Analyse financière &amp; IFRS</strong>, barème <strong>tout ou rien</strong> (1 à 5 réponses justes), aucune calculatrice, aucun PCG et aucun cours accessible pendant l’épreuve.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
          <div className="p-3 rounded bg-[var(--surface)]/60 border border-[var(--border)]">
            <strong className="text-[var(--navy)]">Répartition officielle</strong>
            <div className="mt-0.5 text-[var(--ink-muted)]">10 T1 + 10 T2 + 10 T3 (dont ~5 IFRS)</div>
          </div>
          <div className="p-3 rounded bg-[var(--surface)]/60 border border-[var(--border)]">
            <strong className="text-[var(--navy)]">Notation impitoyable</strong>
            <div className="mt-0.5 text-[var(--ink-muted)]">1/30 par question si 100 % exact ; 0 à la moindre erreur (pas de points négatifs)</div>
          </div>
          <div className="p-3 rounded bg-[var(--surface)]/60 border border-[var(--border)]">
            <strong className="text-[var(--navy)]">Sauvegarde automatique</strong>
            <div className="mt-0.5 text-[var(--ink-muted)]">Votre copie et votre chronomètre sont sauvegardés même si vous fermez l’onglet</div>
          </div>
        </div>
      </div>

      {/* Exam Presets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            id: 'standard' as const,
            badge: 'Sujet n°1 • Niveau Standard',
            title: 'Partiel Blanc n°1 — Format Officiel Sorbonne',
            desc: '30 questions calibrées sur les annales 2025–2026 couvrant l’ensemble des fondamentaux des 3 thèmes.',
            meta: '30 QCM • 90 min',
          },
          {
            id: 'pcg2025' as const,
            badge: 'Sujet n°2 • Réforme 2025',
            title: 'Partiel Blanc n°2 — Focus PCG 2025 & Inventaire',
            desc: '30 questions distinctes du sujet n°1, centrées sur les cessions 657/757, régularisations, TSIG et gouvernance IFRS.',
            meta: '30 QCM • 90 min',
          },
          {
            id: 'hard' as const,
            badge: 'Sujet n°3 • Niveau Difficile',
            title: 'Partiel Blanc Final — Pièges du Professeur',
            desc: 'Sélection des questions les plus sélectives (options « Aucune exacte », 5/5 vraies, calculs sans calculatrice, IFRS).',
            meta: '30 QCM • 90 min',
          },
          {
            id: 'dynamic' as const,
            badge: 'Renouvellement Infini',
            title: 'Partiel Blanc Dynamique Inédit',
            desc: 'Combine 21 questions Sorbonne tirées au sort + 9 questions chiffrées générées à la volée avec de nouveaux montants.',
            meta: '30 QCM • 90 min',
          },
          {
            id: 'sprint' as const,
            badge: 'Gestion du Temps',
            title: 'Mode Sprint Rapide (2,5 min / question)',
            desc: '10 questions mélangées (4 T1 + 3 T2 + 3 T3) en 25 minutes pour entraîner votre vitesse de décision.',
            meta: '10 QCM • 25 min',
          },
        ].map((ex) => (
          <div key={ex.id} className="sorbonne-card p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-[var(--brass)] uppercase">{ex.badge}</span>
                <span className="font-mono-num text-[var(--ink-muted)]">{ex.meta}</span>
              </div>
              <h3 className="font-serif-title text-lg">{ex.title}</h3>
              <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{ex.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => startPreset(ex.id)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold uppercase tracking-wider hover:bg-[#1e325c] cursor-pointer"
            >
              <Play className="w-4 h-4" /> Démarrer l’épreuve
            </button>
          </div>
        ))}
      </div>

      {/* History */}
      {state.mockExams.length > 0 && (
        <div className="sorbonne-card p-6 space-y-3">
          <h3 className="font-serif-title text-xl flex items-center gap-2">
            <Award className="w-5 h-5 text-[var(--brass)]" />
            Historique de vos examens blancs ({state.mockExams.length})
          </h3>
          <div className="overflow-x-auto">
            <table className="journal-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Épreuve</th>
                  <th className="num">T1</th>
                  <th className="num">T2</th>
                  <th className="num">T3</th>
                  <th className="num">Score</th>
                  <th className="num">Note / 20</th>
                </tr>
              </thead>
              <tbody>
                {state.mockExams.map((m) => (
                  <tr key={m.id}>
                    <td className="font-mono-num text-xs">{new Date(m.date).toLocaleDateString('fr-FR')}</td>
                    <td className="font-medium text-xs">{m.examTitle}</td>
                    <td className="num">{m.themeScores.T1.correct}/{m.themeScores.T1.total}</td>
                    <td className="num">{m.themeScores.T2.correct}/{m.themeScores.T2.total}</td>
                    <td className="num">{m.themeScores.T3.correct}/{m.themeScores.T3.total}</td>
                    <td className="num">{m.scoreOn30}/{m.totalQuestions}</td>
                    <td className="num font-bold text-[var(--navy)]">{m.gradeOn20.toFixed(1)} / 20</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
