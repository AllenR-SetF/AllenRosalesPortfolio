# Portfolio handoff

Goal of the next session: **build the real portfolio website in this folder** (`Portfolio/`, currently empty apart from this file, not a git repo). Design and content are decided; nothing has been built yet. The design mockup lived only in a chat widget and was not saved, so everything needed is written below.

## Owner
Allen Rosales, Software Developer, Richmond BC. BCIT Computer Systems Technology diploma, Machine Learning option (Jan 2025 to Dec 2026).
- Email: allenrosales3145@gmail.com
- GitHub: https://github.com/AllenR-SetF
- Do NOT publish a phone number (spam risk). No LinkedIn.
- Photo: not provided yet. Use a placeholder block that is easy to swap (`assets/photo.jpg`).
- Resume for the Download button: `C:\Users\gabal\OneDrive\Documents\RESUME\ALLEN_ROSALES_RESUME_UPDATED_v2.pdf` (copy into the site as `assets/Allen_Rosales_Resume.pdf`). The non-v2 files are the same but with the old PICPA date; the .docx was locked by Word when v2 was made.

## Hard constraints
- **Palette: exactly 4 colours.** Honeydew `#E8F7EE`, Ash Grey `#B8C4BB`, Mauve Shadow `#663F46`, Taupe `#3C362A`. No fifth colour (Pale Sky was explicitly removed). Use CSS variables.
- **No TypeScript** in the skills list.
- **Adapt AI is excluded** (NDA with Galapagos Technologies; any mention needs written consent). Do not add it, its repo, or its company name/logo.
- No course codes anywhere (COMP xxxx).
- Link buttons render only when a URL exists.
- Don't invent results. Claim Predictor results box stays "Results: to be added after testing".

## Chosen design
Concept "I": sticky dark header nav (Taupe) with Projects / About / Contact / Resume button.
- **Projects page (home):** profile band at the top (Ash Grey): circular photo placeholder, name, "Software Developer · Richmond, BC", one-line description ("BCIT Computer Systems Technology student (Machine Learning option) building AI agents, web apps and ML models."), skill chips (Python, Java, C, Kotlin, R, JavaScript, React, Scikit-Learn). Below: "Projects" heading, filter pills, 3-column card grid.
- **Filters:** All, AI, Web apps, Websites, APIs, Games, Extensions. Websites and Extensions have one project each; consider merging them into Web apps (undecided, ask the user).
- **Cards:** full-colour backgrounds rotating Mauve, Taupe, Ash Grey; large index number (01, 02...) top-left and year top-right; project name; stack on one line; footer row of link labels (Play, Video, GitHub, Live demo...) separated by a thin border. Pick readable text colours per background (Honeydew on Mauve/Taupe, Taupe on Ash Grey).
- **Project detail page (own URL per project, e.g. `/projects/pantrypilot`):** back link; category and team line; large media area (demo video or screenshots); **Summary**; **My role** (role, dates) with bullets; stack tags; link buttons (first one filled Mauve). Claude Predictor also has the results box.
- **About page:** photo block reused, short bio (placeholder: user to write), Education, Skills rows, Volunteer.
- **Contact page:** photo block, email, GitHub, location, "Send an email" and "Download resume" buttons.
- **Real-site requirements:** data-driven from one `projects.json`; responsive (nav collapses on mobile, grid goes to 1 column); static site, free hosting (GitHub Pages, Netlify or Vercel); accessible contrast and tap targets. Plain HTML/CSS/JS or Astro are both fine; the `hallmark` skill is available for design polish.

## Hosting reality
Only static content can live on the portfolio. Backend projects (PantryPilot, HIIPS360, Toxicity Checker, Abalone) need their own hosting, so their pages use link-out buttons plus a demo video and screenshots. Known live URLs: Community Cart `https://communitycart.netlify.app/`, Comparify `https://product-comparison.fly.dev` (may have lapsed). PantryPilot, HIIPS360 and Toxicity Checker are on Railway and Abalone is prepared for Render, but the URLs were not found. **Ask the user for them.** Optional extra: a "try it" widget for the Toxicity Checker (needs CORS on its API).

## Skills (About page)
- Languages: Python, Java, C, Kotlin, R, JavaScript
- Web and frameworks: HTML, CSS, React, Next.js, Tailwind CSS, Node.js, Express, FastAPI, JavaFX, Jetpack Compose
- AI and ML: Scikit-Learn, XGBoost, LightGBM, Pandas, NumPy, LLM APIs (Gemini, Groq)
- Developer tools: VS Code, JetBrains IDE, Git, Gradle
- Databases: MongoDB, Firebase, MySQL, PostgreSQL
- Volunteer: PICPA, Web Developer, June 2026 to now (redesigning the organization's website, gathering stakeholder requirements).

## Projects (order = index number; roles verified against Allen's git history)
Fields: name | year | categories | stack tags | team | dates | role | GitHub | links wanted.

### 01 WorkSafeBC HIIPS360
2026 | Web apps | React, Node.js, Express, Gemini | Group (WorkSafeBC client) | Sep to Dec 2026 | Front-End Developer
GitHub: https://github.com/anthonyherradura/comp_4800_g09_worksafebc_HIIPS360 | Links: Live demo, Video, GitHub
Summary: A prototype for WorkSafeBC that digitizes inspection guidance sheets so officers get suggestions on site while keeping full control of their report. Officers log hazards with photos and notes, get AI suggestions, and export their findings as a PDF.
- Built the React hazard workflow (hazard list, add, detail and guidance pages with shared context) that lets officers log, review and clear hazards during a site visit.
- Connected the photo-and-prompt flow to a Gemini-powered AI suggestion endpoint on the Node and Express server, with size limits on documents and prompts and middleware that blocks signed-out users.
- Redesigned the landing, login, jobs, planning, home, hazard and summary pages on a shared CSS design-token system for a consistent, branded interface.
- Added a PDF export of officer findings and a save confirmation, and limited deletion to hazards the officer logged themselves.
- Fixed color-contrast and tap-target failures found in testing so the app stays usable on phones in the field.
Note: it names a real client; user presented it in December. Worth a quick check that naming WorkSafeBC publicly is fine.

### 02 PantryPilot
2026 | AI, Web apps | FastAPI, React, LLM APIs, TheMealDB | Group of 5 | Nov 2026 | Full-Stack Developer
GitHub: https://github.com/snoopryees/pantry-pilot-4989 | Links: Live demo (Railway, URL needed), Video, GitHub
Summary: An AI agent that turns a photo of a grocery receipt into a live pantry with estimated best-before dates, then plans meals that use food before it spoils. It runs as a web app with notifications and is deployed on Railway.
- Built the AI meal planner that turns pantry contents into a meal plan, searching TheMealDB for every item expiring within two days and ranking recipes with a weighted score so food that spoils first is cooked first.
- Made LLM output dependable by using each provider's JSON mode, repairing malformed replies, and returning a clear error when no LLM provider is reachable.
- Enforced allergy and diet rules in code so unsafe meals and grocery items are removed before users see them, and counted only pantry food still within its best-before date on each meal's day.
- Built the React meal screens: a swipe deck of suggestions, recipe detail pages, alternative meals, a grocery list grouped by meal, and a "finished cooking" flow that deducts used ingredients from the pantry.
- Wrote automated tests for the backend planner, agents and services and for front-end components.

### 03 Toxicity Checker
2026 | AI, APIs | Express, FastAPI, toxic-bert, WebSocket | Group | Nov 2026 | Full-Stack Developer
GitHub: https://github.com/anthonyherradura/ea_moderation_isa_project | Links: Try it (optional), Video, GitHub
Summary: A chat moderation API that scores messages and usernames for toxicity, masks clear violations and sends unclear cases to a human review queue, where a moderator makes the final call. The team later moved storage to MySQL and added a context model that uses chat history.
Bullets list only Allen's own work:
- Built the initial prototype: an Express API with cookie-based login, player, moderator and admin roles, and a review queue where moderators uphold or overturn AI decisions.
- Created the moderation pipeline that scores messages and usernames, masks clear violations, sends unclear cases to human review, and falls back to review with a warning when the inference service is down.
- Wrote the toxic-bert inference service in FastAPI, a keyword mock for local development, and a plain HTML and JavaScript client with player, admin and chat pages.
- Added a four-player moderated chat room over WebSocket where every message passes through the same moderation pipeline, with chat history and seat takeover on rejoin.

### 04 Abalone Agent
2026 | AI, Games | Python, Alpha-Beta, Zobrist | Group | Jan to May 2026 | Python AI Developer
GitHub: https://github.com/nick4plus4/Abalone_AI_Project | Links: Play (Render, URL needed), Video, GitHub
Summary: A team project to build Abalone game-playing agents with a web interface and tournament tooling. The team's agent uses minimax search with tuned, phase-based heuristics, and my agent served as a benchmark opponent in the arena.
- Engineered an intelligent Abalone board game agent using Python, featuring iterative deepening Alpha-Beta pruning with Principal Variation Search and Null-Move Pruning.
- Implemented a move generator on axial hex coordinates that validates inline, broadside and Sumito moves.
- Developed a dynamic phase-dependent heuristic evaluation function using static lookup tables (Zobrist hashing) and dynamic weighting across game phases.
- Designed a heuristic evaluation performance by utilizing Transposition Table, Killer Move heuristics, History Tables to minimize search space overhead.
- Built the board input reader and the state-space generator that writes every legal next move and resulting board.
Note: these describe Allen's own `lvl9_agent.py`; the team's main tournament agent is a teammate's. Keep the "my agent" wording.

### 05 Claim Predictor
2026 | AI | scikit-learn, Lasso, SVM, pandas | Group | Nov 2026 | ML Developer (data pipeline and baseline models)
GitHub: https://github.com/JoNoToPo/MachineLearningProject4983 | Links: Video, GitHub
Summary: A two-part machine learning model that predicts insurance claim payouts: one model estimates who will claim and another estimates how much. It uses leakage-safe preprocessing and repeated cross-validation, and the team's best model blends SVMs with XGBoost and LightGBM.
- Built the data ingestion and first preprocessing stages that the team's models reuse.
- Created the linear regression baseline used to benchmark later models.
- Implemented duplicate-customer handling for classification and Lasso regression for claim amounts.
- Combined a calibrated SVM with Lasso into a two-part model (who claims, then how much) and added metric reporting.
Results box: "Results: to be added after testing" (user will test later; do not invent MAE/F1). Working title; the repo has no README. Training/test CSVs are committed in that public repo, so check course rules before linking prominently.

### 06 Comparify
2025 | Web apps, Extensions | React, Remix, Tailwind | Group, Scrum | Apr to May 2025 | App Developer (bullets come from the user's OLD resume, as requested)
GitHub: https://github.com/andacg1/Comparify | Links: Video, GitHub (Fly.io demo may have lapsed)
Summary: A Shopify app that lets merchants add interactive product comparison tables to their storefronts, so shoppers can compare specs and prices side by side.
- Built a Shopify app extension that lets merchants add interactive product comparison tables to their storefronts.
- Built a comparison UI with React, Remix and Tailwind CSS that supports custom layouts and product-specific specs.
- Integrated Shopify product metafields and metaobjects to dynamically retrieve and display product specifications and highlighted features.
- Collaborated in a Scrum environment through daily check-ins, sprint planning, and iterative development.

### 07 Community Cart
2025 | Web apps | JavaScript, Firebase, HTML, CSS | Group | Jan to Apr 2025 | Front-End Developer
GitHub: https://github.com/bc2509/1800_202510_DTC14 | Links: Live demo https://communitycart.netlify.app/, GitHub
Summary: A mobile-first web app where people post and join shopping trips to split bulk purchases and track their spending.
- Built the login page and the group, trip and spending pages in HTML, CSS and JavaScript, backed by Firebase.
- Wrote the group and trip logic: group cards, trip details with members, location and time, and a leave-group button.
- Fixed Firebase integration issues and adjusted layouts for phone screens in a mobile-first design.

### 08 PICPA
2026 | Websites | Next.js, React, Supabase | Solo, volunteer | June 2026 to present | Web Developer (volunteer)
GitHub: https://github.com/AllenR-SetF/PICPA-PROJECT | Links: Live site (URL needed), GitHub
Summary: A redesign of the Philippine Institute of Certified Public Accountants website with clearer navigation, membership information, news and a member portal.
- Redesigning PICPA's official website in React, CSS and JavaScript, modernizing the layout and navigation.
- Gathered requirements from stakeholders and turned their feedback into design changes that matched the organization's priorities.
- Built the about, board of directors, history, membership, application process, news calendar, FAQ, resources, login and member portal pages with Supabase.
Note: the user chose June 2026 (first commit June 29, 2026) over Fall 2025 so the date matches the commit history. The repo's root README is still the default Next.js one.

### 09 Spells
2025 | Games | Java, JavaFX, Gradle | Solo | Sep to Dec 2025 | Solo developer
GitHub: https://github.com/AllenR-SetF/COMP-2522-202530-Term-Project-A3145 | Links: Video, GitHub
Summary: A 2D turn-based wizard game where the player casts elemental spells to defeat the Grand Wizard.
- Designed and built a turn-based wizard battle in JavaFX where the player casts ball, beam, wall and heal spells against an elemental boss.
- Modeled spells, elements and entities with an object-oriented class hierarchy and added collision detection for spell hits.
- Implemented turn-based combat, damage and healing logic, a name prompt and a JSON-backed leaderboard.
- Resolved Checkstyle warnings and documented the design with a UML diagram.

### 10 Python Game
2025 | Games | Python, unittest | Solo | Mar to Apr 2025 | Solo developer
GitHub: https://github.com/AllenR-SetF/COMP-1510-202510-Term-Project | Links: GitHub
Summary: A text adventure with a map, random encounters, leveling and a final boss, built in Python with unit tests.
- Built a text adventure with player stats, random encounters, leveling and a final boss, split into small functions across separate modules.
- Used tuples, dictionaries and exception handling deliberately to keep game state safe and the program from crashing.
- Wrote unit tests for each module.

## Open items to ask the user at the start
1. Real photo (and a short bio for About).
2. Live URLs: PantryPilot, HIIPS360, Toxicity Checker (Railway), Abalone (Render), PICPA site.
3. Demo videos / screenshots per project (YouTube or Vimeo embeds are the easiest).
4. Merge the Websites and Extensions filters into Web apps?
5. Hosting choice and whether to use a custom domain.
6. Claim Predictor final results (later).
7. Repos sit under teammates' GitHub accounts for 8 of 10 projects, so confirm links are okay to show.

## Notes
- Allen's commit identity: `arosales9@my.bcit.ca`. Roles above were checked against his git history.
- Earlier analysis clones were in the old session's scratchpad and may be gone; re-clone if needed.
- The `.docx` resume source (`BCIT\BSCOMS\ALLEN ROSALES.docx`) and the original resume PDF were left untouched.
