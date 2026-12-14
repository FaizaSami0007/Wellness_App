# Accessibility Design Specification

**Document ID:** DOC-10-SUP-8  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Translate `DOC-03` (`P-04`, `SRC-019`, `SRC-020`) and `DOC-06` (`NFR-ACC-001`–`004`) into concrete UI design rules and a pre-implementation review checklist.  
**References:** `COLOR_SYSTEM.md`, `TYPOGRAPHY_SYSTEM.md`, `SPACING_LAYOUT_AND_GRID.md`.

---

## 1. Core Accessibility Design Rules
- **Touch Targets (`NFR-ACC-001.01`):** `>= 48dp x 48dp` interactive bounds with `>= 8dp` gap; single-tap interactions only.
- **200% Text Scaling (`NFR-ACC-002.01`):** Flexible `minHeight` containers, wrapping labels, and `tabular-nums` so metrics and buttons never clip at `200%` Android font scale.
- **Screen Readers (`NFR-ACC-003.01`):** Logical top-to-bottom focus order; action-oriented `accessibilityLabel`; explicit `accessibilityRole` (`button`, `header`, `tab`, `switch`, `progressbar`, `radio`); live-region error/undo announcements.
- **Contrast & Non-Color Cues (`NFR-ACC-004.01`, `.02`):** Enforce calculated WCAG AA tokens (`COLOR_SYSTEM.md`); pair every color state with text, icon, or border.
- **Destructive Dialogs (`SCR-PRV-002`):** Default initial focus on **Cancel**; explicit non-color irreversibility warning.
- **Supporting All Ages Without Stereotyping:** Clear visual hierarchy, familiar words, and zero hidden gestures benefit everyone—never segregate users into a separate "senior mode".

## 2. Pre-Release Accessibility Design Checklist *(Not Yet Executed)*
- [ ] All interactive controls verified `>= 48dp x 48dp` in layout bounds.
- [ ] All 15 R1 screens inspected at `100%`, `150%`, and `200%` Android font scale with `0` clipped text.
- [ ] Full TalkBack traversal completed across `SCR-ONB-001`–`SCR-PRV-002`.
- [ ] Color contrast verified against `COLOR_SYSTEM.md` (`#526059`, `#4A6E5B`, `#276B50` approved).
- [ ] Grayscale / color-blindness check confirms `0` color-only indicators.
- [ ] Reduced-motion mode verified.
