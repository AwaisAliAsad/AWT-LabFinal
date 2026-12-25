import type { Metadata } from "next";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import Providers from "@/components/Providers";
import { STUDENT } from "@/lib/student";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Campus Study Rooms", template: "%s | Campus Study Rooms" },
  description: "Find a study room on campus and book a time slot.",
  icons: "/icon.svg",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <header className="border-b border-line">
            <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
              <Link href="/" className="mr-auto text-lg font-semibold">Campus Study Rooms</Link>
              <NavLinks />
            </nav>
          </header>
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">{children}</main>
          <footer className="border-t border-line">
            <p className="mx-auto max-w-5xl px-4 py-5 text-sm text-muted">
              {STUDENT.name}, {STUDENT.regNo}. CSC337 Lab Final.
            </p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
