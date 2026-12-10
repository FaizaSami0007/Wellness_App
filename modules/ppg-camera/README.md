# Camera PPG Module — Planned, Not Implemented

This module is a high-risk feature requiring scientific and device validation.

Planned pipeline:
1. Camera frame acquisition with torch control.
2. Fingertip placement and exposure guidance.
3. Region-of-interest selection and red-channel signal extraction.
4. Detrending and artifact handling.
5. Filtering appropriate to the validated pulse range.
6. Peak detection and BPM estimation.
7. Signal-quality assessment and rejection rules.
8. Reading metadata, algorithm version, and context tagging.

Release gates:
- Written protocol and reference device selection.
- Validation across representative devices and users.
- Predefined error metrics and acceptance thresholds.
- Motion, temperature, perfusion, skin contact, and lighting tests.
- Clear limitations and no diagnostic claims.

A waveform that looks plausible is not proof of measurement accuracy.
