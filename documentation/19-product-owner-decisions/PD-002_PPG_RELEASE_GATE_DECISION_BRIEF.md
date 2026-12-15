# PD-002 — PPG Release Gate & Launch Scope Decision Brief

**Document ID:** DOC-19-SUP-02  
**Parent Document:** [DOC-19 Product Owner Decision Resolution](./README.md)  
**Version:** 0.1.0  
**Status:** Draft (`Pending Product Owner Approval`)  
**Date:** 2026-12-16  
**Decision ID:** `PD-002` (linked: `OI-007`, `RSK-001`, `AUD-003`)

---

## 1. Context & Risk Summary

Camera-based fingertip PPG pulse estimation (`modules/ppg-camera`, `app/heart-rate/index.tsx` stub) carries high technical, hardware-variability, and medical-claim/SaMD risks (`DOC-14`, `DOC-15`). **Technical feasibility** (reading camera frames) is **not** **clinical validity** (accurate BPM across skin tones, perfusion, lighting, and OEM cameras).

---

## 2. Options Evaluated

| Option | Description | Safety, Privacy & Store Listing Impact | Validation Cost & Timeline |
|---|---|---|---|
| **Option A: Exclude PPG from Initial R1 Entirely** | Gate/hide `app/heart-rate/index`, keep `ppg_feature_enabled = 0`, omit PPG from R1 Play listing & permissions (`CAMERA` not requested in R1) | Lowest SaMD/Play rejection risk; simplest privacy posture | Zero R1 validation delay; core R1 ships cleanly |
| **Option B: Keep Disabled Behind Feature Flag While Research Proceeds *(Recommended)*** | Keep `ppg_feature_enabled = 0` & route gated in R1; build/validate `modules/ppg-camera` in a **separate conditional track** (`DOC-18`); release only after `OI-007` passes | Zero R1 user exposure or Play listing risk; preserves `pulse_readings` isolation (`DOC-13`) | Validation cost isolated from R1 schedule |
| **Option C: Ship PPG in R1 Immediately** | Enable `CAMERA` + PPG scanner in R1 without reference study | **Unacceptable:** high risk of fabricated/inaccurate readings, Play rejection, and regulatory exposure (`RSK-001`) | High emergency rework risk |

---

## 3. Recommendation & Explicit Validation Gate Criteria

- **Recommended Option:** **Option B** (R1 ships with PPG strictly disabled `ppg_feature_enabled = 0` and omitted from R1 store claims; conditional track proceeds independently, `Status: Pending Approval`).
- **Dual-Track English Launch (`PD-002` part 2):** Recommended to proceed with Dual-Track English Google Play positioning (Pakistan + International) for R1 Core.
- **Mandatory Gate Criteria Before Enabling PPG (`OI-007`):**
  1. Written reference-device protocol (calibrated pulse oximeter / ECG, `DOC14-11`).
  2. Multi-device physical testing across OEMs, lighting, and perfusion conditions.
  3. Approved MAE / Bland–Altman Limits of Agreement & strict poor-signal rejection (`0` BPM on failure).
  4. Legal/SaMD copy review (`SEC-OI-005`) and updated Play Health Apps / Privacy Policy disclosures.
