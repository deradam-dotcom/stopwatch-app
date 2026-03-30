import { useEffect, useRef, useState } from 'react';

import type { Lap, StopwatchStatus } from '@/types/stopwatch';

export const useStopwatch = () => {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [status, setStatus] = useState<StopwatchStatus>('idle');
  const [laps, setLaps] = useState<Lap[]>([]);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);
  const lapCounter = useRef(0);

  const clearTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const start = () => {
    if (status === 'running') return;

    const now = performance.now();
    startTimeRef.current = now - elapsedTime;

    clearTimer();
    intervalRef.current = setInterval(() => {
      setElapsedTime(performance.now() - startTimeRef.current);
    }, 10);

    setStatus('running');
  };

  const pause = () => {
    if (status !== 'running') return;

    clearTimer();
    setStatus('paused');
  };

  const reset = () => {
    clearTimer();
    setElapsedTime(0);
    setStatus('idle');
    setLaps([]);
    lapCounter.current = 0;
  };

  const lap = () => {
    if (status !== 'running') return;

    const lastLapTime = laps.length > 0 ? laps[0].time : 0;
    lapCounter.current += 1;

    setLaps((prev) => [
      {
        id: lapCounter.current,
        time: elapsedTime,
        delta: elapsedTime - lastLapTime,
      },
      ...prev,
    ]);
  };

  const clearLaps = () => {
    setLaps([]);
    lapCounter.current = 0;
  };

  return {
    elapsedTime,
    status,
    laps,
    start,
    pause,
    reset,
    lap,
    clearLaps,
  };
};
