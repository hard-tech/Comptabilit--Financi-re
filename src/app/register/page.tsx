'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle2, GraduationCap, ShieldAlert, ShieldCheck, UserPlus } from 'lucide-react';

interface InviteCheck {
  valid: boolean;
  reason?: string;
  label?: string;
  role?: 'admin' | 'user';
  remaining?: number;
}

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialInvite = searchParams.get('invite') || '';

  const [inviteCode, setInviteCode] = useState(initialInvite);
  const [inviteInfo, setInviteInfo] = useState<InviteCheck | null>(null);
  const [needsSetup, setNeedsSetup] = useState<boolean | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/auth/setup-status')
      .then((r) => r.json())
      .then((d) => setNeedsSetup(Boolean(d.needsSetup)))
      .catch(() => setNeedsSetup(false));
  }, []);

  useEffect(() => {
    const code = inviteCode.trim();
    if (!code || needsSetup) {
      setInviteInfo(null);
      return;
    }
    const timer = setTimeout(() => {
      fetch(`/api/invitations/${encodeURIComponent(code)}`)
        .then((r) => r.json())
        .then((d: InviteCheck) => setInviteInfo(d))
        .catch(() => setInviteInfo({ valid: false, reason: 'Vérification impossible.' }));
    }, 300);
    return () => clearTimeout(timer);
  }, [inviteCode, needsSetup]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError('Les deux mots de passe ne correspondent pas.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          inviteCode: inviteCode.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Inscription impossible.');
        setLoading(false);
        return;
      }
      router.push('/');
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
          <h1 className="font-serif-title text-2xl sm:text-3xl">
            {needsSetup ? 'Configuration initiale' : 'Créer un compte'}
          </h1>
          <p className="text-xs text-[var(--ink-muted)]">
            {needsSetup
              ? 'Créez le premier compte Administrateur pour ouvrir la plateforme.'
              : 'L’inscription s’effectue via un lien ou un code d’invitation personnel. Votre progression sera sauvegardée sur votre compte.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="sorbonne-card p-6 space-y-4">
          {needsSetup && (
            <div className="p-3 rounded bg-[var(--teal-bg)] text-[var(--teal)] text-xs font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              Ce premier compte sera automatiquement Administrateur.
            </div>
          )}

          {!needsSetup && (
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold">Code d’invitation</label>
              <input
                type="text"
                required
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                placeholder="Collez le code reçu..."
                className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] font-mono-num text-sm"
              />
              {inviteInfo && (
                <div
                  className={`p-2.5 rounded text-xs flex items-start gap-1.5 ${
                    inviteInfo.valid
                      ? 'bg-[var(--teal-bg)] text-[var(--teal)]'
                      : 'bg-[var(--crimson-bg)] text-[var(--crimson)]'
                  }`}
                >
                  {inviteInfo.valid ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <strong>Invitation valide</strong>
                        {inviteInfo.label ? ` — ${inviteInfo.label}` : ''} (
                        {inviteInfo.remaining} utilisation{inviteInfo.remaining && inviteInfo.remaining > 1 ? 's' : ''} restante{inviteInfo.remaining && inviteInfo.remaining > 1 ? 's' : ''})
                      </div>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{inviteInfo.reason}</span>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {error && (
            <div className="p-3 rounded bg-[var(--crimson-bg)] text-[var(--crimson)] text-xs font-semibold">
              {error}
            </div>
          )}

          <div className="space-y-1">
            <label className="block text-xs font-semibold">Nom complet ou prénom</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex : Camille Dupont"
              className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold">Adresse e-mail</label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="etudiant@exemple.fr"
              className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold">Mot de passe (8 caractères minimum)</label>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold">Confirmer le mot de passe</label>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading || (!needsSetup && inviteInfo !== null && !inviteInfo.valid)}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-bold uppercase tracking-wider hover:bg-[#1e325c] disabled:opacity-50 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            {loading ? 'Création du compte...' : 'Créer mon compte'}
          </button>

          <div className="pt-2 border-t border-[var(--border)] text-center text-xs text-[var(--ink-muted)]">
            Déjà inscrit ?{' '}
            <Link href="/login" className="font-semibold text-[var(--navy)] underline">
              Se connecter
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Chargement...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
