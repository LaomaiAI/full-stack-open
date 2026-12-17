# Part 12: Containers (exercises 12.1-12.22)

Structure follows the course template: `answers/`, `todo-app/`, `todo-tests/`, `.github/`.

- 12.1-12.4: non-coding answers in `answers/`.
- 12.5-12.12: todo-backend Dockerfile/dev.Dockerfile, Redis and Mongo services with volumes in compose files.
- 12.13: todo-frontend multi-stage Dockerfile (nginx), VITE_BACKEND_URL build arg.
- 12.14: Todo component extracted, component test runs in the Dockerfile test stage.
- 12.15: todo-frontend/docker-compose.dev.yml with volume mount.
- 12.16-12.19: full dev compose (frontend, backend, redis, mongo) with container networking.
- 12.20: production todo-app/docker-compose.yml with nginx reverse proxy (/api -> backend).
- 12.21-12.22: own-app/ containerized dev and production setups for the Part 3 phonebook.

Run production: `docker compose -f todo-app/docker-compose.yml up --build` then open http://localhost:8080
