# UACRF Public Website & Remote Operator Command Desk (`uacrf-website`)

Standalone enterprise web application for **UACRF (Unified Adaptive Cloud Resilience Framework)** — maintained in its own private repository ([`fenoch4real/uacrf-unified-adaptive-cloud-resilience-framework-website`](https://github.com/fenoch4real/uacrf-unified-adaptive-cloud-resilience-framework-website)) and decoupled from the AGPL-3.0 Java control plane ([`fenoch4real/uacrf-unified-adaptive-cloud-resilience-framework`](https://github.com/fenoch4real/uacrf-unified-adaptive-cloud-resilience-framework)) for zero blast radius, SEO speed, and independent deployment.

## Features
- **Public Brand & Product Showcase (`/` · `/platform` · `/trust`):** Light Slate & Emerald executive UI showcasing **Assess · Control · Recover · Evidence**, zero-assumption governance, and multi-framework Trust Center (`SOC 2`, `ISO 27001/22301/42001`, `EU DORA`, `HIPAA`, `FedRAMP`).
- **Training, Architecture & Setup Guide (`/guide`):** Plain-English walkthroughs, system architecture landscapes, verified local/Docker (`--profile uacrf`) and Helm setup commands, plus the self-contained **Interactive Chaos Sandbox Simulator** (pure browser simulation for `Production` and `Staging` lanes; developers can launch the separate local Python Workbench on `:8490` for live UACRF `:8080` API verification).
- **2-Axis Readiness Self-Check (`/#readiness-check`):** Unweighted governance/telemetry diagnostic highlighting blind spots without fabricated ROI multipliers.
- **Multi-Intent Customer Intake (`/request`):** Captures implementation inquiries, scoped journey assessments, auditor dossier requests, and AI governance architecture reviews into persistent SQLite (`node:sqlite`), issuing a private customer tracking ticket (`UACRF-2026-XXXX`).
- **Customer Request Tracker (`/track/[code]`):** Two-way status & conversation portal where prospects view updates and reply directly.
- **Remote Operator Command Desk (`/ops`):** Session-authenticated workspace where you can remotely triage leads, adjust lifecycle statuses, send official responses back to customers, log private internal notes, and **promote qualified requests into UACRF `S14` (`POST /v1/reporting/engagements`) with one click** (in `NODE_ENV=production`, requires explicit `UACRF_S14_TENANT_ID` & `UACRF_S14_ENVIRONMENT_ID` or returns `S14_SCOPE_UNCONFIGURED`, applies request-type tier pricing or `UACRF_S14_EST_*` overrides, and reports `domainsVerified`/`verificationLayers` as `null` on `GET /api/live-status` when gateway telemetry is offline).

## Quick Start
```bash
git clone https://github.com/fenoch4real/uacrf-unified-adaptive-cloud-resilience-framework-website.git uacrf-website
cd uacrf-website
cp .env.example .env.local
npm install
npm run dev
# Public site:      http://127.0.0.1:3000
# Setup & Chaos:    http://127.0.0.1:3000/guide
# Remote Ops Desk:  http://127.0.0.1:3000/ops  (default dev passcode in .env.example: uacrf-ops-dev-2026)
```

> **Production Cutover (Pending Work Register):** Before internet-facing launch, set unique production `UACRF_SESSION_SECRET` & `UACRF_OPS_PASSWORD` and configure target `UACRF_S14_TENANT_ID` & `UACRF_S14_ENVIRONMENT_ID` (public `/track` `"demo-pin-1042"` convenience prefill has been removed and security headers are enforced via `next.config.ts`).

## Verification
```bash
npm run typecheck
npm test
npm run build
```
