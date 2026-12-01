import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { ArrowRight, Calculator, CalendarClock } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import "./globals.css";

const navItems = [
  { href: "/#features", label: "Features" },
  { href: "/mortgage-repayments-calculator", label: "Mortgage" },
  { href: "/compound-interest-calculator", label: "Compound interest" },
  { href: "/#how-it-works", label: "How it works" },
];

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FinCalc — Mortgage & Compound Interest Calculators",
  description:
    "Plan with confidence using FinCalc's mortgage repayment and compound interest calculators. Clear results, instant comparisons, no sign-up.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`${geistSans.className} min-h-full flex flex-col`}>
        <div className="flex min-h-full flex-1 flex-col">
          <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
            <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
              <Link href="/" className="flex items-center gap-2 font-semibold">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Calculator className="size-4" />
                </span>
                FinCalc
              </Link>
              <nav className="hidden items-center gap-1 md:flex">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={buttonVariants({ variant: "ghost", size: "sm" })}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link
                href="/#features"
                className={buttonVariants({ size: "sm" })}
              >
                Start calculating
                <ArrowRight data-icon="inline-end" />
              </Link>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <Link href="/" className="flex items-center gap-2 font-semibold">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Calculator className="size-4" />
                </span>
                FinCalc
              </Link>
              <nav className="flex flex-wrap items-center gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={buttonVariants({ variant: "ghost", size: "sm" })}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <Separator />
            <div className="flex flex-col items-start justify-between gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center">
              <span>© 2026 FinCalc. For planning and illustration only.</span>
              <span className="flex items-center gap-2">
                <CalendarClock className="size-4" />
                Estimates are not financial advice.
              </span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
