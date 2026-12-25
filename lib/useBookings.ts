"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Booking, BookingInput, Resource } from "./types";

const KEY = ["bookings", "mine"];

async function request<T>(init?: RequestInit): Promise<T> {
  const res = await fetch("/api/bookings", init);
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.message ?? "Something went wrong. Try again.");
  return body.data;
}

export function useBookings(rooms: Resource[]) {
  const queryClient = useQueryClient();
  const bookings = useQuery({ queryKey: KEY, queryFn: () => request<Booking[]>() });

  const create = useMutation({
    mutationFn: (input: BookingInput) =>
      request<Booking>({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(input) }),

    // Show the booking before the API answers.
    onMutate: async (input) => {
      await queryClient.cancelQueries({ queryKey: KEY });
      const previous = queryClient.getQueryData<Booking[]>(KEY);
      const optimistic: Booking = {
        ...input,
        id: `saving-${Date.now()}`,
        resourceName: rooms.find((room) => room.id === input.resourceId)?.name ?? "Study room",
        username: "",
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      queryClient.setQueryData<Booking[]>(KEY, (old = []) => [optimistic, ...old]);
      return { previous };
    },
    // The API refused it (for example 409): put the old list back.
    onError: (_error, _input, context) => {
      queryClient.setQueryData(KEY, context?.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });

  return { bookings, create };
}
