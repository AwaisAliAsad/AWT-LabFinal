const OPEN = 8 * 60;
const CLOSE = 20 * 60;
const TONES = { brand: "bg-brand", taken: "bg-taken", refused: "border-2 border-dashed border-red-600 bg-red-50" };

const percent = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return ((hours * 60 + minutes - OPEN) / (CLOSE - OPEN)) * 100;
};

/** Shows a time slot inside the opening hours, 08:00 to 20:00. The times are always written next to it. */
export default function DayBar({ start, end, tone = "brand", className = "h-2" }: {
  start: string; end: string; tone?: keyof typeof TONES; className?: string;
}) {
  return (
    <div aria-hidden="true" className={`relative overflow-hidden rounded bg-[#e3e8f2] ${className}`}>
      <div
        className={`absolute inset-y-0 rounded ${TONES[tone]}`}
        style={{ left: `${percent(start)}%`, width: `${percent(end) - percent(start)}%` }}
      />
    </div>
  );
}
