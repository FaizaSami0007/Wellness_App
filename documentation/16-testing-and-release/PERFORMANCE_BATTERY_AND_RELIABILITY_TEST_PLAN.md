# Performance, Battery, and Reliability Test Plan

**Document ID:** DOC-16-SUP-08 (`DOC16-09`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Cross-Reference:** `DOC-06` proposed quality targets, `DOC-14` (`SEN-OI-006`).

> **Governance Note:** `DOC-06` targets are **proposed benchmarks, NOT approved production SLAs**. Physical-device measurements are mandatory because emulators run on host x86/ARM CPUs with simulated power.

---

## 1. Performance, Battery & Reliability Metrics (`Not Tested`)

| Metric | Measurement Method & Conditions | Proposed Target *(Unapproved `DOC-06`)* | Status |
|---|---|---|---|
| **Cold Start / Warm Start** | `adb shell am start -W` on budget Android (`10` runs) | Cold `< 2.5s`, Warm `< 1.0s` | **Not Tested** |
| **Dashboard & History Query** | Seeded 3-year SQLite DB (`~15k` `water_logs`, `~1.1k` `daily_activity`) | `< 100ms` local query | **Not Tested** |
| **Memory & Camera/PPG Lifecycle** | Android Studio Profiler during 30s PPG scan + 10x cancel/reopen | Zero `ImageProxy` leak; stable RSS | **Not Tested** |
| **Battery Consumption** | `dumpsys batterystats` over 24h normal R1 use + 10x PPG scans | Minimal passive drain (`SEN-OI-006`) | **Not Tested** |
| **Crash-Free & Offline Reliability** | 100% R1 E2E in Airplane Mode + monkey/stress navigation | `0` unhandled JS/native crashes | **Not Tested** |
