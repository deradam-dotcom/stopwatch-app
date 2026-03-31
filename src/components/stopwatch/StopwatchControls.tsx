'use client';

import type { StopwatchStatus } from '@/types/stopwatch';
import { cn } from '@/lib/utils';

type StopwatchControlsProps = {
  status: StopwatchStatus;
  hasLaps: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onLap: () => void;
  onClearLaps: () => void;
};

const StopwatchControls = ({
  status,
  hasLaps,
  onStart,
  onPause,
  onReset,
  onLap,
  onClearLaps
}: StopwatchControlsProps) => {
  const isIdle = status === 'idle';
  const isRunning = status === 'running';

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {isRunning ? (
        <button
          onClick={onPause}
          data-testid="pause-button"
          className={cn(
            'rounded-full border border-transparent px-8 py-3 text-sm font-semibold tracking-wide text-white uppercase',
            'bg-accent-amber hover:bg-accent-amber-hover',
            'transition-colors duration-150',
            'shadow-md hover:shadow-lg'
          )}
        >
          Pause
        </button>
      ) : (
        <button
          onClick={onStart}
          data-testid="start-button"
          className={cn(
            'rounded-full border border-transparent px-8 py-3 text-sm font-semibold tracking-wide text-white uppercase',
            'bg-accent-green hover:bg-accent-green-hover',
            'transition-colors duration-150',
            'shadow-md hover:shadow-lg'
          )}
        >
          {isIdle ? 'Start' : 'Resume'}
        </button>
      )}
      {isRunning && (
        <button
          onClick={onLap}
          data-testid="lap-button"
          className={cn(
            'rounded-full border border-transparent px-8 py-3 text-sm font-semibold tracking-wide text-white uppercase',
            'bg-primary hover:bg-primary-hover',
            'transition-colors duration-150',
            'shadow-md hover:shadow-lg'
          )}
        >
          Lap
        </button>
      )}
      <button
        onClick={onReset}
        disabled={isIdle}
        data-testid="reset-button"
        className={cn(
          'rounded-full border border-transparent px-8 py-3 text-sm font-semibold tracking-wide uppercase',
          'transition-colors duration-150',
          'shadow-md hover:shadow-lg',
          isIdle
            ? 'cursor-not-allowed bg-bg-disabled text-text-disabled'
            : 'bg-accent-red text-white hover:bg-accent-red-hover'
        )}
      >
        Reset
      </button>
      {hasLaps && !isRunning && (
        <button
          onClick={onClearLaps}
          data-testid="clear-laps-button"
          className={cn(
            'rounded-full px-8 py-3 text-sm font-semibold tracking-wide uppercase',
            'border border-border-light bg-bg-primary text-text-secondary',
            'hover:bg-bg-muted',
            'transition-colors duration-150',
            'shadow-sm hover:shadow-md'
          )}
        >
          Clear Laps
        </button>
      )}
    </div>
  );
};

export default StopwatchControls;
