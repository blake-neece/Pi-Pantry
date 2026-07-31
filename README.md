# Pi Pantry

Pi Pantry is an open-source, self-hosted recipe discovery and personal recipe library platform designed for Raspberry Pi deployments.

## Current Status

- Current version: `0.1.0`
- Development status: Foundation release implementation
- First release: `v0.1.0`

## Technology Stack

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
- NetBird

## Documentation

- Software Design Specification: `docs/requirements/SOFTWARE_DESIGN_SPECIFICATION.md`
- Release work orders: `docs/work-orders/`
- Release notes: `docs/releases/`
- Original documents: `docs/reference/`

## Deployment Target

Pi Pantry is intended to run on an ARM64 Raspberry Pi, preferably using SSD storage. Remote access is designed to be enabled through host-level NetBird configuration outside the application.

## Getting Started

1. Copy `.env.example` to `.env`.
2. Run `docker compose config`.
3. Run `docker compose up --build`.
4. Open `http://localhost`.
