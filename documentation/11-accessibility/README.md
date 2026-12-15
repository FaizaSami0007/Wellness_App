# Accessibility & Usability Specification (DOC-11)

**Document ID:** DOC-11  
**Version:** 1.0  
**Status:** **Draft** *(Pending Product Owner, Design & QA Review)*  
**Date:** 2026-12-15  
**Purpose:** Define measurable accessibility requirements, HCI usability heuristics, screen-reader/motor/cognitive/dynamic-text rules, and verification plans for Wellness Companion.  
**Scope:** Release 1 MVP (`15` screens), Conditional R1-Gated PPG (`4` screens), and architectural readiness for R2/R3. Documentation only; no code modified and no compliance claimed yet.  
**Supporting Deliverables:** [ACCESSIBILITY_REQUIREMENTS_CATALOGUE.md](./ACCESSIBILITY_REQUIREMENTS_CATALOGUE.md) \| [VISUAL_ACCESSIBILITY_SPECIFICATION.md](./VISUAL_ACCESSIBILITY_SPECIFICATION.md) \| [SCREEN_READER_AND_SEMANTICS_SPECIFICATION.md](./SCREEN_READER_AND_SEMANTICS_SPECIFICATION.md) \| [MOTOR_AND_TOUCH_ACCESSIBILITY.md](./MOTOR_AND_TOUCH_ACCESSIBILITY.md) \| [COGNITIVE_ACCESSIBILITY_AND_CONTENT_GUIDELINES.md](./COGNITIVE_ACCESSIBILITY_AND_CONTENT_GUIDELINES.md) \| [DYNAMIC_TEXT_AND_RESPONSIVE_ACCESSIBILITY.md](./DYNAMIC_TEXT_AND_RESPONSIVE_ACCESSIBILITY.md) \| [MOTION_AND_SENSORY_ACCESSIBILITY.md](./MOTION_AND_SENSORY_ACCESSIBILITY.md) \| [SCREEN_BY_SCREEN_ACCESSIBILITY_MATRIX.md](./SCREEN_BY_SCREEN_ACCESSIBILITY_MATRIX.md) \| [USABILITY_HEURISTICS_AND_EVALUATION.md](./USABILITY_HEURISTICS_AND_EVALUATION.md) \| [USABILITY_TEST_PLAN.md](./USABILITY_TEST_PLAN.md) \| [ACCESSIBILITY_TEST_PLAN.md](./ACCESSIBILITY_TEST_PLAN.md) \| [ACCESSIBILITY_ACCEPTANCE_CRITERIA.md](./ACCESSIBILITY_ACCEPTANCE_CRITERIA.md) \| [ACCESSIBILITY_AND_USABILITY_TRACEABILITY.md](./ACCESSIBILITY_AND_USABILITY_TRACEABILITY.md) \| [ACCESSIBILITY_OPEN_ISSUES_AND_DECISIONS.md](./ACCESSIBILITY_OPEN_ISSUES_AND_DECISIONS.md)  
**Upstream Baselines:** [DOC-01](../01-product-vision/README.md) – [DOC-10](../10-ui-ux-design/README.md)

---

## 1. Executive Summary
`DOC-11` establishes **24** accessibility requirements (**14** existing `DOC-06` obligations + **10** proposed additions), **18** Given/When/Then acceptance criteria (`A11Y-AC-001`–`018`), **15** planned accessibility test cases (`A11Y-TC-001`–`015`), **10** usability heuristic evaluations, and a **13-task** moderated usability test plan (`UT-01`–`13`).

## 2. Purpose, Scope & Objectives
- **Accessibility Objectives:** Ensure users with diverse visual, motor, cognitive, and sensory needs can operate core R1 features via TalkBack, `200%` text scaling, `>= 48dp` touch targets, WCAG AA contrast, and single-tap navigation.
- **Usability Objectives:** Enable first-time users and diverse age groups to complete core habits (`<= 2`-tap water logging, `< 30s` check-in) with zero jargon, forgiving undo/edit, and safe destructive confirmations.

## 3. Target User Groups, Principles & Applicable Standards
Serves `DOC-03` primary personas (`P-01`–`P-06`), accessibility baseline (`P-04`), and gated PPG (`P-07`) without age stereotyping. Grounded in Android Accessibility Guidelines (`SRC-019`), MOLD-US mHealth usability research (`SRC-020`), WCAG 2.1/2.2 AA (`4.5:1` normal text, `3.0:1` large/UI), and [ENGINEERING_STANDARDS.md](../../ENGINEERING_STANDARDS.md).

## 4. Accessibility Specifications Summary
- **Visual & Contrast ([VISUAL_ACCESSIBILITY_SPECIFICATION.md](./VISUAL_ACCESSIBILITY_SPECIFICATION.md)):** Re-confirms `DOC-10` audit—`#173D32`/`#20332B` pass AAA, while scaffold `#68766F` (`4.32:1`), `#398568` (`4.44:1`), `#729783` (`2.95:1`), and `#D99B78` (`2.36:1`) fail text contrast; AA fixes (`#526059`, `#4A6E5B`, `#276B50`) await `DES-OI-002`. Zero color-only meanings.
- **Screen Readers ([SCREEN_READER_AND_SEMANTICS_SPECIFICATION.md](./SCREEN_READER_AND_SEMANTICS_SPECIFICATION.md)):** Semantic roles, metric labels, reading order, polite live announcements (no step-tick spam), modal focus trapping, and Cancel-first destructive focus.
- **Motor & Touch ([MOTOR_AND_TOUCH_ACCESSIBILITY.md](./MOTOR_AND_TOUCH_ACCESSIBILITY.md)):** `>= 48dp x 48dp` targets, `>= 8dp` spacing, zero gesture-locked tasks, rapid-tap debounce, and keyboard Tab/Enter/Back navigation.
- **Cognitive & Content ([COGNITIVE_ACCESSIBILITY_AND_CONTENT_GUIDELINES.md](./COGNITIVE_ACCESSIBILITY_AND_CONTENT_GUIDELINES.md)):** Plain `DOC-08` labels, `<= 2` stack depth, retained form inputs on error, and before/after plain-language copy examples.
- **Dynamic Text & Responsive ([DYNAMIC_TEXT_AND_RESPONSIVE_ACCESSIBILITY.md](./DYNAMIC_TEXT_AND_RESPONSIVE_ACCESSIBILITY.md)):** `100%`–`200%` font scaling with flexible `minHeight`, wrapping labels, `tabular-nums`, and compact (`320–360dp`) adaptation.
- **Motion & Sensory ([MOTION_AND_SENSORY_ACCESSIBILITY.md](./MOTION_AND_SENSORY_ACCESSIBILITY.md)):** Respects OS Reduce Motion, zero flashing/decorative loops, optional minimal haptics.
- **Screen-by-Screen Matrix ([SCREEN_BY_SCREEN_ACCESSIBILITY_MATRIX.md](./SCREEN_BY_SCREEN_ACCESSIBILITY_MATRIX.md)):** Covers all **15** R1 screens and isolates **4** Conditional R1-Gated PPG screens.

## 5. Usability Evaluation & Verification Plans
- **Heuristics ([USABILITY_HEURISTICS_AND_EVALUATION.md](./USABILITY_HEURISTICS_AND_EVALUATION.md)):** Evaluates Nielsen's 10 heuristics + Shneiderman's rules across actual R1 screens.
- **Usability Test Plan ([USABILITY_TEST_PLAN.md](./USABILITY_TEST_PLAN.md)):** Proposed `10–15` participant moderated study across `13` core tasks (`UT-01`–`13`); zero fabricated results.
- **Accessibility Test Plan ([ACCESSIBILITY_TEST_PLAN.md](./ACCESSIBILITY_TEST_PLAN.md)):** `15` test cases (`A11Y-TC-001`–`015`) combining mandatory manual TalkBack/`200%`-scale/keyboard/device-matrix QA with automated label/role/contrast checks.

## 6. Acceptance Criteria, Traceability, Release Priorities & Open Decisions
- **Acceptance Criteria:** `18` Given/When/Then criteria (`A11Y-AC-001`–`018`) in [ACCESSIBILITY_ACCEPTANCE_CRITERIA.md](./ACCESSIBILITY_ACCEPTANCE_CRITERIA.md).
- **Traceability:** Full mapping in [ACCESSIBILITY_AND_USABILITY_TRACEABILITY.md](./ACCESSIBILITY_AND_USABILITY_TRACEABILITY.md) (flagging `A11Y-VIS-001` as *Partial* pending `DES-OI-002`).
- **Open Decisions:** `A11Y-OI-001`–`005` in [ACCESSIBILITY_OPEN_ISSUES_AND_DECISIONS.md](./ACCESSIBILITY_OPEN_ISSUES_AND_DECISIONS.md), preserving `PD-001`, `PD-002`, `PD-006`.
- **Next Phase:** Informs [DOC-12 (System Architecture & Technology Stack)](../12-system-architecture/README.md).
