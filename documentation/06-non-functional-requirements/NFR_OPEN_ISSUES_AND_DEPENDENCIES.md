# NFR Open Issues and Technical Dependencies

**Document ID:** DOC-06-SUP-5  
**Parent Document:** [DOC-06 Non-Functional Requirements Specification](./README.md)  
**Last updated:** 2026-12-11

| Issue ID | Description | Related NFR | Reason Unresolved | Required Investigation | Responsible Role | Status | Impact if Unresolved |
|---|---|---|---|---|---|---|---|
| **NFR-OI-001** (`OI-005`, `RSK-004`) | SQLite encryption-at-rest strategy, OS keychain key lifecycle, and Android `allowBackup` policy | `NFR-SEC-001.01`, `.02` | Requires security architecture & Expo SQLCipher/keychain feasibility check | Evaluate encryption options & backup behavior in `DOC-15` | Security / Mobile Architect | **Open** | Sensitive local health logs could be exposed in backups/rooted devices |
| **NFR-OI-002** (`OI-003`) | Minimum supported Android API level | `NFR-COMP-001.01`, `.03` | Not yet locked against Expo SDK 54 & target user hardware | Confirm Android API floor in `DOC-12` | Mobile Architect | **Open** | Undefined permission (`ACTIVITY_RECOGNITION` / `POST_NOTIFICATIONS`) & sensor baseline |
| **NFR-OI-003** (`OI-008`) | Physical Android reference-device matrix (budget/mid-range & OEMs) | `NFR-PERF-001`, `NFR-COMP-001`, `NFR-BAT-001` | Hardware lab/device list not yet selected | Define representative test matrix in `DOC-17` | QA Lead | **Open** | Performance, battery, and OEM background targets remain unverified |
| **NFR-OI-004** (`OI-007`, `RSK-001`) | PPG validation protocol, error thresholds, and thermal/capture timeout limits | `NFR-BAT-001.02`, `FR-PPG-005.02` | Requires physical camera/oximeter study | Author & execute `DOC-14` protocol | Health / QA Lead | **Open** | Camera PPG remains gated off in Release 1 |
| **NFR-OI-005** (`PD-001`, `PD-002`) | Product Owner approval of proposed quality targets (`QT-001`–`QT-005`, `QT-012`, `QT-013`) | `NFR-PERF-*`, `NFR-REL-001.02`, `NFR-USE-001.01`, `NFR-BAT-001.01` | Proposed targets require feasibility & PO sign-off | Benchmark on `OI-008` devices, then approve | Product Owner & Architect | **Pending** | Targets remain *Proposed* rather than release-blocking commitments |
| **NFR-OI-006** (`PD-006`) | Release 3 priority languages & RTL layout scope | `NFR-COMP-002.02` | Pending local user research & PO decision | Validate language demand (`DOC-03`) | Product Owner | **Pending** | Defer localization; keep layouts i18n/RTL-flexible |
| **NFR-OI-007** (`OI-006`) | Final local export format (`JSON` vs. `CSV`) and temp-file cleanup mechanics | `NFR-SEC-001.02`, `NFR-PRV-001.03` | Needs engineering & user preference alignment | Decide in `DOC-13` / `DOC-15` | Product & Engineering | **Open** | Export implementation blocked until format confirmed |
