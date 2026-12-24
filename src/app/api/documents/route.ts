import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export interface UniversityDocItem {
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

const ALLOWED_FOLDERS = ['Cours', 'TD', 'Annales compta'];
const ALLOWED_EXTS = new Set(['.pdf', '.odt', '.docx', '.doc', '.ods', '.xlsx', '.txt']);

function classifyDocument(relPath: string, name: string, folder: UniversityDocItem['folder']): {
  theme: UniversityDocItem['theme'];
  pedagogicalRole: string;
  warning?: string;
} {
  const lower = name.toLowerCase();

  if (lower.includes('baetche') || lower.includes('2016') || lower.includes('2017') || lower.includes('2018') || lower.includes('2019') || lower.includes('2020')) {
    return {
      theme: 'Transversal',
      pedagogicalRole: 'Ancienne annale (archive historique)',
      warning:
        'Ancien enseignant / ancien programme avant réforme PCG 2025 : attention aux comptes 675/775 supprimés et aux effets de commerce/escompte hors programme actuel.',
    };
  }

  if (lower.includes('2022') || lower.includes('2024')) {
    return {
      theme: 'Transversal',
      pedagogicalRole: 'Annale QCM Sorbonne (Cloet-Lefrancq)',
      warning:
        'Excellent pour le style des QCM, mais appliquez désormais le PCG 2025 (cessions d’immos 657/757 en résultat d’exploitation) et ignorez les questions d’effets de commerce (EAR/EAP).',
    };
  }

  if (lower.includes('2025') || lower.includes('format actuel')) {
    return {
      theme: 'Transversal',
      pedagogicalRole: 'Annale officielle au format actuel (30 QCM — 1h30)',
    };
  }

  if (lower.includes('inventaire') || lower.includes('4.1') || lower.includes('4.2') || lower.includes('seances 5-6') || lower.includes('seances7-8') || lower.includes('seance 8') || lower.includes('seance 9') || lower.includes('cm n°5') || lower.includes('cm n°6')) {
    return {
      theme: 'T2',
      pedagogicalRole:
        folder === 'Annales compta'
          ? 'QCM Officiel CC2 — Opérations d’inventaire'
          : folder === 'TD'
          ? 'Support & exercices de TD — Travaux d’inventaire'
          : 'Cours magistral — Opérations d’inventaire (amortissements, dépréciations, provisions, stocks, régularisations, cessions)',
    };
  }

  if (
    lower.includes('analyse') ||
    lower.includes('5.1') ||
    lower.includes('5.2') ||
    lower.includes('seances10-11') ||
    lower.includes('séances 10 et 11') ||
    lower.includes('desjoyaux') ||
    lower.includes('voyageurs')
  ) {
    return {
      theme: 'T3',
      pedagogicalRole:
        lower.includes('2.2.odt')
          ? 'Transcription intégrale du CM n°12 — Normes Internationales IFRS'
          : lower.includes('desjoyaux') || lower.includes('voyageurs')
          ? 'Rapport financier réel étudié en cours magistral'
          : folder === 'TD'
          ? 'TD d’Analyse financière (TSIG PCG 2025, CAF, Bilan fonctionnel & financier)'
          : 'Cours magistral — Initiation à l’analyse financière & Normes IFRS',
    };
  }

  if (
    lower.includes('fondement') ||
    lower.includes('1_') ||
    lower.includes('2.1') ||
    lower.includes('2.2') ||
    lower.includes('ecriture') ||
    lower.includes('écrtiure') ||
    lower.includes('seance 1') ||
    lower.includes('seance 2') ||
    lower.includes('seance 3') ||
    lower.includes('seance 4') ||
    lower.includes('td n°') ||
    lower.includes('td comptapilité') ||
    lower.includes('journal') ||
    lower.includes('annale 2026')
  ) {
    return {
      theme: 'T1',
      pedagogicalRole:
        folder === 'Annales compta'
          ? 'QCM Officiel CC1 2026 — Fondements & Écritures courantes'
          : folder === 'TD'
          ? 'Énoncé / Corrigé de TD — Écritures courantes (Séances 1 à 4)'
          : 'Cours magistral — Fondements & Opérations courantes',
    };
  }

  return {
    theme: 'Transversal',
    pedagogicalRole: 'Document de travail & cahier des charges',
  };
}

async function scanDir(
  baseDir: string,
  currentDir: string,
  topFolder: UniversityDocItem['folder'],
  results: UniversityDocItem[]
) {
  let entries;
  try {
    entries = await fs.readdir(currentDir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'src' || entry.name === 'public') {
      continue;
    }
    const fullPath = path.join(currentDir, entry.name);
    const relPath = path.relative(baseDir, fullPath).replace(/\\/g, '/');

    if (entry.isDirectory()) {
      if (topFolder !== 'Racine') {
        await scanDir(baseDir, fullPath, topFolder, results);
      }
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (!ALLOWED_EXTS.has(ext)) continue;
      const stat = await fs.stat(fullPath);
      const meta = classifyDocument(relPath, entry.name, topFolder);
      results.push({
        id: Buffer.from(relPath).toString('base64url'),
        name: entry.name,
        relativePath: relPath,
        folder: topFolder,
        extension: ext.replace('.', '').toUpperCase(),
        sizeBytes: stat.size,
        ...meta,
      });
    }
  }
}

export async function GET() {
  const rootDir = process.cwd();
  const docs: UniversityDocItem[] = [];

  for (const folder of ALLOWED_FOLDERS) {
    const dirPath = path.join(rootDir, folder);
    await scanDir(rootDir, dirPath, folder as UniversityDocItem['folder'], docs);
  }
  await scanDir(rootDir, rootDir, 'Racine', docs);

  return NextResponse.json({ documents: docs });
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const targetFolder = (formData.get('folder') as string) || 'Cours';

    if (!file) {
      return NextResponse.json({ error: 'Aucun fichier fourni.' }, { status: 400 });
    }
    if (!ALLOWED_FOLDERS.includes(targetFolder)) {
      return NextResponse.json({ error: 'Dossier cible invalide.' }, { status: 400 });
    }

    const safeName = path.basename(file.name).replace(/[<>:"/\\|?*]/g, '_');
    const ext = path.extname(safeName).toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) {
      return NextResponse.json(
        { error: 'Extension non supportée (utilisez PDF, ODT, DOCX, ODS, XLSX ou TXT).' },
        { status: 400 }
      );
    }

    const destDir = path.join(process.cwd(), targetFolder);
    await fs.mkdir(destDir, { recursive: true });
    const destPath = path.join(destDir, safeName);
    const bytes = await file.arrayBuffer();
    await fs.writeFile(destPath, Buffer.from(bytes));

    return NextResponse.json({
      ok: true,
      relativePath: `${targetFolder}/${safeName}`,
    });
  } catch (err) {
    console.error('Upload document error:', err);
    return NextResponse.json({ error: "Échec de l'importation du document." }, { status: 500 });
  }
}
