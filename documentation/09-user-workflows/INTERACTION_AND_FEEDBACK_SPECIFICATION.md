# Interaction and Feedback Specification

**Document ID:** DOC-09-SUP-3  
**Parent Document:** [DOC-09 User Journeys & Screen-by-Screen Workflows](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define consistent interaction, data-entry, feedback, and anti-duplication rules across all screens.  
**Scope:** Navigation controls, buttons, forms, feedback, and repeated-tap safeguards.  
**References:** `DOC-05`, `DOC-06` (`NFR-ACC-*`, `NFR-USE-*`), `DOC-08`.  
**Assumptions & Limitations:** Timing/debounce values noted below are *recommended* proposals pending `DOC-10` / usability validation, not approved commitments.

---

## 1. Navigation Interactions
- **Bottom Tabs:** Single tap switches tab immediately; tapping active tab scrolls to top.
- **Nested Screens & System Back:** Android Back pops modal/sheet -> pops stack -> switches non-Home tab to Home -> exits from Home (with discard prompt on `SCR-WEL-001` if unsaved notes exist).
- **Duplicate Push Prevention:** Debounce stack-navigation taps *(Recommended: ~300–500ms lock while transitioning)* so rapid double-taps never push duplicate screens.

## 2. Buttons, Controls & Touch Targets
- **Minimum Size:** All interactive controls `>= 48dp x 48dp` (`NFR-ACC-001.01`).
- **Hierarchy:** Primary actions use Forest Green (`#173D32`) / high-contrast fill; Secondary actions use outlined/subtle Sage (`#729783`) surfaces; Destructive actions (`SCR-PRV-002`) are visually separated and never set as the default focus.
- **States:** Clear disabled, loading (non-blocking local spinner only if `> 100ms`), and subtle press feedback.

## 3. Data-Entry & Validation Interactions
- **Numeric Entry:** Open numeric keypad for water amounts, goals, and sleep hours/minutes; display active unit (`ml`/`oz`, `h`/`m`) beside the field.
- **Validation & Retention:** Validate on submit (or blur where helpful); on error, retain user's typed input, focus/scroll to the error, and announce via TalkBack (`NFR-ACC-003.01`).
- **Unsaved-Data Guard:** Exiting `SCR-WEL-001` with unsaved changes prompts *"Discard changes?"* / *"Keep editing"*.

## 4. Feedback & Anti-Duplication Rules
- **Water Quick-Add Anti-Duplication:** Briefly disable or coalesce rapid accidental double-taps on preset buttons *(Recommended)* and show an inline Undo banner/button (`FR-HYD-003.01`) without blocking subsequent intentional logs.
- **Form Submission:** Disable Save button while local SQLite write is in flight to prevent duplicate rows.
- **Non-Intrusive Feedback:** Confirm saves, reminder updates, and exports with concise inline/toast feedback; never show network/offline banners for local features, and avoid excessive animations (`P-04`, `SRC-020`).
