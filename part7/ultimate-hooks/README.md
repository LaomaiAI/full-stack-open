# ultimate-hooks (exercise 7.8)

`useResource(baseUrl)` (`src/hooks/index.js`) returns `[resources, service]`;
it fetches all resources on mount and `service.create` posts a new one and
appends it to state. Used for both notes and persons.

Run: `npm install`, `npm run server` (json-server on port 3005, db.json),
then `npm run dev`. Verify: `npm test`, `npm run build` (tests mock axios).
