# PRAXIS

**Human–AI Cognitive Operating System**

Think independently. Act together. Improve through evidence.

PRAXIS is a local-first workspace for turning uncertainty into knowledge, commitments, actions and verified outcomes. Its core unit is a recursively nested thinking loop, not a task or chat message.

## First vertical slice (0.1)
The initial implementation targets a desktop-first browser workspace for projects, loops, dependencies, explicit acceptance criteria, evidence, decisions, planned and actual time, private reflection, and portable context packets. See [DESIGN.md](DESIGN.md) for boundaries and acceptance conditions.

## Run
Open `index.html` in a modern browser, or serve this directory locally:
```sh
python3 -m http.server 8765 --bind 127.0.0.1
```
Then open http://127.0.0.1:8765. Use the same origin each time. Export backups regularly; browser storage is not a backup. Run `node --test model.test.cjs` with Node.js 18+ for model tests.

## Ecosystem
- [iBook](https://github.com/mh313-2/iBook): independent knowledge infrastructure; respect its stabilization freeze.
- [iBook's Library](https://github.com/mh313-2/iBook-s-Library): shared learning content, not private workspace storage.
- [Trade-off Studio](https://github.com/mh313-2/Trade-off-Studio): independent decision and resource allocation workspace.

PRAXIS owns orchestration, not the existing applications' data. Initial integration is through user-supplied reference links and explicit context export, not live sync.

## Privacy and limitations
This is public source code, not a public workspace. The initial app does not transmit workspace data or call an AI provider. Local browser storage is not encrypted by PRAXIS; do not use it for secrets or highly sensitive records on shared devices. Backups and copied context may contain private information. Review before sharing. AI suggestions are deterministic local checks until a real agent runtime is implemented. No autonomous actions, external account connection, native installers or cloud synchronization are included.

The long-term vision includes a persistent, evidence-aware AI partner, controlled proactive work, self-evaluation, personal analytics and structured generative interfaces. These are future capabilities, not claims about version 0.1.
