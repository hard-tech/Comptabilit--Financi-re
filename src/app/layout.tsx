import type { Metadata } from 'next';
import './globals.css';
import { ProgressProvider } from '@/context/ProgressContext';
import { AppShell } from '@/components/AppShell';

export const metadata: Metadata = {
  title: 'Atelier Comptable L1 Sorbonne — Cours, Exercices, QCM & Simulateur 1h30',
  description:
    'Plateforme interactive de Comptabilité Financière L1 Gestion Paris 1 Panthéon-Sorbonne (Réforme PCG 2025, Inventaire, Analyse Financière & Normes IFRS).',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <ProgressProvider>
          <AppShell>{children}</AppShell>
        </ProgressProvider>
      </body>
    </html>
  );
}
