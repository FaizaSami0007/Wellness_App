# Motor and Touch Accessibility

**Document ID:** DOC-11-SUP-4  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define motor ergonomics, touch-target geometry, gesture alternatives, and error-safe input rules.  
**References:** `SRC-019`, `SRC-020`, `NFR-ACC-001.01`, `.02`, `DOC-09`.

| Topic | User Problem | Design Response | Applicable Screens | Verification & Pass Condition |
|---|---|---|---|---|
| **48dp+ Touch Targets** (`A11Y-MOT-001`) | Tremors or larger fingers cause mis-taps on small icons (`SRC-019`, `SRC-020`). | Enforce `minWidth: 48`, `minHeight: 48` (e.g., `24dp` icon + `12dp` hitSlop/padding) on all buttons, switches, gear, back, and delete icons. | All R1 & Gated `SCR-*` | Layout bounds check: `100%` interactive targets `>= 48dp x 48dp`. |
| **Target Spacing** (`A11Y-MOT-001`) | Adjacent buttons trigger unintended actions (e.g., Save vs Delete). | Minimum `8dp` gap between touch targets; `>= 24dp` separation before destructive Delete All (`SCR-PRV-001`). | `SCR-HYD-001`, `SCR-PRV-001`–`002`, `SCR-WEL-001` | Visual & layout spacing audit. |
| **No Complex Gestures** (`A11Y-MOT-002`) | Swipe-to-delete, long-press, or pinch-zoom block users with reduced dexterity (`SRC-020`). | Every action (log, undo, delete, edit, back) uses a single tap + vertical scroll; explicit Delete button on `LogEntryRow`. | All R1 `SCR-*` | Gesture audit: `0` core tasks require swipe/drag/pinch. |
| **Duplicate-Tap & Data Loss Safety** (`A11Y-MOT-003`, `A11Y-FORM-002`) | Tremors cause double-taps; accidental Back loses typed notes. | Debounce stack pushes/submits; provide inline Undo for water logs; prompt Discard/Keep on `SCR-WEL-001` unsaved exit; retain invalid inputs. | `SCR-HYD-001`, `SCR-WEL-001`, `SCR-HYD-002` | Rapid-tap & Back-button QA. |
| **Keyboard Navigation** (`A11Y-NAV-001`) | External keyboard/switch users cannot reach custom controls. | Standard `Pressable`/`TouchableOpacity` focusability, visible focus outline, Enter/Space activation, Back dismissal. | All R1 `SCR-*` | External keyboard Tab/Enter/Esc QA (`A11Y-TC-006`). |
