# Activity Aggregation and Daily Metrics

**Document ID:** DOC-14-SUP-05 (`DOC14-06`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Cross-References:** `DOC-13` (`daily_activity`, `daily_goal_snapshots`, `user_preferences`).

---

## 1. Daily Step Goal Progress Formula

- **Inputs:** `steps` from `daily_activity` (default `0` if no row exists for `local_date`), and `effectiveStepGoal` from `daily_goal_snapshots.step_goal` (falling back to `user_preferences.daily_step_goal`, range `1,000..50,000`).
- **Calculation:**
  $$\text{progressPct} = \begin{cases} 0 & \text{if } \text{effectiveStepGoal} \le 0 \text{ or sensor unavailable with } \text{steps} = 0 \\ \text{round}\left(\frac{\text{steps}}{\text{effectiveStepGoal}} \times 100\right) & \text{otherwise} \end{cases}$$
- **Edge Cases:**
  - **Values Above Goal:** Progress percentage may exceed `100%` numerically (e.g., `125%`) while visual progress bars clamp fill width at `100%` (`min(100, progressPct)`).
  - **Missing Sensor / Untracked Days:** Represented as `"—"` (unavailable/untracked), distinct from `"0"` when the sensor is active and `0` steps have been walked (`DOC-05`).
  - **Historical Goal Preservation:** Updating `daily_step_goal` today updates `daily_goal_snapshots` for today's `local_date` only; past days retain their own snapshot (`DOC-13`).

---

## 2. Derived Metrics Policy (Distance & Calories)

- **Distance (`distance_m`):** Optional nullable field in `daily_activity`. Should **not** be presented as an accurate measurement without user stride-length calibration (`stride` varies by height/pace); if estimated in future, must be explicitly labeled *"Approximate estimate"*.
- **Calories Burned:** **Excluded from R1.** Accurate energy expenditure requires body weight, age, resting metabolic rate, and intensity models not collected in R1 (`DOC-13` data minimization).
