# Jobs to Be Done (JTBD) & User Needs Matrix

**Document ID:** DOC-03-SUP-2  
**Parent Document:** [DOC-03 Target Audience & User Personas](./README.md)  
**Last updated:** 2026-12-11

---

## 1. Jobs to Be Done (JTBD)

| JTBD ID | Job Statement | Context | Desired Outcome | Current Workaround | Product Opportunity | Importance | Evidence Status |
|---|---|---|---|---|---|---|---|
| **JTBD-01** | When I'm going about my day without a smartwatch, I want my phone to quietly count my steps offline, so I can see my daily movement without buying extra hardware. | Daily walking, commuting, campus/work (`P-01`, `P-02`, `P-05`) | Effortless daily step awareness | Built-in phone pedometer or ad-heavy step apps | Hardware `SensorManager` step counter with capability detection | High | Research-backed (`SRC-005`, `SRC-007`) |
| **JTBD-02** | When I get absorbed in work or study, I want gentle, quiet-hours-aware reminders and 1-tap logging, so I can stay hydrated without annoying interruptions. | Desk work, classes (`P-01`, `P-02`, `P-06`) | Consistent hydration without meeting/sleep disruption | Sticky notes, phone alarms, ad-heavy water apps | 1-tap water log + configurable quiet-hours notifications | High | Research-backed (`SRC-009`, `SRC-021`) |
| **JTBD-03** | When I want to build basic daily habits, I want one calm place for steps, water, and check-ins, so I don't juggle multiple ad-filled apps. | Everyday routine (`P-02`, `P-06`) | Reduced app switching & mental clutter | Separate pedometer, water, and notes apps | Unified calm Home dashboard | High | Product inference (`DOC-02` `GAP-02`) |
| **JTBD-04** | When I sit at a desk for hours, I want a respectful prompt to stand and stretch, so I can reduce stiffness without breaking focus. | Long desk sessions (`P-01`) | Regular movement breaks | Generic timer or ignoring posture | Configurable sedentary reminder with snooze | Medium | Product inference (`DOC-01`) |
| **JTBD-05** | When I'm winding down or preparing for a checkup, I want to review my sleep, energy, and habit history clearly, so I can notice personal patterns. | Evening / periodic review (`P-04`, `P-06`) | Clear recall of personal wellbeing | Paper notebooks or forgetting | Fast check-in (R1) + Trends & PDF export (R2) | Medium-High | Hypothesis |
| **JTBD-06** | When I install a wellness app, I want to start immediately without creating an account, so my personal routine isn't tied to a cloud profile. | First-time setup (`P-03`, `P-05`) | Immediate private utility | Skipping account-gated apps (`SRC-002`, `SRC-003`) | Zero-login local SQLite onboarding | High | Research-backed (`SRC-007`, `SRC-016`) |
| **JTBD-07** | When my mobile data is off or unstable, I want every core feature to work normally on my phone, so my tracking never stalls. | Transit, prepaid data, offline (`P-03`, `P-05`) | Reliable offline operation | Uninstalling cloud-dependent apps | 100% offline-first core architecture | High | Research-backed (`SRC-018`) |
| **JTBD-08** | When I check my pulse with my phone camera, I want clear placement guidance and honest rejection of noisy scans, so I know it's an estimate and not a medical diagnosis. | Seated resting spot-check (`P-07`) | Trustworthy estimate or clear retry prompt | Avoiding erratic pulse apps or borrowing oximeter | Gated PPG with signal-quality rejection & disclaimer | High (Safety) | Research-backed (`SRC-016`) |

---

## 2. User Goals, Needs & Pain Points Matrix (Functional, Emotional, Usability)

| Need Type | User Goal | User Need | Pain Point | Current Workaround | Product Response | Priority | Evidence / Hypothesis |
|---|---|---|---|---|---|---|---|
| **Functional** | Log water quickly | <= 2-tap preset water buttons | Multi-screen forms & banner ads | Guessing daily intake | Quick-add buttons (`+250 ml`, `+500 ml`, custom) | P0 | Research-backed (`SRC-016`) |
| **Functional** | Track steps passively | Low-battery hardware step count | GPS drain & phantom steps | Third-party ad-supported pedometers | `SensorManager` step counter + fallback | P0 | Research-backed (`SRC-007`, `SRC-015`) |
| **Functional** | Control personal records | Export and delete all local data | Cloud lock-in & unclear deletion | Avoiding apps altogether | Local JSON/CSV export + verified full wipe | P0 | Research-backed (`SRC-003`, `SECURITY.md`) |
| **Emotional** | Feel encouraged, not judged | Calm, supportive copy & adjustable goals | Guilt-tripping streaks & wilting pets | Quitting apps after missed days (`SRC-021`) | Flexible goals, non-punitive feedback | P0 | Research-backed (`SRC-016`, `SRC-021`) |
| **Emotional** | Trust health boundaries | Honest estimate vs. medical framing | Erratic PPG numbers & scary alerts | Distrusting mobile health scores | Clear disclaimers + strict PPG rejection | P0 | Research-backed (`SRC-016`) |
| **Usability** | Read comfortably at any scale | 200% font scaling without clipping | Tiny text & truncated labels | Asking family for help (`SRC-020`) | Flexible containers & `sp` scaling | P0 | Research-backed (`SRC-019`, `SRC-020`) |
| **Usability** | Tap accurately without errors | >= 48dp touch targets & undo | Accidental taps on crowded buttons | Frustration & abandonment | Generous spacing, 48dp+ targets, easy undo | P0 | Research-backed (`SRC-019`, `SRC-020`) |
