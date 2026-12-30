"use client";

import { useState } from "react";
import type { BookingInput, Resource } from "@/lib/types";

type Props = {
  rooms: Resource[];
  initialRoomId?: string;
  pending?: boolean;
  /** Message returned by the API, for example the 409 overlap message. */
  error?: string;
  onSubmit: (input: BookingInput) => void;
};

export function validate({ resourceId, date, startTime, endTime }: BookingInput) {
  if (!resourceId || !date || !startTime || !endTime) return "Fill in the room, date, start time and end time.";
  if (startTime >= endTime) return "End time must be after start time.";
  return "";
}

export default function BookingForm({ rooms, initialRoomId = "", pending, error, onSubmit }: Props) {
  const [problem, setProblem] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = Object.fromEntries(new FormData(event.currentTarget)) as BookingInput;
    const found = validate(input);
    setProblem(found);
    if (!found) onSubmit(input);
  }

  const message = problem || error;
  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <label className="block font-medium">
        Room
        <select name="resourceId" className="field font-normal"
          defaultValue={rooms.some((room) => room.id === initialRoomId) ? initialRoomId : ""}>
          <option value="">Choose a room</option>
          {rooms.map((room) => <option key={room.id} value={room.id}>{room.name} ({room.capacity} seats)</option>)}
        </select>
      </label>
      <label className="block font-medium">
        Date
        <input type="date" name="date" className="field font-normal" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block font-medium">
          Start time
          <input type="time" name="startTime" className="field font-normal" />
        </label>
        <label className="block font-medium">
          End time
          <input type="time" name="endTime" className="field font-normal" />
        </label>
      </div>
      {message && <p role="alert" className="alert">{message}</p>}
      <button disabled={pending} className="btn w-full">{pending ? "Booking…" : "Book room"}</button>
    </form>
  );
}
