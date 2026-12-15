# Usability Heuristics and Evaluation

**Document ID:** DOC-11-SUP-9  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Evaluate Wellness Companion's planned UX against Nielsen's 10 Usability Heuristics and Shneiderman's design rules.  
**References:** `DOC-08`, `DOC-09`, `DOC-10`, `SRC-020`, `SRC-021`.  
**Honesty Note:** Heuristic analysis only; no real-user usability testing has been performed yet.

| # | Heuristic (Nielsen / Shneiderman) | Application to Wellness Companion | Screen Example | Usability Risk | Evaluation Method |
|---|---|---|---|---|---|
| **1** | **Visibility of system status** | Show clear daily totals, sensor availability, permission states, and offline parity without fake numbers. | `SCR-HOME-001` (`"—"` vs active count), `SCR-ACT-001` | Users mistake `"0"` for active tracking when sensor is missing. | State walkthrough + `UT-02`, `UT-13` |
| **2** | **Match between system & real world** | Use everyday terms (*Water, Routines, History, Movement Break*) instead of clinical/sensor jargon. | `SCR-HYD-001`, `SCR-REM-001` | Technical terms confuse non-technical users (`P-04`). | Copy audit + `UT-05` |
| **3** | **User control and freedom** | Account-free onboarding skip, 1-tap water Undo, edit/delete check-ins, Cancel-first dialogs. | `SCR-ONB-002`, `SCR-HYD-001`, `SCR-PRV-002` | Accidental taps or trapped modals cause anxiety. | `UT-01`, `UT-03`, `UT-12` |
| **4** | **Consistency and standards** | Uniform 4-tab bar, consistent `AppButton` hierarchy, predictable Android Back behavior. | All `SCR-*` | Inconsistent button placement slows learning. | Heuristic UI audit |
| **5** | **Error prevention** | `VR-001`–`005` bounds, numeric keypads, unsaved-exit guard on `SCR-WEL-001`, `SCR-PRV-002` confirm. | `SCR-HYD-002`, `SCR-WEL-001`, `SCR-PRV-002` | Irreversible data loss or invalid logs. | `UT-07`, `UT-12` |
| **6** | **Recognition rather than recall** | Visible labels on all controls, preset water buttons, conservative defaults, current unit shown. | `SCR-HYD-001`, `SCR-WEL-001` | Users forget yesterday's goals or hidden gestures. | `UT-03`, `UT-08` |
| **7** | **Flexibility and efficiency** | `<= 2`-tap water quick-add on Home/Water while keeping full custom/goal controls available. | `SCR-HOME-001`, `SCR-HYD-001` | Extra taps cause entry burnout (`SRC-021`). | `UT-03`, `UT-04` |
| **8** | **Minimalist design** | Calm warm off-white surfaces, unequal Home card hierarchy, zero ads or R2 clutter. | `SCR-HOME-001`, `SCR-HIS-001` | Cluttered dashboard overwhelms older/casual users. | `UT-02`, `UT-09` |
| **9** | **Error recognition & recovery** | Plain-language validation (`VAL-ERR-001`–`014`), retained input, direct OS Settings link. | `SCR-HYD-002`, `SCR-ACT-001`, `SCR-REM-001` | Raw errors or dead-end permission denials. | Fault & permission QA |
| **10** | **Help and documentation** | Concise in-context carry/Doze notes, Privacy Summary, and Wellness Disclaimer (`<= 2` taps). | `SCR-ACT-001`, `SCR-SET-001`, `SCR-PRV-001` | Users misunderstand phone-only step limits or Doze delays. | `UT-10`, `UT-11` |
