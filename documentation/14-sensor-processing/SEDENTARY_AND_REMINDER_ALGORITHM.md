# Sedentary and Reminder Algorithm

**Document ID:** DOC-14-SUP-06 (`DOC14-07`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Related Docs:** `FR-REM-001`–`005`, `BR-005`, `DOC-12` (`ADR-ARCH-007`), `DOC-13` (`REMINDERS_AND_NOTIFICATION_DATA_MODEL.md`).

---

## 1. Fundamental Inference Limitation

> **Critical Rule:** A smartphone's lack of detected steps does **not** prove the user is sitting or sedentary. The phone may simply be resting on a desk or charger while the user is walking, exercising, or doing chores.

Therefore, Wellness Companion **must never** claim *"You have been sitting for 2 hours"* or infer a medical/behavioral state from missing steps. Copy must use gentle, non-prescriptive prompts such as *"Time for a short movement break"* or *"Take a moment to stretch or move."*

---

## 2. Reminder Scheduling & Quiet Hours Algorithm

R1 sedentary and hydration reminders are **time-window and interval-based** (`reminder_rules`), scheduled via `expo-notifications` (`DOC-12` / `DOC-13`), not continuous background accelerometer polling (preserving battery `NFR-BAT-001`).

1. **Inputs:** `enabled` (`1`), `interval_minutes` (`15..720`), `window_start`, `window_end` (`window_start != window_end`), `respect_quiet_hours`, and global `user_preferences.quiet_hours_*`.
2. **Quiet Hours Check (`BR-005`):**
   - If `quiet_hours_start <= quiet_hours_end` (same-day): suppressed when `t in [start, end)`.
   - If `quiet_hours_start > quiet_hours_end` (overnight wrap-around, e.g., `22:00`–`07:00`, `VAL-ERR-004`): suppressed when `t >= start OR t < end`.
3. **Optional Foreground Suppression:** On app foreground or notification tap, if `daily_activity` shows recent step activity within the current interval, the UI may note recent movement, but OS-scheduled notifications operate offline via `expo-notifications` queue reconciliation.
4. **Permissions, Reboot & OEM Battery Limits:** If `POST_NOTIFICATIONS` is denied/revoked, `scheduled_notifications` are marked stale and UI prompts for OS Settings. After device reboot or OEM Doze throttling, `ReminderSchedulerService` reconciles missing slots on next app launch without claiming guaranteed exact-minute background delivery across all OEMs.
