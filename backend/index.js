require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');
const fs = require('fs');
const path = require('path');

const CACHE_FILE = path.join(__dirname, 'last_result.json');
const CACHE_MODE = process.env.CACHE_MODE === 'true';

function saveCache(data) {
  try { fs.writeFileSync(CACHE_FILE, JSON.stringify(data, null, 2)); } catch {}
}

function loadCache() {
  try { return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')); } catch { return null; }
}

const app = express();
const PORT = process.env.PORT || 3001;
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Track last API call to avoid hitting the 30k input tokens/min rate limit.
// Web search fetches full pages (~5–10k tokens per search × 5–6 searches = ~30k/request).
// We enforce a 70-second minimum gap between requests.
let lastApiCallTime = 0;
const MIN_GAP_MS = 70000;

async function callClaude(params, options, retries = 2) {
  const wait = MIN_GAP_MS - (Date.now() - lastApiCallTime);
  if (wait > 0) {
    console.log(`Rate limit buffer: waiting ${Math.ceil(wait / 1000)}s before API call...`);
    await new Promise(resolve => setTimeout(resolve, wait));
  }
  lastApiCallTime = Date.now();
  try {
    return await client.messages.create(params, options);
  } catch (err) {
    if (err.status === 429 && retries > 0) {
      const retryAfter = parseInt(err.headers?.['retry-after'] || '65', 10);
      const retryMs = (retryAfter + 5) * 1000;
      console.log(`429 rate limit hit — retrying in ${retryAfter + 5}s...`);
      await new Promise(resolve => setTimeout(resolve, retryMs));
      lastApiCallTime = Date.now();
      return callClaude(params, options, retries - 1);
    }
    throw err;
  }
}

app.use(cors());
app.use(express.json());

// M1 test route
app.get('/api/ping', (req, res) => {
  res.json('pong');
});

// Main activity search route
app.post('/api/find-activities', async (req, res) => {
  const { location, ages, interests, schedule, timeAvailable, activityType, budget, indoorOutdoor, page = 1, excludeNames = [] } = req.body;

  if (!location || !location.trim()) {
    return res.status(400).json({ error: 'Location is required.' });
  }

  const pageNum = Math.max(1, parseInt(page) || 1);
  const offset = (pageNum - 1) * 5;

  // Inject today's date so Claude can find genuinely timely events
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const dayOfWeek = today.getDay(); // 0=Sun, 5=Fri, 6=Sat
  // Find the upcoming Saturday and Sunday
  const daysUntilSat = (6 - dayOfWeek + 7) % 7 || 7;
  const daysUntilSun = (0 - dayOfWeek + 7) % 7 || 7;
  const sat = new Date(today); sat.setDate(today.getDate() + daysUntilSat);
  const sun = new Date(today); sun.setDate(today.getDate() + daysUntilSun);
  const weekendStr = `${sat.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} – ${sun.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;

  const agesLabel = ages && ages.trim() ? ages.trim() : 'not specified';

  // Infer time available from activity type
  const timeMap = {
    'Quick outing': '1–3 hours',
    'Overnight': 'Overnight stay',
    'Multi-day trip': 'Multiple days',
  };
  const inferredTime = timeMap[activityType] || '1–3 hours';

  const prompt = `You are a helpful family activity assistant. Today is ${dateStr}. This coming weekend is ${weekendStr}.

Use web search to find SPECIFIC, TIMELY events and activities near ${location} happening on ${weekendStr}.

STRICT RULES — follow all of these:
1. Every result MUST have a confirmed date of Saturday ${sat.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} or Sunday ${sun.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}. If you cannot confirm it is running this specific weekend, do not include it.
2. NO generic parks, playgrounds, or always-open venues unless they have a specific weekend event or program confirmed for ${weekendStr}.
3. Return FEWER than 5 results if needed — do not pad with generic places.
4. Every result must be a DIFFERENT type/category (e.g. not two festivals, not two museums).
5. Search specifically for "${location} events ${sat.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}" and "${location} kids activities this weekend" to find real listings.

Kids' ages: ${agesLabel}
- Prefer activities with explicit age ranges that include ${agesLabel}
- Flag in ageNote if it's a general all-ages event rather than age-specific

Other preferences:
- Location: ${location} (within 50 miles)
- Interests: ${interests && interests.length ? interests.join(', ') : 'general'}
- Time available: ${inferredTime}
- Activity type: ${activityType}
- Budget: ${budget}
- Setting: ${indoorOutdoor}

${excludeNames.length > 0 ? `DO NOT REPEAT these already-shown activities:\n${excludeNames.map(n => `- ${n}`).join('\n')}\n` : ''}

Return ONLY a valid JSON object, no other text:
{
  "activities": [
    {
      "name": "Activity name",
      "description": "1 sentence with specific date and time, e.g. 'Sat March 14, 10am–12pm — hands-on science workshop for kids at the library.'",
      "whyItMatches": "One short phrase, max 8 words. e.g. 'Free outdoor event, perfect for age 5'",
      "ageNote": "One short phrase, max 8 words. e.g. 'Ages 4–6' or 'All ages, good with parent'",
      "estimatedCost": "e.g. Free, $10/person",
      "distanceMiles": "e.g. ~8 miles",
      "websiteUrl": "https://actual-website.com",
      "mismatches": ["One short phrase per mismatch, max 8 words. Empty array if fully matches."]
    }
  ]
}`;

  // In cache mode, return saved results instantly — no API call
  if (CACHE_MODE) {
    const cached = loadCache();
    if (cached) {
      console.log('CACHE_MODE: returning cached results');
      return res.json(cached);
    }
    return res.status(503).json({ error: 'Cache mode is on but no cached results found. Run once without CACHE_MODE=true first.' });
  }

  const apiParams = {
    model: 'claude-sonnet-4-6',
    max_tokens: 4000,
    tools: [{ type: 'web_search_20250305', name: 'web_search' }],
    messages: [{ role: 'user', content: prompt }],
  };
  const apiOptions = { headers: { 'anthropic-beta': 'web-search-2025-03-05' } };

  try {
    const response = await callClaude(apiParams, apiOptions);

    // Log block types for debugging
    console.log('Claude response blocks:', JSON.stringify(response.content.map(b => ({ type: b.type, text: b.type === 'text' ? b.text?.slice(0, 200) : '...' })), null, 2));

    // With web search, Claude emits tool_use blocks then a final text block — get the last text block
    const textBlocks = response.content.filter(block => block.type === 'text');
    const textBlock = textBlocks[textBlocks.length - 1];
    if (!textBlock) {
      return res.status(500).json({ error: 'No text response from Claude.' });
    }

    // Parse the JSON Claude returned — strip markdown code fences if present
    const raw = textBlock.text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.log('Raw text from Claude (no JSON found):', textBlock.text.slice(0, 1000));
      return res.json({ activities: [], page: pageNum });
    }

    let data;
    try {
      data = JSON.parse(jsonMatch[0]);
    } catch (parseErr) {
      console.log('JSON parse error:', parseErr.message);
      console.log('Attempted to parse:', jsonMatch[0].slice(0, 500));
      return res.json({ activities: [], page: pageNum });
    }
    const result = { activities: data.activities || [], page: pageNum };
    saveCache(result);
    res.json(result);

  } catch (err) {
    console.error('Error calling Claude:', err.message, err.status, err.error);
    if (err.status === 429) {
      return res.status(429).json({ error: 'Too many requests — please wait 60 seconds and try again.' });
    }
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
