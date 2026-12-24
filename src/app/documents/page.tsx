'use client';

import React, { useEffect, useState, useMemo } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Save,
  Search,
  Upload,
} from 'lucide-react';
import { useProgress, DocumentNote } from '@/context/ProgressContext';

interface UniversityDocItem {
  id: string;
  name: string;
  relativePath: string;
  folder: 'Cours' | 'TD' | 'Annales compta' | 'Racine';
  extension: string;
  sizeBytes: number;
  theme: 'T1' | 'T2' | 'T3' | 'Transversal';
  pedagogicalRole: string;
  warning?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

export default function DocumentsPage() {
  const { state, saveDocumentNote } = useProgress();
  const [docs, setDocs] = useState<UniversityDocItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [folderFilter, setFolderFilter] = useState<string>('ALL');
  const [themeFilter, setThemeFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<UniversityDocItem | null>(null);
  const [previewPdfPath, setPreviewPdfPath] = useState<string | null>(null);

  // Note editor
  const [noteDraft, setNoteDraft] = useState('');
  const [priorityDraft, setPriorityDraft] = useState<DocumentNote['priority']>('Indispensable');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  // Upload state
  const [uploadFolder, setUploadFolder] = useState<'Cours' | 'TD' | 'Annales compta'>('Cours');
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/documents');
      const data = await res.json();
      setDocs(data.documents ?? []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const filteredDocs = useMemo(() => {
    return docs.filter((d) => {
      if (folderFilter !== 'ALL' && d.folder !== folderFilter) return false;
      if (themeFilter !== 'ALL' && d.theme !== themeFilter) return false;
      if (
        search.trim() &&
        !d.name.toLowerCase().includes(search.toLowerCase()) &&
        !d.pedagogicalRole.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [docs, folderFilter, themeFilter, search]);

  const handleSelectDoc = (doc: UniversityDocItem) => {
    setSelectedDoc(doc);
    const existing = state.documentNotes[doc.relativePath];
    setNoteDraft(existing?.note ?? '');
    setPriorityDraft(existing?.priority ?? 'Indispensable');
    if (doc.extension === 'PDF') {
      setPreviewPdfPath(doc.relativePath);
    } else {
      setPreviewPdfPath(null);
    }
  };

  const handleSaveNote = () => {
    if (!selectedDoc) return;
    saveDocumentNote(selectedDoc.relativePath, noteDraft, priorityDraft);
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 2000);
  };

  const handleFileUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fileInput = form.elements.namedItem('file') as HTMLInputElement;
    if (!fileInput?.files?.[0]) return;

    setUploading(true);
    setUploadMsg(null);
    try {
      const fd = new FormData();
      fd.append('file', fileInput.files[0]);
      fd.append('folder', uploadFolder);
      const res = await fetch('/api/documents', { method: 'POST', body: fd });
      const data = await res.json();
      if (res.ok) {
        setUploadMsg(`Document importé avec succès dans ${data.relativePath}`);
        fileInput.value = '';
        await fetchDocuments();
      } else {
        setUploadMsg(data.error || "Erreur lors de l'importation.");
      }
    } catch {
      setUploadMsg("Erreur réseau lors de l'importation.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sorbonne-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
              Référentiel Officiel L1 Gestion Paris 1
            </div>
            <h2 className="font-serif-title text-2xl sm:text-3xl mt-1">
              Bibliothèque de vos Documents Universitaires
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-3xl">
              Tous les cours, exercices, QCM et pièges de la plateforme sont construits à partir de vos{' '}
              <strong>{docs.length} documents réels</strong> (CM du Pr Stéphane Lefrancq, transcriptions d’amphi, TD Séances 1 à 11 et Annales de QCM 2016–2026). Consultez vos PDF directement ici, annotez-les et importez vos nouveaux supports.
            </p>
          </div>

          {/* Upload form */}
          <form
            onSubmit={handleFileUpload}
            className="sorbonne-panel p-3.5 bg-[var(--surface)]/50 flex flex-col gap-2 text-xs w-full sm:w-auto"
          >
            <div className="font-bold uppercase tracking-wider text-[var(--ink)] flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-[var(--brass)]" />
              Importer un nouveau support (PDF, ODT, DOCX, ODS)
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={uploadFolder}
                onChange={(e) => setUploadFolder(e.target.value as 'Cours' | 'TD' | 'Annales compta')}
                className="px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] font-medium"
              >
                <option value="Cours">Dossier : Cours</option>
                <option value="TD">Dossier : TD</option>
                <option value="Annales compta">Dossier : Annales compta</option>
              </select>
              <input
                type="file"
                name="file"
                accept=".pdf,.odt,.docx,.doc,.ods,.xlsx,.txt"
                required
                className="text-xs max-w-[210px]"
              />
              <button
                type="submit"
                disabled={uploading}
                className="px-3 py-1.5 rounded bg-[#14213d] text-[#f7f4ec] font-semibold hover:bg-[#1e325c] transition cursor-pointer disabled:opacity-50"
              >
                {uploading ? 'Import...' : 'Ajouter'}
              </button>
            </div>
            {uploadMsg && <div className="text-[11px] font-medium text-[var(--teal)]">{uploadMsg}</div>}
          </form>
        </div>

        {/* Hiérarchie des sources */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded bg-[var(--surface)]/60 border border-[var(--border)]">
            <span className="font-bold text-[var(--navy)]">1. Cours &amp; Diaporamas CM</span>
            <p className="text-[var(--ink-muted)] mt-0.5">
              Référence prioritaire absolue (Fondements, Opérations 2.1/2.2, Inventaire 4.1/4.2, Analyse 5.1/5.2 &amp; CM 12 IFRS).
            </p>
          </div>
          <div className="p-3 rounded bg-[var(--surface)]/60 border border-[var(--border)]">
            <span className="font-bold text-[var(--navy)]">2. TD &amp; Corrigés (Séances 1–11)</span>
            <p className="text-[var(--ink-muted)] mt-0.5">
              Fixent les méthodes exigées : Cas Alpha, Cas Vénus, Cabécou, TSIG PCG 2025 (657/757 en exploitation).
            </p>
          </div>
          <div className="p-3 rounded bg-[var(--surface)]/60 border border-[var(--border)]">
            <span className="font-bold text-[var(--navy)]">3. Annales Récentes (2024–2026)</span>
            <p className="text-[var(--ink-muted)] mt-0.5">
              Format officiel Cloet-Lefrancq : 30 QCM, « compte de classe X - Intitulé », barème tout ou rien, sans calculatrice.
            </p>
          </div>
          <div className="p-3 rounded bg-[var(--amber-bg)] border border-[var(--amber)]/40">
            <span className="font-bold text-[var(--amber)]">4. Archives 2016–2022 (Vigilance)</span>
            <p className="text-[var(--ink-muted)] mt-0.5">
              Attention aux sujets Baetche ou pré-2025 : ignorez l’escompte (665/765), les effets (EAR/EAP) et remplacez 675/775 par 657/757.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="sorbonne-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {['ALL', 'Cours', 'TD', 'Annales compta', 'Racine'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFolderFilter(f)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition cursor-pointer ${
                folderFilter === f
                  ? 'bg-[#14213d] text-[#f7f4ec]'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {f === 'ALL' ? 'Tous les dossiers' : f}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={themeFilter}
            onChange={(e) => setThemeFilter(e.target.value)}
            className="px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs font-medium"
          >
            <option value="ALL">Tous les thèmes</option>
            <option value="T1">Thème 1 — Écritures courantes</option>
            <option value="T2">Thème 2 — Inventaire</option>
            <option value="T3">Thème 3 — Analyse financière &amp; IFRS</option>
            <option value="Transversal">Transversal / Partiels complets</option>
          </select>

          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[var(--ink-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un document..."
              className="pl-8 pr-3 py-1.5 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs w-56"
            />
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Document List */}
        <div className="lg:col-span-6 space-y-2.5">
          {loading ? (
            <div className="sorbonne-panel p-6 text-sm text-[var(--ink-muted)]">
              Lecture des dossiers Cours, TD et Annales...
            </div>
          ) : filteredDocs.length === 0 ? (
            <div className="sorbonne-panel p-6 text-sm text-[var(--ink-muted)]">
              Aucun document ne correspond à vos filtres.
            </div>
          ) : (
            filteredDocs.map((doc) => {
              const savedNote = state.documentNotes[doc.relativePath];
              const isSelected = selectedDoc?.id === doc.id;
              return (
                <div
                  key={doc.id}
                  onClick={() => handleSelectDoc(doc)}
                  className={`sorbonne-panel p-3.5 cursor-pointer transition hover:border-[var(--brass)] ${
                    isSelected ? 'ring-2 ring-[var(--brass)] bg-[var(--surface)]/40' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      {doc.extension === 'ODS' || doc.extension === 'XLSX' ? (
                        <FileSpreadsheet className="w-5 h-5 text-[var(--teal)] shrink-0 mt-0.5" />
                      ) : doc.folder === 'Cours' ? (
                        <BookOpen className="w-5 h-5 text-[var(--navy)] shrink-0 mt-0.5" />
                      ) : (
                        <FileText className="w-5 h-5 text-[var(--brass)] shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <div className="font-semibold text-sm truncate" title={doc.name}>
                          {doc.name}
                        </div>
                        <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                          {doc.pedagogicalRole}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <div className="flex items-center gap-1.5">
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[var(--surface)] text-[var(--ink)]">
                          {doc.folder}
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono-num font-bold bg-[#14213d] text-[#f7f4ec]">
                          {doc.theme}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono-num text-[var(--ink-muted)]">
                        {doc.extension} • {formatBytes(doc.sizeBytes)}
                      </span>
                    </div>
                  </div>

                  {doc.warning && (
                    <div className="mt-2 p-2 rounded bg-[var(--amber-bg)] text-[var(--amber)] text-[11px] flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{doc.warning}</span>
                    </div>
                  )}

                  {savedNote?.note && (
                    <div className="mt-2 text-[11px] px-2 py-1 rounded bg-[var(--teal-bg)] text-[var(--teal)] truncate">
                      Note ({savedNote.priority}) : {savedNote.note}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Document Viewer & Personal Notes */}
        <div className="lg:col-span-6 lg:sticky lg:top-4 space-y-4">
          {selectedDoc ? (
            <div className="sorbonne-card p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--brass)]">
                    {selectedDoc.folder} • {selectedDoc.theme}
                  </span>
                  <h3 className="font-serif-title text-lg font-semibold mt-0.5">
                    {selectedDoc.name}
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)]">{selectedDoc.relativePath}</p>
                </div>

                <a
                  href={`/api/documents/file?path=${encodeURIComponent(selectedDoc.relativePath)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#14213d] text-[#f7f4ec] text-xs font-semibold hover:bg-[#1e325c] transition"
                >
                  {selectedDoc.extension === 'PDF' ? (
                    <>
                      <ExternalLink className="w-3.5 h-3.5" />
                      Ouvrir plein écran
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      Télécharger ({selectedDoc.extension})
                    </>
                  )}
                </a>
              </div>

              {previewPdfPath && (
                <div className="rounded border border-[var(--border)] overflow-hidden bg-neutral-900">
                  <iframe
                    src={`/api/documents/file?path=${encodeURIComponent(previewPdfPath)}`}
                    title={selectedDoc.name}
                    className="w-full h-[440px]"
                  />
                </div>
              )}

              {/* Personal study notes on this document */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                    Vos notes personnelles &amp; conventions du professeur sur ce support
                  </label>
                  <select
                    value={priorityDraft}
                    onChange={(e) => setPriorityDraft(e.target.value as DocumentNote['priority'])}
                    className="px-2 py-1 rounded border border-[var(--border)] bg-[var(--surface-low)] text-xs font-semibold"
                  >
                    <option value="Indispensable">Indispensable</option>
                    <option value="À revoir">À revoir</option>
                    <option value="Maîtrisé">Maîtrisé</option>
                  </select>
                </div>
                <textarea
                  rows={4}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Ex : Attention à la Q13 sur la cession au 31/12, ou remarque orale du chargé de TD..."
                  className="w-full p-2.5 rounded border border-[var(--border)] bg-[var(--surface)]/40 text-sm"
                />
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleSaveNote}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[var(--teal)] text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Enregistrer ma note
                  </button>
                  {noteSavedToast && (
                    <span className="text-xs font-semibold text-[var(--teal)]">
                      ✓ Note sauvegardée dans votre espace
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="sorbonne-card p-8 text-center text-sm text-[var(--ink-muted)] space-y-2">
              <FolderOpen className="w-10 h-10 mx-auto text-[var(--brass)] opacity-80" />
              <div className="font-semibold text-[var(--ink)]">
                Sélectionnez un document universitaire à gauche
              </div>
              <p className="text-xs max-w-md mx-auto">
                Les fichiers PDF s’affichent instantanément dans la liseuse intégrée, et vous pouvez enregistrer vos remarques de TD ou de cours magistral sur chaque fichier.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
