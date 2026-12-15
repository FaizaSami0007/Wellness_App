# Application Security Testing and Verification

**Document ID:** DOC-15-SUP-13 (`DOC15-14`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Important Note:** **All tests below are `Not Tested`** in this documentation-only phase.

---

## 1. Security & Privacy Test Catalogue (`Not Tested`)

| Test ID | Category | Objective & Steps | Expected Result & Evidence | Status |
|---|---|---|---|---|
| **SEC-TC-01** | Storage | Verify DB path, `0700`/`0600` sandbox permissions, and encryption/Keystore behavior (if `OI-005` approved) | DB isolated in app sandbox; encrypted file unreadable without Keystore key | **Not Tested** |
| **SEC-TC-02** | Storage | Verify temp export file cleanup (`FR-PRV-002`) on share completion and cancel | `0` export files remain in app cache (`ls` cache dir) | **Not Tested** |
| **SEC-TC-03** | Storage | Verify Android Auto Backup / `dataExtractionRules` (`adb backup` / D2D test) | `wellness-companion.db` excluded per approved `OI-005` policy | **Not Tested** |
| **SEC-TC-04** | Permission | Deny & revoke `ACTIVITY_RECOGNITION`, `POST_NOTIFICATIONS`, `CAMERA` mid-session | Graceful fallback; `CAMERA` revocation immediately stops torch/capture | **Not Tested** |
| **SEC-TC-05** | Privacy | Network proxy / packet capture (`mitmproxy`) during full R1 user journey | **Zero** outbound network calls or telemetry from app | **Not Tested** |
| **SEC-TC-06** | Privacy | Logcat & storage inspection during PPG scan & rejection (`VAL-ERR-011`) | `0` raw frames on disk; `0` health notes/BPM in logcat | **Not Tested** |
| **SEC-TC-07** | Privacy | Full wipe (`FR-PRV-003`) + simulated OS notification cancel failure | SQLite wiped; `pending_notification_wipe = '1'` clears OS queue on relaunch | **Not Tested** |
| **SEC-TC-08** | App Security | Secret scan, `npm audit` triage (`ARCH-OI-008`), release-build debug-flag check | Zero committed secrets; zero critical unmitigated advisories | **Not Tested** |
| **SEC-TC-09** | Manual | App-switcher preview, screen capture, lost/shared device, reinstall/restore | Behavior matches `DOC15-05` & `DOC15-13` documented expectations | **Not Tested** |
