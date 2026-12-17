# PRAXIS

**A Human–AI Cognitive Operating System**

A shared environment for thinking, deciding, doing and improving.

PRAXIS aims to connect project orchestration, nested thinking loops, time and resource planning, knowledge, decisions, personal reflection, context engineering and persistent AI collaboration.

## Current phase: understand and document

**This repository currently contains a visual product blueprint, not a working project manager.** Open [index.html](index.html) to explore the vision, problem statement, conceptual architecture, loop engineering, agent model, modules, GitHub data architecture, roadmap and design principles.

## Data architecture direction

GitHub repositories are intended to serve as PRAXIS's persistent library/database layer, following the architectural pattern established in [iBook](https://github.com/mh313-2/iBook) and [iBook-s-Library](https://github.com/mh313-2/iBook-s-Library). Repository topology, schemas, permissions, indexing, concurrency and access adapters remain design questions for this phase. This is not local-first.

[Trade-off Studio](https://github.com/mh313-2/Trade-off-Studio) is a specialized decision engine within the larger ecosystem, not the product itself. iBook, iBook-s-Library and Trade-off Studio remain independent projects until explicit integration contracts are designed.

## What is deliberately not implemented

- No project/task/loop backend or domain engine.
- No browser localStorage database.
- No GitHub API integration or repository writes from the UI.
- No AI runtime, agent memory or autonomous behavior.
- No real calendar, time tracking or personal analytics.
- No authentication, sync or data persistence.

The UI uses illustrative content to explain the intended product. It does not save user input.

## Phase 1 deliverables

See [DESIGN.md](DESIGN.md), [AGENTS.md](AGENTS.md) and [project-state.json](project-state.json) for the product definition, engineering guardrails and current phase status.
