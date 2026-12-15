# Database Validation, Traceability, and Open Issues

**Document ID:** DOC-13-SUP-15  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Requirements traceability (`DOC-04`–`DOC-12` -> `DOC-13`), proposed database ADRs, validation checklist, and open issues (`DB-OI-001`–`006`).

---

## 1. Requirements Traceability Matrix (`DOC-04`–`DOC-12` -> `DOC-13`)

| Source IDs | Requirement / Workflow / Module | Proposed `DOC-13` Tables & Mechanisms | Release | Coverage |
|---|---|---|---|---|
| `FR-ONB-001`–`004`, `MOD-ONB` | Onboarding completion, disclaimer, initial goals/units | `user_preferences`, `daily_goal_snapshots` | R1 | Covered |
| `FR-DASH-001`–`003`, `MOD-DASH` | Aggregated daily dashboard & quick-add | Joined summary query over `user_preferences`, `daily_goal_snapshots`, `daily_activity`, `water_logs`, `wellness_checkins` | R1 | Covered |
| `FR-ACT-001`–`005`, `MOD-ACT` | Offline steps, reboot-safe delta, sensor fallback | `daily_activity`, `app_runtime_state` (`last_step_counter_*`) | R1 | **Partial** (`OI-003`, `ARCH-OI-004`) |
| `FR-HYD-001`–`005`, `VR-001`–`002`, `MOD-HYD` | Water logging, `ml`/`oz` (`BR-011`), dynamic daily total | `water_logs`, `daily_goal_snapshots`, `idx_water_logs_local_date_logged_at` | R1 | Covered |
| `FR-REM-001`–`005`, `BR-005`, `MOD-REM` | Reminder rules, quiet hours, OS queue reconciliation | `reminder_rules`, `scheduled_notifications` (`ON DELETE CASCADE`) | R1 | Covered |
| `FR-WEL-001`–`003`, `FR-SLP-001`–`002`, `VR-003`–`005`, `MOD-WEL`, `MOD-SLP` | Energy (`1`–`5`), sleep (`0`–`1440` min), notes (`<= 500` chars) | `wellness_checkins`, `idx_wellness_checkins_date_created` | R1 | **Partial** (`OI-010` symptoms scope) |
| `FR-HIS-001`–`003`, `MOD-HIS` | Reverse-chronological daily history | Indexed queries on `daily_activity`, `water_logs`, `wellness_checkins`, `daily_goal_snapshots` | R1 | Covered |
| `FR-PRV-001`–`003`, `NFR-SEC-001`–`002`, `MOD-PRV` | Local-only storage, export, full wipe + OS cancel | All R1 tables + `app_runtime_state` (`pending_notification_wipe`) | R1 | **Partial** (`OI-005`, `OI-006`) |
| `FR-SET-001`–`003`, `MOD-SET` | Units, theme, reduced motion, preferences | `user_preferences` | R1 | **Partial** (`DES-OI-004` dark mode) |
| `FR-PPG-001`–`005`, `MOD-PPG` | Isolated conditional PPG pulse estimation | `pulse_readings` (zero R1 FKs; `ppg_feature_enabled = 0`) | **R1-Gated** | **Gated** (`PD-002`, `OI-007`) |
| `NFR-MNT-002`, `NFR-REL-002` | Schema versioning, migrations, transaction integrity | `PRAGMA user_version`, `schema_migrations`, `withTransactionAsync` | R1 | Covered |

---

## 2. Proposed Database ADRs (`ADR-DB-001` – `006`)

| ADR ID | Decision | Status |
|---|---|---|
| `ADR-DB-001` | Single-row `user_preferences` (`id = 'default'`) instead of multi-user `users` table | **Proposed** |
| `ADR-DB-002` | Dynamic `SUM(amount_ml)` for daily hydration instead of cached daily totals | **Proposed** |
| `ADR-DB-003` | Dual timestamp strategy: UTC ISO-8601 instants + explicit `local_date` (`YYYY-MM-DD`) | **Proposed** |
| `ADR-DB-004` | `daily_goal_snapshots` per `local_date` to preserve historical goal meaning | **Proposed** |
| `ADR-DB-005` | Separate `scheduled_notifications` table (`ON DELETE CASCADE`) + `pending_notification_wipe` flag for OS reconciliation | **Proposed** |
| `ADR-DB-006` | Strict zero-FK isolation of `pulse_readings` and zero raw frame persistence (`PD-002`) | **Proposed** |

---

## 3. Open Issues & Unresolved Dependencies

| Issue ID | Description | Dependency | Status |
|---|---|---|---|
| **DB-OI-001** (`OI-005`, `ARCH-OI-006`) | SQLite encryption-at-rest (e.g., SQLCipher vs. OS-level file protection) & Android `allowBackup` policy | `DOC-15` (Security & Privacy) | **Open** |
| **DB-OI-002** (`OI-006`) | Exact R1 export format (`JSON`, `CSV`, or both) | Product & Engineering | **Open** |
| **DB-OI-003** (`OI-010`) | Whether `wellness_checkins.symptoms_json` is surfaced in R1 UI or deferred | Product Owner | **Open** |
| **DB-OI-004** | Formal approval of indefinite local history retention vs. optional auto-pruning | Product Owner | **Open** |
| **DB-OI-005** (`PD-002`, `OI-007`) | PPG validation gate & whether rejected/diagnostic rows are ever saved outside validation studies | `DOC-14`, Product Owner | **Pending** |
| **DB-OI-006** | Migration path (`v1` scaffold in `src/database/schema.ts` -> `v2` production R1 schema) when implementation begins | Phase 5 Implementation | **Open** |

---

## 4. Validation Checklist & Test Requirements

- **Isolated SQL Validation:** Verify all 10 `CREATE TABLE` statements, 5 `CREATE INDEX` statements, `PRAGMA foreign_keys = ON`, `CHECK` constraint rejections, `UNIQUE` constraints, `ON DELETE CASCADE`, and all 6 representative queries in an isolated in-memory SQLite database.
- **Implementation-Phase Tests (Future):** Migration tests (`v0 -> v2` fresh and `v1 -> v2` upgrade), `DataExportService` round-trip test, and `DataWipeService` partial-failure recovery test.
