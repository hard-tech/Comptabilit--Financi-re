'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  AlertOctagon,
  CheckCircle2,
  Download,
  Filter,
  Play,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { ErrorCategory, ExamTheme } from '@/types/accounting';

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

export default function ErreursPage() {
  const { state, updateErrorCategory, markErrorResolved } = useProgress();
  const [themeFilter, setThemeFilter] = useState<'ALL' | ExamTheme>('ALL');
  const [catFilter, setCatFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ACTIVE' | 'RESOLVED' | 'ALL'>('ACTIVE');

  const activeErrors = useMemo(() => state.errors.filter((e) => !e.resolved), [state.errors]);

  const categoryBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const e of activeErrors) {
      counts[e.category] = (counts[e.category] ?? 0) + e.count;
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [activeErrors]);

  const filteredErrors = useMemo(() => {
    return state.errors.filter((e) => {
      if (statusFilter === 'ACTIVE' && e.resolved) return false;
      if (statusFilter === 'RESOLVED' && !e.resolved) return false;
      if (themeFilter !== 'ALL' && e.theme !== themeFilter) return false;
      if (catFilter !== 'ALL' && e.category !== catFilter) return false;
      return true;
    });
  }, [state.errors, statusFilter, themeFilter, catFilter]);

  const handleExportTxt = () => {
    const lines = [
      'CARNET PERSONNEL DES ERREURS — COMPTABILITÉ FINANCIÈRE L1 SORBONNE',
      `Généré le : ${new Date().toLocaleDateString('fr-FR')}`,
      `Erreurs actives à retravailler : ${activeErrors.length}`,
      '====================================================================',
      '',
      ...state.errors.map(
        (e, i) =>
          `${i + 1}. [${e.theme}] [${e.category}] (Reproduite ${e.count}x) — ${
            e.resolved ? 'CORRIGÉE' : 'À RETRAVAILLER'
          }\n   Question : ${e.title}\n   Ma réponse : ${e.userAnswerSummary}\n   Bonne réponse : ${
            e.correctAnswerSummary
          }\n   Règle à retenir : ${e.ruleToRetain}\n`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'carnet_erreurs_compta_l1_sorbonne.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sorbonne-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
              Diagnostic Personnel &amp; Remédiation Ciblée
            </div>
            <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">
              Espace Erreurs : Comprendre ce qui vous fait perdre des points
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-3xl">
              Au QCM « tout ou rien » de Paris 1, éliminer vos erreurs récurrentes est le levier le plus rapide pour gagner 4 à 6 points sur 20. Chaque erreur commise en QCM, en exercice, en calcul ou en partiel blanc est enregistrée et classée ici.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activeErrors.some((e) => e.sourceType === 'qcm' || e.sourceType === 'partiel') && (
              <Link
                href="/qcm?mode=errors"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[var(--crimson)] text-white text-xs font-bold uppercase tracking-wider hover:opacity-90 transition"
              >
                <Play className="w-4 h-4" />
                Réviser uniquement mes erreurs ({activeErrors.filter((e) => e.sourceType === 'qcm' || e.sourceType === 'partiel').length})
              </Link>
            )}
            <button
              type="button"
              onClick={handleExportTxt}
              disabled={state.errors.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs font-semibold hover:bg-[var(--surface)] disabled:opacity-40 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Exporter mon carnet (.txt)
            </button>
          </div>
        </div>

        {/* Category Breakdown */}
        {categoryBreakdown.length > 0 && (
          <div className="mt-5 pt-4 border-t border-[var(--border)]">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
              Vos principales causes de perte de points (pondérées par récidive) :
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {categoryBreakdown.slice(0, 4).map(([cat, cnt]) => (
                <div
                  key={cat}
                  onClick={() => setCatFilter(cat === catFilter ? 'ALL' : cat)}
                  className="p-3 rounded bg-[var(--crimson-bg)]/50 border border-[var(--crimson)]/30 cursor-pointer hover:border-[var(--crimson)] transition"
                >
                  <div className="text-xs font-semibold text-[var(--ink)]">{cat}</div>
                  <div className="font-mono-num text-lg font-bold text-[var(--crimson)] mt-0.5">
                    {cnt} occurrence{cnt > 1 ? 's' : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="sorbonne-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ['ACTIVE', `À retravailler (${activeErrors.length})`],
              ['RESOLVED', `Corrigées (${state.errors.filter((e) => e.resolved).length})`],
              ['ALL', `Historique complet (${state.errors.length})`],
            ] as const
          ).map(([st, label]) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#14213d] text-[#f7f4ec]'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Filter className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
          <select
            value={themeFilter}
            onChange={(e) => setThemeFilter(e.target.value as 'ALL' | ExamTheme)}
            className="px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] font-medium"
          >
            <option value="ALL">Tous les thèmes</option>
            <option value="T1">Thème 1 — Écritures courantes</option>
            <option value="T2">Thème 2 — Inventaire</option>
            <option value="T3">Thème 3 — Analyse &amp; IFRS</option>
          </select>

          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] font-medium"
          >
            <option value="ALL">Toutes les catégories d’erreur</option>
            {ERROR_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Error Cards */}
      {filteredErrors.length === 0 ? (
        <div className="sorbonne-card p-10 text-center space-y-2">
          <ShieldAlert className="w-10 h-10 mx-auto text-[var(--teal)]" />
          <div className="font-serif-title text-lg font-semibold">
            {state.errors.length === 0
              ? 'Aucune erreur enregistrée pour le moment'
              : 'Aucune erreur dans cette sélection'}
          </div>
          <p className="text-xs text-[var(--ink-muted)] max-w-md mx-auto">
            Lancez une série de QCM, un exercice d’écriture au journal ou un partiel blanc : chaque erreur sera disséquée et archivée automatiquement ici.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredErrors.map((err) => (
            <div key={err.id} className="sorbonne-card p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono-num font-bold bg-[#14213d] text-[#f7f4ec]">
                    {err.theme}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold uppercase bg-[var(--surface)] text-[var(--ink-muted)]">
                    {err.sourceType}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1 ${
                      err.count > 1
                        ? 'bg-[var(--crimson-bg)] text-[var(--crimson)]'
                        : 'bg-[var(--amber-bg)] text-[var(--amber)]'
                    }`}
                  >
                    <AlertOctagon className="w-3 h-3" />
                    Reproduite {err.count} fois
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={err.category}
                    onChange={(e) => updateErrorCategory(err.id, e.target.value as ErrorCategory)}
                    className="px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs font-semibold"
                    title="Requalifier la cause exacte de mon erreur"
                  >
                    {ERROR_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => markErrorResolved(err.id, !err.resolved)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                      err.resolved
                        ? 'bg-[var(--surface)] text-[var(--ink-muted)]'
                        : 'bg-[var(--teal-bg)] text-[var(--teal)]'
                    }`}
                  >
                    {err.resolved ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" /> Remettre à réviser
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Marquer comprise
                      </>
                    )}
                  </button>
                </div>
              </div>

              <h3 className="font-medium text-sm sm:text-base">{err.title}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded bg-[var(--crimson-bg)]/50 border border-[var(--crimson)]/30">
                  <span className="font-bold uppercase text-[10px] tracking-wider text-[var(--crimson)]">
                    Votre réponse erronée
                  </span>
                  <p className="mt-1 font-medium">{err.userAnswerSummary}</p>
                </div>
                <div className="p-3 rounded bg-[var(--teal-bg)]/50 border border-[var(--teal)]/30">
                  <span className="font-bold uppercase text-[10px] tracking-wider text-[var(--teal)]">
                    Réponse exacte attendue
                  </span>
                  <p className="mt-1 font-medium">{err.correctAnswerSummary}</p>
                </div>
              </div>

              <div className="p-3.5 rounded bg-[var(--surface)]/60 border border-[var(--border)] text-xs space-y-1.5">
                <div>
                  <strong>Explication :</strong> {err.explanation}
                </div>
                <div className="text-[var(--navy)] font-semibold">
                  <strong>Règle à retenir absolument :</strong> {err.ruleToRetain}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
