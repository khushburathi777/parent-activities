# Parent Activity Finder - Project Specification

---

## 1. What Are We Building?

A website where parents enter a few details about their kids and preferences, and the site returns 5 real, relevant activity recommendations within 50 miles of their location — powered by live web search.

Think of it as a smart activity concierge for busy parents.

---

## 2. How It Works (User Flow)

1. Parent lands on the homepage
2. Fills out a simple form with the following inputs:
   - **Location** — ZIP code or city name (auto-detected via browser if allowed)
   - **Number of kids** — e.g., 2
   - **Ages of kids** — e.g., 4 and 7
   - **Interests** — multi-select tags: Outdoor, Arts & Crafts, Sports, Science, Music, Animals, Water, History, etc.
   - **Schedule preference** — Weekdays / Weekends / Both
   - **Time available** — e.g., 1 hour, Half day, Full day
   - **Activity type** — Quick outing / Overnight / Multi-day trip
   - **Budget** — Free / Low cost (under $20/person) / Moderate / No limit
   - **Other preferences** — Indoor / Outdoor / Both, Physical / Educational / Creative, etc.
3. User clicks "Find Activities"
4. The app searches the web in real-time using the inputs as context
5. The app returns **5 recommended activities**, each with:
   - Name of the activity / venue
   - Short description (2-3 sentences)
   - Why it matches (e.g., "Great for ages 4-8, free entry on weekends")
   - Match indicators — if a result doesn't fully match, clearly show which inputs it misses (e.g., "Heads up: this one is paid, not free" or "Distance: 48 miles — at the edge of your range")
   - Estimated cost
   - Distance from location (approximate)
   - Link to official website or Google Maps
6. A **"See More"** button at the bottom of the results loads 5 additional recommendations (same preferences, next batch) without re-doing the entire search
7. Parent can optionally save an activity to a personal list (saved locally in the browser for v1; requires login in v2)

---

## 3. Requirements

### Functional Requirements (what the app must do)
- Accept structured input from parents via a form
- Use live web search to find activities (not a static database)
- Filter results to within 50 miles of the given location
- Return 5 recommendations per search as the default view
- Support "See More" — load 5 additional results on demand, without resetting the search
- Each recommendation must include name, description, cost, distance, and a link
- Each recommendation must show a match score / mismatch flags: clearly call out which of the parent's inputs (budget, age range, distance, schedule, activity type) the result does NOT fully satisfy
- Results must be relevant to the age group, interests, and preferences specified
- Parents can save any activity to a "My List" — stored in the browser (no account needed in v1)
- "My List" persists across browser sessions (uses browser localStorage)
- Must work on both desktop and mobile browsers

### Non-Functional Requirements (how well it must work)
- Results should load within 10-15 seconds
- The form should be simple enough for a non-technical parent to complete in under 2 minutes
- Site must be accessible (keyboard navigable, readable font sizes)
- Should not store personal data without consent (GDPR/COPPA-aware since it involves children)

### Out of Scope (not in v1)
- User accounts / login (v2)
- Reviews and ratings (v2)
- Syncing saved lists across devices (requires login — v2)
- Booking / purchasing tickets directly
- Native mobile app

---

## 4. Design Guidelines

### Tone & Feel
- Warm, friendly, optimistic — this is for families
- Clean and uncluttered — parents are busy, don't overwhelm them
- Trust-building — results feel curated, not random

### Visual Style
- **Color palette**: Warm primary (e.g., coral or sunny yellow) with a clean white/off-white background and a soft secondary (sky blue or mint)
- **Typography**: Rounded, friendly fonts — e.g., "Nunito" or "Poppins" (both free from Google Fonts)
- **Icons**: Use simple emoji-style or line icons for interest tags (e.g., a soccer ball for Sports, a paintbrush for Arts)
- **Spacing**: Generous padding — breathable layouts, not cramped
- **Buttons**: Large, obvious call-to-action buttons ("Find Activities") — easy to tap on mobile

### Layout
- Single-page experience: Form at top, results below (no page reload)
- Mobile-first design: Stacks vertically on phones, side-by-side on desktop
- Results appear as cards — one card per activity with a subtle shadow/border

### Accessibility
- Text contrast ratio of at least 4.5:1 (WCAG AA standard)
- All form fields have visible labels
- Results are readable without color (don't rely on color alone to convey meaning)

---

## 5. Tech Stack

Here's what we'll use and why — explained in plain English:

### Frontend (what the user sees in their browser)
- **React** — A popular JavaScript library for building interactive web pages. Think of it as LEGO blocks for UI — you build small reusable pieces (components) and snap them together.
- **Tailwind CSS** — A styling toolkit that lets you add design directly in your HTML without writing separate CSS files. Beginner-friendly once you understand the naming pattern.
- **Vite** — The tool that bundles your React app and runs it locally on your computer while you build it. Very fast, very simple.

### Backend (the server that does the heavy lifting)
- **Node.js + Express** — A lightweight server that runs JavaScript on the server side. It receives the form data from the browser, calls the AI/search APIs, and sends results back.
- Why a separate backend? Because API keys (secret codes for paid services) must NEVER be exposed in the browser. The backend hides them safely.

### AI + Search
- **Claude API (Anthropic)** — We'll send the parent's preferences to Claude, which will craft intelligent web search queries and then synthesize the results into clean, friendly activity recommendations.
- **Brave Search API or SerpAPI** — These are web search APIs (like Google, but accessible to developers). Claude will use search results from here to ground its recommendations in real, local data. Both have free tiers to start.

### Hosting & Deployment
- **Frontend**: Vercel — Free hosting for React apps. You connect your GitHub repo and it auto-deploys. No server management.
- **Backend**: Render or Railway — Free tier available. Hosts your Node/Express server.
- **Environment Variables**: API keys are stored securely on the hosting platform, never in your code.

### Version Control
- **Git + GitHub** — Git tracks every change you make to your code (like "undo" history for your entire project). GitHub is where you store it online and collaborate.

### Summary Table

| Layer        | Technology          | What It Does                          |
|--------------|---------------------|---------------------------------------|
| UI           | React + Tailwind    | The visible website in the browser    |
| Build tool   | Vite                | Runs the app locally while developing |
| Server       | Node.js + Express   | Handles requests, hides API keys      |
| AI           | Claude API          | Understands inputs, writes results    |
| Web Search   | Brave/SerpAPI       | Fetches real-world local activity data|
| Hosting (FE) | Vercel              | Puts the site on the internet         |
| Hosting (BE) | Render / Railway    | Hosts the backend server              |
| Code storage | Git + GitHub        | Saves and tracks all your code        |

---

## 6. Milestones

Each milestone builds on the previous one. By the end of Milestone 5, you have a fully working, deployed website.

---

### Milestone 1: Project Setup & Skeleton
**Goal**: Get a working "hello world" app running on your computer — frontend and backend talking to each other.

**Why this matters**: Before writing any real features, you need your tools installed and your project structure in place. This is like setting up your workshop before you start building furniture.

**Steps**:
1. Install Node.js on your computer (download from nodejs.org — this also installs `npm`, the package manager)
2. Install Git and create a GitHub account if you don't have one
3. Create a new folder called `parent-activities` — this is your project root
4. Inside it, create two subfolders: `frontend` and `backend`
5. In the `frontend` folder, scaffold a new React app using Vite (one terminal command)
6. In the `backend` folder, initialize a Node.js project and install Express
7. Create a simple test route on the backend (e.g., `/api/ping` returns `"pong"`)
8. In the frontend, add a button that calls `/api/ping` and shows the response — this proves the two sides can talk
9. Initialize a Git repository, make your first commit, and push to GitHub
10. Verify: You can run both frontend and backend locally, and the browser shows "pong" when you click the button

**Deliverable**: A running local app with a frontend, a backend, and a working connection between them.

---

### Milestone 2: Build the Input Form
**Goal**: A complete, polished input form that collects all the parent's preferences.

**Why this matters**: The form is the entry point to the entire experience. It needs to feel easy and friendly, not like filling out a tax form.

**Steps**:
1. Install Tailwind CSS in the frontend project (a few commands + config file edits)
2. Create a `SearchForm` React component
3. Add the following fields one by one, testing each as you go:
   - Location input (text field with placeholder "Enter your ZIP code or city")
   - "Use my location" button that auto-fills via browser geolocation API
   - Number of kids (number input or simple +/- buttons)
   - Age inputs (dynamic — one input per kid, added when number increases)
   - Interest tags (clickable pills/chips — click to select, click again to deselect)
   - Schedule (radio buttons: Weekdays / Weekends / Both)
   - Time available (dropdown: 1-2 hours / Half day / Full day / Overnight)
   - Budget (radio buttons or slider: Free / Budget / Moderate / Any)
   - Indoor/Outdoor preference (toggle: Indoor / Outdoor / No preference)
4. Add a "Find Activities" submit button — large, colorful, centered
5. Add basic form validation (e.g., location is required, at least one interest selected)
6. Style everything with Tailwind — warm colors, rounded corners, good spacing
7. Test on mobile by resizing your browser — ensure it looks good on small screens
8. Commit and push to GitHub

**Deliverable**: A beautiful, functional form. Clicking submit doesn't do anything yet — that comes in Milestone 3.

---

### Milestone 3: Wire Up the AI + Search Backend
**Goal**: When the form is submitted, real activity recommendations come back.

**Why this matters**: This is the brain of the app. The backend takes the form data, searches the web, and uses Claude to turn raw search results into polished recommendations.

**Steps**:
1. Sign up for the Anthropic API (console.anthropic.com) and get your API key
2. Sign up for Brave Search API (api.search.brave.com) — free tier available — and get that key
3. In your backend, create a `.env` file (a special file for secrets) and add both API keys — this file must NEVER be committed to GitHub (add it to `.gitignore`)
4. Install the `anthropic` npm package and `node-fetch` in the backend
5. Create a `/api/find-activities` POST route in Express that:
   a. Receives the form data as JSON, plus an optional `page` number (1 = first 5 results, 2 = next 5, etc.)
   b. Builds a web search query from the inputs (e.g., "kid-friendly outdoor activities near Denver CO for ages 5 and 8 free weekend")
   c. Calls Brave Search API to get real web results (fetch more results than needed so pagination works without extra API calls)
   d. Sends those results + the parent's preferences to Claude with a carefully written prompt asking for 5 structured recommendations, and instructing it to include a `mismatches` field per result — a plain-English list of any preferences the activity doesn't satisfy (e.g., `["Paid, not free", "Indoors only"]`)
   e. Parses Claude's response and returns it as clean JSON, including the `mismatches` array for each result
6. Test this route using a tool like Postman or Thunder Client (VS Code extension) — send fake form data, see if real recommendations come back with mismatch data
7. In the frontend, update the "Find Activities" button to actually call this route with the form data
8. Wire up the "See More" button to call the same route with `page: 2`, appending new results below the existing ones
9. Display raw results in the browser (styling comes in Milestone 4)
10. Handle errors gracefully (e.g., show "Something went wrong, please try again" if the API fails)
11. Commit and push to GitHub

**Deliverable**: End-to-end working app — fill out the form, click the button, get 5 real activity recommendations with mismatch flags, and "See More" loads the next 5 (all unstyled for now).

---

### Milestone 4: Results UI + Polish
**Goal**: Make the results look great and the whole experience feel finished.

**Why this matters**: A working app that looks rough will lose users' trust. This milestone transforms a prototype into something you'd actually share with other parents.

**Steps**:
1. Create an `ActivityCard` React component that displays:
   - Activity name (bold, large)
   - Short description
   - "Why it matches" callout (e.g., in a colored banner: "Great for ages 4-7, free admission")
   - Mismatch flags — if `mismatches` is non-empty, show a subtle amber/yellow warning section on the card listing each mismatch in plain English (e.g., "Heads up: this activity is indoors only" or "Cost may exceed your budget"). Use a warning icon, not red — these are near-matches, not failures.
   - Estimated cost badge
   - Distance badge (e.g., "12 miles away")
   - "Save to My List" button (heart icon) — toggles the activity into/out of the saved list
   - "Visit Website" button linking to the source URL
2. Create a `ResultsList` component that renders `ActivityCard`s in a grid (2-column on desktop, 1-column on mobile)
3. Add a **"See More"** button below the results — clicking it appends the next 5 results to the page (does not replace existing cards). Show a loading indicator on the button itself while fetching.
4. Build a **"My List"** panel — a slide-out drawer or a separate section on the page that shows all saved activities. Saved activities persist using `localStorage` (browser storage that survives page refreshes — no server or login needed).
5. Add a loading state — while waiting for results, show a friendly spinner or animated placeholder cards (called "skeleton loaders")
6. Add a "Search Again" button that clears results and scrolls back to the form
7. Add smooth scroll behavior — when results appear, page scrolls down to them automatically
8. Polish the form: add hover states on buttons, focus rings on inputs, smooth transitions
9. Add a simple header with the site name and tagline (e.g., "ActivityFinder — Adventures for Your Kids, Near You") — include a "My List" icon in the header showing a count badge of saved items
10. Add a minimal footer (just copyright + a note about the site)
11. Test on real mobile device (send localhost URL via ngrok or just test on your phone using your computer's local IP)
12. Get feedback from 1-2 parents you know — note any confusion or friction in the form
13. Address feedback, then commit and push

**Deliverable**: A polished, visually complete app that works end-to-end and looks professional.

---

### Milestone 5: Deploy to the Internet
**Goal**: Put the app online so anyone can use it.

**Why this matters**: Running on your laptop is not a product — this step makes it real.

**Steps**:
1. Create a free account on Vercel (vercel.com) and connect it to your GitHub account
2. Create a free account on Render (render.com) for the backend
3. Deploy the backend first:
   a. Create a new "Web Service" on Render, point it to your GitHub repo's `backend` folder
   b. Add your API keys as environment variables in Render's dashboard (Settings > Environment)
   c. Wait for deployment — Render gives you a public URL (e.g., `https://parent-activities-api.onrender.com`)
4. Update the frontend to use the Render URL instead of `localhost` for API calls (use an environment variable for this)
5. Deploy the frontend to Vercel:
   a. Import your GitHub repo in Vercel
   b. Set the root directory to `frontend`
   c. Add the backend URL as an environment variable in Vercel's dashboard
   d. Deploy — Vercel gives you a public URL (e.g., `https://parent-activities.vercel.app`)
6. Test the live site end-to-end from a fresh browser (not your local machine)
7. Optionally: Buy a custom domain (e.g., via Namecheap, ~$10/year) and connect it to Vercel — Vercel has a simple guide for this
8. Share the link with friends/family for real-world testing
9. Fix any bugs discovered from real-world use
10. Final commit — your app is live

**Deliverable**: A publicly accessible website with a real URL that any parent can use.

---

## 7. Future Ideas (v2 Backlog)

These are intentionally out of scope for v1 but worth planning for:

### High Priority for v2
- **User accounts / login** — Let parents create an account so their saved lists sync across devices and browsers. In v1, the saved list lives only in the browser; if they clear their browser or switch devices, it's gone. Login fixes that.
- **Reviews & ratings** — Parents can leave a short review on any activity they've done. Star rating (1-5) + a text note. Future users see aggregated ratings on activity cards. This builds community trust over time.
- **Synced "My List"** — Once accounts exist, the saved list follows the parent everywhere

### Nice-to-Have
- Email/SMS results: send recommendations to yourself or another parent
- Calendar integration: add activity to Google Calendar with one click
- Seasonal filters: "what's good in winter?" / "summer camp ideas"
- Group mode: coordinate with another family — find activities that work for both groups
- Past search history: revisit previous searches without re-filling the form

---

## 8. Open Questions Before Starting

Before writing any code, confirm the following:

1. **Budget**: Anthropic API and Brave Search both have free tiers but may require a credit card on file. Are you comfortable with potential small costs (likely under $5/month for personal use)?
2. **Domain name**: Do you want a custom domain (e.g., `kidfinder.com`) or is a free Vercel subdomain fine for now?
3. **Data privacy**: Since this involves information about children's ages and interests, will you add a privacy policy? (Recommended, even for personal projects.)
4. **Design preferences**: Any specific color palette or vibe in mind? Any websites you've seen that feel right?

---

*Spec version: 1.1 — Updated March 2026 (added: See More, mismatch flags, My List / saved activities, v2 login + reviews)*
