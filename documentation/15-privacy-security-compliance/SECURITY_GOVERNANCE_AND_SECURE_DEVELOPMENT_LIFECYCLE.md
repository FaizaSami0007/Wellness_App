# Security Governance and Secure Development Lifecycle

**Document ID:** DOC-15-SUP-16 (`DOC15-17`)  
**Parent Document:** [DOC-15 Privacy, Security & Compliance](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Scope:** Existing CI controls vs. proposed SDLC security gates.

---

## 1. Existing vs. Proposed Security Gates

- **Verified Existing CI (`.github/workflows/ci.yml`):** `npm install`, `npm run typecheck`, `npm run lint`, `npm test -- --runInBand` on `push` to `main` and `pull_request`. `.gitignore` excludes `.env*`, `*.keystore`, `*.jks`, `*.p8`, `*.p12`.
- **Proposed Gates *(Not Yet Implemented)*:**
  - **Pull Requests:** Automated secret scanning (e.g., Gitleaks), ESLint rule banning `console.log` in `src/`/`app/`, and `npm audit` triage review (`ARCH-OI-008`).
  - **Development Builds:** Verify `ppg_feature_enabled = 0` default and `dataExtractionRules` XML presence.
  - **Release Candidates / Production AAB:** Execute `SEC-TC-01`–`09`, verify Play Data Safety & Health Apps declarations, and confirm clean release signing outside repo.
