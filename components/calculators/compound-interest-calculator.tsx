"use client";

import { useMemo, useState } from "react";
import { CircleAlert, RotateCcw, TrendingUp } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";
import { formatCurrency } from "@/lib/format";
import {
  calculateCompoundInterest,
  validateCompoundInterestInputs,
  type CompoundingFrequency,
} from "@/lib/compound-interest";

const defaultValues = {
  initialAmount: "10000",
  monthlyContribution: "250",
  annualInterestRate: "7",
  years: "10",
};

const defaultFrequency: CompoundingFrequency = "monthly";

const frequencyOptions: Array<{
  value: CompoundingFrequency;
  label: string;
}> = [
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "annually", label: "Annually" },
];

function toNumber(value: string): number {
  return value.trim() === "" ? Number.NaN : Number(value);
}

export function CompoundInterestCalculator() {
  const [values, setValues] = useState(defaultValues);
  const [frequency, setFrequency] =
    useState<CompoundingFrequency>(defaultFrequency);

  const inputs = useMemo(
    () => ({
      initialAmount: toNumber(values.initialAmount),
      monthlyContribution: toNumber(values.monthlyContribution),
      annualInterestRate: toNumber(values.annualInterestRate),
      years: toNumber(values.years),
      compoundingFrequency: frequency,
    }),
    [values, frequency]
  );

  const errors = useMemo(
    () => validateCompoundInterestInputs(inputs),
    [inputs]
  );
  const isValid = Object.keys(errors).length === 0;
  const result = useMemo(() => calculateCompoundInterest(inputs), [inputs]);

  const displayCurrency = (value: number) =>
    isValid ? formatCurrency(value) : "—";

  const update = (field: keyof typeof defaultValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const reset = () => {
    setValues(defaultValues);
    setFrequency(defaultFrequency);
  };

  const frequencyLabel =
    frequencyOptions.find((option) => option.value === frequency)?.label ??
    "Monthly";

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Investment details</CardTitle>
          <CardDescription>
            Start with a lump sum, add monthly contributions, or use both.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field data-invalid={Boolean(errors.initialAmount)}>
              <FieldLabel htmlFor="initial-amount">Starting amount</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="initial-amount"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={1000}
                  value={values.initialAmount}
                  aria-invalid={Boolean(errors.initialAmount)}
                  onChange={(event) =>
                    update("initialAmount", event.target.value)
                  }
                />
                <InputGroupAddon>
                  <InputGroupText>£</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {errors.initialAmount ? (
                <FieldError>{errors.initialAmount}</FieldError>
              ) : (
                <FieldDescription>
                  The amount you invest at the start.
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={Boolean(errors.monthlyContribution)}>
              <FieldLabel htmlFor="monthly-contribution">
                Monthly contribution
              </FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="monthly-contribution"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={50}
                  value={values.monthlyContribution}
                  aria-invalid={Boolean(errors.monthlyContribution)}
                  onChange={(event) =>
                    update("monthlyContribution", event.target.value)
                  }
                />
                <InputGroupAddon>
                  <InputGroupText>£</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {errors.monthlyContribution ? (
                <FieldError>{errors.monthlyContribution}</FieldError>
              ) : (
                <FieldDescription>
                  Added at the end of each month.
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={Boolean(errors.annualInterestRate)}>
              <FieldLabel htmlFor="interest-rate">Annual return</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="interest-rate"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step={0.1}
                  value={values.annualInterestRate}
                  aria-invalid={Boolean(errors.annualInterestRate)}
                  onChange={(event) =>
                    update("annualInterestRate", event.target.value)
                  }
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>%</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {errors.annualInterestRate ? (
                <FieldError>{errors.annualInterestRate}</FieldError>
              ) : (
                <FieldDescription>
                  The assumed rate of return each year.
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={Boolean(errors.years)}>
              <FieldLabel htmlFor="years">Time horizon</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="years"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={50}
                  step={1}
                  value={values.years}
                  aria-invalid={Boolean(errors.years)}
                  onChange={(event) => update("years", event.target.value)}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>years</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {errors.years ? (
                <FieldError>{errors.years}</FieldError>
              ) : (
                <FieldDescription>
                  How long you plan to stay invested.
                </FieldDescription>
              )}
            </Field>

            <Field>
              <FieldLabel>Compounding frequency</FieldLabel>
              <ToggleGroup
                aria-label="Compounding frequency"
                value={[frequency]}
                onValueChange={(value) => {
                  const next = value[0];
                  if (next) {
                    setFrequency(next as CompoundingFrequency);
                  }
                }}
                variant="outline"
                className="grid grid-cols-3"
              >
                {frequencyOptions.map((option) => (
                  <ToggleGroupItem
                    key={option.value}
                    value={option.value}
                    aria-label={option.label}
                  >
                    {option.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <FieldDescription>
                How often interest is added to your balance.
              </FieldDescription>
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter>
          <Button type="button" variant="outline" onClick={reset}>
            <RotateCcw data-icon="inline-start" />
            Reset to example
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <CardTitle>Growth summary</CardTitle>
            <Badge variant="secondary">Live estimate</Badge>
          </div>
          <CardDescription>
            Based on a fixed annual return and regular contributions.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 rounded-lg bg-muted/50 p-4">
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <TrendingUp className="size-3.5" />
              Projected value
            </span>
            <span className="text-4xl font-semibold tracking-tight">
              {displayCurrency(result.futureValue)}
            </span>
            <span className="text-sm text-muted-foreground">
              {isValid ? result.months : 0} months of growth
            </span>
          </div>

          <Separator />

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">
                Total contributions
              </span>
              <span className="text-sm font-medium">
                {displayCurrency(result.totalContributions)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">
                Interest earned
              </span>
              <span className="text-sm font-medium">
                {displayCurrency(result.interestEarned)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">
                Compounding
              </span>
              <Badge variant="outline">{frequencyLabel}</Badge>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">
                Time horizon
              </span>
              <span className="text-sm font-medium">
                {isValid ? values.years : "—"} years
              </span>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Alert>
            <CircleAlert />
            <AlertTitle>Illustrative projection only</AlertTitle>
            <AlertDescription>
              This estimate assumes a fixed return, end-of-month contributions,
              and no fees or tax. Actual investment returns will vary.
            </AlertDescription>
          </Alert>
        </CardFooter>
      </Card>
    </div>
  );
}
