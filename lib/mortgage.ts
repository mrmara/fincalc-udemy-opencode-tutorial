export type MortgageInputs = {
  propertyPrice: number;
  deposit: number;
  termYears: number;
  annualInterestRate: number;
};

export type MortgageResult = {
  loanAmount: number;
  monthlyRepayment: number;
  totalRepaid: number;
  totalInterest: number;
  ltv: number;
  paymentCount: number;
};

export type MortgageErrors = Partial<Record<keyof MortgageInputs, string>>;

export function validateMortgageInputs(inputs: MortgageInputs): MortgageErrors {
  const errors: MortgageErrors = {};

  if (!Number.isFinite(inputs.propertyPrice) || inputs.propertyPrice <= 0) {
    errors.propertyPrice = "Enter a property price greater than £0.";
  }

  if (!Number.isFinite(inputs.deposit) || inputs.deposit < 0) {
    errors.deposit = "Enter a deposit of £0 or more.";
  } else if (
    Number.isFinite(inputs.propertyPrice) &&
    inputs.deposit > inputs.propertyPrice
  ) {
    errors.deposit = "Deposit cannot be more than the property price.";
  }

  if (
    !Number.isFinite(inputs.termYears) ||
    inputs.termYears <= 0 ||
    inputs.termYears > 50
  ) {
    errors.termYears = "Enter a term between 1 and 50 years.";
  }

  if (
    !Number.isFinite(inputs.annualInterestRate) ||
    inputs.annualInterestRate < 0 ||
    inputs.annualInterestRate > 100
  ) {
    errors.annualInterestRate = "Enter a rate between 0% and 100%.";
  }

  return errors;
}

export function calculateMortgageRepayments(
  inputs: MortgageInputs
): MortgageResult {
  const loanAmount = Math.max(inputs.propertyPrice - inputs.deposit, 0);
  const paymentCount = Math.max(1, Math.round(inputs.termYears * 12));
  const monthlyRate = inputs.annualInterestRate / 100 / 12;

  let monthlyRepayment: number;

  if (loanAmount === 0) {
    monthlyRepayment = 0;
  } else if (monthlyRate === 0) {
    monthlyRepayment = loanAmount / paymentCount;
  } else {
    monthlyRepayment =
      (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -paymentCount));
  }

  const totalRepaid = monthlyRepayment * paymentCount;
  const totalInterest = Math.max(totalRepaid - loanAmount, 0);
  const ltv =
    inputs.propertyPrice > 0 ? (loanAmount / inputs.propertyPrice) * 100 : 0;

  return {
    loanAmount,
    monthlyRepayment,
    totalRepaid,
    totalInterest,
    ltv,
    paymentCount,
  };
}
