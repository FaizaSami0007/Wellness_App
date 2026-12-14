# Component Design Specification

**Document ID:** DOC-10-SUP-5  
**Parent Document:** [DOC-10 UI/UX Design System](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-14  
**Purpose:** Define **20** reusable UI components across Foundations, Navigation, Data, Inputs, Feedback, Wellness, and Conditional PPG.  
**References:** `DOC-06`, `DOC-08` (`SCR-*`), `DOC-09` (`ACT-*`).  
**Assumptions:** No third-party UI component library is selected yet (`DES-OI-005`); specs describe platform-agnostic React Native primitives.

---

## Component Architecture Hierarchy
1. **Foundations** (`CMP-FND-01`–`03`): `ScreenContainer`, `SectionHeader`, `AppText`
2. **Navigation** (`CMP-NAV-01`–`02`): `BottomTabBar`, `ScreenHeader`
3. **Data Display** (`CMP-DAT-01`–`04`): `MetricCard`, `ProgressBar`, `HistoryListItem`, `LogEntryRow`
4. **Inputs & Actions** (`CMP-INP-01`–`04`): `AppButton`, `NumericField`, `UnitSelector`, `ReminderToggleRow`
5. **Feedback & Modals** (`CMP-FBK-01`–`04`): `StateNoticeCard` (Empty/Error/Permission), `InlineBanner` (Undo/Success), `PermissionRationaleCard`, `ConfirmDialog` (incl. Destructive)
6. **Wellness & Conditional PPG** (`CMP-WEL-01`–`02`, `CMP-PPG-01`): `EnergyScaleSelector`, `SleepDurationInput`, `PpgScannerView` *(Isolated & R1-Gated)*

## Component Catalogue (20 Components)

| Component ID | Name | Purpose & Anatomy | Variants & States | Interaction & Accessibility | Usage Rules & Avoid | Related Screens |
|---|---|---|---|---|---|---|
| **CMP-FND-01** | `ScreenContainer` | Safe-area scroll wrapper with `warmOffWhite` bg. *Anatomy:* `SafeAreaView` + `ScrollView`. | Scrollable / Form (`keyboardShouldPersistTaps`). | Respects system insets; supports `200%` text expansion. | Always use as screen root. *Avoid* fixed heights. | All `SCR-*` |
| **CMP-FND-02** | `SectionHeader` | Section title + optional action link. | Default / With Action. | `accessibilityRole="header"`, `>= 48dp` action. | Group related cards. *Avoid* decorative icons. | `SCR-HOME-001`, `SCR-SET-001` |
| **CMP-FND-03** | `AppText` | Semantic text primitive mapped to `type.*` tokens. | 11 `type.*` variants. | `allowFontScaling={true}`, `tabular-nums` on metrics. | Use instead of raw `<Text>` styling. | All `SCR-*` |
| **CMP-NAV-01** | `BottomTabBar` | 4-tab primary navigation bar. *Anatomy:* Icon + label per tab. | Active (`#245B49`), Inactive (`#526059`). | `accessibilityRole="tab"`, `accessibilityState={{selected}}`, `>= 48dp` height. | Always pair icon with text label. *Avoid* > 4 tabs. | Tabs 1–4 |
| **CMP-NAV-02** | `ScreenHeader` | Top stack bar with Back/Title/Optional action. | Stack Back / Modal Close / Home Gear. | Back `>= 48dp` labeled *"Go back"*. | Predictable top navigation. | Stack & Home |
| **CMP-DAT-01** | `MetricCard` | Summary card for Water, Steps, Check-in. *Anatomy:* Title, `metricValue`, `ProgressBar`, hint/action. | Active / Empty (`"—"`) / Unavailable / Hero (Water). | Card or inner CTA `>= 48dp`; TalkBack groups summary cleanly. | Vary prominence on Home. *Avoid* equal-sized grid clutter. | `SCR-HOME-001`, `SCR-ACT-001` |
| **CMP-DAT-02** | `ProgressBar` | Horizontal progress bar (`lightSage` track, `forest` fill). | 0–100% / Goal Exceeded (calm). | `accessibilityRole="progressbar"` + text % label (non-color). | Always pair with numeric text (`250 / 2000 ml`). | `SCR-HOME-001`, `SCR-HYD-001` |
| **CMP-DAT-03** | `HistoryListItem` | Daily summary row in `SCR-HIS-001`. | Populated / Empty (`"No data"`). | Single tap -> `SCR-HIS-002`; `>= 48dp` height. | Format in current units. *Avoid* fake zeros. | `SCR-HIS-001` |
| **CMP-DAT-04** | `LogEntryRow` | Individual water intake row with time & Delete action. | Default / Deleting. | Delete button `>= 48dp` labeled *"Delete 250 ml entry"*. | Show timestamp & amount. | `SCR-HYD-001`, `SCR-HIS-002` |
| **CMP-INP-01** | `AppButton` | Standard interactive button. | Primary (`#173D32`), Secondary (outlined), Destructive (`#B84A4A`), Ghost; Default/Pressed/Disabled/Loading. | `minHeight: 48`, `accessibilityRole="button"`, `busy`/`disabled` states. | One Primary button per view. *Avoid* multi-primary clutter. | All `SCR-*` |
| **CMP-INP-02** | `NumericField` | Labeled numeric input with unit suffix & error slot. | Default / Focused / Error (`#9E3535`). | Numeric keypad, `accessibilityLabel` + error announcement. | Retain invalid text on error. *Avoid* placeholder-only labels. | `SCR-ONB-002`, `SCR-HYD-002`, `SCR-WEL-001` |
| **CMP-INP-03** | `UnitSelector` | Segmented toggle for `ml`/`oz` or `km`/`mi`. | Selected (fill + checkmark + border) / Unselected. | `accessibilityRole="radio"`, `>= 48dp` per option. | Non-color selected cue. | `SCR-ONB-002`, `SCR-SET-001` |
| **CMP-INP-04** | `ReminderToggleRow` | Switch row with schedule summary & Edit tap. | ON / OFF / Permission Pending. | `accessibilityRole="switch"`, `>= 48dp` row. | Cancel OS alerts immediately on OFF. | `SCR-REM-001` |
| **CMP-FBK-01** | `StateNoticeCard` | Unified Empty, Error, Offline, or Unavailable-Sensor notice. | Empty / Error (Retry) / Sensor Unavailable. | Icon + plain text + optional Retry `AppButton`. | Never show fake data or network errors offline. | `SCR-HOME-001`, `SCR-ACT-001`, `SCR-HIS-001` |
| **CMP-FBK-02** | `InlineBanner` | Brief non-blocking feedback (e.g., Water Undo, Saved). | Success / Undo / Info. | TalkBack live region announcement; `>= 48dp` Undo tap. | Auto-dismiss gently or on next action. *Avoid* modal alerts for success. | `SCR-HYD-001`, `SCR-WEL-001` |
| **CMP-FBK-03** | `PermissionRationaleCard` | Plain-language explanation before OS permission prompt. | Not Requested / Denied (OS Settings CTA). | Clear *"Allow"* and *"Not now"* `48dp+` buttons. | Request in context only. *Avoid* blocking unrelated features. | `SCR-ONB-003`, `SCR-ACT-001`, `SCR-REM-001` |
| **CMP-FBK-04** | `ConfirmDialog` | Modal confirmation for check-in delete, unsaved exit, or full wipe. | Standard / Destructive (`SCR-PRV-002`). | **Cancel is default focus**; destructive button visually separated. | List exact wipe impact. *Avoid* destructive default focus. | `SCR-WEL-001`, `SCR-PRV-002` |
| **CMP-WEL-01** | `EnergyScaleSelector` | Accessible `1–5` energy picker. | 1..5 / Unselected. | Icon + text label (*Very Low*..*High*) + border, `>= 48dp` each. | Never use color alone for levels. | `SCR-WEL-001` |
| **CMP-WEL-02** | `SleepDurationInput` | Hours + Minutes picker/inputs with *"Self-reported"* label. | Empty / Valid / Error (`> 24h`). | Numeric inputs + clear `h`/`m` labels. | Never claim automatic sleep staging. | `SCR-WEL-001` |
| **CMP-PPG-01** | `PpgScannerView` *(Gated)* | Isolated PPG gate notice, placement guide, quality bar & result card. | Gated (`false`) / Scanning / Rejected / Estimate. | Live quality text + non-color bar + prominent *"Wellness Estimate — Not a Medical Diagnosis"*. | Strictly isolated behind `PD-002` & `OI-007`. | `SCR-PPG-001`–`004` |
