# Parent Activity Finder - Test Plan

---

## How to Use This Document

Each milestone has its own test section. Within each section you'll find:

- **What to test** — the specific thing being verified
- **How to test it** — step-by-step instructions (no coding knowledge assumed)
- **Expected result** — what "passing" looks like
- **If it fails** — common causes and what to check

Tests are labeled as one of three types:
- **[MANUAL]** — You do this yourself by clicking/typing in the browser or terminal
- **[AUTOMATED]** — A small piece of test code that runs and checks itself (we'll write these as we go)
- **[VISUAL]** — You look at the screen and judge whether it looks right

A test **passes** when the result matches "Expected result" exactly. If anything else happens, it fails.

---

## Tools You'll Need (Install Once)

Before running any tests, install these free tools:

1. **VS Code** — code editor. Download from code.visualstudio.com
2. **Thunder Client** — VS Code extension for testing API routes without writing code
   - Open VS Code → click the Extensions icon (square icon on left sidebar) → search "Thunder Client" → Install
3. **Chrome DevTools** — built into Chrome. Open with F12 or right-click → Inspect
4. **React Developer Tools** — Chrome extension. Search "React Developer Tools" in Chrome Web Store → Add to Chrome

---

## Milestone 1: Project Setup & Skeleton

**What this milestone proves**: Your development environment works, and the frontend (browser) can talk to the backend (server).

---

### Test M1-01: Node.js Is Installed Correctly
**Type**: [MANUAL]

**How to test**:
1. Open your Terminal (Mac: search "Terminal" in Spotlight / Windows: search "Command Prompt")
2. Type exactly: `node --version` and press Enter
3. Then type: `npm --version` and press Enter

**Expected result**:
- `node --version` prints something like `v20.11.0` (any version starting with 18 or higher is fine)
- `npm --version` prints something like `10.2.4`

**If it fails**: Node.js is not installed or not on your PATH. Go to nodejs.org, download the LTS version, run the installer, then restart your terminal and try again.

---

### Test M1-02: Frontend Dev Server Starts
**Type**: [MANUAL]

**How to test**:
1. In Terminal, navigate to your `frontend` folder: type `cd path/to/parent-activities/frontend`
2. Type `npm run dev` and press Enter
3. Wait 5 seconds

**Expected result**:
- Terminal shows a message like: `Local: http://localhost:5173/`
- Opening that URL in Chrome shows a page with some default content (Vite's welcome screen)
- No red error messages in the terminal

**If it fails**:
- If it says "npm not found" — Node.js isn't installed (see M1-01)
- If it says "Cannot find module" — run `npm install` first, then try again

---

### Test M1-03: Backend Dev Server Starts
**Type**: [MANUAL]

**How to test**:
1. Open a **second** terminal window (keep the frontend one running)
2. Navigate to your `backend` folder: `cd path/to/parent-activities/backend`
3. Type `npm run dev` (or `node index.js`) and press Enter

**Expected result**:
- Terminal shows something like: `Server running on port 3001`
- No error messages

**If it fails**:
- "Port already in use" — another program is using that port. Change the port number in your backend code (e.g., from 3001 to 3002) and update the frontend to match.

---

### Test M1-04: Ping Route Works Directly
**Type**: [MANUAL]

**How to test**:
1. Make sure your backend is running (M1-03 passes)
2. Open Chrome and type in the address bar: `http://localhost:3001/api/ping`
3. Press Enter

**Expected result**:
- The page shows exactly: `pong`
- (It may also show it as JSON: `"pong"` — both are fine)

**If it fails**:
- If Chrome says "This site can't be reached" — your backend isn't running. Go back to M1-03.
- If you see an error message from Express — check your route code. The path must match exactly: `/api/ping`

---

### Test M1-05: Frontend Button Calls Backend Successfully
**Type**: [MANUAL]

**How to test**:
1. Make sure both frontend (M1-02) and backend (M1-03) are running
2. Open Chrome, go to `http://localhost:5173`
3. Open Chrome DevTools: press F12 → click the "Network" tab
4. Click the test button on the page (labeled something like "Test Connection" or "Ping")
5. Watch the Network tab

**Expected result**:
- A new row appears in the Network tab labeled `ping`
- Clicking that row → under "Response" you see `pong`
- The page shows "pong" or a success message somewhere on screen

**If it fails**:
- If Network tab shows a red row with status 404 — the URL the frontend is calling doesn't match your backend route. Check that both use the same port and path.
- If Network tab shows a red row with "CORS error" in the Console tab — the backend needs to allow requests from the frontend. You need to add CORS middleware in Express (`npm install cors`, then `app.use(require('cors')())`).

---

### Test M1-06: Code Is Tracked in Git
**Type**: [MANUAL]

**How to test**:
1. In Terminal, navigate to your project root (the `parent-activities` folder)
2. Type `git log --oneline` and press Enter

**Expected result**:
- You see at least one line showing your first commit, something like:
  `a3f2c1d Initial project setup`
- If you've pushed to GitHub: open github.com, go to your repo, and verify the files are there

**If it fails**:
- "Not a git repository" — you haven't run `git init` yet. Run `git init` in the project root, then `git add .`, then `git commit -m "Initial project setup"`.

---

### Milestone 1 Checklist

Before moving to Milestone 2, all of the following must be true:

- [ ] M1-01: `node --version` prints v18 or higher
- [ ] M1-02: Frontend starts at localhost:5173 with no errors
- [ ] M1-03: Backend starts with no errors
- [ ] M1-04: `localhost:3001/api/ping` returns "pong" in the browser
- [ ] M1-05: The frontend button successfully calls the backend and shows "pong"
- [ ] M1-06: At least one Git commit exists; code is on GitHub

---

## Milestone 2: Build the Input Form

**What this milestone proves**: All form fields work correctly, validation catches mistakes, and the form looks good on mobile.

---

### Test M2-01: All Form Fields Are Present
**Type**: [VISUAL]

**How to test**:
1. Open the app in Chrome (`localhost:5173`)
2. Visually scan the form and check each field exists

**Expected result**: The following fields are visible on screen:
- [ ] Location text input
- [ ] "Use My Location" button
- [ ] Number of kids input (or +/- buttons)
- [ ] At least one age input
- [ ] Interest tag chips/pills (at least 6 options visible)
- [ ] Schedule options (Weekdays / Weekends / Both)
- [ ] Time available dropdown
- [ ] Activity type options (Quick / Overnight / Multi-day)
- [ ] Budget options (Free / Budget / Moderate / Any)
- [ ] Indoor/Outdoor preference toggle
- [ ] "Find Activities" submit button

**If it fails**: Any missing field needs to be added to the `SearchForm` component.

---

### Test M2-02: Age Inputs Update Dynamically with Kid Count
**Type**: [MANUAL]

**How to test**:
1. Set "Number of kids" to 1 — count how many age inputs appear
2. Change it to 3 — count how many age inputs appear
3. Change it back to 1 — count again

**Expected result**:
- 1 kid → 1 age input
- 3 kids → 3 age inputs
- Back to 1 kid → 1 age input (the extra two disappear cleanly, no leftover inputs)

**If it fails**: The form component isn't properly syncing the age inputs array to the kid count. This is a React state management issue.

---

### Test M2-03: Interest Tags Toggle Correctly
**Type**: [MANUAL]

**How to test**:
1. Click the "Outdoor" tag — observe its appearance
2. Click "Outdoor" again — observe its appearance
3. Click 3 different tags — observe all 3
4. Click one of those 3 again — observe

**Expected result**:
- First click: tag becomes visually highlighted (filled color, different from unselected)
- Second click on same tag: tag returns to unselected appearance
- 3 tags selected at once: all 3 appear highlighted simultaneously
- Clicking one of 3 deselects only that one; the other 2 remain selected

**If it fails**: The tag's selected state isn't being toggled in React state. Check that clicking calls a state update function.

---

### Test M2-04: "Use My Location" Button
**Type**: [MANUAL]

**How to test**:
1. Click the "Use My Location" button
2. If the browser shows a permission popup, click "Allow"
3. Look at the location input field

**Expected result**:
- After allowing permission: the location field fills in automatically with your city/ZIP or lat-long coordinates
- If you click "Block" on the permission popup: the app shows a friendly message like "Location access denied — please enter your location manually" (does NOT crash or show a technical error)

**If it fails**:
- If the field doesn't fill in after allowing: the geolocation API callback isn't updating the form state
- If the app crashes on denial: you need to add error handling to the geolocation call

---

### Test M2-05: Form Validation — Required Fields
**Type**: [MANUAL]

Run each sub-test independently (refresh between each one):

**Sub-test A — Missing location**:
1. Leave the location field blank
2. Fill in everything else
3. Click "Find Activities"
- Expected: An error message appears near the location field saying something like "Location is required." The form does NOT submit.

**Sub-test B — No interests selected**:
1. Fill in location and all other fields
2. Make sure no interest tags are selected (none highlighted)
3. Click "Find Activities"
- Expected: An error message appears near the interests section. Form does NOT submit.

**Sub-test C — Valid form submits**:
1. Fill in all required fields correctly
2. Select at least one interest
3. Click "Find Activities"
- Expected: No validation errors appear. The form proceeds (even if it just shows a loading state or placeholder for now).

**If it fails**: Validation logic in the form's submit handler needs to be added or fixed.

---

### Test M2-06: Mobile Responsiveness
**Type**: [VISUAL]

**How to test**:
1. Open Chrome DevTools (F12)
2. Click the phone/tablet icon in the top-left of DevTools (called "Toggle Device Toolbar")
3. Select "iPhone 12 Pro" from the device dropdown (or any iPhone option)
4. Scroll through the entire form

**Expected result**:
- No content is cut off horizontally (no sideways scrolling needed)
- All fields are large enough to tap easily (minimum ~44px height)
- Interest tags wrap to the next line rather than overflow off-screen
- "Find Activities" button spans most of the width and is clearly visible

**If it fails**: Tailwind classes need to be adjusted. Common fixes: use `w-full` on inputs, use `flex-wrap` on tag containers.

---

### Test M2-07: Keyboard Navigation (Accessibility)
**Type**: [MANUAL]

**How to test**:
1. Click once somewhere on the page to focus it
2. Press Tab repeatedly to move through the form
3. When focused on a tag, press the Space bar
4. When focused on "Find Activities", press Enter

**Expected result**:
- Tab moves focus forward through every field in a logical order (top to bottom)
- Each focused element shows a visible outline/ring (you can see which element is focused)
- Space bar on a tag selects/deselects it (same as clicking)
- Enter on the submit button triggers form submission / validation

**If it fails**: Add `tabIndex`, `onKeyDown`, and `aria-label` attributes to interactive elements that aren't natively keyboard-accessible (like custom tag buttons).

---

### Test M2-08: Form State Doesn't Lose Data on Re-render
**Type**: [MANUAL]

**How to test**:
1. Fill in the entire form: location, kids, ages, interests, all preferences
2. Click on a different tab in your browser, then come back
3. Look at the form

**Expected result**:
- All your entries are still there — nothing reset

**If it fails**: React state is being reset unnecessarily. This can happen if the component is unmounting and remounting. Check the component tree.

---

### Milestone 2 Checklist

- [ ] M2-01: All 11 form fields are visible
- [ ] M2-02: Age inputs match kid count dynamically
- [ ] M2-03: Interest tags toggle on/off correctly, multiple can be selected
- [ ] M2-04: "Use My Location" fills the field; graceful error if denied
- [ ] M2-05: Validation blocks submission when location or interests are missing
- [ ] M2-06: Form looks correct on iPhone 12 Pro viewport in Chrome DevTools
- [ ] M2-07: Full form is navigable by keyboard alone
- [ ] M2-08: Entered data persists while the page is open

---

## Milestone 3: Wire Up the AI + Search Backend

**What this milestone proves**: The backend correctly takes form data, calls real APIs, and returns structured activity recommendations with mismatch data. Pagination ("See More") works.

---

### Test M3-01: API Keys Are Configured Correctly (Backend Environment)
**Type**: [MANUAL]

**How to test**:
1. Open your backend folder
2. Confirm a file called `.env` exists
3. Open `.env` and check it contains lines like:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   BRAVE_SEARCH_API_KEY=BSA...
   ```
4. Open the file `.gitignore` and confirm `.env` appears in that list

**Expected result**:
- `.env` exists with both keys present (non-empty values)
- `.gitignore` includes `.env` so the keys never get uploaded to GitHub

**If it fails**: If `.env` is missing, create it. If it's not in `.gitignore`, add the line `.env` to `.gitignore` immediately before doing any git commits.

---

### Test M3-02: `/api/find-activities` Route Exists and Accepts Requests
**Type**: [MANUAL] using Thunder Client

**How to test**:
1. Open VS Code → click the Thunder Client icon in the left sidebar
2. Click "New Request"
3. Change the method dropdown from GET to **POST**
4. Enter URL: `http://localhost:3001/api/find-activities`
5. Click "Body" tab → select "JSON"
6. Paste this test payload:
   ```json
   {
     "location": "Denver, CO",
     "numKids": 2,
     "ages": [5, 8],
     "interests": ["Outdoor", "Science"],
     "schedule": "Weekend",
     "timeAvailable": "Half day",
     "activityType": "Quick outing",
     "budget": "Free",
     "indoorOutdoor": "Outdoor",
     "page": 1
   }
   ```
7. Click "Send"

**Expected result**:
- Status code: `200` (shown in green in Thunder Client)
- Response body: a JSON object (not an error message)
- Response arrives within 20 seconds

**If it fails**:
- Status 404: your route path doesn't match. Check it's `/api/find-activities` exactly.
- Status 500: server error — check your terminal for the error message.
- "Could not connect": the backend isn't running.

---

### Test M3-03: Response Contains Exactly 5 Activities (Page 1)
**Type**: [MANUAL] using Thunder Client

**How to test**:
1. Send the same request as M3-02 with `"page": 1`
2. Look at the response body

**Expected result**:
- The JSON contains an array called `activities` (or similar)
- That array has exactly **5 items**
- Example structure:
  ```json
  {
    "activities": [
      { "name": "...", "description": "...", ... },
      { "name": "...", "description": "...", ... },
      { "name": "...", "description": "...", ... },
      { "name": "...", "description": "...", ... },
      { "name": "...", "description": "...", ... }
    ]
  }
  ```

**If it fails**: Claude's prompt may not be constraining output to 5 results. Adjust the prompt to explicitly say "Return exactly 5 activities in the JSON array."

---

### Test M3-04: Each Activity Has All Required Fields
**Type**: [MANUAL] using Thunder Client

**How to test**:
1. Use the response from M3-02/M3-03
2. Look at the first activity object and check for each field

**Expected result**: Every activity object must contain all of these keys:
- [ ] `name` — string, the activity name
- [ ] `description` — string, 2-3 sentences
- [ ] `whyItMatches` — string, explains relevance to the inputs
- [ ] `estimatedCost` — string (e.g., "Free" or "$15/person")
- [ ] `distanceMiles` — number or string (e.g., `12` or `"~12 miles"`)
- [ ] `websiteUrl` — string, a URL starting with `https://`
- [ ] `mismatches` — array (can be empty `[]` if it's a perfect match, or contain strings like `"Paid, not free"`)

**If it fails**: Update the Claude prompt to explicitly require each of these fields in the JSON structure it returns.

---

### Test M3-05: Mismatch Field Is Accurate
**Type**: [MANUAL] using Thunder Client

**How to test**:
1. Send a request with `"budget": "Free"` and `"indoorOutdoor": "Outdoor"`
2. Look at the `mismatches` array for each returned activity

**Expected result**:
- Any activity that costs money should have something like `"Paid admission required"` in its `mismatches` array
- Any activity that is indoors-only should have something like `"Indoors only"` in its `mismatches`
- Activities that genuinely match all preferences should have `mismatches: []` (empty array)
- Mismatches are written in plain English, not technical jargon

**If it fails**: The Claude prompt needs to be more explicit. Add instructions like: "For each activity, compare it against every user preference. In the `mismatches` array, list any preference it does NOT satisfy, written as a short plain-English sentence."

---

### Test M3-06: Pagination Returns a Different Set (Page 2)
**Type**: [MANUAL] using Thunder Client

**How to test**:
1. Send the request with `"page": 1`. Note the names of the 5 returned activities.
2. Send the exact same request but change to `"page": 2`. Note the names of the 5 returned activities.

**Expected result**:
- Page 2 returns 5 activities
- The 5 activities on page 2 are **different** from the 5 on page 1 (at least 4 out of 5 should be new)

**If it fails**: The backend isn't offsetting the results. The Brave Search call needs to use a `count` and `offset` parameter, and the Claude prompt needs to be told which batch it's generating (e.g., "These are recommendations 6-10, do not repeat the first 5").

---

### Test M3-07: Graceful Handling of Bad Input
**Type**: [MANUAL] using Thunder Client

**Sub-test A — Missing location**:
1. Send a request with `"location": ""` (empty string)
- Expected: Status `400` with a message like `"Location is required"`. Not a 500 crash.

**Sub-test B — Invalid page number**:
1. Send a request with `"page": 0` or `"page": -1`
- Expected: Either defaults to page 1, or returns `400` with a helpful message. Does NOT crash.

**Sub-test C — Completely empty body**:
1. Send a POST request with an empty JSON body `{}`
- Expected: Status `400` with a validation error. Does NOT crash.

**If it fails**: Add input validation at the top of your route handler. Check for required fields before calling any external APIs.

---

### Test M3-08: Frontend Form Submission Calls the Backend
**Type**: [MANUAL] using Chrome DevTools

**How to test**:
1. Open the app at `localhost:5173`
2. Open Chrome DevTools (F12) → click "Network" tab
3. Fill in the form completely and click "Find Activities"
4. Watch the Network tab

**Expected result**:
- A request to `/api/find-activities` appears in the Network tab
- Its method is POST
- The Request Payload (click the row → "Payload" tab) contains all the form values
- The response contains the 5 activities

**If it fails**:
- No request appears: the form's submit handler isn't calling the API
- Request appears but to wrong URL: check the URL the frontend is calling
- Request appears but returns 0 results: check M3-03 through M3-06

---

### Test M3-09: "See More" Button Loads Next Page
**Type**: [MANUAL] using Chrome DevTools

**How to test**:
1. Fill in and submit the form — see the first 5 results
2. Open DevTools Network tab
3. Click the "See More" button
4. Watch the Network tab

**Expected result**:
- A second POST request to `/api/find-activities` appears
- Its payload includes `"page": 2`
- 5 new activity cards appear **below** the original 5 (not replacing them)
- Total cards visible: 10

**If it fails**:
- If it replaces results: the frontend is setting results to the new batch instead of appending
- If `page` is always 1: the frontend isn't incrementing the page counter

---

### Test M3-10: Error Handling Shown to User
**Type**: [MANUAL]

**How to test**:
1. **Stop your backend server** (press Ctrl+C in the terminal running it)
2. Go to the app in Chrome, fill in the form, click "Find Activities"

**Expected result**:
- A friendly error message appears on screen, something like: "Something went wrong. Please try again."
- The page does NOT show a blank white screen, a spinning loader that never stops, or a JavaScript error in the browser console

**If it fails**: Add a `.catch()` or `try/catch` around the API call in the frontend, and display an error state to the user.

---

### Milestone 3 Checklist

- [ ] M3-01: `.env` file exists with both keys; `.env` is in `.gitignore`
- [ ] M3-02: POST `/api/find-activities` returns status 200 with JSON
- [ ] M3-03: Response contains exactly 5 activities on page 1
- [ ] M3-04: Every activity has all 7 required fields
- [ ] M3-05: `mismatches` array accurately reflects unmet preferences
- [ ] M3-06: Page 2 returns 5 different activities from page 1
- [ ] M3-07: Bad/missing inputs return 400 errors, not crashes
- [ ] M3-08: Submitting the frontend form triggers a POST to the backend
- [ ] M3-09: "See More" appends 5 more cards without replacing existing ones
- [ ] M3-10: When backend is down, a friendly error message appears

---

## Milestone 4: Results UI + Polish

**What this milestone proves**: The results look great, mismatch flags are clear, "My List" works and persists, and the app is polished enough to show real users.

---

### Test M4-01: Activity Card Renders All Fields Visually
**Type**: [VISUAL]

**How to test**:
1. Submit the form and wait for results
2. Look at the first activity card

**Expected result**: The card clearly shows:
- [ ] Activity name — prominent, large text
- [ ] 2-3 sentence description
- [ ] "Why it matches" — in a visually distinct section (different color or background)
- [ ] Estimated cost — visible, ideally as a badge
- [ ] Distance — visible, ideally as a badge
- [ ] "Visit Website" button or link
- [ ] Save button (heart icon or "Save" label)

**If it fails**: The `ActivityCard` component is missing UI for one or more fields. Cross-reference with the field list and add what's missing.

---

### Test M4-02: Mismatch Flags Display Correctly
**Type**: [VISUAL + MANUAL]

**How to test**:
1. Submit a form with `budget: Free` and `Indoor/Outdoor: Outdoor`
2. Find an activity card that has a mismatch (one that costs money or is indoors)
3. Look at that card

**Expected result**:
- A warning section is visible on the card — amber/yellow background, warning icon
- Each mismatch is listed as a plain sentence (e.g., "Heads up: admission fee required")
- The warning does NOT use red color (red implies failure; these are near-matches)
- Activities with no mismatches show NO warning section (clean card)

**If it fails**:
- If warnings show on perfect-match cards: the frontend is not checking for empty `mismatches` arrays before rendering the warning section
- If warnings show in red: change the Tailwind color classes from red to amber/yellow

---

### Test M4-03: "Save to My List" Button Works
**Type**: [MANUAL]

**How to test**:
1. Submit the form, wait for results
2. Click the Save button (heart icon) on the first activity card
3. Observe the button and any counter in the header

**Expected result**:
- The heart icon changes state (filled/colored vs. outline) — visually indicating it's saved
- A counter or badge in the header increases by 1 (e.g., "My List (1)")
- Clicking the same button again un-saves it: heart returns to outline, counter decreases

**If it fails**: The save action isn't updating the saved list state, or the header isn't reading that state.

---

### Test M4-04: "My List" Persists After Page Refresh
**Type**: [MANUAL]

**How to test**:
1. Save 2 activities to My List (see M4-03)
2. Note the names of both saved activities
3. Press F5 (or Ctrl+R) to refresh the page
4. Open the "My List" panel

**Expected result**:
- Both saved activities are still in My List after refresh
- Their names match what you saved before

**Why this works**: `localStorage` in the browser saves data even after the page reloads. The app reads from `localStorage` on startup.

**How to verify localStorage is being used** (advanced check):
1. Open DevTools (F12) → click "Application" tab → expand "Local Storage" → click `localhost:5173`
2. You should see a key like `savedActivities` with a JSON value containing your saved items

**If it fails**: The save function isn't writing to `localStorage`, or the app startup code isn't reading from it. Look for `localStorage.setItem` and `localStorage.getItem` in your frontend code.

---

### Test M4-05: "My List" Panel Opens and Shows Saved Items
**Type**: [MANUAL]

**How to test**:
1. Save 2 activities
2. Click the "My List" icon or button in the header
3. Inspect the panel that opens

**Expected result**:
- A drawer or panel slides open (or a section scrolls into view)
- Both saved activities are listed with their names and a brief description
- Each item has a "Remove" button or the same heart/save toggle to unsave
- Panel can be closed/dismissed

**If it fails**: The `MyList` component isn't receiving or rendering the saved activities array.

---

### Test M4-06: Loading State Shows While Waiting for Results
**Type**: [MANUAL]

**How to test**:
1. Open DevTools → "Network" tab → click the throttle dropdown (looks like a WiFi icon) → select "Slow 3G"
2. Submit the form
3. Watch the page immediately after clicking "Find Activities"

**Expected result**:
- Within 1 second, a loading indicator appears (spinner, animated skeleton cards, or a loading message)
- The "Find Activities" button is disabled while loading (can't double-submit)
- After results arrive, the loading state disappears and results show

4. Reset the throttle back to "No throttling" after this test

**If it fails**: The loading state variable isn't being set to `true` before the API call, or not set back to `false` after it completes.

---

### Test M4-07: "See More" Button Loading State
**Type**: [MANUAL]

**How to test** (same throttle trick as M4-06):
1. Set Network throttle to "Slow 3G"
2. Submit form, wait for first 5 results
3. Click "See More"
4. Watch the "See More" button

**Expected result**:
- The "See More" button itself shows a loading indicator or changes to "Loading..." while fetching
- It becomes disabled during loading (can't click it twice)
- New cards appear appended below the original 5 after loading completes
- "See More" button either reappears for page 3, or is hidden if no more results

**If it fails**: The "See More" button needs its own loading state variable, separate from the initial search loading state.

---

### Test M4-08: Smooth Scroll to Results
**Type**: [VISUAL]

**How to test**:
1. Submit the form
2. Watch the page

**Expected result**:
- After results load, the page automatically scrolls down to the results section
- The scroll is animated (smooth), not an instant jump

**If it fails**: Add `element.scrollIntoView({ behavior: 'smooth' })` in the frontend after results are set in state.

---

### Test M4-09: "Search Again" Clears Results
**Type**: [MANUAL]

**How to test**:
1. Submit the form, see results
2. Click "Search Again"

**Expected result**:
- All activity cards disappear
- Page scrolls back to the form
- The form still has the previously entered values (so parent can tweak and re-search easily)
- "My List" is NOT cleared (saved items persist)

**If it fails**: The "Search Again" handler needs to reset the results state to empty and scroll to the form, but leave the form state and savedList state untouched.

---

### Test M4-10: Real User Test with an Actual Parent
**Type**: [MANUAL — qualitative]

**How to test**:
1. Find 1-2 parents (friends, family)
2. Ask them to use the app WITHOUT you explaining how it works
3. Watch silently — don't help unless they're completely stuck
4. Note every moment of confusion, hesitation, or error

**What to look for**:
- Do they understand what to fill in without reading instructions?
- Do they notice the "Use My Location" button?
- Is the interest tag selection obvious?
- Do they understand the mismatch warnings?
- Did they try to save an activity?
- What did they say about the results quality?

**Expected result**:
- Parent completes the form and gets results in under 3 minutes without asking for help
- They can explain what each mismatch warning means in their own words
- They successfully save at least one activity

**Document all feedback and address it before Milestone 5.**

---

### Test M4-11: Cross-Browser Check
**Type**: [VISUAL]

**How to test**:
1. Test the full flow (form → results → save) in Chrome
2. Repeat in Safari (Mac/iPhone)
3. Repeat in Firefox

**Expected result**:
- All three browsers display the form and results correctly
- No elements overlap, overflow, or disappear in any browser
- Saving to My List works in all three

**If it fails**: CSS or JavaScript compatibility issue. Common culprit: CSS Grid or some newer JS syntax not supported in all browsers. Use Chrome DevTools "Issues" panel to identify problems.

---

### Milestone 4 Checklist

- [ ] M4-01: All fields visible on an activity card
- [ ] M4-02: Mismatch warnings show in amber/yellow only on cards that have mismatches
- [ ] M4-03: Save button toggles; header counter updates
- [ ] M4-04: Saved items persist after page refresh (stored in localStorage)
- [ ] M4-05: "My List" panel opens, shows saved items, items can be removed
- [ ] M4-06: Loading indicator shows immediately after form submission
- [ ] M4-07: "See More" button has its own loading state
- [ ] M4-08: Page scrolls smoothly to results after they load
- [ ] M4-09: "Search Again" clears results but keeps form values and saved list
- [ ] M4-10: At least 1 real parent tested it; all blocking feedback addressed
- [ ] M4-11: Works correctly in Chrome, Safari, and Firefox

---

## Milestone 5: Deploy to the Internet

**What this milestone proves**: The app works correctly on live servers, not just your laptop.

---

### Test M5-01: Backend Is Reachable at Its Public URL
**Type**: [MANUAL]

**How to test**:
1. Copy the Render URL for your backend (looks like `https://your-app-name.onrender.com`)
2. Open Chrome and go to: `https://your-app-name.onrender.com/api/ping`

**Expected result**:
- Browser shows `pong` (or `"pong"`)
- No SSL warning (the padlock icon in the address bar is shown, not a warning)

**If it fails**:
- "Application failed to respond": Render may still be building. Check the Render dashboard for build logs.
- Environment variables missing: Go to Render dashboard → your service → Environment → confirm both API keys are there.

---

### Test M5-02: Live Site Loads Correctly
**Type**: [VISUAL]

**How to test**:
1. Open the Vercel URL for your frontend (looks like `https://parent-activities.vercel.app`)
2. View the page on your computer
3. Open the same URL on your phone

**Expected result**:
- The full form loads with no missing styles or broken layout
- On mobile: form is readable and usable (no tiny text, no overflow)
- Browser console (F12 → Console) shows no red errors

**If it fails**:
- Broken styles: Tailwind may not have built correctly. Check Vercel build logs.
- Console errors: likely a missing environment variable (the backend URL). Check Vercel → Settings → Environment Variables.

---

### Test M5-03: End-to-End Live Search Works
**Type**: [MANUAL]

**How to test**:
1. On the live Vercel URL, fill in the form completely
2. Click "Find Activities"
3. Wait up to 20 seconds

**Expected result**:
- 5 real activity recommendations appear
- Each card has all fields (name, description, cost, distance, link)
- "Visit Website" links open real websites

**If it fails**:
- Blank results or error: Check browser DevTools Network tab — look at the `/api/find-activities` request. If status 500, check Render logs for the error.
- CORS error: Add your Vercel domain to the allowed origins in the backend's CORS config.

---

### Test M5-04: API Keys Are NOT Exposed Publicly
**Type**: [MANUAL]

**How to test**:
1. Open the live site in Chrome
2. Open DevTools (F12) → Sources tab → look through the JavaScript files
3. Use Ctrl+F to search for "sk-ant" (start of Anthropic keys) and "BSA" (start of Brave keys)

**Expected result**:
- No API keys appear anywhere in the browser's JavaScript files

**If it fails**: An API key has been hardcoded in the frontend code. This is a serious security issue. Remove it immediately, rotate the key in the API provider's dashboard, and move it to the backend's environment variables only.

---

### Test M5-05: "My List" Works on Live Site
**Type**: [MANUAL]

**How to test**:
1. On the live site, save 2 activities
2. Close the tab
3. Re-open the site
4. Open "My List"

**Expected result**:
- Both saved activities are still in My List after closing and reopening (localStorage persists)

---

### Test M5-06: "See More" Works on Live Site
**Type**: [MANUAL]

**How to test**:
1. Submit the form, see first 5 results
2. Click "See More"

**Expected result**:
- 5 new results appear below the first 5 within 20 seconds
- Total: 10 cards visible, all different

---

### Test M5-07: Performance — Results Load Within Time Limit
**Type**: [MANUAL] using Chrome DevTools

**How to test**:
1. Open DevTools → Network tab → make sure throttle is set to "No throttling"
2. Submit the form
3. Watch the network row for `/api/find-activities` — when it completes, look at the "Time" column

**Expected result**:
- The API call completes in under 20 seconds
- The loading state is shown to the user for the entire duration (they never see a frozen/blank state)

**If it fails**: The backend may be slow due to Render's free tier "cold start" (first request after inactivity takes 30-60 seconds). Note this for users, or upgrade to a paid tier to avoid it.

---

### Test M5-08: 404 Page for Unknown URLs
**Type**: [MANUAL]

**How to test**:
1. In the browser, go to your live site URL + `/doesnotexist` (e.g., `https://parent-activities.vercel.app/doesnotexist`)

**Expected result**:
- A friendly 404 page appears (either Vercel's default or a custom one you built)
- Does NOT show a raw server error or blank white page

---

### Test M5-09: Share Link Test
**Type**: [MANUAL]

**How to test**:
1. Copy your Vercel URL
2. Send it to someone on a different network (different WiFi, different device, different city)
3. Ask them to open it and fill in the form

**Expected result**:
- They can access the site without any setup
- They get results for their location

---

### Milestone 5 Checklist

- [ ] M5-01: `/api/ping` responds at the live Render URL
- [ ] M5-02: Frontend loads correctly at Vercel URL on desktop and mobile
- [ ] M5-03: Full search works end-to-end on live site
- [ ] M5-04: No API keys visible in browser JavaScript source
- [ ] M5-05: "My List" persists on live site after closing/reopening tab
- [ ] M5-06: "See More" loads 5 more results on live site
- [ ] M5-07: API response arrives within 20 seconds
- [ ] M5-08: Unknown URLs show a 404 page, not a crash
- [ ] M5-09: Someone on a completely different device/network can use the site

---

## Master Test Tracker

Use this table to track overall progress across all milestones.

| Test ID | Description                              | Status |
|---------|------------------------------------------|--------|
| M1-01   | Node.js installed                        | [ ]    |
| M1-02   | Frontend starts                          | [ ]    |
| M1-03   | Backend starts                           | [ ]    |
| M1-04   | Ping route works                         | [ ]    |
| M1-05   | Frontend calls backend                   | [ ]    |
| M1-06   | Git commit + GitHub push                 | [ ]    |
| M2-01   | All form fields present                  | [ ]    |
| M2-02   | Age inputs match kid count               | [ ]    |
| M2-03   | Interest tags toggle                     | [ ]    |
| M2-04   | Use My Location button                   | [ ]    |
| M2-05   | Form validation                          | [ ]    |
| M2-06   | Mobile responsive                        | [ ]    |
| M2-07   | Keyboard navigation                      | [ ]    |
| M2-08   | Form state persists while open           | [ ]    |
| M3-01   | API keys in .env, .env in .gitignore     | [ ]    |
| M3-02   | Route returns 200                        | [ ]    |
| M3-03   | 5 activities returned                    | [ ]    |
| M3-04   | All 7 fields present per activity        | [ ]    |
| M3-05   | Mismatch field is accurate               | [ ]    |
| M3-06   | Page 2 returns different results         | [ ]    |
| M3-07   | Bad input handled with 400 errors        | [ ]    |
| M3-08   | Frontend calls backend on submit         | [ ]    |
| M3-09   | See More appends results                 | [ ]    |
| M3-10   | User sees error when backend is down     | [ ]    |
| M4-01   | All fields on activity card              | [ ]    |
| M4-02   | Mismatch flags in amber, accurate        | [ ]    |
| M4-03   | Save button toggles + counter updates    | [ ]    |
| M4-04   | Saved items persist after refresh        | [ ]    |
| M4-05   | My List panel works                      | [ ]    |
| M4-06   | Loading state on initial search          | [ ]    |
| M4-07   | Loading state on See More                | [ ]    |
| M4-08   | Smooth scroll to results                 | [ ]    |
| M4-09   | Search Again clears results only         | [ ]    |
| M4-10   | Real user test passed                    | [ ]    |
| M4-11   | Works in Chrome, Safari, Firefox         | [ ]    |
| M5-01   | Backend ping works at live URL           | [ ]    |
| M5-02   | Frontend loads at Vercel URL             | [ ]    |
| M5-03   | End-to-end search works live             | [ ]    |
| M5-04   | No API keys in browser source            | [ ]    |
| M5-05   | My List persists on live site            | [ ]    |
| M5-06   | See More works on live site              | [ ]    |
| M5-07   | Results load within 20 seconds           | [ ]    |
| M5-08   | 404 page shows for unknown URLs          | [ ]    |
| M5-09   | External user can access live site       | [ ]    |

---

*Test Plan version: 1.0 — Created March 2026*
