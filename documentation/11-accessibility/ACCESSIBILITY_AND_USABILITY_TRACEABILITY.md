# Accessibility and Usability Traceability Matrix

**Document ID:** DOC-11-SUP-13  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Map `DOC-03`–`DOC-10` artifacts to `DOC-11` requirements, acceptance criteria, and test cases, flagging partial/pending coverage honestly.

| Source Req (`DOC-04`–`06`) | Persona & Need (`DOC-03`) | A11y Req (`DOC-11`) | Design Token / Component (`DOC-10`) | Screens & Journeys (`DOC-08`/`09`) | A11y AC (`DOC-11`) | Verification (`DOC-11`) | Release | Coverage Status |
|---|---|---|---|---|---|---|---|---|
| `NFR-ACC-004.01`, `.02`, `QT-011` | `P-04` Visual/Color | `A11Y-VIS-001`, `002`, `003` | `color.*` (AA fixes `DES-OI-002`), `EnergyScaleSelector` | All R1 `SCR-*` / All R1 `UJ-*` | `A11Y-AC-002`, `003` | `A11Y-TC-005` | R1 | **Partial** (Pending `DES-OI-002` hex approval) |
| `NFR-ACC-003.01`, `US-ACC-002` | `P-04` Screen Reader | `A11Y-SR-001`, `002`, `003` | `BottomTabBar`, `ProgressBar`, `InlineBanner`, `AppText` | All R1 `SCR-*` / All R1 `UJ-*` | `A11Y-AC-005`, `006`, `011` | `A11Y-TC-001`, `002`, `008`, `014`, `015` | R1 | **Mapped** (`.003` Proposed) |
| `NFR-PPG-001`–`005`, `US-PPG-002` | `P-07` Accessible PPG | `A11Y-SR-004` | `PpgScannerView` *(Gated)* | `SCR-PPG-001`–`004` / `UJ-PPG-001`–`002` | `A11Y-AC-018` | `A11Y-TC-013` | **R1-Gated** | **Gated** (`PD-002`, `OI-007`) |
| `NFR-ACC-001.01`, `.02`, `QT-009` | `P-04` Motor/Dexterity | `A11Y-MOT-001`, `002`, `003` | `touchTargetMin: 48`, `AppButton`, `LogEntryRow` | All R1 `SCR-*` / `UT-01`–`13` | `A11Y-AC-001`, `007` | `A11Y-TC-004` | R1 | **Mapped** (`.003` Proposed) |
| `NFR-ACC-002.01`, `QT-010`, `US-ACC-001` | `P-04` Large Text | `A11Y-TXT-001`, `002` | `type.*`, `minHeight`, `ScreenContainer` | All R1 `SCR-*` / `UT-01`–`13` | `A11Y-AC-004`, `017` | `A11Y-TC-003`, `012` | R1 | **Mapped** (Pending `DES-OI-001` font) |
| `NFR-USE-001`, `002`, `QT-012` | `P-01`, `P-04`, `P-06` Cognitive | `A11Y-COG-001`, `002`, `003` | `DOC-08` labels, `StateNoticeCard`, `SectionHeader` | All R1 `SCR-*` (`.003` R2) / `UT-01`–`13` | — *(Usability Plan)* | `UT-01`–`13` + Heuristic Audit | R1 (`.003` R2) | **Mapped** (`.002`, `.003` Proposed) |
| `DOC-10` Motion | Vestibular comfort | `A11Y-MOTION-001`, `002` | `duration.*`, `reduceMotion` | All R1 `SCR-*` | `A11Y-AC-015` | `A11Y-TC-010` | R1 | **Proposed** (Awaiting approval) |
| `NFR-ACC-003.01`, `DOC-09` | Keyboard & Modal Focus | `A11Y-NAV-001`, `002` | `ConfirmDialog`, `SCR-HYD-002` | All R1 `SCR-*` & Modals | `A11Y-AC-012`, `016` | `A11Y-TC-006`, `009` | R1 | **Mapped** (`.002` Proposed) |
| `FR-HYD-001`, `FR-WEL-001`, `VAL-ERR-*` | Form & Error Recovery | `A11Y-FORM-001`, `002`, `A11Y-ERR-001`, `002` | `NumericField`, `SleepDurationInput`, `ConfirmDialog` | `SCR-ONB-002`, `HYD-002`, `WEL-001`, `REM-002` | `A11Y-AC-008`, `009`, `013`, `014` | `A11Y-TC-007`, `008` | R1 | **Mapped** (`FORM-002`, `ERR-002` Proposed) |
| `FR-PRV-003`, `US-PRV-003` | `P-03`, `P-04` Safe Wipe | `A11Y-PRIV-001` | `ConfirmDialog` (Cancel default) | `SCR-PRV-001`–`002` / `UJ-PRV-002` | `A11Y-AC-010` | `A11Y-TC-009`, `UT-12` | R1 | **Mapped** |

- **Gap Note:** None of the `A11Y-*` requirements are verified yet; implementation and physical-device execution of `A11Y-TC-001`–`015` and `UT-01`–`13` are required before claiming compliance.
