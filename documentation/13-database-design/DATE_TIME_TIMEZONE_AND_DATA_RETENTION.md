# Date, Time, Timezone, and Data Retention

**Document ID:** DOC-13-SUP-12  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** UTC vs. local calendar date handling, DST/timezone travel, midnight boundaries, and proposed retention policies.

---

## 1. Dual-Representation Strategy: UTC Timestamps + Local Calendar Date

1. **Instant Timestamps (`created_at`, `updated_at`, `logged_at`, `measured_at`, `last_synced_at`):**
   - Stored as **UTC ISO-8601 strings** (`YYYY-MM-DDTHH:MM:SS.sssZ`).
   - Guarantees unambiguous chronological ordering (`ORDER BY created_at DESC`) even across DST fall-back hours or timezone travel.
2. **Local Calendar Date (`local_date`, `checkin_date`):**
   - Stored as **`YYYY-MM-DD`** in the device's active local timezone at the moment the record is created/synced.
   - **Why store `local_date` explicitly?** If a user logs 250 ml of water at 11:00 PM in Karachi (`PKT`, UTC+5) and later flies to London (`GMT`, UTC+0), re-computing local date from UTC `logged_at` would retroactively shift that entry to a different day. Storing `local_date` preserves the user's lived day!
3. **Daylight Saving Time & Non-24-Hour Days:**
   - Never assume every calendar day has 24 hours (`86,400` seconds). Date rollover checks compare `local_date` strings (`YYYY-MM-DD`), not `timestamp + 86400s`.
   - Reminder scheduling (`ReminderSchedulerService`) computes next local wall-clock occurrences using the device's current local calendar/timezone, and reconciles on app foreground resume if timezone changed (`app_runtime_state.last_timezone_offset_min`).
4. **Midnight Boundaries:**
   - Queries for "Today" pass the device's current `local_date` (`YYYY-MM-DD`) as parameter `?1`. On app foreground resume, if `currentLocalDate !== lastActiveLocalDate`, Dashboard and Today hooks refresh automatically.

---

## 2. Data Retention Principles *(Proposed — Pending Product Approval)*

No automatic background purging of user health history is enabled in R1 without explicit Product Owner approval.

| Data Category | Proposed R1 Retention | Notes / Unresolved |
|---|---|---|
| **Activity History (`daily_activity`)** | Retained indefinitely on-device until user wipes data (`FR-PRV-003`) | ~365 rows/year (~50 KB/year) |
| **Hydration History (`water_logs`)** | Retained indefinitely on-device until user deletes or wipes | ~2,000–5,000 rows/year (~300 KB/year) |
| **Wellness Check-Ins (`wellness_checkins`)** | Retained indefinitely on-device until user deletes or wipes | ~365–730 rows/year |
| **Reminder Metadata (`reminder_rules`, `scheduled_notifications`)** | Active rules retained; `'cancelled'`/`'delivered'` `scheduled_notifications` rows older than `30` days may be pruned during reconciliation *(Proposed)* | Keeps reconciliation table small |
| **Conditional PPG (`pulse_readings`)** | Retained on-device if enabled & saved, until user deletes or wipes; **0** raw frames ever retained | Subject to `PD-002` |
| **Temporary Exports** | Deleted immediately after OS share sheet completes or cancels (`FR-PRV-002`) | Zero persistent export archive |
