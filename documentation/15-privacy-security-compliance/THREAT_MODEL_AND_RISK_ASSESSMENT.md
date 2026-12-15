# Threat Model and Risk Assessment

**Document ID:** DOC-15-SUP-04 (`DOC15-05`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Methodology:** STRIDE + Mobile-Specific Threat Analysis.

---

## 1. What Offline-First Protects Against vs. Does Not Protect Against

- **Protects Against:** Remote server breaches, man-in-the-middle API interception, unauthorized third-party ad/analytics SDK leakage, and cloud account credential stuffing.
- **Does NOT Protect Against:** Physical device theft (unlocked phone), rooted/compromised OS, unencrypted Android Auto Backup extraction, malware with accessibility/root privileges, shoulder-surfing/app-switcher screenshots, or external export-file leakage.

---

## 2. Threat & Risk Register

| Risk ID | Asset | Threat (STRIDE) | Vulnerability | Likelihood | Impact | Risk Level | Existing Mitigation | Proposed Mitigation | Residual Risk | Owner / Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **THR-001** | `wellness-companion.db` | Info Disclosure (Physical theft / rooted device) | `expo-sqlite` is unencrypted by default (`OI-005`) | Medium | High | **High** | Android App Sandbox + OS FBE | Evaluate SQLCipher + Keystore (`DOC15-07`), optional biometric lock (R2) | Rooted unlocked device still exposed | Architect / **Open (`OI-005`)** |
| **THR-002** | `wellness-companion.db` | Info Disclosure (Backup extraction) | Default Android Auto Backup may copy DB to cloud/USB | Medium | High | **High** | None configured yet | Explicitly configure `dataExtractionRules` (`DOC15-13`) | Device-transfer risk if allowed | Architect / **Open (`OI-005`)** |
| **THR-003** | Temp export file | Info Disclosure | Residual export file left in cache or external folder | Medium | Medium | **Medium** | None implemented yet | Delete temp file in `finally` (`DOC15-12`); warn user before share | External app copy outside app control | Eng / **Proposed** |
| **THR-004** | Check-ins / PPG | Info Disclosure (App switcher / screenshots) | Sensitive screen visible in Recents | Low | Medium | **Low** | Calm UI | Evaluate `FLAG_SECURE` option for sensitive screens (R2) | Physical shoulder-surfing | Design/Eng / **Proposed** |
| **THR-005** | Logs / Diagnostics | Info Disclosure | Developer `console.log` leaking health notes/BPM | Medium | High | **Medium** | `SECURITY.md` rule | Lint/CI log hygiene + redaction (`DOC15-11`) | Human error in debug builds | Eng / **Proposed** |
| **THR-006** | OS Notifications | Info Disclosure (Lock screen) | Reminder body visible on locked screen | Medium | Low | **Low** | Non-clinical copy | Generic lock-screen text (*"Time for a wellness check"*) | Notification presence visible | Product/Eng / **Proposed** |
| **THR-007** | Dependencies | Tampering / Supply Chain | Compromised npm package (`npm audit` findings) | Low | High | **Medium** | Lockfile committed | Triage `npm audit` (`ARCH-OI-008`), CI `npm audit` gate | Zero-day upstream package | Eng / **Open** |
| **THR-008** | Release Signing Key | Spoofing / Tampering | Leaked `.keystore`/`.jks` | Low | Critical | **High** | `*.keystore`, `*.jks` in `.gitignore` | EAS / offline hardware-protected keystore + rotation plan | Key loss blocks Play updates | Release Eng / **Proposed** |
| **THR-009** | Camera / PPG | Elevation / Privacy Abuse | Unintended camera capture or frame persistence | Low | High | **Medium** | `MOD-PPG` gated (`PD-002`) | Native RAM-only buffer + immediate release (`DOC15-09`) | Native bug if untested | Mobile Eng / **Gated** |
| **THR-010** | Future Cloud Sync | Spoofing / Info Disclosure | Unauthenticated/unencrypted sync in R3 | N/A (R3) | Critical | **Deferred** | No backend in R1 | Full auth + TLS + E2EE threat review before R3 | N/A in R1 | Architect / **Deferred** |
