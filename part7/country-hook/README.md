# country-hook (exercise 7.7)

`useCountry(name)` custom hook (`src/hooks/index.js`) fetches
`https://studies.cs.helsinki.fi/restcountries/api/name/<name>` and returns
`{ country, found }`; the search field uses `useField`. A failed lookup
shows "not found...".

Run: `npm install`, `npm run dev`. Verify: `npm test`, `npm run build`
(tests mock axios, no network needed).
