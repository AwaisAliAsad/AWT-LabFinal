"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import type { Booking, BookingStatus } from "@/lib/types";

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
      <div className="overflow-x-auto">
        <table className="w-full min-w-2xl text-left">
          <thead className="border-b border-line text-muted">
            <tr>{["Room", "Student", "Date", "Time", "Status", "Action"].map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line">
            {bookings.map((b) => {
              const next = NEXT[b.status];
              return (
                <tr key={b.id}>
                  <td className="py-3 pr-4 font-medium">{b.resourceName}</td>
                  <td className="pr-4">{b.username}</td>
                  <td className="pr-4">{b.date}</td>
                  <td className="pr-4">{b.startTime} to {b.endTime}</td>
                  <td className="pr-4">{b.status}</td>
                  <td>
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
