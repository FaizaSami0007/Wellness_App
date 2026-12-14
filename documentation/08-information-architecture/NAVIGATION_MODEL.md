# Navigation Model

**Document ID:** DOC-08-SUP-2  
**Parent Document:** [DOC-08 Information Architecture](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Evaluate navigation patterns and define the global/local navigation rules for Wellness Companion.  
**Scope:** Primary tabs, stack/modal hierarchy, Android back behavior, and invalid-route handling.  
**References:** `DOC-03` (`P-04`, `SRC-019`, `SRC-020`), `DOC-05`, `DOC-06`.

---

## 1. Navigation Pattern Evaluation

| Pattern | Advantages | Disadvantages | Verdict |
|---|---|---|---|
| **Bottom Tabs (4 destinations)** | Flat, predictable, 1-tap switching, no hidden drawer (`SRC-020`) | Overcrowded if > 5 tabs | **Selected for Primary Navigation** (4 tabs) |
| **Hamburger / Side Drawer** | Holds many items | Hidden discoverability, extra tap, poor motor ergonomics | **Rejected** for R1 |
| **Stack Navigation** | Natural Android back-button support for drill-downs & Settings | Deep nesting causes disorientation | **Selected for Secondary Views** (max 2 levels deep) |
| **Modal / Bottom Sheet / Dialog** | Keeps context for quick edits (custom water, delete confirmation) | Overuse breaks back-stack mental model | **Selected for Focused Tasks & Confirmations** |

## 2. Recommended Navigation Architecture & Rationale
- **Primary Bottom Tabs (4):** `Home`, `Water`, `Routines`, `History` *(daily/frequent destinations)*.
- **Why History is Primary & Settings is Secondary:**
  - **History (`Tab 4`):** Reviewing recent days is a core habit loop (`US-HIS-001`, `P-04`, `P-06`) and anchors R2 Trends/PDFs without future tab changes (`IA-OI-001` notes renaming scaffold `insights` -> `History` in R1).
  - **Reminders (`Tab 3` — Routines):** Frequent schedule/quiet-hours adjustments and R2 expansion (`Meds`, `Eye-strain`, `Breathing`).
  - **Settings (`Secondary Stack` from Home header):** Configured infrequently (`US-SET-001`), keeping the bottom bar focused on daily wellness (`4` tabs).
- **Deep Linking:** Not required in R1; recorded as future consideration (`IA-OI-003`).

## 3. Global, Local & Back-Stack Behavior
- **Global Tabs:** Tapping an inactive tab switches immediately; tapping the active tab scrolls to top. Tab bar hides on Onboarding, Settings/Privacy stacks, and Conditional PPG scanner.
- **Android System Back:** Pops modal/sheet -> pops stack screen -> switches non-Home tab back to `Home` -> exits app from `Home` (or prompts discard on `SCR-WEL-001` if unsaved notes exist, `FR-WEL-001.01`).
- **Restart Restoration:** App always evaluates `onboarding_completed` on launch (`SCR-ONB-001` if incomplete; `SCR-HOME-001` if complete) rather than restoring mid-scan or modal states.
- **Invalid / Unavailable Destinations:** Unrecognized routes or gated `/heart-rate` when flag is `false` render a safe fallback or redirect to `SCR-HOME-001` (`FR-PPG-001.01`).
