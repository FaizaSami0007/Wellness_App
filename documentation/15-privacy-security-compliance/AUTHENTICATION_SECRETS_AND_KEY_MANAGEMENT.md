# Authentication, Secrets, and Key Management

**Document ID:** DOC-15-SUP-09 (`DOC15-10`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** No-account trust model, build/signing secrets, and future R3 cloud impact.

---

## 1. No-Account Security Model (`PD-001`)

- **Why No Mandatory Auth:** R1 stores all data locally on-device with zero remote backend; adding passwords/registration would collect unnecessary PII and create credential-breach surface.
- **Device-Level Trust:** R1 relies on the user's Android screen lock (PIN/biometric) and OS sandbox. Optional in-app biometric/PIN lock (`expo-local-authentication`) is a **R2 proposal**, not an R1 requirement.
- **Future R3 Cloud Impact:** Introducing optional encrypted cloud sync in R3 would fundamentally change the threat model, requiring user authentication, TLS pinning/transport security, server-side access controls, and Google Play Account Deletion compliance.

## 2. Secrets & Signing Key Management

- **Zero Runtime API Secrets:** R1 has no backend API keys or third-party analytics keys.
- **Build & Signing Keys:** Android release `.keystore`/`.jks` files are excluded via `.gitignore`, never committed to Git, and must be managed via Google Play App Signing + restricted CI/offline secrets.
- **Database Encryption Key:** If SQLCipher (`DOC15-07`) is approved, generated per-install in `expo-secure-store` (Android Keystore), never hardcoded in JS or `.env`.
