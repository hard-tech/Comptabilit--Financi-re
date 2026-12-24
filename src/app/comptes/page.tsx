'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Clock,
  Layers,
  RotateCw,
  Search,
  Shuffle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  CLASS_MATCHING_DRILLS,
  FLASHCARDS_BANK,
  PCG_ACCOUNTS,
  PCG_CLASSES,
} from '@/data/pcgAndFlashcards';
import { JournalTable } from '@/components/JournalTable';
import { useProgress } from '@/context/ProgressContext';
import type { PcgAccount } from '@/types/accounting';

function ComptesContent() {
  const params = useSearchParams();
  const initialTab = params.get('tab') === 'flashcards' ? 'flashcards' : 'classes';
  const [tab, setTab] = useState<'classes' | 'pcg' | 'flashcards'>(initialTab);
  const { state, reviewFlashcard, toggleMasteredAccount } = useProgress();

  // --- Tab 1: Class Matching Drill ---
  const [drillIdx, setDrillIdx] = useState(0);
  const [pickedClass, setPickedClass] = useState<number | null>(null);
  const [drillScore, setDrillScore] = useState({ ok: 0, total: 0 });
  const currentDrill = CLASS_MATCHING_DRILLS[drillIdx % CLASS_MATCHING_DRILLS.length];

  // --- Tab 2: PCG Explorer ---
  const [pcgSearch, setPcgSearch] = useState('');
  const [tierFilter, setTierFilter] = useState<'ALL' | 1 | 2 | 3>('ALL');
  const [classFilter, setClassFilter] = useState<'ALL' | number>('ALL');
  const [selectedAccount, setSelectedAccount] = useState<PcgAccount>(PCG_ACCOUNTS[0]);

  const filteredAccounts = useMemo(() => {
    const q = pcgSearch.trim().toLowerCase();
    return PCG_ACCOUNTS.filter((a) => {
      if (tierFilter !== 'ALL' && a.tier !== tierFilter) return false;
      if (classFilter !== 'ALL' && a.classe !== classFilter) return false;
      if (!q) return true;
      return (
        a.code.toLowerCase().includes(q) ||
        a.label.toLowerCase().includes(q) ||
        a.mechanism.toLowerCase().includes(q) ||
        a.examFormulation.toLowerCase().includes(q)
      );
    });
  }, [pcgSearch, tierFilter, classFilter]);

  // --- Tab 3: Flashcards SRS ---
  const [fcCategory, setFcCategory] = useState<string>('ALL');
  const [onlyDue, setOnlyDue] = useState(false);
  const [fcIndex, setFcIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionMinutes, setSessionMinutes] = useState<0 | 5 | 10 | 20>(0);
  const [sessionRemaining, setSessionRemaining] = useState<number>(0);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  const fcCategories = useMemo(
    () => ['ALL', ...Array.from(new Set(FLASHCARDS_BANK.map((f) => f.category)))],
    []
  );

  const dueDeck = useMemo(() => {
    const now = Date.now();
    return FLASHCARDS_BANK.filter((c) => {
      if (fcCategory !== 'ALL' && c.category !== fcCategory) return false;
      if (!onlyDue) return true;
      const s = state.flashcardsSrs[c.id];
      return !s || s.nextReviewAt <= now || s.box <= 2;
    }).sort((a, b) => {
      const sa = state.flashcardsSrs[a.id]?.box ?? 0;
      const sb = state.flashcardsSrs[b.id]?.box ?? 0;
      return sa - sb;
    });
  }, [fcCategory, onlyDue, state.flashcardsSrs]);

  const currentCard = dueDeck.length > 0 ? dueDeck[fcIndex % dueDeck.length] : null;

  useEffect(() => {
    if (sessionRemaining <= 0) return;
    const t = setInterval(() => setSessionRemaining((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [sessionRemaining]);

  const startTimedSession = (mins: 5 | 10 | 20) => {
    setSessionMinutes(mins);
    setSessionRemaining(mins * 60);
    setSessionReviewed(0);
    setOnlyDue(true);
    setFcIndex(0);
    setFlipped(false);
  };

  const handleRateCard = (quality: 'again' | 'hard' | 'good' | 'easy') => {
    if (!currentCard) return;
    reviewFlashcard(currentCard.id, quality);
    setSessionReviewed((n) => n + 1);
    setFlipped(false);
    setFcIndex((i) => i + 1);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sorbonne-card p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
              Logique du PCG 2025 • Sans Apprentissage Aveugle par Cœur
            </div>
            <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">
              Maîtriser les Comptes Comptables &amp; Flashcards SRS
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-3xl">
              Au partiel de Paris 1 (sans PCG), <strong>connaître parfaitement les 7 classes</strong> est indispensable, connaître les numéros fréquents de TD accélère la résolution, et reconnaître les comptes spécifiques suffit. Révisez-les par répétition espacée.
            </p>
          </div>
          <div className="sorbonne-panel px-4 py-2.5 text-center">
            <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              Comptes maîtrisés
            </div>
            <div className="font-mono-num text-xl font-bold text-[var(--navy)]">
              {state.masteredAccounts.length} / {PCG_ACCOUNTS.length}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
          {(
            [
              ['classes', '1. Les 7 Classes & Jeu d’association'],
              ['pcg', `2. Explorateur PCG 2025 (${PCG_ACCOUNTS.length} comptes)`],
              ['flashcards', `3. Flashcards Répétition Espacée (${FLASHCARDS_BANK.length} cartes)`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer transition ${
                tab === id
                  ? 'bg-[#14213d] text-[#f7f4ec]'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: 7 CLASSES + DRILL */}
      {tab === 'classes' && (
        <div className="space-y-6">
          {/* Interactive Operation -> Class Drill */}
          <div className="sorbonne-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--brass)] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Exercice réflexe : associer une opération à sa classe (1 à 7)
              </div>
              <span className="font-mono-num text-xs font-semibold text-[var(--ink-muted)]">
                Score session : {drillScore.ok} / {drillScore.total}
              </span>
            </div>

            <p className="text-base font-semibold">{currentDrill.operation}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((cl) => {
                const isPicked = pickedClass === cl;
                const isRight = cl === currentDrill.correctClasse;
                let cls = 'border-[var(--border)] bg-[var(--surface-low)] hover:border-[var(--brass)]';
                if (pickedClass !== null) {
                  if (isRight) cls = 'border-[var(--teal)] bg-[var(--teal-bg)] text-[var(--teal)]';
                  else if (isPicked) cls = 'border-[var(--crimson)] bg-[var(--crimson-bg)] text-[var(--crimson)]';
                }
                return (
                  <button
                    key={cl}
                    type="button"
                    disabled={pickedClass !== null}
                    onClick={() => {
                      setPickedClass(cl);
                      setDrillScore((s) => ({
                        ok: s.ok + (cl === currentDrill.correctClasse ? 1 : 0),
                        total: s.total + 1,
                      }));
                    }}
                    className={`p-3 rounded border text-center cursor-pointer transition ${cls}`}
                  >
                    <div className="font-mono-num text-lg font-bold">Classe {cl}</div>
                    <div className="text-[10px] truncate">{PCG_CLASSES[cl - 1]?.title.replace('Comptes de ', '').replace("Comptes d'", '')}</div>
                  </button>
                );
              })}
            </div>

            {pickedClass !== null && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded bg-[var(--surface)]/70 border border-[var(--border)] text-xs">
                <div className="flex items-start gap-2">
                  {pickedClass === currentDrill.correctClasse ? (
                    <CheckCircle2 className="w-4 h-4 text-[var(--teal)] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[var(--crimson)] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <strong>
                      {pickedClass === currentDrill.correctClasse
                        ? 'Exact ! '
                        : `C’était la Classe ${currentDrill.correctClasse}. `}
                    </strong>
                    {currentDrill.explanation}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPickedClass(null);
                    setDrillIdx((i) => i + 1);
                  }}
                  className="px-3.5 py-2 rounded bg-[#14213d] text-[#f7f4ec] font-semibold shrink-0 cursor-pointer"
                >
                  Opération suivante →
                </button>
              </div>
            )}
          </div>

          {/* Secret PCG digit rules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="sorbonne-panel p-4 bg-[var(--surface)]/50">
              <div className="font-bold text-[var(--navy)]">Chiffre « 6 » en 2e/3e position = Financier</div>
              <p className="text-[var(--ink-muted)] mt-1">
                16 (Emprunts), 26 (Participations), 66 (Charges financières), 76 (Produits financiers), 686/786 (Dotations/Reprises financières).
              </p>
            </div>
            <div className="sorbonne-panel p-4 bg-[var(--surface)]/50">
              <div className="font-bold text-[var(--navy)]">Chiffre « 8 » en 2e position = Amortissements / Calculés</div>
              <p className="text-[var(--ink-muted)] mt-1">
                Au Bilan : 28 (Amortissements, solde créditeur en moins de l’actif). Au Compte de résultat : 68 (Dotations) et 78 (Reprises) — charges et produits non décaissés.
              </p>
            </div>
            <div className="sorbonne-panel p-4 bg-[var(--surface)]/50">
              <div className="font-bold text-[var(--navy)]">Chiffre « 9 » en 2e/3e position = Sens inversé</div>
              <p className="text-[var(--ink-muted)] mt-1">
                29, 39, 49, 59 (Dépréciations d’actifs au Crédit), 609 (RRR obtenus au Crédit), 709 (RRR accordés au Débit), 129 (Perte au Débit).
              </p>
            </div>
          </div>

          {/* All 7 Classes Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PCG_CLASSES.map((cl) => (
              <div key={cl.classe} className="sorbonne-card p-5 space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded bg-[#14213d] text-[#f7f4ec]">
                    Classe {cl.classe}
                  </span>
                  <span className="text-xs font-semibold text-[var(--brass)]">{cl.statement}</span>
                </div>
                <h3 className="font-serif-title text-lg">{cl.title}</h3>
                <p className="text-xs text-[var(--ink-muted)]">{cl.nature}</p>
                <div className="p-2.5 rounded bg-[var(--surface)]/60 text-xs font-medium">{cl.rule}</div>
                <div className="text-xs">
                  <strong>Opérations typiques :</strong> {cl.typicalOperations.join(' • ')}
                </div>
                <div className="text-xs text-[var(--crimson)]">
                  <strong>Différences &amp; Pièges :</strong> {cl.differencesAndTraps}
                </div>
                <div className="text-xs text-[var(--teal)]">
                  <strong>Astuce de reconnaissance :</strong> {cl.recognitionTip}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: PCG EXPLORER (3 TIERS) */}
      {tab === 'pcg' && (
        <div className="space-y-4">
          <div className="sorbonne-panel p-4 flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['ALL', 'Tous les niveaux'],
                  [1, 'Niv. 1 — Indispensables'],
                  [2, 'Niv. 2 — Fréquents TD'],
                  [3, 'Niv. 3 — Spécifiques'],
                ] as const
              ).map(([t, label]) => (
                <button
                  key={String(t)}
                  type="button"
                  onClick={() => setTierFilter(t)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                    tierFilter === t
                      ? 'bg-[#14213d] text-[#f7f4ec]'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <select
              value={String(classFilter)}
              onChange={(e) => setClassFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))}
              className="px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs font-medium"
            >
              <option value="ALL">Classes 1 à 7</option>
              {[1, 2, 3, 4, 5, 6, 7].map((c) => (
                <option key={c} value={c}>Classe {c}</option>
              ))}
            </select>

            <div className="relative ml-auto">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[var(--ink-muted)]" />
              <input
                value={pcgSearch}
                onChange={(e) => setPcgSearch(e.target.value)}
                placeholder="Numéro ou intitulé (ex: 657, 4181, TVA)..."
                className="pl-8 pr-3 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs w-64"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2 max-h-[72vh] overflow-y-auto pr-1">
              {filteredAccounts.map((acc) => {
                const active = selectedAccount?.code === acc.code;
                const mastered = state.masteredAccounts.includes(acc.code);
                return (
                  <button
                    key={acc.code}
                    type="button"
                    onClick={() => setSelectedAccount(acc)}
                    className={`w-full text-left sorbonne-panel p-3 flex items-center justify-between gap-2 cursor-pointer transition ${
                      active ? 'ring-2 ring-[var(--brass)] bg-[var(--surface)]/60' : 'hover:border-[var(--brass)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-num font-bold text-sm text-[var(--navy)]">
                          {acc.code}
                        </span>
                        <span className="text-xs font-medium truncate">{acc.label}</span>
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                        Cl. {acc.classe} • Niv. {acc.tier} • Augmente au {acc.increasesOn}
                      </div>
                    </div>
                    {mastered && <CheckCircle2 className="w-4 h-4 text-[var(--teal)] shrink-0" />}
                  </button>
                );
              })}
            </div>

            {selectedAccount && (
              <div className="lg:col-span-7 sorbonne-card p-6 space-y-4 lg:sticky lg:top-4">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--brass)]">
                      Classe {selectedAccount.classe} • {selectedAccount.statement} • Niveau {selectedAccount.tier}
                    </div>
                    <h3 className="font-serif-title text-2xl mt-0.5">
                      <span className="font-mono-num text-[var(--navy)]">{selectedAccount.code}</span> —{' '}
                      {selectedAccount.label}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleMasteredAccount(selectedAccount.code)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold cursor-pointer ${
                      state.masteredAccounts.includes(selectedAccount.code)
                        ? 'bg-[var(--teal)] text-white'
                        : 'bg-[var(--teal-bg)] text-[var(--teal)]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {state.masteredAccounts.includes(selectedAccount.code)
                      ? 'Compte maîtrisé'
                      : 'Marquer maîtrisé'}
                  </button>
                </div>

                <div className="p-3 rounded bg-[var(--brass-soft)] text-xs">
                  <strong>Formulation au partiel (sans PCG) :</strong>{' '}
                  <span className="font-mono-num font-semibold">{selectedAccount.examFormulation}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded bg-[var(--surface)]/60">
                    <div className="text-[var(--ink-muted)]">Solde normal</div>
                    <div className="font-bold mt-0.5">{selectedAccount.normalBalance}</div>
                  </div>
                  <div className="p-3 rounded bg-[var(--surface)]/60">
                    <div className="text-[var(--ink-muted)]">Sens d’augmentation</div>
                    <div className="font-bold mt-0.5">{selectedAccount.increasesOn}</div>
                  </div>
                </div>

                <div className="text-sm space-y-2">
                  <p>
                    <strong>Fonctionnement :</strong> {selectedAccount.mechanism}
                  </p>
                  <p>
                    <strong>Exemple d’utilisation :</strong> {selectedAccount.exampleUsage}
                  </p>
                </div>

                {selectedAccount.sampleEntry.length > 0 && (
                  <JournalTable title="Écriture comptable type" rows={selectedAccount.sampleEntry} compact />
                )}

                <div className="text-xs">
                  <strong>Comptes régulièrement associés :</strong>{' '}
                  <span className="font-mono-num">{selectedAccount.associatedAccounts.join(' • ')}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: FLASHCARDS SRS */}
      {tab === 'flashcards' && (
        <div className="space-y-5">
          {/* Controls & Quick Timed Sessions */}
          <div className="sorbonne-panel p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={fcCategory}
                onChange={(e) => {
                  setFcCategory(e.target.value);
                  setFcIndex(0);
                  setFlipped(false);
                }}
                className="px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs font-semibold"
              >
                {fcCategories.map((c) => (
                  <option key={c} value={c}>
                    {c === 'ALL' ? `Toutes catégories (${FLASHCARDS_BANK.length})` : c}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => {
                  setOnlyDue((v) => !v);
                  setFcIndex(0);
                  setFlipped(false);
                }}
                className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                  onlyDue ? 'bg-[#14213d] text-[#f7f4ec]' : 'bg-[var(--surface)] text-[var(--ink-muted)]'
                }`}
              >
                {onlyDue ? 'Cartes prioritaires (SRS) activé' : 'Filtrer les cartes dues (SRS)'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setFcIndex(Math.floor(Math.random() * Math.max(1, dueDeck.length)));
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[var(--surface)] text-xs font-semibold cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" /> Carte aléatoire
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Clock className="w-3.5 h-3.5 text-[var(--brass)]" />
              <span className="font-semibold">Révision rapide :</span>
              {([5, 10, 20] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => startTimedSession(m)}
                  className={`px-2.5 py-1 rounded font-mono-num font-bold cursor-pointer ${
                    sessionMinutes === m && sessionRemaining > 0
                      ? 'bg-[var(--teal)] text-white'
                      : 'bg-[var(--surface)] hover:bg-[var(--surface-high)]'
                  }`}
                >
                  {m} min
                </button>
              ))}
              {sessionRemaining > 0 && (
                <span className="px-2.5 py-1 rounded bg-[#14213d] text-[#e6c891] font-mono-num font-bold">
                  {formatTimer(sessionRemaining)} • {sessionReviewed} cartes
                </span>
              )}
            </div>
          </div>

          {currentCard ? (
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span>
                  Carte {(fcIndex % dueDeck.length) + 1} / {dueDeck.length} •{' '}
                  <strong>{currentCard.category}</strong> ({currentCard.theme})
                </span>
                <span className="font-mono-num">
                  Boîte Leitner : {state.flashcardsSrs[currentCard.id]?.box ?? 1} / 5
                </span>
              </div>

              <div
                onClick={() => setFlipped((v) => !v)}
                className="sorbonne-card p-8 min-h-[260px] flex flex-col justify-between cursor-pointer hover:shadow-md transition"
              >
                <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--brass)]">
                  {flipped ? 'Réponse & Explication' : `Recto — ${currentCard.format}`}
                </div>

                <div className="my-6 text-center space-y-3">
                  {!flipped ? (
                    <p className="font-serif-title text-xl sm:text-2xl leading-snug">
                      {currentCard.front}
                    </p>
                  ) : (
                    <>
                      <p className="font-serif-title text-xl sm:text-2xl text-[var(--navy)]">
                        {currentCard.back}
                      </p>
                      <p className="text-sm text-[var(--ink-muted)] max-w-xl mx-auto">
                        {currentCard.detail}
                      </p>
                    </>
                  )}
                </div>

                <div className="text-center text-xs text-[var(--ink-muted)] flex items-center justify-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5" />
                  Cliquez sur la carte pour {flipped ? 'revoir la question' : 'révéler la réponse'}
                </div>
              </div>

              {flipped && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleRateCard('again')}
                    className="p-3 rounded bg-[var(--crimson-bg)] text-[var(--crimson)] border border-[var(--crimson)]/40 text-xs font-bold cursor-pointer"
                  >
                    À revoir tout de suite
                    <span className="block font-normal opacity-80 mt-0.5">Boîte 1 (2 min)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRateCard('hard')}
                    className="p-3 rounded bg-[var(--amber-bg)] text-[var(--amber)] border border-[var(--amber)]/40 text-xs font-bold cursor-pointer"
                  >
                    Difficile
                    <span className="block font-normal opacity-80 mt-0.5">30 min</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRateCard('good')}
                    className="p-3 rounded bg-[var(--teal-bg)] text-[var(--teal)] border border-[var(--teal)]/40 text-xs font-bold cursor-pointer"
                  >
                    Bien maîtrisée
                    <span className="block font-normal opacity-80 mt-0.5">Boîte +1</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRateCard('easy')}
                    className="p-3 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold cursor-pointer"
                  >
                    Évidente
                    <span className="block font-normal opacity-80 mt-0.5">7 jours</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="sorbonne-card p-8 text-center space-y-2">
              <Layers className="w-8 h-8 mx-auto text-[var(--teal)]" />
              <div className="font-semibold">Toutes les cartes de cette catégorie sont à jour !</div>
              <button
                type="button"
                onClick={() => setOnlyDue(false)}
                className="text-xs underline cursor-pointer"
              >
                Afficher toutes les cartes pour continuer à réviser
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ComptesPage() {
  return (
    <Suspense fallback={<div className="text-sm">Chargement…</div>}>
      <ComptesContent />
    </Suspense>
  );
}
