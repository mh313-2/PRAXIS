# PRAXIS — product definition and system vision

**Status:** Phase 1 — understanding and documentation.  
**Implementation status:** Visual explainer UI only. No backend or persistence.

## 1. Problem statement

People coordinate projects, time, knowledge, decisions, personal development and AI collaboration across disconnected tools and conversations. Context is repeatedly reconstructed, exploratory work expands without visible cost, decisions lose their rationale, plans disconnect from actual time, and AI systems lack durable, evidence-aware understanding.

PRAXIS aims to provide one coherent environment in which human intent, work, time, knowledge, decisions, evidence, personal patterns and AI contributions can be connected and improved over time.

## 2. North-star outcome

Turn activity into progress, progress into knowledge, and knowledge into better future action.

PRAXIS is not simply Jira plus a calendar plus a notes app plus a chatbot. It is a coordinating system with specialized engines and shared, governed context.

## 3. System boundaries and ecosystem

- **PRAXIS:** overarching workspace, project orchestration, time/resource planning, context and agent coordination, personal observatory.
- **Trade-off Studio:** specialized decision analysis and trade-off exploration; a subsystem, not the whole product.
- **iBook:** independent knowledge/learning application.
- **iBook-s-Library:** independent library/content repository.
- **External code platforms:** GitHub repositories and project artifacts can be referenced and later integrated through explicit contracts.

Do not merge or modify sibling projects as part of Phase 1.

## 4. Conceptual engines

1. Project Studio — projects, goals, workstreams, milestones, dependencies and progress.
2. Loop Engineering — recursive bounded efforts with objectives, uncertainty, ownership, budgets, dependencies and validation.
3. Time & Resource Engine — calendar, capacity, planned/actual time, focus and opportunity cost.
4. Trade-off & Decision Engine — alternatives, criteria, sacrifices, uncertainty, decisions and review.
5. Knowledge Engine — notes, sources, learning and iBook references.
6. Context Engineering — scoped, versioned, retrievable context and an evolving project/agent understanding.
7. Agent Engine — persistent human–AI collaboration, distinct roles, critique, initiative and governed actions.
8. Reflection & Life Engine — habits, weaknesses, mood, failures, energy and personal patterns with strong privacy controls.
9. Command Center — integrated project, time, attention, risk, life and agent activity views.
10. Evaluation & Improvement Engine — measure outcomes and improve agent strategies through controlled evaluation, versioning and rollback.

These are conceptual responsibilities, not a final microservice or repository decomposition.

## 5. Loop model

A loop is a bounded effort to reduce uncertainty or produce a verifiable outcome. Loops may nest, depend on other loops, and operate at different levels.

Four useful modes:
- Explore: expand understanding, identify unknowns and generate options.
- Converge: compare options, expose trade-offs and commit.
- Execute: allocate resources and produce deliverables.
- Validate: compare outcomes against acceptance criteria and evidence.

These modes are not necessarily a rigid linear state machine. A loop should make its purpose, assumptions, uncertainty, scope, stopping conditions, owner, dependencies, budget, evidence and next action visible. Closure means sufficient validation for the stated purpose, not perfection; new evidence may reopen work.

## 6. Human–AI model

The AI should eventually maintain a persistent, independently evaluated working model of the projects and relevant user-provided context. It should distinguish facts, claims, interpretations and unknowns; preserve provenance, counterevidence and history of belief changes; challenge both human and AI assumptions; identify patterns and neglected commitments; propose actions and initiate bounded proactive reviews; explain recommendations, confidence and opportunity costs; improve strategies through measured evaluations and reversible versions.

Human governance remains essential: scoped permissions, budgets, quiet hours, pause controls, transparent audit, and approval for consequential actions. An agent cannot silently grant itself authority or rewrite its governing rules.

## 7. GitHub as persistent library/database layer

PRAXIS is **not local-first**. GitHub repositories are intended to act as the persistent library/database layer, following the pattern used by iBook and iBook-s-Library.

The application will require a designed repository access layer and explicit data contracts. Phase 1 must investigate:
- repository topology: one repository or multiple domain repositories;
- canonical schemas for projects, loops, decisions, records, time and context;
- stable identifiers and cross-repository references;
- private versus public data and access boundaries;
- indexing, search and derived views;
- concurrent updates, conflict resolution and history;
- API/adapter boundaries and rate limits;
- backup, migration, deletion and audit behavior.

GitHub provides versioned storage and collaboration, but it does not automatically solve application query patterns, permissions, concurrency or privacy. Private life/reflection data must never be assumed suitable for public repositories. The actual security and repository design must be resolved before implementing persistence.

## 8. Phase 1 deliverables

- Clear problem statement and north-star outcome.
- Product vocabulary and conceptual model.
- System context, module responsibilities and boundaries.
- Human–AI collaboration and autonomy model.
- Conceptual GitHub data architecture and unresolved design questions.
- User journeys and interface concepts.
- Risks, assumptions, alternatives and decision log.
- Incremental roadmap with evidence-based phase gates.

The current index.html visualizes these ideas using illustrative content only. It contains no operational backend or persistent workspace state.

## 9. Incremental roadmap

1. **Understand and document:** complete the product/system definition and surface unknowns.
2. **Explore and validate workflows:** observe real work, test interaction concepts and prioritize the highest-value problem.
3. **Design contracts:** settle data schemas, repository topology, permissions, UI states and integration boundaries.
4. **First vertical slice:** implement one complete useful workflow, including GitHub persistence and validation.
5. **Expand workspace:** add connected time, knowledge, decisions, reflection and dashboard capabilities as justified.
6. **Persistent AI collaboration:** implement context engineering, agent roles, critique and governed proactivity.
7. **Evaluation and improvement:** measure agent outcomes and improve strategies safely.

Each phase must have an objective, explicit acceptance conditions, resource/time budget, key uncertainties and a decision to proceed, revise or stop.

## 10. Phase 1 non-goals

No backend, domain logic, local database, GitHub API, authentication, AI runtime, real time tracking, calendar sync, autonomous actions or personal analytics implementation. Do not confuse a visual concept with a working capability.
