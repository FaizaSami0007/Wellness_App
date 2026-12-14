# Iconography and Illustration

**Document ID:** DOC-10-SUP-6  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define icon style, sizing, accessible labeling, and restrained illustration rules.  
**References:** `DOC-03`, `DOC-06` (`NFR-ACC-003.01`), `DOC-08`.  
**Assumptions:** Final icon library (e.g., `@expo/vector-icons` Ionicons/Feather/MaterialCommunityIcons) is open in `DES-OI-004`.

---

## 1. Iconography Rules
- **Style & Stroke:** Clean, rounded-cap 24dp vector icons (`1.75–2dp` stroke weight). Use **filled** icons for active bottom tabs and **outlined** icons for inactive tabs and secondary actions.
- **Size System:** `16dp` (inline status/badge), `20dp` (list/input icons), `24dp` (navigation & buttons, inside `>= 48dp` touch target), `32dp` (empty-state header icon).
- **Mandatory Labeling:** Every functional icon must have an explicit text label beside it or an `accessibilityLabel` describing its action (never *"gear icon"*, always *"Settings"*). Decorative icons must set `accessibilityElementsHidden={true}` / `importantForAccessibility="no"`.
- **Familiar Symbols:** Home (house), Water (droplet), Routines (clock/bell), History (calendar/list), Settings (gear), Warning (triangle), Success (checkmark). *Avoid* abstract or medical-ECG icons on general wellness cards.

## 2. Illustration Approach
- **Restrained Use:** Use simple, calm botanical/line accents (Forest Green `#173D32`, Light Sage `#DDE9DF`, Restrained Coral `#D99B78`) only on Onboarding (`SCR-ONB-001`) and empty states (`SCR-HIS-001`) when they aid comprehension.
- **Avoid:** Mascots, guilt-inducing wilting graphics (`SRC-016`), AI-themed sparkles, or dense illustrations that push primary actions below the fold.
