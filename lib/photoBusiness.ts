/**
 * Wedding photography P&L + entity model.
 *
 * Everything here is a pure function of its inputs so the UI can re-run the
 * whole model on every keystroke and so the "goal seek" helper can probe it
 * numerically without side effects.
 *
 * Tax constants are DEFAULTS, not gospel. They are surfaced as editable inputs
 * in the UI because (a) they move every year and (b) the whole point of the
 * LLC-vs-S-corp comparison is being able to plug in your own CPA's numbers.
 */

export type ShooterRole = "owner" | "associate";
export type FilingStatus = "single" | "mfj";
export type PayMode = "flat" | "percent";

export type PackageLine = {
  id: string;
  name: string;
  /** Average collected per booking, including typical upsells. */
  price: number;
  bookings: number;
  shooter: ShooterRole;
  /** Dollars per wedding, or percent of package price, per associatePayMode. */
  associatePay: number;
  associatePayMode: PayMode;
  secondShooterCost: number;
  /** Outsourced culling/editing, or the cash cost of an in-house editor. */
  editingCost: number;
  /** Albums, prints, USBs — anything you physically deliver. */
  albumCogs: number;
  travelCost: number;
  /** Owner hours per booking: shooting, editing, calls, admin. */
  ownerHours: number;
};

export type OverheadItem = { id: string; name: string; annual: number };

export type TaxBracket = { upTo: number | null; rate: number };

export type TaxSettings = {
  filingStatus: FilingStatus;
  /** W-2 income from a spouse or a day job. Constant across both entities. */
  otherHouseholdIncome: number;
  stateRate: number;
  standardDeduction: number;
  ssWageBase: number;
  /** Full self-employment Social Security rate (employer + employee halves). */
  ssRate: number;
  medicareRate: number;
  addlMedicareRate: number;
  addlMedicareThreshold: number;
  qbiRate: number;
  qbiThreshold: number;
  qbiPhaseIn: number;
  applyQbiWageLimit: boolean;
  retirementContribution: number;
  brackets: TaxBracket[];
};

export type BusinessSettings = {
  processingRate: number;
  ownerSalary: number;
  payrollServiceCost: number;
  extraAccountingCost: number;
  /** W-2 associates cost employer payroll tax + comp insurance; 1099s don't. */
  associatesAreEmployees: boolean;
  workersCompRate: number;
  unemploymentRate: number;
};

export type Model = {
  packages: PackageLine[];
  overhead: OverheadItem[];
  business: BusinessSettings;
  tax: TaxSettings;
};

// ---------------------------------------------------------------------------
// Defaults
// ---------------------------------------------------------------------------

/**
 * 2026 federal brackets. Rates are fixed by statute; the thresholds are
 * inflation-adjusted each year, so treat these as close-enough starting points
 * and overwrite them with the published figures when you file.
 */
export const BRACKETS_2026: Record<FilingStatus, TaxBracket[]> = {
  single: [
    { upTo: 12400, rate: 10 },
    { upTo: 50400, rate: 12 },
    { upTo: 105700, rate: 22 },
    { upTo: 201775, rate: 24 },
    { upTo: 256225, rate: 32 },
    { upTo: 640600, rate: 35 },
    { upTo: null, rate: 37 },
  ],
  mfj: [
    { upTo: 24800, rate: 10 },
    { upTo: 100800, rate: 12 },
    { upTo: 211400, rate: 22 },
    { upTo: 403550, rate: 24 },
    { upTo: 512450, rate: 32 },
    { upTo: 768700, rate: 35 },
    { upTo: null, rate: 37 },
  ],
};

export const FILING_DEFAULTS: Record<
  FilingStatus,
  { standardDeduction: number; addlMedicareThreshold: number; qbiThreshold: number; qbiPhaseIn: number }
> = {
  single: {
    standardDeduction: 16100,
    addlMedicareThreshold: 200000,
    qbiThreshold: 201775,
    qbiPhaseIn: 75000,
  },
  mfj: {
    standardDeduction: 32200,
    addlMedicareThreshold: 250000,
    qbiThreshold: 403550,
    qbiPhaseIn: 150000,
  },
};

const uid = (n: string) => `${n}-${Math.random().toString(36).slice(2, 8)}`;

export function defaultModel(): Model {
  return {
    packages: [
      {
        id: "pkg-owner-signature",
        name: "Signature (you shoot)",
        price: 6500,
        bookings: 12,
        shooter: "owner",
        associatePay: 0,
        associatePayMode: "flat",
        secondShooterCost: 450,
        editingCost: 300,
        albumCogs: 400,
        travelCost: 150,
        ownerHours: 45,
      },
      {
        id: "pkg-assoc-premier",
        name: "Associate Premier",
        price: 4200,
        bookings: 18,
        shooter: "associate",
        associatePay: 1200,
        associatePayMode: "flat",
        secondShooterCost: 400,
        editingCost: 300,
        albumCogs: 250,
        travelCost: 100,
        ownerHours: 8,
      },
      {
        id: "pkg-assoc-core",
        name: "Associate Core",
        price: 2800,
        bookings: 24,
        shooter: "associate",
        associatePay: 900,
        associatePayMode: "flat",
        secondShooterCost: 0,
        editingCost: 250,
        albumCogs: 0,
        travelCost: 75,
        ownerHours: 6,
      },
    ],
    overhead: [
      { id: "oh-gear", name: "Gear purchases & replacement", annual: 6000 },
      { id: "oh-insurance", name: "Liability + gear insurance", annual: 1400 },
      { id: "oh-software", name: "Software (Adobe, galleries, CRM)", annual: 2400 },
      { id: "oh-marketing", name: "Marketing, ads & bridal shows", annual: 9000 },
      { id: "oh-web", name: "Website & hosting", annual: 600 },
      { id: "oh-legal", name: "Legal & accounting (baseline)", annual: 1800 },
      { id: "oh-studio", name: "Studio / office", annual: 0 },
      { id: "oh-education", name: "Education & conferences", annual: 1500 },
      { id: "oh-misc", name: "Phone, internet, misc", annual: 1800 },
    ],
    business: {
      processingRate: 2.9,
      ownerSalary: 60000,
      payrollServiceCost: 900,
      extraAccountingCost: 1800,
      associatesAreEmployees: false,
      workersCompRate: 2.5,
      unemploymentRate: 1.5,
    },
    tax: {
      filingStatus: "mfj",
      otherHouseholdIncome: 0,
      stateRate: 4.5,
      standardDeduction: FILING_DEFAULTS.mfj.standardDeduction,
      ssWageBase: 184500,
      ssRate: 12.4,
      medicareRate: 2.9,
      addlMedicareRate: 0.9,
      addlMedicareThreshold: FILING_DEFAULTS.mfj.addlMedicareThreshold,
      qbiRate: 20,
      qbiThreshold: FILING_DEFAULTS.mfj.qbiThreshold,
      qbiPhaseIn: FILING_DEFAULTS.mfj.qbiPhaseIn,
      applyQbiWageLimit: true,
      retirementContribution: 0,
      brackets: BRACKETS_2026.mfj,
    },
  };
}

// ---------------------------------------------------------------------------
// Operations
// ---------------------------------------------------------------------------

export type LineResult = {
  line: PackageLine;
  revenue: number;
  /** What one booking of this package costs to deliver. */
  costPerBooking: number;
  associatePayPerBooking: number;
  processingPerBooking: number;
  contributionPerBooking: number;
  contributionMarginPct: number;
  totalContribution: number;
  ownerHours: number;
};

export type Operations = {
  lines: LineResult[];
  totalBookings: number;
  revenue: number;
  directCosts: number;
  /** Employer-side payroll burden on shooter wages, when W-2. */
  shooterPayrollBurden: number;
  grossProfit: number;
  grossMarginPct: number;
  overhead: number;
  /** Profit before any owner compensation or entity-level costs. */
  operatingProfit: number;
  shooterWages: number;
  ownerHours: number;
  /** Weddings needed to cover overhead at the current package mix. */
  breakEvenBookings: number;
};

export function computeOperations(model: Model): Operations {
  const { packages, overhead, business } = model;

  const lines: LineResult[] = packages.map((line) => {
    const associatePayPerBooking =
      line.shooter === "associate"
        ? line.associatePayMode === "percent"
          ? (line.price * line.associatePay) / 100
          : line.associatePay
        : 0;

    const processingPerBooking = (line.price * business.processingRate) / 100;

    const costPerBooking =
      associatePayPerBooking +
      line.secondShooterCost +
      line.editingCost +
      line.albumCogs +
      line.travelCost +
      processingPerBooking;

    const contributionPerBooking = line.price - costPerBooking;
    const revenue = line.price * line.bookings;

    return {
      line,
      revenue,
      costPerBooking,
      associatePayPerBooking,
      processingPerBooking,
      contributionPerBooking,
      contributionMarginPct: line.price > 0 ? (contributionPerBooking / line.price) * 100 : 0,
      totalContribution: contributionPerBooking * line.bookings,
      ownerHours: line.ownerHours * line.bookings,
    };
  });

  const revenue = sum(lines.map((l) => l.revenue));
  const directCosts = sum(lines.map((l) => l.costPerBooking * l.line.bookings));
  const totalBookings = sum(packages.map((p) => p.bookings));

  // Employer payroll tax only applies to people you put on W-2. Second shooters
  // are lumped in with associates here because they're classified the same way
  // in practice — if you W-2 one, you almost certainly W-2 the other.
  const shooterWages = sum(
    lines.map((l) => (l.associatePayPerBooking + l.line.secondShooterCost) * l.line.bookings),
  );
  const burdenRate = business.associatesAreEmployees
    ? 7.65 + business.workersCompRate + business.unemploymentRate
    : 0;
  const shooterPayrollBurden = (shooterWages * burdenRate) / 100;

  const grossProfit = revenue - directCosts - shooterPayrollBurden;
  const overheadTotal = sum(overhead.map((o) => o.annual));
  const operatingProfit = grossProfit - overheadTotal;

  // Break-even uses the blended contribution per wedding across the current mix,
  // so it answers "how many weddings like the ones I already book".
  const avgContribution = totalBookings > 0 ? sum(lines.map((l) => l.totalContribution)) / totalBookings : 0;
  const burdenPerBooking = totalBookings > 0 ? shooterPayrollBurden / totalBookings : 0;
  const netContribution = avgContribution - burdenPerBooking;

  return {
    lines,
    totalBookings,
    revenue,
    directCosts,
    shooterPayrollBurden,
    grossProfit,
    grossMarginPct: revenue > 0 ? (grossProfit / revenue) * 100 : 0,
    overhead: overheadTotal,
    operatingProfit,
    shooterWages,
    ownerHours: sum(lines.map((l) => l.ownerHours)),
    breakEvenBookings: netContribution > 0 ? overheadTotal / netContribution : Infinity,
  };
}

// ---------------------------------------------------------------------------
// Tax
// ---------------------------------------------------------------------------

export function bracketTax(income: number, brackets: TaxBracket[]): number {
  let tax = 0;
  let floor = 0;
  for (const b of brackets) {
    const cap = b.upTo ?? Infinity;
    if (income > floor) tax += (Math.min(income, cap) - floor) * (b.rate / 100);
    if (income <= cap) break;
    floor = cap;
  }
  return tax;
}

/**
 * QBI (Section 199A) deduction.
 *
 * Photography is generally not a "specified service" trade, so the deduction
 * doesn't disappear at high income — but the W-2 wage limitation still phases
 * in, which is one of the few things that argues *for* a bigger salary once
 * you're over the threshold.
 */
function qbiDeduction(args: {
  qbiIncome: number;
  taxableBeforeQbi: number;
  w2Wages: number;
  tax: TaxSettings;
}): number {
  const { qbiIncome, taxableBeforeQbi, w2Wages, tax } = args;
  if (qbiIncome <= 0) return 0;

  const rate = tax.qbiRate / 100;
  const uncapped = qbiIncome * rate;

  let allowed = uncapped;
  if (tax.applyQbiWageLimit) {
    const over = taxableBeforeQbi - tax.qbiThreshold;
    if (over > 0) {
      const wageCap = w2Wages * 0.5;
      const phase = tax.qbiPhaseIn > 0 ? Math.min(1, over / tax.qbiPhaseIn) : 1;
      // Below the threshold the limit doesn't apply; across the phase-in range
      // it applies proportionally; above it, fully.
      allowed = uncapped - (uncapped - Math.min(uncapped, wageCap)) * phase;
    }
  }

  return Math.max(0, Math.min(allowed, taxableBeforeQbi * rate));
}

export type EntityResult = {
  label: string;
  /** Profit the business throws off before owner comp, after entity costs. */
  businessProfit: number;
  entityCosts: number;
  ownerSalary: number;
  distributions: number;
  selfEmploymentTax: number;
  employerPayrollTax: number;
  employeePayrollTax: number;
  federalTax: number;
  stateTax: number;
  qbiDeduction: number;
  taxableIncome: number;
  totalTax: number;
  householdGross: number;
  takeHome: number;
  effectiveTaxRate: number;
  warning?: string;
};

export function computeLlc(model: Model, ops: Operations): EntityResult {
  const { tax } = model;
  const netProfit = ops.operatingProfit;
  const profitForSe = Math.max(0, netProfit);

  // SE tax runs on 92.35% of net earnings — the carve-out that stands in for
  // the employer half a W-2 employee never sees.
  const seBase = profitForSe * 0.9235;
  const ssTax = Math.min(seBase, tax.ssWageBase) * (tax.ssRate / 100);
  const medicareTax = seBase * (tax.medicareRate / 100);
  const addlMedicare =
    Math.max(0, seBase + tax.otherHouseholdIncome - tax.addlMedicareThreshold) *
    (tax.addlMedicareRate / 100);
  const selfEmploymentTax = ssTax + medicareTax + addlMedicare;

  // Only the regular half is deductible; the 0.9% surtax is not.
  const halfSe = (ssTax + medicareTax) / 2;

  const agi = netProfit - halfSe - tax.retirementContribution + tax.otherHouseholdIncome;
  const taxableBeforeQbi = Math.max(0, agi - tax.standardDeduction);
  const qbiIncome = Math.max(0, netProfit - halfSe - tax.retirementContribution);

  const qbi = qbiDeduction({
    qbiIncome,
    taxableBeforeQbi,
    // A sole prop pays the owner no W-2 wages; only W-2 staff count.
    w2Wages: model.business.associatesAreEmployees ? ops.shooterWages : 0,
    tax,
  });

  const taxableIncome = Math.max(0, taxableBeforeQbi - qbi);
  const federalTax = bracketTax(taxableIncome, tax.brackets);
  const stateTax = Math.max(0, taxableBeforeQbi) * (tax.stateRate / 100);

  const householdGross = netProfit + tax.otherHouseholdIncome;
  const totalTax = selfEmploymentTax + federalTax + stateTax;

  return {
    label: "LLC (default taxation)",
    businessProfit: netProfit,
    entityCosts: 0,
    ownerSalary: 0,
    distributions: netProfit,
    selfEmploymentTax,
    employerPayrollTax: 0,
    employeePayrollTax: 0,
    federalTax,
    stateTax,
    qbiDeduction: qbi,
    taxableIncome,
    totalTax,
    householdGross,
    takeHome: householdGross - totalTax,
    effectiveTaxRate: householdGross > 0 ? (totalTax / householdGross) * 100 : 0,
  };
}

export function computeSCorp(model: Model, ops: Operations): EntityResult {
  const { tax, business } = model;

  const entityCosts = business.payrollServiceCost + business.extraAccountingCost;
  const availableForComp = ops.operatingProfit - entityCosts;

  const salary = Math.max(0, business.ownerSalary);
  const halfSs = tax.ssRate / 2 / 100;
  const halfMedicare = tax.medicareRate / 2 / 100;

  const employerSs = Math.min(salary, tax.ssWageBase) * halfSs;
  const employerMedicare = salary * halfMedicare;
  const employerPayrollTax = employerSs + employerMedicare;

  const employeeSs = Math.min(salary, tax.ssWageBase) * halfSs;
  const employeeMedicare = salary * halfMedicare;
  const addlMedicare =
    Math.max(0, salary + tax.otherHouseholdIncome - tax.addlMedicareThreshold) *
    (tax.addlMedicareRate / 100);
  const employeePayrollTax = employeeSs + employeeMedicare + addlMedicare;

  // Salary and the employer's share of payroll tax are both business expenses;
  // whatever survives is the K-1 distribution, which escapes payroll tax.
  const distributions = availableForComp - salary - employerPayrollTax;

  const agi = salary + distributions - tax.retirementContribution + tax.otherHouseholdIncome;
  const taxableBeforeQbi = Math.max(0, agi - tax.standardDeduction);

  const qbi = qbiDeduction({
    qbiIncome: Math.max(0, distributions),
    taxableBeforeQbi,
    // The owner's own salary is W-2 wages and counts toward the limit.
    w2Wages: salary + (business.associatesAreEmployees ? ops.shooterWages : 0),
    tax,
  });

  const taxableIncome = Math.max(0, taxableBeforeQbi - qbi);
  const federalTax = bracketTax(taxableIncome, tax.brackets);
  const stateTax = Math.max(0, taxableBeforeQbi) * (tax.stateRate / 100);

  const householdGross = salary + distributions + tax.otherHouseholdIncome;
  const totalTax = employerPayrollTax + employeePayrollTax + federalTax + stateTax;

  let warning: string | undefined;
  if (distributions < 0) {
    warning =
      "Your salary is more than the business can actually pay. Lower the salary or the business is funding it out of reserves.";
  } else if (salary > 0 && distributions > salary * 2) {
    warning =
      "Distributions are far larger than salary. The IRS expects W-2 pay to be reasonable for the work you do — a salary this low is the most commonly audited S-corp position.";
  } else if (salary === 0 && availableForComp > 0) {
    warning = "A profitable S-corp with a zero salary is not a defensible position.";
  }

  return {
    label: "S-corp election",
    businessProfit: ops.operatingProfit - entityCosts,
    entityCosts,
    ownerSalary: salary,
    distributions,
    selfEmploymentTax: 0,
    employerPayrollTax,
    employeePayrollTax,
    federalTax,
    stateTax,
    qbiDeduction: qbi,
    taxableIncome,
    totalTax,
    householdGross,
    // Employer payroll tax already came out of distributions; don't double-count.
    takeHome: householdGross - federalTax - stateTax - employeePayrollTax,
    effectiveTaxRate: householdGross > 0 ? (totalTax / householdGross) * 100 : 0,
    warning,
  };
}

export type Results = {
  ops: Operations;
  llc: EntityResult;
  scorp: EntityResult;
  /** Positive means the S-corp election leaves more cash in your pocket. */
  scorpAdvantage: number;
  ownerHourlyLlc: number;
  ownerHourlyScorp: number;
};

export function computeAll(model: Model): Results {
  const ops = computeOperations(model);
  const llc = computeLlc(model, ops);
  const scorp = computeSCorp(model, ops);
  return {
    ops,
    llc,
    scorp,
    scorpAdvantage: scorp.takeHome - llc.takeHome,
    ownerHourlyLlc: ops.ownerHours > 0 ? llc.takeHome / ops.ownerHours : 0,
    ownerHourlyScorp: ops.ownerHours > 0 ? scorp.takeHome / ops.ownerHours : 0,
  };
}

/**
 * Best salary at or above a reasonable-compensation floor.
 *
 * The floor is not optional decoration. Take-home is strictly maximized at a $0
 * salary — payroll tax is pure cost until the QBI wage limit starts to bind —
 * so an unconstrained search always returns "pay yourself nothing", which is
 * the single most audited position in an S-corp. The honest question is
 * "given what I'd have to pay someone else to do my job, what's the best
 * salary?", so the search starts at that floor.
 */
export function bestSalaryAtOrAbove(
  model: Model,
  floor: number,
): { salary: number; takeHome: number; gainOverFloor: number } | null {
  const ops = computeOperations(model);
  const ceiling = ops.operatingProfit - model.business.payrollServiceCost - model.business.extraAccountingCost;
  const start = Math.max(0, floor);
  if (ceiling <= start) return null;

  const takeHomeAt = (salary: number) =>
    computeSCorp({ ...model, business: { ...model.business, ownerSalary: salary } }, ops).takeHome;

  let best = { salary: start, takeHome: takeHomeAt(start) };
  const step = Math.max(500, Math.round((ceiling - start) / 200 / 500) * 500);
  for (let salary = start; salary <= ceiling; salary += step) {
    const takeHome = takeHomeAt(salary);
    if (takeHome > best.takeHome) best = { salary, takeHome };
  }
  return { ...best, gainOverFloor: best.takeHome - takeHomeAt(start) };
}

/**
 * How many more bookings of a given package it takes to reach a take-home
 * target. Solved numerically because tax is not linear in revenue.
 */
export function bookingsToTarget(
  model: Model,
  packageId: string,
  target: number,
  entity: "llc" | "scorp",
): number | null {
  const takeHomeAt = (extra: number) => {
    const packages = model.packages.map((p) =>
      p.id === packageId ? { ...p, bookings: p.bookings + extra } : p,
    );
    const probe = { ...model, packages };
    const ops = computeOperations(probe);
    return entity === "llc" ? computeLlc(probe, ops).takeHome : computeSCorp(probe, ops).takeHome;
  };

  if (takeHomeAt(0) >= target) return 0;

  for (let extra = 1; extra <= 200; extra++) {
    if (takeHomeAt(extra) >= target) return extra;
  }
  return null;
}

// ---------------------------------------------------------------------------

function sum(values: number[]): number {
  return values.reduce((a, b) => a + b, 0);
}

export function newPackage(): PackageLine {
  return {
    id: uid("pkg"),
    name: "New package",
    price: 3000,
    bookings: 5,
    shooter: "associate",
    associatePay: 900,
    associatePayMode: "flat",
    secondShooterCost: 0,
    editingCost: 250,
    albumCogs: 0,
    travelCost: 75,
    ownerHours: 6,
  };
}

export function newOverhead(): OverheadItem {
  return { id: uid("oh"), name: "New expense", annual: 0 };
}
