# DOC-13 — Database Design & Data Dictionary

| Field | Value |
|---|---|
| **Document ID** | `DOC-13` |
| **Version** | `0.1.0` |
| **Status** | `Draft` |
| **Date** | `2026-12-15` |
| **Product** | Wellness Companion *(working name; final branding pending `PD-006`)* |
| **Phase** | Phase 4.2 — Database Design & Data Dictionary |
| **Database Engine** | SQLite (`expo-sqlite ~16.0.0`, local file `wellness-companion.db`) |
| **Core Stack Baseline** | React Native `0.81.5`, Expo SDK `54`, TypeScript `~5.9.2` (`strict: true`) |

---

## 1. Purpose, Scope & Design Objectives

This specification defines the **Database Design and Data Dictionary (`DOC-13`)** for **Wellness Companion**. It translates the `DOC-12` system architecture and `DOC-04`–`DOC-11` requirements into a concrete, normalized, offline-first SQLite persistence design.

- **Objectives:** Local data ownership with zero mandatory account or backend; strict separation of persistent domain records, derived calculations, in-memory sensor/PPG buffers, and OS-managed notification state; historical goal integrity; safe forward-only migrations; and auditable privacy/export/wipe boundaries.
- **Documentation-Only Scope:** No application code (`src/database/index.ts`, `src/database/schema.ts`, `src/types/wellness.ts`), dependencies, or Expo SDK `54` baseline are modified in this phase. All SQL DDL is **proposed, not executed** in the app.

---

## 2. Relationship with `DOC-12` & Existing Scaffold

- **Layer Boundary (`DOC-12`):** Only repositories in `src/database/` may import `expo-sqlite` or execute SQL. Presentation, Domain, and native modules (`modules/step-sensors`, `modules/ppg-camera`) never access SQLite directly.
- **Existing Scaffold (`src/database/schema.ts` & `index.ts`):** Currently opens `wellness-companion.db`, enables `PRAGMA foreign_keys = ON;`, sets `PRAGMA user_version = 1`, and defines 5 conceptual tables (`water_logs`, `wellness_checkins`, `pulse_readings`, `daily_activity`, `reminder_rules`). `DOC-13` expands these into a 10-table production-oriented design (`9` R1 + `1` conditional R1-Gated).

---

## 3. Release Scope Summary

- **Release 1 Core Tables (`9` tables):** `user_preferences`, `daily_goal_snapshots`, `water_logs`, `daily_activity`, `wellness_checkins`, `reminder_rules`, `scheduled_notifications`, `app_runtime_state`, `schema_migrations`.
- **Conditional R1-Gated (`1` table — `PD-002`):** `pulse_readings` (isolated with zero foreign keys to/from R1 tables; disabled by default via `ppg_feature_enabled = 0`).
- **Deferred Release 2 / Release 3 Scope (Not Implemented in R1 Schema):**
  - **R2:** Medication/vitamin reminder schedules (`reminder_rules.kind` + `schedule_json`), eye-strain routines, breathing session logs, PDF report metadata, encrypted backup/restore.
  - **R3:** Health Connect / Apple Health sync state, optional encrypted cloud sync tombstones/cursors, localization preferences.

---

## 4. Document Index (16 Deliverables — All `Draft`)

| # | File | Focus |
|---|---|---|
| 1 | [`README.md`](./README.md) | Master overview, scope, 15 architectural Q&A, governance |
| 2 | [`DATABASE_ARCHITECTURE.md`](./DATABASE_ARCHITECTURE.md) | SQLite boundary in 5-layer architecture, lifecycle, transactions |
| 3 | [`ENTITY_RELATIONSHIP_MODEL.md`](./ENTITY_RELATIONSHIP_MODEL.md) | Logical entities, cardinality, referential integrity, Mermaid ER diagram |
| 4 | [`DATABASE_SCHEMA_SPECIFICATION.md`](./DATABASE_SCHEMA_SPECIFICATION.md) | Complete proposed SQLite DDL, constraints, indexes, creation order |
| 5 | [`DATA_DICTIONARY.md`](./DATA_DICTIONARY.md) | Column-by-column specification across all 10 tables |
| 6 | [`USER_AND_PREFERENCE_DATA_MODEL.md`](./USER_AND_PREFERENCE_DATA_MODEL.md) | Single-row local profile, units, goals, historical snapshots |
| 7 | [`ACTIVITY_AND_STEP_DATA_MODEL.md`](./ACTIVITY_AND_STEP_DATA_MODEL.md) | Consolidated daily steps, reboot-safe delta, sensor fallback |
| 8 | [`HYDRATION_DATA_MODEL.md`](./HYDRATION_DATA_MODEL.md) | `water_logs`, canonical `ml` storage (`BR-011`), dynamic `SUM` totals |
| 9 | [`WELLNESS_SLEEP_AND_CHECKIN_DATA_MODEL.md`](./WELLNESS_SLEEP_AND_CHECKIN_DATA_MODEL.md) | Energy (`1`–`5`), sleep (`0`–`1440` min), notes (`<= 500` chars), multi-entry/day |
| 10 | [`REMINDERS_AND_NOTIFICATION_DATA_MODEL.md`](./REMINDERS_AND_NOTIFICATION_DATA_MODEL.md) | SQLite rules vs. OS notification queue reconciliation |
| 11 | [`HEART_RATE_AND_PPG_DATA_MODEL.md`](./HEART_RATE_AND_PPG_DATA_MODEL.md) | Isolated conditional PPG metadata vs. zero frame persistence |
| 12 | [`INDEXING_CONSTRAINTS_AND_QUERY_DESIGN.md`](./INDEXING_CONSTRAINTS_AND_QUERY_DESIGN.md) | Keys, 5 explicit indexes, data volume, 6 representative SQL queries |
| 13 | [`DATE_TIME_TIMEZONE_AND_DATA_RETENTION.md`](./DATE_TIME_TIMEZONE_AND_DATA_RETENTION.md) | UTC instants + `local_date`, DST/travel safety, proposed retention |
| 14 | [`DATABASE_MIGRATION_AND_VERSIONING.md`](./DATABASE_MIGRATION_AND_VERSIONING.md) | `PRAGMA user_version` + `schema_migrations`, forward-only transactions |
| 15 | [`DATA_EXPORT_DELETION_AND_RECOVERY.md`](./DATA_EXPORT_DELETION_AND_RECOVERY.md) | Export payload/cleanup (`FR-PRV-002`) & safe wipe sequence (`FR-PRV-003`) |
| 16 | [`DATABASE_VALIDATION_TRACEABILITY_AND_OPEN_ISSUES.md`](./DATABASE_VALIDATION_TRACEABILITY_AND_OPEN_ISSUES.md) | Traceability matrix, `ADR-DB-001`–`006`, checklist, `DB-OI-001`–`006` |

---

## 5. Answers to Key Architectural Questions

| # | Question | Recommended Approach & Reasoning | Trade-Offs & Dependencies | Status |
|---|---|---|---|---|
| 1 | Single-row profile or multiple user records? | Single-row `user_preferences` (`id = 'default'`). No accounts in R1 (`PD-001`). | R3 multi-profile would require migration; simplest R1 model. | **Proposed** (`ADR-DB-001`) |
| 2 | Daily step totals stored directly or calculated? | Stored as 1 consolidated row/day in `daily_activity` (`UNIQUE(local_date)`), updated via reboot-safe delta. | Avoids high-frequency sensor row bloat; relies on `app_runtime_state`. | **Proposed** (`ARCH-OI-004`) |
| 3 | Hydration daily totals calculated from entries? | Dynamically calculated via `SUM(amount_ml)` on `water_logs`. | Avoids sync drift on edit/undo/delete; tiny per-day row count. | **Proposed** (`ADR-DB-002`) |
| 4 | Multiple wellness check-ins on one date? | Allowed (`checkin_date` non-unique), ordered `(checkin_date DESC, created_at DESC)`. | Supports separate morning sleep & afternoon energy logs. | **Proposed** |
| 5 | Reminder schedules: structured fields or JSON? | Structured columns for R1 (`interval_minutes`, `window_start`, `window_end`, `respect_quiet_hours`) + nullable `schedule_json` for R2. | Enables SQL `CHECK` constraints while preserving R2 extensibility. | **Proposed** |
| 6 | Associating OS notification IDs with reminders? | Dedicated `scheduled_notifications` table (`FK ON DELETE CASCADE`). | Cleanly tracks `1..N` OS IDs per rule for cancellation/reconciliation. | **Proposed** (`ADR-DB-005`) |
| 7 | Keeping local dates consistent during travel? | Store UTC ISO-8601 instants **and** explicit `local_date` (`YYYY-MM-DD`) at log time. | Prevents past logs from shifting days when timezone changes. | **Proposed** (`ADR-DB-003`) |
| 8 | Preserving historical goals? | Upsert `daily_goal_snapshots` per `local_date`. | Past days retain the goal active on that day (`User` & `Hydration` models). | **Proposed** (`ADR-DB-004`) |
| 9 | Separate table for PPG measurement results? | Yes: isolated `pulse_readings` with zero FKs to R1 tables. | Keeps R1 core decoupled from `PD-002` validation gate. | **Pending Approval** (`PD-002`, `ADR-DB-006`) |
| 10 | Ever persist raw PPG signal/camera data? | **Never.** Raw frames and signal buffers stay strictly in native RAM. | Maximizes privacy and storage safety; zero raw replay outside lab tests. | **Proposed** (`NFR-PRV-002.01`) |
| 11 | Coordinating full data wipe with notification cancel? | Atomic SQLite wipe + `pending_notification_wipe` flag in `app_runtime_state`, then `cancelAllScheduledNotificationsAsync()`. | Handles OS/SQLite non-atomicity safely on partial failure. | **Proposed** (`FR-PRV-003`) |
| 12 | What data is included in a user export? | Preferences, snapshots, `daily_activity`, `water_logs`, `wellness_checkins`, `reminder_rules`, and gated `pulse_readings` (if enabled). | Exact format (`JSON` vs. `CSV`) remains open (`OI-006` / `DB-OI-002`). | **Pending Approval** (`OI-006`) |
| 13 | How do migrations recover from failed upgrade? | Run each versioned migration inside `db.withTransactionAsync(...)`; rollback leaves `PRAGMA user_version` intact and surfaces safe Retry UI. | Forward-only; no silent downgrade. | **Proposed** |
| 14 | Which indexes are necessary? | 5 targeted composite/status indexes (`water_logs`, `wellness_checkins`, `reminder_rules`, `scheduled_notifications`, `pulse_readings`) + PK/UNIQUE indexes. | Covers Dashboard, History, and Reconciliation without excess write cost. | **Proposed** |
| 15 | Which DB decisions remain blocked? | SQLite encryption & `allowBackup` (`OI-005`), export format (`OI-006`), PPG gate (`PD-002`), symptoms R1 scope (`OI-010`), retention policy (`DB-OI-004`). | Documented in `DB-OI-001`–`006`; zero silent approvals. | **Blocked / Open** |

---

## 6. Governance, Pending Decisions & Completion Status

- **Preserved Pending Decisions:** `PD-001`, `PD-002`, `PD-006`, plus `OI-003`–`010`, `ARCH-OI-001`–`008`, and `DB-OI-001`–`006` remain unresolved.
- **Status:** All 16 `DOC-13` deliverables are in **`Draft`** status pending Product Owner & Engineering Lead review.
- **Next Recommended Phase:** **Phase 4.3 — `DOC-14`: Sensor Processing & Health Algorithms** *(do not begin until authorized)*.
