'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Strategy, categoryLabels } from '@/data/strategies';

const LOGOS_AVAILABLE = ['Hylo','Exponent','Solomon','Loopscale','Perena','Kamino','Huma'];

function ProtoIcon({ proto, col }: { proto: string; col: { bg: string; text: string } }) {
  const [imgError, setImgError] = useState(false);
  const hasLogo = LOGOS_AVAILABLE.includes(proto) && !imgError;

  if (hasLogo) {
    return (
      <div className="proto-initials flex-shrink-0 overflow-hidden" style={{ background: col.bg }}>
        <Image
          src={`/logos/${proto}.png`}
          alt={proto}
          width={36}
          height={36}
          className="w-full h-full object-cover rounded-full"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div className="proto-initials text-xs font-bold flex-shrink-0" style={{ background: col.bg, color: col.text }}>
      {proto.substring(0, 2).toUpperCase()}
    </div>
  );
}

const PROTO_COLORS: Record<string, { bg: string; text: string }> = {
  Loopscale: { bg: '#1a2440', text: '#60a5fa' },
  Kamino: { bg: '#1a1a2e', text: '#a78bfa' },
  Jupiter: { bg: '#1e1a2e', text: '#c084fc' },
  Exponent: { bg: '#1a1a1a', text: '#d4d4d4' },
  Hylo: { bg: '#1a1a1a', text: '#e5e5e5' },
  Elemental: { bg: '#0f2a1a', text: '#4ade80' },
  OnRe: { bg: '#1a1f1a', text: '#86efac' },
  Huma: { bg: '#1a1a2a', text: '#818cf8' },
  Perena: { bg: '#1e1a2e', text: '#a78bfa' },
  Maple: { bg: '#1a1a2a', text: '#60a5fa' },
  Hastra: { bg: '#1a1a2e', text: '#60a5fa' },
  Solomon: { bg: '#1a1a1a', text: '#d4d4d4' },
  Solstice: { bg: '#2a1a2e', text: '#e879f9' },
};

const RISK_CONFIG = {
  Low: { color: '#14F195', label: 'Low' },
  Medium: { color: '#fbbf24', label: 'Medium' },
  High: { color: '#f97316', label: 'High' },
  'Very high': { color: '#ef4444', label: 'Very high' },
};

const ICON_CONFIG = (text: string) => {
  const t = text.toLowerCase();
  if (t.includes('none') || t.includes('no ') || t.includes('minimal') || t.includes('very low') || t.includes('n/a') || t.includes('principal protected') || t.includes('no direct')) {
    return { bg: 'rgba(20,241,149,0.1)', color: '#14F195', icon: '✓' };
  }
  if (t.includes('very high') || t.includes('triggers liquidation') || t.includes('first-loss') || t.includes('1/2 multisig')) {
    return { bg: 'rgba(239,68,68,0.12)', color: '#ef4444', icon: '!!' };
  }
  if (t.includes('high') || t.includes('moderate') || t.includes('medium') || t.includes('credit risk') || t.includes('dual')) {
    return { bg: 'rgba(251,191,36,0.1)', color: '#fbbf24', icon: '!' };
  }
  return { bg: 'rgba(96,165,250,0.1)', color: '#60a5fa', icon: 'i' };
};

interface Props {
  strategy: Strategy;
  compareMode: boolean;
  isSelected: boolean;
  onToggleCompare: (id: number) => void;
}

export default function StrategyCard({ strategy: s, compareMode, isSelected, onToggleCompare }: Props) {
  const [riskOpen, setRiskOpen] = useState(false);
  const [descOpen, setDescOpen] = useState(false);
  const [pointsOpen, setPointsOpen] = useState(false);

  const col = PROTO_COLORS[s.proto] || { bg: '#1a1a1a', text: '#d4d4d4' };
  const riskCfg = RISK_CONFIG[s.riskLabel];
  const hasPoints = s.points.length > 0;

  const basePct = s.incentivized && s.incentivePct > 0
    ? Math.round(((s.apy - s.incentivePct) / s.apy) * 100)
    : 100;

  const riskRows = [
    { label: 'Audit', value: s.rd.audit, forceInfo: true },
    { label: 'Multisig / team', value: s.rd.multisig, forceInfo: true },
    { label: 'Impermanent loss', value: s.rd.il },
    { label: 'Liquidation risk', value: s.rd.liquidation },
    { label: 'Depeg risk', value: s.rd.depeg },
  ];

  return (
    <div className={`card ${isSelected ? 'selected' : ''}`}>
      {/* Compare checkbox */}
      {compareMode && (
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleCompare(s.id)}
          className="absolute top-3 right-3 w-4 h-4 cursor-pointer accent-[#14F195] z-10"
          title="Add to compare"
        />
      )}

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3 gap-2">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            {/* Protocol logo / initials */}
            <ProtoIcon proto={s.proto} col={col} />
            <div className="min-w-0">
              <div className="font-semibold text-sm leading-tight truncate" style={{ color: 'var(--text)' }}>
                {s.proto}
              </div>
              <div className="text-xs mt-0.5 truncate" style={{ color: 'var(--muted)', maxWidth: 180 }}>
                {s.strategy}
              </div>
            </div>
          </div>
          {/* APY */}
          <div className="text-right flex-shrink-0">
            <div className="apy-value">{s.apy.toFixed(2)}%</div>
            <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>APY</div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {s.assets.map(a => (
            <span key={a} className="chip chip-asset">{a}</span>
          ))}
          <span className="chip chip-category">{categoryLabels[s.category]}</span>
          {hasPoints && (
            <button
              className="chip chip-points"
              onClick={() => setPointsOpen(p => !p)}
            >
              ✦ Points {pointsOpen ? '▴' : '▾'}
            </button>
          )}
        </div>

        {/* Points panel */}
        {hasPoints && pointsOpen && (
          <div className="mb-3 p-3 rounded-xl" style={{ background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.2)' }}>
            <div className="text-xs font-semibold mb-2" style={{ color: '#fbbf24', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              ✦ Points & Airdrops
            </div>
            {s.points.map(p => (
              <div key={p} className="flex items-center gap-2 text-xs mb-1" style={{ color: '#fde68a' }}>
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
                {p}
              </div>
            ))}
          </div>
        )}

        {/* Yield source bar */}
        <div className="mb-3">
          <div className="text-xs mb-1.5" style={{ color: 'var(--muted)' }}>Yield source</div>
          <div className="yield-bar">
            <div style={{ width: `${basePct}%`, height: '100%', background: '#14F195', borderRadius: '99px 0 0 99px' }} />
            {s.incentivized && s.incentivePct > 0 && (
              <div style={{ width: `${100 - basePct}%`, height: '100%', background: '#9945FF' }} />
            )}
          </div>
          <div className="flex gap-3 mt-1.5">
            <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--muted)' }}>
              <div className="w-2 h-2 rounded-full" style={{ background: '#14F195' }} />
              {s.incentivized && s.incentivePct > 0
                ? `Base ${(s.apy - s.incentivePct).toFixed(2)}%`
                : '100% base yield'}
            </div>
            {s.incentivized && s.incentivePct > 0 && (
              <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--muted)' }}>
                <div className="w-2 h-2 rounded-full" style={{ background: '#9945FF' }} />
                Incentivized {s.incentivePct.toFixed(2)}%
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        {descOpen && (
          <div className="text-xs leading-relaxed mb-3 py-3 border-t" style={{ color: 'var(--muted)', borderColor: 'var(--border)' }}>
            {s.desc}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
          {/* Risk button */}
          <button
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 -ml-2 transition-colors hover:bg-white/5"
            onClick={() => setRiskOpen(p => !p)}
          >
            <div className="flex gap-1">
              {[1, 2, 3, 4].map(i => (
                <div
                  key={i}
                  className="risk-dot"
                  style={{ background: i <= s.risk ? riskCfg.color : 'rgba(255,255,255,0.12)' }}
                />
              ))}
            </div>
            <span className="text-xs font-semibold" style={{ color: riskCfg.color }}>
              {s.riskLabel}
            </span>
            <span className="text-xs" style={{ color: 'var(--muted)', transition: 'transform 0.2s', display: 'inline-block', transform: riskOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              ▾
            </span>
          </button>

          <div className="flex items-center gap-2">
            <button
              className="text-xs underline underline-offset-2 transition-colors"
              style={{ color: 'var(--muted)' }}
              onClick={() => setDescOpen(p => !p)}
            >
              {descOpen ? 'Hide' : 'What is this?'}
            </button>
            {/* CTA */}
            <Link
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn text-xs px-3 py-1.5"
              style={{ borderRadius: 8, fontSize: 12, padding: '6px 14px' }}
            >
              Deposit ↗
            </Link>
          </div>
        </div>

        {/* Risk breakdown panel */}
        <div className={`expand-panel ${riskOpen ? 'open' : 'closed'}`}>
          <div className="pt-3">
            <div className="rounded-xl p-3" style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}>
              <div className="text-xs font-semibold mb-3" style={{ color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Risk breakdown
              </div>
              {riskRows.map((row, i) => {
                const cfg = row.forceInfo
                  ? { bg: 'rgba(96,165,250,0.1)', color: '#60a5fa', icon: 'i' }
                  : ICON_CONFIG(row.value);
                return (
                  <div key={row.label}>
                    {i > 0 && <div className="my-2" style={{ height: 1, background: 'var(--border)' }} />}
                    <div className="risk-row">
                      <div
                        className="risk-icon font-mono"
                        style={{ background: cfg.bg, color: cfg.color }}
                      >
                        {cfg.icon}
                      </div>
                      <div>
                        <div className="text-xs mb-0.5" style={{ color: 'var(--muted)' }}>{row.label}</div>
                        <div className="text-xs leading-relaxed" style={{ color: 'var(--text)' }}>{row.value}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
