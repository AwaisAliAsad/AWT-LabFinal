/** Top view of a table with one chair per seat, centred on x and y. */
export function Table({ seats, x, y }: { seats: number; x: number; y: number }) {
  const ends = seats >= 6 ? 2 : 0;
  const top = Math.ceil((seats - ends) / 2);
  const width = Math.max(top * 20 + 6, 34);
  const row = (count: number, dy: number) =>
    Array.from({ length: count }, (_, i) => (
      <rect key={`${dy}-${i}`} x={(i - (count - 1) / 2) * 20 - 6} y={dy} width="12" height="9" rx="3" />
    ));
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x={-width / 2} y="-15" width={width} height="30" rx="4" fill="currentColor" fillOpacity="0.1" />
      {row(top, -28)}
      {row(seats - ends - top, 19)}
      {ends > 0 && (
        <>
          <rect x={-width / 2 - 13} y="-6" width="9" height="12" rx="3" />
          <rect x={width / 2 + 4} y="-6" width="9" height="12" rx="3" />
        </>
      )}
    </g>
  );
}

/** Floor plan of one room, drawn from its real number of seats. */
export default function RoomPlan({ seats, className = "" }: { seats: number; className?: string }) {
  return (
    <svg viewBox="0 0 220 124" aria-hidden="true" className={className}>
      <path d="M170 116H212V8H8V116H142" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M142 116A28 28 0 0 1 170 88V116" fill="none" stroke="currentColor" strokeWidth="1" />
      <Table seats={seats} x={110} y={58} />
    </svg>
  );
}
