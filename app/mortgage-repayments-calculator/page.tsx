import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, House, Percent } from "lucide-react";

import { MortgageRepaymentsCalculator } from "@/components/calculators/mortgage-repayments-calculator";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Mortgage Repayments Calculator | FinCalc",
  description:
    "Estimate monthly mortgage repayments, total interest, and loan to value with FinCalc's free UK mortgage repayment calculator.",
};

export default function Page() {
  return (
    <>
      <section className="border-b bg-muted/30">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Badge variant="secondary">
            <House data-icon="inline-start" />
            Mortgage calculator
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Mortgage repayment calculator
          </h1>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            See what a home loan costs each month and across its full term.
            Change the price, deposit, rate, or term and the numbers update
            straight away.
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
            <Percent data-icon="inline-start" />
            Standard repayment
          </Badge>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Run your numbers
          </h2>
          <p className="text-muted-foreground">
            Enter your details to estimate monthly repayments, total interest,
            and the full amount you will pay back.
          </p>
        </div>
        <MortgageRepaymentsCalculator />
      </section>
    </>
  );
}
