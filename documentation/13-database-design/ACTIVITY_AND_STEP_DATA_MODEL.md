# Activity and Step Data Model

**Document ID:** DOC-13-SUP-06  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Related Requirements:** `FR-ACT-001`–`005`, `BR-006`, `VAL-ERR-010`, `RSK-002`, `ARCH-OI-004`.

---

## 1. Daily Totals vs. Raw Sensor Samples

- **Decision:** Store **one consolidated summary row per local calendar date** in `daily_activity` (`local_date TEXT NOT NULL UNIQUE`), rather than storing raw high-frequency `TYPE_STEP_COUNTER` samples.
- **Reasoning:** Android's `TYPE_STEP_COUNTER` emits a cumulative step count since last device reboot. Storing every sensor event would bloat SQLite and drain battery (`NFR-BAT-001`) without any R1 requirement for sub-minute step graphs.
- **No Fake Background Guarantees:** Android OEMs vary in background sensor delivery (`RSK-002`). `daily_activity` tracks `sensor_available` (`0`/`1`), `source` (`'hardware_step_counter'`, `'manual'`, `'unavailable'`), `data_quality` (`'normal'`, `'partial'`, `'reboot_adjusted'`, `'manual_fallback'`), and `last_synced_at`.

---

## 2. Preventing Duplicates, Handling Reboots & Background Reconciliation

To compute reboot-safe daily deltas (`BR-006`) without duplicating steps:
1. `app_runtime_state` stores `last_step_counter_value` (integer cumulative hardware count) and `last_step_counter_at` (UTC ISO-8601).
2. On app launch/resume, `StepSensorAdapter` reads the current hardware `cumulative_steps`:
   - **Normal forward delta (`cumulative_steps >= last_step_counter_value`):** `delta = cumulative_steps - last_step_counter_value`. Add `delta` to today's `daily_activity.steps` inside a single SQLite transaction alongside updating `app_runtime_state`.
   - **Device reboot detected (`cumulative_steps < last_step_counter_value`):** Hardware counter reset to `0` at boot. Treat `cumulative_steps` as the new post-boot delta (`delta = cumulative_steps`), mark `data_quality = 'reboot_adjusted'`, and update `last_step_counter_value = cumulative_steps`.
3. **Midnight / Date Boundary Crossing:** If `last_step_counter_at` was yesterday and `now` is today, attribute the delta to today's `local_date` (avoiding fabricated hourly splits across midnight, or marking `partial` if multi-day gap occurred).
4. **Timezone Travel:** `local_date` is always the `YYYY-MM-DD` in the device's active local timezone at sync time. Existing past `local_date` rows are never re-keyed when traveling.
5. **Missing Sensor (`VAL-ERR-010`):** When `TYPE_STEP_COUNTER` is absent or permission denied, record `sensor_available = 0`, `source = 'unavailable'` (or `'manual'` if manual entry fallback is used).
