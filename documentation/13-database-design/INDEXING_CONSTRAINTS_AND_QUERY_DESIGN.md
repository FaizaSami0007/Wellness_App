# Indexing, Constraints, and Query Design

**Document ID:** DOC-13-SUP-11  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Primary/foreign key strategies, index justification, expected data volume, and representative SQLite queries.

---

## 1. Key & Constraint Strategy

- **Primary Keys:** App-generated UUIDv4/ULID `TEXT` keys for multi-row user tables (`water_logs`, `daily_activity`, `wellness_checkins`, `reminder_rules`, `scheduled_notifications`, `pulse_readings`); natural `local_date` (`YYYY-MM-DD`) PK for `daily_goal_snapshots`; singleton `'default'` PK for `user_preferences`; integer `version` PK for `schema_migrations`.
- **Foreign Keys:** Enforced via `PRAGMA foreign_keys = ON;` on every connection. Used strictly where parent-child lifecycle ownership exists (`scheduled_notifications.reminder_rule_id -> reminder_rules.id ON DELETE CASCADE`).
- **Unique & Check Constraints:**
  - `daily_activity.local_date` is `UNIQUE` (1 consolidated summary per day).
  - `scheduled_notifications.os_notification_id` is `UNIQUE`.
  - Domain bounds (`VR-001`–`VR-005`, `window_start != window_end`, non-empty check-in guard) are enforced at both Domain layer and SQLite `CHECK` constraints.

---

## 2. Index Strategy & Expected Data Volume

Expected R1 single-user volume over 3 years: ~1,100 `daily_activity` rows, ~6,000–15,000 `water_logs` rows, ~1,100–2,200 `wellness_checkins` rows, <10 `reminder_rules` rows. Only targeted composite indexes matching actual read paths are created to avoid write overhead:

| Index | Table | Columns | Justification |
|---|---|---|---|
| `idx_water_logs_local_date_logged_at` | `water_logs` | `(local_date, logged_at DESC)` | Covers today's `SUM(amount_ml)` and today's chronological log list (`FR-HYD-001`, `FR-DASH-001`) |
| `idx_wellness_checkins_date_created` | `wellness_checkins` | `(checkin_date DESC, created_at DESC)` | Covers today's latest check-in and reverse-chronological History (`FR-HIS-001`) |
| `idx_reminder_rules_enabled_kind` | `reminder_rules` | `(enabled, kind)` | Fast lookup of active reminders during launch/resume reconciliation |
| `idx_scheduled_notifications_rule_status` | `scheduled_notifications` | `(reminder_rule_id, status)` | Fast lookup of pending OS IDs to cancel when editing/disabling a rule |
| `idx_pulse_readings_local_date_measured` | `pulse_readings` | `(local_date DESC, measured_at DESC)` | Covers conditional PPG history (`FR-PPG-*`) without affecting R1 tables |
| *(Implicit UNIQUE indexes)* | `daily_activity(local_date)`, `daily_goal_snapshots(local_date)` | `(local_date)` | Backing unique/PK indexes handle exact-date and date-range history scans |

---

## 3. Representative SQLite Queries (Proposed)

```sql
-- 1. Fetch Today's Dashboard Summary (Hydration + Activity + Latest Check-In + Goal Snapshot)
SELECT
  p.daily_step_goal,
  p.daily_hydration_goal_ml,
  p.hydration_unit,
  p.distance_unit,
  COALESCE(gs.step_goal, p.daily_step_goal) AS effective_step_goal,
  COALESCE(gs.hydration_goal_ml, p.daily_hydration_goal_ml) AS effective_hydration_goal_ml,
  COALESCE(da.steps, 0) AS today_steps,
  COALESCE(da.source, 'unavailable') AS step_source,
  COALESCE((SELECT SUM(w.amount_ml) FROM water_logs w WHERE w.local_date = ?1), 0) AS today_water_ml,
  (SELECT wc.energy_level FROM wellness_checkins wc WHERE wc.checkin_date = ?1 ORDER BY wc.created_at DESC LIMIT 1) AS latest_energy_level,
  (SELECT wc.sleep_minutes FROM wellness_checkins wc WHERE wc.checkin_date = ?1 ORDER BY wc.created_at DESC LIMIT 1) AS latest_sleep_minutes
FROM user_preferences p
LEFT JOIN daily_goal_snapshots gs ON gs.local_date = ?1
LEFT JOIN daily_activity da ON da.local_date = ?1
WHERE p.id = 'default';

-- 2. Fetch Daily Step History (Most Recent N Days)
SELECT local_date, steps, distance_m, active_minutes, source, data_quality
FROM daily_activity
ORDER BY local_date DESC
LIMIT ?1 OFFSET ?2;

-- 3. Calculate Daily Hydration Totals (Date Range)
SELECT local_date, SUM(amount_ml) AS total_ml, COUNT(*) AS entry_count
FROM water_logs
WHERE local_date BETWEEN ?1 AND ?2
GROUP BY local_date
ORDER BY local_date DESC;

-- 4. Fetch Wellness Check-In History
SELECT id, checkin_date, energy_level, sleep_minutes, notes, created_at
FROM wellness_checkins
ORDER BY checkin_date DESC, created_at DESC
LIMIT ?1 OFFSET ?2;

-- 5. Retrieve Active Reminders for Reconciliation
SELECT id, kind, label, interval_minutes, window_start, window_end, respect_quiet_hours, last_reconciled_at
FROM reminder_rules
WHERE enabled = 1
ORDER BY kind ASC;

-- 6. Retrieve Conditional PPG History (Only when PD-002 gate is enabled)
SELECT id, bpm, measured_at, local_date, context_tag, signal_quality, validation_status, algorithm_version
FROM pulse_readings
ORDER BY local_date DESC, measured_at DESC
LIMIT ?1 OFFSET ?2;
```
