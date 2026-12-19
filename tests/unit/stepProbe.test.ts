import { computeSessionDelta } from '@/domain/stepProbe';
import { createStepSensorsAdapter } from '@/platform/stepSensorsAdapter';
import type { StepSensorsNativeModule } from '../../modules/step-sensors';

describe('computeSessionDelta', () => {
  it('captures session baseline on first reading with zero delta', () => {
    const result = computeSessionDelta(4250.8, null);
    expect(result).toEqual({
      sessionDelta: 0,
      baseline: 4250,
      currentCumulative: 4250,
      resetDetected: false,
      status: 'normal',
    });
  });

  it('calculates positive session delta when cumulative count increases', () => {
    const result = computeSessionDelta(4385, 4250);
    expect(result).toEqual({
      sessionDelta: 135,
      baseline: 4250,
      currentCumulative: 4385,
      resetDetected: false,
      status: 'normal',
    });
  });

  it('detects counter reset or reboot without producing a negative delta', () => {
    const result = computeSessionDelta(42, 4250);
    expect(result.resetDetected).toBe(true);
    expect(result.status).toBe('reset_detected');
    expect(result.sessionDelta).toBe(0);
    expect(result.baseline).toBe(42);
  });

  it('guards against negative or non-finite hardware values', () => {
    const result = computeSessionDelta(-10, 100);
    expect(result.sessionDelta).toBe(0);
    expect(result.resetDetected).toBe(true);
  });
});

describe('createStepSensorsAdapter', () => {
  it('reports sensor unavailable cleanly when native module is absent (Expo Go / Jest)', () => {
    const adapter = createStepSensorsAdapter(null);
    const status = adapter.getStatus(false);
    expect(status.nativeModuleAvailable).toBe(false);
    expect(status.sensorAvailable).toBe(false);
    expect(status.errorMessage).toContain('Custom Android Development Build');
  });

  it('reports sensor unavailable when hardware TYPE_STEP_COUNTER is missing', () => {
    const mockNative: StepSensorsNativeModule = {
      isStepCounterAvailable: () => false,
      getPermissionStatus: () => 'granted',
      requestPermission: async () => ({ status: 'granted', canAskAgain: true }),
      startListening: () => ({
        started: false,
        errorCode: 'SENSOR_UNAVAILABLE',
        message: 'Step sensor unavailable on this device.',
      }),
      stopListening: () => true,
      addListener: () => ({ remove: jest.fn() }),
    };

    const adapter = createStepSensorsAdapter(mockNative);
    const status = adapter.getStatus(true);
    expect(status.sensorAvailable).toBe(false);
    expect(status.errorMessage).toBe('Step sensor unavailable on this device.');
  });

  it('handles permission-denied state and stops listening cleanly on cleanup', async () => {
    const removeMock = jest.fn();
    const stopMock = jest.fn(() => true);
    let capturedListener: ((e: {
      cumulativeSteps: number;
      timestampMs: number;
      sensorAvailable: boolean;
      permissionStatus: 'granted';
      status: 'listening';
    }) => void) | null = null;

    const mockNative: StepSensorsNativeModule = {
      isStepCounterAvailable: () => true,
      getPermissionStatus: () => 'denied',
      requestPermission: async () => ({ status: 'denied', canAskAgain: false }),
      startListening: () => ({ started: true, errorCode: null, message: null }),
      stopListening: stopMock,
      addListener: (_eventName, listener) => {
        capturedListener = listener;
        return { remove: removeMock };
      },
    };

    const adapter = createStepSensorsAdapter(mockNative);
    const permRes = await adapter.requestPermission();
    expect(permRes.permissionStatus).toBe('denied');

    const onReading = jest.fn();
    const onError = jest.fn();
    const handle = adapter.startListening(onReading, onError);
    expect(handle).not.toBeNull();

    capturedListener!({
      cumulativeSteps: 100,
      timestampMs: 123456,
      sensorAvailable: true,
      permissionStatus: 'granted',
      status: 'listening',
    });
    expect(onReading).toHaveBeenCalledWith({ cumulativeSteps: 100, timestampMs: 123456 });

    handle!.stop();
    handle!.stop(); // Idempotent cleanup
    expect(removeMock).toHaveBeenCalledTimes(1);
    expect(stopMock).toHaveBeenCalledTimes(1);
  });
});
