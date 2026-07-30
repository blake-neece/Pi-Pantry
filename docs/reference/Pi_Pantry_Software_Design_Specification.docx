PI PANTRY 

Software Design Specification 

Self-Hosted Recipe Discovery and Personal Library Platform 

 

Document Version 

1.0 

Product Roadmap 

v0.1.0 - v1.0.0 

Status 

Initial Design Baseline 

Target Platform 

Raspberry Pi 4+ / ARM64 

Development Platform 

macOS or Windows 

Prepared 

July 30, 2026 

 

Open-source, locally hosted, private by default, and accessible remotely through NetBird. 

 

Document Control 

Version 

Date 

Author/Owner 

Change Summary 

1.0 

2026-07-30 

Project Owner 

Initial SDS baseline for Pi Pantry 

Approval 

This document is the authoritative design baseline for Pi Pantry until superseded by an approved revision. Changes that materially affect architecture, security boundaries, data ownership, or deployment must update this SDS. 

Intended Audience 

Project owner and primary developer 

Codex or other coding agents working within the repository 

Future contributors and reviewers 

Security reviewers and software assurance analysts 

Users deploying Pi Pantry on personal infrastructure 

How to Use This Document 

The SDS defines the target architecture and constraints. The version roadmap in Section 15 divides implementation into controlled milestones. Each Codex task should reference the relevant milestone and preserve all completed behavior from earlier versions. 

 

Table of Contents 

1. Executive Summary 

2. Product Vision and Scope 

3. Stakeholders and User Roles 

4. Functional Requirements 

5. Nonfunctional Requirements 

6. System Context and Architecture 

7. Container and Deployment Architecture 

8. Data Architecture 

9. Backend and API Design 

10. Frontend and User Experience Design 

11. Import, Scraping, and Discovery Pipeline 

12. Security Architecture and Threat Model 

13. Operations, Backup, and Observability 

14. Testing and Quality Strategy 

15. Product Version Roadmap 

16. Repository and Development Standards 

17. Deployment and NetBird Access 

18. Risks, Assumptions, and Open Decisions 

Appendix A. Initial API Catalog 

Appendix B. Initial Database Entity Catalog 

Appendix C. Definition of Done 

 

1. Executive Summary 

Pi Pantry is a free and open-source recipe discovery and personal recipe-library platform designed to run on a user-owned Raspberry Pi. It provides a clean web interface, a Python backend, a PostgreSQL database, private remote access through NetBird, and a controlled import pipeline for recipes from approved websites and public APIs. 

The system is intentionally private by default. It does not require a paid cloud provider, public DNS, router port forwarding, or direct internet exposure. The Raspberry Pi hosts the application and data, while development occurs on a more capable workstation such as a Mac. Docker Compose provides repeatable deployment across AMD64 development systems and ARM64 Raspberry Pi systems. 

Pi Pantry separates recipes into a broad discovery catalog and a private personal library. The discovery catalog may contain recipes of any type. Users may apply optional whole-food, minimally processed, natural-food, or organic-preference filters. Organic status is evidence-based and must never be inferred solely from an ingredient name. 

1.1 Primary Outcomes 

Self-hosted ownership of recipe data 

Modern responsive web experience that can later support a native app 

Ingredient, cuisine, origin, time, and cooking-method filtering 

Private saved library and recipe versioning 

Secure URL submission from phones and approved devices 

Extensible adapters for public recipe APIs and structured web data 

Low operational cost and minimal container bloat 

Portfolio-quality architecture, documentation, testing, and security controls 

1.2 Architectural Principles 

Private by default 

Application-owned canonical recipe model 

Small number of clearly bounded services 

No direct database access from clients 

Untrusted external content is isolated and validated 

Evidence-based food classification 

Incremental delivery through versioned milestones 

Portable deployment on ARM64 and AMD64 

2. Product Vision and Scope 

2.1 Vision Statement 

Pi Pantry should feel like a modern personal recipe application while remaining fully owned and operated by the user. It should be simple enough for daily use from a phone, yet structured enough to grow into a downloadable open-source product and eventually a native mobile application. 

2.2 In Scope 

Responsive React web application 

FastAPI REST backend 

PostgreSQL relational database 

Manual recipe creation and editing 

Recipe search and compound filtering 

Personal saved library, favorites, and collections 

URL-based recipe import from supported public pages 

Public API recipe discovery through approved adapters 

Ingredient normalization and aliases 

Cuisine and country-of-origin metadata 

Cooking-method metadata such as oven, stovetop, microwave, grill, smoker, air fryer, slow cooker, pressure cooker, no-cook, sous vide, deep fryer, and blender 

Whole-food and organic-preference filters 

Docker Compose deployment 

Private NetBird access 

GitHub-based open-source distribution 

PWA support and future native-app readiness 

2.3 Out of Scope for Initial Releases 

Public internet hosting 

Multi-tenant SaaS operation 

Paid API dependencies 

Automated Instagram account scraping 

Bypassing authentication or anti-bot controls 

Republishing copyrighted recipe collections without permission 

Local large-language-model inference on the Raspberry Pi 

Video transcription and image OCR in early milestones 

Kubernetes, Kafka, Elasticsearch, or other heavy infrastructure 

2.4 Product Boundaries 

Pi Pantry owns the canonical internal recipe representation. External websites and APIs are import sources only. Source-specific details must be translated into the internal model through adapters. This prevents vendor lock-in and allows a source to be disabled without redesigning the product. 

3. Stakeholders and User Roles 

ID 

Requirement 

Description 

Priority 

STK-01 

Primary user 

Runs the service, imports recipes, searches, saves, and maintains data. 

High 

STK-02 

Project maintainer 

Develops, reviews, releases, and documents the application. 

High 

STK-03 

Open-source contributor 

Adds features, adapters, tests, or documentation. 

Medium 

STK-04 

Security reviewer 

Evaluates importer security, container hardening, authentication, and dependencies. 

High 

STK-05 

Future household user 

Uses a separate account in a later multi-user release. 

Low 

3.1 Initial User Model 

Version 0.x begins in single-user local mode. The database retains a users table and ownership columns so multi-user authentication can be introduced without destructive schema redesign. Development-only bypasses must not be exposed in production configuration. 

4. Functional Requirements 

ID 

Requirement 

Description 

Priority 

FR-001 

Recipe browsing 

Display recipes in a responsive card and list interface. 

Must 

FR-002 

Recipe details 

Display title, description, image, source, times, servings, cuisine, methods, ingredients, instructions, and food classifications. 

Must 

FR-003 

Manual creation 

Create, edit, duplicate, and delete user-owned recipes. 

Must 

FR-004 

Search 

Search title, description, ingredient names, aliases, cuisine, source, and categories. 

Must 

FR-005 

Compound filtering 

Combine ingredient, exclusion, cuisine, country, method, total time, dietary, natural-food, and organic-preference filters. 

Must 

FR-006 

Private library 

Save discovery recipes to a private library and organize favorites or collections. 

Must 

FR-007 

URL submission 

Submit a public HTTP or HTTPS recipe URL from an authorized device. 

Must 

FR-008 

Structured import 

Extract supported JSON-LD recipe data into a reviewable draft. 

Must 

FR-009 

Import review 

Allow correction and approval before imported data becomes active. 

Must 

FR-010 

Source attribution 

Retain original source name, URL, and import timestamp. 

Must 

FR-011 

API discovery 

Import recipes through approved public API adapters. 

Should 

FR-012 

Scheduled discovery 

Run bounded scheduled imports with rate limits and duplicate checks. 

Should 

FR-013 

Ingredient aliases 

Map equivalent ingredient terms to canonical ingredients. 

Must 

FR-014 

Recipe versions 

Allow a user to fork or customize a source recipe without overwriting the original. 

Should 

FR-015 

Phone access 

Provide a mobile-friendly web interface through NetBird. 

Must 

FR-016 

Share workflow 

Allow a phone shortcut or future share extension to send a URL to the import endpoint. 

Should 

FR-017 

PWA 

Support installation to a phone home screen and basic offline behavior. 

Should 

FR-018 

Backup and restore 

Provide documented commands and verification for data backup and restore. 

Must 

5. Nonfunctional Requirements 

ID 

Requirement 

Description 

Priority 

NFR-001 

Privacy 

Application services are reachable only through the local network or NetBird unless explicitly reconfigured. 

Must 

NFR-002 

Performance 

Common recipe list and detail requests should normally complete within one second on a Raspberry Pi for personal-scale data. 

Should 

NFR-003 

Resource use 

Idle deployment should remain appropriate for a Raspberry Pi 4 with 4 GB RAM; 8 GB is preferred for expansion. 

Must 

NFR-004 

Portability 

Runtime images must support ARM64 and AMD64. 

Must 

NFR-005 

Availability 

Services use health checks and restart policies. 

Must 

NFR-006 

Maintainability 

Code is typed, linted, tested, documented, and separated by responsibility. 

Must 

NFR-007 

Accessibility 

Core web workflows support semantic HTML, keyboard navigation, focus states, and readable contrast. 

Must 

NFR-008 

Security 

All remote content and user-provided URLs are treated as untrusted. 

Must 

NFR-009 

Data durability 

PostgreSQL, images, and backups persist outside writable container layers. 

Must 

NFR-010 

Observability 

Structured logs and health endpoints support diagnosis without exposing secrets. 

Must 

NFR-011 

Dependency control 

Important dependencies are pinned and reviewed for vulnerabilities. 

Must 

NFR-012 

Open source 

Repository includes license, contribution guidance, environment template, and deployment documentation. 

Must 

6. System Context and Architecture 

6.1 Context Diagram 

Authorized Phone / Laptop / Tablet 
              | 
              | NetBird encrypted private network 
              v 
       Raspberry Pi Host 
       +-----------------------------+ 
       | Pi Pantry Docker Network    | 
       |                             | 
       | Web/Proxy -> API -> DB      | 
       |                 -> Worker   | 
       +-----------------------------+ 
              | 
              | Controlled outbound HTTPS 
              v 
Approved Recipe Websites and Public APIs 

6.2 Logical Components 

Component 

Technology 

Responsibility 

Trust Boundary 

Web client 

React + TypeScript 

Navigation, search, filtering, editing, import review 

Untrusted client 

Reverse proxy 

Caddy 

Single entry point, static files, API routing, security headers 

Host-facing boundary 

Application API 

FastAPI 

Validation, authorization, business rules, orchestration 

Trusted application 

Database 

PostgreSQL 

Canonical persistent application data 

Restricted internal 

Import worker 

Python 

External fetch, extraction, normalization, duplicate checks 

High-risk processing 

NetBird 

Host service 

Private device-to-host network connectivity 

External access control 

GitHub 

Source control 

Code, releases, issues, CI configuration 

Development boundary 

6.3 Primary Data Flow 

An authorized device connects to the Raspberry Pi through NetBird. 

Caddy serves the React application and forwards `/api/` requests to FastAPI. 

FastAPI validates input and applies application rules. 

SQLAlchemy performs parameterized operations against PostgreSQL. 

Long-running import tasks are recorded in PostgreSQL and processed by the worker. 

Imported content remains a draft until review and approval. 

6.4 Architectural Style 

Pi Pantry uses a modular monolith with a separate worker process. The API contains domain modules but deploys as one service. This provides clear internal boundaries without the operational overhead of microservices. The worker is separated because it processes hostile external content and potentially slow network operations. 

7. Container and Deployment Architecture 

7.1 Development and Deployment Split 

Mac / Development Workstation                Raspberry Pi / Runtime 
+-------------------------------+             +---------------------------+ 
| Codex, editor, tests, builds  | --GitHub--> | Docker Compose deployment | 
| Local Docker environment      |             | PostgreSQL persistent SSD | 
+-------------------------------+             | NetBird on host           | 
                                              +---------------------------+ 

The workstation is used for active development, image builds, tests, and code review. The Raspberry Pi runs tested releases. Direct production development on the Pi is discouraged. 

7.2 Initial Runtime Services 

`pi-pantry-web`: multi-stage React build served by Caddy; only published host port 

`pi-pantry-api`: FastAPI application running as a non-root user 

`pi-pantry-db`: official PostgreSQL image with persistent storage; no host port 

`pi-pantry-migrate`: one-shot Alembic migration service 

7.3 Later Runtime Service 

`pi-pantry-worker` is introduced when URL import processing is implemented. It polls PostgreSQL-backed jobs using transaction-safe row locking. Redis is intentionally avoided unless proven necessary by later scale. 

7.4 Network Segmentation 

Edge network: web and API 

Backend network: API, worker, and PostgreSQL 

PostgreSQL has no published host port 

Only Caddy publishes a host port 

No hard-coded container IP addresses 

Service discovery uses Docker service names 

7.5 Volumes 

Volume 

Purpose 

Protection 

postgres_data 

Database cluster files 

Backed up with pg_dump; preferably stored on SSD 

recipe_images 

Imported and user-uploaded images 

File validation, size limits, backup 

app_backups 

Database and metadata backup output 

Restricted permissions and retention policy 

7.6 Container Security Baseline 

Multi-stage builds 

Minimal runtime images 

Non-root users where practical 

No privileged mode 

Drop unnecessary Linux capabilities 

Read-only filesystems where practical 

Explicit writable mounts 

Health checks 

Restart unless stopped 

Pinned base-image major versions 

No embedded secrets 

8. Data Architecture 

8.1 Data Ownership 

PostgreSQL is the system of record for recipe metadata, user relationships, imports, classifications, and audit data. Images are stored in a mounted filesystem or future object-compatible local store, while PostgreSQL retains their paths and metadata. 

8.2 Core Entities 

users 

recipes 

recipe_versions 

ingredients 

ingredient_aliases 

recipe_ingredients 

instructions 

cuisines 

recipe_cuisines 

cooking_methods 

recipe_cooking_methods 

categories 

recipe_categories 

dietary_labels 

recipe_dietary_labels 

sources 

saved_recipes 

collections 

collection_recipes 

import_jobs 

import_events 

audit_events 

8.3 Relationship Summary 

users 1---* recipes 
users 1---* saved_recipes *---1 recipes 
users 1---* collections *---* recipes 
recipes *---* ingredients (through recipe_ingredients) 
recipes *---* cuisines 
recipes *---* cooking_methods 
recipes *---* categories 
recipes *---* dietary_labels 
recipes 1---* instructions 
recipes 1---* recipe_versions 
sources 1---* recipes 
import_jobs 0..1---1 recipes (draft/result) 

8.4 Recipe Entity 

UUID identifier 

Owner or system-discovery ownership 

Title and description 

Servings 

Preparation, cooking, and total duration 

Difficulty 

Source and source URL 

Image path and image metadata 

Discovery/private status 

Organic evidence status 

Natural-food classification or score 

Draft and publication state 

Creation and update timestamps 

Soft-delete or archival status 

8.5 Ingredient Normalization 

Ingredient search depends on canonicalization. Source text is preserved for display, while each ingredient line may reference a canonical ingredient. Aliases such as “garbanzo beans,” “chickpeas,” and “canned chickpeas” map to the same canonical entity. Initial matching is rule-based and reviewable. 

8.6 Organic and Natural-Food Modeling 

Organic status must be represented as evidence, not certainty inferred by the system. Recommended values are `verified`, `source_claimed`, `user_specified`, `unknown`, and `not_organic`. Natural-food processing levels are `whole_food`, `minimally_processed`, `processed`, `highly_processed`, and `unknown`. Filters must disclose that classifications may be source- or user-provided. 

8.7 Search Indexing 

PostgreSQL full-text search vector for title, description, cuisine, category, and normalized ingredients 

GIN index for full-text search 

B-tree indexes for time, status, ownership, source, and timestamps 

Join-table indexes for ingredient and method filters 

Trigram extension may be evaluated later for fuzzy matching 

9. Backend and API Design 

9.1 Backend Structure 

backend/app/ 
  api/            # route modules 
  models/         # SQLAlchemy models 
  schemas/        # Pydantic request/response models 
  services/       # business rules 
  repositories/   # database access patterns 
  importers/      # external-source adapters 
  security/       # auth, URL safety, rate limits 
  db/             # sessions and migrations 
  observability/  # logging and metrics hooks 
  main.py 

9.2 API Conventions 

Base path `/api/v1` 

JSON request and response bodies 

UUID resource identifiers 

Consistent error envelope 

Pagination with `page` and `page_size` initially 

UTC timestamps in ISO 8601 

Idempotency support for imports where practical 

OpenAPI documentation generated by FastAPI 

No secrets in errors or logs 

9.3 Core Endpoint Groups 

Health and metadata 

Recipes 

Ingredients and aliases 

Cooking methods 

Cuisines and countries 

Categories and dietary labels 

Personal library and collections 

Imports and import status 

Settings and preferences 

Future authentication and users 

9.4 Validation Rules 

Positive numeric quantities and times 

Bounded title and description lengths 

Allowed enumeration values 

Safe image types and sizes 

Normalized URLs 

Restricted pagination sizes 

No arbitrary SQL fragments from clients 

Sanitized rich text or plain text only 

9.5 Background Job Model 

Import requests create rows in `import_jobs` with statuses `pending`, `processing`, `review_required`, `completed`, and `failed`. A worker claims jobs transactionally, records attempts, applies timeouts, and stores safe failure summaries. Failed jobs do not leak cookies, authorization headers, internal addresses, or secrets. 

10. Frontend and User Experience Design 

10.1 Design Goals 

Clean, contemporary, uncluttered interface 

Mobile-first layouts 

Fast search and filter interaction 

Clear distinction between discovery and personal library 

Visible source attribution 

Review-first imports 

Accessible keyboard and screen-reader behavior 

Future compatibility with React Native or another native client 

10.2 Main Navigation 

Discover 

My Library 

Ingredients 

Import 

Create Recipe 

Settings 

System Status 

10.3 Discover Page 

Search bar 

Filter drawer for cuisine, origin, method, time, ingredients, exclusions, dietary labels, natural-food level, and organic preference 

Recipe card grid 

Save action 

Source and method badges 

Pagination or incremental loading 

10.4 My Library 

Saved discovery recipes 

User-created recipes 

Imported drafts and approved imports 

Favorites 

Collections 

Recently added and recently cooked views in later versions 

10.5 Recipe Detail 

Hero image and title 

Source attribution 

Prep, cook, total time, servings, and difficulty 

Cuisine and cooking methods 

Ordered ingredients 

Ordered instructions 

Dietary and food-quality classifications 

Save, edit, duplicate, fork, or remove actions 

10.6 Import Experience 

The user pastes or shares a URL, receives an immediate job identifier, and sees processing status. Successful extraction produces a draft review page highlighting uncertain ingredients, missing quantities, or ambiguous classifications. The user approves or edits before publication. 

10.7 PWA and App Evolution 

The web application becomes installable as a PWA in version 0.9. The backend remains client-agnostic so a future React Native or native iOS/Android client can consume the same API. A phone share shortcut or share-target integration submits URLs through NetBird. 

11. Import, Scraping, and Discovery Pipeline 

11.1 Source Strategy 

Pi Pantry does not promise universal scraping. Import support is adapter-based and begins with public pages containing structured Recipe JSON-LD. Public APIs are added only when terms permit the intended use. Authenticated social platforms are excluded from automated scraping unless an official, permitted integration exists. 

11.2 Processing Stages 

Validate URL syntax and scheme. 

Resolve the hostname and reject prohibited address ranges. 

Fetch with strict timeout, redirect, size, and content-type controls. 

Locate JSON-LD Recipe objects or invoke an approved source adapter. 

Normalize fields into the canonical recipe model. 

Normalize ingredients and preserve original text. 

Check duplicates using source identifiers, normalized title, and ingredient fingerprints. 

Store as a draft. 

Present uncertainties for user review. 

Approve into the discovery or private library. 

11.3 Scheduled Discovery 

Disabled by default 

User selects approved adapters 

Bounded recipes per run 

Per-source rate limits 

Duplicate checks before storage 

Source attribution required 

Failures isolated by source 

No uncontrolled bulk crawling 

11.4 Copyright and Attribution 

The system must preserve source attribution and should avoid presenting imported content as original. Open-source distribution should include importer code, not a bundled database of third-party recipe content unless licensing clearly permits redistribution. 

12. Security Architecture and Threat Model 

12.1 Security Boundaries 

NetBird controls network reachability but does not replace application authentication forever 

Caddy is the only host-facing container entry point 

API enforces validation and authorization 

Database is internal only 

Worker is the highest-risk component because it fetches untrusted content 

GitHub and CI are development supply-chain boundaries 

12.2 Key Threats and Controls 

ID / Threat 

Area 

Required Control 

SEC-001 

SSRF 

Block loopback, private, link-local, multicast, reserved, IPv6 private, and metadata ranges before connection and after redirects. 

SEC-002 

DNS rebinding 

Resolve and validate addresses at connection time; revalidate redirects and avoid trusting only the original hostname. 

SEC-003 

Stored XSS 

Sanitize imported markup; prefer plain text; configure CSP and safe rendering. 

SEC-004 

SQL injection 

Use SQLAlchemy parameterization; never interpolate client filters into raw SQL. 

SEC-005 

Malicious files 

Allowlisted image types, decoded-content verification, size limits, random names, no execution. 

SEC-006 

Authorization failure 

Central ownership checks and future role-based policies; test cross-user access. 

SEC-007 

Secret exposure 

Environment variables, `.env` ignored, safe logs, no secrets in frontend bundles. 

SEC-008 

Dependency compromise 

Pinned dependencies, automated vulnerability scans, reviewed updates, minimal packages. 

SEC-009 

Container escape 

Non-root containers, no privileged mode, dropped capabilities, patched host. 

SEC-010 

Data loss 

Automated backups, restore tests, SSD storage, documented recovery. 

SEC-011 

Abuse/rate exhaustion 

Rate limits, bounded jobs, concurrency caps, request timeouts. 

SEC-012 

Unsafe redirects 

Maximum redirect count and full destination validation for every hop. 

12.3 Prohibited Import Targets 

`localhost` and loopback 

RFC1918 private IPv4 

Link-local IPv4 and IPv6 

Unique local IPv6 

Cloud metadata endpoints 

Internal Docker service names 

The NetBird management plane 

Unsupported schemes including `file`, `ftp`, `ssh`, and `gopher` 

12.4 Authentication Roadmap 

Early versions use a controlled single-user mode on a private NetBird network. Before multi-user or public exposure, Pi Pantry must implement secure sessions or token-based authentication, password hashing using an approved algorithm, CSRF protection where applicable, account recovery policy, authorization tests, and secure cookie settings. 

13. Operations, Backup, and Observability 

13.1 Operational Commands 

Start and stop services 

Apply and inspect migrations 

Run backend and frontend tests 

Seed development data 

Create database backup 

Restore database backup 

Inspect health and logs 

Build production images 

Deploy a tagged release 

13.2 Backup Strategy 

Nightly PostgreSQL logical backup 

Periodic image-directory backup 

Retention of multiple generations 

Backup stored outside the active database volume 

Restore procedure tested before v1.0 

Documented recovery time and acceptable data-loss window 

13.3 Observability 

Structured JSON-capable logs 

Correlation or request IDs 

Health endpoints for API and database 

Import-job events and safe errors 

Container health checks 

Log rotation on the host 

Optional lightweight metrics later; avoid heavy monitoring initially 

13.4 Raspberry Pi Performance Practices 

Use 64-bit OS 

Prefer SSD over microSD for PostgreSQL 

Limit worker concurrency 

Resize imported images 

Avoid browser automation and local AI initially 

Build images on workstation or CI when possible 

Rotate logs and cap job history 

Tune PostgreSQL conservatively after measuring real use 

14. Testing and Quality Strategy 

14.1 Test Layers 

Unit tests for services, validation, normalization, and security helpers 

API tests for routes and authorization 

Database integration tests against PostgreSQL 

Frontend component tests 

End-to-end tests for critical workflows 

Container startup and health validation 

ARM64 build validation before releases 

14.2 Required Security Tests 

Private and loopback URL rejection 

Redirect-to-private-address rejection 

Oversized response rejection 

Unsupported content type rejection 

Stored XSS handling 

SQL injection resistance 

Cross-owner data access rejection when multi-user arrives 

Malicious image validation 

Rate-limit enforcement 

14.3 CI Pipeline 

Backend formatting, linting, and typing 

Backend unit and integration tests 

Frontend formatting, linting, type check, and tests 

Docker Compose configuration validation 

Container image build for AMD64 

Periodic ARM64 build or multi-architecture release build 

Dependency and container vulnerability scans 

Release artifact generation 

14.4 Quality Gates 

No known critical or high vulnerabilities accepted without documented risk decision 

All migrations reversible or recovery-documented 

Tests pass before version tagging 

Documentation updated with behavior 

No secrets committed 

Deployment tested from clean checkout 

15. Product Version Roadmap 

Version 

Milestone 

Primary Deliverables 

0.1.0 

Foundation 

React shell, FastAPI, PostgreSQL, Caddy, Compose, migrations, health/status GUI, tests, CI, docs. 

0.2.0 

Recipe Core 

Normalized schema, manual recipe CRUD, ingredients, instructions, cuisine, cooking methods, recipe detail GUI. 

0.3.0 

Search and Filtering 

Full-text search, ingredient inclusion/exclusion, cuisine, origin, methods, time, pagination. 

0.4.0 

Personal Library 

Saved recipes, favorites, collections, private ownership model, recipe duplication/forking. 

0.5.0 

Secure URL Import 

PostgreSQL job queue, worker container, JSON-LD extraction, draft review, SSRF controls. 

0.6.0 

Discovery Sources 

Approved public API adapters, scheduled bounded imports, duplicate detection, attribution. 

0.7.0 

Food Classification 

Ingredient aliases, processing levels, organic evidence, dietary and preference filtering. 

0.8.0 

Security and Reliability 

Authentication foundation, rate limits, audit logs, security headers, backup/restore, hardening. 

0.9.0 

PWA and Mobile Workflow 

PWA installation, offline favorites, phone share workflow, responsive polish. 

1.0.0 

Stable Release 

Performance validation, full documentation, clean installation, ARM64 release images, tested recovery. 

15.1 Version Dependency Rule 

Every milestone assumes the previous milestone is complete. Codex must inspect the repository, preserve earlier functionality, implement only the current milestone, run all relevant tests, and update documentation and the `VERSION` file. Later-version work must not be pulled forward unless required to correct a security defect. 

16. Repository and Development Standards 

16.1 Proposed Repository 

pi-pantry/ 
  frontend/ 
  backend/ 
  worker/                 # introduced in v0.5 
  deploy/caddy/ 
  docs/ 
    architecture/ 
    security/ 
    operations/ 
    roadmap/ 
  scripts/ 
  .github/workflows/ 
  compose.yaml 
  compose.dev.yaml 
  .env.example 
  AGENTS.md 
  README.md 
  CONTRIBUTING.md 
  LICENSE 
  VERSION 

16.2 Coding Standards 

Python 3.12, type annotations, Ruff, Mypy, Pytest 

React, TypeScript strict mode, ESLint, Vitest, accessible components 

SQLAlchemy 2.x and Alembic 

No business logic in route handlers or React presentation components 

Stable API schemas and migration discipline 

Docstrings and comments explain decisions, not obvious syntax 

Small reviewable commits and descriptive pull requests 

16.3 Codex Operating Instructions 

Read `AGENTS.md`, SDS, roadmap, and current code first 

State assumptions before major changes 

Do not silently alter architecture 

Implement one milestone at a time 

Run commands and report actual results 

Do not fabricate test success 

Summarize files changed and remaining risks 

Never commit secrets or local data 

17. Deployment and NetBird Access 

17.1 Deployment Sequence 

Install a supported 64-bit Linux operating system on the Raspberry Pi. 

Install Docker Engine and Compose plugin. 

Install and enroll NetBird on the host. 

Clone a tagged Pi Pantry release. 

Create `.env` from `.env.example` and set strong secrets. 

Attach or configure SSD-backed persistent storage. 

Start the Compose stack. 

Confirm migrations and health checks. 

Restrict host firewall access to local/NetBird paths as designed. 

Access the web entry point using the Pi NetBird address or private DNS name. 

17.2 NetBird Role 

NetBird supplies encrypted private connectivity between authorized devices and the Raspberry Pi. It does not perform recipe logic and does not replace application-layer authentication for future multi-user or public deployments. NetBird runs on the host rather than inside the Pi Pantry Compose stack. 

17.3 No-Public-Exposure Baseline 

No router port forwarding 

No public DNS required 

No cloud tunnel required 

No public database access 

No cloud compute dependency 

Outbound internet access limited to controlled imports and updates 

18. Risks, Assumptions, and Open Decisions 

18.1 Assumptions 

Primary deployment is personal or household scale 

Raspberry Pi has reliable power and network access 

An SSD is available or planned for durable PostgreSQL storage 

Users understand that organic status may be claimed rather than independently verified 

Public API availability and terms may change 

The project owner reviews Codex-generated code before deployment 

18.2 Major Risks 

External-source changes break import adapters 

Poor ingredient normalization reduces search quality 

Unbounded imports consume storage or CPU 

MicroSD failure causes database loss 

Incorrect SSRF controls expose internal services 

Open-source users assume private defaults are sufficient for public deployment 

Recipe content licensing may limit redistributable sample data 

18.3 Open Decisions 

Final product logo and visual identity 

Caddy versus Nginx final confirmation 

Session authentication design for v0.8 

Image storage format and retention 

Specific approved public APIs 

Exact natural-food scoring policy 

License for source code and documentation 

Whether release images are published to GitHub Container Registry 

Appendix A. Initial API Catalog 

Method 

Path 

Purpose 

GET 

/api/v1/health 

Service and database health 

GET 

/api/v1/meta 

Version and application metadata 

GET 

/api/v1/recipes 

Search and filter recipes 

POST 

/api/v1/recipes 

Create recipe 

GET 

/api/v1/recipes/{id} 

Recipe detail 

PUT 

/api/v1/recipes/{id} 

Replace/update recipe 

DELETE 

/api/v1/recipes/{id} 

Archive or delete recipe 

GET 

/api/v1/ingredients 

Search canonical ingredients and aliases 

GET 

/api/v1/cooking-methods 

List cooking methods 

GET 

/api/v1/cuisines 

List cuisines/origins 

GET 

/api/v1/library 

List private saved library 

POST 

/api/v1/library/{recipe_id} 

Save recipe 

DELETE 

/api/v1/library/{recipe_id} 

Remove saved recipe 

POST 

/api/v1/imports/url 

Create URL import job 

GET 

/api/v1/imports/{job_id} 

Read import status 

POST 

/api/v1/imports/{job_id}/approve 

Approve reviewed import 

Appendix B. Initial Database Entity Catalog 

users: Account identity, ownership, and future authentication attributes. 

recipes: Canonical recipe metadata and lifecycle state. 

recipe_versions: Historical or forked recipe representations. 

ingredients: Canonical ingredient vocabulary. 

ingredient_aliases: Alternate names mapped to canonical ingredients. 

recipe_ingredients: Quantity, unit, source text, order, and preparation notes. 

instructions: Ordered preparation steps. 

cuisines: Cuisine and country-of-origin vocabulary. 

cooking_methods: Oven, stovetop, grill, microwave, and other method vocabulary. 

categories: Breakfast, dinner, dessert, and user-defined grouping. 

dietary_labels: Vegetarian, vegan, gluten-free, and other labels. 

sources: Website, API, manual, and attribution metadata. 

saved_recipes: User-to-recipe private library relationship. 

collections: Named user collections. 

import_jobs: Asynchronous import state and safe errors. 

import_events: Import audit trail and processing transitions. 

audit_events: Security and administrative activity records. 

Appendix C. Definition of Done 

Code implements only the approved milestone scope 

Existing behavior remains functional 

Database migration is included and tested 

Backend and frontend tests pass 

Linting and type checks pass 

Compose configuration validates 

No secrets or local data are committed 

Security-sensitive changes include tests 

Documentation and version number are updated 

Clean installation instructions work from a new checkout 

Known limitations and failures are documented honestly 
