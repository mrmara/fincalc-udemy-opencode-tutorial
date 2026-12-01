import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Coins, TrendingUp } from "lucide-react";

import { CompoundInterestCalculator } from "@/components/calculators/compound-interest-calculator";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Compound Interest Calculator | FinCalc",
  description:
    "Project how a lump sum and monthly contributions can grow with compound interest using FinCalc's free calculator.",
};

export default function Page() {
  return (
    <>
      <section className="border-b bg-muted/30">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Badge variant="secondary">
            <Coins data-icon="inline-start" />
            Savings calculator
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Compound interest calculator
          </h1>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            See how your money can grow over time. Add a starting amount,
            regular monthly contributions, and an expected rate of return.
          </p>
          <Link
            href="/"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            <ArrowLeft data-icon="inline-start" />
            Back to home
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex max-w-2xl flex-col gap-3">
          <Badge variant="outline">
            <TrendingUp data-icon="inline-start" />
            Projected growth
          </Badge>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Plan your savings
          </h2>
          <p className="text-muted-foreground">
            Compare a lump sum with regular contributions and see how often
            compounding changes the outcome.
          </p>
        </div>
        <CompoundInterestCalculator />
      </section>
    </>
  );
}
