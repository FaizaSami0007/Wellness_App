# Database Schema Specification (Proposed SQLite DDL)

**Document ID:** DOC-13-SUP-03  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Important Note:** All SQL DDL below is **PROPOSED, NOT EXECUTED** in the application codebase. It uses standard SQLite types (`TEXT`, `INTEGER`, `REAL`) compatible with `expo-sqlite ~16.0.0`.

---

## 1. Compatibility & Existing Scaffold Alignment

- **Current `src/database/schema.ts`:** Contains `water_logs`, `wellness_checkins`, `pulse_readings`, `daily_activity`, and `reminder_rules` at `DATABASE_SCHEMA_VERSION = 1`.
- **Proposed Target Schema:** Expands those 5 conceptual tables with required constraints (`local_date`, `VR-001`–`VR-005` `CHECK`s, `UNIQUE` on `daily_activity.local_date`) and adds `user_preferences`, `daily_goal_snapshots`, `scheduled_notifications`, `app_runtime_state`, and `schema_migrations`.
- **SQLite Feature Verification:** Uses only core SQLite features (`INTEGER`, `REAL`, `TEXT`, `PRIMARY KEY`, `FOREIGN KEY ... ON DELETE CASCADE`, `UNIQUE`, `CHECK`, `CREATE INDEX`). No PostgreSQL syntax (`ENUM`, `SERIAL`, `UUID`, `JSONB`) is used.

---

## 2. Proposed SQLite DDL — Release 1 Core Tables

```sql
-- Prerequisite on every connection:
PRAGMA foreign_keys = ON;

-- 1. Local User Profile & Preferences (R1)
CREATE TABLE IF NOT EXISTS user_preferences (
  id TEXT PRIMARY KEY NOT NULL CHECK (id = 'default'),
  display_name TEXT CHECK (display_name IS NULL OR length(display_name) <= 60),
  onboarding_completed INTEGER NOT NULL DEFAULT 0 CHECK (onboarding_completed IN (0, 1)),
  disclaimer_accepted_at TEXT,
  hydration_unit TEXT NOT NULL DEFAULT 'ml' CHECK (hydration_unit IN ('ml', 'oz')),
  distance_unit TEXT NOT NULL DEFAULT 'km' CHECK (distance_unit IN ('km', 'mi')),
  time_format TEXT NOT NULL DEFAULT 'system' CHECK (time_format IN ('system', '12h', '24h')),
  theme_preference TEXT NOT NULL DEFAULT 'light' CHECK (theme_preference IN ('light', 'system', 'dark')),
  daily_step_goal INTEGER NOT NULL DEFAULT 8000 CHECK (daily_step_goal BETWEEN 1000 AND 50000),
  daily_hydration_goal_ml INTEGER NOT NULL DEFAULT 2000 CHECK (daily_hydration_goal_ml BETWEEN 500 AND 6000),
  quiet_hours_enabled INTEGER NOT NULL DEFAULT 1 CHECK (quiet_hours_enabled IN (0, 1)),
  quiet_hours_start TEXT NOT NULL DEFAULT '22:00' CHECK (length(quiet_hours_start) = 5),
  quiet_hours_end TEXT NOT NULL DEFAULT '07:00' CHECK (length(quiet_hours_end) = 5),
  reduced_motion_override INTEGER NOT NULL DEFAULT 0 CHECK (reduced_motion_override IN (0, 1)),
  ppg_feature_enabled INTEGER NOT NULL DEFAULT 0 CHECK (ppg_feature_enabled IN (0, 1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- 2. Daily Goal Snapshots (R1 — Preserves Historical Goal Meaning)
CREATE TABLE IF NOT EXISTS daily_goal_snapshots (
  local_date TEXT PRIMARY KEY NOT NULL CHECK (length(local_date) = 10),
  step_goal INTEGER NOT NULL CHECK (step_goal BETWEEN 1000 AND 50000),
  hydration_goal_ml INTEGER NOT NULL CHECK (hydration_goal_ml BETWEEN 500 AND 6000),
  updated_at TEXT NOT NULL
);

-- 3. Hydration Logs (R1)
CREATE TABLE IF NOT EXISTS water_logs (
  id TEXT PRIMARY KEY NOT NULL,
  amount_ml INTEGER NOT NULL CHECK (amount_ml > 0 AND amount_ml <= 5000),
  logged_at TEXT NOT NULL,
  local_date TEXT NOT NULL CHECK (length(local_date) = 10),
  source TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'quick_add', 'notification')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_water_logs_local_date_logged_at
  ON water_logs (local_date, logged_at DESC);

-- 4. Daily Activity & Steps (R1)
CREATE TABLE IF NOT EXISTS daily_activity (
  id TEXT PRIMARY KEY NOT NULL,
  local_date TEXT NOT NULL UNIQUE CHECK (length(local_date) = 10),
  steps INTEGER NOT NULL DEFAULT 0 CHECK (steps >= 0),
  distance_m REAL CHECK (distance_m IS NULL OR distance_m >= 0),
  active_minutes INTEGER CHECK (active_minutes IS NULL OR active_minutes >= 0),
  source TEXT NOT NULL CHECK (source IN ('hardware_step_counter', 'manual', 'unavailable')),
  sensor_available INTEGER NOT NULL DEFAULT 1 CHECK (sensor_available IN (0, 1)),
  data_quality TEXT NOT NULL DEFAULT 'normal' CHECK (data_quality IN ('normal', 'partial', 'reboot_adjusted', 'manual_fallback')),
  last_synced_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- 5. Wellness Check-Ins, Sleep & Energy (R1)
CREATE TABLE IF NOT EXISTS wellness_checkins (
  id TEXT PRIMARY KEY NOT NULL,
  checkin_date TEXT NOT NULL CHECK (length(checkin_date) = 10),
  energy_level INTEGER CHECK (energy_level IS NULL OR energy_level BETWEEN 1 AND 5),
  sleep_minutes INTEGER CHECK (sleep_minutes IS NULL OR (sleep_minutes >= 0 AND sleep_minutes <= 1440)),
  symptoms_json TEXT,
  notes TEXT CHECK (notes IS NULL OR length(notes) <= 500),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (
    energy_level IS NOT NULL
    OR sleep_minutes IS NOT NULL
    OR (notes IS NOT NULL AND length(trim(notes)) > 0)
  )
);

CREATE INDEX IF NOT EXISTS idx_wellness_checkins_date_created
  ON wellness_checkins (checkin_date DESC, created_at DESC);

-- 6. Reminder Rules (R1)
CREATE TABLE IF NOT EXISTS reminder_rules (
  id TEXT PRIMARY KEY NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('hydration', 'sedentary')),
  label TEXT NOT NULL,
  enabled INTEGER NOT NULL DEFAULT 0 CHECK (enabled IN (0, 1)),
  interval_minutes INTEGER NOT NULL CHECK (interval_minutes BETWEEN 15 AND 720),
  window_start TEXT NOT NULL CHECK (length(window_start) = 5),
  window_end TEXT NOT NULL CHECK (length(window_end) = 5),
  respect_quiet_hours INTEGER NOT NULL DEFAULT 1 CHECK (respect_quiet_hours IN (0, 1)),
  schedule_json TEXT,
  last_reconciled_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK (window_start != window_end)
);

CREATE INDEX IF NOT EXISTS idx_reminder_rules_enabled_kind
  ON reminder_rules (enabled, kind);

-- 7. OS Scheduled Notifications Reconciliation (R1)
CREATE TABLE IF NOT EXISTS scheduled_notifications (
  id TEXT PRIMARY KEY NOT NULL,
  reminder_rule_id TEXT NOT NULL REFERENCES reminder_rules(id) ON DELETE CASCADE,
  os_notification_id TEXT NOT NULL UNIQUE,
  scheduled_for TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'cancelled', 'delivered', 'stale')),
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_scheduled_notifications_rule_status
  ON scheduled_notifications (reminder_rule_id, status);

-- 8. Runtime Reconciliation State (R1)
CREATE TABLE IF NOT EXISTS app_runtime_state (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- 9. Schema Migrations Audit Log (R1)
CREATE TABLE IF NOT EXISTS schema_migrations (
  version INTEGER PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  applied_at TEXT NOT NULL
);
```

---

## 3. Proposed SQLite DDL — Conditional R1-Gated Table (`PD-002`)

```sql
-- 10. Camera PPG Pulse Readings (Conditional R1-Gated — Isolated from Core R1)
CREATE TABLE IF NOT EXISTS pulse_readings (
  id TEXT PRIMARY KEY NOT NULL,
  bpm REAL CHECK (bpm IS NULL OR (bpm >= 30 AND bpm <= 220)),
  measured_at TEXT NOT NULL,
  local_date TEXT NOT NULL CHECK (length(local_date) = 10),
  session_started_at TEXT NOT NULL,
  session_ended_at TEXT NOT NULL,
  context_tag TEXT NOT NULL DEFAULT 'resting' CHECK (context_tag IN ('resting', 'post_walk', 'stressed', 'morning', 'other')),
  signal_quality TEXT NOT NULL CHECK (signal_quality IN ('good', 'insufficient', 'rejected')),
  validation_status TEXT NOT NULL DEFAULT 'unvalidated_estimate' CHECK (validation_status IN ('unvalidated_estimate', 'pending_review', 'validated_protocol')),
  algorithm_version TEXT NOT NULL,
  failure_reason TEXT,
  user_facing_status TEXT NOT NULL DEFAULT 'wellness_estimate',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_pulse_readings_local_date_measured
  ON pulse_readings (local_date DESC, measured_at DESC);
```

---

## 4. Table Creation Order

1. `user_preferences`, `daily_goal_snapshots`, `water_logs`, `daily_activity`, `wellness_checkins`, `reminder_rules`, `app_runtime_state`, `schema_migrations` (no FK dependencies).
2. `scheduled_notifications` (depends on `reminder_rules`).
3. `pulse_readings` (conditional, isolated; no FK dependencies).
