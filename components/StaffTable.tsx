"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import type { Booking, BookingStatus } from "@/lib/types";
import StatusBadge from "./StatusBadge";

const NEXT: Record<BookingStatus, { status: BookingStatus; label: string } | null> = {
  pending: { status: "approved", label: "Approve" },
  approved: { status: "completed", label: "Mark completed" },
  completed: null,
};

export default function StaffTable({ bookings }: { bookings: Booking[] }) {
  const router = useRouter();
  const change = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: BookingStatus }) => {
      const res = await fetch(`/api/staff/bookings/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.message ?? "The status could not be changed.");
    },
    onSettled: () => router.refresh(),
  });

  if (bookings.length === 0) return <p>No student has booked a room yet.</p>;
  return (
    <>
      {change.error && <p role="alert" className="alert mb-4">{change.error.message}</p>}
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-2xl text-left">
          <thead className="border-b border-line bg-paper text-muted">
            <tr>{["Room", "Student", "Date", "Time", "Status", "Action"].map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line">
            {bookings.map((b) => {
              const next = NEXT[b.status];
              return (
                <tr key={b.id}>
                  <td className="px-5 py-4 font-bold">{b.resourceName}</td>
                  <td className="px-5">{b.username}</td>
                  <td className="px-5">{b.date}</td>
                  <td className="px-5">{b.startTime} to {b.endTime}</td>
                  <td className="px-5"><StatusBadge status={b.status} /></td>
                  <td className="px-5 py-2">
                    {next && (
                      <button className="btn" disabled={change.isPending}
                        onClick={() => change.mutate({ id: b.id, status: next.status })}>{next.label}</button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
