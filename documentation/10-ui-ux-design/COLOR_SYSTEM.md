# Color System

**Document ID:** DOC-10-SUP-2  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define the semantic color token system built on the established palette, with exact calculated WCAG AA contrast ratios.  
**Scope:** Brand, Semantic, Neutral, and State color tokens for R1 (Dark mode recorded as future consideration in `DES-OI-003`).  
**References:** `src/theme/colors.ts`, `DOC-06` (`NFR-ACC-004.01`, `.02`), `SRC-019`.  
**Assumptions:** Proposed contrast-corrected tokens (`#526059`, `#4A6E5B`, `#276B50`) require Design/PO approval (`DES-OI-002`) before editing `src/theme/colors.ts`.

---

## 1. Brand & Semantic Color Tokens (20 Tokens)

| Token Name | Hex | Role / Purpose | Usage Rules (Text / Icon / Surface / Border) |
|---|---|---|---|
| `color.brand.forest` | `#173D32` | Primary brand & primary action fill | Primary buttons, main headings, active emphasis (`#FFFFFF` text on `#173D32`). |
| `color.brand.forestActive` | `#245B49` | Active tab / pressed primary state | Active bottom-tab tint (matches `app/(tabs)/_layout.tsx`) & pressed state. |
| `color.brand.sage` | `#729783` | Secondary brand accent *(Decorative/Surface)* | **Avoid for body text** (`2.95:1` on `#F6F4EC`). Use for decorative accents, inactive borders, or large fills with `#173D32` text. |
| `color.brand.sageText` *(Proposed)* | `#4A6E5B` | Accessible sage for eyebrows & secondary labels | Replaces `#729783` for text/icons on `#F6F4EC` (`5.19:1` AA pass). |
| `color.brand.lightSage` | `#DDE9DF` | Soft tinted surface / badge background | Highlight cards, chip backgrounds, progress track fill (pair with `#173D32` text: `9.60:1`). |
| `color.brand.warmOffWhite` | `#F6F4EC` | Primary page background | Screen backgrounds (`SCR-*`) for warm, low-glare reading. |
| `color.brand.coral` | `#D99B78` | Restrained warm accent *(Decorative/Indicator)* | **Never use for text** (`2.36:1` on `#FFFFFF`). Use for small accent bars/illustrations paired with `#20332B` text. |
| `color.surface.primary` | `#FFFFFF` | Card & modal surface | Cards, bottom sheets, dialogs, input backgrounds. |
| `color.surface.subtle` | `#EFECE2` | Subtle pressed / secondary surface | Pressed card state, disabled input fill. |
| `color.text.primary` | `#20332B` | Primary body text | Body copy, list titles, form values (`12.15:1` on `#F6F4EC`, `13.38:1` on `#FFFFFF`). |
| `color.text.secondary` *(Proposed)* | `#526059` | Secondary / supporting text | Replaces scaffold `#68766F` (`4.32:1` fail) -> `6.00:1` on `#F6F4EC`, `6.61:1` on `#FFFFFF`. |
| `color.text.onPrimary` | `#FFFFFF` | Text/icons on primary forest fill | Primary button labels (`12.00:1` on `#173D32`). |
| `color.text.disabled` | `#7A857F` | Disabled control text | Disabled labels (always paired with `disabled` semantic state & reduced opacity/border). |
| `color.border.subtle` | `#E4E8E2` | Card & divider borders | Matches `src/theme/colors.ts` `border`; pair with surface contrast, not standalone UI control boundary. |
| `color.border.strong` | `#8A9690` | Input & interactive control borders | Text inputs, unselected checkboxes/radios (`>= 3:1` UI boundary). |
| `color.semantic.success` *(Proposed)* | `#276B50` | Success / goal reached | Replaces scaffold `#398568` (`4.44:1` fail) -> `6.35:1` on `#FFFFFF`; always pair with checkmark/text. |
| `color.semantic.warning` *(Proposed)* | `#9A5B13` | Caution / insufficient signal | Warning text/icons (`5.41:1` on `#FFFFFF`); pair with warning icon + text. |
| `color.semantic.error` | `#B84A4A` | Error / destructive action | Validation errors & destructive button (`5.10:1` on `#FFFFFF`). |
| `color.semantic.errorStrong` *(Proposed)* | `#9E3535` | High-contrast error on Warm Off-White | `6.33:1` on `#F6F4EC`, `6.97:1` on `#FFFFFF`. |
| `color.semantic.info` *(Proposed)* | `#1E5F74` | Informational / permission rationale | Info banners & links (`7.13:1` on `#FFFFFF`); pair with info icon. |

---

## 2. Actual Calculated WCAG AA Contrast Results

*(Calculated via WCAG 2.1/2.2 relative luminance formula; baseline `>= 4.5:1` normal text, `>= 3.0:1` large text & UI components.)*

| Foreground -> Background | Calculated Ratio | WCAG AA Result | Action / Governance Note |
|---|---|---|---|
| `#173D32` (Forest) on `#F6F4EC` (Warm Off-White) | **10.90:1** | Pass (AAA) | Approved for headings & primary text. |
| `#173D32` (Forest) on `#FFFFFF` (Surface) | **12.00:1** | Pass (AAA) | Approved for card headings & primary text. |
| `#173D32` (Forest) on `#DDE9DF` (Light Sage) | **9.60:1** | Pass (AAA) | Approved for chips & tinted banners. |
| `#20332B` (Text) on `#F6F4EC` / `#FFFFFF` | **12.15:1** / **13.38:1** | Pass (AAA) | Approved for all body text. |
| `#FFFFFF` on `#173D32` / `#245B49` | **12.00:1** / **7.87:1** | Pass (AAA) | Approved for primary buttons & active tabs. |
| `#68766F` (Existing `colors.ts` `textSecondary`) on `#F6F4EC` | **4.32:1** | **FAIL** (< 4.5:1) | **Recommend `#526059`** (**6.00:1** on `#F6F4EC`, **6.61:1** on `#FFFFFF`) (`DES-OI-002`). |
| `#729783` (Sage) on `#F6F4EC` | **2.95:1** | **FAIL** (< 3.0:1) | Restrict to decorative fills; **recommend `#4A6E5B`** (**5.19:1**) for sage text (`DES-OI-002`). |
| `#D99B78` (Coral) on `#FFFFFF` | **2.36:1** | **FAIL** (< 3.0:1) | **Never** use for text or standalone functional icons; decorative accent only. |
| `#398568` (Existing `colors.ts` `success`) on `#FFFFFF` | **4.44:1** | **FAIL** (< 4.5:1) | **Recommend `#276B50`** (**6.35:1** on `#FFFFFF`) (`DES-OI-002`). |
| `#B84A4A` (Existing `colors.ts` `danger`) on `#FFFFFF` | **5.10:1** | Pass (AA) | Passes on `#FFFFFF`; **recommend `#9E3535`** (**6.33:1** on `#F6F4EC`) for off-white. |
| `#9A5B13` (Warning) / `#1E5F74` (Info) on `#FFFFFF` | **5.41:1** / **7.13:1** | Pass (AA) | Proposed semantic tokens (`DES-OI-002`). |

> **Rule:** Never communicate meaning by color alone (`NFR-ACC-004.02`). Every status, error, and selected state pairs color with explicit text, icon, or border change. Dark mode is deferred as a future consideration (`DES-OI-003`).
