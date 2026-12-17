# PRAXIS contributor instructions

## Current phase is Phase 1: understand and document
Do not implement backend behavior, data persistence, local-first storage, GitHub API integration, AI runtime, or operational project management unless the project owner explicitly advances the phase.

The current UI is a visual product explainer. All examples are illustrative. Do not imply buttons, data or workflows are operational if they are not.

## Product direction
PRAXIS is a Human–AI Cognitive Operating System: a coordinated environment connecting project work, nested thinking loops, time/resources, knowledge, trade-offs, personal reflection, context engineering, persistent AI collaboration and evaluation.

The goal is to understand the complete destination while implementing incrementally. Never equate big-picture understanding with building every subsystem at once.

## Data architecture
PRAXIS is not local-first. GitHub repositories are intended to act as the persistent library/database layer, following the approach used by iBook and iBook-s-Library. The repository topology, schema, access adapter, indexing, conflict handling and privacy model are not yet decided. Document alternatives and trade-offs before implementation.

Keep iBook, iBook-s-Library and Trade-off Studio independent. Trade-off Studio is a specialized decision engine within the larger PRAXIS ecosystem, not the whole product. Do not modify sibling repositories without explicit authorization.

## Work protocol
1. Clarify the problem, user outcome and acceptance conditions.
2. Separate established decisions, hypotheses, open questions and non-goals.
3. Explain architecture at conceptual level before selecting implementation technology.
4. Make diagrams and UI communicate the product, not pretend to implement it.
5. Keep scope bounded and update DESIGN.md and project-state.json as understanding evolves.
6. Recommend advancing phases only when the current phase has produced sufficient evidence.

## AI governance vision
The eventual AI should distinguish evidence from claims, retain counterevidence, critique human and AI assumptions, propose proactive work and improve through evaluated, versioned strategies. It must remain transparent and governed by human-defined permissions, budgets, pause controls and approval requirements.

## Privacy
Personal reflections, weaknesses, moods and life records are sensitive. Never put private personal data in public repositories. Resolve repository visibility, permissions, retention and deletion before designing any real persistence.
