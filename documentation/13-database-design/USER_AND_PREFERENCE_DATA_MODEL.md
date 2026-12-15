# User and Preference Data Model

**Document ID:** DOC-13-SUP-05  
**Parent Document:** [DOC-13 Database Design & Data Dictionary](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Related Requirements:** `FR-ONB-001`–`004`, `FR-SET-001`–`002`, `FR-HYD-002`, `FR-HYD-004`, `PD-001`.

---

## 1. Design Rationale: Single-Row Local Profile (`user_preferences`)

- **Decision:** Represent the local user profile and preferences as a **single row** (`id = 'default'`, enforced by `CHECK (id = 'default')`) in `user_preferences`.
- **Reasoning:** Wellness Companion has **no mandatory account**, **no multi-user login**, and **no cloud profile sync** in R1 (`PD-001`). A singleton row avoids an unnecessary `users` table, eliminates `user_id` foreign keys across every wellness table, and ensures atomic `INSERT OR REPLACE` / `UPDATE` semantics.
- **Trade-off:** If R3 ever introduces optional multi-profile or cloud sync, a migration can add a `profile_id` column, though R1 remains strictly single-user on-device.

---

## 2. Essential vs. Optional Fields

- **Essential Operational Preferences (Non-Null Defaults):**
  - `onboarding_completed` (`0` default), `hydration_unit` (`'ml'`), `distance_unit` (`'km'`), `time_format` (`'system'`), `theme_preference` (`'light'`), `daily_step_goal` (`8000`), `daily_hydration_goal_ml` (`2000`), `quiet_hours_enabled` (`1`), `quiet_hours_start` (`'22:00'`), `quiet_hours_end` (`'07:00'`), `reduced_motion_override` (`0`), `ppg_feature_enabled` (`0`).
- **Optional Local Profile Fields (Nullable):**
  - `display_name` (`NULL` by default; optional friendly greeting, max `60` chars).
  - `disclaimer_accepted_at` (`NULL` until user acknowledges the non-diagnostic wellness disclaimer during onboarding).
- **Privacy Guardrail:** Do **not** store email, phone number, birth date, weight, height, gender, or medical history in R1 because no R1 requirement justifies collecting them.

---

## 3. Preserving Historical Goals (`daily_goal_snapshots`)

Changing `daily_step_goal` or `daily_hydration_goal_ml` in `user_preferences` today must **not** rewrite what the user's goal was last Tuesday.
- Whenever a user logs hydration/activity for today's `local_date` or updates a goal in Settings, the repository upserts today's row in `daily_goal_snapshots (local_date, step_goal, hydration_goal_ml, updated_at)`.
- Historical queries join `daily_goal_snapshots` on `local_date` (falling back to current `user_preferences` only if a legacy row has no snapshot).
