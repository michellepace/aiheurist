# aiheurist.com — Portfolio Website

An elegantly simple portfolio site where people and AI agents can easily discover my AI work.

---

@../AGENTS.md

## Vercel Docs

Search Vercel's docs with the CLI, then read the best match as Markdown. No login needed:

```bash
vercel docs search "eve durable agents"
vercel docs inspect https://vercel.com/docs/agent-harnesses/eve
```

## E2E Tests

`npm run test:e2e` runs Playwright (`tests-e2e/`) against a local production build. CI runs the same tests against each Vercel Preview; "E2E on Preview" must pass before merging.
