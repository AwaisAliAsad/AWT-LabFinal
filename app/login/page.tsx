import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <div className="max-w-sm">
      <h1 className="page-title mb-6">Log in</h1>
      <Suspense><LoginForm /></Suspense>
    </div>
  );
}
