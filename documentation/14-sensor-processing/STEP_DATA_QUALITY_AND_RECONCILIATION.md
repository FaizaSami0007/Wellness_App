# Step Data Quality and Reconciliation

**Document ID:** DOC-14-SUP-04 (`DOC14-05`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Quality classification, monotonicity checks, implausible-increment handling, and honest UI representation.

---

## 1. Data Quality Classification (`daily_activity.data_quality`)

| Quality Tag | Trigger Condition | UI Presentation Guidance |
|---|---|---|
| `normal` | `TYPE_STEP_COUNTER` active, $C_t \ge C_{\text{prev}}$, same-day sync | Standard step count display |
| `reboot_adjusted` | $C_t < C_{\text{prev}}$ detected (device rebooted between syncs) | Standard display + subtle info note if pre-reboot delta was lost |
| `partial` | Multi-day gap between syncs, permission revoked mid-day, or plausibility cap triggered | Label as partial/incomplete day; never fabricate missed steps |
| `manual_fallback` | Hardware sensor unavailable; user-entered fallback (if enabled) | Explicitly labeled as user-entered |

---

## 2. Anomaly & Integrity Rules

1. **Non-Negative & Monotonicity Checks:** Negative hardware readings ($C_t < 0$) are rejected (`delta = 0`, `data_quality = 'partial'`). Negative deltas ($C_t < C_{\text{prev}}$) are treated as hardware reboot resets, never subtracted from `daily_activity.steps`.
2. **Duplicate Prevention:** Identical `(C_t, timestamp)` or `C_t == C_prev` produces `delta = 0` with zero SQLite write.
3. **Implausible Increment Guard *(Experimental Parameter — Requires Device Testing)*:** If a single-sync delta implies an implausible rate (e.g., an experimental candidate threshold such as `> 100,000` steps in a single day or `> 300` steps/min sustained), flag `data_quality = 'partial'` and log a non-PII diagnostic code rather than silently trusting corrupt HAL output. *Note: Exact upper bound is an experimental parameter, not a validated physiological constant.*
4. **Freshness (`last_synced_at`):** Dashboard displays the last sync state honestly when sensor access is paused or permission is revoked.
