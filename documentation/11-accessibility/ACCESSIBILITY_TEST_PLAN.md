# Accessibility Test Plan

**Document ID:** DOC-11-SUP-11  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define manual, automated, device-matrix, and regression accessibility test cases (`A11Y-TC-001`–`015`).  
**Honesty Note:** Automated checks cannot verify reading order, meaningfulness of labels, or cognitive clarity; manual TalkBack/200%-scale testing is mandatory.

---

## 1. Accessibility Test Cases (15 Planned Cases — *Not Yet Executed*)

| Test ID | Type | Scope & Procedure | Pass Criteria |
|---|---|---|---|
| **A11Y-TC-001** | Manual (TalkBack) | Traverse all 15 R1 screens via Android TalkBack swipe navigation. | Logical reading order; `0` unlabeled controls; `0` decorative icons read. |
| **A11Y-TC-002** | Manual (TalkBack) | Verify semantic roles (`header`, `tab`, `button`, `switch`, `radio`, `progressbar`). | All roles and `selected`/`checked` states announced accurately. |
| **A11Y-TC-003** | Manual (Dynamic Text) | Inspect all 15 R1 screens at `100%`, `150%`, `175%`, and `200%` Android font scale. | `0` clipped/overlapping texts; `0` hidden primary buttons. |
| **A11Y-TC-004** | Manual + Inspector | Measure touch targets & spacing on all 15 R1 screens via Android Layout Bounds. | `100%` interactive targets `>= 48dp x 48dp` with `>= 8dp` gap. |
| **A11Y-TC-005** | Automated + Manual | Calculate contrast ratios for all implemented color pairs & inspect grayscale mode. | Normal text `>= 4.5:1`, large/UI `>= 3.0:1`; `0` color-only statuses. |
| **A11Y-TC-006** | Manual (Keyboard) | Navigate all R1 screens with external Bluetooth/USB keyboard (Tab/Enter/Esc/Back). | Logical focus order; visible focus rings; `0` keyboard traps. |
| **A11Y-TC-007** | Manual (Forms) | Test `SCR-ONB-002`, `SCR-HYD-002`, `SCR-WEL-001`, `SCR-REM-002` with invalid & unsaved inputs. | Errors announced via TalkBack; input retained; unsaved guard prompts. |
| **A11Y-TC-008** | Manual (Live Regions) | Log water, update goal, save reminder, export data with TalkBack ON. | Polite announcements fire on key actions; passive step ticks silent. |
| **A11Y-TC-009** | Manual (Dialogs) | Open `SCR-HYD-002` and `SCR-PRV-002` with TalkBack & keyboard. | Focus trapped inside modal; `SCR-PRV-002` focuses **Cancel** first; returns focus on close. |
| **A11Y-TC-010** | Manual (Motion) | Enable Android `Remove animations` / `Reduce Motion` and run core flows. | Transitions/bars update without jarring motion; `0` flashing loops. |
| **A11Y-TC-011** | Manual (Offline/Perm) | Test airplane mode & denied Activity/Notification permissions with TalkBack. | Fallback cards & OS Settings links accessible; `0` network errors. |
| **A11Y-TC-012** | Manual (Small Screen) | Run R1 suite on compact Android screen (`320–360dp` width) at `150%`–`200%` scale. | Presets wrap cleanly; `0` horizontal scroll traps. |
| **A11Y-TC-013** | Manual (Gated PPG) | *Only if PPG enabled (`PD-002`):* Run `SCR-PPG-001`–`004` with TalkBack. | Text/audio quality cues & non-diagnostic estimate announced (`A11Y-SR-004`). |
| **A11Y-TC-014** | Automated (Jest/RNTL) | Component unit tests asserting `accessibilityLabel`, `accessibilityRole`, `minHeight >= 48`. | `100%` primitive components pass automated label/role assertions. |
| **A11Y-TC-015** | Architectural (iOS) | Code review of `src/components/` for cross-platform `accessibilityRole`/`Label` parity. | Zero Android-only accessibility hacks blocking future VoiceOver QA. |

## 2. Proposed Android Test Matrix & Regression Triggers
- **Proposed Matrix (`OI-008`):** Small budget Android + standard mid-range Android + large/Samsung Android across TalkBack ON/OFF, `100%`/`200%` scale, airplane mode, and granted/denied permissions.
- **Regression Triggers:** Re-run `A11Y-TC-001`–`014` after any screen redesign, component change, navigation change, typography/theme update, or Expo/RN dependency upgrade.
