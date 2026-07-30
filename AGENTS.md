# Pi Pantry Agent Instructions

These instructions apply to all automated development work performed in this repository.

## Required Reading

Before modifying the repository, read:

1. `README.md`
2. `VERSION`
3. `docs/requirements/SOFTWARE_DESIGN_SPECIFICATION.md`
4. The work order selected by the user under `docs/work-orders/`
5. Existing release notes under `docs/releases/`

## Project Objective

Pi Pantry is an open-source, self-hosted recipe discovery and recipe-management platform designed for deployment on an ARM64 Raspberry Pi.

## Approved Technology Stack

- React
- TypeScript
- Vite
- Python
- FastAPI
- PostgreSQL
- SQLAlchemy
- Alembic
- Docker Compose
- Caddy
- NetBird installed on the host

Do not replace the approved stack without explicit authorization from the project owner.

## Scope Control

- Implement only the version explicitly requested by the user.
- Do not implement features assigned to future releases.
- Preserve behavior completed in previous versions.
- Identify conflicts between the repository, SDS, and selected work order before coding.
- Ask questions only when a material blocker prevents safe implementation.
- Prefer small, reviewable changes over broad rewrites.

## Repository Inspection

Before editing:

- Inspect the repository structure.
- Read all governing documents.
- Confirm the current version from `VERSION`.
- Review existing code, tests, migrations, configuration, and release notes.
- Provide a concise implementation plan.

## Architecture Rules

- The frontend must not connect directly to PostgreSQL.
- Database access must occur through the backend.
- PostgreSQL must not expose a host port in production Compose configuration.
- Only the intended web entry point may expose a host port.
- Use Docker service names instead of hard-coded container IP addresses.
- NetBird must run on the Raspberry Pi host, not inside Docker Compose.
- Preserve ARM64 compatibility.
- Use Alembic for all database schema changes.
- Use `/api/v1` as the versioned API prefix unless the SDS or selected work order explicitly states otherwise.
- Do not commit real credentials, secrets, access tokens, or production `.env` files.

## Git Restrictions

The project owner performs all Git publishing actions.

Never run:

- `git commit`
- `git push`
- `git merge`
- `git rebase`
- `git tag`
- `git reset --hard`
- `git clean`
- `gh pr create`
- `gh release create`

Read-only commands such as `git status`, `git diff`, and `git log` are permitted.

## Testing and Validation

Run every test and validation command relevant to the changed components.

Do not state that a test passed unless it was actually executed.

When applicable, validate:

- Docker Compose configuration
- Backend tests
- Frontend tests
- Database migrations
- Linting
- Type checking
- Container builds
- Health checks
- ARM64 compatibility considerations

## Documentation

Update documentation when behavior, configuration, architecture, APIs, schemas, deployment procedures, or user workflows change.

For each completed release, create or update:

`docs/releases/vX.Y.Z.md`

## Completion Report

At the end of each work order, report:

- Summary of implementation
- Files created
- Files modified
- Database migrations
- API changes
- Container or deployment changes
- Tests and validation commands executed
- Test results
- Security considerations
- Known limitations
- Manual verification steps
- Suggested Git commit message
- Suggested Git tag

Do not perform the commit, tag, push, or release.
