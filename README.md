# agentic-stlc

Playwright + TypeScript UI tests for the demoqa Student Registration Form (`/automation-practice-form`).
They cover HMMJR-1110: the new Painting hobby, mandatory Hobbies, and the popup Hobbies row.

## Requirements

- Node.js 26 (see `.nvmrc`; `engines` in `package.json`)
- `@playwright/test` 1.66.1 (pinned), Chromium only

## Install

```bash
npm ci                       # or `npm install` on the first run
npx playwright install chromium
```

## Environment

Copy `.env.example` to `.env` and set the values. `.env` is git-ignored.

| Variable | Required | Purpose |
|----------|----------|---------|
| `BASE_URL` | yes | App base URL, for example `https://demoqa.com`. The run stops if it is missing. |
| `TEST_ENV` | no | If set, `.env.<TEST_ENV>` is loaded on top of `.env`. |

No credentials are needed: the form has no login.

## Run

The plan runs suites in this order: smoke, then new behaviour, then selective regression, then core regression.

```bash
npm run test:smoke      # 1. @smoke
npm run test:new        # 2. @new (without @smoke)
npm run test:impacted   # 3. @impacted
npm run test:core       # 4. @core (without @smoke)
npm run test:ordered    # all four in this order; exits non-zero if any step failed
```

Other commands:

```bash
npx playwright test --grep @TC-007   # a single test case
npm test                             # everything
npm run report                       # open the HTML report of `npm test`
npx playwright show-report playwright-report/2-new   # report of one ordered step (1-smoke, 2-new, 3-impacted, 4-core)
npm run typecheck                    # tsc --noEmit (also `npm run lint`)
```

Each test is tagged with its test-case ID (`@TC-NNN`), its suite (`@smoke` / `@regression`) and its run-order tag.

## Layout

```
config/env.ts            loads .env, fails fast on missing BASE_URL
fixtures/base.ts         test fixture: blocks ad/tracker hosts, exposes page objects
pages/                   page objects (PracticeFormPage) and components (HobbiesGroup, ConfirmationModal, ValidationIndicator)
test-data/               fixed test data and the C1 / C2 combination rows
tests/practice-form/     specs
```

## Notes

- Ads and trackers on demoqa are blocked with `context.route` so they cannot cover form controls; no `force: true`.
- Hobbies checkboxes are custom-styled: tests click the label and assert `toBeChecked()` on the input.
- The mandatory-field error indication is the one the form already uses: after Submit the form gets `was-validated`,
  and each missing control matches `:invalid` with border colour `rgb(220, 53, 69)`. The Hobbies group is checked the same way.
