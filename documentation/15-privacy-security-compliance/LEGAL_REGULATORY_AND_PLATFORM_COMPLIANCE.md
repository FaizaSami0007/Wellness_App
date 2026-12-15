# Legal, Regulatory, and Platform Compliance

**Document ID:** DOC-15-SUP-14 (`DOC15-15`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Disclaimer:** This is an engineering & policy research assessment, **not legal advice** and **not a compliance certification**. Formal legal counsel review is required before commercial launch.

---

## 1. Jurisdictional & Platform Compliance Assessment

| Jurisdiction / Platform | Legal / Policy Framework | Classification | Applicability & Key Findings |
|---|---|---|---|
| **Pakistan** | **Personal Data Protection Bill (MoITT)** | **Draft Legislation (Not Enacted)** | Not yet enacted into force (`SRC-LEG-001`). Do not treat draft provisions (e.g., NCPDP, localization) as enacted law, though local-only storage already minimizes cross-border risk. |
| **Pakistan** | **PECA 2016** (amended 2025) | **Enacted Law** | Cybercrime & unauthorized electronic access law, *not* a comprehensive GDPR-style privacy statute (`SRC-LEG-001`). |
| **European Union** | **GDPR** (Art. 3, Art. 5, Art. 9 Special Category Health Data) | **Enacted Law** | Applies if targeting/monitoring EU data subjects. On-device-only processing with zero controller server transmission reduces processor/transfer exposure, but Privacy Policy, data minimization, and transparency remain essential if distributed in EEA. |
| **United States** | **HIPAA** | **Enacted Law** | Does **not** automatically apply to a standalone consumer wellness app unless operating as/on behalf of a HIPAA Covered Entity or Business Associate (`SRC-FTC-001`). |
| **United States** | **FTC Act & Health Breach Notification Rule (HBNR)** | **Enacted Law** | Applies to non-HIPAA consumer PHR/wellness apps (`SRC-FTC-001`). Unauthorized sharing of health data with third-party trackers/ad SDKs is a reportable breach—our zero-SDK, offline-first design directly mitigates this risk. |
| **United States** | **COPPA** | **Enacted Law** | Applies if directed to children under 13 or knowingly collecting their personal data; requires age-eligibility decision (`OI-LEG-001`). |
| **Google Play** | **Health Apps Declaration, Data Safety, Privacy Policy & Account Deletion** | **Platform Policy** | Mandatory **Data Safety** form & **Health Apps declaration** in Play Console (`SRC-GP-001`). Because R1 has **no account creation**, Google Play's in-app + web Account Deletion link requirement for account-based apps does not trigger *unless* accounts are added later—must still provide clear local data deletion (`FR-PRV-003`) and Privacy Policy URL. |
| **Apple (iOS Readiness)** | App Store Review Guidelines (Health/Medical, PrivacyInfo, Purpose Strings) | **Platform Policy (Future)** | Deferred until iOS release; requires `NSPhotoLibrary`/`NSCameraUsageDescription`, `NSMotionUsageDescription`, and Privacy Manifest (`PrivacyInfo.xcprivacy`). |
| **Medical Device Boundary** | Software as a Medical Device (SaMD) / DRAP / FDA / EU MDR | **Regulatory Boundary** | **A disclaimer alone does NOT exempt an app from medical-device regulation.** Intended purpose, store listing claims, and PPG pulse functionality determine classification; PPG remains gated (`PD-002`) and non-diagnostic. |

---

## 2. Authoritative Source Register

| Source ID | Document / Policy Title | Publisher | URL | Access Date |
|---|---|---|---|---|
| **SRC-LEG-001** | *Pakistan Personal Data Protection Bill & PECA 2016 Status* | MoITT / Regulatory Analysis (`cybersilo.tech`, `moitt.gov.pk`) | https://moitt.gov.pk/ | 2026-12-15 |
| **SRC-FTC-001** | *Health Breach Notification Rule (HBNR) & Consumer Health Apps* | U.S. Federal Trade Commission | https://www.ftc.gov | 2026-12-15 |
| **SRC-GP-001** | *Google Play Health Apps Policy, Data Safety & User Data Policy* | Google Play Console Help | https://support.google.com/googleplay/android-developer/ | 2026-12-15 |
| **SRC-EXP-001** | *Expo SecureStore & Expo SQLite Encryption Documentation* | Expo (`docs.expo.dev`) | https://docs.expo.dev/versions/latest/sdk/securestore/ | 2026-12-15 |
| **SRC-AND-004** | *Android Auto Backup & `dataExtractionRules` (API 31+)* | Android Developers (Google) | https://developer.android.com/identity/data/autobackup | 2026-12-15 |
