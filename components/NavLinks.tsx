"use client";

import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { signOut, useSession } from "next-auth/react";

// Reads the session in the browser. Reading it in the layout would make every page dynamic.
export default function NavLinks() {
  const { data: session, status } = useSession();
  const queryClient = useQueryClient();

  return (
    <>
      <Link href="/resources" className="py-2 hover:text-brand">Rooms</Link>
      {session?.user.role === "student" && <Link href="/dashboard" className="py-2 hover:text-brand">My bookings</Link>}
      {session?.user.role === "staff" && <Link href="/staff" className="py-2 hover:text-brand">Staff</Link>}
      {session ? (
        <button
          className="cursor-pointer py-2 hover:text-brand"
          onClick={() => {
            queryClient.clear();
            signOut({ callbackUrl: "/" });
          }}
        >
          Log out ({session.user.name})
        </button>
      ) : (
        status !== "loading" && <Link href="/login" className="py-2 hover:text-brand">Log in</Link>
      )}
    </>
  );
}
