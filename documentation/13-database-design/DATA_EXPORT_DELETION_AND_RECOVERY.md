# Data Export, Deletion, and Recovery

**Document ID:** DOC-13-SUP-14  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Related Requirements:** `FR-PRV-001`–`003`, `OI-006`, `VAL-ERR-013`, `VAL-ERR-014`, `NFR-SEC-001.02`, `NFR-REL-002.02`.

---

## 1. User Data Export (`FR-PRV-002`)

- **Export Format Status (`OI-006`):** Exact R1 export format (`JSON`, `CSV`, or both) remains **Open (`OI-006`)**. Recommended default: **JSON** (preserves structured check-ins, units, goals, and metadata cleanly in a single file), with optional CSV later.
- **Proposed Export Payload:**
  - `export_metadata`: `schema_version`, `exported_at` (UTC), `app_version`, `non_diagnostic_notice`.
  - `user_preferences`: Units, goals, quiet hours (excluding internal runtime flags).
  - `daily_goal_snapshots`, `water_logs`, `daily_activity`, `wellness_checkins`, `reminder_rules`.
  - `pulse_readings`: Included **only** if `ppg_feature_enabled = 1` and rows exist, explicitly labeled `validation_status` / `wellness_estimate`.
- **Consistency & Empty Dataset (`VAL-ERR-013`):** Read all exported tables inside a single read-consistent query/transaction. If zero user records exist across activity, hydration, check-ins, and pulse readings, abort cleanly and inform the user (*"No records to export yet"*).
- **Temporary File Lifecycle:** Write serialized export to the app cache directory, hand off via OS Share Sheet, and **delete the temporary file** in a `finally` block after share completion or cancellation (`NFR-SEC-001.02`). Note: Once the user shares a file to an external app (e.g., email/drive), the application cannot delete that external copy.

---

## 2. Full Local Data Wipe (`FR-PRV-003`) & OS Notification Non-Atomicity

SQLite transactions **cannot** span OS-managed `expo-notifications` cancellation. Therefore, `DataWipeService` must follow this **safe 5-step sequence**:

1. **Record Wipe Intent:** Inside the SQLite wipe transaction (or immediately in `app_runtime_state`), set `pending_notification_wipe = '1'`.
2. **Atomic SQLite Wipe:** Inside a single `db.withTransactionAsync(...)`:
   - `DELETE FROM scheduled_notifications;`
   - `DELETE FROM reminder_rules;`
   - `DELETE FROM water_logs;`
   - `DELETE FROM daily_activity;`
   - `DELETE FROM wellness_checkins;`
   - `DELETE FROM daily_goal_snapshots;`
   - `DELETE FROM pulse_readings;`
   - Reset `user_preferences` row (`id = 'default'`) to factory defaults (`onboarding_completed = 0`, `ppg_feature_enabled = 0`, etc.).
   - Clear step-counter keys in `app_runtime_state` (keeping `pending_notification_wipe = '1'`).
3. **Cancel OS Notifications:** Outside the SQLite transaction, call `Notifications.cancelAllScheduledNotificationsAsync()`.
4. **Clear Wipe Flag:** If step 3 succeeds, set `pending_notification_wipe = '0'` in `app_runtime_state`.
5. **Partial Failure Recovery:**
   - If **Step 2 (SQLite wipe)** fails: SQLite rolls back; report `VAL-ERR-014` (*"Could not complete data deletion. Please try again."*) and do **not** claim deletion succeeded.
   - If **Step 3 (OS notification cancel)** fails: SQLite data is already wiped, and `pending_notification_wipe = '1'` remains set. On next app launch (before any reminder scheduling runs), `NotificationAdapter` checks `pending_notification_wipe === '1'` and retries `cancelAllScheduledNotificationsAsync()`.
6. **Database Recreation:** Resetting rows + defaults avoids closing/unlinking `wellness-companion.db` while React hooks hold open references, eliminating file-lock race conditions.
