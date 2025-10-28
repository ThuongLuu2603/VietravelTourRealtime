<<<<<<< HEAD
# VietravelTourRealtime
=======
# VietravelTourRealtime

## Local development with PostgreSQL (Docker)

If you want to run the backend locally and the app needs a Postgres-compatible database, the easiest way is to run Postgres in Docker and point `DATABASE_URL` at it.

1) Start a temporary Postgres container (dev credentials used for local development):

```bash
docker run --name vietravel-dev-postgres \
	-e POSTGRES_USER=dev \
	-e POSTGRES_PASSWORD=devpass \
	-e POSTGRES_DB=vietravel \
	-p 5432:5432 -d postgres:15
```

2) Add the connection string to the project's `.env` file (or export it in your shell). Example `.env` entry:

```env
DATABASE_URL="postgres://dev:devpass@localhost:5432/vietravel"
```

3) Start the dev server (the project loads `.env` automatically):

```bash
npm run dev
```

# VietravelTourRealtime

## Local development with PostgreSQL (Docker)

If you want to run the backend locally and the app needs a Postgres-compatible database, the easiest way is to run Postgres in Docker and point `DATABASE_URL` at it.

1) Start a temporary Postgres container (dev credentials used for local development):

```bash
docker run --name vietravel-dev-postgres \
  -e POSTGRES_USER=dev \
  -e POSTGRES_PASSWORD=devpass \
  -e POSTGRES_DB=vietravel \
  -p 5432:5432 -d postgres:15
```

2) Add the connection string to the project's `.env` file (or export it in your shell). Example `.env` entry:

```env
DATABASE_URL="postgres://dev:devpass@localhost:5432/vietravel"
```

3) Start the dev server (the project loads `.env` automatically):

```bash
npm run dev
```

Notes and tips
- To persist data across container restarts, create a volume and re-run the container with `-v vietravel_data:/var/lib/postgresql/data`.
- Don't commit real credentials to the repository. Use environment variables or a secrets manager for production.
- Alternative (docker-compose): create a `docker-compose.yml` with a Postgres service and a named volume.

If you'd like, I can add a `docker-compose.yml` and a small `Makefile` or scripts to start/stop the local DB and the app.
