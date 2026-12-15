# Data Retention, Export, and Deletion Security

**Document ID:** DOC-15-SUP-11 (`DOC15-12`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Cross-References:** `DOC-13` (`DATA_EXPORT_DELETION_AND_RECOVERY.md`), `FR-PRV-002`, `FR-PRV-003`.

---

## 1. Export Security (`FR-PRV-002`)

- **Pending Format (`OI-006`):** `JSON` vs. `CSV` remains open (`DB-OI-002`). Export encryption (e.g., password-protected archive) is **not** in R1 unless approved.
- **Temp File & Share Sheet:** Serialize to app-private cache (`0600`), pass URI via `FileProvider` / `expo-sharing`, and delete temp file in `finally` on completion or cancel.
- **External Boundary:** Once the user shares an export to WhatsApp, Gmail, Drive, or local Downloads, Wellness Companion **cannot** recall or delete that external copy.

## 2. Full Local Wipe & Scope of Deletion (`FR-PRV-003`)

Per `DOC-13`, SQLite wipe and `expo-notifications` cancellation are **non-atomic**:
1. Set `pending_notification_wipe = '1'` in `app_runtime_state`.
2. Execute atomic SQLite transaction wiping all wellness tables and resetting `user_preferences` to defaults.
3. Call `Notifications.cancelAllScheduledNotificationsAsync()`, then clear `pending_notification_wipe = '0'` (retrying on next launch if step 3 fails).

| Deletion Target | Removed by In-App Wipe? | Notes |
|---|---|---|
| SQLite domain tables & prefs | **Yes** | Atomic transaction |
| OS-scheduled notifications | **Yes** | Via `cancelAllScheduledNotificationsAsync()` + launch retry |
| App cache temp export files | **Yes** | Cleaned during wipe & export `finally` |
| External shared files / OS backups | **No** | Outside app sandbox control (`DOC15-13`) |
| App uninstall | **Yes (local sandbox)** | Deletes `wellness-companion.db` locally; OS cloud backup depends on `DOC15-13` |
