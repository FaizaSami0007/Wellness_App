# Android Backup, Restore, and Device Migration

**Document ID:** DOC-15-SUP-12 (`DOC15-13`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Decision Status:** **Open (`OI-005`, `ADR-SEC-003`)** — Android backup policy is not yet approved.

---

## 1. Android Platform Behavior (`SRC-AND-004`)

- **Android < 12 (API < 31):** Controlled by `android:allowBackup` and `android:fullBackupContent`.
- **Android 12+ (API 31+):** `allowBackup` is deprecated for D2D; `android:dataExtractionRules` independently controls `<cloud-backup>` and `<device-transfer>` (D2D cable/wireless migration).

## 2. Backup Policy Options & Consequences

| Option | Cloud Backup | D2D Transfer | Key / Encryption Interaction | Consequences |
|---|---|---|---|---|
| **Option A: Exclude DB from All Backups (`root` / `database` excluded)** | Blocked | Blocked | **Safe with SQLCipher:** avoids backing up encrypted DB without its hardware-bound Android Keystore key | Strongest privacy; users must use manual Export (`FR-PRV-002`) before switching phones |
| **Option B: Allow Encrypted D2D Only, Block Cloud Backup** | Blocked | Allowed | **Fails if SQLCipher key is hardware-bound** (new phone cannot decrypt restored DB) | Only viable if DB is unencrypted or re-keyed via user passphrase |
| **Option C: Default Auto Backup (`allowBackup="true"`)** | Allowed | Allowed | Plaintext DB uploaded to Google Drive backup if unencrypted; broken DB if SQLCipher-encrypted | **Not recommended** without explicit encryption/key-escrow design |

> **Recommendation (`Pending Approval`):** **Option A** (exclude `wellness-companion.db` and `expo-secure-store` prefs from both `<cloud-backup>` and `<device-transfer>`), paired with clear user guidance to use manual Export (`FR-PRV-002`) when changing devices.
