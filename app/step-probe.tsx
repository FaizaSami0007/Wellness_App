import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppState,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type AppStateStatus,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  computeSessionDelta,
  type StepProbeLifecycleState,
  type StepProbePermissionState,
} from '@/domain/stepProbe';
import {
  stepSensorsAdapter,
  type StepSensorListeningHandle,
} from '@/platform/stepSensorsAdapter';

// Approved DES-OI-002 contrast-remediated palette for this prototype
const PROBE_COLORS = {
  forest: '#173D32',
  background: '#F6F4EC',
  surface: '#FFFFFF',
  lightSage: '#DDE9DF',
  textSecondary: '#526059',
  success: '#276B50',
  sageUi: '#4A6E5B',
  danger: '#B84A4A',
  border: '#D5DDD7',
} as const;

export default function StepProbeScreen() {
  const [lifecycle, setLifecycle] = useState<StepProbeLifecycleState>('initial');
  const [permissionState, setPermissionState] =
    useState<StepProbePermissionState>('not_requested');
  const [sensorAvailable, setSensorAvailable] = useState<boolean | null>(null);
  const [cumulativeCount, setCumulativeCount] = useState<number | null>(null);
  const [sessionBaseline, setSessionBaseline] = useState<number | null>(null);
  const [sessionDelta, setSessionDelta] = useState<number | null>(null);
  const [resetDetected, setResetDetected] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasPromptedPermission, setHasPromptedPermission] = useState<boolean>(false);

  const listeningHandleRef = useRef<StepSensorListeningHandle | null>(null);
  const baselineRef = useRef<number | null>(null);

  const stopListeningSafely = useCallback(() => {
    if (listeningHandleRef.current) {
      listeningHandleRef.current.stop();
      listeningHandleRef.current = null;
      setLifecycle('stopped');
    }
  }, []);

  const refreshEnvironmentStatus = useCallback(
    (prompted: boolean, markResumed = false) => {
      const status = stepSensorsAdapter.getStatus(prompted);
      setPermissionState(status.permissionStatus);
      setSensorAvailable(status.sensorAvailable);

      if (status.permissionStatus === 'denied') {
        stopListeningSafely();
        setLifecycle('permission_denied');
        setErrorMessage('Activity recognition permission denied.');
        return;
      }

      if (!status.nativeModuleAvailable || !status.sensorAvailable) {
        setLifecycle('sensor_unavailable');
        setErrorMessage(status.errorMessage ?? 'Step sensor unavailable on this device.');
        return;
      }

      setErrorMessage(null);
      if (markResumed) {
        setLifecycle(listeningHandleRef.current ? 'listening' : 'resumed');
      } else if (status.permissionStatus === 'not_requested') {
        setLifecycle('permission_not_requested');
      } else {
        setLifecycle('sensor_available');
      }
    },
    [stopListeningSafely]
  );

  useEffect(() => {
    refreshEnvironmentStatus(false, false);

    const subscription = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      if (nextState === 'active') {
        refreshEnvironmentStatus(hasPromptedPermission, true);
      }
    });

    return () => {
      subscription.remove();
      if (listeningHandleRef.current) {
        listeningHandleRef.current.stop();
        listeningHandleRef.current = null;
      }
    };
  }, [hasPromptedPermission, refreshEnvironmentStatus]);

  const handleStartListening = async () => {
    if (listeningHandleRef.current) return;

    setErrorMessage(null);
    let currentPerm = permissionState;

    if (currentPerm !== 'granted') {
      setHasPromptedPermission(true);
      const req = await stepSensorsAdapter.requestPermission();
      currentPerm = req.permissionStatus;
      setPermissionState(currentPerm);

      if (currentPerm !== 'granted') {
        setLifecycle('permission_denied');
        setErrorMessage(req.errorMessage ?? 'Activity recognition permission denied.');
        return;
      }
      setLifecycle('permission_granted');
    }

    const envStatus = stepSensorsAdapter.getStatus(true);
    setSensorAvailable(envStatus.sensorAvailable);
    if (!envStatus.nativeModuleAvailable || !envStatus.sensorAvailable) {
      setLifecycle('sensor_unavailable');
      setErrorMessage(envStatus.errorMessage ?? 'Step sensor unavailable on this device.');
      return;
    }

    baselineRef.current = null;
    setSessionBaseline(null);
    setSessionDelta(null);
    setResetDetected(false);

    const handle = stepSensorsAdapter.startListening(
      (reading) => {
        const result = computeSessionDelta(reading.cumulativeSteps, baselineRef.current);
        if (baselineRef.current === null || result.resetDetected) {
          baselineRef.current = result.baseline;
          setSessionBaseline(result.baseline);
        }
        setCumulativeCount(result.currentCumulative);
        setSessionDelta(result.sessionDelta);
        setResetDetected(result.resetDetected);
      },
      (err) => {
        setLifecycle('error');
        setErrorMessage(err);
      }
    );

    if (handle) {
      listeningHandleRef.current = handle;
      setLifecycle('listening');
    }
  };

  const isListening = lifecycle === 'listening';

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Engineering Feasibility Prototype</Text>
        </View>

        <Text accessibilityRole="header" style={styles.title}>
          Step Counter Test
        </Text>
        <Text style={styles.subtitle}>
          Verifies Expo SDK 54 native Kotlin integration with Android Sensor.TYPE_STEP_COUNTER.
          Session readings remain in memory only and do not represent daily step totals.
        </Text>

        <View style={styles.card}>
          <InfoRow label="Lifecycle State" value={lifecycle} />
          <InfoRow
            label="Permission (ACTIVITY_RECOGNITION)"
            value={
              permissionState === 'granted'
                ? 'Granted'
                : permissionState === 'denied'
                  ? 'Denied'
                  : 'Not Requested'
            }
          />
          <InfoRow
            label="Sensor Availability"
            value={
              sensorAvailable === null
                ? 'Checking...'
                : sensorAvailable
                  ? 'Available (TYPE_STEP_COUNTER)'
                  : 'Step sensor unavailable on this device.'
            }
          />
          <InfoRow
            label="Cumulative Count (Since Reboot)"
            value={cumulativeCount !== null ? String(cumulativeCount) : '—'}
          />
          <InfoRow
            label="Session Baseline"
            value={sessionBaseline !== null ? String(sessionBaseline) : '—'}
          />
          <InfoRow
            label="Session Step Delta"
            value={sessionDelta !== null ? String(sessionDelta) : '—'}
          />
        </View>

        {resetDetected ? (
          <View style={styles.noticeBox}>
            <Text style={styles.noticeText}>
              Counter reset or device reboot detected. Baseline re-anchored without negative steps.
            </Text>
          </View>
        ) : null}

        {errorMessage ? (
          <View accessibilityRole="alert" style={styles.errorBox}>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : null}

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Start listening to hardware step counter"
            disabled={isListening}
            onPress={handleStartListening}
            style={[styles.primaryButton, isListening && styles.disabledButton]}
          >
            <Text style={styles.primaryButtonText}>Start Listening</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Stop listening to hardware step counter"
            disabled={!isListening}
            onPress={stopListeningSafely}
            style={[styles.secondaryButton, !isListening && styles.disabledSecondary]}
          >
            <Text style={styles.secondaryButtonText}>Stop Listening</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: PROBE_COLORS.background,
  },
  container: {
    padding: 20,
    gap: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: PROBE_COLORS.lightSage,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    color: PROBE_COLORS.forest,
    fontSize: 13,
    fontWeight: '600',
  },
  title: {
    color: PROBE_COLORS.forest,
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: PROBE_COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    backgroundColor: PROBE_COLORS.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: PROBE_COLORS.border,
    gap: 12,
  },
  row: {
    gap: 2,
  },
  rowLabel: {
    color: PROBE_COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  rowValue: {
    color: PROBE_COLORS.forest,
    fontSize: 16,
    fontWeight: '600',
  },
  noticeBox: {
    backgroundColor: PROBE_COLORS.lightSage,
    borderLeftWidth: 4,
    borderLeftColor: PROBE_COLORS.sageUi,
    padding: 12,
    borderRadius: 8,
  },
  noticeText: {
    color: PROBE_COLORS.forest,
    fontSize: 14,
  },
  errorBox: {
    backgroundColor: PROBE_COLORS.surface,
    borderWidth: 1,
    borderColor: PROBE_COLORS.danger,
    padding: 12,
    borderRadius: 8,
  },
  errorText: {
    color: PROBE_COLORS.danger,
    fontSize: 14,
    fontWeight: '500',
  },
  actions: {
    gap: 12,
  },
  primaryButton: {
    minHeight: 48,
    backgroundColor: PROBE_COLORS.forest,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  disabledButton: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: PROBE_COLORS.surface,
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    minHeight: 48,
    backgroundColor: PROBE_COLORS.surface,
    borderWidth: 1.5,
    borderColor: PROBE_COLORS.sageUi,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  disabledSecondary: {
    opacity: 0.45,
  },
  secondaryButtonText: {
    color: PROBE_COLORS.forest,
    fontSize: 16,
    fontWeight: '600',
  },
});
