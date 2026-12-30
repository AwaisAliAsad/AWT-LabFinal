"use client";

import type { UseQueryResult } from "@tanstack/react-query";
import type { Booking } from "@/lib/types";
import DayBar from "./DayBar";
import StatusBadge from "./StatusBadge";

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
        <li key={booking.id} className="py-5">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-lg font-bold">{booking.resourceName}</p>
              <p className="text-muted">{booking.date}, {booking.startTime} to {booking.endTime}</p>
            </div>
            {booking.id.startsWith("saving-")
              ? <span className="py-1 text-sm text-muted">saving…</span>
              : <StatusBadge status={booking.status} />}
          </div>
          <DayBar start={booking.startTime} end={booking.endTime} />
          <p aria-hidden="true" className="mt-1.5 flex justify-between text-sm text-muted"><span>08:00</span><span>20:00</span></p>
        </li>
      ))}
    </ul>
  );
}
