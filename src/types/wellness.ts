export type PulseContext = 'resting' | 'post_walk' | 'stressed' | 'morning' | 'other';
export type SignalQuality = 'good' | 'insufficient' | 'rejected';

export interface WaterLog {
  id: string;
  amountMl: number;
  loggedAt: string;
  source: 'manual' | 'notification';
}

export interface PulseReading {
  id: string;
  bpm: number;
  measuredAt: string;
  contextTag: PulseContext;
  signalQuality: SignalQuality;
  algorithmVersion: string;
}

export interface DailyActivity {
  id: string;
  localDate: string;
  steps: number;
  distanceM?: number;
  activeMinutes?: number;
  source: string;
}
