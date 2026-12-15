# Screen-Reader and Semantics Specification

**Document ID:** DOC-11-SUP-3  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define TalkBack (Android) and VoiceOver (iOS architectural readiness) semantics, labels, reading order, dynamic announcements, and focus management.  
**References:** `SRC-019`, `DOC-06` (`NFR-ACC-003.01`), `DOC-08`, `DOC-09`.

---

## 1. Semantic Structure & Accessible Labels
- **Headings:** Screen titles and `SectionHeader` (`CMP-FND-02`) use `accessibilityRole="header"`.
- **Tabs & Buttons:** Bottom tabs use `accessibilityRole="tab"` + `accessibilityState={{ selected }}`; buttons use `accessibilityRole="button"` + action-oriented `accessibilityLabel`.
- **Toggles & Radios:** Reminder switches use `accessibilityRole="switch"` + `accessibilityState={{ checked }}`; `UnitSelector` & `EnergyScaleSelector` use `accessibilityRole="radio"`.
- **Progress Indicators:** `ProgressBar` uses `accessibilityRole="progressbar"` with `accessibilityValue={{ min: 0, max, now }}` and paired text (`"750 of 2,000 milliliters, 38 percent"`).
- **Specific Metric Labels:**
  - *Steps:* `"Steps: 3,420 of 8,000 goal"` (or `"Steps: Unavailable, sensor not supported"`).
  - *Water:* `"Water: 1,250 of 2,000 milliliters"` + separate button `"Add 250 milliliters"`.
  - *Energy:* `"Energy level 4 of 5, Good, selected"`.
  - *History Row:* `"Monday, December 14: 3,420 steps, 1,500 milliliters water, Check-in logged"` (or `"No data recorded"`).
  - *Privacy / Destructive:* `"Delete all local data, opens confirmation dialog"`.
  - *Conditional PPG:* `"Signal quality: Hold finger still"` / `"Estimated pulse: 72 beats per minute. Wellness estimate, not a medical diagnosis"`.

## 2. Reading Order Across Key Screens
1. **Onboarding (`SCR-ONB-001`–`003`):** Header/Title -> Body/Disclaimer -> Inputs/Rationales -> Primary CTA -> Secondary Skip.
2. **Dashboard (`SCR-HOME-001`):** Greeting & Date -> Settings button -> Hero Water card (metric -> quick-add -> view details) -> Steps card -> Check-in card -> Disclaimer -> Bottom Tab Bar.
3. **Hydration (`SCR-HYD-001`):** Title -> Today's metric & progress -> Preset buttons -> Custom/Goal button -> Today's log list (newest first).
4. **Routines (`SCR-REM-001`):** Title -> Permission/Doze banner (if any) -> Hydration switch + Edit -> Movement Break switch + Edit -> Quiet Hours summary.
5. **Check-in (`SCR-WEL-001`):** Title -> Energy scale (`1` to `5`) -> Sleep (`h`, `m`) -> Notes -> Save -> Delete/Cancel.
6. **History (`SCR-HIS-001`), Settings (`SCR-SET-001`), Privacy (`SCR-PRV-001`):** Top-to-bottom grouped sections; destructive button last.

## 3. Dynamic Announcements & Focus Management
- **Controlled Announcements (`accessibilityLiveRegion="polite"`):** Announce *"Added 250 ml. Total 1,250 ml. Undo available"*, *"Goal updated"*, *"Reminder saved"*, *"Validation error: [message]"*, *"Export ready"*, and *"All local data deleted"*. **Do not** announce intermediate passive step ticks or continuous PPG frames.
- **Focus Management:**
  - *Screen push:* Focus moves to the new screen's `ScreenHeader` / title.
  - *Modal open (`SCR-HYD-002`, `SCR-PRV-002`):* Trap focus inside modal; on `SCR-PRV-002`, initial focus lands on **Cancel** (`A11Y-PRIV-001`).
  - *Modal close / Validation error:* Return focus to triggering button on close; move focus/announcement to first invalid field on error.
