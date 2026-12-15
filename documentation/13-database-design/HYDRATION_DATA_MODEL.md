# Hydration Data Model

**Document ID:** DOC-13-SUP-07  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Related Requirements:** `FR-HYD-001`–`005`, `BR-011`, `VR-001`, `VR-002`, `VAL-ERR-001`, `VAL-ERR-002`.

---

## 1. Source Entries (`water_logs`) & Derived Daily Totals

- **Decision:** Store individual intake events in `water_logs` and **calculate daily totals dynamically** via `SUM(amount_ml)` filtered by `local_date`.
- **Reasoning:** Users can quick-add (`<= 2` taps), tap Undo (`FR-HYD-*`), edit, or delete entries from today's list. Storing a separate cached `daily_hydration_total` column would create a redundant source of truth that could drift if an edit/delete failed partway. With an index on `(local_date, logged_at DESC)`, `SUM(amount_ml)` over a single day's ~5–20 rows executes in sub-millisecond time in SQLite.

---

## 2. Canonical Millilitre Storage & Unit Consistency (`BR-011`)

- **Canonical Storage:** `amount_ml` is always stored as an integer in millilitres (`INTEGER NOT NULL CHECK (amount_ml > 0 AND amount_ml <= 5000)` per `VR-001` / `VAL-ERR-001`).
- **Fluid Ounce (`oz`) Handling:** When `user_preferences.hydration_unit = 'oz'`, the Domain layer converts user input (`1 US fl oz = 29.5735 ml`, rounded to nearest integer `ml`) before saving, and converts stored `amount_ml` back to `oz` for display. Switching units in Settings immediately re-renders all historical entries without mutating stored `amount_ml` rows.
- **Beverage Types:** Deferred / omitted in R1 (`water_logs` tracks water intake only, avoiding unnecessary UI complexity).

---

## 3. Historical Goal Preservation & Editing/Deletion

- Changing `daily_hydration_goal_ml` in `user_preferences` updates today's `daily_goal_snapshots` row (`500..6000 ml` per `VR-002` / `VAL-ERR-002`) without altering prior days' `daily_goal_snapshots`.
- Editing or deleting a `water_logs` row modifies/removes only that row by `id`, and the `useHydration` hook re-queries `SUM(amount_ml)` for that `local_date`.
