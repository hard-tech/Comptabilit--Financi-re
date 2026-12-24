'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  Filter,
  HelpCircle,
  RefreshCw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { QCM_BANK } from '@/data/qcmBank';
import { generateDynamicQcmBatch } from '@/data/qcmGenerator';
import { PROFESSOR_TRAPS } from '@/data/professorTraps';
import { COURSE_CHAPTERS } from '@/data/allCourses';
import { isAnswerCorrect, QcmQuestionView } from '@/components/QcmQuestionView';
import { useProgress } from '@/context/ProgressContext';
import type { ErrorCategory, ExamTheme, QcmQuestion } from '@/types/accounting';

const ERROR_CATEGORIES: ErrorCategory[] = [
  'Erreur de connaissance',
  'Mauvaise compréhension',
  'Mauvais choix de compte',
  'Inversion débit/crédit',
  'Erreur de calcul',
  'Confusion entre deux notions',
  'Lecture trop rapide',
  "Mauvaise interprétation d'une proposition",
];

function QcmContent() {
  const params = useSearchParams();
  const initialTheme = (params.get('theme') as ExamTheme | null) ?? 'ALL';
  const initialChapter = params.get('chapter') ?? 'ALL';
  const initialMode = params.get('mode') === 'errors' ? 'ERRORS' : 'STATIC';

  const { state, recordQcmAttempt, logError, updateErrorCategory } = useProgress();

  const [mainTab, setMainTab] = useState<'bank' | 'traps'>('bank');
  const [sourceMode, setSourceMode] = useState<'STATIC' | 'GENERATED' | 'MIX' | 'ERRORS'>(initialMode);
  const [themeFilter, setThemeFilter] = useState<'ALL' | ExamTheme>(initialTheme);
  const [diffFilter, setDiffFilter] = useState<'ALL' | 1 | 2 | 3>('ALL');
  const [chapterFilter, setChapterFilter] = useState<string>(initialChapter);
  const [onlyProfessorTraps, setOnlyProfessorTraps] = useState(false);

  const [dynamicPool, setDynamicPool] = useState<QcmQuestion[]>(() => generateDynamicQcmBatch(12));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpts, setSelectedOpts] = useState<number[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [showWhyDialog, setShowWhyDialog] = useState(false);
  const [chosenErrCat, setChosenErrCat] = useState<ErrorCategory>('Confusion entre deux notions');

  // Traps filter
  const [trapTheme, setTrapTheme] = useState<'ALL' | ExamTheme>('ALL');
  const [trapOrigin, setTrapOrigin] = useState<'ALL' | 'OBSERVED' | 'PEDAGO'>('ALL');

  const errorQuestionIds = useMemo(
    () => new Set(state.errors.filter((e) => !e.resolved).map((e) => e.questionId)),
    [state.errors]
  );

  const activeDeck = useMemo(() => {
    let base: QcmQuestion[] = [];
    if (sourceMode === 'STATIC') base = QCM_BANK;
    else if (sourceMode === 'GENERATED') base = dynamicPool;
    else if (sourceMode === 'MIX') base = [...QCM_BANK, ...dynamicPool];
    else {
      base = QCM_BANK.filter((q) => errorQuestionIds.has(q.id));
    }

    return base.filter((q) => {
      if (themeFilter !== 'ALL' && q.theme !== themeFilter) return false;
      if (diffFilter !== 'ALL' && q.difficulty !== diffFilter) return false;
      if (chapterFilter !== 'ALL' && q.chapterId !== chapterFilter) return false;
      if (onlyProfessorTraps && !q.isObservedProfessorTrap) return false;
      return true;
    });
  }, [sourceMode, dynamicPool, errorQuestionIds, themeFilter, diffFilter, chapterFilter, onlyProfessorTraps]);

  const safeIdx = activeDeck.length > 0 ? currentIdx % activeDeck.length : 0;
  const currentQ = activeDeck[safeIdx];

  const resetQuestionState = () => {
    setSelectedOpts([]);
    setRevealed(false);
    setShowWhyDialog(false);
  };

  const handleToggleOption = (idx: number) => {
    if (revealed) return;
    setSelectedOpts((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleValidate = () => {
    if (!currentQ || revealed) return;
    const ok = isAnswerCorrect(currentQ, selectedOpts);
    setRevealed(true);
    setChosenErrCat(currentQ.defaultErrorCategory);
    recordQcmAttempt(currentQ.id, currentQ.theme, ok);

    if (!ok) {
      const userLetters = selectedOpts
        .slice()
        .sort((a, b) => a - b)
        .map((i) => currentQ.options[i]?.letter)
        .join(', ');
      const rightLetters = currentQ.options
        .filter((o) => o.isCorrect)
        .map((o) => o.letter)
        .join(', ');

      logError({
        sourceType: 'qcm',
        questionId: currentQ.id,
        theme: currentQ.theme,
        chapterId: currentQ.chapterId,
        title: currentQ.stem,
        userAnswerSummary: userLetters ? `Propositions cochées : ${userLetters}` : 'Aucune proposition cochée',
        correctAnswerSummary: `Propositions attendues : ${rightLetters}`,
        explanation: currentQ.trapWordOrDetail,
        ruleToRetain: currentQ.ruleSummary,
        category: currentQ.defaultErrorCategory,
      });
    }
  };

  const handleRegenerateDynamic = () => {
    setDynamicPool(generateDynamicQcmBatch(12, themeFilter === 'ALL' ? undefined : themeFilter));
    setCurrentIdx(0);
    resetQuestionState();
  };

  const filteredTraps = useMemo(() => {
    return PROFESSOR_TRAPS.filter((tr) => {
      if (trapTheme !== 'ALL' && tr.theme !== trapTheme) return false;
      if (trapOrigin === 'OBSERVED' && tr.origin !== 'Observé dans les annales Sorbonne') return false;
      if (trapOrigin === 'PEDAGO' && tr.origin === 'Observé dans les annales Sorbonne') return false;
      return true;
    });
  }, [trapTheme, trapOrigin]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sorbonne-card p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
              Format Officiel Cloet–Lefrancq • 1 à 5 Bonnes Réponses • Tout ou Rien
            </div>
            <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">
              Banque de QCM &amp; Pièges du Professeur
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-3xl">
              Entraînez-vous sur <strong>{QCM_BANK.length} QCM rédigés</strong> (issus des vraies annales 2023–2026 et harmonisés PCG 2025) + un <strong>générateur chiffré illimité</strong>. Chaque correction dissèque les 5 propositions a–e et vous aide à identifier pourquoi vous vous êtes trompé.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={() => setMainTab('bank')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer ${
              mainTab === 'bank'
                ? 'bg-[#14213d] text-[#f7f4ec]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)]'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            1. Entraînement QCM ({activeDeck.length} questions)
          </button>
          <button
            type="button"
            onClick={() => setMainTab('traps')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer ${
              mainTab === 'traps'
                ? 'bg-[#14213d] text-[#f7f4ec]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)]'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            2. Pièges du Professeur &amp; Questions Miroirs ({PROFESSOR_TRAPS.length})
          </button>
        </div>
      </div>

      {mainTab === 'bank' ? (
        <div className="space-y-5">
          {/* Filters */}
          <div className="sorbonne-panel p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ['STATIC', `Banque Sorbonne (${QCM_BANK.length})`],
                  ['GENERATED', 'Générateur chiffré infini'],
                  ['MIX', 'Mode Mixte'],
                  ['ERRORS', `Mes erreurs actives (${errorQuestionIds.size})`],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setSourceMode(m);
                    setCurrentIdx(0);
                    resetQuestionState();
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-bold cursor-pointer ${
                    sourceMode === m
                      ? m === 'ERRORS'
                        ? 'bg-[var(--crimson)] text-white'
                        : 'bg-[#14213d] text-[#f7f4ec]'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)]'
                  }`}
                >
                  {label}
                </button>
              ))}

              {(sourceMode === 'GENERATED' || sourceMode === 'MIX') && (
                <button
                  type="button"
                  onClick={handleRegenerateDynamic}
                  className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[var(--teal)] text-white text-xs font-semibold cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Nouveaux QCM chiffrés
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Filter className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
              <select
                value={themeFilter}
                onChange={(e) => {
                  setThemeFilter(e.target.value as 'ALL' | ExamTheme);
                  setCurrentIdx(0);
                  resetQuestionState();
                }}
                className="px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] font-medium"
              >
                <option value="ALL">Les 3 thèmes</option>
                <option value="T1">Thème 1 — Écritures courantes</option>
                <option value="T2">Thème 2 — Opérations d’inventaire</option>
                <option value="T3">Thème 3 — Analyse financière &amp; IFRS</option>
              </select>

              <select
                value={String(diffFilter)}
                onChange={(e) => {
                  setDiffFilter(e.target.value === 'ALL' ? 'ALL' : (Number(e.target.value) as 1 | 2 | 3));
                  setCurrentIdx(0);
                  resetQuestionState();
                }}
                className="px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] font-medium"
              >
                <option value="ALL">Toutes difficultés</option>
                <option value="1">Niveau 1 — Fondamentaux</option>
                <option value="2">Niveau 2 — Application</option>
                <option value="3">Niveau 3 — Pièges du professeur</option>
              </select>

              <select
                value={chapterFilter}
                onChange={(e) => {
                  setChapterFilter(e.target.value);
                  setCurrentIdx(0);
                  resetQuestionState();
                }}
                className="px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] font-medium max-w-[230px]"
              >
                <option value="ALL">Tous les chapitres</option>
                {COURSE_CHAPTERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    Ch.{c.number} — {c.title}
                  </option>
                ))}
              </select>

              <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-[var(--surface)] cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={onlyProfessorTraps}
                  onChange={(e) => {
                    setOnlyProfessorTraps(e.target.checked);
                    setCurrentIdx(0);
                    resetQuestionState();
                  }}
                />
                Pièges observés en annales uniquement
              </label>

              <button
                type="button"
                onClick={() => {
                  if (activeDeck.length <= 1) return;
                  setCurrentIdx(Math.floor(Math.random() * activeDeck.length));
                  resetQuestionState();
                }}
                className="ml-auto inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[var(--surface)] font-semibold hover:bg-[var(--surface-high)] cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" /> Question aléatoire
              </button>
            </div>
          </div>

          {/* Active Question Card */}
          {currentQ ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-9 sorbonne-card p-6 space-y-5">
                <QcmQuestionView
                  question={currentQ}
                  selected={selectedOpts}
                  onToggle={handleToggleOption}
                  revealed={revealed}
                  index={safeIdx}
                  total={activeDeck.length}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentIdx((i) => (i - 1 + activeDeck.length) % activeDeck.length);
                      resetQuestionState();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[var(--border)] text-xs font-semibold cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Précédente
                  </button>

                  {!revealed ? (
                    <button
                      type="button"
                      onClick={handleValidate}
                      disabled={selectedOpts.length === 0}
                      className="px-6 py-2.5 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold uppercase tracking-wider disabled:opacity-40 cursor-pointer"
                    >
                      Corriger (Barème Tout ou Rien)
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      {!isAnswerCorrect(currentQ, selectedOpts) && (
                        <button
                          type="button"
                          onClick={() => setShowWhyDialog((v) => !v)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[var(--amber-bg)] text-[var(--amber)] border border-[var(--amber)]/40 text-xs font-bold cursor-pointer"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          Pourquoi je me suis trompé ?
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentIdx((i) => (i + 1) % activeDeck.length);
                          resetQuestionState();
                        }}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-[var(--teal)] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Question suivante <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* "Pourquoi je me suis trompé ?" Diagnostic Box */}
                {revealed && showWhyDialog && (
                  <div className="p-4 rounded bg-[var(--amber-bg)]/60 border border-[var(--amber)]/40 space-y-3 text-xs">
                    <div className="font-bold text-sm text-[var(--amber)]">
                      Diagnostiquez votre erreur pour l’éliminer durablement :
                    </div>
                    <p>
                      Cette question a été ajoutée à votre <strong>Carnet d’Erreurs</strong>. Quelle est la vraie raison de votre faux pas ?
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {ERROR_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setChosenErrCat(cat);
                            updateErrorCategory(currentQ.id, cat);
                          }}
                          className={`px-2.5 py-1.5 rounded font-semibold cursor-pointer ${
                            chosenErrCat === cat
                              ? 'bg-[#14213d] text-[#f7f4ec]'
                              : 'bg-[var(--surface-low)] border border-[var(--border)]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                    <div className="text-[var(--teal)] font-semibold">
                      ✓ Motif enregistré : « {chosenErrCat} » — vous pourrez filtrer votre carnet sur ce motif précis.
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Matrix */}
              <aside className="lg:col-span-3 sorbonne-card p-4 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Navigation rapide ({activeDeck.length})
                </div>
                <div className="grid grid-cols-5 gap-1.5 max-h-[380px] overflow-y-auto pr-1">
                  {activeDeck.map((q, i) => {
                    const rec = state.qcmHistory[q.id];
                    let cls = 'bg-[var(--surface)] text-[var(--ink)]';
                    if (i === safeIdx) cls = 'bg-[#14213d] text-[#f7f4ec] ring-2 ring-[var(--brass)]';
                    else if (rec?.lastCorrect) cls = 'bg-[var(--teal-bg)] text-[var(--teal)] font-bold';
                    else if (rec && !rec.lastCorrect) cls = 'bg-[var(--crimson-bg)] text-[var(--crimson)] font-bold';
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setCurrentIdx(i);
                          resetQuestionState();
                        }}
                        className={`p-1.5 rounded text-xs font-mono-num cursor-pointer ${cls}`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] space-y-1 pt-2 border-t border-[var(--border)]">
                  <div>• Vert : réussie</div>
                  <div>• Rouge : à retravailler</div>
                  <div>• Gris : non tentée</div>
                </div>
              </aside>
            </div>
          ) : (
            <div className="sorbonne-card p-10 text-center space-y-2">
              <Sparkles className="w-8 h-8 mx-auto text-[var(--teal)]" />
              <div className="font-semibold">
                {sourceMode === 'ERRORS'
                  ? 'Bravo ! Vous n’avez aucune erreur QCM active dans cette sélection.'
                  : 'Aucune question ne correspond à ces filtres.'}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSourceMode('STATIC');
                  setThemeFilter('ALL');
                  setDiffFilter('ALL');
                  setChapterFilter('ALL');
                  setOnlyProfessorTraps(false);
                }}
                className="text-xs underline cursor-pointer"
              >
                Réinitialiser tous les filtres
              </button>
            </div>
          )}
        </div>
      ) : (
        /* TAB 2: PROFESSOR TRAPS & MIRROR QUESTIONS */
        <div className="space-y-4">
          <div className="sorbonne-panel p-4 flex flex-wrap items-center gap-2 text-xs">
            {(['ALL', 'T1', 'T2', 'T3'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTrapTheme(t)}
                className={`px-3 py-1.5 rounded font-semibold cursor-pointer ${
                  trapTheme === t ? 'bg-[#14213d] text-[#f7f4ec]' : 'bg-[var(--surface)] text-[var(--ink-muted)]'
                }`}
              >
                {t === 'ALL' ? 'Tous les thèmes' : t}
              </button>
            ))}
            <select
              value={trapOrigin}
              onChange={(e) => setTrapOrigin(e.target.value as 'ALL' | 'OBSERVED' | 'PEDAGO')}
              className="ml-auto px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] font-medium"
            >
              <option value="ALL">Toutes origines (Annales + Pédagogiques)</option>
              <option value="OBSERVED">Observés dans les vraies annales Sorbonne</option>
              <option value="PEDAGO">Pièges pédagogiques complémentaires</option>
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredTraps.map((trap) => (
              <div key={trap.id} className="sorbonne-card p-5 space-y-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="px-2 py-0.5 rounded bg-[#14213d] text-[#f7f4ec]">{trap.theme}</span>
                  <span
                    className={`px-2 py-0.5 rounded ${
                      trap.origin === 'Observé dans les annales Sorbonne'
                        ? 'bg-[var(--crimson-bg)] text-[var(--crimson)]'
                        : 'bg-[var(--amber-bg)] text-[var(--amber)]'
                    }`}
                  >
                    {trap.origin}
                  </span>
                </div>

                <h3 className="font-serif-title text-lg font-semibold">{trap.title}</h3>
                <div className="text-[11px] text-[var(--ink-muted)]">Source : {trap.sourceRef}</div>

                <div className="flex flex-wrap gap-1.5">
                  {trap.triggerWords.map((w, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-[var(--brass-soft)] text-[var(--amber)] font-mono-num text-[11px] font-semibold">
                      « {w} »
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-2 text-xs">
                  <div className="p-2.5 rounded bg-[var(--crimson-bg)]/50">
                    <strong className="text-[var(--crimson)]">Réflexe erroné :</strong> {trap.whatStudentThinks}
                  </div>
                  <div className="p-2.5 rounded bg-[var(--teal-bg)]/50">
                    <strong className="text-[var(--teal)]">Raisonnement juste :</strong> {trap.correctReasoning}
                  </div>
                </div>

                {/* Mirror Question: 1 word changes everything */}
                <div className="p-3 rounded border border-[var(--border)] bg-[var(--surface)]/50 space-y-2 text-xs">
                  <div className="font-bold uppercase text-[10px] tracking-wider text-[var(--brass)]">
                    Comparaison Miroir — 1 seul mot change la réponse :
                  </div>
                  <div>
                    <span className="font-semibold">A.</span> « {trap.mirrorComparison.formulationA} » →{' '}
                    <strong className="text-[var(--navy)]">{trap.mirrorComparison.answerA}</strong>
                  </div>
                  <div>
                    <span className="font-semibold">B.</span> « {trap.mirrorComparison.formulationB} » →{' '}
                    <strong className="text-[var(--crimson)]">{trap.mirrorComparison.answerB}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function QcmPage() {
  return (
    <Suspense fallback={<div className="text-sm">Chargement…</div>}>
      <QcmContent />
    </Suspense>
  );
}
