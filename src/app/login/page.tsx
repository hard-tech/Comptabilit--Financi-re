'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { GraduationCap, LogIn, ShieldCheck, Sparkles } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get('next') || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);

  useEffect(() => {
    fetch('/api/auth/setup-status')
      .then((r) => r.json())
      .then((d) => {
        if (d.needsSetup) setNeedsSetup(true);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Connexion impossible.');
        setLoading(false);
        return;
      }
      router.push(nextUrl);
      router.refresh();
    } catch {
      setError('Erreur réseau.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--bg)]">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded bg-[#14213d] border-2 border-[#b08d57] flex items-center justify-center text-[#e6c891] mx-auto">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--brass)]">
            L1 Gestion — Paris 1 Panthéon-Sorbonne
          </div>
          <h1 className="font-serif-title text-2xl sm:text-3xl">Atelier Comptable</h1>
          <p className="text-xs text-[var(--ink-muted)]">
            Connectez-vous pour accéder à vos cours, QCM, simulateurs et retrouver votre progression sauvegardée.
          </p>
        </div>

        {needsSetup && (
          <div className="p-4 rounded border-2 border-[var(--brass)] bg-[var(--brass-soft)] text-xs space-y-2">
            <div className="font-bold text-[var(--amber)] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Première installation détectée
            </div>
            <p>
              Aucun utilisateur n’existe encore dans la base. Créez le premier compte : il obtiendra automatiquement les droits <strong>Administrateur</strong> pour gérer les utilisateurs et générer des liens d’invitation.
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#14213d] text-[#f7f4ec] font-bold"
            >
              <ShieldCheck className="w-4 h-4" /> Créer le compte Administrateur
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit} className="sorbonne-card p-6 space-y-4">
          <h2 className="font-serif-title text-xl">Connexion</h2>

          {error && (
            <div className="p-3 rounded bg-[var(--crimson-bg)] text-[var(--crimson)] text-xs font-semibold">
              {error}
            </div>
          )}

          <div className="space-y-1">
            <label className="block text-xs font-semibold">Adresse e-mail</label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="etudiant@exemple.fr"
              className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--surface-low)] text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold">Mot de passe</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2.5 rounded border border-[var(--border)] bg-[var(--surface-low)] text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold uppercase tracking-wider hover:bg-[#1e325c] disabled:opacity-50 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>

          <div className="pt-2 border-t border-[var(--border)] text-center text-xs text-[var(--ink-muted)]">
            Vous avez reçu un lien ou un code d’invitation ?{' '}
            <Link href="/register" className="font-semibold text-[var(--navy)] underline">
              Créer un compte
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Chargement...</div>}>
      <LoginForm />
    </Suspense>
  );
}
