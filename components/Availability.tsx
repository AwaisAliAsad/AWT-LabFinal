export default function Availability({ available }: { available: boolean }) {
  return (
    <span className={`rounded px-2 py-1 text-sm font-medium ${available ? "bg-emerald-100 text-emerald-900" : "bg-stone-200 text-stone-700"}`}>
      {available ? "Open for booking" : "Closed"}
    </span>
  );
}
