# AGENTS.md — DSTL Horizon (AI Hackathon Prototype)

Guidance for autonomous coding agents (including Google Antigravity) working on **DSTL Horizon**, an AI-assisted defence science horizon scanning and dual-use threat forecasting prototype.

---

## 1. Exercise Scope & Safety Boundary

- **Simulated Exercise Only**: This is a 7-hour hackathon prototype using public open-source science/technology research summaries and simulated defence exercise overlays.
- **No Real Classified Material**: Never fetch, embed, or fabricate real sensitive/classified defence intelligence. All markings (`OFFICIAL`, `OFFICIAL-SENSITIVE`, `S-EXERCISE`, `TS-EXERCISE`) are simulated demonstration labels.
- **Zero-Leakage Invariant**: Lower-clearance users must **never** receive or render higher-clearance research items, tear-line overlays, convergence links, AI stress-test outputs, or exported bulletin text.

---

## 2. Tech Stack & Commands

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`
- **Cartography**: `d3-geo` (`geoNaturalEarth1`), `topojson-client`, `world-atlas/countries-110m.json` (100% local vector SVG — no external tile servers or map API keys needed)
- **Backend Ready**: `express`, `tsx`, `dotenv`, `@google/genai` are already installed in `package.json` for adding `/api/*` routes in `server.ts`.

### Key Commands
```bash
npm install
npm run dev                                  # Start Vite dev server (port 3000)
npm run build                                # Production build check
npm run lint                                 # TypeScript type check (tsc --noEmit)
npx tsx --test src/utils/clearance.test.ts   # Run unit tests for clearance & map math
```

---

## 3. Repository Structure

| Path | Purpose |
| :--- | :--- |
| `src/data/researchData.ts` | Types (`ResearchItem`, `UserProfile`, `ResearchDomain`, `ConvergenceLink`) + 4 simulated personas, 10 research domains, 20 globally distributed research briefings, and 3 convergence chains. |
| `src/utils/clearance.ts` | Pure, testable security-tier logic: `CLEARANCE_RANK`, `canAccessClassification`, `filterResearchForUser`, `getDomainAccessSummaries`, `getVisibleTearLines`, `getVisibleConvergenceLinks`, and `resolvePinCollisions`. |
| `src/utils/clearance.test.ts` | `node:test` unit tests enforcing strict clearance hierarchy, tear-line gating, and map pin separation. **Run after every logic change.** |
| `src/components/WorldResearchMap.tsx` | Interactive Natural Earth SVG world map with accessible pin buttons over each research country, active country highlighting, and toggleable convergence arcs. |
| `src/components/SignalDossierPanel.tsx` | Detailed dossier inspector with TRL, Horizon Window, PHIA Probability Yardstick, patent velocity, and dynamic tear-line redaction/unlocking. |
| `src/components/ResearchSummaryCard.tsx` | Daily bulletin summary cards with prominent rectangular security classification headers. |
| `src/components/ClassificationStamp.tsx` | Institutional classification markings (`OFFICIAL`, `OFFICIAL-SENSITIVE`, `S-EXERCISE`, `TS-EXERCISE`) and domain icon mapping. |
| `src/App.tsx` | Top clearance persona switcher, clearance overview strip, map + dossier focal row, 10-domain filter rail with lock notices, search/country filters, and clearance-safe text bulletin export. |

---

## 4. Engineering & Security Guardrails

1. **Keep Business Logic Pure**: Place clearance rules, prompt schemas, response parsers, and scoring utilities in `src/utils/` (or `server/`) with `node:test` coverage. Never duplicate clearance checks ad-hoc in JSX.
2. **Server-Side AI Calls Only**: When wiring `@google/genai` (Gemini API), create an Express `server.ts` serving `/api/*` routes and mount Vite middleware in dev (`"dev": "tsx server.ts"`). Read `GEMINI_API_KEY` strictly from `process.env` on the server—never expose keys in client bundles or `VITE_*` variables.
3. **Graceful Demo Fallback**: Live external calls (arXiv API / Gemini API) must have strict timeouts and clean error handling so the 20 pre-seeded exercise items remain 100% functional if network or quota limits occur during a live hackathon pitch.
4. **Evidence-First AI Outputs**: When generating AI dual-use assessments, strictly separate *Observed Facts* (sourced from the paper/abstract) from *AI Assessment / Forecast*, and rate forecasts using the UK PHIA Probability Yardstick (`Remote Chance`, `Unlikely`, `Realistic Possibility`, `Likely`, `Highly Likely`).
5. **Visual Consistency**:
   - Preserve the crisp institutional light/slate palette (`#F4F6F9` canvas, `#FFFFFF` panels, `#0B1526` cartographic map stage).
   - Keep fonts strictly as `Plus Jakarta Sans` (headings), `Public Sans` (body), and `IBM Plex Mono` (`tabular-nums` for dates, TRL, counts, and security stamps).
   - Do not add decorative pulsing status dots, fake telemetry tickers, or thick left accent borders.

---

## 5. Suggested Parallel Multi-Agent Ownership (Antigravity)

To run multiple agents in parallel without file conflicts, assign non-overlapping areas:

- **Agent A — Backend & Live OSINT Pipeline**: Owns `server.ts`, `server/arxiv.ts`, `server/geminiAnalyser.ts`, and `.env.example`. Builds `/api/scan` (live arXiv fetch + Gemini structured JSON conversion to `ResearchItem`) and `/api/stress-test` (clearance-aware dual-use stress test).
- **Agent B — Frontend Interactive Features**: Owns `src/components/LiveScanModal.tsx`, `src/components/HorizonRadarView.tsx`, and wiring inside `src/components/SignalDossierPanel.tsx` & `src/App.tsx`.
- **Agent C — Security Red-Team & QA**: Owns `src/utils/clearance.test.ts` and API/UI clearance-leakage verification tests (ensuring `OFFICIAL` requests can never retrieve `S-EXERCISE` or `TS-EXERCISE` content from `/api/*`, UI state, or exports).
