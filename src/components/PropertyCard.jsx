import MatchBadge from './MatchBadge.jsx';

export default function PropertyCard({
  property,
  onClick,
  compareSelected = false,
  onToggleCompare,
  showCompare = true,
}) {
  return (
    <div
      className={`card ${compareSelected ? 'compare-selected' : ''}`}
      style={{ animationDelay: `${(property.id % 6) * 70}ms` }}
      onClick={() => onClick(property)}
    >
      <div className="card-thumb">
        <img
          src={property.image}
          alt={`${property.bhk} in ${property.sector}`}
          className="thumb-img"
          loading="lazy"
        />
        <div className="thumb-overlay" />
        <div className="badge-360">360° View</div>
        <MatchBadge text={property.matchBadge} />
        {showCompare && (
          <div
            className={`checkbox-compare ${compareSelected ? 'checked' : ''}`}
            onClick={(ev) => { ev.stopPropagation(); onToggleCompare?.(property); }}
            title={compareSelected ? 'Remove from comparison' : 'Add to comparison'}
          >
            {compareSelected ? '✓' : '+'}
          </div>
        )}
      </div>
      <div className="card-body">
        <div className="card-title">{property.bhk}</div>
        <div className="card-loc">📍 {property.sector}, Gurgaon</div>
        <div className="card-meta">
          <div>
            <div className="card-price">{property.priceLabel}</div>
            <div className="card-price-sub">onwards</div>
          </div>
          <div className="card-area">
            <strong>{property.area.toLocaleString()} sq ft</strong>
            Floor {property.floor}
          </div>
        </div>
        <div className="card-tags">
          {property.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}