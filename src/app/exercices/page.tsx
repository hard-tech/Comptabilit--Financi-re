'use client';

import React, { useState, useMemo } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  HelpCircle,
  Landmark,
  Layers,
  Plus,
  RefreshCw,
  Scale,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  CAS_ALPHA_SEANCE_4,
  JOURNAL_SELECT_ACCOUNTS,
  LEVEL_1_2_DRILLS,
  PARAMETRIC_JOURNAL_EXERCISES,
} from '@/data/exercisesAndCalculs';
import { JournalTable } from '@/components/JournalTable';
import { useProgress } from '@/context/ProgressContext';

interface DraftLine {
  id: string;
  code: string;
  side: 'D' | 'C';
  amount: string;
}

export default function ExercicesPage() {
  const { state, recordExerciseSuccess, logError } = useProgress();
  const [subMode, setSubMode] = useState<'journal' | 'drills' | 'alpha' | 'financement'>('journal');

  // --- Mode 1: Drills Niveaux 1 & 2 ---
  const [drillLevelFilter, setDrillLevelFilter] = useState<'ALL' | 1 | 2>('ALL');
  const [drillIndex, setDrillIndex] = useState(0);
  const [selectedDrillOption, setSelectedDrillOption] = useState<number | null>(null);
  const [drillSubmitted, setDrillSubmitted] = useState(false);

  const filteredDrills = useMemo(() => {
    return LEVEL_1_2_DRILLS.filter((d) => drillLevelFilter === 'ALL' || d.level === drillLevelFilter);
  }, [drillLevelFilter]);
  const currentDrill = filteredDrills[drillIndex % filteredDrills.length];

  // --- Mode 2: Interactive Journal Builder (Niveaux 3, 4, 5) ---
  const [selectedExId, setSelectedExId] = useState(PARAMETRIC_JOURNAL_EXERCISES[0].id);
  const [variantIdx, setVariantIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [journalSubmitted, setJournalSubmitted] = useState(false);
  const [journalFeedback, setJournalFeedback] = useState<{
    ok: boolean;
    diagnostics: string[];
  } | null>(null);

  const currentExDef =
    PARAMETRIC_JOURNAL_EXERCISES.find((e) => e.id === selectedExId) ??
    PARAMETRIC_JOURNAL_EXERCISES[0];
  const baseVal = currentExDef.variants[variantIdx % currentExDef.variants.length];
  const builtEx = useMemo(() => currentExDef.build(baseVal), [currentExDef, baseVal]);

  const [lines, setLines] = useState<DraftLine[]>([
    { id: 'l1', code: '607', side: 'D', amount: '' },
    { id: 'l2', code: '44566', side: 'D', amount: '' },
    { id: 'l3', code: '512', side: 'C', amount: '' },
    { id: 'l4', code: '401', side: 'C', amount: '' },
  ]);

  const resetJournalLines = (count = 3) => {
    const fresh: DraftLine[] = Array.from({ length: count }, (_, idx) => ({
      id: `line_${Date.now()}_${idx}`,
      code: idx === 0 ? '607' : idx === 1 ? '44566' : '401',
      side: idx < count - 1 ? 'D' : 'C',
      amount: '',
    }));
    setLines(fresh);
    setJournalSubmitted(false);
    setJournalFeedback(null);
    setShowHint(false);
  };

  const handleSelectExercise = (exId: string) => {
    setSelectedExId(exId);
    setVariantIdx(0);
    const def = PARAMETRIC_JOURNAL_EXERCISES.find((e) => e.id === exId);
    const expectedLen = def ? def.build(def.variants[0]).expectedLines.length : 3;
    resetJournalLines(expectedLen);
  };

  const handleRandomizeVariant = () => {
    const nextIdx = (variantIdx + 1) % currentExDef.variants.length;
    setVariantIdx(nextIdx);
    resetJournalLines(builtEx.expectedLines.length);
  };

  const totals = useMemo(() => {
    let debit = 0;
    let credit = 0;
    for (const l of lines) {
      const val = Number(l.amount.replace(/\s/g, '').replace(',', '.')) || 0;
      if (l.side === 'D') debit += val;
      else credit += val;
    }
    return { debit, credit, balanced: debit > 0 && Math.abs(debit - credit) < 0.01 };
  }, [lines]);

  const handleVerifyJournal = () => {
    const diagnostics: string[] = [];
    const parsedUser = lines
      .map((l) => ({
        code: l.code,
        side: l.side,
        amount: Math.round(Number(l.amount.replace(/\s/g, '').replace(',', '.')) || 0),
      }))
      .filter((l) => l.amount > 0);

    if (parsedUser.length === 0) {
      setJournalFeedback({
        ok: false,
        diagnostics: ['Veuillez saisir au moins une ligne avec un montant positif avant de valider.'],
      });
      setJournalSubmitted(true);
      return;
    }

    if (!totals.balanced) {
      diagnostics.push(
        `Déséquilibre de la partie double : Total Débit (${totals.debit.toLocaleString('fr-FR')} €) ≠ Total Crédit (${totals.credit.toLocaleString('fr-FR')} €).`
      );
    }

    // Aggregate same account+side in case user split lines
    const expected = builtEx.expectedLines;
    let allMatched = totals.balanced && parsedUser.length === expected.length;

    for (const exp of expected) {
      const exact = parsedUser.find(
        (u) => u.code === exp.code && u.side === exp.side && Math.abs(u.amount - exp.amount) <= 1
      );
      if (!exact) {
        allMatched = false;
        const invertedSide = parsedUser.find((u) => u.code === exp.code && u.side !== exp.side);
        const wrongAmount = parsedUser.find((u) => u.code === exp.code && u.side === exp.side);
        if (invertedSide) {
          diagnostics.push(
            `Inversion Débit/Crédit sur le compte ${exp.code} (${exp.label}) : vous l'avez placé au ${
              invertedSide.side === 'D' ? 'Débit' : 'Crédit'
            } au lieu du ${exp.side === 'D' ? 'Débit' : 'Crédit'}.`
          );
        } else if (wrongAmount) {
          diagnostics.push(
            `Erreur de montant sur le compte ${exp.code} (${exp.label}) : vous avez saisi ${wrongAmount.amount.toLocaleString(
              'fr-FR'
            )} € au lieu de ${exp.amount.toLocaleString('fr-FR')} € (vérifiez HT vs TTC ou le prorata).`
          );
        } else {
          diagnostics.push(
            `Compte attendu manquant : ${exp.code} — ${exp.label} au ${
              exp.side === 'D' ? 'Débit' : 'Crédit'
            } pour ${exp.amount.toLocaleString('fr-FR')} €.`
          );
        }
      }
    }

    for (const u of parsedUser) {
      if (!expected.some((e) => e.code === u.code)) {
        allMatched = false;
        diagnostics.push(`Compte inapproprié utilisé : ${u.code} n'intervient pas dans cette opération.`);
      }
    }

    setJournalFeedback({ ok: allMatched, diagnostics });
    setJournalSubmitted(true);

    if (allMatched) {
      recordExerciseSuccess(currentExDef.level);
    } else {
      const hasInversion = diagnostics.some((d) => d.includes('Inversion Débit/Crédit'));
      const hasWrongAcc = diagnostics.some((d) => d.includes('Compte attendu manquant') || d.includes('Compte inapproprié'));
      logError({
        sourceType: 'exercice',
        questionId: currentExDef.id,
        theme: currentExDef.theme,
        chapterId: currentExDef.chapterId,
        title: `Écriture au journal : ${currentExDef.title}`,
        userAnswerSummary: parsedUser.map((u) => `${u.side} ${u.code}: ${u.amount}€`).join(' | '),
        correctAnswerSummary: expected.map((e) => `${e.side} ${e.code}: ${e.amount}€`).join(' | '),
        explanation: diagnostics.join(' '),
        ruleToRetain: builtEx.rule,
        category: hasInversion
          ? 'Inversion débit/crédit'
          : hasWrongAcc
          ? 'Mauvais choix de compte'
          : 'Erreur de calcul',
      });
    }
  };

  // --- Mode 3: Cas Alpha reveal state ---
  const [revealedAlpha, setRevealedAlpha] = useState<Record<number, boolean>>({});

  // --- Mode 4: Comparateur des 4 modes de financement (Cas Alpha Q13) ---
  const [loanCap, setLoanCap] = useState(150000);
  const [loanRate, setLoanRate] = useState(6);
  const [loanYears, setLoanYears] = useState(5);
  const [leaseFee, setLeaseFee] = useState(33594);

  const loanComparison = useMemo(() => {
    const r = loanRate / 100;
    const n = Math.max(1, loanYears);

    // 1. In fine
    const inFineRows = [];
    let inFineInterestSum = 0;
    for (let y = 1; y <= n; y++) {
      const interest = loanCap * r;
      const amort = y === n ? loanCap : 0;
      inFineInterestSum += interest;
      inFineRows.push({
        year: y,
        crdStart: loanCap,
        interest,
        amort,
        annuity: interest + amort,
      });
    }

    // 2. Amortissement constant
    const constAmort = loanCap / n;
    const constAmortRows = [];
    let constAmortInterestSum = 0;
    for (let y = 1; y <= n; y++) {
      const crdStart = loanCap - (y - 1) * constAmort;
      const interest = crdStart * r;
      constAmortInterestSum += interest;
      constAmortRows.push({
        year: y,
        crdStart,
        interest,
        amort: constAmort,
        annuity: interest + constAmort,
      });
    }

    // 3. Annuité constante
    const constAnnuity =
      r > 0 ? (loanCap * r) / (1 - Math.pow(1 + r, -n)) : loanCap / n;
    const constAnnuityRows = [];
    let crd = loanCap;
    let constAnnuityInterestSum = 0;
    for (let y = 1; y <= n; y++) {
      const interest = crd * r;
      const amort = constAnnuity - interest;
      constAnnuityInterestSum += interest;
      constAnnuityRows.push({
        year: y,
        crdStart: crd,
        interest,
        amort,
        annuity: constAnnuity,
      });
      crd = Math.max(0, crd - amort);
    }

    return {
      inFine: { rows: inFineRows, totalInterest: inFineInterestSum, totalPaid: loanCap + inFineInterestSum },
      constAmort: {
        rows: constAmortRows,
        totalInterest: constAmortInterestSum,
        totalPaid: loanCap + constAmortInterestSum,
      },
      constAnnuity: {
        rows: constAnnuityRows,
        annuity: constAnnuity,
        totalInterest: constAnnuityInterestSum,
        totalPaid: loanCap + constAnnuityInterestSum,
      },
      leaseTotal: leaseFee * n,
    };
  }, [loanCap, loanRate, loanYears, leaseFee]);

  const [selectedScheduleType, setSelectedScheduleType] = useState<
    'inFine' | 'constAmort' | 'constAnnuity'
  >('constAmort');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sorbonne-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
              Pratique Progressive (Niveaux 1 à 5) • Correction Intelligente
            </div>
            <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">
              Atelier d’Exercices, Journal Comptable &amp; Cas Alpha
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-3xl">
              Ne mémorisez jamais mécaniquement une écriture : entraînez-vous à construire le journal équilibré à partir d’un énoncé, variez les montants à l’infini et résolvez le cas complet de synthèse de TD.
            </p>
          </div>

          <div className="sorbonne-panel px-4 py-2.5 text-center">
            <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              Exercices validés
            </div>
            <div className="font-mono-num text-xl font-bold text-[var(--navy)]">
              {state.exercisesSolved}
            </div>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={() => setSubMode('journal')}
            className={`px-3.5 py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer transition ${
              subMode === 'journal'
                ? 'bg-[#14213d] text-[#f7f4ec]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Niveaux 3–5 : Constructeur d’Écritures au Journal
          </button>
          <button
            type="button"
            onClick={() => setSubMode('drills')}
            className={`px-3.5 py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer transition ${
              subMode === 'drills'
                ? 'bg-[#14213d] text-[#f7f4ec]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Niveaux 1–2 : Réflexes Classes &amp; Règles
          </button>
          <button
            type="button"
            onClick={() => setSubMode('alpha')}
            className={`px-3.5 py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer transition ${
              subMode === 'alpha'
                ? 'bg-[#14213d] text-[#f7f4ec]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Cas Pratique Complet : Société Alpha (Séance 4)
          </button>
          <button
            type="button"
            onClick={() => setSubMode('financement')}
            className={`px-3.5 py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer transition ${
              subMode === 'financement'
                ? 'bg-[#14213d] text-[#f7f4ec]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Simulateur des 4 Modes de Financement
          </button>
        </div>
      </div>

      {/* MODE 1: INTERACTIVE JOURNAL BUILDER */}
      {subMode === 'journal' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Exercise Selector Sidebar */}
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] px-1">
              Choisir une situation comptable ({PARAMETRIC_JOURNAL_EXERCISES.length} modèles à variantes)
            </div>
            {PARAMETRIC_JOURNAL_EXERCISES.map((ex) => {
              const active = ex.id === selectedExId;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => handleSelectExercise(ex.id)}
                  className={`w-full text-left sorbonne-panel p-3.5 transition cursor-pointer ${
                    active ? 'ring-2 ring-[var(--brass)] bg-[var(--surface)]/60' : 'hover:border-[var(--brass)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                    <span className="text-[var(--brass)]">
                      Niveau {ex.level} • {ex.theme}
                    </span>
                    <span className="font-mono-num text-[var(--ink-muted)]">
                      {ex.variants.length} variantes
                    </span>
                  </div>
                  <div className="font-semibold text-xs sm:text-sm mt-1">{ex.title}</div>
                </button>
              );
            })}
          </div>

          {/* Interactive Journal Workspace */}
          <div className="lg:col-span-8 space-y-4">
            <div className="sorbonne-card p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded text-xs font-bold bg-[#14213d] text-[#f7f4ec]">
                  Niveau {currentExDef.level} • {currentExDef.theme} • Date : {builtEx.date}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[var(--border)] text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Indice méthodologique
                  </button>
                  <button
                    type="button"
                    onClick={handleRandomizeVariant}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[var(--surface)] text-xs font-semibold hover:bg-[var(--surface-high)] cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Changer les montants
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-serif-title text-xl font-semibold">{currentExDef.title}</h3>
                <p className="mt-2 p-4 rounded bg-[var(--surface)]/50 border-l-4 border-[var(--brass)] text-sm font-medium">
                  {builtEx.prompt}
                </p>
              </div>

              {showHint && (
                <div className="p-3.5 rounded bg-[var(--amber-bg)] border border-[var(--amber)]/40 text-xs">
                  <strong className="text-[var(--amber)]">Piste de raisonnement :</strong> {builtEx.hint}
                </div>
              )}

              {/* Journal Entry Lines Editor */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  <span>Saisie de votre écriture au journal</span>
                  <div className="flex items-center gap-2">
                    <Scale className="w-3.5 h-3.5" />
                    <span>
                      Débit : <strong className="font-mono-num">{totals.debit.toLocaleString('fr-FR')} €</strong> | Crédit :{' '}
                      <strong className="font-mono-num">{totals.credit.toLocaleString('fr-FR')} €</strong>
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        totals.balanced
                          ? 'bg-[var(--teal-bg)] text-[var(--teal)]'
                          : 'bg-[var(--crimson-bg)] text-[var(--crimson)]'
                      }`}
                    >
                      {totals.balanced ? 'Équilibré (D = C)' : 'Non équilibré'}
                    </span>
                  </div>
                </div>

                {lines.map((line, idx) => (
                  <div
                    key={line.id}
                    className="grid grid-cols-12 gap-2 items-center p-2 rounded bg-[var(--surface)]/40 border border-[var(--border)]"
                  >
                    <div className="col-span-3 sm:col-span-2">
                      <select
                        value={line.side}
                        disabled={journalSubmitted}
                        onChange={(e) => {
                          const side = e.target.value as 'D' | 'C';
                          setLines((prev) => prev.map((l, i) => (i === idx ? { ...l, side } : l)));
                        }}
                        className={`w-full px-2 py-2 rounded text-xs font-bold border ${
                          line.side === 'D'
                            ? 'bg-[var(--surface-low)] text-[var(--navy)] border-[var(--border)]'
                            : 'bg-[var(--brass-soft)] text-[var(--amber)] border-[var(--brass)]/40'
                        }`}
                      >
                        <option value="D">DÉBIT</option>
                        <option value="C">CRÉDIT</option>
                      </select>
                    </div>

                    <div className="col-span-9 sm:col-span-6">
                      <select
                        value={line.code}
                        disabled={journalSubmitted}
                        onChange={(e) => {
                          const code = e.target.value;
                          setLines((prev) => prev.map((l, i) => (i === idx ? { ...l, code } : l)));
                        }}
                        className="w-full px-2.5 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs font-medium"
                      >
                        {JOURNAL_SELECT_ACCOUNTS.map((acc) => (
                          <option key={acc.code} value={acc.code}>
                            Cl.{acc.classe} — {acc.code} : {acc.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-span-10 sm:col-span-3">
                      <input
                        type="text"
                        inputMode="decimal"
                        disabled={journalSubmitted}
                        placeholder="Montant €"
                        value={line.amount}
                        onChange={(e) => {
                          const amount = e.target.value;
                          setLines((prev) => prev.map((l, i) => (i === idx ? { ...l, amount } : l)));
                        }}
                        className="w-full px-2.5 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] font-mono-num text-xs font-semibold text-right"
                      />
                    </div>

                    <div className="col-span-2 sm:col-span-1 flex justify-end">
                      {!journalSubmitted && lines.length > 2 && (
                        <button
                          type="button"
                          onClick={() => setLines((prev) => prev.filter((_, i) => i !== idx))}
                          className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--crimson)] cursor-pointer"
                          title="Supprimer la ligne"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {!journalSubmitted && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLines((prev) => [
                          ...prev,
                          { id: `line_${Date.now()}`, code: '512', side: 'C', amount: '' },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-[var(--border)] text-xs font-semibold hover:bg-[var(--surface)] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Ajouter une ligne au journal
                    </button>

                    <button
                      type="button"
                      onClick={handleVerifyJournal}
                      className="px-5 py-2.5 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold uppercase tracking-wider hover:bg-[#1e325c] cursor-pointer"
                    >
                      Valider mon écriture comptable
                    </button>
                  </div>
                )}
              </div>

              {/* Detailed Pedagogical Correction */}
              {journalSubmitted && journalFeedback && (
                <div
                  className={`p-5 rounded border space-y-4 ${
                    journalFeedback.ok
                      ? 'bg-[var(--teal-bg)]/50 border-[var(--teal)]'
                      : 'bg-[var(--crimson-bg)]/50 border-[var(--crimson)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      {journalFeedback.ok ? (
                        <CheckCircle2 className="w-6 h-6 text-[var(--teal)] shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-6 h-6 text-[var(--crimson)] shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="font-bold text-base">
                          {journalFeedback.ok
                            ? 'Bravo ! Écriture parfaitement exacte et équilibrée.'
                            : 'Votre écriture comporte une ou plusieurs erreurs identifiées :'}
                        </div>
                        {!journalFeedback.ok && (
                          <ul className="mt-1.5 space-y-1 text-xs list-disc list-inside text-[var(--crimson)] font-medium">
                            {journalFeedback.diagnostics.map((d, i) => (
                              <li key={i}>{d}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleRandomizeVariant}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-semibold hover:bg-[#1e325c] shrink-0 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Refaire avec d’autres chiffres
                    </button>
                  </div>

                  <div className="text-xs space-y-2 bg-[var(--surface-low)] p-4 rounded border border-[var(--border)]">
                    <div className="font-bold uppercase tracking-wider text-[var(--brass)]">
                      Raisonnement étape par étape
                    </div>
                    <ol className="list-decimal list-inside space-y-1">
                      {builtEx.reasoningSteps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ol>
                  </div>

                  <JournalTable
                    title="Écriture officielle attendue au Journal"
                    rows={builtEx.expectedLines.map((e) => ({
                      date: builtEx.date,
                      compte: e.code,
                      intitule: e.label,
                      debit: e.side === 'D' ? e.amount : undefined,
                      credit: e.side === 'C' ? e.amount : undefined,
                    }))}
                  />

                  <div className="p-3 rounded bg-[var(--amber-bg)] border border-[var(--amber)]/40 text-xs">
                    <strong className="text-[var(--amber)]">Piège de QCM à surveiller :</strong>{' '}
                    {builtEx.commonTrap}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: NIVEAUX 1 & 2 DRILLS */}
      {subMode === 'drills' && currentDrill && (
        <div className="sorbonne-card p-6 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {(['ALL', 1, 2] as const).map((lvl) => (
                <button
                  key={String(lvl)}
                  type="button"
                  onClick={() => {
                    setDrillLevelFilter(lvl);
                    setDrillIndex(0);
                    setSelectedDrillOption(null);
                    setDrillSubmitted(false);
                  }}
                  className={`px-3 py-1 rounded text-xs font-bold cursor-pointer ${
                    drillLevelFilter === lvl
                      ? 'bg-[#14213d] text-[#f7f4ec]'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)]'
                  }`}
                >
                  {lvl === 'ALL' ? 'Niveaux 1 & 2' : `Niveau ${lvl}`}
                </button>
              ))}
            </div>
            <span className="text-xs font-mono-num text-[var(--ink-muted)]">
              Exercice {(drillIndex % filteredDrills.length) + 1} / {filteredDrills.length} •{' '}
              {currentDrill.theme}
            </span>
          </div>

          <h3 className="font-serif-title text-xl font-normal leading-snug">
            {currentDrill.question}
          </h3>

          <div className="space-y-2.5">
            {currentDrill.options.map((opt, idx) => {
              const isPicked = selectedDrillOption === idx;
              const isRight = currentDrill.correctIndex === idx;
              let borderStyle = 'border-[var(--border)] bg-[var(--surface-low)] hover:border-[var(--brass)]';
              if (drillSubmitted) {
                if (isRight) borderStyle = 'border-[var(--teal)] bg-[var(--teal-bg)]/50';
                else if (isPicked) borderStyle = 'border-[var(--crimson)] bg-[var(--crimson-bg)]/50';
              } else if (isPicked) {
                borderStyle = 'border-[var(--navy)] ring-2 ring-[var(--brass)] bg-[var(--surface)]/50';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={drillSubmitted}
                  onClick={() => setSelectedDrillOption(idx)}
                  className={`w-full text-left p-3.5 rounded border text-sm font-medium transition cursor-pointer ${borderStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {!drillSubmitted ? (
            <button
              type="button"
              disabled={selectedDrillOption === null}
              onClick={() => {
                if (selectedDrillOption === null) return;
                setDrillSubmitted(true);
                if (selectedDrillOption === currentDrill.correctIndex) {
                  recordExerciseSuccess(currentDrill.level);
                } else {
                  logError({
                    sourceType: 'exercice',
                    questionId: currentDrill.id,
                    theme: currentDrill.theme,
                    title: currentDrill.question,
                    userAnswerSummary: currentDrill.options[selectedDrillOption],
                    correctAnswerSummary: currentDrill.options[currentDrill.correctIndex],
                    explanation: currentDrill.explanation,
                    ruleToRetain: currentDrill.rule,
                    category: 'Confusion entre deux notions',
                  });
                }
              }}
              className="px-5 py-2.5 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold uppercase tracking-wider disabled:opacity-40 cursor-pointer"
            >
              Vérifier ma réponse
            </button>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded bg-[var(--surface)]/70 border border-[var(--border)] text-xs space-y-1.5">
                <div className="font-bold text-sm">
                  {selectedDrillOption === currentDrill.correctIndex
                    ? '✓ Réponse exacte !'
                    : '✗ Attention au piège :'}
                </div>
                <p>{currentDrill.explanation}</p>
                <p className="font-semibold text-[var(--navy)]">Règle à retenir : {currentDrill.rule}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrillIndex((i) => i + 1);
                  setSelectedDrillOption(null);
                  setDrillSubmitted(false);
                }}
                className="px-5 py-2.5 rounded bg-[var(--teal)] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Question suivante →
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 3: CAS PRATIQUE SOCIÉTÉ ALPHA (SÉANCE 4) */}
      {subMode === 'alpha' && (
        <div className="space-y-4">
          <div className="sorbonne-panel p-5 bg-[var(--surface)]/50">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brass)]">
              <Layers className="w-4 h-4" />
              Séance 4 de Révision Officielle — Cas de synthèse « Société Alpha »
            </div>
            <p className="text-sm mt-1 text-[var(--ink-muted)]">
              Essayez d’abord de rédiger chaque opération au brouillon (en identifiant les opérations qui ne donnent lieu à <strong>aucune écriture</strong>), puis cliquez sur « Afficher la correction commentée » pour vérifier vos comptes et vos montants.
            </p>
          </div>

          {CAS_ALPHA_SEANCE_4.map((op) => {
            const isOpen = Boolean(revealedAlpha[op.num]);
            return (
              <div key={op.num} className="sorbonne-card p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 max-w-3xl">
                    <span className="text-xs font-mono-num font-bold text-[var(--brass)]">
                      Opération n°{op.num} — {op.date}
                    </span>
                    <p className="text-sm font-medium">{op.enonce}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedAlpha((prev) => ({ ...prev, [op.num]: !prev[op.num] }))
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[var(--border)] bg-[var(--surface)] text-xs font-semibold hover:bg-[var(--surface-high)] cursor-pointer shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {isOpen ? 'Masquer le corrigé' : 'Afficher la correction commentée'}
                  </button>
                </div>

                {isOpen && (
                  <div className="pt-2 border-t border-[var(--border)] space-y-3">
                    {op.noEntry ? (
                      <div className="p-3.5 rounded bg-[var(--teal-bg)] text-[var(--teal)] text-xs font-bold flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        AUCUNE ÉCRITURE COMPTABLE À PASSER AU JOURNAL !
                      </div>
                    ) : (
                      <JournalTable rows={op.rows} />
                    )}
                    <div className="p-3 rounded bg-[var(--amber-bg)] text-xs">
                      <strong className="text-[var(--amber)]">Analyse &amp; Piège à retenir :</strong>{' '}
                      {op.trapNote}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 4: COMPARATEUR DES 4 MODES DE FINANCEMENT */}
      {subMode === 'financement' && (
        <div className="space-y-6">
          <div className="sorbonne-card p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Landmark className="w-5 h-5 text-[var(--brass)]" />
              <h3 className="font-serif-title text-xl font-semibold">
                Comparateur Interactif : Emprunt In Fine, Amortissement Constant, Annuité Constante &amp; Crédit-Bail
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div>
                <label className="font-bold block mb-1">Capital emprunté (€)</label>
                <input
                  type="number"
                  step={10000}
                  min={10000}
                  value={loanCap}
                  onChange={(e) => setLoanCap(Math.max(1000, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] font-mono-num font-semibold"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">Taux d’intérêt annuel (%)</label>
                <input
                  type="number"
                  step={0.5}
                  min={1}
                  max={20}
                  value={loanRate}
                  onChange={(e) => setLoanRate(Math.max(0.5, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] font-mono-num font-semibold"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">Durée (années)</label>
                <input
                  type="number"
                  min={2}
                  max={15}
                  value={loanYears}
                  onChange={(e) => setLoanYears(Math.min(15, Math.max(2, Number(e.target.value))))}
                  className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] font-mono-num font-semibold"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">Redevance annuelle Crédit-bail HT (€)</label>
                <input
                  type="number"
                  step={500}
                  value={leaseFee}
                  onChange={(e) => setLeaseFee(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] font-mono-num font-semibold"
                />
              </div>
            </div>

            {/* 4 Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="sorbonne-panel p-4 space-y-1">
                <div className="text-xs font-bold uppercase text-[var(--brass)]">1. Emprunt In Fine</div>
                <div className="font-mono-num text-lg font-bold">
                  Intérêts : {Math.round(loanComparison.inFine.totalInterest).toLocaleString('fr-FR')} €
                </div>
                <p className="text-xs text-[var(--ink-muted)]">
                  Intérêts constants ({Math.round(loanCap * (loanRate / 100)).toLocaleString('fr-FR')} €/an). Capital remboursé à 100 % la dernière année. Le plus coûteux en intérêts.
                </p>
              </div>

              <div className="sorbonne-panel p-4 space-y-1">
                <div className="text-xs font-bold uppercase text-[var(--teal)]">
                  2. Amortissement Constant
                </div>
                <div className="font-mono-num text-lg font-bold">
                  Intérêts : {Math.round(loanComparison.constAmort.totalInterest).toLocaleString('fr-FR')} €
                </div>
                <p className="text-xs text-[var(--ink-muted)]">
                  Capital fixe ({Math.round(loanCap / loanYears).toLocaleString('fr-FR')} €/an en 164), intérêts décroissants, annuités décroissantes. Le moins coûteux des 3 emprunts !
                </p>
              </div>

              <div className="sorbonne-panel p-4 space-y-1">
                <div className="text-xs font-bold uppercase text-[var(--navy)]">3. Annuité Constante</div>
                <div className="font-mono-num text-lg font-bold">
                  Intérêts : {Math.round(loanComparison.constAnnuity.totalInterest).toLocaleString('fr-FR')} €
                </div>
                <p className="text-xs text-[var(--ink-muted)]">
                  Annuité constante ({Math.round(loanComparison.constAnnuity.annuity).toLocaleString('fr-FR')} €/an &gt; C/n). Intérêts décroissants et amortissement du capital croissant !
                </p>
              </div>

              <div className="sorbonne-panel p-4 space-y-1 bg-[var(--amber-bg)]/40">
                <div className="text-xs font-bold uppercase text-[var(--amber)]">
                  4. Crédit-Bail (PCG vs IFRS)
                </div>
                <div className="font-mono-num text-lg font-bold">
                  Cumul loyers : {Math.round(loanComparison.leaseTotal).toLocaleString('fr-FR')} €
                </div>
                <p className="text-xs text-[var(--ink-muted)]">
                  <strong>En PCG français :</strong> bien NON inscrit à l’actif (propriété juridique), loyers en charge 612 (+ TVA). <strong>En IFRS 16 :</strong> droit d’utilisation à l’actif + dette au passif !
                </p>
              </div>
            </div>

            {/* Amortization Table Selector */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider">
                  Tableau d’amortissement détaillé :
                </span>
                {(
                  [
                    ['constAmort', 'Amortissement constant'],
                    ['constAnnuity', 'Annuité constante'],
                    ['inFine', 'In fine'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedScheduleType(key)}
                    className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
                      selectedScheduleType === key
                        ? 'bg-[#14213d] text-[#f7f4ec]'
                        : 'bg-[var(--surface)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto rounded border border-[var(--border)]">
                <table className="journal-table">
                  <thead>
                    <tr>
                      <th>Année</th>
                      <th className="num">Capital restant dû début</th>
                      <th className="num">Intérêts (Débit 661, sans TVA)</th>
                      <th className="num">Amortissement capital (Débit 164)</th>
                      <th className="num">Annuité décaissée (Crédit 512)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loanComparison[selectedScheduleType].rows.map((r) => (
                      <tr key={r.year}>
                        <td className="font-mono-num font-semibold">Année {r.year}</td>
                        <td className="num">{Math.round(r.crdStart).toLocaleString('fr-FR')} €</td>
                        <td className="num text-[var(--crimson)]">
                          {Math.round(r.interest).toLocaleString('fr-FR')} €
                        </td>
                        <td className="num text-[var(--navy)]">
                          {Math.round(r.amort).toLocaleString('fr-FR')} €
                        </td>
                        <td className="num font-bold">
                          {Math.round(r.annuity).toLocaleString('fr-FR')} €
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
