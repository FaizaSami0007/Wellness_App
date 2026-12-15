# Offline-First and Background Execution

**Document ID:** DOC-12-SUP-9  
**Parent Document:** [DOC-12 System Architecture & Technology Stack](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define offline-first execution guarantees, Android background limitations, and launch-time reconciliation.

---

## 1. Offline-First Operation (100% R1 Core)
- **Zero Network Dependency:** Startup, SQLite init/migrations, reads/writes, history queries, reminder configuration, local notifications, OS share-sheet export, and full data deletion execute locally without internet (`NFR-OFF-001.01`).
- **No Cloud Sync in R1:** Cloud sync remains deferred to R3 (`ADR-002`).

## 2. Background Execution & OS Limitations
- **No Background JS Timers:** React Native JavaScript timers do **not** run reliably when the app is backgrounded or killed on Android.
- **Scheduled Notifications (`expo-notifications`):** Delegated to Android's OS alarm/notification scheduler. Android Doze mode and OEM battery savers (Xiaomi, Infinix, Tecno, Samsung) may delay non-exact notifications (`RSK-002`); exact-second delivery is never promised.
- **Step Counting:** Hardware `TYPE_STEP_COUNTER` accumulates steps at the OS/sensor-hub level even when the app is closed (until reboot), so foreground reconciliation on app open recovers steps without continuous JS background execution.

## 3. Launch & Resume Reconciliation
On every cold start and foreground resume, the Application layer reconciles:
1. **Local Date Rollover (`BR-001`):** Updates active `YYYY-MM-DD` view if midnight passed.
2. **Step Counter Delta (`BR-006`):** Reads hardware counter and handles any device reboot since last read.
3. **Notification Queue (`FR-REM-004.01`):** Re-syncs OS scheduled alerts against `reminder_rules` after timezone changes or reboots.
4. **Live OS Permissions (`FR-SET-002.01`):** Refreshes Activity/Notification permission states if revoked in OS Settings.
