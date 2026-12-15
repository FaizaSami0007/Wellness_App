# Accessibility Acceptance Criteria

**Document ID:** DOC-11-SUP-12  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define **18** testable Given/When/Then accessibility acceptance criteria (`A11Y-AC-001`–`018`), separating **10 Existing (`DOC-06`)** obligations from **8 Proposed (`DOC-11`)** criteria.

| ID | Origin | Req & Screen Ref | Test Setup | Given / When / Then | Verification / Release | Status |
|---|---|---|---|---|---|---|
| **A11Y-AC-001** | Existing (`DOC-06`) | `A11Y-MOT-001` / All R1 | Layout bounds ON | *Given* any R1 screen, *When* interactive controls are measured, *Then* all targets are `>= 48dp x 48dp` with `>= 8dp` spacing. | `A11Y-TC-004` / R1 | Unverified |
| **A11Y-AC-002** | Existing (`DOC-06`) | `A11Y-VIS-001` / All R1 | Contrast analyzer | *Given* R1 theme tokens, *When* foreground/background pairs render, *Then* normal text `>= 4.5:1` and large/UI `>= 3.0:1`. | `A11Y-TC-005` / R1 | Unverified |
| **A11Y-AC-003** | Existing (`DOC-06`) | `A11Y-VIS-002` / All R1 | Grayscale mode | *Given* grayscale enabled, *When* viewing progress, errors, or energy scale, *Then* text/icon/border conveys full meaning without color. | `A11Y-TC-005` / R1 | Unverified |
| **A11Y-AC-004** | Existing (`DOC-06`) | `A11Y-TXT-001` / All R1 | Font scale `200%` | *Given* Android font scale at `200%`, *When* scrolling every R1 screen, *Then* `0` critical texts clip or overlap controls. | `A11Y-TC-003` / R1 | Unverified |
| **A11Y-AC-005** | Existing (`DOC-06`) | `A11Y-SR-001` / All R1 | TalkBack ON | *Given* TalkBack enabled, *When* focusing any button/switch/tab, *Then* action-oriented label and valid role are announced. | `A11Y-TC-001`, `002` / R1 | Unverified |
| **A11Y-AC-006** | Existing (`DOC-06`) | `A11Y-SR-002` / All R1 | TalkBack ON | *Given* TalkBack swipe navigation, *When* traversing `SCR-HOME-001`..`SCR-PRV-001`, *Then* focus follows logical top-to-bottom order. | `A11Y-TC-001` / R1 | Unverified |
| **A11Y-AC-007** | Existing (`DOC-06`) | `A11Y-MOT-002` / All R1 | Single-tap only | *Given* any R1 workflow, *When* user navigates and deletes entries, *Then* all tasks succeed via single tap and vertical scroll. | `A11Y-TC-004` / R1 | Unverified |
| **A11Y-AC-008** | Existing (`DOC-06`) | `A11Y-FORM-001` / Forms | TalkBack ON | *Given* `SCR-ONB-002`, `SCR-HYD-002`, `SCR-WEL-001`, *When* focusing any field, *Then* persistent visible label and unit are announced. | `A11Y-TC-007` / R1 | Unverified |
| **A11Y-AC-009** | Existing (`DOC-06`) | `A11Y-ERR-001` / All R1 | Invalid submit | *Given* invalid form input, *When* user submits, *Then* plain-language error + icon + recovery guidance appear without raw codes. | `A11Y-TC-007` / R1 | Unverified |
| **A11Y-AC-010** | Existing (`DOC-06`) | `A11Y-PRIV-001` / `SCR-PRV-002` | TalkBack / Keyboard | *Given* user taps Delete All, *When* `SCR-PRV-002` opens, *Then* initial focus lands on **Cancel** and wipe impact is stated clearly. | `A11Y-TC-009` / R1 | Unverified |
| **A11Y-AC-011** | **Proposed** | `A11Y-SR-003` / `SCR-HYD-001` | TalkBack ON | *Given* user logs `250 ml`, *When* save completes, *Then* polite live announcement states updated total & Undo without step-tick spam. | `A11Y-TC-008` / R1 | Proposed |
| **A11Y-AC-012** | **Proposed** | `A11Y-NAV-002` / Modals | TalkBack / Keyboard | *Given* `SCR-HYD-002` or `SCR-PRV-002` opens, *When* user swipes/tabs, *Then* focus stays trapped inside modal and returns to trigger on close. | `A11Y-TC-009` / R1 | Proposed |
| **A11Y-AC-013** | **Proposed** | `A11Y-ERR-002` / Forms | TalkBack ON | *Given* validation fails on submit, *When* error renders, *Then* TalkBack announces the error and directs focus to the invalid field. | `A11Y-TC-007`, `008` / R1 | Proposed |
| **A11Y-AC-014** | **Proposed** | `A11Y-FORM-002` / `SCR-WEL-001` | Unsaved note | *Given* user typed a note on `SCR-WEL-001`, *When* user taps Back, *Then* confirmation dialog warns before discarding typed text. | `A11Y-TC-007` / R1 | Proposed |
| **A11Y-AC-015** | **Proposed** | `A11Y-MOTION-001`, `.02` / All R1 | Reduce Motion ON | *Given* OS Reduce Motion is enabled, *When* navigating or logging water, *Then* animations are suppressed/instant with zero flashing loops. | `A11Y-TC-010` / R1 | Proposed |
| **A11Y-AC-016** | **Proposed** | `A11Y-NAV-001` / All R1 | External keyboard | *Given* external keyboard connected, *When* pressing Tab/Enter/Back, *Then* all controls show focus rings and activate cleanly. | `A11Y-TC-006` / R1 | Proposed |
| **A11Y-AC-017** | **Proposed** | `A11Y-TXT-001` / Small screen | `320–360dp` + `200%` | *Given* compact screen at `200%` scale, *When* viewing `SCR-HYD-001` & `SCR-HOME-001`, *Then* presets wrap cleanly and primary CTAs stay accessible. | `A11Y-TC-012` / R1 | Proposed |
| **A11Y-AC-018** | **Proposed** | `A11Y-SR-004` / `SCR-PPG-001`–`004` | PPG Flag `true` + TalkBack | *Given* PPG is validated & enabled, *When* scanning or failing signal, *Then* quality status and non-diagnostic BPM estimate announce in text. | `A11Y-TC-013` / **R1-Gated** | Proposed |
