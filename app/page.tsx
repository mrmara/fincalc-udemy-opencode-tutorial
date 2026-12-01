import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Calculator,
  ChartLine,
  Check,
  CircleDollarSign,
  Coins,
  House,
  Landmark,
  Percent,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const mortgageHighlights = [
  "Monthly repayment estimates for any loan amount and term",
  "Total interest and total cost over the life of the loan",
  "See the effect of different interest rates and deposits",
  "Compare scenarios before you speak to a lender",
];

const compoundHighlights = [
  "Project growth from a lump sum, monthly contributions, or both",
  "Choose your compounding frequency and time horizon",
  "Break down contributions versus interest earned",
  "Understand how small changes compound over time",
];

const steps = [
  {
    title: "Pick a calculator",
    description:
      "Choose mortgage repayments for a home loan, or compound interest for savings and investments.",
    icon: Calculator,
  },
  {
    title: "Enter your numbers",
    description:
      "Add the amount, rate, term, and any regular contributions. Every field is explained in plain language.",
    icon: Wallet,
  },
  {
    title: "Compare and decide",
    description:
      "Get an instant breakdown of repayments, interest, and total growth so you can plan with confidence.",
    icon: ChartLine,
  },
];

const benefits = [
  {
    title: "Clear breakdowns",
    description:
      "Every result is split into the numbers that matter: principal, interest, and total cost.",
    icon: CircleDollarSign,
  },
  {
    title: "Instant answers",
    description:
      "Adjust any input and see the outcome update immediately. No spreadsheets required.",
    icon: Zap,
  },
  {
    title: "Private by default",
    description:
      "Everything runs in your browser. No account, no sign-up, and no personal data collected.",
    icon: ShieldCheck,
  },
];

export default function Home() {
  return (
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
            <Link
              href="#features"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Features
            </Link>
            <Link
              href="#mortgage"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Mortgage
            </Link>
            <Link
              href="#compound-interest"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Compound interest
            </Link>
            <Link
              href="#how-it-works"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              How it works
            </Link>
          </nav>
          <Link
            href="#features"
            className={buttonVariants({ size: "sm" })}
          >
            Start calculating
            <ArrowRight data-icon="inline-end" />
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden border-b">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-primary/5 blur-3xl"
          />
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
            <div className="flex flex-col gap-6">
              <Badge variant="secondary" className="w-fit">
                <Sparkles data-icon="inline-start" />
                Simple financial planning
              </Badge>
              <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Understand your money before you commit.
              </h1>
              <p className="max-w-lg text-lg text-pretty text-muted-foreground">
                FinCalc brings mortgage repayments and compound interest into
                one clear toolkit. Run the numbers, compare scenarios, and make
                confident decisions without the spreadsheet headache.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#features"
                  className={buttonVariants({ size: "lg" })}
                >
                  Explore the calculators
                  <ArrowRight data-icon="inline-end" />
                </Link>
                <Link
                  href="#how-it-works"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  See how it works
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  No sign-up
                </span>
                <span className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  Instant results
                </span>
                <span className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  100% free
                </span>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-sm">
                <Card className="shadow-xl">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-4">
                      <CardTitle>Monthly repayment</CardTitle>
                      <Badge variant="outline">Sample</Badge>
                    </div>
                    <CardDescription>
                      £320,000 mortgage · 25 years · 4.5% APR
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-5">
                    <div className="flex items-end gap-2">
                      <span className="text-4xl font-semibold tracking-tight">
                        £1,779
                      </span>
                      <span className="pb-1 text-sm text-muted-foreground">
                        / month
                      </span>
                    </div>
                    <Separator />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs text-muted-foreground">
                          Total interest
                        </span>
                        <span className="text-lg font-medium">£213,550</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs text-muted-foreground">
                          Total repaid
                        </span>
                        <span className="text-lg font-medium">£533,550</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card size="sm" className="mt-4">
                  <CardContent className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <TrendingUp className="size-4" />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground">
                        Compound growth · 10 years at 7%
                      </span>
                      <span className="text-sm font-medium">
                        £10,000 becomes £20,096
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b bg-muted/30">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-semibold">2</span>
              <span className="text-sm text-muted-foreground">
                focused calculators
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-semibold">0</span>
              <span className="text-sm text-muted-foreground">
                sign-ups required
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-semibold">100%</span>
              <span className="text-sm text-muted-foreground">
                free to use
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-semibold">Instant</span>
              <span className="text-sm text-muted-foreground">
                results as you type
              </span>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-24 border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
              <Badge variant="outline">Features</Badge>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Two calculators, one clear picture
              </h2>
              <p className="text-lg text-pretty text-muted-foreground">
                Whether you are buying a home or growing your savings, FinCalc
                gives you the numbers you need without the jargon.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Card id="mortgage" className="scroll-mt-24">
                <CardHeader>
                  <span className="mb-2 flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <House className="size-5" />
                  </span>
                  <CardTitle className="text-xl">
                    Mortgage Repayment Calculator
                  </CardTitle>
                  <CardDescription>
                    See exactly what a mortgage will cost each month and over
                    its full term.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <ul className="flex flex-col gap-3">
                    {mortgageHighlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Separator />
                  <div className="flex flex-col gap-1 rounded-lg bg-muted/50 p-4">
                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Landmark className="size-3.5" />
                      £320,000 over 25 years at 4.5%
                    </span>
                    <span className="text-2xl font-semibold">
                      £1,779
                      <span className="ml-1 text-sm font-normal text-muted-foreground">
                        per month
                      </span>
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href="#mortgage" className={buttonVariants()}>
                    Plan your mortgage
                    <ArrowRight data-icon="inline-end" />
                  </Link>
                </CardFooter>
              </Card>

              <Card id="compound-interest" className="scroll-mt-24">
                <CardHeader>
                  <span className="mb-2 flex size-11 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                    <TrendingUp className="size-5" />
                  </span>
                  <CardTitle className="text-xl">
                    Compound Interest Calculator
                  </CardTitle>
                  <CardDescription>
                    Watch your savings grow and understand the power of
                    compounding over time.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <ul className="flex flex-col gap-3">
                    {compoundHighlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Separator />
                  <div className="flex flex-col gap-1 rounded-lg bg-muted/50 p-4">
                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Coins className="size-3.5" />
                      £10,000 at 7% for 10 years
                    </span>
                    <span className="text-2xl font-semibold">
                      £20,096
                      <span className="ml-1 text-sm font-normal text-muted-foreground">
                        projected balance
                      </span>
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link
                    href="#compound-interest"
                    className={buttonVariants()}
                  >
                    Project your savings
                    <ArrowRight data-icon="inline-end" />
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-24 border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
              <Badge variant="outline">How it works</Badge>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                From question to answer in three steps
              </h2>
              <p className="text-lg text-pretty text-muted-foreground">
                No onboarding, no complicated settings. Just the inputs you
                need and the results that matter.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <Card key={step.title}>
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">
                        <step.icon className="size-5" />
                      </span>
                      <Badge variant="secondary">Step {index + 1}</Badge>
                    </div>
                    <CardTitle>{step.title}</CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
              <Badge variant="outline">Why FinCalc</Badge>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Built for clarity, not complexity
              </h2>
              <p className="text-lg text-pretty text-muted-foreground">
                The answers are only useful if you understand them. FinCalc
                keeps every result transparent and easy to read.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {benefits.map((benefit) => (
                <Card key={benefit.title}>
                  <CardHeader>
                    <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <benefit.icon className="size-5" />
                    </span>
                    <CardTitle>{benefit.title}</CardTitle>
                    <CardDescription>{benefit.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b bg-muted/30">
          <div className="mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-6">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <PiggyBank className="size-6" />
              </span>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Ready to run the numbers?
              </h2>
              <p className="max-w-xl text-lg text-pretty text-muted-foreground">
                Start with a mortgage, a savings plan, or both. It takes less
                than a minute to see where your money could go.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#mortgage"
                  className={buttonVariants({ size: "lg" })}
                >
                  <House data-icon="inline-start" />
                  Mortgage calculator
                </Link>
                <Link
                  href="#compound-interest"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  <Percent data-icon="inline-start" />
                  Compound interest calculator
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Calculator className="size-4" />
            </span>
            FinCalc
          </Link>
          <nav className="flex flex-wrap items-center gap-1">
            <Link
              href="#features"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Features
            </Link>
            <Link
              href="#mortgage"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Mortgage
            </Link>
            <Link
              href="#compound-interest"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Compound interest
            </Link>
            <Link
              href="#how-it-works"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              How it works
            </Link>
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
  );
}
