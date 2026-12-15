# Security Incident and Breach Response Plan

**Document ID:** DOC-15-SUP-15 (`DOC15-16`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Small-team incident response for local-storage, dependency, native-module, and signing-key incidents.

---

## 1. Severity Levels & Covered Scenarios

- **SEV-1 (Critical):** Compromised release signing key, malicious dependency/update shipped in Play release, or unauthorized telemetry/data exfiltration.
- **SEV-2 (High):** Native module (`modules/ppg-camera` / `step-sensors`) persisting raw frames/PII, export-file leakage, or SQLite/log leak of health notes.
- **SEV-3 (Medium/Low):** Unexploited transitive `npm audit` advisory or non-sensitive config bug.

## 2. Response Phases

1. **Detection & Triage:** Receive via private security contact (`SECURITY.md`), CI advisory, or QA; classify severity within 24h.
2. **Containment & Rollback:** Halt staged Google Play rollout or publish patched hotfix AAB; revoke/rotate compromised signing upload key via Play Console if needed; disable conditional PPG flag (`ppg_feature_enabled = 0`) if PPG-related.
3. **Investigation & Evidence Preservation:** Preserve dependency lockfile diffs, CI build logs, and affected release artifacts without collecting user health data.
4. **Recovery & User Communication:** Ship verified fix; assess jurisdiction-dependent breach notification obligations with legal counsel (without inventing fixed statutory deadlines).
5. **Post-Incident Review:** Update `RISK_REGISTER.md`, regression tests, and CI gates.
