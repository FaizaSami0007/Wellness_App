# Database Architecture

**Document ID:** DOC-13-SUP-01  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** SQLite architectural boundaries, ownership, lifecycle, and transaction model for Wellness Companion.

---

## 1. SQLite Database Responsibilities

SQLite (`expo-sqlite ~16.0.0`, database file `wellness-companion.db` per `src/database/index.ts`) is the **single persistent local source of truth** for all user-owned wellness records, preferences, and reminder rules.

SQLite is responsible for:
1. Durable offline-first storage of R1 wellness logs (`water_logs`, `daily_activity`, `wellness_checkins`), preferences (`user_preferences`), daily goal snapshots (`daily_goal_snapshots`), and reminder rules (`reminder_rules`).
2. Enforcing structural integrity (`PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`, `CHECK` constraints) at the persistence boundary.
3. Supporting fast local reads for Dashboard summaries and reverse-chronological History queries (`NFR-PERF-*`).
4. Executing atomic multi-statement writes and full local wipes inside SQLite transactions (`BEGIN` / `COMMIT` / `ROLLBACK`).

---

## 2. Boundary Within the Five-Layer Architecture (`DOC-12`)

Per `DOC-12` (`APPLICATION_LAYER_ARCHITECTURE.md` and `ARCHITECTURE_SECURITY_AND_PRIVACY_BOUNDARIES.md`):

- **Allowed to import `expo-sqlite` / execute SQL:** **Data Layer (`src/database/` / repositories)** only.
- **Presentation Layer (`app/`, `src/components/`):** Never imports `expo-sqlite` or constructs SQL. Consumes typed domain objects via Application hooks (`useHydration`, `useActivity`, `useDashboard`, etc.).
- **Application Layer (`src/features/*/hooks/`, services):** Orchestrates use cases, calls Domain validation (`VR-001`–`VR-005`), and invokes repository methods.
- **Domain Layer (`src/domain/`):** Pure TypeScript types, unit conversions (`ml` <-> `oz`), and validation rules; zero SQLite or React Native imports.
- **Platform Integration Layer (`src/platform/`, `modules/`):** Native step-sensor and camera-PPG adapters never read or write SQLite directly; they return typed results to Application services.

---

## 3. Data Classification: Persistent vs. Derived vs. Temporary vs. OS State

| Category | Examples | Storage Location | Lifecycle |
|---|---|---|---|
| **Persistent Domain Data** | `user_preferences`, `daily_goal_snapshots`, `water_logs`, `daily_activity`, `wellness_checkins`, `reminder_rules`, conditional `pulse_readings` | SQLite (`wellness-companion.db`) | Retained until user deletes entry, executes full wipe (`FR-PRV-003`), or uninstalls app |
| **Runtime Reconciliation State** | `pending_notification_wipe`, `last_step_counter_value`, `last_step_counter_at` | SQLite (`app_runtime_state`) | Updated during launch/resume reconciliation; cleared or reset as needed |
| **Derived Data** | Daily hydration total (`SUM(amount_ml)`), goal %, `oz` display values, Dashboard daily summary | Computed in SQL queries / Domain / Hooks | Never stored as redundant cached columns in R1 |
| **Temporary Runtime Data** | Raw camera frames, PPG signal buffers, unsaved form text, inline Undo timer | In-memory (native RAM / React component state) | Discarded immediately on scan completion/cancel or screen unmount |
| **Temporary Export Files** | Serialized JSON/CSV export file (`FR-PRV-002`) | App cache directory | Deleted after OS share sheet completes or cancels |
| **OS-Managed State** | Android `POST_NOTIFICATIONS` / `ACTIVITY_RECOGNITION` permissions, scheduled OS alarm/notification queue | Android OS / `expo-notifications` | Queried via adapters and reconciled with `reminder_rules` / `scheduled_notifications` |

---

## 4. Database Ownership, Local-Only & Offline-First Model

- **Local Ownership:** 100% on-device storage. No mandatory backend, no cloud sync, no user account in R1 (`PD-001`).
- **Offline-First Behavior:** Every R1 CRUD path, Dashboard aggregation, History query, and export/wipe operation executes locally with zero network dependency (`100%` offline parity).
- **Existing Scaffold Note:** `src/database/index.ts` currently opens `wellness-companion.db`, enables `PRAGMA foreign_keys = ON;`, runs `initialSchema`, and sets `PRAGMA user_version = 1`. In production implementation, this initialization will be expanded to run versioned migrations (see [`DATABASE_MIGRATION_AND_VERSIONING.md`](./DATABASE_MIGRATION_AND_VERSIONING.md)) without altering `src/database/index.ts` during `DOC-13`.

---

## 5. Connection, Transaction & Integrity Management

- **Singleton Connection:** One shared `SQLiteDatabase` promise initialized at app startup (`initializeDatabase()`), preventing concurrent open/lock races.
- **Foreign Keys:** `PRAGMA foreign_keys = ON;` must be executed on every database open, because SQLite disables foreign-key enforcement by default per connection.
- **Write-Ahead Logging (Proposed):** `PRAGMA journal_mode = WAL;` is recommended for better read/write concurrency and crash resilience on Android, subject to `expo-sqlite ~16.0.0` verification during implementation.
- **Transaction Boundaries:**
  - Single-row inserts (`water_logs`, `wellness_checkins`) use implicit or explicit short transactions.
  - Multi-table operations (migrations, `daily_activity` + `app_runtime_state` sensor sync, `user_preferences` + `daily_goal_snapshots` update, full local data wipe) **must** execute inside `db.withTransactionAsync(...)` (or `BEGIN IMMEDIATE ... COMMIT` / `ROLLBACK`).
- **Error Handling (`VAL-ERR-012`):** Repositories catch SQLite errors, log only non-sensitive error codes (`NFR-SEC-002.01`), and surface typed persistence errors to Application services so the UI can show a safe Retry state without crashing.
