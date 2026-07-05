# 🌍 Lexiverse — The 3D Language Learning Universe

An immersive, gamified vocabulary-learning platform where students explore beautiful 3D worlds and learn language by clicking on objects — not memorizing flashcards.

Built with **vanilla HTML/CSS/JavaScript, Three.js, and GSAP** on the frontend (no framework, no build step required), with an **Express + PostgreSQL** backend scaffold for persistence, auth, and multi-user progress tracking.

---

## 1. Problem Statement

Existing vocabulary apps (Duolingo, Babbel, Memrise) rely on repetitive, context-free drilling — a word floats in a flat UI disconnected from any spatial or sensory context. This causes high disengagement and shallow long-term recall. Lexiverse tests whether embedding vocabulary inside a spatially interactive, gamified 3D environment improves engagement compared to flashcard-based methods.

## 2. What's actually built vs. what's scaffolded (read this first)

Being transparent about scope, because this matters for an evaluation:

| Layer | Status |
|---|---|
| **World Engine** (data-driven Three.js renderer, camera fly-to, raycasting interactions, hub navigation) | ✅ Fully built and functional |
| **5 worlds fully authored** (Home, Kitchen, School, Forest, Space — 6 objects each, 30 vocabulary entries × 5 languages) | ✅ Fully built and functional |
| **9 remaining worlds** (City, Transportation, Beach, Supermarket, Hospital, Ocean, Castle, Farm, Mountains) | 🔧 Wired into the engine and gamification/unlock system as configs with `objects: []` — adding content is a data-authoring task, not an engineering one (see §5) |
| **3D objects** | Procedurally built from primitive geometry (boxes, cylinders, spheres) in a stylized low-poly aesthetic — no external GLTF asset pipeline was available in this build environment. `engine.js` includes a documented one-line hook to swap in real GLTF models per object when you have them |
| **Gamification** (XP, coins, levels, streaks, achievements, favorites, notes) | ✅ Fully functional, persisted via `localStorage` |
| **Multi-language support** (ES/FR/DE/JA/UR) | ✅ Fully functional, including native pronunciation via the Web Speech API |
| **Backend** (Express, JWT auth, PostgreSQL schema, REST API) | ✅ Scaffolded and production-shaped (real security middleware, parameterized queries, bcrypt) — not yet wired to the frontend, which currently runs fully client-side |

This is intentionally the honest state of a **strong first milestone**, not an inflated claim. The README below documents both what to run today and the roadmap to connect the backend.

## 3. Architecture: the "World Engine" pattern

The single most important engineering decision in this project: **a world is data, not code.**

```
js/data/worlds.js       →  WORLDS array: sky colors, ground color, object placements
js/data/vocabulary.js   →  VOCAB dictionary: translations, IPA, definitions, examples
js/engine.js            →  Engine class: reads a world config and renders it generically
```

Adding a 15th world means adding one object to `WORLDS` — zero changes to rendering code. This is the difference between hand-coding 14 Three.js scenes (unmaintainable) and building a content pipeline (scalable, and a much stronger portfolio talking point).

```
┌─────────────┐      ┌──────────────┐      ┌─────────────┐
│  worlds.js  │ ───▶ │ engine.js    │ ───▶ │  Rendered   │
│ (content)   │      │ (WorldBuilder)│      │  3D scene   │
└─────────────┘      └──────────────┘      └─────────────┘
       │
       ▼
┌─────────────┐      ┌──────────────┐
│vocabulary.js│ ───▶ │  ui.js        │ ───▶ Vocab card
│ (content)   │      │ (VocabCard)   │
└─────────────┘      └──────────────┘
```

## 4. Folder structure

```
lexiverse/
├── index.html
├── css/
│   └── style.css              # full design system
├── js/
│   ├── main.js                 # orchestrator: wires engine + game + UI
│   ├── engine.js                # Three.js scene, shape library, raycasting, camera
│   ├── game.js                  # XP/coins/levels/streaks/achievements + audio
│   ├── ui.js                    # DOM rendering: HUD, vocab card, dashboard, toasts
│   └── data/
│       ├── worlds.js            # world configs (content layer)
│       ├── vocabulary.js        # vocabulary database (content layer)
│       └── achievements.js      # badge definitions
├── backend/
│   ├── server.js                 # Express app + security middleware
│   ├── db.js                     # PostgreSQL connection pool
│   ├── middleware/requireAuth.js
│   ├── routes/
│   │   ├── auth.js               # register / login / logout (JWT + bcrypt)
│   │   ├── progress.js           # learned words, favorites, notes, XP
│   │   └── worlds.js             # public content API
│   ├── models/schema.sql         # full PostgreSQL schema (22 tables)
│   ├── package.json
│   └── .env.example
└── README.md
```

## 5. Running it

### Frontend (no build step, no install)
Because the frontend uses native ES modules, opening `index.html` directly (`file://`) will be blocked by the browser's CORS policy for modules — you need any local static server:

```bash
cd lexiverse
npx serve .
# or:  python3 -m http.server 5173
```

Then open the printed local URL. Everything — 3D rendering, gamification, audio — runs entirely client-side.

### Backend (optional, for future persistence)
```bash
cd backend
npm install
cp .env.example .env      # fill in your PostgreSQL connection string + secrets
psql -U postgres -c "CREATE DATABASE lexiverse;"
psql -U postgres -d lexiverse -f models/schema.sql
npm start
```

## 6. Design system

| Token | Hex | Use |
|---|---|---|
| Electric Blue | `#3D5AFE` | Primary brand, links, XP |
| Vivid Red | `#FF4757` | Streak, alerts |
| Fresh Green | `#2ECC71` | Success, "learned" state |
| Sunny Yellow | `#FFC93C` | Coins, highlights |
| Vivid Orange | `#FF7A45` | CTAs, energy accents |
| Charcoal | `#14161F` | Primary text |
| Cool Grey | `#8A94A6` | Secondary text |
| Canvas White | `#F7F9FC` | Background |

Typography: **Fredoka** (display) + **Inter** (body/UI).

## 7. Security notes

- Passwords hashed with bcrypt (12 salt rounds), never stored in plaintext.
- JWT stored in an `httpOnly`, `sameSite=lax` cookie — not readable by client-side JS, mitigating XSS token theft.
- All SQL uses parameterized queries (`$1, $2, ...`) — no string concatenation, preventing SQL injection.
- `helmet` sets secure HTTP headers; `express-rate-limit` throttles brute-force attempts on `/auth`.
- Input validated with `express-validator` before touching the database.
- Login errors are intentionally generic ("Invalid email or password") to avoid leaking which emails are registered.

## 8. Roadmap / Future scope

1. Wire the frontend's `Gamification` class to call the backend API instead of `localStorage`, enabling cross-device sync.
2. Author the remaining 9 worlds' vocabulary + object configs (data-only work, engine already supports it).
3. Swap procedural shapes for real GLTF models per object (hook already documented in `engine.js`).
4. Add spaced-repetition scheduling using the `progress.next_review_at` column already in the schema.
5. Admin panel for teachers to author new worlds/vocabulary without touching code.
6. Automated testing: Jest for backend routes, Playwright for frontend interaction flows.

## 9. AI usage disclosure

This project's initial scaffold (architecture, data schema, procedural shape library, and starter content for 5 of 14 worlds) was generated with AI assistance (Claude) as a foundation, then is intended to be extended, tested, and iterated on by the author for the internship submission. Being transparent about this is part of demonstrating professional engineering judgment.
