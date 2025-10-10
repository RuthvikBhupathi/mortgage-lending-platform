export const calculateMonthlyPayment = (principal, annualRate, years) => {
  if (annualRate === 0) {
    return principal / (years * 12);
  }

  const monthlyRate = annualRate / 100 / 12;
  const numberOfPayments = years * 12;

  const monthlyPayment =
    (principal *
      (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

  return monthlyPayment;
};

export const calculateTotalInterest = (monthlyPayment, years, principal) => {
  return monthlyPayment * years * 12 - principal;
};

export const calculateTotalPayment = (monthlyPayment, years) => {
  return monthlyPayment * years * 12;
};