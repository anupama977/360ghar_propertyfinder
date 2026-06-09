import { parseQueryWithAI } from '../services/openrouter.js';

/** Regex-based fallback when no API key is set. */
export function basicParse(q) {
  const ql = q.toLowerCase();
  const bhkMatch = q.match(/(\d)\s*BHK/i);
  const maxPriceL = q.match(/(?:under|below|upto|within|max)\s*[₹]?\s*(\d+(?:\.\d+)?)\s*(lakhs?|lakh|L|cr(?:ore)?s?)/i);
  const maxPriceC = q.match(/[₹]?\s*(\d+(?:\.\d+)?)\s*(?:lakhs?|lakh|L|cr(?:ore)?s?)/i);
  let maxPrice = null;
  if (maxPriceL) {
    const val = parseFloat(maxPriceL[1]);
    maxPrice = maxPriceL[2].toLowerCase().startsWith('cr') ? val * 100 : val;
  } else if (maxPriceC) {
    const val = parseFloat(maxPriceC[1]);
    maxPrice = maxPriceC[2].toLowerCase().startsWith('cr') ? val * 100 : val;
  }
  return {
    bhk: bhkMatch ? bhkMatch[1] + 'BHK' : null,
    maxPrice,
    minPrice: null,
    amenities: ['school','metro','gym','pool','park','hospital','garden'].filter(a => ql.includes(a)),
    sunlight: ql.includes('sunlight') || ql.includes('natural light') ? 'High' : null,
    sectors: [],
    keywords: ['luxury','premium','budget','affordable'].filter(k => ql.includes(k)),
  };
}

export async function parseFilters(query, apiKey) {
  if (apiKey && apiKey.length > 10) {
    try {
      const parsed = await parseQueryWithAI(apiKey, query);
      if (parsed && Object.keys(parsed).length) return parsed;
    } catch {
      /* fall through to basic */
    }
  }
  return basicParse(query);
}
