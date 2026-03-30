'use client';

import type { Lap } from '@/types/stopwatch';
import { formatTime } from '@/lib/time';

type LapListProps = {
  laps: Lap[];
};

const LapRow = ({ lap }: { lap: Lap }) => {
  const time = formatTime(lap.time);

  return (
    <tr data-testid={`lap-row-${lap.id}`} className="text-text-secondary">
      <td className="py-2 pr-4 font-medium">Lap {lap.id}</td>
      <td className="py-2 font-mono text-sm tabular-nums">
        {time.minutes}:{time.seconds}.{time.milliseconds}
      </td>
    </tr>
  );
};

const LapList = ({ laps }: LapListProps) => {
  if (laps.length === 0) return null;

  return (
    <div className="mt-8 w-full max-w-md" data-testid="lap-list">
      <div className="max-h-64 overflow-y-auto rounded-xl bg-bg-primary/80 px-6 py-4 shadow-sm backdrop-blur-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-text-muted">
              <th scope="col" className="pb-2 pr-4 font-medium">Lap</th>
              <th scope="col" className="pb-2 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {laps.map((lap) => (
              <LapRow key={lap.id} lap={lap} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LapList;
