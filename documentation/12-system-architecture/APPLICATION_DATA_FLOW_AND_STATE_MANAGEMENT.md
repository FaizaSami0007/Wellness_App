# Application Data Flow and State Management

**Document ID:** DOC-12-SUP-8  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define single-source-of-truth state ownership and runtime data flows for Hydration, Activity, and Reminders.

---

## 1. State Ownership & Single Source of Truth
- **Persistent Domain Data (Source of Truth = SQLite):** User preferences, `water_logs`, `daily_activity`, `reminder_rules`, `wellness_checkins`, `pulse_readings` (gated). Never duplicate persistent SQLite tables inside a separate global Redux/Zustand store.
- **Derived State (Computed in Hooks/Domain):** Daily hydration total, goal %, formatted `ml`/`oz` values, empty/unavailable card states.
- **Temporary UI State (Local Component State):** Modal open/close, form text input before Save, inline Undo banner timer, debounced tap lock.
- **OS/Device State (Queried from Adapters):** Live OS permission status, sensor availability, OS scheduled notification queue.

## 2. Core Data Flows
1. **Hydration:** UI tap (`SCR-HYD-001`/`002`) -> `HydrationService` -> domain validation (`VR-001`, `BR-011` `oz->ml`) -> `WaterRepository` inserts into SQLite -> `useHydration` hook re-queries today's total -> Dashboard/History refresh on focus + polite TalkBack feedback.
2. **Activity:** App foreground/focus -> `StepSensorAdapter` reads `TYPE_STEP_COUNTER` -> `StepNormalization` computes reboot-safe delta (`BR-006`) -> `ActivityRepository` upserts `daily_activity` -> `useActivity` updates `SCR-HOME-001` & `SCR-ACT-001`.
3. **Reminders:** User edits schedule (`SCR-REM-001`/`002`) -> `ReminderService` validates (`BR-005` quiet hours) -> `ReminderRepository` persists `reminder_rules` -> `NotificationAdapter` (`expo-notifications`) schedules/cancels OS queue -> UI reflects actual persisted + OS permission status.
