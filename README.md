# UACRF Public Website & Remote Operator Command Desk (`uacrf-website`)

Standalone enterprise web application for **UACRF (Unified Adaptive Cloud Resilience Framework)** — decoupled from the AGPL-3.0 Java control plane for zero blast radius, SEO speed, and independent deployment.

## Features
- **Public Brand & Product Showcase (`/` · `/platform` · `/trust`):** Executive dark + ivory aesthetic showcasing **Assess · Control · Recover · Evidence**, Patents `P1`–`P7`, 4-cloud + AI workload governance, fail-closed control simulator, and multi-framework Trust Center (`SOC 2`, `ISO 27001/22301/42001`, `EU DORA`, `HIPAA`, `FedRAMP`).
- **Multi-Intent Customer Intake (`/request`):** Captures implementation inquiries, scoped journey assessments, auditor dossier requests, and AI governance architecture reviews into persistent SQLite (`node:sqlite`), issuing a private customer tracking ticket (`UACRF-2026-XXXX`).
- **Customer Request Tracker (`/track/[code]`):** Two-way status & conversation portal where prospects view updates and reply directly.
- **Remote Operator Command Desk (`/ops`):** Session-authenticated workspace where you can remotely triage leads, adjust lifecycle statuses, send official responses back to customers, log private internal notes, and **promote qualified requests into UACRF `S14` (`POST /v1/reporting/engagements`) with one click**.

## Quick Start
```bash
cp .env.example .env.local
npm install
npm run dev
# Public site:      http://localhost:3000
# Remote Ops Desk:  http://localhost:3000/ops  (default dev passcode in .env.example: uacrf-ops-dev-2026)
```

## Verification
```bash
npm run typecheck
npm test
npm run build
```
