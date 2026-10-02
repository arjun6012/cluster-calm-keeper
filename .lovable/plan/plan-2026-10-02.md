# Plan

Build a polished Kubernetes operations console at `/` with a terminal-inspired dark interface.

## User-facing result
- A left navigation rail for Overview, Clusters, Incidents, Runbooks, and Audit log.
- A focused cluster overview with health score, node/pod counts, active incident, and a live-looking command output panel.
- A connection flow that accepts host details but never renders or stores a root password in browser state.
- An issue detail flow with three clear choices: analyze, preview a repair, or show manual cleanup steps.
- Repair actions require an explicit confirmation and display a command-by-command audit trail.

## Files
- `src/routes/index.tsx`: replace the template placeholder with the interactive console and demo diagnostic state.
- `src/styles.css`: define the console's semantic dark palette, typography, borders, shadows, and motion tokens.
- `src/routes/__root.tsx`: update app metadata and mount the console shell without placeholder metadata.
- `AGENTS.md`: record the architecture boundary that SSH execution must stay server-side and approval-gated.
- `roadmap.md`: track the requested console milestones.

## Technical boundary
The first pass is a safe, interactive console prototype with representative cluster findings and simulated analysis/repair states. Direct SSH execution is not added to the browser: a production SSH bridge will need a separately hosted, server-side agent because the app runtime cannot safely expose root credentials or open arbitrary SSH connections from the client.
