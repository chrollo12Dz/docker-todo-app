# Docker Todo

A small todo app to practice Docker with two containers:

- **frontend**: plain HTML/CSS/JavaScript served by nginx (port 3000)
- **backend**: FastAPI + SQLite (port 8000), data stored in a Docker volume

nginx also proxies `/api/*` to the backend, so the browser talks to a single origin.

## Run (Fedora)

```bash
docker compose up --build
```

Then open:

- App: http://localhost:3000
- API docs (Swagger): http://localhost:8000/docs

Run in the background instead: `docker compose up --build -d`

## Demo test

In a second terminal:

```bash
chmod +x demo-test.sh
./demo-test.sh
```

## Useful commands

```bash
docker compose ps                 # running services and health
docker compose logs -f backend    # follow backend logs
docker compose exec backend sh    # shell inside the backend container
docker compose restart backend    # data persists (volume)
docker compose down               # stop and remove containers (keeps data)
docker compose down -v            # also delete the data volume
docker volume ls                  # see todo-app_todo-data
```

## Things to try

1. Add tasks, run `docker compose down`, then `up` again: tasks are still there (volume).
2. Run `docker compose down -v` then `up`: the list is empty (volume deleted).
3. Change `backend/main.py` and run `docker compose up --build`.
4. Stop only the backend (`docker compose stop backend`) and see the error in the UI.
