# PPG Validation and Reference Test Protocol

**Document ID:** DOC-14-SUP-10 (`DOC14-11`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Gate Reference:** `PD-002`, `OI-007`, `RSK-001`.

---

## 1. Validation Objectives & Evidence Levels

Before `ppg_feature_enabled` can be turned on in any release (`PD-002`), the prototype must progress through distinct evidence tiers:
- **Engineering Verification** (algorithm unit tests + synthetic/bench checks) $\neq$ **Reference-Device Validation** (human testing against a calibrated reference) $\neq$ **Clinical Validation** (formal regulatory/clinical trial). Wellness Companion **does not** claim clinical validation.

Objectives: measure repeatability, agreement with a calibrated reference, signal-quality classifier precision/recall (rejecting bad signals), failure/completion rate, and cross-device consistency.

---

## 2. Reference Instrument & Study Design Principles

- **Reference Device:** A calibrated clinical-grade pulse oximeter or single-lead ECG with timestamped logging. **Do not** treat a consumer smartwatch as an equivalent gold-standard reference.
- **Synchronization:** Synchronize device clocks (NTP/UTC) and record simultaneous resting `30`-second windows.
- **Test Conditions (Safe, Non-Hazardous):**
  - Resting seated baseline; varied finger placements/pressure; indoor vs. bright ambient lighting; multiple Android device tiers (budget/mid/flagship); cold hands / lower peripheral perfusion; low battery / thermal warm-up; repeated back-to-back trials.
  - *Safety Rule:* Never expose participants to unsafe physical exertion, hypoxia, or excessive torch heat.
- **Ethics, Consent & Privacy:** Written informed consent, anonymized participant IDs, zero raw video retention, and IRB/ethics review where required by local institutional rules.

---

## 3. Statistical Analysis Plan

- **Mean Error (Bias) & Bland–Altman Limits of Agreement (LoA):** $\text{Bias} \pm 1.96 \times SD_{\text{diff}}$ to detect systematic over/underestimation across HR ranges (literature notes smartphone PPG can underestimate during tachycardia/arrhythmias, `SRC-LIT-002`).
- **MAE & RMSE:** Overall error magnitude; RMSE penalizes outlier failures heavily.
- **Repeatability:** Within-subject coefficient of variation across consecutive resting trials.
- **Quality-Gate Metrics:** Rejection rate, completion rate, and false-acceptance rate of poor-quality windows.
- *Governance:* Exact numerical acceptance thresholds (e.g., target MAE/LoA) are **pending Product & Health Lead approval (`OI-007`)** and are not pre-declared as passed.

---

## 4. Release Gate Categories

| Gate Category | Meaning | Permitted Release Action |
|---|---|---|
| `Not tested` | No reference data collected | Disabled (`ppg_feature_enabled = 0`) |
| `Engineering prototype` | Bench/internal developer tests only | Internal dev builds only (`PD-002` blocked) |
| `Technically validated` | Passed internal reference-device protocol (`OI-007`) | Eligible for `PD-002` Product Owner review |
| `Approved for limited release` | `PD-002` signed off with non-diagnostic labeling | May enable in R1-Gated release |
| `Deferred or disabled` | Failed protocol or high failure rate on target devices | Keep disabled; core R1 ships without PPG |
