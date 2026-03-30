type StopwatchStatus = 'idle' | 'running' | 'paused';

type Lap = {
  id: number;
  time: number;
  delta: number;
};

type FormattedTime = {
  minutes: string;
  seconds: string;
  milliseconds: string;
};

export type { FormattedTime, Lap, StopwatchStatus };
