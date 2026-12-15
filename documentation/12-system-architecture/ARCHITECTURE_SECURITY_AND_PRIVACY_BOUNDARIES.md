# Architecture Security and Privacy Boundaries

**Document ID:** DOC-12-SUP-11  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define module-level data access boundaries, camera-frame isolation, and safe full-deletion coordination.  
**References:** `SECURITY.md`, `PRIVACY_NOTES.md`, `DOC-04`, `DOC-06`, `RISK_REGISTER.md` (`RSK-004`).

---

## 1. Data Access & Module Boundaries
- **SQLite Ownership:** Only repositories in `src/database/` execute SQL; UI screens and native modules never read/write SQLite directly.
- **Camera Frame Isolation:** Only `modules/ppg-camera` accesses raw camera buffers **in-memory**; Application/Data layers receive only derived quality status and estimated BPM (`NFR-PRV-002.01`).
- **Logging & Diagnostics:** Error handlers log non-sensitive module/error codes only—zero health metrics, notes, or raw frames (`NFR-SEC-002.01`). Zero remote analytics/crash SDKs without privacy approval (`NFR-PRV-002.02`).
- **Export Boundary (`FR-PRV-002`):** `DataExportService` serializes local records to a temporary file, invokes OS share sheet, and deletes the temporary file on completion or cancellation (`NFR-SEC-001.02`).

## 2. Full Data Deletion Coordination (`FR-PRV-003`) — Non-Atomicity Note
- **Critical Boundary:** SQLite transaction atomicity **does not** span OS-managed `expo-notifications` cancellation.
- **Reconciliation & Recovery Strategy:**
  1. Execute SQLite multi-table wipe inside a single SQLite transaction (`NFR-REL-002.02`).
  2. Call `Notifications.cancelAllScheduledNotificationsAsync()`.
  3. If step 2 fails, mark a local `pending_notification_wipe` flag and cancel all scheduled notifications on next launch before any scheduling runs; surface retry if step 1 fails (`VAL-ERR-014`).
- **Open Security Decisions:** SQLite encryption-at-rest, OS keychain key lifecycle, and Android `allowBackup` policy remain open in `OI-005` (`DOC-13`/`DOC-15`).
