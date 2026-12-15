# PPG Signal Processing and Heart Rate Algorithm

**Document ID:** DOC-14-SUP-08 (`DOC14-09`)  
**Parent Document:** [DOC-14 Sensor Processing & Health Algorithms](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Gate Status:** **Gated (`PD-002`, `OI-007`)** — *All numeric ranges below are starting hypotheses for engineering experimentation, NOT validated clinical thresholds.*

---

## 1. 15-Stage Pipeline Specification

| Stage | Purpose | Input -> Output | Failure Conditions & Candidate Parameters *(Hypothesis)* |
|---|---|---|---|
| 1. Camera Init | Open rear camera + `FLASH_MODE_TORCH` (`CONTROL_AE_MODE_ON`) | Camera ID -> Active session | Camera/flash absent or in use -> abort (`VAL-ERR-011`) |
| 2. Finger-Contact Detection | Verify finger covers lens under torch | ROI mean Red/Luma -> Contact boolean | Low red dominance or ambient flicker -> *"Place finger gently over lens"* |
| 3. Frame Acquisition | Stream `YUV_420_888` frames (`STRATEGY_KEEP_ONLY_LATEST`) | `ImageProxy` -> ROI buffer | Frame stall / app backgrounded -> immediate camera/torch release |
| 4. Frame Timing Validation | Check monotonic timestamps & effective FPS | `t_ns[n]` -> `dt[n]`, jitter flag | Irregular FPS or dropped-frame burst -> reject window or resample |
| 5. Optical Signal Extraction | Compute spatial mean of central ROI (e.g., Red channel derived from YUV or Luma) | ROI pixels -> $x[n]$ | Saturation (clipped at `255`) or near-zero signal -> reject |
| 6. Signal Normalization | Compute pulsatile AC/DC ratio | $x[n]$ -> $x_{\text{norm}}[n] = \frac{x[n] - \mu}{\mu}$ | $\mu \approx 0$ -> divide-by-zero guard |
| 7. Detrending | Remove slow baseline drift (respiration/pressure changes) | $x_{\text{norm}}[n]$ -> $x_{\text{det}}[n]$ | Moving-average subtraction or 1st-order high-pass |
| 8. Band-Pass Filtering | Isolate candidate cardiac band | $x_{\text{det}}[n]$ -> $x_{\text{filt}}[n]$ | *Starting hypothesis:* ~`0.65–3.5 Hz` (~`39–210 BPM`), subject to `OI-007` validation |
| 9. Motion-Artifact Detection | Detect sudden spikes/step changes from finger slip | $x_{\text{det}}[n]$, frame variance -> Artifact mask | Spike exceeding experimental MAD/variance threshold -> discard window |
| 10. Signal-Quality Assessment | Evaluate SNR, periodicity strength, and saturation | $x_{\text{filt}}[n]$ -> Quality class | Low SNR or non-periodic -> `'insufficient'` / `'rejected'` |
| 11. Periodicity Estimation | Estimate inter-beat interval (IBI) or dominant frequency | $x_{\text{filt}}[n]$ -> Candidate period $T$ | Competing harmonic peaks or unstable IBI -> reject |
| 12. BPM Calculation | Convert period/frequency to beats/min | $T$ or $f_{\text{peak}}$ -> $\text{BPM} = 60 / T$ | Out-of-bounds BPM -> reject |
| 13. Plausibility Checks | Bounds check (`30..220` BPM per `DOC-13` DDL) | Candidate BPM -> Valid/Invalid | Outside physiological bounds -> reject (`VAL-ERR-011`) |
| 14. Stability Assessment | Confirm consecutive window agreement over scan duration | Window BPMs -> Spread $\sigma_{\text{BPM}}$ | High beat-to-beat variance -> extend or reject |
| 15. Acceptance / Rejection | Final gate before UI display | Quality + BPM -> Result or Reject | **Never** fabricate a BPM on rejection |

---

## 2. Method Comparison & Recommended Initial Approach

- **Sampling Rate & Irregular Frames:** Smartphone cameras nominally target `30 fps`, but thermal throttling or low-light exposure can drop FPS to `15–24 fps` with jitter. Time-domain resampling (e.g., linear/cubic interpolation onto a uniform grid) or Lomb-Scargle-style uneven-sampling handling is required before fixed-sample FFT/IIR filtering.
- **Peak Detection vs. Autocorrelation vs. FFT:**
  - *Peak Detection alone:* Sensitive to dicrotic notch double-counting and motion spikes.
  - *FFT:* Good global frequency peak, but lower frequency resolution on short `10–15 s` windows without zero-padding.
  - *Recommended Initial Prototype:* **Time-domain detrending + zero-phase band-pass filter + normalized autocorrelation (or combined autocorrelation + peak-interval median)**, which naturally measures periodicity strength (peak-to-zero-lag ratio) for Signal Quality!
- **Non-Clinical Disclaimer:** Any output is strictly a **"Wellness Estimate"** (`user_facing_status = 'wellness_estimate'`), never a clinical heart rate or arrhythmia diagnosis.

```ts
// ILLUSTRATIVE PSEUDOCODE — NOT EXECUTED
function estimatePulsePrototype(samples: number[], timestampsMs: number[]): PpgResult {
  if (!hasUniformTiming(timestampsMs)) return { quality: 'rejected', bpm: null, reason: 'irregular_timing' };
  const detrended = subtractMovingMean(samples);
  const filtered = bandpassFilter(detrended); // Hypothesis band; unvalidated
  const { periodSec, periodicityScore } = normalizedAutocorrelation(filtered);
  if (periodicityScore < HYPOTHESIS_MIN_SCORE) {
    return { quality: 'insufficient', bpm: null, reason: 'low_periodicity' };
  }
  const bpm = 60 / periodSec;
  if (bpm < 30 || bpm > 220) return { quality: 'rejected', bpm: null, reason: 'out_of_bounds' };
  return { quality: 'good', bpm: Math.round(bpm * 10) / 10, reason: null };
}
```
