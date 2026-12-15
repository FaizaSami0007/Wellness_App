# Android Platform & Security Decisions Brief (`OI-003` & `OI-005`)

**Document ID:** DOC-19-SUP-03  
**Parent Document:** [DOC-19 Product Owner Decision Resolution](./README.md)  
**Version:** 0.1.0  
**Status:** Draft (`Pending Approval`)  
**Date:** 2026-12-16  
**Decision IDs:** `OI-003` (Min Android API), `OI-005` (SQLite Encryption & Backup Policy)

---

## 1. Decision 3 — `OI-003`: Minimum Android API Level

Expo SDK `54` / React Native `0.81.5` supports modern Android APIs, while Google Play requires **Target API 36 (Android 16)** for new apps (`DOC17-04`).

| Candidate `minSdkVersion` | Platform & Permission Implications | Trade-Offs |
|---|---|---|
| **API 26 (Android 8.0)** | Broadest older-device reach; pre-API 29 `ACTIVITY_RECOGNITION` not runtime-gated | Higher QA surface across aging OEMs; weaker OS keystore/FBE guarantees |
| **API 28 (Android 9.0)** | Modern TLS/FBE baseline; includes pre-API 29 & API 29+ permission branches | Moderate QA surface; good balance for budget Android devices in Pakistan |
| **API 29 (Android 10.0) *(Recommended)*** | Unified `ACTIVITY_RECOGNITION` runtime permission model, scoped storage, mandatory FBE on new Android 10+ devices | Excludes Android 8/9 devices; cleanest security, `expo-sqlite`, and permission consistency |

- **Recommendation:** **API 29 (Android 10.0)** *(or API 28 if Pakistan budget-device reach requires Android 9 — verify against `OI-008` target device availability before locking, `Status: Pending Approval`)*.

---

## 2. Decision 4 — `OI-005`: SQLite Encryption & Backup Policy

> **Fact:** Standard `expo-sqlite` does **not** encrypt database files at rest, and Android app sandboxing (`0700`) is **not** equivalent to database encryption on rooted devices or extracted backups.

| Policy Area | Option A: Standard SQLite + Sandbox + Backup Exclusion | Option B: SQLCipher + `expo-secure-store` Key + Backup Exclusion *(Recommended for Release)* | Option C: Staged (Option A in Early Dev -> Option B Before Public Testing/Release) |
|---|---|---|---|
| **Protection at Rest** | OS sandbox + OS FBE when locked; plaintext if `wellness-companion.db` is extracted | AES-256 SQLCipher encryption (`expo-sqlite` + Custom Dev Build) | Dev velocity first; full encryption before any public/tester data |
| **Key Storage & Loss** | No app key | 256-bit key in `expo-secure-store` (Android Keystore). **Key loss = permanent DB loss** (no backdoor recovery) | Same as B once enabled |
| **Expo SDK 54 & Migration** | Works in Expo Go & Dev Builds | Requires Custom Dev Build (`RSK-003`); `sqlcipher_export` if upgrading unencrypted DB | Avoids `sqlcipher_export` migration if B is integrated before user data exists |
| **Backup (`DOC15-13`)** | Exclude DB via `dataExtractionRules` | **Must** exclude DB & `SecureStore` from `<cloud-backup>` and `<device-transfer>` (hardware-bound key won't transfer) | Exclude via `dataExtractionRules` in all stages |
| **Export & Wipe** | Plaintext temp cache export deleted in `finally`; atomic SQLite wipe + `pending_notification_wipe` | Same export/wipe lifecycle (`FR-PRV-002`, `FR-PRV-003`) | Same |

- **Recommendation:** **Option B (SQLCipher + `expo-secure-store` + Full `dataExtractionRules` Backup Exclusion)** decided now so Stage 1 database initialization is built once without needing an unencrypted-to-encrypted migration later (`Status: Pending Approval`).
