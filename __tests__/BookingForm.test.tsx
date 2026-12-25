import { fireEvent, render, screen } from "@testing-library/react";
import BookingForm from "@/components/BookingForm";

test("shows a validation message and does not submit when the form is empty", () => {
  const onSubmit = jest.fn();
  render(<BookingForm rooms={[]} onSubmit={onSubmit} />);

  fireEvent.click(screen.getByRole("button", { name: "Book room" }));

  expect(screen.getByRole("alert")).toHaveTextContent("Fill in the room, date, start time and end time.");
  expect(onSubmit).not.toHaveBeenCalled();
});
