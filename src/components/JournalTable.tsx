import React from 'react';
import { JournalRow } from '@/types/accounting';

interface JournalTableProps {
  title?: string;
  rows: JournalRow[];
  compact?: boolean;
}

export function formatAmount(val?: string | number): string {
  if (val === undefined || val === null || val === '') return '';
  if (typeof val === 'number') {
    return val.toLocaleString('fr-FR', {
      minimumFractionDigits: Number.isInteger(val) ? 0 : 2,
      maximumFractionDigits: 2,
    }) + ' €';
  }
  return val;
}

export function JournalTable({ title, rows, compact = false }: JournalTableProps) {
  return (
    <div className="my-3 overflow-x-auto rounded border border-[var(--border)]">
      {title && (
        <div className="bg-[var(--surface)] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--ink)] border-b border-[var(--border)]">
          {title}
        </div>
      )}
      <table className={`journal-table ${compact ? 'text-xs' : ''}`}>
        <thead>
          <tr>
            <th style={{ width: '13%' }}>Date</th>
            <th style={{ width: '14%' }}>Compte</th>
            <th style={{ width: '43%' }}>Intitulé</th>
            <th className="num" style={{ width: '15%' }}>Débit</th>
            <th className="num" style={{ width: '15%' }}>Crédit</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const isCredit = !row.debit && Boolean(row.credit);
            return (
              <tr key={idx} className={isCredit ? 'credit-row' : ''}>
                <td className="font-mono-num text-xs text-[var(--ink-muted)]">{row.date}</td>
                <td className="font-mono-num font-semibold text-[var(--navy)]">{row.compte}</td>
                <td className="intitule-cell">
                  <span className="font-medium">{row.intitule}</span>
                  {row.note && (
                    <span className="block text-xs italic text-[var(--ink-muted)] mt-0.5">
                      {row.note}
                    </span>
                  )}
                </td>
                <td className="num font-semibold text-[var(--ink)]">{formatAmount(row.debit)}</td>
                <td className="num font-semibold text-[var(--ink)]">{formatAmount(row.credit)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
