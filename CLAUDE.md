# CLAUDE.md · agentic-stlc

Playwright + TypeScript UI automation for the demoqa Student Registration (Practice) Form. These rules are the
guardrail for anyone (people or agents) writing tests here. The pre-PR reviewer checks every change against them
first, and they win over general advice. Adapted from the CSP Scheduler review rules.

## Stack
- Node 26 (`.nvmrc`, `engines`), `@playwright/test` 1.66.1 pinned exactly, TypeScript strict. Browser: Chromium only.
- Base URL from `BASE_URL` via `config/env.ts` (fails fast when missing). No credentials are needed today; any future
  ones are env var names in `.env.example`, values only in `.env`, which is never committed.

## Layout and imports
- `pages/` page objects (`PascalCase.ts`, class named after the file), `pages/components/` reusable widgets,
  `fixtures/base.ts` (`test` = `base.extend` with the page objects; re-exports `expect`), `test-data/`, `config/`,
  `tests/<feature>/<behaviour>.spec.ts` (kebab-case).
- Specs import `test`/`expect` from `@fixtures/base` and data from `@test-data/*`; page objects come through fixtures.
  One-way dependencies: specs → pages → components → config. No cycles.
- Import Playwright only from `@playwright/test`.

## Page objects
- Every page object/component extends `BasePage` and calls `super(page)`; `BasePage` holds only `page`.
- Stable locators are `readonly` fields set in the constructor; dynamic ones are built in methods.
- Methods do the action **and the wait that proves it finished**.
- Methods return data, not success booleans. `expect` in a page object only for readiness waits or a named
  `expect…()` check that a spec calls; a broken precondition throws `new Error(<cause>)`.
- Public methods have explicit return types. Verb-first names; whole words.

## Locators
- Order: `getByTestId` → `getByRole` with name (`exact: true` when one name prefixes another) → `getByLabel` /
  `getByPlaceholder` → `getByText` (exact) → CSS scoped to a stable container (demoqa ids such as `#hobbiesWrapper`
  are accepted; there are no test ids).
- No XPath, nth-child chains, generated class names or `ElementHandle`. `.first()/.nth()/.last()` only when the
  position is the intent, with a comment saying why.
- Hobbies checkboxes are custom-styled: click the label, assert `toBeChecked()` on the input.
- The mandatory-field error indicator is the form's `was-validated` class plus `:invalid` with border
  `rgb(220, 53, 69)` (`pages/components/ValidationIndicator.ts`). Re-check it against the deployed page when a ticket
  changes validation.

## Specs
- One test per test case. Tags: `@TC-NNN`, the suite (`@smoke` / `@regression`) and the run-order tag from the
  approved automation scope (`@new`, `@impacted`, `@core`). The TC id goes in the tag, not the title.
- Each test-case step is a `test.step`; each expected outcome is a web-first assertion with a message.
- Combination-set rows are data-driven: one test per row, the row id in the title.
- No static waits. Event waits start **before** the action. Absence checks use `toBeHidden()` / `toHaveCount(0)`.
- No `force: true` past overlays (ads are blocked by the fixture instead), no `try/catch` or `.catch()` that lets a
  failed check end green, no assertion that can't fail.
- A known app bug keeps its test failing-as-expected only with `test.fail()` and the bug link; never weaken the check.

## Config
- `retries: 1`, trace `on-first-retry`, list + HTML reporters, one HTML report folder per ordered step
  (`playwright-report/<n>-<step>`). Raising retries or timeouts to get green is not allowed.
- The ad/tracker block list in `fixtures/base.ts` stays an anchored host list; never a `**/*` route.

## Pull requests
- **At most 500 changed lines per PR** (lockfiles and generated files don't count). Bigger changes are split into
  stacked PRs that each pass `npm run typecheck` on their own: 1) scaffold and config, 2) page objects, fixtures and
  test data, 3) specs.
- Branch `qa/<TICKET>-<slug>-partN`; title `<TICKET>: <summary> (part N of M)`.
- The PR description lists the TCs covered with tags, changes to existing tests or shared files and the specs they
  affect, the run results, and the reviewer's verdict with the findings fixed.

## Definition of done (the reviewer checks each item)
- [ ] `npm run typecheck` and `npm run lint` clean.
- [ ] `npx playwright test --list` shows one test per automated TC, with the scope's tags.
- [ ] Every assertion matches the approved test case's expected outcome (exact texts included).
- [ ] No static waits, no `force: true`, no swallowed errors, no hard-coded hosts or secrets.
- [ ] New page objects registered in the fixtures; no duplicated locators across files.
- [ ] README updated when commands, env vars or the run order change.
- [ ] PR within 500 changed lines (or split), with the description items above.
