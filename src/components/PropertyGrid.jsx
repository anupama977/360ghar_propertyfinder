import PropertyCard from './PropertyCard.jsx';

export default function PropertyGrid({
  properties,
  loading,
  hasSearched,
  onSelect,
  compareList,
  onToggleCompare,
}) {
  if (loading) {
    return (
      <div className="loading-state">
        <div className="big-spinner" />
        Finding your perfect home…
      </div>
    );
  }
  if (hasSearched && properties.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <div className="empty-text">No matches yet — try broadening your search</div>
      </div>
    );
  }
  if (!properties.length) return null;

  return (
    <div className="grid">
      {properties.map((p) => (
        <PropertyCard
          key={p.id}
          property={p}
          onClick={onSelect}
          compareSelected={!!compareList.find((c) => c.id === p.id)}
          onToggleCompare={onToggleCompare}
        />
      ))}
    </div>
  );
}