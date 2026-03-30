'use client';

type AnalogClockProps = {
  elapsedTime: number;
};

const CLOCK_SIZE = 200;
const CENTER = CLOCK_SIZE / 2;
const FACE_RADIUS = 88;
const round = (n: number) => Math.round(n * 100) / 100;

const Hand = ({
  angle,
  length,
  width,
  color
}: {
  angle: number;
  length: number;
  width: number;
  color: string;
}) => {
  const rad = ((angle - 90) * Math.PI) / 180;
  const x = round(CENTER + length * Math.cos(rad));
  const y = round(CENTER + length * Math.sin(rad));

  return (
    <line
      x1={CENTER}
      y1={CENTER}
      x2={x}
      y2={y}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
};

const TickMarks = () => {
  const ticks = [];

  for (let i = 0; i < 60; i++) {
    const isMajor = i % 5 === 0;
    const rad = ((i * 6 - 90) * Math.PI) / 180;
    const outerR = FACE_RADIUS;
    const innerR = isMajor ? FACE_RADIUS - 10 : FACE_RADIUS - 5;

    ticks.push(
      <line
        key={i}
        x1={round(CENTER + innerR * Math.cos(rad))}
        y1={round(CENTER + innerR * Math.sin(rad))}
        x2={round(CENTER + outerR * Math.cos(rad))}
        y2={round(CENTER + outerR * Math.sin(rad))}
        stroke={isMajor ? '#374151' : '#d1d5db'}
        strokeWidth={isMajor ? 2 : 1}
      />
    );
  }

  return <>{ticks}</>;
};

const AnalogClock = ({ elapsedTime }: AnalogClockProps) => {
  const totalSeconds = elapsedTime / 1000;
  const totalMinutes = totalSeconds / 60;
  const totalHours = totalMinutes / 60;

  const secondAngle = (totalSeconds % 60) * 6;
  const minuteAngle = (totalMinutes % 60) * 6;
  const hourAngle = (totalHours % 12) * 30;

  return (
    <div className="flex items-center justify-center" data-testid="analog-clock">
      <svg
        width={CLOCK_SIZE}
        height={CLOCK_SIZE}
        viewBox={`0 0 ${CLOCK_SIZE} ${CLOCK_SIZE}`}
        className="drop-shadow-md"
        role="img"
        aria-label="Analog clock displaying elapsed stopwatch time"
      >
        <circle
          cx={CENTER}
          cy={CENTER}
          r={FACE_RADIUS + 4}
          fill="#f9fafb"
          stroke="#e5e7eb"
          strokeWidth={2}
        />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={FACE_RADIUS}
          fill="white"
          stroke="#d1d5db"
          strokeWidth={1}
        />
        <TickMarks />
        <Hand angle={hourAngle} length={45} width={4} color="#1f2937" />
        <Hand angle={minuteAngle} length={60} width={3} color="#374151" />
        <Hand angle={secondAngle} length={72} width={1.5} color="#ef4444" />
        <circle cx={CENTER} cy={CENTER} r={4} fill="#ef4444" />
        <circle cx={CENTER} cy={CENTER} r={2} fill="white" />
      </svg>
    </div>
  );
};

export default AnalogClock;
