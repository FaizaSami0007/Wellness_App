# Mobile Application Security Architecture

**Document ID:** DOC-15-SUP-05 (`DOC15-06`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Security controls mapped to `DOC-12`'s 5-layer architecture, least privilege, and build/signing boundaries.

---

## 1. Layer-by-Layer Security Boundaries (`DOC-12`)

1. **Presentation Layer (`app/`, `src/components/`):** Renders validated domain data; enforces destructive-action confirmations (`FR-PRV-003`); never executes SQL, never reads raw sensors, never logs health inputs.
2. **Application Layer (`src/features/`, services):** Checks OS permissions before native calls; coordinates `pending_notification_wipe` and temp export cleanup; catches repository errors without exposing raw SQLite internals.
3. **Domain Layer (`src/domain/`):** Enforces strict input bounds (`VR-001`–`005`, `<= 500` char notes, canonical `ml`), rejecting malformed inputs before persistence.
4. **Data Layer (`src/database/`):** Sole owner of `expo-sqlite` connection (`PRAGMA foreign_keys = ON;`), parameterized queries (preventing SQL injection), and transactional multi-table writes.
5. **Platform Integration Layer (`modules/`, `src/platform/`):** Least-privilege native adapters; `modules/ppg-camera` isolates raw `YUV_420_888` buffers in native RAM.

---

## 2. Build-Time & Release Signing Boundaries

- **Debug vs. Production:** Strip verbose debug logging in production bundles; ensure no dev-only PPG test flags ship enabled (`ppg_feature_enabled = 0`).
- **Signing Keys:** `.gitignore` already excludes `*.keystore`, `*.jks`, `*.p8`, `*.p12`, `.env`, and `.env.*`. Production Android App Bundles (`.aab`) must use Google Play App Signing with an upload key stored outside Git.
