# Design Principles

**Document ID:** DOC-10-SUP-1  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Establish 6 practical design principles guiding every visual, layout, and interaction decision for Wellness Companion.  
**Scope:** All Release 1, Conditional R1-Gated, and future R2/R3 UI design.  
**References:** `DOC-01`, `DOC-03` (`P-01`–`P-07`, `SRC-019`, `SRC-020`), `DOC-06`, `DOC-08`, `DOC-09`.  
**Assumptions:** Principles reflect unvalidated persona hypotheses (`DOC-03`) and require usability testing (`USER_RESEARCH_VALIDATION_PLAN.md`).

---

| # | Principle | Why It Matters | Design Implications | Correct Example | Mistakes to Avoid |
|---|---|---|---|---|---|
| **DP-01** | **Simplicity** | Cognitive overload causes early abandonment (`SRC-020`, `SRC-021`). | Show essential daily habits first; max 4 tabs; progressive disclosure; avoid decorative boxes around every text block. | Single-column Home showing Water, Steps, and Check-in with clear primary actions. | Cramming 6 equal-sized charts, streaks, and badges onto Home. |
| **DP-02** | **Trust & Honesty** | Users fear hidden tracking and erratic health claims (`P-03`, `P-07`, `SRC-016`). | Explain permissions before OS prompts; label estimates vs. clinical data; reject poor PPG scans instead of guessing. | Showing `"Step sensor unavailable"` instead of fake `0`; `"Wellness Estimate — Not a Medical Diagnosis"`. | Displaying unvalidated BPM numbers or hospital-style diagnostic alerts. |
| **DP-03** | **Accessibility First** | Older adults and low-vision/motor users are excluded by tiny, low-contrast UIs (`SRC-019`, `SRC-020`). | `>= 48dp` targets, `200%` font scaling without clipping, WCAG AA contrast, TalkBack labels, non-color cues. | Labeled `1–5` energy buttons with icon + text + selected border, `>= 48dp` height. | Color-only red/green dots, fixed-height cards that clip `200%` text. |
| **DP-04** | **Consistency** | Predictable layouts lower learning effort across age groups (`P-04`). | Reuse shared tokens, consistent button hierarchy, uniform Back behavior, and `DOC-08` terminology. | Primary button always Forest Green (`#173D32`); Destructive Cancel always default focus. | Changing tab names or putting Save on the left on one screen and right on another. |
| **DP-05** | **Calm Experience** | Alarming reds, guilt-tripping streaks, and bouncy animations create fatigue (`P-06`, `SRC-016`). | Warm botanical palette (`#F6F4EC`, `#173D32`, `#DDE9DF`), restrained coral (`#D99B78`), gentle feedback. | Calm `"Goal reached"` neutral completion state when water exceeds 100%. | Neon gradients, wilting-plant guilt, continuous decorative animations. |
| **DP-06** | **Human-Centered Clarity** | Diverse technical comfort levels require plain language without stereotyping (`DOC-03`). | Familiar everyday words (*Water*, *Routines*, *History*); forgiving Undo/Edit; zero jargon. | *"+250 ml"* preset button with 1-tap Undo banner. | *"Hydration Intake Deficit"* or hidden swipe-only delete gestures. |
