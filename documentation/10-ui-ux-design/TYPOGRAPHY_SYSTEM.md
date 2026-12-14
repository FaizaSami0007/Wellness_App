# Typography System

**Document ID:** DOC-10-SUP-3  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define the readable, 200%-scalable typography scale and font strategy for Wellness Companion.  
**References:** `DOC-03` (`P-04`, `SRC-019`, `SRC-020`), `DOC-06` (`NFR-ACC-002.01`).  
**Assumptions:** Exact `fontSize` / `lineHeight` values are **proposed design tokens** subject to 200% font-scaling QA and usability validation (`DES-OI-001`).

---

## 1. Font Family Recommendation
- **Recommended Primary Font:** **Native System Sans-Serif** (`Roboto` on Android, `SF Pro` on iOS via React Native default `System` font).
  - *Rationale:* Zero extra bundle size, zero custom font loading flash, optimal OS rendering for non-Latin/future Urdu RTL (`PD-006`), and native alignment with Android nonlinear font scaling (`SRC-019`).
  - *Alternative (`DES-OI-001`):* `Inter` (optional if brand differentiation is prioritized later, requiring `expo-font` and bundling).

## 2. Typography Scale (11 Proposed Tokens)

| Token | Role | Font Family | Size (`sp`) | Weight | Line Height | Letter Spacing | Usage & Accessibility Behavior |
|---|---|---|---|---|---|---|---|
| `type.displayTitle` | Large Screen Title | System | `28` | `700` (Bold) | `36` | `-0.3` | Onboarding & Home hero heading; wraps cleanly at `200%`. |
| `type.screenTitle` | Screen Title | System | `24` | `700` (Bold) | `32` | `-0.2` | Top-level tab & stack screen titles (`Water`, `Routines`, `History`, `Settings`). |
| `type.sectionHeading` | Section Heading | System | `18` | `600` (SemiBold) | `26` | `0` | Group headers (*Today's Summary*, *Quiet Hours*); `accessibilityRole="header"`. |
| `type.cardHeading` | Card Heading | System | `16` | `600` (SemiBold) | `22` | `0` | Card titles (*Steps*, *Water*, *Daily Check-in*). |
| `type.metricValue` | Numeric Metric | System | `28` | `700` (Bold) | `34` | `0` | Step count, water total, BPM estimate; uses `tabular-nums` (`fontVariant: ['tabular-nums']`). |
| `type.body` | Body Text | System | `16` | `400` (Regular) | `24` | `0` | Primary readable prose, onboarding copy, privacy summary. |
| `type.bodySupporting` | Supporting Text | System | `14` | `400` (Regular) | `20` | `0` | Secondary hints, timestamps, carry-location notes. |
| `type.caption` | Caption / Eyebrow | System | `12` | `600` (SemiBold) | `18` | `0.8` | Minimum allowed size (`>= 12sp`); section eyebrows & disclaimers. |
| `type.buttonLabel` | Button Label | System | `16` | `600` (SemiBold) | `22` | `0.1` | Primary/secondary buttons; wraps or expands height at `200%` scale. |
| `type.formLabel` | Form Label | System | `15` | `600` (SemiBold) | `21` | `0` | Input & switch labels; paired with `accessibilityLabel`. |
| `type.validationMsg` | Validation Message | System | `14` | `500` (Medium) | `20` | `0` | Inline form errors & guidance; announced via TalkBack (`NFR-ACC-003.01`). |

> **Scaling Rules (`NFR-ACC-002.01`):** Never set `allowFontScaling={false}` or `maxFontSizeMultiplier` below `2.0` on critical text; never place text inside fixed-height containers (`height: 48` -> use `minHeight: 48`); avoid `numberOfLines={1}` on metrics or error messages.
