# User Research & Persona Validation Plan

**Document ID:** DOC-03-SUP-3  
**Parent Document:** [DOC-03 Target Audience & User Personas](./README.md)  
**Last updated:** 2026-12-11

---

## 1. User Interviews (Exploratory Qualitative Study)
- **Proposed Sample:** 12–16 adult Android smartphone users across primary/secondary segments (e.g., 4 desk workers/students, 4 budget-Android/low-connectivity users, 4 older adults or accessibility-focused users, 2–4 privacy-focused users).
- **Methodological Note:** This is an **exploratory qualitative sample** to uncover friction and test persona hypotheses—it is **not** statistically representative of any national population.
- **Core Interview Topics:**
  1. Current habits around walking, water intake, and daily routines (without prompting app features first).
  2. Past experiences with health/fitness apps—what caused abandonment?
  3. Notification preferences, quiet hours, and battery/permission concerns.
  4. Attitudes toward mandatory accounts, ads, and offline-only storage.
  5. Language preference (English vs. Urdu in Pakistan) and readability/font-size settings.

---

## 2. Suggested Anonymous Survey Questions
*(For broader directional feedback; no responses are fabricated.)*
1. **Wearable ownership:** Do you wear a smartwatch or fitness band daily? (Yes / Sometimes / No)
2. **Existing wellness apps:** Which health, step, or water apps have you tried in the past 12 months, and do you still use them?
3. **Top frustrations (multi-select):** Ads / Subscriptions / Mandatory login / Battery drain / Too many notifications / Confusing interface / Inaccurate tracking / None.
4. **Habit priorities:** Which daily habits would you most like a simple app to help with? (Steps / Water / Movement breaks / Sleep & energy check-in / Medication reminders / Pulse check)
5. **Offline & privacy:** How important is it that the app works completely offline without creating an account? (1–5 scale)
6. **Reminders:** How many reminders per day feel helpful before becoming annoying?
7. **Accessibility & language:** Do you use enlarged system text, high contrast, or a screen reader (TalkBack/VoiceOver)? Which language do you prefer for health apps?

---

## 3. Prototype Usability Testing Scenarios
To be executed using low/high-fidelity prototypes (`DOC-10`) before MVP code freeze:
1. **First-Time Onboarding:** Complete setup without creating an account, acknowledge the wellness disclaimer, and understand why permissions are requested. *(Success: <= 90s, 0 confusion on non-diagnostic notice.)*
2. **1-Tap Water Logging:** Log 250 ml of water and adjust the daily hydration target. *(Success: <= 2 taps to log; user understands goal is adjustable.)*
3. **Checking Steps:** Locate today's step count and explain what happens if the phone is left on a desk. *(Success: Correct comprehension without frustration.)*
4. **Configuring Reminders:** Set hydration reminders with quiet hours from 10:00 PM to 7:00 AM. *(Success: Completed without assistance.)*
5. **Reviewing History:** View yesterday's water and check-in entry. *(Success: Located in <= 2 taps.)*
6. **Understanding Pulse Limitations:** View a simulated "Signal quality insufficient" message and a "Wellness Estimate" result; ask participant whether the result is a medical diagnosis. *(Success: 100% correctly identify it as a non-diagnostic estimate.)*
7. **Accessibility Pass:** Repeat Scenarios 1–5 with TalkBack enabled and Android font size set to 200%. *(Success: 0 clipped labels, 0 unreachable controls.)*

---

## 4. Persona Validation Criteria
- **Confirmed / Strengthened:** >= 70% of target participants express the core pain point (e.g., ad/paywall fatigue, no-login preference) and complete core prototype tasks without critical errors.
- **Weakened / Requires Pivot:** Participants strongly prefer single-purpose apps over a combined dashboard, or reject offline-only storage due to fear of losing data on phone change (which would elevate local backup/restore priority).
- **Design Adjustment Trigger:** Any TalkBack, font-scaling, or PPG-disclaimer comprehension failure triggers immediate UI revision before `DOC-04` / `DOC-10` sign-off.

---

## 5. Research Ethics
- **Informed Consent:** Participants receive a plain-language explanation of study purpose, voluntary participation, and right to withdraw at any time.
- **Data Minimization:** Collect zero personal medical diagnoses, clinical records, or unnecessary PII during interviews/surveys.
- **Anonymization:** Store interview notes under participant codes (`INT-01`, etc.), never real names or phone numbers.
