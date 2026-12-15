# PD-001 — Product Scope & Positioning Decision Brief

**Document ID:** DOC-19-SUP-01  
**Parent Document:** [DOC-19 Product Owner Decision Resolution](./README.md)  
**Version:** 0.1.0  
**Status:** Draft (`Pending Product Owner Approval`)  
**Date:** 2026-12-16  
**Decision ID:** `PD-001`

---

## 1. Context & Current Baseline

- **Positioning:** *"Your everyday health companion — no smartwatch required."* / *"Private, offline-first, and free — designed for real life."*
- **Commitments:** Android-first (iOS-ready), Expo SDK `54`, TypeScript, SQLite, offline-first, no mandatory account, free, zero ads, non-diagnostic.

---

## 2. Scope Options Evaluated

| Option | Included Features | Excluded / Deferred | Complexity, Privacy & Testing Impact | Roadmap Consequences |
|---|---|---|---|---|
| **Option A: Minimal Core (No Steps)** | Onboarding, Hydration, Reminders, Check-ins (Sleep/Energy), History, Export/Wipe | Step tracking, PPG, R2/R3 | Low complexity, zero hardware sensor risk, fastest QA | Weakens *"no smartwatch required"* step-tracking promise |
| **Option B: Balanced R1 Core *(Recommended)*** | Onboarding, Dashboard, **Phone Steps (`TYPE_STEP_COUNTER` + honest unavailable fallback)**, Hydration (`ml`/`oz`), Hydration & Sedentary Reminders (quiet hours), Sleep & Energy Check-ins, History, Export/Wipe, Accessibility | **Camera PPG (`PD-002` Gated)**, R2 (PDFs, meds, eye-strain, trends, dark mode), R3 (Health Connect, cloud sync, Urdu/i18n) | Medium complexity; hardware step testing isolated to Stage 3; 100% offline privacy; strong testable boundaries | Delivers complete everyday wearable-free value safely while isolating high-risk PPG |
| **Option C: Expanded R1 (Includes PPG & PDFs)** | Option B + Camera PPG + PDF reports + Meds | R3 cloud/Health Connect | High complexity, high medical-claim/SaMD & QA risk (`RSK-001`), delays R1 launch | Unacceptable timeline & safety risk for initial release |

---

## 3. Recommendation & Proposed R1 Baseline

- **Recommended Option:** **Option B — Balanced R1 Core** (`Status: Pending Approval`).
- **Proposed R1 Must-Have Baseline:** Account-free onboarding (`FR-ONB-*`), Home Dashboard (`FR-DASH-*`), hardware step counter with honest `'unavailable'` fallback (`FR-ACT-*`), `<= 2`-tap hydration (`FR-HYD-*`), time-window hydration/sedentary reminders with quiet hours (`FR-REM-*`), sleep/energy check-ins (`FR-WEL-*`, `FR-SLP-*`), local history (`FR-HIS-*`), local export & full wipe (`FR-PRV-*`), settings (`FR-SET-*`), and WCAG AA / TalkBack / `200%` text (`NFR-ACC-*`).
- **KPI Targets (`OBJ-01`–`08`):** Remain proposed benchmarks until post-launch validation.
