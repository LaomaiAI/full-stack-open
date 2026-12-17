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
