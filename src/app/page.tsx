'use client';

import { useState, useMemo } from 'react';
import StrategyCard from '@/components/StrategyCard';
import CompareModal from '@/components/CompareModal';
import { strategies, Category, categoryLabels } from '@/data/strategies';

type SortKey = 'apy' | 'risk' | 'name';

const FILTERS: { key: 'all' | Category | 'points'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'lending', label: 'Lending' },
  { key: 'lp', label: 'LP' },
  { key: 'fixed', label: 'Fixed yield' },
  { key: 'loop', label: 'Loop / Multiply' },
  { key: 'ybs', label: 'Yield-bearing' },
  { key: 'delta', label: 'Delta neutral' },
  { key: 'points', label: '✦ Points only' },
];

export default function Home() {
  const [filter, setFilter] = useState<'all' | Category | 'points'>('all');
  const [sort, setSort] = useState<SortKey>('apy');
  const [query, setQuery] = useState('');
  const [compareMode, setCompareMode] = useState(false);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    let list = strategies.filter(s => {
      const matchFilter =
        filter === 'all' ? true :
        filter === 'points' ? s.points.length > 0 :
        s.category === filter;
      const matchSearch =
        !q ||
        s.proto.toLowerCase().includes(q) ||
        s.strategy.toLowerCase().includes(q) ||
        s.assets.some(a => a.toLowerCase().includes(q)) ||
        s.points.some(p => p.toLowerCase().includes(q));
      return matchFilter && matchSearch;
    });

    if (sort === 'apy') list = [...list].sort((a, b) => b.apy - a.apy);
    else if (sort === 'risk') list = [...list].sort((a, b) => a.risk - b.risk);
    else list = [...list].sort((a, b) => a.proto.localeCompare(b.proto) || a.strategy.localeCompare(b.strategy));

    return list;
  }, [filter, sort, query]);

  const compareItems = useMemo(() => strategies.filter(s => compareIds.includes(s.id)), [compareIds]);

  const toggleCompare = (id: number) => {
    setCompareIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 4 ? [...prev, id] : prev
    );
  };

  return (
    <main className="relative min-h-screen" style={{ zIndex: 1 }}>
      {/* Glow orbs */}
      <div className="glow-orb" style={{ width: 600, height: 600, top: -200, left: -200, background: 'rgba(153,69,255,0.06)' }} />
      <div className="glow-orb" style={{ width: 400, height: 400, top: 200, right: -100, background: 'rgba(20,241,149,0.05)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-semibold font-mono" style={{ background: 'rgba(20,241,149,0.08)', border: '1px solid rgba(20,241,149,0.2)', color: '#14F195' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#14F195' }} />
            SOLANA · STABLECOIN YIELDS
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-none tracking-tight mb-4">
            Find the best{' '}
            <span style={{ color: '#14F195' }}>yield</span>
            <br />
            on Solana
          </h1>
          <p className="text-lg max-w-xl" style={{ color: 'var(--muted)' }}>
            {strategies.length} strategies across lending, LP, fixed yield, loop/multiply, yield-bearing and delta neutral — all with full risk breakdowns.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Search + sort */}
          <div className="flex gap-3 flex-wrap">
            <div className="relative flex-1 min-w-60">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'var(--muted)' }}>⌕</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search protocol, stablecoin, strategy…"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </div>
            <div className="relative">
              <select
                className="sort-select"
                value={sort}
                onChange={e => setSort(e.target.value as SortKey)}
              >
                <option value="apy">Sort: Highest APY</option>
                <option value="risk">Sort: Lowest risk</option>
                <option value="name">Sort: Name A–Z</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-xs" style={{ color: 'var(--muted)' }}>▾</span>
            </div>
            <button
              className={`filter-pill ${compareMode ? 'active' : ''}`}
              onClick={() => {
                setCompareMode(p => !p);
                if (compareMode) { setCompareIds([]); setShowCompare(false); }
              }}
            >
              {compareMode ? 'Exit compare' : 'Compare'}
            </button>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map(f => (
              <button
                key={f.key}
                className={`filter-pill ${filter === f.key ? 'active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <div className="mb-6 text-sm" style={{ color: 'var(--muted)' }}>
          Showing {filtered.length} strateg{filtered.length === 1 ? 'y' : 'ies'}
          {filter !== 'all' && ` in ${filter === 'points' ? '✦ Points only' : categoryLabels[filter as Category]}`}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20" style={{ color: 'var(--muted)' }}>
            No strategies match your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-start">
            {filtered.map(s => (
              <StrategyCard
                key={s.id}
                strategy={s}
                compareMode={compareMode}
                isSelected={compareIds.includes(s.id)}
                onToggleCompare={toggleCompare}
              />
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-20 pt-8 border-t text-center text-xs" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
          APYs are indicative and change frequently. Always DYOR before depositing. Not financial advice.
        </div>
      </div>

      {/* Compare bar */}
      {compareMode && compareIds.length > 0 && (
        <div className="compare-bar">
          <span className="text-sm font-semibold" style={{ color: '#14F195' }}>
            {compareIds.length}/4
          </span>
          <span className="text-sm" style={{ color: 'var(--muted)', maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {compareItems.map(s => s.proto).join(', ')}
          </span>
          <button
            className="text-xs px-3 py-1.5 rounded-lg border transition-colors"
            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
            onClick={() => { setCompareIds([]); }}
          >
            Clear
          </button>
          <button
            className="cta-btn text-xs"
            style={{ padding: '7px 16px', fontSize: 13 }}
            onClick={() => setShowCompare(true)}
          >
            Compare ↗
          </button>
        </div>
      )}

      {/* Compare modal */}
      {showCompare && (
        <CompareModal items={compareItems} onClose={() => setShowCompare(false)} />
      )}
    </main>
  );
}
