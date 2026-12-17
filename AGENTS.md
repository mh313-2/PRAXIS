# PRAXIS — contributor and agent handover

Read README.md, DESIGN.md and project-state.json before changing the project. The product is a Human–AI Cognitive Operating System, not a renamed Trade-off Studio. Project Studio and Loop Engineering are the first vertical slice; the broader vision is not the current release scope.

## Work protocol
1. Define the objective, concrete deliverable, acceptance criteria, resource budget and relevant uncertainty.
2. Inspect existing code and commitments. Preserve stable IDs, data compatibility and the separation between observations, claims and evidence.
3. Make bounded changes. Record major decisions and their sacrifices. Do not silently expand scope.
4. Run node --test model.test.cjs and perform the browser walkthrough in DESIGN.md. Distinguish model test results, UI testing, and user acceptance.
5. Update project-state.json with actual results and outstanding limitations. Never claim an untested feature is verified.
6. Prefer review branches for subsequent changes. Do not rewrite history or modify other repositories without explicit authorization.

## Governance
- Never commit private workspace exports, notes, tokens, credentials or personal telemetry. Public repository is source code only.
- Keep iBook and Trade-off Studio independent. Respect iBook's stabilization freeze.
- A future AI may disagree, propose changes, and act within explicit authorization, but may not grant itself permissions, secretly alter governing constraints or treat self-reported beliefs as facts.
- A human must approve consequential external actions. Keep a pause/stop mechanism, budgets and an audit trail when introducing runtime autonomy.
- Do not add a backend, native wrappers, live integrations or an agent runtime merely to make the architecture look complete. Each change needs a concrete use case and validation plan.

## Closure
A loop is closed when its objective and acceptance criteria are reviewed against evidence, not when every possible improvement is exhausted. Reopen when new evidence warrants it.
