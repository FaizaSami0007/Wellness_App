# Implementation Readiness Assessment

**Document ID:** DOC-18-SUP-04  
**Parent Document:** [DOC-18 Governance Audit & Implementation Readiness](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Status Scale:** `Not Started`, `Planned`, `Partially Implemented`, `Implemented`, `Automated Tests Passed`, `Physical Device Verified`, `User Validated`, `Approved`.

---

## 1. Actual Repository vs. Documented Requirements

| Area | Documented? | In Source Code? | Current Status | Remaining Work & Blocking Dependencies |
|---|---|---|---|---|
| **Expo SDK 54 & TypeScript** | Yes (`DOC-12`) | Yes (`package.json`, `tsconfig.json`) | **Automated Tests Passed** *(scaffold)* | Preserve SDK 54; triage `npm audit` (`ARCH-OI-008`) |
| **Routing (`app/`)** | Yes (`DOC-08`) | Yes (`app/_layout.tsx`, `(tabs)/_layout.tsx`) | **Partially Implemented** *(placeholder screens)* | Rename `insights` -> `History` (`AUD-002`); gate `heart-rate/index` (`AUD-003`) |
| **Design Tokens & UI (`src/theme/`, `src/components/`)** | Yes (`DOC-10`, `DOC-11`) | Partial (`src/theme/colors.ts`, `spacing.ts`) | **Partially Implemented** | Fix `DES-OI-002` contrast tokens; build accessible primitives |
| **SQLite & Migrations (`src/database/`)** | Yes (`DOC-13`) | Partial (`index.ts`, `schema.ts` v1) | **Partially Implemented** | Add migration runner, `v2` R1 tables, repositories (`OI-005`) |
| **Testing & CI (`.github/workflows/ci.yml`, `tests/`)** | Yes (`DOC-16`) | Partial (`ci.yml`, `sample.test.ts`) | **Partially Implemented** | Add RNTL (`ARCH-OI-008`), unit/repo/migration tests |
| **Onboarding, Dashboard, Hydration, Reminders, Check-ins, History, Privacy, Settings** | Yes (`DOC-04`–`13`) | Placeholder screens only | **Planned** | Full Stage 1–5 implementation (`PD-001`, `OI-006`) |
| **Native Step Sensors (`modules/step-sensors/`)** | Yes (`DOC-14`) | `README.md` only | **Not Started** | Kotlin `TYPE_STEP_COUNTER` module + Custom Dev Build (`ARCH-OI-002`, `OI-003`) |
| **Camera PPG (`modules/ppg-camera/`)** | Yes (`DOC-14`) | `README.md` + `app/heart-rate/index.tsx` stub | **Not Started** *(Gated)* | Keep disabled (`0`) in R1 until `PD-002` / `OI-007` pass |
| **Backup, Security & Play Store Config (`app.json`)** | Yes (`DOC-15`, `DOC-17`) | Placeholder `app.json` | **Not Started** | Resolve `OI-005`, `PD-006`, `SEC-OI-004`, `API 36` target |

---

## 2. Technical Risk Highlights (Pre-Implementation)
1. **Expo SDK 54 & Custom Dev Builds:** Standard Expo Go cannot run custom Kotlin modules (`modules/step-sensors`, `modules/ppg-camera`) or SQLCipher (`RSK-003`). `ARCH-OI-002` (EAS vs. local Android Studio) must be chosen before Stage 3.
2. **Step Tracking:** Hardware `TYPE_STEP_COUNTER` availability and OEM Doze throttling vary (`RSK-002`); requires early physical-device feasibility test.
3. **SQLite & Notification Non-Atomicity:** Full wipe (`FR-PRV-003`) must use `pending_notification_wipe` reconciliation (`DOC-13` / `DOC-15`).
4. **PPG:** Must remain completely isolated from R1 core delivery (`PD-002`).
