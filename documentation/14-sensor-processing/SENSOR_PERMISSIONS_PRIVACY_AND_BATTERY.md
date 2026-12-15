# Sensor Permissions, Privacy, and Battery

**Document ID:** DOC-14-SUP-12 (`DOC14-13`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Cross-References:** `DOC-06`, `DOC-09`, `DOC-12`, `DOC-13`.

---

## 1. Permission Lifecycle & Data Minimization

| Permission | Feature | Timing & Denial Behavior | Revocation Behavior |
|---|---|---|---|
| `ACTIVITY_RECOGNITION` (Android 10+ / API 29+) | Step tracking (`TYPE_STEP_COUNTER`) | Requested with plain-language rationale (`DOC-09`); denial is **non-blocking** (`source = 'unavailable'`) | Checked on foreground resume; stops sensor listener cleanly & shows OS Settings shortcut |
| `CAMERA` | Conditional PPG (`MOD-PPG`, `PD-002`) | Requested only when user opens PPG scanner; denial exits cleanly to dashboard | Immediately releases `CameraDevice`, `FLASH_MODE_TORCH`, and native buffers |
| `POST_NOTIFICATIONS` (Android 13+ / API 33+) | Hydration & sedentary reminders | Requested when enabling a reminder; denial keeps rule saved in SQLite without OS spam | Marks `scheduled_notifications` stale; prompts OS Settings |

---

## 2. Battery, Memory & Privacy Controls

1. **Battery Conservation (`NFR-BAT-001`):**
   - Use hardware `TYPE_STEP_COUNTER` (low-power sensor hub) rather than continuous accelerometer polling.
   - Stop `SensorEventListener` when UI unmounts/backgrounds (reconcile cumulative counter on next foreground resume).
   - Limit `Camera2` + `FLASH_MODE_TORCH` strictly to active foreground `30`-second scan sessions; release immediately on completion, cancel, error, or `AppState !== 'active'`.
   - *Honesty Note:* Exact battery %/hour targets cannot be promised until physical device measurements are executed (`DOC14-14`).
2. **Memory & Buffer Hygiene:**
   - Call `image.close()` on every `YUV_420_888` frame immediately after extracting ROI mean values.
   - Zero raw camera frames, zero raw waveforms, and zero high-frequency accelerometer logs are persisted to disk or transmitted over any network.
3. **Logging Hygiene (`NFR-SEC-002.01`):** Error logs record non-sensitive module/error codes only—never step counts, BPM estimates, or user notes.
