'use client';

import type { Lap } from '@/types/stopwatch';
import { formatTime } from '@/lib/time';

type LapListProps = {
  laps: Lap[];
};

const LapRow = ({ lap, isBest, isWorst }: { lap: Lap; isBest: boolean; isWorst: boolean }) => {
  const totalTime = formatTime(lap.time);
  const deltaTime = formatTime(lap.delta);

  return (
    <tr
      data-testid={`lap-row-${lap.id}`}
      className={
        isBest
          ? 'bg-emerald-50 text-emerald-700'
          : isWorst
            ? 'bg-red-50 text-accent-red'
            : 'text-text-secondary'
      }
    >
      <td className="py-2 pr-4 font-medium">Lap {lap.id}</td>
      <td className="py-2 pr-4 font-mono text-sm">
        {deltaTime.minutes}:{deltaTime.seconds}.{deltaTime.milliseconds}
      </td>
      <td className="py-2 font-mono text-sm">
        {totalTime.minutes}:{totalTime.seconds}.{totalTime.milliseconds}
      </td>
    </tr>
  );
};

const LapList = ({ laps }: LapListProps) => {
  if (laps.length === 0) return null;

  const deltas = laps.map((l) => l.delta);
  const minDelta = Math.min(...deltas);
  const maxDelta = Math.max(...deltas);
  const showHighlights = laps.length >= 3;

  return (
    <div className="mt-8 w-full max-w-md" data-testid="lap-list">
      <div className="max-h-64 overflow-y-auto rounded-xl bg-white/80 px-6 py-4 shadow-sm backdrop-blur-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-text-muted">
              <th scope="col" className="pb-2 pr-4 font-medium">Lap</th>
              <th scope="col" className="pb-2 pr-4 font-medium">Split</th>
              <th scope="col" className="pb-2 font-medium">Total</th>
            </tr>
          </thead>
          <tbody>
            {laps.map((lap) => (
              <LapRow
                key={lap.id}
                lap={lap}
                isBest={showHighlights && lap.delta === minDelta}
                isWorst={showHighlights && lap.delta === maxDelta}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LapList;
