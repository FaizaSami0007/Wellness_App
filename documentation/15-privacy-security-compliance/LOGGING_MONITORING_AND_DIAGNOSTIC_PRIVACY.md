# Logging, Monitoring, and Diagnostic Privacy

**Document ID:** DOC-15-SUP-10 (`DOC15-11`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Safe vs. unsafe logging rules (`NFR-SEC-002.01`, `NFR-PRV-002.02`).

---

## 1. Telemetry & Crash Reporting Policy

- **Zero Third-Party Analytics / Crash SDKs in R1:** No Sentry, Firebase Crashlytics, Mixpanel, or ad SDKs may be added without explicit Product Owner & privacy approval.
- **Production vs. Development:** Verbose console diagnostics are restricted to `__DEV__` builds; production builds emit only non-PII module/error codes for local error boundaries (`VAL-ERR-012`–`014`).

## 2. Safe vs. Unsafe Logging Examples

| Never Log (Forbidden) | Safe Alternative |
|---|---|
| `console.log('Saved checkin:', notes, sleepMinutes)` | `logger.error('CHECKIN_SAVE_FAILED', { code: 'SQLITE_IO' })` |
| `console.log('PPG BPM:', bpm, rawSignal)` | `logger.warn('PPG_SIGNAL_REJECTED', { reason: 'low_periodicity' })` |
| `console.log('Export JSON:', payload)` | `logger.info('EXPORT_COMPLETED', { status: 'ok' })` |
| Encryption keys, `os_notification_id` payloads, user `display_name` | Non-identifying boolean/enum state codes only |
