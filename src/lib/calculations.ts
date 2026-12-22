export interface ExampleCalculationInput {
  ticketCount: number;
  monthlyContributionPerTicket: number;
  illustrativeDiscount: number;
}

export interface ExampleCalculationResult {
  grossAmount: number;
  illustrativeDiscount: number;
  netIllustration: number;
  alternativeDiscount: number;
  alternativeNetIllustration: number;
}

/**
 * Calculates the gross amount for a chit fund illustration.
 * Rule: ticket count × monthly contribution per ticket.
 */
export function calculateGrossAmount(
  ticketCount: number,
  monthlyContributionPerTicket: number
): number {
  const safeTickets = Number.isFinite(ticketCount) ? Math.max(0, ticketCount) : 0;
  const safeContribution = Number.isFinite(monthlyContributionPerTicket)
    ? Math.max(0, monthlyContributionPerTicket)
    : 0;
  return safeTickets * safeContribution;
}

/**
 * Calculates the illustrative net amount.
 * Rule: gross − illustrative discount.
 */
export function calculateNetIllustration(
  grossAmount: number,
  illustrativeDiscount: number
): number {
  const safeGross = Number.isFinite(grossAmount) ? Math.max(0, grossAmount) : 0;
  const safeDiscount = clampDiscount(illustrativeDiscount, safeGross);
  return safeGross - safeDiscount;
}

/**
 * Calculates the alternative discount.
 * Rule: half of the original illustrative discount.
 */
export function calculateAlternativeDiscount(
  originalIllustrativeDiscount: number
): number {
  const safeDiscount = Number.isFinite(originalIllustrativeDiscount)
    ? Math.max(0, originalIllustrativeDiscount)
    : 0;
  return Math.round(safeDiscount / 2);
}

/**
 * Clamps an edited illustrative discount between 0 and grossAmount.
 */
export function clampDiscount(discount: number, grossAmount: number): number {
  if (!Number.isFinite(discount)) {
    return 0;
  }
  const safeGross = Number.isFinite(grossAmount) ? Math.max(0, grossAmount) : 0;
  return Math.min(Math.max(0, Math.round(discount)), safeGross);
}

/**
 * Computes the complete set of illustrative figures from a base input and
 * an optional edited discount.
 */
export function computeExampleIllustration(
  input: ExampleCalculationInput,
  editedDiscount?: number
): ExampleCalculationResult {
  const grossAmount = calculateGrossAmount(
    input.ticketCount,
    input.monthlyContributionPerTicket
  );
  const activeDiscount = clampDiscount(
    editedDiscount !== undefined ? editedDiscount : input.illustrativeDiscount,
    grossAmount
  );
  const netIllustration = calculateNetIllustration(grossAmount, activeDiscount);
  const alternativeDiscount = calculateAlternativeDiscount(input.illustrativeDiscount);
  const alternativeNetIllustration = calculateNetIllustration(
    grossAmount,
    alternativeDiscount
  );

  return {
    grossAmount,
    illustrativeDiscount: activeDiscount,
    netIllustration,
    alternativeDiscount,
    alternativeNetIllustration,
  };
}

/**
 * Formats a numeric value in Indian Rupee (INR) notation with tabular grouping.
 */
export function formatINR(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(safeAmount);
}
