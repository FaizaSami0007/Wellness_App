# Accessibility Open Issues and Decisions

**Document ID:** DOC-11-SUP-14  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Track unresolved accessibility, usability, and research-recruitment decisions without silently approving proposals.

| Issue ID | Description & Evidence | Why It Matters | Options & Recommendation *(Unapproved)* | Dependencies & Impact | Owner / Status |
|---|---|---|---|---|---|
| **A11Y-OI-001** (`DES-OI-002`) | **Contrast Corrections Awaiting Approval:** `src/theme/colors.ts` `#68766F` (`4.32:1`) and `#398568` (`4.44:1`) fail `4.5:1`; `#729783` (`2.95:1`) fails UI/text. | Blocking WCAG AA visual accessibility (`A11Y-VIS-001`). | *Recommend:* Approve `#526059`, `#4A6E5B`, and `#276B50` in `COLOR_SYSTEM.md`. | `src/theme/colors.ts` / R1 UI | Product Owner & Design / **Open** |
| **A11Y-OI-002** (`DES-OI-001`, `DES-OI-003`) | **Font Choice & Dark Mode Scope:** Native System font vs. Inter; Light-first R1 vs. Dark Mode in `app.json` (`automatic`). | Affects `200%` nonlinear scaling & contrast verification scope. | *Recommend:* Native System font + Light-mode-first in R1. | `app.json`, `TYPOGRAPHY_SYSTEM.md` / R1 | Product Owner / **Open** |
| **A11Y-OI-003** | **Approval of 10 Proposed `A11Y-*` Requirements & 8 `A11Y-AC-*` Criteria:** Live-region rules, modal focus trap, reduce-motion, and PPG screen-reader rules (`A11Y-SR-003`–`004`, `MOTION-001`–`002`, etc.). | Ensures engineering & QA agree on exact acceptance scope. | *Recommend:* Review and baseline in `DOC-06`/`DOC-11` sign-off. | `DOC-06`, `DOC-17` / R1 & R1-Gated | Product & QA / **Open** |
| **A11Y-OI-004** (`OI-008`) | **Accessibility Test Device Availability & Recruitment:** Physical TalkBack devices across small/budget OEMs and voluntary recruitment of older/assistive-tech participants (`UT-01`–`13`). | Cannot claim TalkBack/usability compliance without real device & user testing. | *Recommend:* Define physical test matrix in `DOC-17` and run ethical recruitment per `USABILITY_TEST_PLAN.md`. | `DOC-17`, `USABILITY_TEST_PLAN.md` / Pre-Release | QA Lead & UX / **Open** |
| **A11Y-OI-005** | **VoiceOver & iOS Parity Timing:** Architecture specifies `accessibilityRole`/`Label` parity (`A11Y-TC-015`), but Android is first platform (`ADR-001`). | Prevents Android-only accessibility hacks that block future iOS VoiceOver. | *Recommend:* Enforce cross-platform RN accessibility props in code reviews (`ENGINEERING_STANDARDS.md`). | `DOC-12` / R1 Arch + Future iOS | Mobile Architect / **Open** |
