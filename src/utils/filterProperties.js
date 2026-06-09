export function filterAndScore(properties, filters, query) {
  return properties.map(p => {
    let score = 0;
    const reasons = [];

    if (filters.bhk && p.bhk === filters.bhk) { score += 30; reasons.push(`Exact ${filters.bhk} match`); }
    else if (!filters.bhk) score += 8;

    const priceLakhs = p.price;
    if (filters.maxPrice && priceLakhs > filters.maxPrice) { score -= 60; }
    else { score += 15; }
    if (filters.minPrice && priceLakhs < filters.minPrice) score -= 20;

    if (filters.sectors && filters.sectors.length > 0) {
      const matched = filters.sectors.some(s =>
        p.sector.toLowerCase().includes(String(s).toLowerCase().replace('sector', '').trim())
      );
      if (matched) { score += 25; reasons.push(`In ${p.sector}`); }
    }

    (filters.amenities || []).forEach(a => {
      const al = String(a).toLowerCase();
      if (al.includes('school') && p.amenities.some(x => x.toLowerCase().includes('school'))) { score += 15; reasons.push('Near school'); }
      if (al.includes('metro')  && p.amenities.some(x => x.toLowerCase().includes('metro')))  { score += 12; reasons.push('Metro access'); }
      if ((al.includes('pool') || al.includes('swim')) && p.pool) { score += 12; reasons.push('Swimming pool'); }
      if (al.includes('gym')    && p.gym) { score += 8; reasons.push('Gym available'); }
      if (al.includes('park')   && p.amenities.some(x => x.toLowerCase().includes('park')))   { score += 8; reasons.push('Park nearby'); }
      if (al.includes('hospital') && p.amenities.some(x => x.toLowerCase().includes('hospital'))) { score += 8; reasons.push('Hospital nearby'); }
      if (al.includes('garden') && p.amenities.some(x => x.toLowerCase().includes('garden'))) { score += 10; reasons.push('Garden'); }
      if (al.includes('ev')     && p.amenities.some(x => x.toLowerCase().includes('ev')))     { score += 6; reasons.push('EV charging'); }
    });

    if (filters.sunlight === 'High' && p.sunlight === 'High') { score += 12; reasons.push('Great natural light'); }
    if (filters.sunlight && filters.sunlight !== p.sunlight) score -= 5;

    if (filters.minArea && p.area < filters.minArea) score -= 20;

    (filters.keywords || []).forEach(k => {
      const kl = String(k).toLowerCase();
      if ((kl.includes('luxury') || kl.includes('premium')) && p.tags.some(t => t.toLowerCase().includes('premium') || t.toLowerCase().includes('luxury'))) score += 15;
      if ((kl.includes('budget') || kl.includes('affordable')) && p.price < 60) score += 10;
    });

    score += 5;
    const matchBadge = reasons.length > 0 ? reasons.slice(0, 2).join(' · ') : p.tags[0];
    return { ...p, score, matchBadge };
  })
  .filter(p => p.score > 0)
  .sort((a, b) => b.score - a.score);
}

export function filtersToChips(filters) {
  if (!filters) return [];
  return Object.entries(filters).flatMap(([k, v]) => {
    if (!v || (Array.isArray(v) && !v.length)) return [];
    if (k === 'bhk')      return [`BHK: ${v}`];
    if (k === 'maxPrice') return [`Under ₹${v}L`];
    if (k === 'minPrice') return [`Above ₹${v}L`];
    if (k === 'sunlight') return [`Sunlight: ${v}`];
    if (k === 'sectors'   && v.length) return v.map(s => `Area: ${s}`);
    if (k === 'amenities' && v.length) return v.map(a => a[0].toUpperCase() + a.slice(1));
    if (k === 'minArea')  return [`Min ${v} sqft`];
    return [];
  });
}
