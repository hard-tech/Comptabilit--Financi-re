'use client';

import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Lightbulb,
  MessageCircleQuestion,
  RefreshCw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { TUTOR_TOPICS } from '@/data/tutorTopics';
import { JournalTable } from '@/components/JournalTable';
import { useProgress } from '@/context/ProgressContext';
import type { ExamTheme } from '@/types/accounting';

export default function ComprendrePage() {
  const { recordExerciseSuccess } = useProgress();
  const [themeFilter, setThemeFilter] = useState<'ALL' | ExamTheme>('ALL');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(TUTOR_TOPICS[0]?.id ?? '');
  const [showAlt, setShowAlt] = useState(false);
  const [miniChoice, setMiniChoice] = useState<number | null>(null);
  const [miniSubmitted, setMiniSubmitted] = useState(false);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TUTOR_TOPICS.filter((t) => {
      if (themeFilter !== 'ALL' && t.theme !== themeFilter) return false;
      if (!q) return true;
      return (
        t.question.toLowerCase().includes(q) ||
        t.simpleExplanation.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [themeFilter, search]);

  const currentTopic =
    filteredTopics.find((t) => t.id === selectedId) ?? filteredTopics[0] ?? TUTOR_TOPICS[0];

  const handleSelectTopic = (id: string) => {
    setSelectedId(id);
    setShowAlt(false);
    setMiniChoice(null);
    setMiniSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sorbonne-card p-6 space-y-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
            Professeur Particulier Interactif • Méthode en 7 Étapes
          </div>
          <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">
            Espace Comprendre : « Je ne comprends pas… »
          </h2>
          <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-3xl">
            Sélectionnez n’importe quelle difficulté de L1 Gestion : chaque explication suit une pédagogie progressive (explication simple → règle exacte → raisonnement → exemple chiffré → écriture → méthode → mini-vérification), avec un bouton <strong>« Explique autrement »</strong> pour changer d’angle.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', 'T1', 'T2', 'T3'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setThemeFilter(t)}
              className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                themeFilter === t
                  ? 'bg-[#14213d] text-[#f7f4ec]'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)]'
              }`}
            >
              {t === 'ALL'
                ? `Toutes les notions (${TUTOR_TOPICS.length})`
                : t === 'T1'
                ? 'Thème 1 — Écritures courantes'
                : t === 'T2'
                ? 'Thème 2 — Inventaire'
                : 'Thème 3 — Analyse & IFRS'}
            </button>
          ))}
          <div className="relative ml-auto">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[var(--ink-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ex : débit, 411, TVA, 603, CCA, CAF..."
              className="pl-8 pr-3 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs w-64"
            />
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Questions List */}
        <aside className="lg:col-span-4 space-y-2 max-h-[75vh] overflow-y-auto pr-1">
          {filteredTopics.map((topic) => {
            const active = currentTopic?.id === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleSelectTopic(topic.id)}
                className={`w-full text-left sorbonne-panel p-3.5 transition cursor-pointer ${
                  active
                    ? 'ring-2 ring-[var(--brass)] bg-[var(--surface)]/60'
                    : 'hover:border-[var(--brass)]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-[var(--brass)]">{topic.theme}</span>
                  <span className="text-[var(--ink-muted)]">{topic.tags.slice(0, 2).join(' • ')}</span>
                </div>
                <div className="text-sm font-semibold mt-1 leading-snug">{topic.question}</div>
              </button>
            );
          })}
          {filteredTopics.length === 0 && (
            <div className="sorbonne-panel p-4 text-xs text-[var(--ink-muted)]">
              Aucune notion trouvée pour cette recherche.
            </div>
          )}
        </aside>

        {/* Detailed 7-step Tutor Panel */}
        {currentTopic && (
          <article className="lg:col-span-8 space-y-4">
            <div className="sorbonne-card p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--brass)]">
                    <MessageCircleQuestion className="w-4 h-4" />
                    {currentTopic.theme} • Explication guidée
                  </span>
                  <h3 className="font-serif-title text-xl sm:text-2xl mt-1">
                    {currentTopic.question}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAlt((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold uppercase tracking-wider transition cursor-pointer shrink-0 ${
                    showAlt
                      ? 'bg-[var(--amber)] text-white'
                      : 'bg-[var(--brass-soft)] text-[var(--amber)] border border-[var(--brass)]'
                  }`}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {showAlt ? 'Revenir à la version principale' : 'Explique autrement'}
                </button>
              </div>

              {/* Alternative Explanation Box when toggled */}
              {showAlt && (
                <div className="p-5 rounded border-2 border-[var(--brass)] bg-[var(--brass-soft)]/70 space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 font-bold text-[var(--amber)]">
                    <Sparkles className="w-4 h-4" />
                    Autre approche : {currentTopic.altExplanation.analogyTitle}
                  </div>
                  <p className="leading-relaxed">{currentTopic.altExplanation.analogyText}</p>
                  <div className="p-3 rounded bg-[var(--surface-low)] border border-[var(--border)] text-xs">
                    <strong>Nouvel exemple concret :</strong> {currentTopic.altExplanation.secondExample}
                  </div>
                </div>
              )}

              {/* Step 1: Explication très simple */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--brass)] flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" /> 1. Explication très simple
                </div>
                <p className="text-sm leading-relaxed">{currentTopic.simpleExplanation}</p>
              </div>

              {/* Step 2: Règle comptable exacte */}
              <div className="p-4 rounded bg-[var(--surface)]/60 border-l-4 border-[var(--navy)] space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
                  2. Règle comptable exacte (PCG 2025 / Sorbonne)
                </div>
                <p className="text-sm font-medium">{currentTopic.exactRule}</p>
              </div>

              {/* Step 3: Raisonnement logique */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--brass)]">
                  3. Raisonnement logique étape par étape
                </div>
                <ol className="list-decimal pl-5 space-y-1.5 text-sm">
                  {currentTopic.logicalReasoning.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ol>
              </div>

              {/* Step 4: Exemple concret chiffré */}
              <div className="p-4 rounded border border-[var(--border)] bg-[var(--surface-low)] space-y-2 text-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--brass)]">
                  4. Exemple concret avec des montants
                </div>
                <p>{currentTopic.concreteExample.scenario}</p>
                <div className="p-2.5 rounded bg-[var(--surface)] font-mono-num text-xs">
                  {currentTopic.concreteExample.calculation}
                </div>
              </div>

              {/* Step 5: Écriture comptable */}
              {currentTopic.journalEntry && currentTopic.journalEntry.rows.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--brass)]">
                    5. Écriture comptable associée
                  </div>
                  <JournalTable
                    title={currentTopic.journalEntry.title}
                    rows={currentTopic.journalEntry.rows}
                  />
                </div>
              )}

              {/* Step 6: Méthode à appliquer en exercice */}
              <div className="p-4 rounded bg-[var(--teal-bg)]/50 border border-[var(--teal)]/30 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--teal)] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" /> 6. Méthode à appliquer dans un exercice ou un QCM
                </div>
                <ol className="list-decimal pl-5 space-y-1 text-sm">
                  {currentTopic.methodSteps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
              </div>

              {/* Step 7: Petit exercice pour vérifier la compréhension */}
              <div className="p-5 rounded border border-[var(--border)] bg-[var(--surface)]/40 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
                  7. Vérifiez immédiatement que vous avez compris
                </div>
                <p className="text-sm font-medium">{currentTopic.miniCheck.prompt}</p>
                <div className="space-y-2">
                  {currentTopic.miniCheck.options.map((opt, idx) => {
                    const picked = miniChoice === idx;
                    const right = idx === currentTopic.miniCheck.correctIndex;
                    let cls = 'border-[var(--border)] bg-[var(--surface-low)] hover:border-[var(--brass)]';
                    if (miniSubmitted) {
                      if (right) cls = 'border-[var(--teal)] bg-[var(--teal-bg)]/60';
                      else if (picked) cls = 'border-[var(--crimson)] bg-[var(--crimson-bg)]/60';
                    } else if (picked) {
                      cls = 'border-[var(--navy)] ring-2 ring-[var(--brass)]';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={miniSubmitted}
                        onClick={() => setMiniChoice(idx)}
                        className={`w-full text-left p-3 rounded border text-sm transition cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {!miniSubmitted ? (
                  <button
                    type="button"
                    disabled={miniChoice === null}
                    onClick={() => {
                      setMiniSubmitted(true);
                      if (miniChoice === currentTopic.miniCheck.correctIndex) {
                        recordExerciseSuccess(1);
                      }
                    }}
                    className="px-4 py-2 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold uppercase tracking-wider disabled:opacity-40 cursor-pointer"
                  >
                    Vérifier ma compréhension
                  </button>
                ) : (
                  <div
                    className={`p-3.5 rounded text-xs flex items-start gap-2 ${
                      miniChoice === currentTopic.miniCheck.correctIndex
                        ? 'bg-[var(--teal-bg)] text-[var(--teal)]'
                        : 'bg-[var(--crimson-bg)] text-[var(--crimson)]'
                    }`}
                  >
                    {miniChoice === currentTopic.miniCheck.correctIndex ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <strong>
                        {miniChoice === currentTopic.miniCheck.correctIndex
                          ? 'Parfait, notion comprise ! '
                          : 'Pas tout à fait : '}
                      </strong>
                      {currentTopic.miniCheck.feedback}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
