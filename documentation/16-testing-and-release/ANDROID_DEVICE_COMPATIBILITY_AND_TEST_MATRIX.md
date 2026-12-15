# Android Device Compatibility and Test Matrix

**Document ID:** DOC-16-SUP-10 (`DOC16-11`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Cross-Reference:** `OI-003` (minimum Android API remains **Open**), `OI-008` (physical device matrix).

---

## 1. Representative Sampling Strategy

Rather than testing every Android model, sample `5–6` devices spanning: (1) budget OEMs common in Pakistan/emerging markets (Infinix/Tecno/Redmi), (2) mid-range Samsung (`One UI` Doze behavior), (3) stock/Pixel Android, (4) oldest supported API (`OI-003`) vs. latest Android, and (5) `320–360dp` compact screens + `arm64-v8a` / `armeabi-v7a`.

## 2. Device Compatibility Matrix (`All Not Tested`)

| Category | OEM / Model | API / RAM | Screen / Density | `TYPE_STEP_COUNTER` | Camera + Flash | Notifications / Doze | SQLite / Perf | Status |
|---|---|---|---|---|---|---|---|---|
| **Low-End Budget** | *e.g., Infinix / Tecno / Redmi (TBD)* | *TBD (`OI-003`)* / 2–3 GB | ~360dp | *Verify presence* | *Verify torch/AE* | *Aggressive OEM kill check* | *Cold start/DB* | **Not Tested** |
| **Mid-Range OEM** | *e.g., Samsung Galaxy A-series* | API 31–34 / 4–6 GB | ~360–411dp | *Verify* | *Verify* | *One UI battery opt check* | *Perf* | **Not Tested** |
| **Stock / Reference** | *e.g., Google Pixel* | API 34–35 / 8 GB | ~411dp | *Verify* | *Verify* | *Standard Doze check* | *Perf* | **Not Tested** |
| **Older Supported** | *Minimum API target (`OI-003`)* | *Min API (`OI-003`)* | Compact | *Verify* | *Verify* | *Pre-API 33 notif perm* | *Perf* | **Not Tested** |
