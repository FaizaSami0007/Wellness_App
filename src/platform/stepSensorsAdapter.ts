import {
  StepSensorsNative,
  type NativeStepReadingEvent,
  type StepSensorsNativeModule,
} from '../../modules/step-sensors';
import type { StepProbePermissionState } from '@/domain/stepProbe';

export interface StepSensorEnvironmentStatus {
  nativeModuleAvailable: boolean;
  sensorAvailable: boolean;
  permissionStatus: StepProbePermissionState;
  errorMessage: string | null;
}

export interface StepSensorListeningHandle {
  stop: () => void;
}

export interface StepSensorReading {
  cumulativeSteps: number;
  timestampMs: number;
}

function mapPermissionStatus(status: string): StepProbePermissionState {
  if (status === 'granted') return 'granted';
  if (status === 'denied') return 'denied';
  return 'not_requested';
}

export function createStepSensorsAdapter(
  nativeModule: StepSensorsNativeModule | null = StepSensorsNative
) {
  function getStatus(hasPromptedBefore = false): StepSensorEnvironmentStatus {
    if (!nativeModule) {
      return {
        nativeModuleAvailable: false,
        sensorAvailable: false,
        permissionStatus: 'not_requested',
        errorMessage:
          'Native StepSensors module is unavailable in this runtime. A Custom Android Development Build is required.',
      };
    }

    const nativePerm = nativeModule.getPermissionStatus();
    const permissionStatus: StepProbePermissionState =
      nativePerm === 'denied' && !hasPromptedBefore ? 'not_requested' : mapPermissionStatus(nativePerm);
    const sensorAvailable = nativeModule.isStepCounterAvailable();

    return {
      nativeModuleAvailable: true,
      sensorAvailable,
      permissionStatus,
      errorMessage: sensorAvailable ? null : 'Step sensor unavailable on this device.',
    };
  }

  async function requestPermission(): Promise<{
    permissionStatus: StepProbePermissionState;
    canAskAgain: boolean;
    errorMessage: string | null;
  }> {
    if (!nativeModule) {
      return {
        permissionStatus: 'denied',
        canAskAgain: false,
        errorMessage: 'Native StepSensors module is unavailable in this runtime.',
      };
    }

    try {
      const response = await nativeModule.requestPermission();
      const permissionStatus = mapPermissionStatus(response.status);
      return {
        permissionStatus,
        canAskAgain: response.canAskAgain ?? true,
        errorMessage:
          permissionStatus === 'granted'
            ? null
            : 'Activity recognition permission was denied.',
      };
    } catch {
      return {
        permissionStatus: 'denied',
        canAskAgain: false,
        errorMessage: 'Unable to request activity recognition permission.',
      };
    }
  }

  function startListening(
    onReading: (reading: StepSensorReading) => void,
    onError: (message: string) => void
  ): StepSensorListeningHandle | null {
    if (!nativeModule) {
      onError('Native StepSensors module is unavailable in this runtime.');
      return null;
    }

    const startResult = nativeModule.startListening();
    if (!startResult.started) {
      onError(startResult.message ?? 'Step sensor unavailable on this device.');
      return null;
    }

    const subscription = nativeModule.addListener(
      'onStepCountChanged',
      (event: NativeStepReadingEvent) => {
        onReading({
          cumulativeSteps: event.cumulativeSteps,
          timestampMs: event.timestampMs,
        });
      }
    );

    let stopped = false;
    return {
      stop: () => {
        if (stopped) return;
        stopped = true;
        subscription.remove();
        nativeModule.stopListening();
      },
    };
  }

  return {
    isNativeModuleAvailable: () => nativeModule !== null,
    getStatus,
    requestPermission,
    startListening,
  };
}

export const stepSensorsAdapter = createStepSensorsAdapter();
