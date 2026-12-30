import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Dashboard from "@/components/Dashboard";
import { apiFetch, type ResourcePage } from "@/lib/api";
import { getAuth } from "@/lib/auth";
import type { Resource } from "@/lib/types";

export const metadata: Metadata = { title: "My bookings" };

type Props = { searchParams: Promise<{ resourceId?: string | string[] }> };

export default async function DashboardPage({ searchParams }: Props) {
  const auth = await getAuth();
  if (!auth) redirect("/login?callbackUrl=/dashboard");
  if (auth.role === "staff") redirect("/staff"); // Only students have bookings.

  const { resourceId } = await searchParams;
  let rooms: Resource[] = [];
  try {
    rooms = (await apiFetch<ResourcePage>("/resources?limit=50", { cache: "no-store" })).data;
  } catch {
    // The form shows a message when there are no rooms to choose from.
  }
  return (
    <div className="page">
      <h1 className="page-title mb-8">My bookings</h1>
      <Dashboard
        rooms={rooms.filter((room) => room.available)}
        initialRoomId={typeof resourceId === "string" ? resourceId : ""}
      />
    </div>
  );
}
