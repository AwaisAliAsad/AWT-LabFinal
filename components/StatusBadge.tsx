import type { BookingStatus } from "@/lib/types";

const STYLES: Record<BookingStatus, string> = {
  pending: "bg-amber-100 text-amber-950",
  approved: "bg-emerald-100 text-emerald-950",
  completed: "bg-slate-200 text-slate-800",
};

export default function StatusBadge({ status }: { status: BookingStatus }) {
  return <span className={`rounded px-2 py-1 text-sm font-semibold ${STYLES[status]}`}>{status}</span>;
}
