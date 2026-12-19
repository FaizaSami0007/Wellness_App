export type StepProbePermissionState = 'not_requested' | 'granted' | 'denied';

export type StepProbeLifecycleState =
  | 'initial'
  | 'permission_not_requested'
  | 'permission_granted'
  | 'permission_denied'
  | 'sensor_available'
  | 'sensor_unavailable'
  | 'listening'
  | 'stopped'
  | 'error'
  | 'resumed';

export interface SessionDeltaResult {
  sessionDelta: number;
  baseline: number;
  currentCumulative: number;
  resetDetected: boolean;
  status: 'normal' | 'reset_detected';
}

/**
 * Computes in-memory session step delta from Android's cumulative TYPE_STEP_COUNTER.
 * Never returns a negative step count and never masks a counter reset/reboot as normal steps.
 */
export function computeSessionDelta(
  currentCumulativeCount: number,
  sessionBaseline: number | null
): SessionDeltaResult {
  if (!Number.isFinite(currentCumulativeCount) || currentCumulativeCount < 0) {
    const safeBaseline = sessionBaseline !== null && sessionBaseline >= 0 ? sessionBaseline : 0;
    return {
      sessionDelta: 0,
      baseline: safeBaseline,
      currentCumulative: 0,
      resetDetected: true,
      status: 'reset_detected',
    };
  }

  const normalizedCurrent = Math.floor(currentCumulativeCount);

  if (sessionBaseline === null) {
    return {
      sessionDelta: 0,
      baseline: normalizedCurrent,
      currentCumulative: normalizedCurrent,
      resetDetected: false,
      status: 'normal',
    };
  }

  if (normalizedCurrent < sessionBaseline) {
    return {
      sessionDelta: 0,
      baseline: normalizedCurrent,
      currentCumulative: normalizedCurrent,
      resetDetected: true,
      status: 'reset_detected',
    };
  }

  return {
    sessionDelta: normalizedCurrent - sessionBaseline,
    baseline: sessionBaseline,
    currentCumulative: normalizedCurrent,
    resetDetected: false,
    status: 'normal',
  };
}
