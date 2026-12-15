# Database and Migration Test Strategy

**Document ID:** DOC-16-SUP-05 (`DOC16-06`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Cross-Reference:** `DOC-13` (`DATABASE_SCHEMA_SPECIFICATION.md`, `DATABASE_MIGRATION_AND_VERSIONING.md`).

---

## 1. Evidence Level Distinction

- **Python `sqlite3` Validation (Completed in `DOC-13`):** Isolated `:memory:` syntax/constraint/query check against SQLite `3.49.1`.
- **Expo SQLite Runtime Testing (`Not Tested` — Required in Implementation):** Automated Jest + physical Android `expo-sqlite ~16.0.0` runtime verification.

## 2. Database & Migration Test Cases (`Not Tested`)

| Test ID | Scenario | Verification Target | Status |
|---|---|---|---|
| **DB-TC-01** | Fresh Install (`v0 -> v2`) | All `10` tables + `5` indexes created; `PRAGMA foreign_keys = ON`; `PRAGMA user_version = 2`; `schema_migrations` populated | **Not Tested** |
| **DB-TC-02** | Scaffold Upgrade (`v1 -> v2`) | Seeded `v1` `src/database/schema.ts` data (`water_logs`, `daily_activity`, `wellness_checkins`, `reminder_rules`) migrates without data loss | **Not Tested** |
| **DB-TC-03** | Failed / Interrupted Migration | Throw inside migration `v2` -> `withTransactionAsync` rolls back cleanly; `user_version` stays `1`; `VAL-ERR-012` retry UI shown | **Not Tested** |
| **DB-TC-04** | Constraints & Cascades | Invalid `amount_ml`, empty `wellness_checkins`, `window_start == window_end` rejected; deleting `reminder_rules` cascades `scheduled_notifications` | **Not Tested** |
| **DB-TC-05** | Export & Wipe Integrity | Read-consistent export; full wipe resets `user_preferences` and clears all wellness tables; `PRAGMA integrity_check` returns `'ok'` | **Not Tested** |
