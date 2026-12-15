# Reminders and Notification Data Model

**Document ID:** DOC-13-SUP-09  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Related Requirements:** `FR-REM-001`–`005`, `BR-005`, `VAL-ERR-003`, `VAL-ERR-004`, `VAL-ERR-009`, `ADR-ARCH-007`.

---

## 1. Separation of SQLite Rules vs. OS Notification Queue

Android OS notifications (`expo-notifications`) are **not** SQLite rows, and SQLite transactions **cannot** participate in an atomic transaction with OS alarm/notification scheduling.

Therefore, persistence is split into two explicit layers:
1. **`reminder_rules` (User Configuration in SQLite):** Stores `kind` (`'hydration' | 'sedentary'`), `label`, `enabled` (`0` = OFF by default per `DOC-05`), `interval_minutes` (`15..720`), `window_start`, `window_end` (`window_start != window_end` per `VAL-ERR-003`), `respect_quiet_hours`, and optional `schedule_json` (reserved for R2).
2. **`scheduled_notifications` (OS Queue Tracking in SQLite):** Maps each `reminder_rule_id` (`ON DELETE CASCADE`) to the `os_notification_id` returned by `expo-notifications`, `scheduled_for`, and `status` (`'scheduled' | 'cancelled' | 'delivered' | 'stale'`).

- **Structured Fields vs. Serialized Config:** R1 uses **structured columns** (`interval_minutes`, `window_start`, `window_end`, `respect_quiet_hours`) for queryability and `CHECK` validation, keeping `schedule_json` nullable for future R2 recurrence extensions.
- **Quiet Hours (`BR-005`, `VAL-ERR-004`):** Stored in `user_preferences` (`quiet_hours_enabled`, `quiet_hours_start`, `quiet_hours_end`). Overnight wrap-around (e.g., `22:00`–`07:00`) is valid and evaluated by `ReminderSchedulerService` before calling `NotificationAdapter`.

---

## 2. Reconciliation & Failure Recovery

| Scenario | Recovery / Reconciliation Behavior |
|---|---|
| **App Restarts / Foreground Resume** | `ReminderSchedulerService` queries `Notifications.getAllScheduledNotificationsAsync()`, compares with `reminder_rules` (`enabled = 1`) and `scheduled_notifications`, cancels orphaned OS IDs, and schedules missing upcoming slots. |
| **Device Reboots** | On next app launch, missing OS notifications are detected and re-scheduled from `reminder_rules` (honestly noting Android OEM reboot/Doze limits without claiming guaranteed background delivery). |
| **OS Permission Revoked** | `reminder_rules.enabled` remains preserved in SQLite; `scheduled_notifications` rows are marked `'stale'`/`'cancelled'`, and UI shows a non-blocking permission-needed prompt with OS Settings link. |
| **Reminder Edited or Deleted** | Update/delete `reminder_rules` in SQLite (`ON DELETE CASCADE` cleans tracking rows), then cancel prior `os_notification_id`s and schedule updated ones. |
| **Scheduling Fails** | Catch OS adapter error, preserve SQLite rule, mark `last_reconciled_at` unchanged, and surface non-fatal retry guidance. |
