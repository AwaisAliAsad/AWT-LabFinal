import type { Metadata } from "next";
import { Suspense } from "react";
import FloorPlan from "@/components/FloorPlan";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <div className="page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div className="w-full max-w-md">
        <h1 className="page-title">Log in</h1>
        <p className="mt-3 mb-8 text-lg text-muted">Students book rooms. Staff approve the bookings.</p>
        <Suspense><LoginForm /></Suspense>
      </div>
      <div className="hidden rounded-xl bg-brand-dark p-12 text-white lg:block"><FloorPlan /></div>
    </div>
  );
}
