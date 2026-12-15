# Sensor Testing and Device Validation Matrix

**Document ID:** DOC-14-SUP-13 (`DOC14-14`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Important Note:** **All tests below are `Not Tested`** in this documentation-only phase. Zero device test results are fabricated.

---

## 1. Required Test Cases (`Not Tested`)

- **Step Tracking (`TC-SEN-01`–`14`):** Sensor available; sensor unavailable (`VAL-ERR-010`); permission denied; permission revoked mid-use; app restart; device reboot (`quality = 'reboot_adjusted'`); counter reset; duplicate events (`delta = 0`); invalid negative reading; background interruption/Doze; timezone travel; midnight rollover; daily aggregation; goal change (`daily_goal_snapshots`).
- **Conditional PPG (`TC-PPG-01`–`13`):** Camera unavailable; flash unavailable; permission denied; finger absent; poor contact/excess pressure; motion artifact; saturated signal; irregular FPS/dropped frames; low-quality signal (`VAL-ERR-011`, `0` DB rows); successful resting estimate; repeated measurements; app background interruption; immediate torch/camera release.
- **General (`TC-GEN-01`–`07`):** Budget Android devices; Android API version span (`OI-003`); multi-OEM battery/Doze (`OI-008`); battery drain profiling; memory pressure (`ImageProxy` leak check); TalkBack & `200%` text scaling (`DOC-11`); 100% airplane-mode offline operation.

---

## 2. Physical Device Validation Matrix Template (`OI-008`)

| Device Model | Android / API | `TYPE_STEP_COUNTER` | Camera + Torch | Step Test Result | PPG Test Result | Battery Observations | Known Limitations |
|---|---|---|---|---|---|---|---|
| *Budget Tier (e.g., Infinix/Tecno/Redmi)* | *TBD (`OI-008`)* | *TBD* | *TBD* | **Not Tested** | **Not Tested** | *Not Tested* | *Pending physical device matrix* |
| *Mid-Range Tier (e.g., Samsung A-series)* | *TBD (`OI-008`)* | *TBD* | *TBD* | **Not Tested** | **Not Tested** | *Not Tested* | *Pending physical device matrix* |
| *Reference Pixel / Stock Android* | *TBD (`OI-008`)* | *TBD* | *TBD* | **Not Tested** | **Not Tested** | *Not Tested* | *Pending physical device matrix* |
