import { render, screen } from "@testing-library/react";
import ResourceCard from "@/components/ResourceCard";

const room = {
  id: "room-1", name: "Iqbal Room", location: "Library, floor 1", capacity: 4,
  available: true, opensAt: "08:00", closesAt: "20:00",
};

test("shows whether the room can be booked", () => {
  const { rerender } = render(<ResourceCard resource={room} />);
  expect(screen.getByText("Open for booking")).toBeInTheDocument();

  rerender(<ResourceCard resource={{ ...room, available: false }} />);
  expect(screen.getByText("Closed")).toBeInTheDocument();
  expect(screen.queryByText("Open for booking")).not.toBeInTheDocument();
});
