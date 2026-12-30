import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import Providers from "@/components/Providers";
import { STUDENT } from "@/lib/student";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" });

export const metadata: Metadata = {
  title: { default: "Campus Study Rooms", template: "%s | Campus Study Rooms" },
  description: "See which campus study rooms are open and how many people they seat, then book a time slot between 08:00 and 20:00.",
  icons: "/icon.svg",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={schibsted.variable}>
      <body>
        <Providers>
          <header className="border-b border-line">
            <nav aria-label="Main" className="shell flex flex-wrap items-center gap-x-4 gap-y-1 py-3 font-medium">
              <Link href="/" className="mr-auto flex items-center gap-2.5 py-2 text-lg font-bold tracking-tight">
                <img src="/icon.svg" alt="" width={28} height={28} />
                Campus Study Rooms
              </Link>
              <div className="flex gap-x-5 sm:gap-x-7"><NavLinks /></div>
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-line bg-paper">
            <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-1 py-6 text-muted">
              <p><span className="font-semibold text-ink">{STUDENT.name}</span>, {STUDENT.regNo}</p>
              <p>CSC337 Advanced Web Technologies, Lab Final</p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
