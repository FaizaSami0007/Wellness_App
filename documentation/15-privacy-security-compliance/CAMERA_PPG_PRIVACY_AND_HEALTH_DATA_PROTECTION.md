# Camera PPG Privacy and Health Data Protection (Conditional)

**Document ID:** DOC-15-SUP-08 (`DOC15-09`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Gate Status:** **Gated (`PD-002`, `OI-007`)** — Disabled by default (`ppg_feature_enabled = 0`).

---

## 1. Privacy & Lifecycle Controls

- **User-Initiated Only:** Camera and `FLASH_MODE_TORCH` activate only after explicit user tap inside the gated PPG screen and `CAMERA` grant.
- **Zero Frame / Waveform Persistence:** `YUV_420_888` frames and 1D optical arrays exist strictly in native RAM (`modules/ppg-camera`) and are **never** written to disk, SQLite, logs, or network (`DOC14-08`).
- **Immediate Buffer & Hardware Release:** Native `ImageProxy.close()`, `CameraDevice.close()`, torch off, and array zeroing/GC release must execute immediately on: (1) measurement completion, (2) signal-quality rejection (`VAL-ERR-011`), (3) user cancel, (4) `AppState` background transition, (5) `CAMERA` revocation, or (6) camera init failure.
- **Export & Deletion:** `pulse_readings` rows (saved only on `'good'` + user Save) are included in `FR-PRV-002` exports with `validation_status` / `wellness_estimate` labels and wiped atomically in `FR-PRV-003`.

## 2. Pre-Release PPG Privacy Review Checklist
- [ ] `PD-002` & `OI-007` reference validation approved.
- [ ] Verified `0` camera frames or raw waveforms written to app storage/cache.
- [ ] Verified immediate torch/camera release on backgrounding and `VAL-ERR-011`.
- [ ] Google Play Health Apps declaration & Privacy Policy updated before enabling.
