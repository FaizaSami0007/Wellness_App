# Accessibility and Usability Test Strategy

**Document ID:** DOC-16-SUP-07 (`DOC16-08`)  
**Parent Document:** [DOC-16 Engineering Quality, Testing & Release Strategy](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Cross-Reference:** `DOC-11` (`A11Y-TC-001`–`015`, `UT-01`–`13`, `A11Y-OI-001`–`005`).

---

## 1. Automated & Physical Accessibility Verification (`Not Tested`)

Visual inspection alone does **not** prove accessibility compliance. Release 1 requires executing `DOC-11`'s `A11Y-TC-001`–`015` across:
- **TalkBack (Physical Android):** Logical focus order, meaningful `accessibilityLabel`s, semantic roles/states, polite dynamic announcements (`useHydration`), zero unlabeled icon buttons.
- **VoiceOver Readiness:** Code-level `accessibilityRole`/`Label` parity review for iOS portability (`A11Y-OI-005`).
- **Dynamic Text (`200%` Font Scale) & Small Screens (`320–360dp`):** Zero clipped health metrics or overlapping buttons; `48dp+` touch targets.
- **Contrast & Motion:** WCAG AA (`4.5:1` / `3:1`) re-verification after `DES-OI-002` / `A11Y-OI-001` fixes, plus `AccessibilityInfo.isReduceMotionEnabled()` and `reduced_motion_override`.

## 2. Moderated Usability Evaluation (`UT-01`–`13`, `Not Tested`)

- **Participants (`A11Y-OI-004`):** Diverse age groups including older adults and first-time wellness app users (`P-01`–`P-07`).
- **Core Tasks:** Onboarding, Dashboard comprehension, logging water (`<= 2` taps), viewing activity/history, creating/disabling reminders, exporting data, and confirming full wipe.
- **Metrics:** Task completion rate, error/recovery rate, time-on-task, and qualitative clarity feedback.
