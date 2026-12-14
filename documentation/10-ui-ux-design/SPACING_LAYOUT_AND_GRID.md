# Spacing, Layout, and Grid

**Document ID:** DOC-10-SUP-4  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define the 4dp/8dp spacing scale, safe-area layout, responsive rules, and touch-target geometry.  
**References:** `src/theme/spacing.ts`, `DOC-06` (`NFR-ACC-001.01`, `NFR-COMP-001.02`), `SRC-019`.

---

## 1. Spacing Scale (8 Tokens — Aligned with `src/theme/spacing.ts`)

| Token | Value (`dp`) | Usage |
|---|---|---|
| `space.xxs` *(Proposed)* | `2` | Tight inline icon-to-badge micro-gap |
| `space.xs` | `4` | Label-to-input gap, compact chip spacing |
| `space.sm` | `8` | Minimum gap between adjacent touch targets (`>= 8dp`); small element spacing |
| `space.md` | `16` | Standard card-to-card gap, internal standard padding |
| `space.lg` | `24` | Screen horizontal margin (`paddingHorizontal: 24` or `16` on compact screens), card padding |
| `space.xl` | `32` | Major section separation |
| `space.xxl` | `48` | Top/bottom generous breathing room; minimum interactive touch target (`48dp`) |
| `radius.card` / `radius.button` *(Proposed)* | `16` / `12` | Soft, calm card (`16–20dp`) and button (`12dp`) corner radii |

## 2. Screen Layout, Grid & Responsive Behavior
- **Safe Areas & Scrolling:** Every screen wraps content in OS safe-area insets (`react-native-safe-area-context`) inside a vertical `ScrollView` or `FlatList` with `keyboardShouldPersistTaps="handled"` for forms (`SCR-HYD-002`, `SCR-WEL-001`).
- **Single-Column Rhythm:** Primary R1 screens use a single-column vertical flow (`maxWidth: 600dp` centered on large phones/tablets) so content never crowds horizontally (`SCR-HOME-001`).
- **Compact Android Screens (e.g., `320–360dp` width):** Reduce horizontal screen margin from `24dp` to `16dp` and allow multi-button rows (e.g., preset water chips) to wrap onto 2 lines rather than shrinking below `48dp` target size.
- **Avoid Deep Card Nesting:** Never nest bordered cards inside bordered cards; use whitespace (`space.md`/`space.lg`) and clear headings instead.
- **Touch Targets (`NFR-ACC-001.01`):** Every button, toggle, icon button, and selectable list row enforces `minHeight: 48` and `minWidth: 48` with `>= 8dp` spacing between adjacent targets.
