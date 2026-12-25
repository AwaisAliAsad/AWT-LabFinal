import Link from "next/link";

// SSG: built once, nothing on this page depends on the user or the API.
export const dynamic = "force-static";

export default function HomePage() {
  return (
    <div className="max-w-2xl py-8">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Book a study room on campus</h1>
      <p className="mt-5 text-lg text-muted">
        See which rooms are open, how many people they fit, and reserve a time slot. If someone already
        has the room at that time, you will be told which slot is taken.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/resources" className="btn">Browse rooms</Link>
        <Link href="/dashboard" className="btn-outline">My bookings</Link>
      </div>
    </div>
  );
}
