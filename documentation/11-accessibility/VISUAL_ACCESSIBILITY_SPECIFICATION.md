# Visual Accessibility Specification

**Document ID:** DOC-11-SUP-2  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define WCAG AA visual contrast requirements, re-audit `DOC-10` palette calculations, and specify non-color visual cues.  
**References:** `DOC-10` (`COLOR_SYSTEM.md`), `src/theme/colors.ts`, `NFR-ACC-004.01`, `.02`.  
**Assumptions:** Proposed contrast fixes (`#526059`, `#4A6E5B`, `#276B50`) remain pending `DES-OI-002` approval.

---

## 1. Contrast Rules by UI Element
- **Normal Text (`< 18sp` or `< 14sp` bold):** Minimum **4.5:1**.
- **Large Text (`>= 18sp` or `>= 14sp` bold):** Minimum **3.0:1**.
- **Buttons, Inputs, Focus Rings, Active Tabs & Meaningful Icons:** Minimum **3.0:1** against adjacent surface (`WCAG 2.2 1.4.11`).
- **Progress Bars & Charts:** Track/fill boundary or paired numeric label must be legible (`>= 3.0:1` for graphical indicator; numeric text `>= 4.5:1`).
- **Disabled Controls:** Exempt from WCAG AA contrast, but must pair dimmed text (`#7A857F`) with explicit disabled semantics (`accessibilityState={{disabled: true}}`) so users know why it is inactive.

## 2. Independent Palette Contrast Re-Audit
*(Re-verified against `DOC-10` WCAG 2.1/2.2 relative luminance calculations.)*

| Foreground -> Background | Calculated Ratio | Threshold | Result | Appropriate Use & Recommended Correction |
|---|---|---|---|---|
| `#173D32` (Forest) on `#F6F4EC` / `#FFFFFF` / `#DDE9DF` | `10.90:1` / `12.00:1` / `9.60:1` | `4.5:1` | **Pass (AAA)** | Primary headings, labels, icons. |
| `#20332B` (Text) on `#F6F4EC` / `#FFFFFF` | `12.15:1` / `13.38:1` | `4.5:1` | **Pass (AAA)** | Body copy, metrics, inputs. |
| `#FFFFFF` on `#173D32` / `#245B49` | `12.00:1` / `7.87:1` | `4.5:1` | **Pass (AAA)** | Primary buttons, active tab tint. |
| `#68766F` (Current `colors.ts` `textSecondary`) on `#F6F4EC` | `4.32:1` | `4.5:1` | **FAIL** | **Do not use for normal text.** Replace with **`#526059`** (`6.00:1` on `#F6F4EC`, `6.61:1` on `#FFFFFF`) (`DES-OI-002`). |
| `#398568` (Current `colors.ts` `success`) on `#FFFFFF` | `4.44:1` | `4.5:1` | **FAIL** | **Do not use for normal text.** Replace with **`#276B50`** (`6.35:1` on `#FFFFFF`) (`DES-OI-002`). |
| `#729783` (Sage) on `#F6F4EC` | `2.95:1` | `3.0:1` / `4.5:1` | **FAIL** | Decorative surface/divider only; use **`#4A6E5B`** (`5.19:1`) for sage text/eyebrows (`DES-OI-002`). |
| `#D99B78` (Coral) on `#FFFFFF` | `2.36:1` | `3.0:1` / `4.5:1` | **FAIL** | Decorative accent only; **never** text or standalone functional icon. |
| `#B84A4A` / `#9E3535` (Error) on `#FFFFFF` | `5.10:1` / `6.97:1` | `4.5:1` | **Pass (AA)** | Use `#9E3535` (`6.33:1`) on `#F6F4EC` (`DES-OI-002`). |

> **Honesty Note:** Passing individual token pairs does not certify full-app contrast compliance; full screen-level visual QA is required after UI implementation (`ACCESSIBILITY_TEST_PLAN.md`).

## 3. Non-Color Visual Cues (`A11Y-VIS-002`)
Every state pairs color with text + icon/border: Goal Met = checkmark + `"Goal reached"`; Error = triangle icon + inline text + `2dp` error border; Selected Energy = filled border + checkmark + text label (*Very Low*..*High*).
