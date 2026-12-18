# Part 11 - CI/CD

Exercises 11.1-11.9 (and pipeline setup for later exercises) based on the
full-stack-open-pokedex example project in `pokedex/`:

- `/.github/workflows/hello.yml` - Hello World workflow with date and
  directory listing steps (11.3-11.4), also mirrored in
  `pokedex/.github/workflows/`.
- `/.github/workflows/pipeline.yml` - Deployment pipeline: checkout,
  Node 20 setup, install, lint, build, unit tests and Playwright e2e
  tests (11.5, 11.7, 11.9), working directory `part11/pokedex`.
- Lint errors fixed (11.6): node env for eslint, unused Router import
  removed, console statements silenced per line, style auto-fixes.
- Failing unit test fixed (11.8): Next link pointed to previous pokemon.
- Playwright e2e tests (11.9): front page opens, navigation to ivysaur
  page shows chlorophyll ability; `npm run test:e2e`, webServer starts
  the production build.

Verified locally: `npm run eslint`, `npm test` (7 passed) and
`npm run build` pass. E2E tests need network access to pokeapi.co.

## Exercises 11.10-11.24 (prepared locally, external steps pending)

- `pokedex/fly.toml` + `pokedex/Dockerfile` + `.dockerignore` - Fly.io
  deployment config for app `laomaiai-pokedex` (region sin, port 8080,
  `/health` check). `app.js` serves `dist/`, `/health` JSON endpoint and
  SPA fallback.
- `/.github/workflows/pipeline.yml` (mirrored in
  `pokedex/.github/workflows/`) - on PR: lint, build, unit tests, e2e.
  On push to main additionally: patch version bump + git tag + push
  `[skip ci]`, `flyctl deploy --remote-only`, health check of
  https://laomaiai-pokedex.fly.dev/health with retries, rollback to the
  previous Fly release if the health check fails, Telegram notification
  (secrets `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) and Discord
  notification (secret `DISCORD_WEBHOOK`). Deploy uses secret
  `FLY_API_TOKEN`. No real tokens in the repository.
- External steps still needed: create the Fly.io app, add the four
  GitHub Actions secrets, push, verify the pipeline run and the live
  URL, then submit exercises on courses.mooc.fi (feedback exercise is
  the student's own writing).
