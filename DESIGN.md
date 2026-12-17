# PRAXIS design contract — 0.1

## Direction
A Human–AI Cognitive Operating System: shared evidence and plans, separate human/agent judgments. A loop can explore, converge, execute or validate and contain other loops in any mode. Mode is not a mandatory sequence. Closure is a reviewed commitment, not proof of truth.

## Ownership
PRAXIS owns project and loop orchestration, time records, observations, and references. iBook owns knowledge documents, its library owns shared learning content, and Trade-off Studio owns decision/optimization workspaces. Avoid changes to those repositories until explicit integration contracts are reviewed. Keep private user data out of public GitHub.

## Model v1
- Loop: stable ID, parent, objective, acceptance criteria, phase, assigned actor, budget, prerequisites, open/closed state.
- Record: typed question/decision/action/evidence/knowledge/reflection, attribution, source, privacy, timestamp. Attribution is entered by the user; not authenticated provenance.
- Session: day, loop, planned hours, actual hours, note. Time is additive, not a calendar synchronization or enforced resource cap.
- Event: mutation history, not tamper-proof audit storage.
- Closing requires a stated goal, acceptance criteria, at least one evidence record and closure of children and prerequisites. Human explicitly confirms evidence adequacy. No automated judgment that evidence proves criteria; older evidence can be reused after revision and must be reviewed.
- Reject cycles across the combined closure dependency graph, including ancestry. Reopening propagates to ancestors and dependent loops. Revisions and new children reopen closed loops.
- Context export includes selected loop, child loops and transitive prerequisites; excludes private records and session notes. Titles, criteria, sources and other public fields may still contain sensitive information. Full backup includes private records.

## First release acceptance
Create a root project and nested loops. Set dependencies; reject a cycle. Record evidence and close a leaf, then its dependent and parent. Reopen the leaf and check affected loops. Add time, review the week, record a private reflection, export a context packet and verify privacy filtering, reload, export/import a backup. A real user must confirm that the workflow is useful.

## Next milestones (not shipped)
1. Use the first release on PRAXIS itself; add record editing/supersession, per-criterion evidence, question resolution and richer scheduling based on real friction.
2. Versioned interop contracts: iBook knowledge references; Trade-off Studio decision IDs and resource commitments; GitHub read-only project sync initially.
3. Persistent agent runtime with explicit task scope, separate claims, evidence and counterevidence, source provenance, model adapters, budgets and controlled proposals. No silent privilege expansion.
4. Durable scheduled and event-driven review with quiet hours, pause, consent and audit; human approval for consequential external actions.
5. Agent improvement via versioned prompts/strategies and held-out evaluations, with rollback. No automatic rewriting of governance.
6. Private life analytics with consent, minimum collection, local encryption and deletion/export controls before sensitive integrations.
7. Native packaging and sync only when the web workflow has demonstrated utility.

## Deliberate implementation choices
No framework or backend in 0.1: static HTML and a separable domain model enable an immediate runnable slice without dependency installation. Browser storage is unencrypted and origin-specific. This is a foundation, not a final architecture. No cross-tab concurrency control, data deletion UI, calendar sync, model calls, autonomous agents or generated UI yet. Export regularly. Do not store credentials or sensitive personal data. 
