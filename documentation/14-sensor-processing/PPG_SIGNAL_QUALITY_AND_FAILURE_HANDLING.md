# PPG Signal Quality and Failure Handling

**Document ID:** DOC-14-SUP-09 (`DOC14-10`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Related Docs:** `FR-PPG-003`, `VAL-ERR-011`, `DOC-13` (`pulse_readings`), `PD-002`.

---

## 1. Distinct Concepts (Not Interchangeable)

1. **Signal Quality:** Whether the optical waveform has clean pulsatile morphology, no saturation, and minimal motion noise.
2. **Algorithm Confidence:** Internal mathematical certainty of the periodicity estimator (e.g., autocorrelation peak height). *High confidence on a periodic motion artifact is still invalid!*
3. **Measurement Repeatability:** Consistency across repeated back-to-back scans on the same resting user.
4. **Agreement with Reference Device:** Statistical bias and Limits of Agreement against a calibrated reference (ECG / cleared pulse oximeter).

---

## 2. Failure Modes & Quality Classification (`signal_quality`)

| Condition | Detection Mechanism | Classification | User-Facing Feedback (Honest, Non-Alarming) | DB Action |
|---|---|---|---|---|
| Camera or flash unavailable / permission denied | Hardware capability / OS permission check | Pre-scan block | *"Camera or flash unavailable on this device."* | `0` rows |
| No finger / poor contact / ambient light leak | Low red-channel dominance or high flicker | `'insufficient'` | *"Place your fingertip gently over the rear camera and flash."* | `0` rows |
| Excessive pressure (capillary blanching) or low perfusion | Very low AC/DC pulsatile amplitude | `'insufficient'` | *"Try resting your finger more lightly on the camera."* | `0` rows |
| Saturation (sensor clipping) | Mean ROI intensity near `255` ceiling | `'rejected'` | *"Signal too bright — adjust finger position slightly."* | `0` rows |
| Excessive movement / irregular FPS / competing peaks | High frame-to-frame variance, `dt` jitter, unstable IBI | `'rejected'` | *"Hold steady for a few seconds and try again."* (`VAL-ERR-011`) | `0` rows |
| Valid stable periodic pulse | Passes all quality & stability gates | `'good'` | Displays BPM labeled **"Wellness Estimate"** + context tag | Saved only on user Save |

> **Hard Safety Rule:** A `'rejected'` or `'insufficient'` reading **must never** be rounded or converted into a plausible-looking BPM value. Torch and camera must be released immediately on failure, cancel, or app backgrounding.
