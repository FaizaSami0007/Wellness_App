# Data Classification and Inventory

**Document ID:** DOC-15-SUP-02 (`DOC15-03`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Cross-Reference:** Matches `DOC-13` (`DATA_DICTIONARY.md`) 1:1.

---

## 1. Complete Data Inventory

| Category | Elements (`DOC-13` Source) | Purpose | Storage | Sensitivity | Access Boundary | Retention | Export / Deletion | Optional? | Release |
|---|---|---|---|---|---|---|---|---|---|
| **Local Profile** | `user_preferences.display_name` | Optional local greeting | SQLite | Medium | App UI + Repos | Until wiped | Exported / Reset to `NULL` | Yes | R1 |
| **Preferences & Goals** | `hydration_unit`, `distance_unit`, `time_format`, `theme_preference`, `daily_step_goal`, `daily_hydration_goal_ml`, `quiet_hours_*`, `onboarding_completed`, `daily_goal_snapshots` | App settings & historical goal accuracy | SQLite | Low–Medium | App UI + Repos | Until wiped | Exported / Reset on Wipe | No (defaults) | R1 |
| **Hydration Data** | `water_logs` (`amount_ml`, `logged_at`, `local_date`, `source`) | Track daily water intake | SQLite | Medium | `MOD-HYD`, `MOD-DASH`, `MOD-HIS`, `MOD-PRV` | Until user delete / Wipe | Exported / Deleted on Wipe | Yes | R1 |
| **Activity & Steps** | `daily_activity` (`steps`, `distance_m`, `active_minutes`, `source`, `data_quality`, `last_synced_at`) | Daily step tracking | SQLite | High | `MOD-ACT`, `MOD-DASH`, `MOD-HIS`, `MOD-PRV` | Until Wipe | Exported / Deleted on Wipe | Yes | R1 |
| **Wellness, Sleep & Energy** | `wellness_checkins` (`energy_level`, `sleep_minutes`, `notes`, `symptoms_json` pending `OI-010`) | Personal check-in journal | SQLite | High | `MOD-WEL`, `MOD-SLP`, `MOD-HIS`, `MOD-PRV` | Until user delete / Wipe | Exported / Deleted on Wipe | Yes | R1 |
| **Pulse Measurements** | `pulse_readings` (`bpm`, `measured_at`, `context_tag`, `signal_quality`, `validation_status`) | Conditional wellness estimate | SQLite | High | Isolated `MOD-PPG`, `MOD-PRV` | Until user delete / Wipe | Exported if enabled / Deleted on Wipe | Yes | **R1-Gated (`PD-002`)** |
| **Raw Sensor / Camera Input** | `TYPE_STEP_COUNTER` ticks, `YUV_420_888` frames, PPG signal arrays | Real-time delta & DSP | Native RAM only | High (frames) | `modules/step-sensors`, `modules/ppg-camera` | **Discarded immediately** | Never exported / Never persisted | N/A | R1 / Gated |
| **Notification & Runtime State** | `reminder_rules`, `scheduled_notifications`, `app_runtime_state` (`pending_notification_wipe`, `last_step_counter_*`) | Reminder scheduling & OS sync | SQLite + OS queue | Low | `MOD-REM`, `NotificationAdapter`, `StepSensorAdapter` | Rules until delete; stale rows 30d *(proposed)* | Rules exported / Cancelled & wiped | Yes | R1 |
| **Export Files** | Serialized JSON/CSV (`OI-006`) | User-initiated backup/share | App cache temp file | High | `DataExportService` -> OS Share Sheet | **Deleted after share/cancel** | User-controlled outside app | Yes | R1 |
| **Diagnostic Logs** | Non-sensitive module/error codes | Troubleshooting without PII | Local console / error boundary | Low | Dev / App error handler | Session only (no remote sink) | Never contains health data | N/A | R1 |
