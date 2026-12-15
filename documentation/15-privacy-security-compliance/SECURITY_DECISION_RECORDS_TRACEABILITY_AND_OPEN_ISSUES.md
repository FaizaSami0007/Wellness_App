# Security Decision Records, Traceability, and Open Issues

**Document ID:** DOC-15-SUP-17 (`DOC15-18`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** `ADR-SEC-001`–`008`, requirements traceability (`DOC-04`–`DOC-14`), open issues (`SEC-OI-001`–`007`), and compliance evidence register.

---

## 1. Proposed Security ADRs (`ADR-SEC-001` – `008`)

| ID | Title | Recommendation & Rationale | Trade-Offs & Dependencies | Status |
|---|---|---|---|---|
| **ADR-SEC-001** | **Local-First Privacy Boundary** | Keep all R1 data on-device with zero telemetry/ad SDKs (`DOC15-02`, `DOC15-04`). | No cloud backup until R3; strong HBNR/privacy posture. | **Proposed** |
| **ADR-SEC-002** | **SQLite Encryption Approach** | Evaluate SQLCipher + `expo-secure-store` key (`DOC15-07`) vs. OS sandbox/FBE. | Requires Custom Dev Build (`RSK-003`); key loss = data loss (`OI-005`). | **Pending Approval (`OI-005`)** |
| **ADR-SEC-003** | **Android Backup Policy** | Exclude `wellness-companion.db` & `SecureStore` via `dataExtractionRules` (`DOC15-13`). | Users must use manual export (`FR-PRV-002`) when switching devices. | **Pending Approval (`OI-005`)** |
| **ADR-SEC-004** | **Secure Export Handling** | Write temp export to app cache (`0600`), share via OS sheet, delete in `finally` (`DOC15-12`). | External share copy outside app control (`OI-006`). | **Proposed** |
| **ADR-SEC-005** | **Sensitive Logging Restrictions** | Prohibit health notes, BPM, raw frames, and keys in logs (`DOC15-11`, `NFR-SEC-002.01`). | Slightly harder remote debugging without crash SDKs. | **Proposed** |
| **ADR-SEC-006** | **PPG Privacy Boundary** | Keep `modules/ppg-camera` RAM-only, user-initiated, and gated under `PD-002` (`DOC15-09`). | No raw waveform replay outside lab validation. | **Gated (`PD-002`)** |
| **ADR-SEC-007** | **No Mandatory Authentication** | No R1 accounts/passwords (`PD-001`); rely on device lock + optional R2 biometric lock (`DOC15-10`). | Unlocked shared phone can open app. | **Proposed** |
| **ADR-SEC-008** | **Security Testing Gates** | Add secret scan, log-hygiene lint, `npm audit` triage, and `SEC-TC-01`–`09` before release (`DOC15-14`, `DOC15-17`). | Adds pre-release QA effort. | **Proposed** |

---

## 2. Requirements Traceability (`DOC-04`–`DOC-14` -> `DOC-15`)

| Source IDs | Security / Privacy Control | `DOC-15` Docs | Coverage |
|---|---|---|---|
| `FR-PRV-001`, `NFR-SEC-001.01`, `OI-005` | Local storage & SQLite encryption options | `DOC15-06`, `DOC15-07`, `DOC15-13` | **Partial** (`OI-005` open) |
| `FR-PRV-002`, `NFR-SEC-001.02`, `OI-006` | Temp export cleanup & external share boundary | `DOC15-04`, `DOC15-12` | **Partial** (`OI-006` open) |
| `FR-PRV-003`, `NFR-REL-002.02`, `VAL-ERR-014` | Full wipe + `pending_notification_wipe` OS cancel | `DOC15-04`, `DOC15-12` | Covered |
| `NFR-PRV-002.01`–`002`, `NFR-SEC-002.01` | Zero telemetry, zero frame persistence, logging hygiene | `DOC15-09`, `DOC15-11` | Covered |
| `FR-ONB-002`, `FR-ACT-001`, `FR-REM-004` | Least-privilege Android permissions & denial flows | `DOC15-08` | Covered |
| `FR-PPG-001`–`005`, `PD-002`, `OI-007` | Isolated PPG RAM boundary & pre-release checklist | `DOC15-09`, `DOC15-15` | **Gated** (`PD-002`) |
| `NFR-SEC-003.02`, `ARCH-OI-008` | CI `npm audit` triage & SDLC gates | `DOC15-14`, `DOC15-17` | **Partial** (`ARCH-OI-008`) |

---

## 3. Open Issues & Compliance Evidence Register

- **Open Issues:** `SEC-OI-001` (`OI-005` SQLite encryption & `dataExtractionRules`), `SEC-OI-002` (`OI-006` export format & optional encryption), `SEC-OI-003` (age-eligibility / COPPA policy), `SEC-OI-004` (legal entity, privacy contact email & Privacy Policy URL), `SEC-OI-005` (counsel review of SaMD/medical-device boundary before PPG), `SEC-OI-006` (Google Play Health Apps & Data Safety submission evidence), `SEC-OI-007` (`npm audit` & secret-scan CI gate setup).
- **Compliance Evidence Required Before Launch:** Executed `SEC-TC-01`–`09` results, published Privacy Policy URL, completed Play Data Safety & Health Apps forms, and legal sign-off on `SEC-OI-003`–`005`.
