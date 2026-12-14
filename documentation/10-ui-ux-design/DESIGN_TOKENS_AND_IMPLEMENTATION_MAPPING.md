# Design Tokens and Implementation Mapping

**Document ID:** DOC-10-SUP-10  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Centralize all design tokens and illustrate how they map to React Native `StyleSheet` without modifying `src/theme/` during this documentation phase.  
**References:** `src/theme/colors.ts`, `src/theme/spacing.ts`, `COLOR_SYSTEM.md`, `TYPOGRAPHY_SYSTEM.md`, `SPACING_LAYOUT_AND_GRID.md`, `MOTION_AND_MICROINTERACTIONS.md`.

---

## 1. Token Catalogue Summary
- **Color (`20` tokens):** Brand (`7`), Surface (`2`), Text (`4`), Border (`2`), Semantic (`5`).
- **Typography (`11` tokens):** `displayTitle` through `validationMsg`.
- **Spacing & Radius (`9` tokens):** `xxs` (`2`), `xs` (`4`), `sm` (`8`), `md` (`16`), `lg` (`24`), `xl` (`32`), `xxl` (`48`), `radius.card` (`16`), `radius.button` (`12`).
- **Component Dimensions & Borders (`4` tokens):** `touchTargetMin: 48`, `touchGapMin: 8`, `borderWidth.thin: 1`, `borderWidth.focus: 2`.
- **Elevation (`2` tokens):** Flat bordered surfaces (`elevation: 0` default) and subtle modal shadow (`elevation: 2`)—avoiding heavy drop shadows.
- **Motion (`4` tokens):** `duration.fast` (`100ms`), `duration.standard` (`200ms`), `duration.progress` (`250ms`), `reduceMotion: true` override.

## 2. Example TypeScript Token Representation *(Documentation Example Only)*

```ts
// Example only — do not modify src/theme/ until DOC-10 & DES-OI-002 are approved.
export const designTokens = {
  color: {
    brand: {
      forest: '#173D32',
      forestActive: '#245B49',
      sage: '#729783',
      sageText: '#4A6E5B', // Proposed AA fix
      lightSage: '#DDE9DF',
      warmOffWhite: '#F6F4EC',
      coral: '#D99B78',
    },
    text: {
      primary: '#20332B',
      secondary: '#526059', // Proposed AA fix (replaces #68766F)
      onPrimary: '#FFFFFF',
    },
    semantic: {
      success: '#276B50', // Proposed AA fix (replaces #398568)
      warning: '#9A5B13',
      error: '#B84A4A',
      errorStrong: '#9E3535',
      info: '#1E5F74',
    },
  },
  spacing: { xxs: 2, xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
  radius: { card: 16, button: 12 },
  dimension: { touchTargetMin: 48, touchGapMin: 8 },
} as const;
```

## 3. React Native Implementation Mapping
- **`StyleSheet.create`:** Screens and primitives in `src/components/` import tokens from `src/theme/` rather than hardcoding hex values or magic spacing numbers (`ENGINEERING_STANDARDS.md`).
- **Theme Provider (Future R2/Dark Mode):** Wrapping `src/theme/` in a lightweight React Context later enables theme switching (`DES-OI-003`) without rewriting components.
- **Platform Differences:** Use `minHeight: 48` on Android/iOS, `fontVariant: ['tabular-nums']` on metric `Text`, and `elevation` (Android) / `shadowOpacity` (iOS) only on modal overlays.
