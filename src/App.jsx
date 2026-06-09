import { useCallback, useEffect, useState } from 'react';
import SearchBar from './components/SearchBar.jsx';
import PropertyGrid from './components/PropertyGrid.jsx';
import SummaryModal, { CompareModal } from './components/SummaryModal.jsx';
import { PROPERTIES } from './data/properties.js';
import { parseFilters } from './utils/parseFilters.js';
import { filterAndScore, filtersToChips } from './utils/filterProperties.js';
import './styles/app.css';

export default function App() {
  const [query, setQuery]                       = useState('');
  const [apiKey, setApiKey]                     = useState('');
  const [results, setResults]                   = useState([]);
  const [filters, setFilters]                   = useState(null);
  const [loading, setLoading]                   = useState(false);
  const [hasSearched, setHasSearched]           = useState(false);
  const [selectedProp, setSelectedProp]         = useState(null);
  const [compareList, setCompareList]           = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  useEffect(() => {
    try {
      const k = localStorage.getItem('or_key_360g');
      if (k) setApiKey(k);
    } catch {}
  }, []);

  const handleSearch = useCallback(async (q) => {
    const text = (q ?? query).trim();
    if (!text) return;
    setLoading(true); setHasSearched(true); setFilters(null); setResults([]);
    try {
      const parsed = await parseFilters(text, apiKey);
      setFilters(parsed);
      const res = filterAndScore(PROPERTIES, parsed, text);
      setResults(res.length ? res : PROPERTIES.map((p) => ({ ...p, score: 1, matchBadge: p.tags[0] })));
    } finally {
      setLoading(false);
    }
  }, [query, apiKey]);

  const toggleCompare = (prop) => {
    setCompareList((prev) => {
      if (prev.find((p) => p.id === prop.id)) return prev.filter((p) => p.id !== prop.id);
      if (prev.length >= 2) return [prev[1], prop];
      return [...prev, prop];
    });
  };

  const chips = filtersToChips(filters);

  return (
    <div className="ghar-app">
      <header className="header">
        <div className="logo-wrap">
          <div className="logo">360<span>Ghar</span></div>
          <div className="logo-sub">AI &amp; VR Real Estate · Gurgaon</div>
        </div>
        <div className="header-badge">
          <span className="badge-ai">✦ AI Powered</span>
        </div>
      </header>

      <section className="hero">
        <p className="hero-eyebrow">India&apos;s Smartest Property Platform</p>
        <h1 className="hero-title">
          Find your <em>perfect</em> home<br />
          in <span className="accent-green">Gurgaon</span>
        </h1>
        <div className="divider" />
        <p className="hero-sub">Describe what you&apos;re looking for — our AI understands exactly what you need</p>
        <SearchBar
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
          loading={loading}
          apiKey={apiKey}
          setApiKey={setApiKey}
        />
      </section>

      {chips.length > 0 && (
        <div className="parsed-bar">
          <span className="parsed-label">Understood as:</span>
          {chips.map((c) => (
            <span key={c} className="filter-chip">{c}</span>
          ))}
        </div>
      )}

      {hasSearched && (
        <section className="results-section">
          {!loading && results.length > 0 && (
            <div className="results-header">
              <div className="results-count">
                <strong>{results.length}</strong> {results.length === 1 ? 'home' : 'homes'} matched
              </div>
              <div className="compare-hint">Tip: tap ＋ on a card to compare up to 2</div>
            </div>
          )}

          {compareList.length > 0 && (
            <div className="compare-bar">
              <div className="compare-bar-text">
                {compareList.length} of 2 selected for comparison
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  className="btn-compare-now"
                  disabled={compareList.length < 2}
                  onClick={() => setShowCompareModal(true)}
                  style={compareList.length < 2 ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
                >
                  Compare Now →
                </button>
                <button className="btn-clear-compare" onClick={() => setCompareList([])}>Clear</button>
              </div>
            </div>
          )}

          <PropertyGrid
            properties={results}
            loading={loading}
            hasSearched={hasSearched}
            onSelect={setSelectedProp}
            compareList={compareList}
            onToggleCompare={toggleCompare}
          />
        </section>
      )}

      {selectedProp && (
        <SummaryModal
          property={selectedProp}
          onClose={() => setSelectedProp(null)}
          query={query}
          apiKey={apiKey}
        />
      )}
      {showCompareModal && (
        <CompareModal
          properties={compareList}
          onClose={() => setShowCompareModal(false)}
        />
      )}
    </div>
  );
}