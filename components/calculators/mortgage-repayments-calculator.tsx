"use client";

import { useMemo, useState } from "react";
import { CircleAlert, Landmark, RotateCcw } from "lucide-react";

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
import { formatCurrency, formatPercent } from "@/lib/format";
import {
  calculateMortgageRepayments,
  validateMortgageInputs,
  type MortgageInputs,
} from "@/lib/mortgage";

const defaultValues: Record<keyof MortgageInputs, string> = {
  propertyPrice: "400000",
  deposit: "80000",
  termYears: "25",
  annualInterestRate: "4.5",
};

function toNumber(value: string): number {
  return value.trim() === "" ? Number.NaN : Number(value);
}

export function MortgageRepaymentsCalculator() {
  const [values, setValues] = useState(defaultValues);

  const inputs = useMemo<MortgageInputs>(
    () => ({
      propertyPrice: toNumber(values.propertyPrice),
      deposit: toNumber(values.deposit),
      termYears: toNumber(values.termYears),
      annualInterestRate: toNumber(values.annualInterestRate),
    }),
    [values]
  );

  const errors = useMemo(() => validateMortgageInputs(inputs), [inputs]);
  const isValid = Object.keys(errors).length === 0;
  const result = useMemo(() => calculateMortgageRepayments(inputs), [inputs]);

  const displayCurrency = (value: number) =>
    isValid ? formatCurrency(value) : "—";

  const update = (field: keyof MortgageInputs, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Mortgage details</CardTitle>
          <CardDescription>
            Adjust the numbers to see your repayment estimate update instantly.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field data-invalid={Boolean(errors.propertyPrice)}>
              <FieldLabel htmlFor="property-price">Property price</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="property-price"
                  type="number"
                  inputMode="decimal"
                  min={1}
                  step={1000}
                  value={values.propertyPrice}
                  aria-invalid={Boolean(errors.propertyPrice)}
                  onChange={(event) =>
                    update("propertyPrice", event.target.value)
                  }
                />
                <InputGroupAddon>
                  <InputGroupText>£</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {errors.propertyPrice ? (
                <FieldError>{errors.propertyPrice}</FieldError>
              ) : (
                <FieldDescription>
                  The purchase price of the property.
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={Boolean(errors.deposit)}>
              <FieldLabel htmlFor="deposit">Deposit</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="deposit"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={1000}
                  value={values.deposit}
                  aria-invalid={Boolean(errors.deposit)}
                  onChange={(event) => update("deposit", event.target.value)}
                />
                <InputGroupAddon>
                  <InputGroupText>£</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {errors.deposit ? (
                <FieldError>{errors.deposit}</FieldError>
              ) : (
                <FieldDescription>
                  Cash you are putting towards the purchase.
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={Boolean(errors.termYears)}>
              <FieldLabel htmlFor="term-years">Mortgage term</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="term-years"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={50}
                  step={1}
                  value={values.termYears}
                  aria-invalid={Boolean(errors.termYears)}
                  onChange={(event) => update("termYears", event.target.value)}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>years</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {errors.termYears ? (
                <FieldError>{errors.termYears}</FieldError>
              ) : (
                <FieldDescription>
                  Most UK mortgages run between 2 and 40 years.
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={Boolean(errors.annualInterestRate)}>
              <FieldLabel htmlFor="interest-rate">Interest rate</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  id="interest-rate"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={100}
                  step={0.01}
                  value={values.annualInterestRate}
                  aria-invalid={Boolean(errors.annualInterestRate)}
                  onChange={(event) =>
                    update("annualInterestRate", event.target.value)
                  }
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>per year</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {errors.annualInterestRate ? (
                <FieldError>{errors.annualInterestRate}</FieldError>
              ) : (
                <FieldDescription>
                  Use the initial rate offered by your lender.
                </FieldDescription>
              )}
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => setValues(defaultValues)}
          >
            <RotateCcw data-icon="inline-start" />
            Reset to example
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <CardTitle>Repayment summary</CardTitle>
            <Badge variant="secondary">Live estimate</Badge>
          </div>
          <CardDescription>
            Based on a standard repayment mortgage with a fixed rate.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 rounded-lg bg-muted/50 p-4">
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <Landmark className="size-3.5" />
              Monthly repayment
            </span>
            <span className="text-4xl font-semibold tracking-tight">
              {displayCurrency(result.monthlyRepayment)}
            </span>
            <span className="text-sm text-muted-foreground">
              {isValid ? result.paymentCount : 0} monthly payments
            </span>
          </div>

          <Separator />

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">Loan amount</span>
              <span className="text-sm font-medium">
                {displayCurrency(result.loanAmount)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">
                Total interest
              </span>
              <span className="text-sm font-medium">
                {displayCurrency(result.totalInterest)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">Total repaid</span>
              <span className="text-sm font-medium">
                {displayCurrency(result.totalRepaid)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">
                Loan to value
              </span>
              <Badge variant="outline">
                {isValid ? formatPercent(result.ltv) : "—"}
              </Badge>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Alert>
            <CircleAlert />
            <AlertTitle>Planning estimate only</AlertTitle>
            <AlertDescription>
              This calculator assumes a fixed rate and excludes fees, insurance,
              and changes to your rate. It is not financial advice.
            </AlertDescription>
          </Alert>
        </CardFooter>
      </Card>
    </div>
  );
}
