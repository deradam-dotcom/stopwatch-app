'use client';

import { useStopwatch } from '@/hooks/useStopwatch';
import AnalogClock from './AnalogClock';
import LapList from './LapList';
import StopwatchControls from './StopwatchControls';
import StopwatchDisplay from './StopwatchDisplay';

const Stopwatch = () => {
  const { elapsedTime, status, laps, start, pause, reset, lap, clearLaps } = useStopwatch();

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <AnalogClock elapsedTime={elapsedTime} />
      <StopwatchDisplay elapsedTime={elapsedTime} />
      <StopwatchControls
        status={status}
        hasLaps={laps.length > 0}
        onStart={start}
        onPause={pause}
        onReset={reset}
        onLap={lap}
        onClearLaps={clearLaps}
      />
      <LapList laps={laps} />
    </div>
  );
};

export default Stopwatch;
