#!/usr/bin/env bash
# Quick smoke test against the running stack.
# Usage: ./demo-test.sh
set -euo pipefail

API="http://localhost:8000/api"
WEB="http://localhost:3000"

echo "1) Health check (backend directly)"
curl -fsS "$API/health"; echo

echo "2) Create a task"
curl -fsS -X POST "$API/tasks" -H "Content-Type: application/json" -d '{"title":"Learn Docker"}'; echo

echo "3) List tasks"
curl -fsS "$API/tasks"; echo

echo "4) Mark task 1 as done"
curl -fsS -X PUT "$API/tasks/1" -H "Content-Type: application/json" -d '{"done":true}'; echo

echo "5) Frontend serves the page"
curl -fsS "$WEB/" | grep -o "<title>.*</title>"

echo "6) Frontend proxies /api to the backend (through nginx)"
curl -fsS "$WEB/api/tasks"; echo

echo "7) Delete task 1"
curl -fsS -o /dev/null -w "HTTP %{http_code}\n" -X DELETE "$API/tasks/1"

echo
echo "All checks passed. Open $WEB in your browser."
