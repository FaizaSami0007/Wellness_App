# Step Tracking Algorithm Specification

**Document ID:** DOC-14-SUP-03 (`DOC14-04`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Related Docs:** `FR-ACT-001`–`005`, `BR-006`, `DOC-13` (`ACTIVITY_AND_STEP_DATA_MODEL.md`).

---

## 1. Sensor Selection & Source Attribution

1. **Primary Source:** `Sensor.TYPE_STEP_COUNTER` (`source = 'hardware_step_counter'`). Chosen for low-power hardware batching and persistence across app termination between reboots.
2. **Secondary / Fallback:** Software accelerometer step counting is **not** silently substituted in R1 because carry-position variance and battery drain require separate validation (`ADR-SEN-002`). If `TYPE_STEP_COUNTER` is unavailable or `ACTIVITY_RECOGNITION` is denied, `source = 'unavailable'` (or `'manual'` if manual entry is enabled).

---

## 2. Mathematical Formulation & Edge Cases

Let $C_t \in \mathbb{Z}_{\ge 0}$ be the current integer cumulative hardware step reading (`Math.floor(event.values[0])`) at UTC timestamp $t$, and $C_{\text{prev}}$ be the persisted `app_runtime_state.last_step_counter_value` from timestamp $t_{\text{prev}}$.

- **First Baseline Initialization ($C_{\text{prev}}$ absent):**
  $$\Delta_{\text{steps}} = 0, \quad C_{\text{prev}} \leftarrow C_t$$
  *(Critical: Never attribute pre-install cumulative boot steps to today's count!)*
- **Normal Forward Delta ($C_t \ge C_{\text{prev}}$):**
  $$\Delta_{\text{steps}} = C_t - C_{\text{prev}}$$
- **Device Reboot / Counter Reset ($C_t < C_{\text{prev}}$):**
  Hardware counter reset to `0` at boot, so current $C_t$ represents steps taken since reboot:
  $$\Delta_{\text{steps}} = C_t, \quad \text{quality} \leftarrow \text{'reboot\_adjusted'}$$
- **Duplicate Event Prevention:** If $C_t == C_{\text{prev}}$, $\Delta_{\text{steps}} = 0$ (no-op).
- **Daily Aggregation (`daily_activity`):**
  $$\text{steps}(d_{\text{local}}) \leftarrow \text{steps}(d_{\text{local}}) + \Delta_{\text{steps}}$$
  where $d_{\text{local}}$ is the device's `YYYY-MM-DD` local calendar date at reconciliation time $t$.

---

## 3. Processing Flow & Illustrative Pseudocode

```mermaid
flowchart TD
    A["Launch / Foreground Resume"] --> B{"ACTIVITY_RECOGNITION Granted?"}
    B -- No --> C["Mark source='unavailable', show permission card"]
    B -- Yes --> D{"TYPE_STEP_COUNTER Available?"}
    D -- No --> E["Mark sensor_available=0, VAL-ERR-010"]
    D -- Yes --> F["Read hardware cumulative C_t"]
    F --> G{"Baseline C_prev exists?"}
    G -- No --> H["Save C_prev = C_t, delta = 0"]
    G -- Yes --> I{"C_t >= C_prev?"}
    I -- Yes --> J["delta = C_t - C_prev, quality='normal'"]
    I -- No --> K["Reboot detected: delta = C_t, quality='reboot_adjusted'"]
    J --> L["SQLite Tx: upsert daily_activity + update C_prev"]
    K --> L
```

```ts
// ILLUSTRATIVE PSEUDOCODE — NOT EXECUTED
function reconcileStepCounter(
  cumulativeNow: number,
  prevCounter: number | null,
  localDate: string
): { delta: number; quality: 'normal' | 'reboot_adjusted'; nextBaseline: number } {
  const cNow = Math.max(0, Math.floor(cumulativeNow));
  if (prevCounter === null) {
    return { delta: 0, quality: 'normal', nextBaseline: cNow };
  }
  if (cNow >= prevCounter) {
    return { delta: cNow - prevCounter, quality: 'normal', nextBaseline: cNow };
  }
  return { delta: cNow, quality: 'reboot_adjusted', nextBaseline: cNow };
}
```

- **Limitations:** Android does not guarantee continuous background sensor delivery across all OEMs (`RSK-002`). Multi-day app non-use attributes accumulated post-boot delta to the active reconciliation day without fabricating retroactive per-day splits (`DOC-13`).
