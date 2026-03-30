'use client';

import { formatTime } from '@/lib/time';

type StopwatchDisplayProps = {
  elapsedTime: number;
};

const StopwatchDisplay = ({ elapsedTime }: StopwatchDisplayProps) => {
  const { minutes, seconds, milliseconds } = formatTime(elapsedTime);

  return (
    <div className="flex items-baseline justify-center font-mono tabular-nums" data-testid="stopwatch-display">
      <span className="text-7xl font-bold tracking-tight text-text-primary sm:text-8xl">
        {minutes}
      </span>
      <span className="mx-1 text-5xl font-light text-text-muted sm:text-6xl">:</span>
      <span className="text-7xl font-bold tracking-tight text-text-primary sm:text-8xl">
        {seconds}
      </span>
      <span className="mx-1 text-5xl font-light text-text-muted sm:text-6xl">:</span>
      <span className="text-5xl font-semibold tracking-tight text-text-secondary sm:text-6xl">
        {milliseconds}
      </span>
    </div>
  );
};

export default StopwatchDisplay;
