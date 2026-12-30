import { Table } from "./RoomPlan";

const LABELS: [string, number, number][] = [
  ["8 seats", 18, 32], ["12 seats", 258, 32], ["4 seats", 18, 424], ["6 seats", 358, 424],
];

/** Hero drawing: one floor with a booked room. An illustration, not a map of a real building. */
export default function FloorPlan({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-4 -4 568 448" role="img" className={className}
      aria-label="Floor plan of five study rooms. One of them is booked from 10:00 to 11:00.">
      <rect x="170" y="240" width="170" height="200" className="fill-taken" />
      <g fill="none" stroke="currentColor" strokeWidth="4">
        <path d="M0 180V0H560V180M560 240V440H0V240M240 0V180M170 240V440M340 240V440" />
        <path d="M0 180H160M200 180H470M510 180H560M0 240H60M100 240H240M280 240H430M470 240H560" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7">
        <path d="M160 180A40 40 0 0 1 200 140V180M470 180A40 40 0 0 1 510 140V180" />
        <path d="M60 240A40 40 0 0 0 100 280V240M430 240A40 40 0 0 0 470 280V240" />
      </g>
      <Table seats={8} x={105} y={98} />
      <Table seats={12} x={385} y={92} />
      <Table seats={4} x={85} y={345} />
      <Table seats={6} x={450} y={345} />
      <g className="text-brand-dark">
        <path d="M240 240A40 40 0 0 0 280 280V240" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <Table seats={2} x={255} y={335} />
        <text x="255" y="402" textAnchor="middle" fill="currentColor" fontSize="19" fontWeight="700">Booked</text>
        <text x="255" y="424" textAnchor="middle" fill="currentColor" fontSize="18">10:00 to 11:00</text>
      </g>
      <g fill="currentColor" fontSize="18">
        {LABELS.map(([text, x, y]) => <text key={x + text} x={x} y={y}>{text}</text>)}
      </g>
    </svg>
  );
}
