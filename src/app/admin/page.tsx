'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Ban,
  Check,
  Copy,
  KeyRound,
  Link2,
  Plus,
  RefreshCw,
  RotateCcw,
  Shield,
  Trash2,
  UserCheck,
  UserX,
  Users,
} from 'lucide-react';

interface AdminUserRow {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  is_active: boolean;
  created_at: string;
  last_login_at: string | null;
  invitation_label: string | null;
  progress_updated_at: string | null;
  chapters_done: number;
  qcm_attempted: number;
  qcm_correct: number;
  exams_count: number;
  last_grade: string | null;
  active_errors: number;
  exercises_solved: number;
}

interface InvitationRow {
  id: string;
  code: string;
  label: string | null;
  role: 'admin' | 'user';
  max_uses: number;
  used_count: number;
  expires_at: string | null;
  revoked: boolean;
  created_at: string;
  created_by_name: string | null;
  accounts_created: number;
}

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [invitations, setInvitations] = useState<InvitationRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Create invitation form
  const [label, setLabel] = useState('');
  const [maxUses, setMaxUses] = useState(5);
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [expiresInDays, setExpiresInDays] = useState<string>('30');
  const [creating, setCreating] = useState(false);

  // Password reset modal-inline
  const [resetPwUserId, setResetPwUserId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [uRes, iRes] = await Promise.all([
        fetch('/api/admin/users', { cache: 'no-store' }),
        fetch('/api/admin/invitations', { cache: 'no-store' }),
      ]);
      if (uRes.ok) {
        const uData = await uRes.json();
        setUsers(uData.users ?? []);
        setCurrentUserId(uData.currentUserId ?? '');
      }
      if (iRes.ok) {
        const iData = await iRes.json();
        setInvitations(iData.invitations ?? []);
      }
    } catch {
      setFeedback({ type: 'err', text: 'Impossible de charger les données.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const showMsg = (type: 'ok' | 'err', text: string) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleCreateInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await fetch('/api/admin/invitations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          label,
          maxUses,
          role,
          expiresInDays: expiresInDays ? Number(expiresInDays) : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showMsg('err', data.error || 'Erreur création invitation.');
      } else {
        setLabel('');
        showMsg('ok', 'Lien d’invitation créé.');
        await loadData();
      }
    } finally {
      setCreating(false);
    }
  };

  const copyInviteLink = async (inv: InvitationRow) => {
    const url = `${window.location.origin}/register?invite=${encodeURIComponent(inv.code)}`;
    await navigator.clipboard.writeText(url);
    setCopiedId(inv.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const patchUser = async (id: string, body: Record<string, unknown>, okText: string) => {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) showMsg('err', data.error || 'Action refusée.');
    else {
      showMsg('ok', okText);
      await loadData();
    }
  };

  const deleteUser = async (u: AdminUserRow) => {
    if (!confirm(`Supprimer définitivement le compte de ${u.name} (${u.email}) et toute sa progression ?`)) return;
    const res = await fetch(`/api/admin/users/${u.id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) showMsg('err', data.error || 'Suppression refusée.');
    else {
      showMsg('ok', `Compte ${u.email} supprimé.`);
      await loadData();
    }
  };

  const patchInvite = async (id: string, body: Record<string, unknown>, okText: string) => {
    const res = await fetch(`/api/admin/invitations/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) showMsg('err', data.error || 'Erreur.');
    else {
      showMsg('ok', okText);
      await loadData();
    }
  };

  const deleteInvite = async (id: string) => {
    if (!confirm('Supprimer ce lien d’invitation ? (Les comptes déjà créés seront conservés.)')) return;
    const res = await fetch(`/api/admin/invitations/${id}`, { method: 'DELETE' });
    if (res.ok) {
      showMsg('ok', 'Invitation supprimée.');
      await loadData();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sorbonne-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
            Administration &amp; Suivi Étudiants
          </div>
          <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">
            Gestion des Utilisateurs &amp; Liens d’Invitation
          </h2>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            Créez des liens d’invitation à usage limité (X utilisations), suivez la progression individuelle de chaque étudiant et gérez les accès.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="sorbonne-panel px-4 py-2 text-center">
            <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Utilisateurs</div>
            <div className="font-mono-num text-xl font-bold">{users.length}</div>
          </div>
          <div className="sorbonne-panel px-4 py-2 text-center">
            <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Invitations actives</div>
            <div className="font-mono-num text-xl font-bold text-[var(--teal)]">
              {invitations.filter((i) => !i.revoked && i.used_count < i.max_uses).length}
            </div>
          </div>
          <button
            type="button"
            onClick={() => void loadData()}
            className="p-2.5 rounded border border-[var(--border)] bg-[var(--surface-low)] hover:bg-[var(--surface)] cursor-pointer"
            title="Actualiser"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded border text-xs font-semibold ${
            feedback.type === 'ok'
              ? 'bg-[var(--teal-bg)] border-[var(--teal)] text-[var(--teal)]'
              : 'bg-[var(--crimson-bg)] border-[var(--crimson)] text-[var(--crimson)]'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Create Invitation Card */}
      <div className="sorbonne-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Link2 className="w-5 h-5 text-[var(--brass)]" />
          <h3 className="font-serif-title text-xl">Créer un lien d’invitation (X utilisations)</h3>
        </div>

        <form onSubmit={handleCreateInvite} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end text-xs">
          <div className="lg:col-span-2">
            <label className="font-bold block mb-1">Libellé (groupe, TD, ami...)</label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Ex : Groupe TD 4 Sorbonne"
              className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)]"
            />
          </div>

          <div>
            <label className="font-bold block mb-1">Nombre max d’utilisations</label>
            <input
              type="number"
              min={1}
              max={10000}
              required
              value={maxUses}
              onChange={(e) => setMaxUses(Math.max(1, Number(e.target.value)))}
              className="w-full px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)] font-mono-num font-bold"
            />
          </div>

          <div>
            <label className="font-bold block mb-1">Expiration &amp; Rôle</label>
            <div className="flex gap-1.5">
              <select
                value={expiresInDays}
                onChange={(e) => setExpiresInDays(e.target.value)}
                className="flex-1 px-2 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)]"
              >
                <option value="7">7 jours</option>
                <option value="30">30 jours</option>
                <option value="90">90 jours</option>
                <option value="">Sans limite</option>
              </select>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as 'user' | 'admin')}
                className="px-2 py-2 rounded border border-[var(--border)] bg-[var(--surface-low)]"
              >
                <option value="user">Étudiant</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={creating}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded bg-[#14213d] text-[#f7f4ec] font-bold uppercase tracking-wider hover:bg-[#1e325c] cursor-pointer disabled:opacity-50"
          >
            <Plus className="w-4 h-4" /> Générer le lien
          </button>
        </form>

        {/* Invitations Table */}
        {invitations.length > 0 && (
          <div className="overflow-x-auto pt-2">
            <table className="journal-table">
              <thead>
                <tr>
                  <th>Libellé / Code</th>
                  <th>Rôle</th>
                  <th className="num">Utilisations</th>
                  <th>Expiration</th>
                  <th>État</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {invitations.map((inv) => {
                  const expired = Boolean(inv.expires_at && new Date(inv.expires_at) <= new Date());
                  const exhausted = inv.used_count >= inv.max_uses;
                  const active = !inv.revoked && !expired && !exhausted;
                  return (
                    <tr key={inv.id}>
                      <td>
                        <div className="font-semibold text-xs">{inv.label || 'Sans libellé'}</div>
                        <div className="font-mono-num text-[11px] text-[var(--ink-muted)]">{inv.code}</div>
                      </td>
                      <td>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[var(--surface)]">
                          {inv.role === 'admin' ? 'Admin' : 'Étudiant'}
                        </span>
                      </td>
                      <td className="num font-bold">
                        {inv.used_count} / {inv.max_uses}
                      </td>
                      <td className="text-xs text-[var(--ink-muted)]">
                        {inv.expires_at ? new Date(inv.expires_at).toLocaleDateString('fr-FR') : 'Aucune'}
                      </td>
                      <td>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            active
                              ? 'bg-[var(--teal-bg)] text-[var(--teal)]'
                              : 'bg-[var(--crimson-bg)] text-[var(--crimson)]'
                          }`}
                        >
                          {inv.revoked
                            ? 'Révoqué'
                            : expired
                            ? 'Expiré'
                            : exhausted
                            ? 'Épuisé'
                            : 'Actif'}
                        </span>
                      </td>
                      <td>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => void copyInviteLink(inv)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#14213d] text-[#f7f4ec] text-[11px] font-semibold cursor-pointer"
                          >
                            {copiedId === inv.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            {copiedId === inv.id ? 'Copié' : 'Copier lien'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void patchInvite(
                                inv.id,
                                { revoked: !inv.revoked },
                                inv.revoked ? 'Lien réactivé.' : 'Lien révoqué.'
                              )
                            }
                            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[var(--border)] text-[11px] cursor-pointer"
                            title={inv.revoked ? 'Réactiver' : 'Révoquer'}
                          >
                            <Ban className="w-3 h-3" />
                            {inv.revoked ? 'Réactiver' : 'Révoquer'}
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteInvite(inv.id)}
                            className="p-1 rounded text-[var(--crimson)] hover:bg-[var(--crimson-bg)] cursor-pointer"
                            title="Supprimer l’invitation"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Users Management Table */}
      <div className="sorbonne-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[var(--brass)]" />
          <h3 className="font-serif-title text-xl">Utilisateurs inscrits &amp; Progression individuelle</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="journal-table">
            <thead>
              <tr>
                <th>Utilisateur</th>
                <th>Rôle / Statut</th>
                <th className="num">Chapitres</th>
                <th className="num">QCM justes</th>
                <th className="num">Dernier Partiel</th>
                <th className="num">Erreurs</th>
                <th>Dernière activité</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const isSelf = u.id === currentUserId;
                return (
                  <React.Fragment key={u.id}>
                    <tr>
                      <td>
                        <div className="font-semibold text-xs">
                          {u.name} {isSelf && <span className="text-[var(--brass)]">(vous)</span>}
                        </div>
                        <div className="text-[11px] text-[var(--ink-muted)]">{u.email}</div>
                        {u.invitation_label && (
                          <div className="text-[10px] text-[var(--ink-muted)] italic">
                            Via : {u.invitation_label}
                          </div>
                        )}
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-1">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              u.role === 'admin'
                                ? 'bg-[#14213d] text-[#e6c891]'
                                : 'bg-[var(--surface)] text-[var(--ink)]'
                            }`}
                          >
                            {u.role}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              u.is_active
                                ? 'bg-[var(--teal-bg)] text-[var(--teal)]'
                                : 'bg-[var(--crimson-bg)] text-[var(--crimson)]'
                            }`}
                          >
                            {u.is_active ? 'Actif' : 'Désactivé'}
                          </span>
                        </div>
                      </td>
                      <td className="num">{u.chapters_done} / 13</td>
                      <td className="num">
                        {u.qcm_correct} / {u.qcm_attempted}
                      </td>
                      <td className="num font-bold">
                        {u.last_grade !== null ? `${Number(u.last_grade).toFixed(1)} / 20` : '—'}
                        {u.exams_count > 0 && (
                          <span className="block text-[10px] font-normal text-[var(--ink-muted)]">
                            ({u.exams_count} passé{u.exams_count > 1 ? 's' : ''})
                          </span>
                        )}
                      </td>
                      <td className="num">{u.active_errors}</td>
                      <td className="text-xs text-[var(--ink-muted)]">
                        {u.progress_updated_at
                          ? new Date(u.progress_updated_at).toLocaleDateString('fr-FR')
                          : u.last_login_at
                          ? new Date(u.last_login_at).toLocaleDateString('fr-FR')
                          : 'Jamais'}
                      </td>
                      <td>
                        <div className="flex flex-wrap items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              void patchUser(
                                u.id,
                                { role: u.role === 'admin' ? 'user' : 'admin' },
                                `Rôle de ${u.name} mis à jour.`
                              )
                            }
                            className="p-1.5 rounded border border-[var(--border)] hover:bg-[var(--surface)] cursor-pointer"
                            title={u.role === 'admin' ? 'Rétrograder en étudiant' : 'Promouvoir administrateur'}
                          >
                            <Shield className="w-3.5 h-3.5" />
                          </button>

                          {!isSelf && (
                            <button
                              type="button"
                              onClick={() =>
                                void patchUser(
                                  u.id,
                                  { isActive: !u.is_active },
                                  u.is_active ? `Compte ${u.name} désactivé.` : `Compte ${u.name} réactivé.`
                                )
                              }
                              className="p-1.5 rounded border border-[var(--border)] hover:bg-[var(--surface)] cursor-pointer"
                              title={u.is_active ? 'Désactiver le compte' : 'Réactiver le compte'}
                            >
                              {u.is_active ? (
                                <UserX className="w-3.5 h-3.5 text-[var(--amber)]" />
                              ) : (
                                <UserCheck className="w-3.5 h-3.5 text-[var(--teal)]" />
                              )}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              setResetPwUserId(resetPwUserId === u.id ? null : u.id);
                              setNewPassword('');
                            }}
                            className="p-1.5 rounded border border-[var(--border)] hover:bg-[var(--surface)] cursor-pointer"
                            title="Réinitialiser le mot de passe"
                          >
                            <KeyRound className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Remettre à zéro toute la progression de ${u.name} ?`)) {
                                void patchUser(u.id, { resetProgress: true }, `Progression de ${u.name} réinitialisée.`);
                              }
                            }}
                            className="p-1.5 rounded border border-[var(--border)] hover:bg-[var(--surface)] cursor-pointer"
                            title="Réinitialiser sa progression"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>

                          {!isSelf && (
                            <button
                              type="button"
                              onClick={() => void deleteUser(u)}
                              className="p-1.5 rounded text-[var(--crimson)] hover:bg-[var(--crimson-bg)] cursor-pointer"
                              title="Supprimer ce compte"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                    {resetPwUserId === u.id && (
                      <tr>
                        <td colSpan={8} className="bg-[var(--surface)]/60">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-semibold">Nouveau mot de passe pour {u.name} :</span>
                            <input
                              type="password"
                              minLength={8}
                              value={newPassword}
                              onChange={(e) => setNewPassword(e.target.value)}
                              placeholder="8 caractères minimum"
                              className="px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)]"
                            />
                            <button
                              type="button"
                              onClick={async () => {
                                await patchUser(u.id, { password: newPassword }, `Mot de passe de ${u.name} modifié.`);
                                setResetPwUserId(null);
                                setNewPassword('');
                              }}
                              className="px-3 py-1.5 rounded bg-[#14213d] text-[#f7f4ec] font-semibold cursor-pointer"
                            >
                              Enregistrer
                            </button>
                            <button
                              type="button"
                              onClick={() => setResetPwUserId(null)}
                              className="px-2.5 py-1.5 rounded border border-[var(--border)] cursor-pointer"
                            >
                              Annuler
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
