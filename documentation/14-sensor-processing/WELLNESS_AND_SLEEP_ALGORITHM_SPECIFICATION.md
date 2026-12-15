# Wellness and Sleep Algorithm Specification

**Document ID:** DOC-14-SUP-11 (`DOC14-12`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Cross-References:** `FR-HYD-*`, `FR-WEL-*`, `FR-SLP-*`, `FR-HIS-*`, `DOC-13`.

---

## 1. Non-Diagnostic Wellness Calculations

All R1 wellness, hydration, and sleep metrics are **descriptive personal summaries**, never medical scores or clinical diagnoses.

| Metric | Data Origin | Formula / Representation | Missing Data & Guardrails |
|---|---|---|---|
| **Hydration Progress %** | User-entered (`water_logs`) | $\text{round}\left(\frac{\sum \text{amount\_ml}}{\text{effective\_hydration\_goal\_ml}} \times 100\right)$ using `daily_goal_snapshots` | `0 ml` -> `0%`; `oz` displayed via `ml / 29.5735` (`BR-011`) |
| **Step Goal Progress %** | Sensor-derived (`daily_activity`) | $\text{round}\left(\frac{\text{steps}}{\text{effective\_step\_goal}} \times 100\right)$ using `daily_goal_snapshots` | Sensor unavailable -> `"—"` (never `"0"`) |
| **Energy Level** | User-entered (`wellness_checkins`) | Integer `1..5` (`VR-004`), mapped to accessible labels | `NULL` if omitted; never averaged into a "medical vitality score" |
| **Sleep Duration** | User-entered (`wellness_checkins`) | Integer `sleep_minutes` (`0..1440`, `VR-003`), formatted as `Xh Ym` | `NULL` if omitted; **never** infer sleep stages or diagnose sleep disorders |
| **Daily Check-In Summary** | User-entered (`wellness_checkins`) | Ordered `(checkin_date DESC, created_at DESC)`; latest or full day list | `"No check-in logged"` if `0` rows for date |
| **7-Day / 30-Day History** | Mixed (labeled by origin) | Descriptive daily totals/entries from SQLite | Untracked days omitted or shown as `"No data"`, never zero-filled as `0` steps |
