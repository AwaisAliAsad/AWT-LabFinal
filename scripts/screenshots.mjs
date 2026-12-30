// Usage: node scripts/screenshots.mjs <base url> <output folder>
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const [base = "http://localhost:3000", out = "evidence/screenshots"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
// A date far enough ahead, different on each run, so repeated runs do not clash.
const date = new Date(Date.now() + (30 + Math.floor(Math.random() * 300)) * 86_400_000).toISOString().slice(0, 10);

async function session(username) {
  const page = await (await browser.newContext({ viewport: { width: 1200, height: 760 } })).newPage();
  const shot = (name) => page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  const open = async (path, name) => {
    await page.goto(base + path, { waitUntil: "networkidle" });
    if (name) await shot(name);
  };
  if (username) {
    await open("/login");
    await page.getByLabel("Username").fill(username);
    await page.getByLabel("Password").fill("pass1234");
    await page.getByRole("button", { name: "Log in" }).click();
    await page.waitForURL(/dashboard|staff/);
    await page.waitForLoadState("networkidle");
  }
  return { page, shot, open };
}

const guest = await session();
await guest.open("/", "12-home-full");
await guest.page.screenshot({ path: `${out}/01-home.png` });
await guest.open("/resources", "02-rooms");
await guest.open("/resources?q=library", "03-search");
await guest.open("/resources/room-1", "04-room-detail");
await guest.open("/resources/unknown", "05-custom-404");
await guest.open("/dashboard", "06-login-redirect");
await guest.open("/api/health", "11-health");

const { page, shot } = await session("student1");
await page.getByRole("combobox", { name: "Room" }).selectOption("room-1");
await page.getByLabel("Date").fill(date);
await page.getByLabel("Start time").fill("10:00");
await page.getByLabel("End time").fill("11:00");
await page.getByRole("button", { name: "Book room" }).click();
await page.getByText("pending").first().waitFor();
await shot("07-booking-created");
await page.getByRole("button", { name: "Book room" }).click();
await page.getByText("already booked").waitFor();
await shot("08-conflict-409");
await page.setViewportSize({ width: 390, height: 1000 });
await page.waitForTimeout(300);
await page.screenshot({ path: `${out}/10-mobile.png` });

const staff = await session("staff1");
await staff.open("/staff", "09-staff");
await browser.close();
