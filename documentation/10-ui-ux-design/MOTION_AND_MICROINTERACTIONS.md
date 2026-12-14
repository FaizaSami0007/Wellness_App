# Motion and Microinteractions

**Document ID:** DOC-10-SUP-7  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Specify calm, restrained motion tokens and reduced-motion behavior.  
**References:** `DOC-06` (`NFR-PERF-001.03`), `DOC-09` (`INTERACTION_AND_FEEDBACK_SPECIFICATION.md`).  
**Assumptions:** All duration values are **proposed design recommendations** subject to usability and performance validation.

| Interaction | Purpose | Proposed Duration | Easing | Reduced-Motion Behavior |
|---|---|---|---|---|
| **Stack / Modal Transition** | Orient user spatially | `200–250ms` | Standard ease-out | Instant cross-fade (`<= 100ms`) or none |
| **Button Press Feedback** | Confirm tap | `80–120ms` opacity/tint | Linear / ease-out | Immediate tint change only |
| **Water Progress Update** | Smoothly reflect logged intake | `200–300ms` | Ease-out | Instant width update |
| **Inline Banner (Undo/Saved)** | Non-blocking confirmation | `150–200ms` fade-in | Ease-out | Instant appear/disappear |
| **Dialog Appearance** | Focus attention safely | `150–200ms` fade | Ease-out | Instant appear |
| **PPG Scan Progress *(Gated)*** | Show active capture | Steady progress bar | Linear | Static numeric/text progress |

**Prohibited Motion:** No continuous decorative loops, no bouncy spring celebrations, no confetti, and no animations that block or delay `<= 2`-tap logging. Respect OS `AccessibilityInfo.isReduceMotionEnabled()`.
