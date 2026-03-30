interface WindDirectionProps {
  direction: string;
  size?: number;
}

const directionDegrees: Record<string, number> = {
  N: 0, NNE: 22.5, NE: 45, ENE: 67.5,
  E: 90, ESE: 112.5, SE: 135, SSE: 157.5,
  S: 180, SSW: 202.5, SW: 225, WSW: 247.5,
  W: 270, WNW: 292.5, NW: 315, NNW: 337.5,
};

export function WindDirectionArrow({ direction, size = 20 }: WindDirectionProps) {
  const deg = directionDegrees[direction.toUpperCase()] ?? 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{ transform: `rotate(${deg}deg)` }}
      className="inline-block"
      aria-label={`Wind from ${direction}`}
    >
      <path
        d="M12 2 L16 20 L12 16 L8 20 Z"
        fill="currentColor"
      />
    </svg>
  );
}
