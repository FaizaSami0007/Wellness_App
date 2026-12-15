# Heart Rate and PPG Data Model (Conditional R1-Gated)

**Document ID:** DOC-13-SUP-10  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Related Requirements & Gates:** `FR-PPG-001`–`005`, `PD-002`, `OI-007`, `RSK-001`, `VAL-ERR-011`, `ADR-ARCH-009`.

---

## 1. Strict Gating & Isolation (`PD-002`)

- **Conditional Status:** Camera-based fingertip PPG pulse estimation (`MOD-PPG`) is **disabled by default** (`user_preferences.ppg_feature_enabled = 0`) and **must not** be required for any R1 core workflow or database query.
- **Schema Isolation:** `pulse_readings` has **zero foreign keys** to or from any R1 core table (`water_logs`, `daily_activity`, `wellness_checkins`, `reminder_rules`, `user_preferences`).
- **Non-Diagnostic Framing:** `pulse_readings` stores `validation_status` (`'unvalidated_estimate'`, `'pending_review'`, `'validated_protocol'`) and `user_facing_status` (`'wellness_estimate'`) so UI/exports never present an estimate as a clinical diagnosis.

---

## 2. Memory vs. Persistence Boundary

| Data Layer | Data Type | Where Held | Persisted in SQLite? |
|---|---|---|---|
| **Raw Camera Data** | YUV/RGB video frames from Camera2 | Native RAM (`modules/ppg-camera`) | **NEVER** |
| **Signal-Processing Buffers** | Per-frame brightness/red-channel time series, FFT/peak buffers | Native RAM (`modules/ppg-camera`) | **NEVER** |
| **Derived Pulse Estimate** | Candidate `bpm` (`30.0..220.0`), `signal_quality` (`'good'`, `'insufficient'`, `'rejected'`) | Returned to `PpgSessionService` in JS memory | Only if `signal_quality = 'good'` and user confirms Save |
| **Persisted Metadata** | `id`, `bpm`, `measured_at`, `local_date`, `session_started_at`, `session_ended_at`, `context_tag`, `signal_quality`, `validation_status`, `algorithm_version`, `failure_reason`, `user_facing_status` | `pulse_readings` table | Yes (on user Save) |

- **Poor Signal Rule (`VAL-ERR-011`):** If `signal_quality` is `'insufficient'` or `'rejected'`, `bpm` is not computed/displayed as a valid reading, torch/camera are released immediately, and **0 rows** are saved to `pulse_readings` during normal user scans. (`bpm` is nullable in DDL only to allow optional diagnostic audit rows if ever explicitly authorized during `OI-007` validation studies.)
