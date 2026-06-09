import { useEffect, useState } from 'react';
import { generateSummary } from '../services/openrouter.js';

export default function SummaryModal({ property, onClose, query, apiKey }) {
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  useEffect(() => {
    if (!property) return;
    if (!query) {
      setSummary('Type a search query first to get AI-personalised match analysis.');
      return;
    }
    if (!apiKey) {
      setSummary('Add your OpenRouter API key above to get AI-generated property summaries.');
      return;
    }
    setLoading(true); setSummary(''); setError('');
    generateSummary(apiKey, property, query)
      .then((s) => setSummary(s))
      .catch(() => setError('Could not generate summary. Please check your API key.'))
      .finally(() => setLoading(false));
  }, [property?.id, query, apiKey]);

  if (!property) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(ev) => ev.stopPropagation()}>
        <div className="modal-thumb">
          <img src={property.image} alt={`${property.bhk} in ${property.sector}`} className="modal-thumb-img" />
          <div className="badge-360-modal">360° View</div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <h2 className="modal-title">{property.bhk} — {property.sector}</h2>
          <p className="modal-loc">📍 {property.sector}, Gurgaon · Floor {property.floor}</p>
          <div className="modal-stats">
            <div className="stat-box"><div className="stat-val">{property.priceLabel}</div><div className="stat-label">Price</div></div>
            <div className="stat-box"><div className="stat-val">{property.area.toLocaleString()}</div><div className="stat-label">Sq Ft</div></div>
            <div className="stat-box"><div className="stat-val">{property.sunlight}</div><div className="stat-label">Sunlight</div></div>
          </div>
          <div className="ai-summary-box">
            <div className="ai-summary-label">✦ AI Match Analysis</div>
            {loading ? (
              <div className="ai-spinner"><div className="spinner" />Generating personalised analysis…</div>
            ) : error ? (
              <p style={{ color: 'var(--muted)', fontSize: '13px' }}>{error}</p>
            ) : (
              <p className="ai-summary-text">{summary}</p>
            )}
          </div>
          <div className="modal-amenities">
            {property.amenities.map((a) => (
              <span key={a} className="filter-chip" style={{ fontSize: '12px' }}>{a}</span>
            ))}
          </div>
          <div style={{ marginTop: '18px', borderTop: '1px solid var(--border)', paddingTop: '18px' }}>
            <p style={{ fontSize: '12px', color: 'var(--muted2)' }}>
              🎥 360° virtual walkthrough available on request
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CompareModal({ properties, onClose }) {
  if (!properties || properties.length < 2) return null;
  const [a, b] = properties;

  const rows = [
    { label:'BHK',      av:a.bhk,                  bv:b.bhk },
    { label:'Price',    av:a.priceLabel,           bv:b.priceLabel,           winA:a.price<b.price,   winB:b.price<a.price },
    { label:'Area',     av:a.area+' sq ft',        bv:b.area+' sq ft',        winA:a.area>b.area,     winB:b.area>a.area },
    { label:'Floor',    av:'Floor '+a.floor,       bv:'Floor '+b.floor,       winA:a.floor>b.floor,   winB:b.floor>a.floor },
    { label:'Sunlight', av:a.sunlight,             bv:b.sunlight,             winA:a.sunlight==='High', winB:b.sunlight==='High' },
    { label:'Pool',     av:a.pool?'✓ Yes':'✗ No',  bv:b.pool?'✓ Yes':'✗ No',  winA:a.pool&&!b.pool,   winB:b.pool&&!a.pool },
    { label:'Gym',      av:a.gym ?'✓ Yes':'✗ No',  bv:b.gym ?'✓ Yes':'✗ No',  winA:a.gym &&!b.gym,    winB:b.gym &&!a.gym },
    { label:'Parking',  av:a.parking?'✓ Yes':'✗ No', bv:b.parking?'✓ Yes':'✗ No', winA:a.parking&&!b.parking, winB:b.parking&&!a.parking },
  ];
  const aWins = rows.filter((r) => r.winA).length;
  const bWins = rows.filter((r) => r.winB).length;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal compare-modal" onClick={(ev) => ev.stopPropagation()}>
        <div className="compare-modal-header">
          <h2 className="compare-modal-title">Property Comparison</h2>
          <button className="modal-close" style={{ position: 'static' }} onClick={onClose}>×</button>
        </div>
        <div className="compare-grid">
          {[a, b].map((p, i) => {
            const wins = i === 0 ? aWins : bWins;
            const isWinner = (i === 0 && aWins > bWins) || (i === 1 && bWins > aWins);
            return (
              <div key={p.id} className={`compare-col ${isWinner ? 'is-winner' : ''}`}>
                <div className="compare-thumb">
                  <img src={p.image} alt={`${p.bhk} in ${p.sector}`} className="compare-thumb-img" />
                </div>
                {isWinner && <span className="winner-badge">🏆 Better Value</span>}
                <div className="compare-col-title">{p.bhk} · {p.sector}</div>
                <div className="compare-col-sub">{p.priceLabel} · {p.area} sq ft</div>
                <div className="compare-wins-label">Wins {wins} of {rows.length} categories</div>
                {rows.map((r) => (
                  <div key={r.label} className="compare-row">
                    <span className="compare-row-label">{r.label}</span>
                    <span className={`compare-row-val ${(i === 0 && r.winA) || (i === 1 && r.winB) ? 'win' : ''}`}>
                      {i === 0 ? r.av : r.bv}
                    </span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
