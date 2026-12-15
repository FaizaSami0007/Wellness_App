# Privacy-First Analytics and Measurement

**Document ID:** DOC-17-SUP-08 (`DOC17-09`)  
**Parent Document:** [DOC-17 Deployment, ASO, Maintenance & Growth](./README.md)  
**Version:** 0.1.0  
**Status:** Draft  
**Date:** 2026-12-16  
**Cross-Reference:** `DOC-15` (`LOGGING_MONITORING_AND_DIAGNOSTIC_PRIVACY.md`).

---

## 1. What Can vs. Cannot Be Measured Without Analytics SDKs

Wellness Companion **prohibits** third-party behavioral analytics SDKs, ad IDs, fingerprinting, and collection of user health records (`DOC-15`).

- **Measurable via Google Play Console (Aggregate, Zero-SDK):** Store listing impressions, listing conversion rate, installs/uninstalls, active device retention cohorts, country/OS breakdown, and Android Vitals crash/ANR rates.
- **Measurable via Voluntary Channels:** Play Store reviews, support email inquiries, and opt-in user research/usability surveys (`DOC-03`, `UT-01`–`13`).
- **Explicitly Unmeasurable in R1 (Accepted Privacy Trade-Off):** Individual in-app tap funnels, exact daily water-log counts per user, or per-screen time-on-task in production.
