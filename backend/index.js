require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT || 3001;
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.use(cors());
app.use(express.json());

// M1 test route
app.get('/api/ping', (req, res) => {
  res.json('pong');
});

// Main activity search route
app.post('/api/find-activities', async (req, res) => {
  const { location, ages, interests, schedule, timeAvailable, activityType, budget, indoorOutdoor, page = 1 } = req.body;

  if (!location || !location.trim()) {
    return res.status(400).json({ error: 'Location is required.' });
  }

  const pageNum = Math.max(1, parseInt(page) || 1);
  const offset = (pageNum - 1) * 5;

  const prompt = `You are a helpful family activity assistant. Search the web for real, currently operating family activities near ${location}.

Parent's preferences:
- Location: ${location} (find activities within 50 miles)
- Kids' ages: ${ages || 'not specified'}
- Interests: ${interests && interests.length ? interests.join(', ') : 'general'}
- Schedule: ${schedule}
- Time available: ${timeAvailable}
- Activity type: ${activityType}
- Budget: ${budget}
- Setting preference: ${indoorOutdoor}

Use web search to find REAL, currently operating activities, parks, venues, or events that match these preferences. Do not make up places.

Return results ${offset + 1} through ${offset + 5} (this is page ${pageNum}).${pageNum > 1 ? ' Find DIFFERENT activities from what you would have returned on page 1.' : ''}

Return ONLY a valid JSON object in this exact format, no other text:
{
  "activities": [
    {
      "name": "Activity name",
      "description": "2-3 sentence description of the activity",
      "whyItMatches": "Short reason why this fits the family's preferences",
      "estimatedCost": "e.g. Free, $10/person, $25 per family",
      "distanceMiles": "e.g. ~8 miles",
      "websiteUrl": "https://actual-website.com",
      "mismatches": ["Any preference this does NOT satisfy, plain English. Empty array if it fully matches."]
    }
  ]
}`;

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4000,
      tools: [{ type: 'web_search_20250305', name: 'web_search' }],
      messages: [{ role: 'user', content: prompt }],
    });

    // Extract the text block from Claude's response
    const textBlock = response.content.find(block => block.type === 'text');
    if (!textBlock) {
      return res.status(500).json({ error: 'No response from Claude.' });
    }

    // Parse the JSON Claude returned
    const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ error: 'Could not parse activity data.' });
    }

    const data = JSON.parse(jsonMatch[0]);
    res.json({ activities: data.activities || [], page: pageNum });

  } catch (err) {
    console.error('Error calling Claude:', err.message);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
