# Android Permissions and Platform Privacy

**Document ID:** DOC-15-SUP-07 (`DOC15-08`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Least-privilege Android permission model (`ACTIVITY_RECOGNITION`, `POST_NOTIFICATIONS`, gated `CAMERA`).

---

## 1. Permission Matrix

| Permission | Purpose | API Level | When Requested | Optional? | Denial / Revocation Behavior |
|---|---|---|---|---|---|
| `android.permission.ACTIVITY_RECOGNITION` | Read hardware `TYPE_STEP_COUNTER` (`DOC14-03`) | Android 10+ (API 29+) | Onboarding step card or Activity tab with plain-language rationale | **Yes** | Non-blocking; `daily_activity.source = 'unavailable'`; hydration/check-ins continue normally |
| `android.permission.POST_NOTIFICATIONS` | Deliver local hydration & sedentary reminders | Android 13+ (API 33+) | Only when user enables a reminder toggle | **Yes** | Rules saved in SQLite; OS queue marked stale; non-alarming OS Settings link |
| `android.permission.CAMERA` | Conditional fingertip PPG (`PD-002`) | All supported APIs | **Never during onboarding.** Requested only when user opens an enabled PPG scan | **Yes (Gated)** | Clean exit to Dashboard; zero camera/torch activation |

> **Least-Privilege Rule:** Do not request `ACCESS_FINE_LOCATION`, `READ_CONTACTS`, or `READ_EXTERNAL_STORAGE`. Permissions are re-checked on foreground resume (`DOC-09`, `DOC-14`) because users can revoke them in Android Settings at any time.
