# Sensor and PPG Validation Test Strategy

**Document ID:** DOC-16-SUP-06 (`DOC16-07`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Cross-Reference:** `DOC-14` (`DOC14-11`, `DOC14-14`), `PD-002`, `OI-007`.

---

## 1. Five Distinct Evidence Tiers

1. **Unit Verification:** Pure TypeScript delta/reboot/DSP math (`jest`).
2. **Algorithm Simulation:** Synthetic waveforms/step streams (*never evidence of device accuracy*).
3. **Hardware Engineering Testing:** Custom Dev Build on physical Android OEMs (`TC-SEN-01`–`14`, `TC-PPG-01`–`13`).
4. **Reference-Device Comparison:** Simultaneous resting PPG vs. calibrated pulse oximeter/ECG (`DOC14-11` Bland–Altman).
5. **Clinical Validation:** Formal clinical/regulatory study (not claimed by Wellness Companion).

## 2. Step Tracking & Conditional PPG Test Scope (`Not Tested`)

- **Step Tracking (`TC-SEN-01`–`14`):** Sensor available/unavailable, `ACTIVITY_RECOGNITION` denial/revocation, first baseline (`delta = 0`), reboot reset (`quality = 'reboot_adjusted'`), duplicate suppression, background Doze interruption, timezone travel, midnight rollover, goal snapshots.
- **Conditional PPG (`TC-PPG-01`–`13`, Gated by `PD-002`):** Camera/torch init, irregular frame timing, finger absent/saturation/motion rejection (`0` BPM & `0` DB rows), `ImageProxy.close()` buffer cleanup, immediate camera/torch release on background/cancel, and reference-device validation (`OI-007`).
