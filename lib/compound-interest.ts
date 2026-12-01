export type CompoundingFrequency = "monthly" | "quarterly" | "annually";

export type CompoundInterestInputs = {
  initialAmount: number;
  monthlyContribution: number;
  annualInterestRate: number;
  years: number;
  compoundingFrequency: CompoundingFrequency;
};

export type CompoundInterestResult = {
  futureValue: number;
  totalContributions: number;
  interestEarned: number;
  months: number;
  periodsPerYear: number;
};

export type CompoundInterestErrors = Partial<
  Record<Exclude<keyof CompoundInterestInputs, "compoundingFrequency">, string>
>;

const periodsPerYear: Record<CompoundingFrequency, number> = {
  monthly: 12,
  quarterly: 4,
  annually: 1,
};

export function validateCompoundInterestInputs(
  inputs: CompoundInterestInputs
): CompoundInterestErrors {
  const errors: CompoundInterestErrors = {};

  if (!Number.isFinite(inputs.initialAmount) || inputs.initialAmount < 0) {
    errors.initialAmount = "Enter an initial amount of £0 or more.";
  }

  if (
    !Number.isFinite(inputs.monthlyContribution) ||
    inputs.monthlyContribution < 0
  ) {
    errors.monthlyContribution = "Enter a monthly contribution of £0 or more.";
  }

  if (
    !Number.isFinite(inputs.annualInterestRate) ||
    inputs.annualInterestRate < 0 ||
    inputs.annualInterestRate > 100
  ) {
    errors.annualInterestRate = "Enter a rate between 0% and 100%.";
  }

  if (!Number.isFinite(inputs.years) || inputs.years <= 0 || inputs.years > 50) {
    errors.years = "Enter a time horizon between 1 and 50 years.";
  }

  return errors;
}

export function calculateCompoundInterest(
  inputs: CompoundInterestInputs
): CompoundInterestResult {
  const frequency = periodsPerYear[inputs.compoundingFrequency];
  const months = Math.max(1, Math.round(inputs.years * 12));
  const periodicRate = inputs.annualInterestRate / 100 / frequency;
  const periods = (months / 12) * frequency;

  const initialFutureValue =
    inputs.initialAmount * Math.pow(1 + periodicRate, periods);

  const effectiveMonthlyRate = Math.pow(1 + periodicRate, 12 / frequency) - 1;

  const contributionFutureValue =
    inputs.monthlyContribution === 0
      ? 0
      : effectiveMonthlyRate === 0
        ? inputs.monthlyContribution * months
        : inputs.monthlyContribution *
          ((Math.pow(1 + effectiveMonthlyRate, months) - 1) /
            effectiveMonthlyRate);

  const futureValue = initialFutureValue + contributionFutureValue;
  const totalContributions =
    inputs.initialAmount + inputs.monthlyContribution * months;
  const interestEarned = Math.max(futureValue - totalContributions, 0);

  return {
    futureValue,
    totalContributions,
    interestEarned,
    months,
    periodsPerYear: frequency,
  };
}
