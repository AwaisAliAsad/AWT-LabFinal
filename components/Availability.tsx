export default function Availability({ available }: { available: boolean }) {
  return (
    <span className={`rounded px-2 py-1 text-sm font-semibold ${available ? "bg-emerald-100 text-emerald-950" : "bg-slate-200 text-slate-800"}`}>
      {available ? "Open for booking" : "Closed"}
    </span>
  );
}
