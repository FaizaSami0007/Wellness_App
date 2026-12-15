# Data Dictionary

**Document ID:** DOC-13-SUP-04  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Column-by-column specification for all 10 proposed SQLite tables (`9` R1 + `1` conditional R1-Gated).

> **Privacy Classification Key:** `Low` = non-sensitive app/schema metadata; `Medium` = personal routine/preferences; `High` = personal health/wellness indicator (local-only, never logged/transmitted).  
> **Lifecycle Key:** `Wipe` = deleted/reset on `FR-PRV-003` full local wipe; `Cascade` = deleted via FK cascade; `System` = retained/managed for OS reconciliation or schema version.

---

## 1. `user_preferences` (R1)

| Table | Column | Type | Required | Default | Meaning | Validation | Example | Privacy | Lifecycle |
|---|---|---|---|---|---|---|---|---|---|
| `user_preferences` | `id` | `TEXT` | Yes | `'default'` | Singleton row identifier | `id = 'default'` | `'default'` | Low | Reset on Wipe |
| `user_preferences` | `display_name` | `TEXT` | No | `NULL` | Optional local greeting name | `NULL` or `<= 60` chars | `'Amina'` | Medium | Wipe (`NULL`) |
| `user_preferences` | `onboarding_completed` | `INTEGER` | Yes | `0` | Whether onboarding finished | `0` or `1` | `1` | Low | Reset to `0` on Wipe |
| `user_preferences` | `disclaimer_accepted_at` | `TEXT` | No | `NULL` | UTC timestamp wellness disclaimer acknowledged | ISO-8601 UTC or `NULL` | `'2026-12-15T08:00:00.000Z'` | Low | Wipe (`NULL`) |
| `user_preferences` | `hydration_unit` | `TEXT` | Yes | `'ml'` | Preferred display unit for water | `'ml'` or `'oz'` | `'ml'` | Low | Reset to `'ml'` on Wipe |
| `user_preferences` | `distance_unit` | `TEXT` | Yes | `'km'` | Preferred display unit for distance | `'km'` or `'mi'` | `'km'` | Low | Reset to `'km'` on Wipe |
| `user_preferences` | `time_format` | `TEXT` | Yes | `'system'` | Preferred clock format | `'system'`, `'12h'`, `'24h'` | `'system'` | Low | Reset on Wipe |
| `user_preferences` | `theme_preference` | `TEXT` | Yes | `'light'` | Visual theme preference (`DES-OI-004`) | `'light'`, `'system'`, `'dark'` | `'light'` | Low | Reset to `'light'` on Wipe |
| `user_preferences` | `daily_step_goal` | `INTEGER` | Yes | `8000` | Current daily step target | `1000..50000` | `8000` | Medium | Reset to `8000` on Wipe |
| `user_preferences` | `daily_hydration_goal_ml` | `INTEGER` | Yes | `2000` | Current daily hydration target in ml (`VR-002`) | `500..6000` | `2000` | Medium | Reset to `2000` on Wipe |
| `user_preferences` | `quiet_hours_enabled` | `INTEGER` | Yes | `1` | Whether quiet hours suppress reminders | `0` or `1` | `1` | Low | Reset to `1` on Wipe |
| `user_preferences` | `quiet_hours_start` | `TEXT` | Yes | `'22:00'` | Quiet hours start (`HH:MM`, 24h) | 5-char `HH:MM` | `'22:00'` | Low | Reset on Wipe |
| `user_preferences` | `quiet_hours_end` | `TEXT` | Yes | `'07:00'` | Quiet hours end (`HH:MM`, 24h) | 5-char `HH:MM` | `'07:00'` | Low | Reset on Wipe |
| `user_preferences` | `reduced_motion_override` | `INTEGER` | Yes | `0` | App-level reduced motion override | `0` or `1` | `0` | Low | Reset to `0` on Wipe |
| `user_preferences` | `ppg_feature_enabled` | `INTEGER` | Yes | `0` | Gate flag for `MOD-PPG` (`PD-002`) | `0` or `1` | `0` | Low | Reset to `0` on Wipe |
| `user_preferences` | `created_at` | `TEXT` | Yes | — | UTC ISO-8601 creation timestamp | Non-null UTC string | `'2026-12-15T08:00:00.000Z'` | Low | Reset on Wipe |
| `user_preferences` | `updated_at` | `TEXT` | Yes | — | UTC ISO-8601 last update timestamp | Non-null UTC string | `'2026-12-15T08:05:00.000Z'` | Low | Reset on Wipe |

---

## 2. `daily_goal_snapshots` (R1)

| Table | Column | Type | Required | Default | Meaning | Validation | Example | Privacy | Lifecycle |
|---|---|---|---|---|---|---|---|---|---|
| `daily_goal_snapshots` | `local_date` | `TEXT` | Yes | — | Local calendar date (`YYYY-MM-DD`) | 10-char ISO date | `'2026-12-15'` | Medium | Wipe |
| `daily_goal_snapshots` | `step_goal` | `INTEGER` | Yes | — | Step goal effective for `local_date` | `1000..50000` | `8000` | Medium | Wipe |
| `daily_goal_snapshots` | `hydration_goal_ml` | `INTEGER` | Yes | — | Hydration goal (ml) effective for `local_date` | `500..6000` | `2000` | Medium | Wipe |
| `daily_goal_snapshots` | `updated_at` | `TEXT` | Yes | — | UTC ISO-8601 snapshot update time | Non-null UTC string | `'2026-12-15T09:00:00.000Z'` | Low | Wipe |

---

## 3. `water_logs` (R1)

| Table | Column | Type | Required | Default | Meaning | Validation | Example | Privacy | Lifecycle |
|---|---|---|---|---|---|---|---|---|---|
| `water_logs` | `id` | `TEXT` | Yes | — | Unique log ID (UUIDv4) | Non-empty `TEXT` | `'a1b2c3d4-...'` | Low | User delete / Wipe |
| `water_logs` | `amount_ml` | `INTEGER` | Yes | — | Canonical water intake in millilitres (`BR-011`) | `1..5000` (`VR-001`) | `250` | Medium | User delete / Wipe |
| `water_logs` | `logged_at` | `TEXT` | Yes | — | UTC ISO-8601 timestamp of intake | Non-null UTC string | `'2026-12-15T10:15:00.000Z'` | Medium | User delete / Wipe |
| `water_logs` | `local_date` | `TEXT` | Yes | — | Local calendar date when logged (`YYYY-MM-DD`) | 10-char ISO date | `'2026-12-15'` | Medium | User delete / Wipe |
| `water_logs` | `source` | `TEXT` | Yes | `'manual'` | Entry origin | `'manual'`, `'quick_add'`, `'notification'` | `'quick_add'` | Low | User delete / Wipe |
| `water_logs` | `created_at` | `TEXT` | Yes | — | UTC ISO-8601 row creation time | Non-null UTC string | `'2026-12-15T10:15:00.000Z'` | Low | User delete / Wipe |
| `water_logs` | `updated_at` | `TEXT` | Yes | — | UTC ISO-8601 row update time | Non-null UTC string | `'2026-12-15T10:15:00.000Z'` | Low | User delete / Wipe |

---

## 4. `daily_activity` (R1)

| Table | Column | Type | Required | Default | Meaning | Validation | Example | Privacy | Lifecycle |
|---|---|---|---|---|---|---|---|---|---|
| `daily_activity` | `id` | `TEXT` | Yes | — | Unique daily activity row ID (UUIDv4) | Non-empty `TEXT` | `'f9e8d7c6-...'` | Low | Wipe |
| `daily_activity` | `local_date` | `TEXT` | Yes | — | Unique local calendar date (`YYYY-MM-DD`) | `UNIQUE`, 10-char ISO date | `'2026-12-15'` | Medium | Wipe |
| `daily_activity` | `steps` | `INTEGER` | Yes | `0` | Consolidated step count for `local_date` | `>= 0` | `5420` | High | Wipe |
| `daily_activity` | `distance_m` | `REAL` | No | `NULL` | Estimated distance in metres | `NULL` or `>= 0` | `4120.5` | High | Wipe |
| `daily_activity` | `active_minutes` | `INTEGER` | No | `NULL` | Estimated active minutes | `NULL` or `>= 0` | `42` | High | Wipe |
| `daily_activity` | `source` | `TEXT` | Yes | — | Step data source | `'hardware_step_counter'`, `'manual'`, `'unavailable'` | `'hardware_step_counter'` | Low | Wipe |
| `daily_activity` | `sensor_available` | `INTEGER` | Yes | `1` | Whether hardware step sensor was available | `0` or `1` | `1` | Low | Wipe |
| `daily_activity` | `data_quality` | `TEXT` | Yes | `'normal'` | Sync/continuity quality indicator | `'normal'`, `'partial'`, `'reboot_adjusted'`, `'manual_fallback'` | `'normal'` | Low | Wipe |
| `daily_activity` | `last_synced_at` | `TEXT` | No | `NULL` | UTC ISO-8601 timestamp of last sensor sync | ISO-8601 UTC or `NULL` | `'2026-12-15T14:30:00.000Z'` | Low | Wipe |
| `daily_activity` | `created_at` | `TEXT` | Yes | — | UTC ISO-8601 creation timestamp | Non-null UTC string | `'2026-12-15T07:00:00.000Z'` | Low | Wipe |
| `daily_activity` | `updated_at` | `TEXT` | Yes | — | UTC ISO-8601 update timestamp | Non-null UTC string | `'2026-12-15T14:30:00.000Z'` | Low | Wipe |

---

## 5. `wellness_checkins` (R1)

| Table | Column | Type | Required | Default | Meaning | Validation | Example | Privacy | Lifecycle |
|---|---|---|---|---|---|---|---|---|---|
| `wellness_checkins` | `id` | `TEXT` | Yes | — | Unique check-in ID (UUIDv4) | Non-empty `TEXT` | `'c3d4e5f6-...'` | Low | User delete / Wipe |
| `wellness_checkins` | `checkin_date` | `TEXT` | Yes | — | Local calendar date (`YYYY-MM-DD`) | 10-char ISO date | `'2026-12-15'` | High | User delete / Wipe |
| `wellness_checkins` | `energy_level` | `INTEGER` | No | `NULL` | Subjective energy rating (`1`–`5`) | `NULL` or `1..5` (`VR-004`) | `4` | High | User delete / Wipe |
| `wellness_checkins` | `sleep_minutes` | `INTEGER` | No | `NULL` | Self-reported sleep duration in minutes | `NULL` or `0..1440` (`VR-003`) | `450` | High | User delete / Wipe |
| `wellness_checkins` | `symptoms_json` | `TEXT` | No | `NULL` | Optional tags JSON array (`OI-010`) | Valid JSON array or `NULL` | `NULL` | High | User delete / Wipe |
| `wellness_checkins` | `notes` | `TEXT` | No | `NULL` | Optional personal reflection note | `NULL` or `<= 500` chars (`VR-005`) | `'Felt rested after morning walk.'` | High | User delete / Wipe |
| `wellness_checkins` | `created_at` | `TEXT` | Yes | — | UTC ISO-8601 creation timestamp | Non-null UTC string | `'2026-12-15T08:10:00.000Z'` | Low | User delete / Wipe |
| `wellness_checkins` | `updated_at` | `TEXT` | Yes | — | UTC ISO-8601 update timestamp | Non-null UTC string | `'2026-12-15T08:10:00.000Z'` | Low | User delete / Wipe |

---

## 6. `reminder_rules` (R1)

| Table | Column | Type | Required | Default | Meaning | Validation | Example | Privacy | Lifecycle |
|---|---|---|---|---|---|---|---|---|---|
| `reminder_rules` | `id` | `TEXT` | Yes | — | Unique reminder rule ID | Non-empty `TEXT` | `'rem-hyd-default'` | Low | User delete / Wipe |
| `reminder_rules` | `kind` | `TEXT` | Yes | — | Reminder category | `'hydration'` or `'sedentary'` | `'hydration'` | Low | User delete / Wipe |
| `reminder_rules` | `label` | `TEXT` | Yes | — | User-visible reminder title | Non-empty `TEXT` | `'Hydration Reminder'` | Low | User delete / Wipe |
| `reminder_rules` | `enabled` | `INTEGER` | Yes | `0` | Whether reminder is active (`0` = OFF default) | `0` or `1` | `1` | Low | User delete / Wipe |
| `reminder_rules` | `interval_minutes` | `INTEGER` | Yes | — | Minutes between reminders | `15..720` | `120` | Low | User delete / Wipe |
| `reminder_rules` | `window_start` | `TEXT` | Yes | — | Active window start (`HH:MM`) | 5-char, `!= window_end` | `'09:00'` | Low | User delete / Wipe |
| `reminder_rules` | `window_end` | `TEXT` | Yes | — | Active window end (`HH:MM`) | 5-char, `!= window_start` | `'21:00'` | Low | User delete / Wipe |
| `reminder_rules` | `respect_quiet_hours` | `INTEGER` | Yes | `1` | Suppress alerts during global quiet hours | `0` or `1` | `1` | Low | User delete / Wipe |
| `reminder_rules` | `schedule_json` | `TEXT` | No | `NULL` | Reserved structured schedule metadata (R2) | JSON string or `NULL` | `NULL` | Low | User delete / Wipe |
| `reminder_rules` | `last_reconciled_at` | `TEXT` | No | `NULL` | Last OS notification queue sync timestamp | ISO-8601 UTC or `NULL` | `'2026-12-15T08:00:00.000Z'` | Low | User delete / Wipe |
| `reminder_rules` | `created_at` | `TEXT` | Yes | — | UTC ISO-8601 creation timestamp | Non-null UTC string | `'2026-12-15T08:00:00.000Z'` | Low | User delete / Wipe |
| `reminder_rules` | `updated_at` | `TEXT` | Yes | — | UTC ISO-8601 update timestamp | Non-null UTC string | `'2026-12-15T08:00:00.000Z'` | Low | User delete / Wipe |

---

## 7. `scheduled_notifications` (R1)

| Table | Column | Type | Required | Default | Meaning | Validation | Example | Privacy | Lifecycle |
|---|---|---|---|---|---|---|---|---|---|
| `scheduled_notifications` | `id` | `TEXT` | Yes | — | Internal tracking row ID | Non-empty `TEXT` | `'sn-001'` | Low | Cascade / Wipe |
| `scheduled_notifications` | `reminder_rule_id` | `TEXT` | Yes | — | Owning reminder rule FK | `REFERENCES reminder_rules(id) ON DELETE CASCADE` | `'rem-hyd-default'` | Low | Cascade / Wipe |
| `scheduled_notifications` | `os_notification_id` | `TEXT` | Yes | — | Identifier returned by `expo-notifications` | `UNIQUE`, non-empty | `'expo-notif-98231'` | Low | Cascade / Wipe |
| `scheduled_notifications` | `scheduled_for` | `TEXT` | Yes | — | Expected trigger timestamp (UTC ISO-8601) | Non-null UTC string | `'2026-12-15T11:00:00.000Z'` | Low | Cascade / Wipe |
| `scheduled_notifications` | `status` | `TEXT` | Yes | `'scheduled'` | Reconciliation state | `'scheduled'`, `'cancelled'`, `'delivered'`, `'stale'` | `'scheduled'` | Low | Cascade / Wipe |
| `scheduled_notifications` | `created_at` | `TEXT` | Yes | — | UTC ISO-8601 creation timestamp | Non-null UTC string | `'2026-12-15T09:00:00.000Z'` | Low | Cascade / Wipe |

---

## 8. `app_runtime_state` (R1)

| Table | Column | Type | Required | Default | Meaning | Validation | Example | Privacy | Lifecycle |
|---|---|---|---|---|---|---|---|---|---|
| `app_runtime_state` | `key` | `TEXT` | Yes | — | System state key | Non-empty `TEXT` | `'pending_notification_wipe'` | Low | System |
| `app_runtime_state` | `value` | `TEXT` | Yes | — | Serialized non-health system value | Non-null `TEXT` | `'0'` | Low | System |
| `app_runtime_state` | `updated_at` | `TEXT` | Yes | — | UTC ISO-8601 update timestamp | Non-null UTC string | `'2026-12-15T09:00:00.000Z'` | Low | System |

---

## 9. `schema_migrations` (R1)

| Table | Column | Type | Required | Default | Meaning | Validation | Example | Privacy | Lifecycle |
|---|---|---|---|---|---|---|---|---|---|
| `schema_migrations` | `version` | `INTEGER` | Yes | — | Integer migration version matching `PRAGMA user_version` | Positive integer | `1` | Low | System |
| `schema_migrations` | `name` | `TEXT` | Yes | — | Human-readable migration name | Non-empty `TEXT` | `'001_initial_r1_schema'` | Low | System |
| `schema_migrations` | `applied_at` | `TEXT` | Yes | — | UTC ISO-8601 timestamp applied | Non-null UTC string | `'2026-12-15T08:00:00.000Z'` | Low | System |

---

## 10. `pulse_readings` (Conditional R1-Gated — `PD-002`)

| Table | Column | Type | Required | Default | Meaning | Validation | Example | Privacy | Lifecycle |
|---|---|---|---|---|---|---|---|---|---|
| `pulse_readings` | `id` | `TEXT` | Yes | — | Unique PPG reading ID (UUIDv4) | Non-empty `TEXT` | `'ppg-001'` | Low | User delete / Wipe |
| `pulse_readings` | `bpm` | `REAL` | No | `NULL` | Estimated beats per minute (only when valid) | `NULL` or `30.0..220.0` | `72.4` | High | User delete / Wipe |
| `pulse_readings` | `measured_at` | `TEXT` | Yes | — | UTC ISO-8601 measurement timestamp | Non-null UTC string | `'2026-12-15T12:00:30.000Z'` | High | User delete / Wipe |
| `pulse_readings` | `local_date` | `TEXT` | Yes | — | Local calendar date (`YYYY-MM-DD`) | 10-char ISO date | `'2026-12-15'` | High | User delete / Wipe |
| `pulse_readings` | `session_started_at` | `TEXT` | Yes | — | UTC ISO-8601 scan start | Non-null UTC string | `'2026-12-15T12:00:00.000Z'` | Low | User delete / Wipe |
| `pulse_readings` | `session_ended_at` | `TEXT` | Yes | — | UTC ISO-8601 scan end | Non-null UTC string | `'2026-12-15T12:00:30.000Z'` | Low | User delete / Wipe |
| `pulse_readings` | `context_tag` | `TEXT` | Yes | `'resting'` | Self-selected measurement context | `'resting'`, `'post_walk'`, `'stressed'`, `'morning'`, `'other'` | `'resting'` | Medium | User delete / Wipe |
| `pulse_readings` | `signal_quality` | `TEXT` | Yes | — | Signal quality classification (`src/types/wellness.ts`) | `'good'`, `'insufficient'`, `'rejected'` | `'good'` | Low | User delete / Wipe |
| `pulse_readings` | `validation_status` | `TEXT` | Yes | `'unvalidated_estimate'` | Gate/validation state | `'unvalidated_estimate'`, `'pending_review'`, `'validated_protocol'` | `'unvalidated_estimate'` | Low | User delete / Wipe |
| `pulse_readings` | `algorithm_version` | `TEXT` | Yes | — | PPG processing algorithm identifier | Non-empty `TEXT` | `'ppg-v0.1.0-draft'` | Low | User delete / Wipe |
| `pulse_readings` | `failure_reason` | `TEXT` | No | `NULL` | Non-PII reason if rejected/insufficient | `TEXT` or `NULL` | `NULL` | Low | User delete / Wipe |
| `pulse_readings` | `user_facing_status` | `TEXT` | Yes | `'wellness_estimate'` | Non-diagnostic label key | Non-empty `TEXT` | `'wellness_estimate'` | Low | User delete / Wipe |
| `pulse_readings` | `created_at` | `TEXT` | Yes | — | UTC ISO-8601 creation timestamp | Non-null UTC string | `'2026-12-15T12:00:31.000Z'` | Low | User delete / Wipe |
