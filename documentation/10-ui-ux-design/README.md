# UI/UX Design System Specification (DOC-10)

**Document ID:** DOC-10  
**Version:** 1.0  
**Status:** **Draft** *(Pending Product Owner & Design Review)*  
**Date:** 2026-12-14  
**Purpose:** Define a calm, accessible, human-centered UI/UX Design System for Wellness Companion grounded in `DOC-01`–`DOC-09`.  
**Scope:** Release 1 MVP (`15` screens), Conditional R1-Gated PPG (`4` screens), and Deferred R2/R3 design boundaries (`9` screens). Documentation only; no code or theme files modified.  
**Supporting Deliverables:** [DESIGN_PRINCIPLES.md](./DESIGN_PRINCIPLES.md) \| [COLOR_SYSTEM.md](./COLOR_SYSTEM.md) \| [TYPOGRAPHY_SYSTEM.md](./TYPOGRAPHY_SYSTEM.md) \| [SPACING_LAYOUT_AND_GRID.md](./SPACING_LAYOUT_AND_GRID.md) \| [COMPONENT_DESIGN_SPECIFICATION.md](./COMPONENT_DESIGN_SPECIFICATION.md) \| [ICONOGRAPHY_AND_ILLUSTRATION.md](./ICONOGRAPHY_AND_ILLUSTRATION.md) \| [MOTION_AND_MICROINTERACTIONS.md](./MOTION_AND_MICROINTERACTIONS.md) \| [ACCESSIBILITY_DESIGN_SPECIFICATION.md](./ACCESSIBILITY_DESIGN_SPECIFICATION.md) \| [SCREEN_DESIGN_GUIDELINES.md](./SCREEN_DESIGN_GUIDELINES.md) \| [DESIGN_TOKENS_AND_IMPLEMENTATION_MAPPING.md](./DESIGN_TOKENS_AND_IMPLEMENTATION_MAPPING.md) \| [DESIGN_SYSTEM_VALIDATION_AND_TRACEABILITY.md](./DESIGN_SYSTEM_VALIDATION_AND_TRACEABILITY.md) \| [DESIGN_OPEN_ISSUES_AND_DECISIONS.md](./DESIGN_OPEN_ISSUES_AND_DECISIONS.md)  
**Upstream Baselines:** [DOC-01](../01-product-vision/README.md) – [DOC-09](../09-user-workflows/README.md)

---

## 1. Executive Summary
`DOC-10` establishes a cohesive design system for Wellness Companion built on its warm botanical palette (`#173D32`, `#729783`, `#DDE9DF`, `#F6F4EC`, `#D99B78`), **6** design principles, **20** semantic color tokens (with calculated WCAG AA contrast checks), **11** typography tokens, **9** spacing/radius tokens, **20** reusable components, restrained motion, and screen guidelines for all **15** R1 screens.

## 2. Design System Purpose & Product Visual Identity
Creates a calm, trustworthy, non-clinical everyday notebook feel—avoiding neon gradients, hospital dashboards, glassmorphism, decorative card clutter, and AI-themed tropes.

## 3. Design Principles (`DP-01`–`DP-06`)
Simplicity, Trust & Honesty, Accessibility First, Consistency, Calm Experience, and Human-Centered Clarity are detailed with do/don't examples in [DESIGN_PRINCIPLES.md](./DESIGN_PRINCIPLES.md).

## 4. Target Users and Usability Needs
Serves `P-01`–`P-06` in R1 (`<= 2`-tap water logging, `< 30s` check-ins, offline clarity) and `P-04` accessibility baseline (`>= 48dp` targets, `200%` font scaling, TalkBack, non-color cues) without age stereotyping.

## 5. Color System Overview & Contrast Findings
Preserves all 5 established brand colors in [COLOR_SYSTEM.md](./COLOR_SYSTEM.md). **Calculated WCAG AA audit:** `#173D32` (`10.90:1` on `#F6F4EC`) and `#20332B` (`12.15:1` on `#F6F4EC`) pass AAA; however, existing `src/theme/colors.ts` `textSecondary` (`#68766F`, `4.32:1`) and `success` (`#398568`, `4.44:1`) fall below `4.5:1`, and `#729783` (`2.95:1`) / `#D99B78` (`2.36:1`) fail text contrast. Proposed AA-compliant replacements (`#526059`, `#4A6E5B`, `#276B50`) are logged in `DES-OI-002`.

## 6. Typography Overview
Recommends **Native System Sans-Serif** (`DES-OI-001`) across **11** proposed `type.*` tokens (`12sp`–`28sp`) with `tabular-nums`, flexible `minHeight` containers, and `200%` scaling support in [TYPOGRAPHY_SYSTEM.md](./TYPOGRAPHY_SYSTEM.md).

## 7. Spacing and Layout Overview
Defines a `4dp`/`8dp` spacing scale (`space.xxs`–`xxl`, `radius.card`/`button`), safe-area scrolling, single-column rhythm, compact-screen adaptation (`320–360dp`), and `>= 48dp` touch targets in [SPACING_LAYOUT_AND_GRID.md](./SPACING_LAYOUT_AND_GRID.md).

## 8. Component Architecture
Specifies **20** reusable components across Foundations, Navigation, Data, Inputs, Feedback, Wellness, and Conditional PPG in [COMPONENT_DESIGN_SPECIFICATION.md](./COMPONENT_DESIGN_SPECIFICATION.md).

## 9. Iconography, Motion & Accessibility
- **Icons & Illustrations:** Clean 24dp rounded-stroke icons (filled active tab, outlined inactive) paired with labels; restrained botanical accents without mascots ([ICONOGRAPHY_AND_ILLUSTRATION.md](./ICONOGRAPHY_AND_ILLUSTRATION.md)).
- **Motion:** **6** restrained microinteraction specs (`80–300ms`) respecting OS reduced-motion ([MOTION_AND_MICROINTERACTIONS.md](./MOTION_AND_MICROINTERACTIONS.md)).
- **Accessibility:** Full `48dp+`, `200%` scaling, TalkBack, WCAG AA, and Cancel-first dialog rules + pre-release checklist in [ACCESSIBILITY_DESIGN_SPECIFICATION.md](./ACCESSIBILITY_DESIGN_SPECIFICATION.md).

## 10. Screen-Specific Guidelines & Release Boundaries
- **R1 (`15` screens) & Home Dashboard:** Unequal-prominence Home hierarchy (Hero Water Card -> Steps -> Check-in) and full R1 screen guidelines in [SCREEN_DESIGN_GUIDELINES.md](./SCREEN_DESIGN_GUIDELINES.md).
- **Conditional PPG (`4` screens):** Isolated (`CMP-PPG-01`), gated behind `PD-002` & `OI-007`.
- **Deferred R2/R3 (`9` screens):** Excluded from R1; extend existing tabs/stacks later.

## 11. Design Tokens & React Native Mapping
Token naming, example TypeScript representation, and `StyleSheet`/Theme-provider mapping are in [DESIGN_TOKENS_AND_IMPLEMENTATION_MAPPING.md](./DESIGN_TOKENS_AND_IMPLEMENTATION_MAPPING.md).

## 12. Validation, Traceability & Open Decisions
- **Traceability:** Full mapping to `DOC-01`–`DOC-09` in [DESIGN_SYSTEM_VALIDATION_AND_TRACEABILITY.md](./DESIGN_SYSTEM_VALIDATION_AND_TRACEABILITY.md).
- **Open Decisions:** `DES-OI-001`–`006` in [DESIGN_OPEN_ISSUES_AND_DECISIONS.md](./DESIGN_OPEN_ISSUES_AND_DECISIONS.md), preserving `PD-001`, `PD-002`, `PD-006`.
- **Next Phase:** Informs [DOC-11 (Accessibility & Usability Specification)](../11-accessibility/README.md).
