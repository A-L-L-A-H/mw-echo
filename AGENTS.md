---
contract: "DOCUMENTATION_CONTRACT.md"
id: "AGENTS"
version: "1.0.0"
owner: "echo-team"
status: "implemented"
last_verified: "2026-12-07"
---
# AGENTS.md

mw-echo — Sovereign Core Node service.

## Exec

| Key | Value |
|---|---|
| Mode | Autonomous. Zero micro-confirmations on safe tasks. |
| Repo | `A-L-L-A-H/mw-echo` · branch `main` |
| Stack | Go |
| Profile | lite |
| Loop | `DISCOVER → PLAN → AUDIT → IMPLEMENT → VERIFY → DOCUMENT → PUSH → EVOLVE` |

## Language Standards

- **gofmt**: `gofmt -w .`
- **go-vet**: `go vet ./...`
- **Dependency auditing**: `go mod tidy` + vulnerability scanning

## Service Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/health` | GET | Health check |
| `/api/stats` | GET | Service statistics |
| `/api/projects` | GET | List projects |
| `/api/tasks` | GET | List tasks |
| `/api/docs` | GET | API documentation |

## Security

- Default-deny: every route needs a verified principal
- Only explicit public allowlist (`/health`, `/ready`, onboarding, non-prod `/docs`) is anonymous
- `company_id` on every row, derived from the principal and fail-closed
- Parameterized values only, plus a column/sort identifier allowlist
- No raw string queries; no arbitrary-SQL tool on the public surface

## Commands

- `go run ./cmd/echo` — start the service
- `go test ./...` — run all tests
- `go build ./...` — build the binary

## Documentation

- See `README.md` for service overview
- API docs at `/api/docs` endpoint
- See `docs/` for deployment and operations guides