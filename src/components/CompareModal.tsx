'use client';

import Link from 'next/link';
import { Strategy, categoryLabels } from '@/data/strategies';

interface Props {
  items: Strategy[];
  onClose: () => void;
}

const RISK_COLORS: Record<string, string> = {
  Low: '#14F195',
  Medium: '#fbbf24',
  High: '#f97316',
  'Very high': '#ef4444',
};

export default function CompareModal({ items, onClose }: Props) {
  if (items.length === 0) return null;

  const rows: { label: string; render: (s: Strategy) => React.ReactNode }[] = [
    { label: 'Protocol', render: s => s.proto },
    { label: 'Strategy', render: s => s.strategy },
    { label: 'Assets', render: s => s.assets.join(', ') },
    {
      label: 'APY',
      render: s => (
        <span style={{ color: '#14F195', fontFamily: 'DM Mono, monospace', fontWeight: 500 }}>
          {s.apy.toFixed(2)}%
        </span>
      ),
    },
    {
      label: 'Yield source',
      render: s => s.incentivized && s.incentivePct > 0
        ? `Base ${(s.apy - s.incentivePct).toFixed(2)}% + Incentivized ${s.incentivePct.toFixed(2)}%`
        : '100% base yield',
    },
    { label: 'Category', render: s => categoryLabels[s.category] },
    {
      label: 'Points',
      render: s => s.points.length > 0
        ? <span style={{ color: '#fbbf24' }}>{s.points.join(', ')}</span>
        : <span style={{ color: 'var(--muted)' }}>—</span>,
    },
    {
      label: 'Risk',
      render: s => (
        <span style={{ color: RISK_COLORS[s.riskLabel], fontWeight: 600 }}>{s.riskLabel}</span>
      ),
    },
    { label: 'Audit', render: s => s.rd.audit },
    { label: 'Multisig', render: s => s.rd.multisig },
    { label: 'IL risk', render: s => s.rd.il },
    { label: 'Liquidation', render: s => s.rd.liquidation },
    { label: 'Depeg', render: s => s.rd.depeg },
  ];

  return (
    <div className="compare-modal" onClick={onClose}>
      <div
        className="relative w-full max-w-5xl max-h-[85vh] overflow-hidden rounded-2xl"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <h2 className="text-lg font-bold">Side-by-side comparison</h2>
          <button
            onClick={onClose}
            className="text-xl transition-colors hover:text-white"
            style={{ color: 'var(--muted)' }}
          >
            ✕
          </button>
        </div>

        {/* Table */}
        <div className="overflow-auto max-h-[calc(85vh-70px)]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr style={{ background: 'var(--surface2)' }}>
                <th className="text-left p-3 text-xs font-semibold sticky left-0" style={{ color: 'var(--muted)', background: 'var(--surface2)', minWidth: 100 }}>
                  Field
                </th>
                {items.map(s => (
                  <th key={s.id} className="text-left p-3" style={{ minWidth: 180 }}>
                    <div className="text-sm font-bold">{s.proto}</div>
                    <div className="text-xs font-normal mt-0.5" style={{ color: 'var(--muted)' }}>{s.strategy}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.label} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)' }}>
                  <td
                    className="p-3 text-xs font-semibold sticky left-0"
                    style={{ color: 'var(--muted)', background: i % 2 === 0 ? 'var(--surface)' : 'var(--surface2)', minWidth: 100 }}
                  >
                    {row.label}
                  </td>
                  {items.map(s => (
                    <td key={s.id} className="p-3 text-xs align-top" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
                      {row.render(s)}
                    </td>
                  ))}
                </tr>
              ))}
              {/* CTA row */}
              <tr>
                <td className="p-3 sticky left-0" style={{ background: 'var(--surface)' }} />
                {items.map(s => (
                  <td key={s.id} className="p-3">
                    <Link
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-btn"
                      style={{ display: 'inline-flex', fontSize: 12 }}
                    >
                      Deposit ↗
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
