"use client";

import type { Resource } from "@/lib/types";
import { useBookings } from "@/lib/useBookings";
import BookingForm from "./BookingForm";
import BookingList from "./BookingList";

export default function Dashboard({ rooms, initialRoomId }: { rooms: Resource[]; initialRoomId: string }) {
  const { bookings, create } = useBookings(rooms);
  return (
    <div className="grid items-start gap-10 md:grid-cols-[22rem_1fr] lg:gap-14">
      <section aria-labelledby="new-booking" className="panel bg-paper">
        <h2 id="new-booking" className="mb-5 text-xl font-bold">New booking</h2>
        {rooms.length > 0 ? (
          <BookingForm
            rooms={rooms}
            initialRoomId={initialRoomId}
            pending={create.isPending}
            error={create.error?.message}
            onSubmit={(input) => create.mutate(input)}
          />
        ) : (
          <p role="alert" className="alert">Rooms could not be loaded. Reload the page to try again.</p>
        )}
      </section>
      <section aria-labelledby="booking-list">
        <h2 id="booking-list" className="mb-4 text-xl font-bold md:pt-6">Booked slots</h2>
        <BookingList query={bookings} />
      </section>
    </div>
  );
}
