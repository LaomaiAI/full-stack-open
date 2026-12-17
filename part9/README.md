# Part 9 - TypeScript

All exercises are in `fs-typescript/`, following the structure of the
[fs-typescript template](https://github.com/fullstack-hy2020/fs-typescript):

- `fs-typescript/healthapp` - BMI and exercise calculators as CLI tools and an
  Express API (`GET /hello`, `GET /bmi`, `POST /exercises`, port 3000).
- `fs-typescript/flightdiaries/backend` - flight diary backend (Express +
  TypeScript + Zod, port 3000), `fs-typescript/flightdiaries/frontend` -
  React + TypeScript frontend (list, add entry form, error notifications).
- `fs-typescript/courseinfo` - React + TypeScript course info app with
  discriminated union course part types.
- `fs-typescript/patientor/backend` - Patientor backend (Express + TypeScript
  + Zod, port 3001): `GET /api/ping`, `GET /api/diagnoses`,
  `GET/POST /api/patients`, `GET /api/patients/:id`,
  `POST /api/patients/:id/entries` (HealthCheck / Hospital /
  OccupationalHealthcare entries).
- `fs-typescript/patientor/frontend` - Patientor frontend based on the
  template: patient list, add patient, patient page with entries and
  diagnoses, add entry form for all entry types.
- `fs-typescript/healthapp-tests`, `fs-typescript/patientor-api-tests`,
  `fs-typescript/patientor-tests` - Playwright test suites from the template.

Run a backend with `npm install && npm start` in its directory, a frontend
with `npm install && npm run dev`.
