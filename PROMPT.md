# ActivityFinder — Claude Prompt Reference

This file documents the exact prompt sent to Claude's API for each activity search.

---

## How It Works

1. The parent fills in the form on the frontend
2. The frontend sends all form values as JSON to the backend (`POST /api/find-activities`)
3. The backend injects those values into the prompt below and sends it to Claude
4. Claude uses its built-in **web search tool** to find real, live activities
5. Claude returns a structured JSON response which the backend forwards to the frontend

---

## The Prompt (sent to Claude)

```
You are a helpful family activity assistant. Today is {dateStr}. This coming
weekend is {weekendStr}.

Search the web for TIMELY, real family activities near {location} that are
happening THIS weekend ({weekendStr}) or are confirmed open/running this weekend.

Prioritize:
1. Special events, festivals, markets, shows, or pop-ups happening specifically
   this weekend
2. Recurring weekend programs (classes, story times, free museum days, etc.)
   confirmed for this weekend
3. Always-open venues (parks, zoos, museums) — verify they are open this weekend
   and note any special weekend programming

Parent's preferences:
- Location: {location} (find activities within 50 miles)
- Kids' ages: {ages}
- Interests: {interests} (comma-separated)
- Schedule: {schedule}
- Time available: {timeAvailable}
- Activity type: {activityType}
- Budget: {budget}
- Setting preference: {indoorOutdoor}

Do NOT return generic venue listings with no weekend-specific detail. Each result
must include a specific date, time, or "open this weekend" confirmation.

Return results {offset+1} through {offset+5} (this is page {page}).
[On page 2+: Return DIFFERENT activities from page 1.]

Return ONLY a valid JSON object in this exact format, no other text:
{
  "activities": [
    {
      "name": "Activity name",
      "description": "2-3 sentence description including specific date/time or
                      weekend hours",
      "whyItMatches": "Short reason why this fits the family's preferences",
      "estimatedCost": "e.g. Free, $10/person, $25 per family",
      "distanceMiles": "e.g. ~8 miles",
      "websiteUrl": "https://actual-website.com",
      "ageNote": "e.g. 'Designed for ages 4–6' or 'General children's activity, suitable for ages 3+' or 'All-ages event — appropriate for a 5-year-old with supervision'",
      "mismatches": [
        "Any preference this does NOT satisfy, written in plain English.",
        "Empty array [] if the activity fully matches all preferences."
      ]
    }
  ]
}
```

---

## Variables Injected at Runtime

| Variable         | Source                    | Example                        |
|------------------|---------------------------|--------------------------------|
| `{dateStr}`      | Server — `new Date()`     | `Friday, March 7, 2026`        |
| `{weekendStr}`   | Server — computed         | `March 8 – March 9, 2026`      |
| `{location}`     | Location field            | `Denver, CO`                   |
| `{ages}`         | Ages field                | `5, 8`                         |
| `{interests}`    | Selected interest tags    | `Outdoor, Science, Animals`    |
| `{schedule}`     | Schedule selection        | `Weekend`                      |
| `{timeAvailable}`| Time dropdown             | `Half day`                     |
| `{activityType}` | Activity type selection   | `Quick outing`                 |
| `{budget}`       | Budget selection          | `Free`                         |
| `{indoorOutdoor}`| Setting selection         | `Outdoor`                      |
| `{page}`         | Page number (1, 2, 3...)  | `1`                            |
| `{offset}`       | (page - 1) × 5           | `0` for page 1, `5` for page 2 |

---

## Model & Tool Configuration

| Setting       | Value                   | Reason                                      |
|---------------|-------------------------|---------------------------------------------|
| Model         | `claude-sonnet-4-6`     | Fast, accurate, lower cost than Opus        |
| Max tokens    | `2000`                  | Enough for 5 detailed activity objects      |
| Tool          | `web_search_20250305`   | Enables Claude to search the live web       |

---

## Why No Brave/SerpAPI?

Claude's built-in web search tool lets it search the web directly during its
response — no separate search API needed. This means:
- One API call does everything (search + format)
- Fewer API keys to manage
- Claude can read and reason about search results before formatting them

---

## Mismatch Logic

Claude is instructed to compare each activity against every preference and
populate the `mismatches` array with plain-English descriptions of any that
are not satisfied. Examples:

- `"Paid admission required — not free"`
- `"Indoors only — not suitable for outdoor preference"`
- `"Best for ages 10+ — may not suit a 5-year-old"`

If the activity fully satisfies all preferences, `mismatches` is an empty array `[]`.

---

*Last updated: March 2026*
