# PLAN.md — DSTL Horizon 7-Hour Hackathon Implementation Plan

This plan turns the existing **DSTL Horizon** interactive UI mockup into a live, AI-powered dual-use horizon scanning prototype within a 7-hour hackathon window.

---

## Current Baseline (Already Built in This Repo)

- **Top User Clearance Selector**: 4 simulated scientist personas (`Director Arthur Chen [TS-EXERCISE]`, `Dr. Elena Vance [S-EXERCISE]`, `Dr. Marcus Reid [OFFICIAL-SENSITIVE]`, `Dr. Priya Patel [OFFICIAL]`).
- **Global Research Origin Map**: Vector Natural Earth world map (`d3-geo` + `world-atlas`) with clickable domain icons positioned over 13 countries (Australia, Japan, USA, UK, Germany, France, Canada, Switzerland, Sweden, South Korea, Israel, India, Singapore), country highlighting, collision-free pin placement, and toggleable cross-domain convergence arcs.
- **10 Proposed Research Domains & 20 Global Briefings**: 2 grounded research items per domain across all 4 clearance tiers.
- **Dynamic Tear-Line Dossier Inspector**: Unlocks `S-EXERCISE` and `TS-EXERCISE` threat/countermeasure overlays based on active user clearance and redacts higher tiers for lower-clearance users.
- **Daily Research Summaries & Export**: Search, country filter, domain rail with locked-tier notices, and clearance-safe text bulletin download.
- **Verified Logic**: 7 passing `node:test` unit tests in `src/utils/clearance.test.ts`.

---

## Milestone 1 (Hours 1–2): Backend Server & Live arXiv Literature Scanner

**Goal**: Prove to judges that the system can ingest real, brand-new scientific literature on demand—not just static seeded data.

1. **Create Express + Vite Entry Point (`server.ts`)**:
   - Serve `/api/*` routes via Express on port `3000` and mount Vite middleware in development (`"dev": "tsx server.ts"`).
   - Load `GEMINI_API_KEY` via `dotenv` on the server only.
2. **Build Live arXiv Fetcher (`server/arxiv.ts`)**:
   - Query the free, zero-auth arXiv Atom API (`https://export.arxiv.org/api/query`) by keyword or domain topic (e.g., `"terahertz 6G"`, `"autonomous drone swarm"`, `"quantum magnetometer"`), returning title, authors, abstract, published date, and arXiv ID.
3. **Build Gemini Dual-Use Classifier (`server/geminiAnalyser.ts`)**:
   - Use `@google/genai` with structured JSON schema output to transform a live arXiv paper into a valid `ResearchItem`:
     - Map to one of the 10 `DomainId` categories and its baseline `ClassificationLevel`.
     - Estimate `trl` (1–9), `horizonWindow`, `phiaLikelihood`, `dualUseIndicator`, `keyFindings`, and tiered `tearLineAssessments` (`secretExercise`, `topSecretExercise`).
     - Infer primary research institution country/city + `[longitude, latitude]` coordinates so the newly scanned paper immediately drops a pin onto the **World Research Origin Map**.
   - **Clearance Filtering on API Response**: Accept the active simulated clearance in the request and strip any tear-line fields above the caller's clearance *on the server* before returning JSON.
4. **Wire "Scan Live Literature" Modal (`src/components/LiveScanModal.tsx`)**:
   - Add a `"Scan Live Papers"` button in the Daily Research Summaries toolbar.
   - Let a scientist (or hackathon judge) type a topic, preview 3 live arXiv matches, click `"Analyse & Add to Horizon"`, and watch the new pin appear on the world map and feed.

---

## Milestone 2 (Hours 2–4): Interactive "Dual-Use Stress Test" in Dossier Panel

**Goal**: Move beyond passive summarisation to active adversarial forecasting.

1. **Add `/api/stress-test` Endpoint**:
   - Input: `{ itemId | item, userClearance }`.
   - Prompt Gemini to return a structured 4-part brief strictly bounded by `userClearance`:
     1. **Civilian Intent** (observed paper goal)
     2. **Adversarial Repurposing Pivot** (how the breakthrough could create a military capability)
     3. **Early-Warning Indicators to Watch** (supply-chain bottlenecks, sudden patent clustering, lab-to-defence researcher moves)
     4. **Recommended DSTL Watchlist Action** (clearance-appropriate next step)
   - Explicitly separate *Observed Evidence* from *AI Inference* and attach a PHIA confidence note.
2. **Update `SignalDossierPanel.tsx`**:
   - Add a `"Run Dual-Use Stress Test"` button inside the dossier inspector with clean loading skeleton state and cached results per `(itemId, userClearance)` so switching personas never reuses a higher-clearance analysis!

---

## Milestone 3 (Hours 4–5): Horizon Scanning Radar View & Watchlist

**Goal**: Add strategic forecasting depth without crowding the main workspace.

1. **Add View Toggle on the Map Card (`World Map | Horizon Radar`)**:
   - Create `src/components/HorizonRadarView.tsx`: an interactive SVG/HTML quadrant plot mapping visible signals by **Time Horizon** (`0–2 yrs`, `2–5 yrs`, `5–10 yrs`) vs. **Readiness (TRL 1–9)**, colour-coded by classification tier.
   - Clicking any radar blip selects the exact same `selectedItemId` in `SignalDossierPanel`.
2. **Personal Watchlist & Upgraded Bulletin Export**:
   - Allow scientists to star/pin priority signals into a session watchlist (`localStorage` scoped per persona ID) and export either `"All Cleared Signals"` or `"Watchlist Only"` as a formatted Markdown/HTML daily intelligence briefing.

---

## Milestone 4 (Hours 5–6): Red-Team Verification & Demo Hardening

**Goal**: Guarantee zero data leakage and zero live-demo failures.

1. **Expand Unit Tests (`src/utils/clearance.test.ts` + server tests)**:
   - Test that `/api/scan` and `/api/stress-test` never leak `S-EXERCISE` or `TS-EXERCISE` tear-line text when called as `OFFICIAL` or `OFFICIAL-SENSITIVE`.
   - Verify switching from `TS-EXERCISE` → `OFFICIAL` immediately clears any cached higher-clearance stress-test output and resets restricted filters.
2. **Offline / Rate-Limit Resilience**:
   - Verify that if arXiv or Gemini API times out or is unconfigured, the app displays a clear, non-blocking message and keeps all 20 seeded briefings and map features running seamlessly.
3. **Build & Type Check Gate**:
   - Run `npx tsx --test`, `npm run lint`, and `npm run build` before freezing code at Hour 6.

---

## Milestone 5 (Hours 6–7): 3-Minute Hackathon Pitch Walkthrough

Use this exact narrative sequence during judging:

1. **Start at `Dr. Priya Patel (OFFICIAL)`** *(30s)*:
   - Show the clean global map with 6 `OFFICIAL` signals across Japan, Australia, UK, France, Germany, and Canada.
   - Open Tokushima University's 6G microcomb paper — point out the redacted `S-EXERCISE` and `TS-EXERCISE` tear-line boxes and the locked domains in the left rail.
2. **Switch Live to `Director Arthur Chen (TS-EXERCISE)`** *(60s)*:
   - Click the top persona button: the map lights up with all 20 global signals across 13 countries, cross-domain convergence arcs appear, all 10 domains unlock, and the exact same Japan 6G paper un-redacts its **UK ESM countermeasure overlay** and links directly to the UK **AUKUS HyFliTE** hypersonic telemetry breakthrough.
3. **Run Live Evidence + Stress Test** *(60s)*:
   - Ask a judge for an emerging tech topic → trigger **Scan Live Papers** (arXiv + Gemini) → drop a brand-new real paper onto the map → click **Run Dual-Use Stress Test** to generate early-warning indicators on the fly.
4. **Close on Trust & Export** *(30s)*:
   - Highlight PHIA Probability Yardstick ratings, clear fact-vs-inference separation, and one-click clearance-matched **Export Bulletin**.
