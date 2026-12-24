'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Calculator,
  CheckSquare,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Menu,
  MessageCircleQuestion,
  Moon,
  PenTool,
  ShieldAlert,
  Sun,
  Timer,
  X,
  LogOut,
  Users,
  Cloud,
  CloudOff,
} from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';

const NAV_ITEMS = [
  { href: '/', label: 'Tableau de bord', short: 'Accueil', icon: LayoutDashboard },
  { href: '/cours', label: 'Cours & Fiches', short: 'Cours', icon: BookOpen },
  { href: '/comprendre', label: 'Professeur Interactif', short: 'Comprendre', icon: MessageCircleQuestion },
  { href: '/comptes', label: 'Comptes PCG & Flashcards', short: 'PCG & Cartes', icon: Layers },
  { href: '/exercices', label: 'Exercices & Journal', short: 'Exercices', icon: PenTool },
  { href: '/calculs', label: 'Sans Calculatrice & 1h30', short: 'Calcul mental', icon: Calculator },
  { href: '/qcm', label: 'Banque QCM & Pièges', short: 'QCM', icon: CheckSquare },
  { href: '/erreurs', label: 'Carnet d’Erreurs', short: 'Erreurs', icon: ShieldAlert },
  { href: '/documents', label: 'Documents Sorbonne', short: 'Documents', icon: FileText },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state, hydrated, toggleThemeMode, user, logout, syncStatus } = useProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (pathname === '/login' || pathname === '/register') {
    return <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">{children}</div>;
  }

  const navItems = user?.role === 'admin'
    ? [...NAV_ITEMS, { href: '/admin', label: 'Administration', short: 'Admin', icon: Users }]
    : NAV_ITEMS;

  const activeErrorsCount = state.errors.filter((e) => !e.resolved).length;
  const examLocked = Boolean(state.activeExam) && pathname === '/partiel';

  const lastExam = state.mockExams[0];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      {/* Top Institutional Banner */}
      <header className="no-print bg-[#14213d] text-[#f7f4ec] border-b-[3px] border-[#b08d57]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#b08d57]/20 border border-[#b08d57] flex items-center justify-center text-[#e6c891] shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#e6c891]">
                L1 Gestion — Paris 1 Panthéon-Sorbonne • Réforme PCG 2025 &amp; IFRS
              </div>
              <h1 className="font-serif-title text-xl sm:text-2xl font-normal tracking-tight text-[#f7f4ec]">
                Atelier Comptable Universitaire
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            {hydrated && (
              <div className="hidden md:flex items-center gap-5 text-xs">
                <div className="border-l border-[#b08d57]/50 pl-3">
                  <div className="text-[#c9d2e3] uppercase tracking-wider text-[10px]">Chapitres</div>
                  <div className="font-mono-num text-sm font-semibold text-[#f7f4ec]">
                    {state.completedChapters.length} / 13
                  </div>
                </div>
                <div className="border-l border-[#b08d57]/50 pl-3">
                  <div className="text-[#c9d2e3] uppercase tracking-wider text-[10px]">QCM validés</div>
                  <div className="font-mono-num text-sm font-semibold text-[#f7f4ec]">
                    {Object.values(state.qcmHistory).filter((q) => q.lastCorrect).length}
                  </div>
                </div>
                <div className="border-l border-[#b08d57]/50 pl-3">
                  <div className="text-[#c9d2e3] uppercase tracking-wider text-[10px]">Dernier Partiel</div>
                  <div className="font-mono-num text-sm font-semibold text-[#e6c891]">
                    {lastExam ? `${lastExam.gradeOn20.toFixed(1)} / 20` : '— / 20'}
                  </div>
                </div>
              </div>
            )}

            {user && (
              <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded border border-[#b08d57]/40 bg-[#1e325c]/60 text-xs">
                <span className="font-semibold text-[#f7f4ec] truncate max-w-[140px]" title={user.email}>
                  {user.name}
                </span>
                {user.role === 'admin' && (
                  <span className="px-1.5 py-0.5 rounded bg-[#b08d57] text-[#14213d] text-[10px] font-bold uppercase">
                    Admin
                  </span>
                )}
                <span
                  title={
                    syncStatus === 'saving'
                      ? 'Enregistrement en cours...'
                      : syncStatus === 'error' || syncStatus === 'offline'
                      ? 'Erreur de synchronisation'
                      : 'Progression synchronisée'
                  }
                  className="text-[#c9d2e3]"
                >
                  {syncStatus === 'error' || syncStatus === 'offline' ? (
                    <CloudOff className="w-3.5 h-3.5 text-red-300" />
                  ) : (
                    <Cloud className={`w-3.5 h-3.5 ${syncStatus === 'saving' ? 'animate-pulse text-[#e6c891]' : 'text-emerald-300'}`} />
                  )}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={toggleThemeMode}
              aria-label="Basculer le thème clair ou sombre"
              className="p-2 rounded border border-[#b08d57]/60 text-[#e6c891] hover:bg-[#1e325c] transition cursor-pointer"
              title={state.themeMode === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            >
              {state.themeMode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {examLocked ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#9b2c2c] text-white text-xs font-semibold uppercase tracking-wider">
                <Timer className="w-4 h-4 animate-pulse" />
                Épreuve verrouillée
              </span>
            ) : (
              <Link
                href="/partiel"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold uppercase tracking-wider transition ${
                  pathname === '/partiel'
                    ? 'bg-[#b08d57] text-[#14213d]'
                    : 'bg-[#e6c891] text-[#14213d] hover:bg-[#f2d9aa]'
                }`}
              >
                <Timer className="w-4 h-4" />
                <span>Simulateur 1h30</span>
                {hydrated && state.activeExam && (
                  <span className="ml-1 px-1.5 py-0.5 text-[10px] rounded bg-[#14213d] text-[#f7f4ec]">
                    En cours
                  </span>
                )}
              </Link>
            )}

            {user && !examLocked && (
              <button
                type="button"
                onClick={() => void logout()}
                title="Se déconnecter"
                aria-label="Se déconnecter"
                className="p-2 rounded border border-[#b08d57]/60 text-[#e6c891] hover:bg-[#9b2c2c] hover:text-white hover:border-[#9b2c2c] transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded border border-[#b08d57]/50 text-[#f7f4ec]"
              aria-label="Menu de navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav className="bg-[var(--surface-low)] text-[var(--ink)] border-t border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {examLocked ? (
              <div className="py-2.5 text-xs font-medium text-[var(--crimson)] flex items-center gap-2">
                <Compass className="w-4 h-4" />
                Mode Examen officiel actif (sans cours, sans PCG, sans calculatrice). Soumettez ou quittez l’épreuve pour accéder aux autres espaces.
              </div>
            ) : (
              <>
                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-1 overflow-x-auto">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`inline-flex items-center gap-1.5 px-3 py-3 text-xs font-semibold tracking-wide border-b-2 transition whitespace-nowrap ${
                          isActive
                            ? 'border-[var(--brass)] text-[var(--navy)] bg-[var(--surface)]/60'
                            : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/40'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.short}</span>
                        {item.href === '/erreurs' && hydrated && activeErrorsCount > 0 && (
                          <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono-num bg-[var(--crimson-bg)] text-[var(--crimson)] font-bold">
                            {activeErrorsCount}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>

                {/* Mobile Nav Drawer */}
                {mobileMenuOpen && (
                  <div className="lg:hidden py-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive =
                        item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center justify-between px-3 py-2.5 rounded text-sm font-medium ${
                            isActive
                              ? 'bg-[var(--surface)] text-[var(--navy)] font-semibold'
                              : 'text-[var(--ink-muted)] hover:bg-[var(--surface)]/50'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Icon className="w-4 h-4" />
                            {item.label}
                          </span>
                          {item.href === '/erreurs' && hydrated && activeErrorsCount > 0 && (
                            <span className="px-2 py-0.5 rounded text-xs bg-[var(--crimson-bg)] text-[var(--crimson)] font-bold">
                              {activeErrorsCount}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="no-print border-t border-[var(--border)] bg-[var(--surface-low)] py-4 px-4 sm:px-6 text-xs text-[var(--ink-muted)]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div>
            <strong>Atelier Comptable L1 Gestion</strong> — Programme Paris 1 Panthéon-Sorbonne (Règlement ANC 2022-06 / PCG 2025 &amp; Normes IFRS).
          </div>
          <div>
            Format officiel : 1h30 • 30 QCM (10 Courantes / 10 Inventaire / 10 Analyse &amp; IFRS) • Barème Tout-ou-rien • Sans calculatrice ni PCG.
          </div>
        </div>
      </footer>
    </div>
  );
}
