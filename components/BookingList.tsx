"use client";

import type { UseQueryResult } from "@tanstack/react-query";
import type { Booking } from "@/lib/types";

export default function BookingList({ query }: { query: UseQueryResult<Booking[], Error> }) {
  if (query.isPending) return <p role="status">Loading your bookings…</p>;
  if (query.isError)
    return (
      <div role="alert" className="alert">
        <p className="mb-3">Your bookings could not be loaded. {query.error.message}</p>
        <button onClick={() => query.refetch()} className="btn">Try again</button>
      </div>
    );
  if (query.data.length === 0) return <p>You have no bookings yet. Use the form to book a room.</p>;

  return (
    <ul className="divide-y divide-line border-y border-line">
      {query.data.map((booking) => (
        <li key={booking.id} className="flex flex-wrap items-center justify-between gap-2 py-4">
          <div>
            <p className="font-semibold">{booking.resourceName}</p>
            <p className="text-muted">{booking.date}, {booking.startTime} to {booking.endTime}</p>
          </div>
          <span className="rounded bg-stone-100 px-2 py-1 text-sm font-medium">
            {booking.id.startsWith("saving-") ? "saving…" : booking.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
