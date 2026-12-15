# Wellness, Sleep, and Check-In Data Model

**Document ID:** DOC-13-SUP-08  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Related Requirements:** `FR-WEL-001`–`003`, `FR-SLP-001`–`002`, `VR-003`–`005`, `VAL-ERR-005`–`007`, `OI-010`.

---

## 1. Subjective Check-In Persistence (`wellness_checkins`)

`wellness_checkins` records self-reported wellness indicators (`energy_level`, `sleep_minutes`, optional `notes`, and optional `symptoms_json` pending `OI-010`). These are subjective user reflections, never clinical measurements.

### Validation & Representation Rules
- **Energy Level (`energy_level`):** Nullable `INTEGER`, `1..5` (`VR-004`). UI maps `1`–`5` to accessible text labels (`Very Low` through `Very High`).
- **Sleep Duration (`sleep_minutes`):** Nullable `INTEGER` representing total minutes (`0..1440` for `0–24h` per `VR-003` / `VAL-ERR-005`). Storing integer minutes avoids floating-point hour rounding errors (`7.5h` -> `450`).
- **Notes (`notes`):** Nullable `TEXT`, `length(notes) <= 500` (`VR-005` / `VAL-ERR-007`).
- **Incomplete Check-In Guard (`VAL-ERR-006`):** At least one of `energy_level`, `sleep_minutes`, or non-whitespace `notes` must be present, enforced by both Domain validation and a table-level SQLite `CHECK` constraint.
- **Optional Symptoms/Tags (`symptoms_json`):** Retained as nullable `TEXT` in the schema for alignment with `src/database/schema.ts`, while R1 UI inclusion remains gated by `OI-010`.

---

## 2. Multiple Check-Ins Per Date & Editing/Deletion

- **Multiple Entries Allowed:** `checkin_date` is **not** `UNIQUE`. A user may log sleep in the morning and an energy check-in in the afternoon on the same `checkin_date`.
- **Query Ordering:** History and Dashboard queries order by `(checkin_date DESC, created_at DESC)` so the most recent check-in appears first, and daily summaries can display all check-ins for a selected date.
- **Editing & Deletion:** Users may edit an existing check-in (updating `updated_at`) or delete it after confirmation (`DOC-09`).
