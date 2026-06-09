export async function callOpenRouter(apiKey, systemPrompt, userPrompt) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://360ghar.com',
      'X-Title': '360 Ghar Property Search',
    },
    body: JSON.stringify({
      model: 'meta-llama/llama-3.3-70b-instruct:free',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: userPrompt   },
      ],
      temperature: 0.3,
      max_tokens: 600,
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || 'API error');
  return data.choices?.[0]?.message?.content || '';
}

export async function parseQueryWithAI(apiKey, query) {
  const system = `You are a real estate query parser for Gurgaon, India.
Extract structured filters from natural language property search queries.
Always respond with ONLY valid JSON — no markdown, no code fences, no explanation.
JSON schema:
{
  "bhk": "1BHK"|"2BHK"|"3BHK"|"4BHK"|"5BHK"|null,
  "maxPrice": number_in_lakhs_or_null,
  "minPrice": number_in_lakhs_or_null,
  "sectors": [list_of_sector_names_or_empty_array],
  "amenities": [keywords_from: "pool","gym","school","metro","park","hospital","garden","gym","ev","security"],
  "sunlight": "High"|"Medium"|"Low"|null,
  "minArea": number_in_sqft_or_null,
  "keywords": [other_preference_words]
}
Convert crores to lakhs (1 Cr = 100 L). Be liberal with sector name matching.`;

  const raw = await callOpenRouter(apiKey, system, query);
  try {
    const clean = raw.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch {
    return {};
  }
}

export async function generateSummary(apiKey, property, query) {
  const system = `You are a warm, knowledgeable real estate assistant for 360 Ghar — Gurgaon's premier AI-powered property platform.
Write a personalised 2-3 sentence explanation of why a specific property matches the user's search query.
Reference specific details from both the property and the original query.
Be conversational, genuine, and enthusiastic. Do not use bullet points. Write in a refined editorial style.`;

  const userMsg = `User searched for: "${query}"

Property details:
- ${property.bhk}, ${property.area} sq ft in ${property.sector}, Gurgaon
- Price: ${property.priceLabel}
- Floor: ${property.floor}
- Sunlight: ${property.sunlight}
- Amenities: ${property.amenities.join(', ')}
- Notable tags: ${property.tags.join(', ')}

Write a 2-3 sentence personalised match explanation.`;
  return callOpenRouter(apiKey, system, userMsg);
}