# Design Open Issues and Decisions

**Document ID:** DOC-10-SUP-12  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Record unresolved design system choices and contrast-remediation proposals requiring Product Owner or Engineering approval.

| Issue ID | Question | Evidence / Reference | Options | Recommendation *(Unapproved)* | Dependencies & Impact | Owner | Status |
|---|---|---|---|---|---|---|---|
| **DES-OI-001** | **Font Family Selection:** Native System (`Roboto`/`SF Pro`) vs. bundled `Inter`. | `TYPOGRAPHY_SYSTEM.md`, `P-05`, `SRC-018` | A) Native System font; B) Bundle `Inter` via `expo-font`. | **Option A (Native System)** for zero bundle overhead, instant startup, and future Urdu RTL readiness (`PD-006`). | `NFR-PERF-001`, `PD-006` / Affects `AppText` | Product Owner & UX | **Open** |
| **DES-OI-002** | **WCAG AA Color Contrast Adjustments:** `src/theme/colors.ts` `#68766F` on `#F6F4EC` (`4.32:1`) and `#398568` on `#FFFFFF` (`4.44:1`) fall below `4.5:1`; `#729783` on `#F6F4EC` is `2.95:1`. | Calculated in `COLOR_SYSTEM.md`, `NFR-ACC-004.01` | A) Adopt proposed `#526059` (`6.00:1`), `#4A6E5B` (`5.19:1`), and `#276B50` (`6.35:1`); B) Keep current hexes. | **Option A** to achieve verified WCAG AA compliance before UI implementation. | `src/theme/colors.ts`, `DOC-11` / Accessibility compliance | Product Owner & Design | **Open** |
| **DES-OI-003** | **Dark Mode Scope:** `app.json` has `userInterfaceStyle: "automatic"`, while `src/theme/colors.ts` defines light-palette tokens only. | `app.json`, `COLOR_SYSTEM.md` | A) Light-mode-first in R1 (set explicit light theme) and defer Dark Mode to R2; B) Design full dark palette in R1. | **Option A:** Focus R1 on one thoroughly contrast-tested light palette (`#F6F4EC`) to avoid untested dark-mode regressions. | `app.json`, `DOC-11` / R1 vs R2 effort | Product Owner | **Open** |
| **DES-OI-004** | **Icon Library Choice:** Select vector icon package compatible with Expo SDK 54. | `ICONOGRAPHY_AND_ILLUSTRATION.md`, `package.json` | A) `@expo/vector-icons` (`Ionicons`/`Feather` bundled in Expo); B) `lucide-react-native` (`react-native-svg`). | **Option A (`@expo/vector-icons`)** to avoid extra dependencies (`ENGINEERING_STANDARDS.md`). | `package.json`, `DOC-12` / Bundle size | Mobile Architect | **Open** |
| **DES-OI-005** | **UI Component Library vs. Custom Primitives:** Build thin custom accessible primitives vs. adopting a third-party UI kit. | `COMPONENT_DESIGN_SPECIFICATION.md`, `ENGINEERING_STANDARDS.md` | A) Custom `StyleSheet` primitives in `src/components/`; B) Third-party UI library. | **Option A (Custom Primitives)** for full `48dp`/`200%` scaling control and zero dependency bloat. | `DOC-12`, `NFR-MNT-001` / Maintainability | Mobile Architect | **Open** |
| **DES-OI-006** | **Upstream Pending Decisions:** `PD-001`, `PD-002` (PPG gate & Home pulse card `IA-OI-002`), `PD-006`, `IA-OI-001` (Tab 4 `History` vs `Insights`). | `DOC-01`, `DOC-02`, `DOC-08` | Preserve pending statuses. | Resolve via Product Owner sign-off before implementation. | All R1 UI screens | Product Owner | **Pending** |
