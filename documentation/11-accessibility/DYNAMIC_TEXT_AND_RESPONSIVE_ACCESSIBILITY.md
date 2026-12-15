# Dynamic Text and Responsive Accessibility

**Document ID:** DOC-11-SUP-6  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Specify layout behavior across `100%`–`200%` system font scaling and varied Android screen sizes.  
**References:** `SRC-019`, `NFR-ACC-002.01`, `NFR-COMP-001.02`, `DOC-10` (`TYPOGRAPHY_SYSTEM.md`, `SPACING_LAYOUT_AND_GRID.md`).

---

## 1. Scaling Behavior (`100%`, `125%`, `150%`, `175%`, `200%`)
- **Text Wrapping & Dynamic Height (`A11Y-TXT-001`, `.02`):** Every `AppText`, `AppButton`, and `MetricCard` uses `minHeight` (never fixed `height`) and allows multi-line wrapping so labels expand vertically at `150%`–`200%`.
- **Metric Displays:** Use `tabular-nums` and stack metric + unit vertically if needed on narrow screens rather than truncating numbers (`...`).
- **Navigation Labels (`BottomTabBar`):** Keep concise 1-word labels (*Home*, *Water*, *Routines*, *History*) and test at `200%` scale with nonlinear Android scaling (`SRC-019`) so tab labels remain legible.
- **Inputs & Modals (`SCR-HYD-002`, `SCR-WEL-001`, `SCR-PRV-002`):** Place labels *above* inputs (never beside) and wrap modals in scrollable containers so `200%` text + open keyboard never hide Save/Cancel buttons.

## 2. Screen-Size Matrix *(Target Profiles — No Universal Device Claim)*
- **Small Android Phones:** Use `16dp` horizontal margins, wrap preset chips onto 2 rows, keep `>= 48dp` targets.
- **Standard & Large Android Phones:** Single-column `ScrollView` with `24dp` horizontal margin.
- **Tablets (Future/Secondary):** Constrain readable line length (`maxWidth: 600dp` centered) to prevent overly wide cards.
- **Pass Condition:** `0` clipped essential texts, `0` overlapping controls, `0` inaccessible horizontal scrolling, and `0` hidden primary actions at `200%` scale.
