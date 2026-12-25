import { expect, test } from "@playwright/test";

test("student1 logs in, books a room, and is told when the slot overlaps", async ({ page }) => {
  const date = new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10);

  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login/);
  await page.getByLabel("Username").fill("student1");
  await page.getByLabel("Password").fill("pass1234");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("heading", { name: "My bookings" })).toBeVisible();
  await expect(page.getByText("You have no bookings yet.")).toBeVisible();

  await page.getByRole("combobox", { name: "Room" }).selectOption("room-1");
  await page.getByLabel("Date").fill(date);
  await page.getByLabel("Start time").fill("10:00");
  await page.getByLabel("End time").fill("11:00");
  await page.getByRole("button", { name: "Book room" }).click();

  const items = page.getByRole("main").getByRole("listitem");
  await expect(items).toHaveCount(1);
  await expect(items.first()).toContainText("Iqbal Room");
  await expect(items.first()).toContainText("10:00 to 11:00");
  await expect(items.first()).toContainText("pending");

  // The same slot again: the API answers 409 and the optimistic row is removed.
  await page.getByRole("button", { name: "Book room" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("already booked from 10:00 to 11:00");
  await expect(items).toHaveCount(1);

  // A student cannot open the staff page or read staff data.
  await page.goto("/staff");
  await expect(page).toHaveURL(/\/dashboard/);
  expect((await page.request.get("/api/staff/bookings")).status()).toBe(403);
});
