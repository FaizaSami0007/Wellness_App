# PPG System Architecture (Conditional R1-Gated)

**Document ID:** DOC-14-SUP-07 (`DOC14-08`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Gate Status:** **Gated (`PD-002`, `OI-007`, `RSK-001`)** — Isolated from R1 core; disabled by default (`ppg_feature_enabled = 0`).

---

## 1. Optical Measurement Principle & Hardware Reality

Reflectance fingertip photoplethysmography (PPG) illuminates the fingertip capillary bed with the rear LED torch (`CaptureRequest.FLASH_MODE_TORCH`) while the rear camera (`YUV_420_888`) measures subtle periodic light-absorption changes caused by arterial pulse waves.
- **Hardware Caveats:** Smartphone cameras and LEDs are **not** uniform medical sensors. Lens-to-flash distance varies by OEM, some budget phones lack a torch or lock auto-exposure poorly, and excessive finger pressure blanches capillaries and flattens the pulsatile AC component.

---

## 2. Six-Stage Data Isolation Boundary

1. **Camera Frames (`YUV_420_888`):** Held in native `ImageReader` / `ImageProxy` memory; `image.close()` called immediately after ROI read. **Never persisted.**
2. **Temporary Image Buffers:** Native ROI pixel extraction only (unsigned `0xFF` byte masking with `rowStride`/`pixelStride` awareness). **Never persisted.**
3. **Extracted Optical Signal:** 1D scalar mean red/luma series + monotonic nanosecond frame timestamps in temporary RAM. **Never persisted.**
4. **Filtered Signal:** Detrended, band-pass filtered 1D array in temporary RAM. **Never persisted.**
5. **Pulse Estimate:** Candidate `bpm` (`REAL`) + `signal_quality` (`'good' | 'insufficient' | 'rejected'`) + `failure_reason`.
6. **Persisted Metadata (`pulse_readings`):** Saved **only** when `PD-002` gate is enabled, `signal_quality = 'good'`, and user confirms Save (`DOC-13`).

---

## 3. Mermaid Data-Flow Diagram

```mermaid
flowchart LR
    CAM["Camera2 YUV_420_888 + FLASH_MODE_TORCH (RAM only)"] --> ROI["Native ROI Red/Luma Extraction"]
    ROI --> TIM["Frame Timing & Contact Check"]
    TIM --> DSP["Detrend + Band-Pass + Periodicity"]
    DSP --> SQI{"Signal Quality Gate"}
    SQI -- "insufficient / rejected" --> REJ["Release Torch/Camera, 0 BPM, 0 DB Writes (VAL-ERR-011)"]
    SQI -- "good" --> PRE["Show 'Wellness Estimate' + Context Tag"]
    PRE -- "User Saves" --> DB[("pulse_readings (Isolated Table)")]
```
