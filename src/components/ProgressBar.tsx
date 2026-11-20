export function ProgressBar({ value }: { value: number | null }) {
  const width = value == null ? 0 : Math.max(0, Math.min(100, Math.round(value * 100)));
  return (
    <div
      className="h-1.5 border border-line bg-raised"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={width}
      aria-label={value == null ? "not started" : `${width} percent`}
    >
      <div className="h-full bg-green" style={{ width: `${width}%` }} />
    </div>
  );
}
