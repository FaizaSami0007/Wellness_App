# Motion and Sensory Accessibility

**Document ID:** DOC-11-SUP-7  
**Parent Document:** [DOC-11 Accessibility & Usability Specification](./README.md)  
**Version:** 1.0  
**Status:** Draft  
**Date:** 2026-12-15  
**Purpose:** Define reduced-motion, sensory-comfort, and optional haptic rules aligned with `DOC-10` motion specs.  
**References:** `DOC-10` (`MOTION_AND_MICROINTERACTIONS.md`), `A11Y-MOTION-001`–`002`.

| Feedback / Transition | Default Behavior | Reduced-Motion (`isReduceMotionEnabled`) | Sensory & Safety Rules |
|---|---|---|---|
| **Navigation Transitions** | `200–250ms` ease-out | Instant switch or `<= 100ms` fade | Never block Back/tap input during transition. |
| **Water Log & Progress Bar** | `200–300ms` smooth fill + subtle Undo banner | Instant bar width & instant banner | Static numeric text (`250 / 2,000 ml`) always conveys full state. |
| **Loading Indicator** | Shown only if local op `> 100ms` | Static *"Loading..."* text + non-flashing indicator | Zero fast-flashing spinners. |
| **PPG Scanner *(Gated)*** | Steady quality bar | Static text + numeric % | Never rely on pulsing waveform/color alone (`A11Y-SR-004`). |
| **Haptics (`expo-haptics`)** | Optional subtle tap on primary log/confirm (if enabled) | Disabled or minimal | Never use aggressive vibration; optional & non-essential. |

**Prohibited:** Flashing effects, continuous decorative loops, bouncy celebrations, or motion that communicates essential meaning without a static text alternative.
