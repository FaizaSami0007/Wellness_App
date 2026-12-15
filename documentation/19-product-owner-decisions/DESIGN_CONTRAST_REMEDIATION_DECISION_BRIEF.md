# Design Contrast Remediation Decision Brief (`DES-OI-002`)

**Document ID:** DOC-19-SUP-05  
**Parent Document:** [DOC-19 Product Owner Decision Resolution](./README.md)  
**Version:** 0.1.0  
**Status:** Draft (`Pending Approval`)  
**Date:** 2026-12-16  
**Decision ID:** `DES-OI-002` (linked: `A11Y-OI-001`, `NFR-ACC-001`, `src/theme/colors.ts`)

---

## 1. Recalculated WCAG Contrast Audit (`src/theme/colors.ts`)

Calculated using the WCAG 2.1 relative luminance formula:

| Token (`src/theme/colors.ts`) | Current Color -> Proposed Replacement | Intended Use & Background | Current Ratio -> New Ratio | WCAG AA (`4.5:1` / `3:1`) | Visual Identity Impact |
|---|---|---|---|---|---|
| `textSecondary` | `#68766F` -> **`#526059`** | Secondary body/caption text on `#F6F4EC` | `4.32:1` -> **`6.00:1`** | FAIL -> **PASS (AA)** | Minimal; slightly deeper slate-sage, preserves calm tone |
| `success` | `#398568` -> **`#276B50`** | Success text/badges on `#FFFFFF` | `4.44:1` -> **`6.35:1`** | FAIL -> **PASS (AA)** | Minimal; richer forest-emerald, aligns with `#173D32` |
| `sage` *(Text/UI)* | `#729783` -> **`#4A6E5B`** *(for text/icons)* | Interactive icons/text on `#F6F4EC` *(keep `#729783` for decorative fills only)* | `2.95:1` -> **`5.19:1`** | FAIL -> **PASS (AA)** | Preserves `#729783` brand identity for decorative elements while fixing UI contrast |
| `accent` *(Coral)* | `#D99B78` -> **`#9C5430`** *(if used as text/icon)* | **Keep `#D99B78` strictly decorative**; use `#9C5430` if coral text/icon is ever needed on `#FFFFFF` | `2.36:1` -> **`5.64:1`** | FAIL -> **PASS (AA)** | Preserves warm coral brand accent without violating WCAG AA |
| `forest` *(Reference)* | `#173D32` *(unchanged)* | Primary text/headers on `#F6F4EC` / `#DDE9DF` | `10.90:1` / `9.60:1` | **PASS (AAA)** | Core identity intact |

- **Recommendation:** Approve the 3 text/UI token replacements (`#526059`, `#276B50`, `#4A6E5B`) and restrict `#729783` and `#D99B78` to decorative/non-text surfaces (`Status: Pending Approval`; do not edit `src/theme/colors.ts` until approved).
