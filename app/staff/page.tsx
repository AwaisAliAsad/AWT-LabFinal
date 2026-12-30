import type { Metadata } from "next";
import { redirect } from "next/navigation";
import StaffTable from "@/components/StaffTable";
import { apiFetch } from "@/lib/api";
import { getAuth } from "@/lib/auth";
import { requestLogger } from "@/lib/logger";
import type { Booking } from "@/lib/types";

export const metadata: Metadata = { title: "Staff" };

export default async function StaffPage() {
  const { log, correlationId } = await requestLogger();

  // Checked again here, so staff data stays safe even if the middleware is bypassed.
  const auth = await getAuth();
  if (auth?.role !== "staff") {
    log.warn({ role: auth?.role ?? "none" }, "staff page refused");
    redirect(auth ? "/dashboard" : "/login?callbackUrl=/staff");
  }

  const { data } = await apiFetch<{ data: Booking[] }>("/bookings", {
    token: auth.accessToken, correlationId, cache: "no-store",
  });
  log.info({ count: data.length }, "staff bookings loaded");

  return (
    <div className="page">
      <h1 className="page-title mb-3">All bookings</h1>
      <p className="mb-8 text-lg text-muted">Approve new bookings, then mark them completed after the slot has passed.</p>
      <StaffTable bookings={data} />
    </div>
  );
}
