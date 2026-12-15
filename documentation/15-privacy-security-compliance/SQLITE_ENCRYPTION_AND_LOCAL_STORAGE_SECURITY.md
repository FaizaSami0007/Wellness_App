# SQLite Encryption and Local Storage Security

**Document ID:** DOC-15-SUP-06 (`DOC15-07`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Decision Status:** **Pending Approval (`OI-005`, `DB-OI-001`, `ADR-SEC-002`)** — `expo-sqlite` does **not** encrypt database contents by default.

---

## 1. Encryption Options Decision Matrix

| Option | Confidentiality & Integrity | Expo SDK 54 / Dev Build Impact | Key Storage & Loss Consequences | Trade-Offs | Status |
|---|---|---|---|---|---|
| **Option A: Standard `expo-sqlite` + OS Sandbox + FBE** | Relies on Android app sandbox (`0700`) and OS File-Based Encryption (FBE) when device is locked. Plaintext to root/adb backup if unprotected. | Works in Expo Go & Dev Builds; zero migration complexity. | No app-level key; OS handles device lock key. | Insufficient if `adb`/backup or rooted-device threats are in scope (`THR-001`). | Baseline (unencrypted) |
| **Option B: `expo-sqlite` SQLCipher + `expo-secure-store` Key** | AES-256 database encryption via SQLCipher (`PRAGMA key`); protects DB file even if extracted from backup/storage. | **Not supported in Expo Go**; requires Custom Dev Build / EAS Build (`RSK-003`). Migrating existing unencrypted v1 DB requires `sqlcipher_export`. | 256-bit random key generated via CSPRNG, stored in `expo-secure-store` (Android Keystore). **Key loss = permanent DB loss** (no recovery without user export). | Moderate native/migration complexity; slight query overhead; iOS portable via Keychain. | **Recommended (`Pending Approval`, `OI-005`)** |

---

## 2. Key Management & Guardrails (If Option B Is Approved)

- **Never** hardcode passphrases or store the encryption key inside SQLite or alongside `wellness-companion.db`.
- Use `expo-secure-store` exclusively for the small `32`-byte hex/base64 DB key (well within OS Keystore/Keychain practical limits, `SRC-EXP-001`).
- **Key Rotation & Loss:** Re-keying uses SQLCipher `PRAGMA rekey` inside an exclusive lock. If Android Keystore invalidates keys on OS wipe/reinstall, **no backdoor recovery exists**—users must rely on prior manual exports (`FR-PRV-002`).
