import { requireOptionalNativeModule } from 'expo-modules-core';

export type NativePermissionStatus = 'granted' | 'denied' | 'undetermined';

export interface NativeStepReadingEvent {
  cumulativeSteps: number;
  timestampMs: number;
  sensorAvailable: boolean;
  permissionStatus: NativePermissionStatus;
  status: 'listening';
}

export interface NativeStartListeningResult {
  started: boolean;
  errorCode: string | null;
  message: string | null;
}

export interface NativePermissionResponse {
  status: NativePermissionStatus;
  canAskAgain?: boolean;
}

export interface StepSensorsNativeModule {
  isStepCounterAvailable(): boolean;
  getPermissionStatus(): NativePermissionStatus;
  requestPermission(): Promise<NativePermissionResponse>;
  startListening(): NativeStartListeningResult;
  stopListening(): boolean;
  addListener(
    eventName: 'onStepCountChanged',
    listener: (event: NativeStepReadingEvent) => void
  ): { remove: () => void };
}

export const StepSensorsNative =
  requireOptionalNativeModule<StepSensorsNativeModule>('StepSensors');
