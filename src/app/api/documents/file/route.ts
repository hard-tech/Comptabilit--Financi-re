import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const MIME_TYPES: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.odt': 'application/vnd.oasis.opendocument.text',
  '.ods': 'application/vnd.oasis.opendocument.spreadsheet',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.doc': 'application/msword',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.txt': 'text/plain; charset=utf-8',
};

export async function GET(req: NextRequest) {
  const rel = req.nextUrl.searchParams.get('path');
  if (!rel) {
    return NextResponse.json({ error: 'Paramètre path manquant.' }, { status: 400 });
  }

  const rootDir = path.resolve(process.cwd());
  const resolved = path.resolve(rootDir, rel);

  // Prevent path traversal outside workspace root
  if (!resolved.startsWith(rootDir + path.sep) && resolved !== rootDir) {
    return NextResponse.json({ error: 'Accès interdit.' }, { status: 403 });
  }

  const ext = path.extname(resolved).toLowerCase();
  if (!MIME_TYPES[ext]) {
    return NextResponse.json({ error: 'Type de fichier non autorisé.' }, { status: 403 });
  }

  try {
    const fileBuffer = await fs.readFile(resolved);
    const filename = path.basename(resolved);
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': MIME_TYPES[ext],
        'Content-Disposition': `${ext === '.pdf' ? 'inline' : 'attachment'}; filename="${encodeURIComponent(filename)}"`,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Fichier introuvable.' }, { status: 404 });
  }
}
