// components/DashedBorder.tsx

interface Props {
  radius?: number;
  strokeColor?: string;
  strokeWidth?: number;
  dash?: number;
  gap?: number;
  offset?: number; // внутренний отступ
}

export default function DashedBorder({
  radius = 20,
  strokeColor = "#8F8F8F",
  strokeWidth = 1.5,
  dash = 6,
  gap = 6,
  offset = 1,
}: Props) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <rect
        x={offset}
        y={offset}
        width={100 - offset * 2}
        height={100 - offset * 2}
        rx={radius}
        ry={radius}
        fill="none"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeDasharray={`${dash} ${gap}`}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
