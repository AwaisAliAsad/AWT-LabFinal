import Link from "next/link";
import DayBar from "@/components/DayBar";
import FloorPlan from "@/components/FloorPlan";

// SSG: built once, nothing on this page depends on the user or the API.
export const dynamic = "force-static";

const SLOTS = [
  { title: "Already booked", start: "10:00", end: "11:00", tone: "taken", note: "Another student has this hour." },
  { title: "Refused", start: "10:30", end: "11:30", tone: "refused", note: "It overlaps by 30 minutes. The site tells you which slot is taken." },
  { title: "Accepted", start: "11:00", end: "12:00", tone: "brand", note: "It starts exactly when the first booking ends." },
] as const;

const STEPS = [
  { title: "Choose a room", text: "Search by room or building and compare the number of seats." },
  { title: "Pick a date and time", text: "Your booking appears in your list straight away as pending." },
  { title: "Wait for approval", text: "Staff approve the booking, and its status changes in your list." },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-brand-dark text-white">
        <div className="shell grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Book a study room on campus</h1>
            <p className="mt-6 max-w-lg text-lg text-blue-100">
              See which rooms are open and how many people they seat, then reserve a time between 08:00 and 20:00.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/resources" className="btn bg-white text-brand-dark hover:bg-blue-100 focus-visible:outline-white">Find a room</Link>
              <Link href="/dashboard" className="py-2 font-semibold underline underline-offset-4 focus-visible:outline-white">See my bookings</Link>
            </div>
          </div>
          <FloorPlan className="w-full" />
        </div>
      </section>

      <section className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 className="section-title">Two groups never get the same room</h2>
          <p className="mt-4 text-lg text-muted">
            Every request is checked against the bookings that room already has on that day.
          </p>
        </div>
        <div className="space-y-8">
          {SLOTS.map(({ title, note, ...slot }) => (
            <div key={title}>
              <p className="mb-2 flex flex-wrap justify-between gap-x-4">
                <span className="font-bold">{title}</span>
                <span>{slot.start} to {slot.end}</span>
              </p>
              <DayBar {...slot} className="h-9" />
              <p className="mt-2 text-muted">{note}</p>
            </div>
          ))}
          <p className="flex justify-between border-t border-line pt-2 text-sm text-muted">
            <span>Opens 08:00</span><span>Closes 20:00</span>
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="shell py-16 sm:py-24">
          <h2 className="section-title">How a booking works</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className="border-t-2 border-brand pt-5">
                <h3 className="text-xl font-bold">{i + 1}. {title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell flex flex-wrap items-center justify-between gap-8 py-16 sm:py-20">
        <div>
          <h2 className="section-title">Need a room this week?</h2>
          <p className="mt-3 text-lg text-muted">You can look at every room without logging in.</p>
        </div>
        <Link href="/resources" className="btn">Find a room</Link>
      </section>
    </>
  );
}
