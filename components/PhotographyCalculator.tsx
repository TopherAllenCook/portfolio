"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  BRACKETS_2026,
  FILING_DEFAULTS,
  bestSalaryAtOrAbove,
  bookingsToTarget,
  computeAll,
  defaultModel,
  newOverhead,
  newPackage,
  type FilingStatus,
  type Model,
  type PackageLine,
} from "@/lib/photoBusiness";

const STORAGE_KEY = "photo-business-model-v1";

const money = (n: number) =>
  (n < 0 ? "-" : "") +
  "$" +
  Math.abs(Math.round(n)).toLocaleString("en-US");

const money2 = (n: number) =>
  (n < 0 ? "-" : "") +
  "$" +
  Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });

const pct = (n: number) => `${n.toFixed(1)}%`;

function loadModel(): Model {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved) as Model;
  } catch {
    // A corrupt or unreadable payload just means we fall back to defaults.
  }
  return defaultModel();
}

const NO_OP_SUBSCRIBE = () => () => {};

/**
 * True once React has hydrated. The server and the hydration pass both see
 * `false`, so the markup matches; the client re-renders with `true` immediately
 * after. This is how we read localStorage without a hydration mismatch and
 * without calling setState from an effect.
 */
function useHydrated(): boolean {
  return useSyncExternalStore(
    NO_OP_SUBSCRIBE,
    () => true,
    () => false,
  );
}

export default function PhotographyCalculator() {
  const hydrated = useHydrated();
  const [edits, setEdits] = useState<Model | null>(null);
  const [targetTakeHome, setTargetTakeHome] = useState(150000);
  const [reasonableComp, setReasonableComp] = useState(60000);

  // Before hydration there is no localStorage to read, so render the defaults.
  const saved = useMemo(() => (hydrated ? loadModel() : defaultModel()), [hydrated]);
  const model = edits ?? saved;

  // Updaters only ever run from user interaction, i.e. always on the client,
  // so re-reading storage for the base value here is safe.
  const updateModel = (fn: (m: Model) => Model) => setEdits((prev) => fn(prev ?? loadModel()));

  useEffect(() => {
    if (!edits) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(edits));
    } catch {
      // Private mode / quota — the calculator still works, it just won't persist.
    }
  }, [edits]);

  const results = useMemo(() => computeAll(model), [model]);
  const { ops, llc, scorp, scorpAdvantage } = results;

  const bestSalary = useMemo(
    () => bestSalaryAtOrAbove(model, reasonableComp),
    [model, reasonableComp],
  );

  const growthPackage = model.packages.find((p) => p.shooter === "associate") ?? model.packages[0];
  const bookingsNeeded = useMemo(() => {
    if (!growthPackage) return null;
    const winner = scorpAdvantage > 0 ? "scorp" : "llc";
    return bookingsToTarget(model, growthPackage.id, targetTakeHome, winner);
  }, [model, growthPackage, targetTakeHome, scorpAdvantage]);

  // --- mutators -----------------------------------------------------------
  const patchPackage = (id: string, patch: Partial<PackageLine>) =>
    updateModel((m) => ({
      ...m,
      packages: m.packages.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));

  const setFilingStatus = (status: FilingStatus) =>
    updateModel((m) => ({
      ...m,
      tax: {
        ...m.tax,
        filingStatus: status,
        brackets: BRACKETS_2026[status],
        ...FILING_DEFAULTS[status],
      },
    }));

  const winner = scorpAdvantage > 0 ? scorp : llc;

  return (
    <div className="not-prose space-y-10">
      {/* ------------------------------------------------------ headline */}
      <section className="grid grid-cols-12 gap-4">
        <Metric
          className="col-span-12 md:col-span-3"
          label="Revenue"
          value={money(ops.revenue)}
          sub={`${ops.totalBookings} weddings`}
        />
        <Metric
          className="col-span-12 md:col-span-3"
          label="Operating profit"
          value={money(ops.operatingProfit)}
          sub={`${pct(ops.revenue > 0 ? (ops.operatingProfit / ops.revenue) * 100 : 0)} of revenue`}
          tone={ops.operatingProfit < 0 ? "bad" : "good"}
        />
        <Metric
          className="col-span-12 md:col-span-3"
          label="Your take-home"
          value={money(winner.takeHome)}
          sub={`after tax · ${winner.label}`}
          tone="accent"
        />
        <Metric
          className="col-span-12 md:col-span-3"
          label={scorpAdvantage >= 0 ? "S-corp saves" : "S-corp costs"}
          value={money(Math.abs(scorpAdvantage))}
          sub="per year vs. LLC default"
          tone={scorpAdvantage > 0 ? "good" : "bad"}
        />
      </section>

      {/* ------------------------------------------------------ entity compare */}
      <Panel
        title="LLC vs. S-corp"
        note="An LLC is a legal wrapper; an S-corp is a tax election you file on top of it. You keep the LLC either way."
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="text-left border-b border-[color:var(--line)]">
                <th className="py-2 pr-4 font-medium text-[color:var(--muted)]">Line</th>
                <th className="py-2 px-3 font-medium text-right">LLC (default)</th>
                <th className="py-2 pl-3 font-medium text-right">S-corp election</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--line)]">
              <Row label="Business profit before owner pay" a={ops.operatingProfit} b={ops.operatingProfit} />
              <Row label="Payroll service + extra accounting" a={0} b={-scorp.entityCosts} />
              <Row label="W-2 salary to you" a={0} b={scorp.ownerSalary} muted />
              <Row label="Distributions / net profit" a={llc.distributions} b={scorp.distributions} muted />
              <Row label="Self-employment tax" a={-llc.selfEmploymentTax} b={0} />
              <Row
                label="Payroll tax (employer + employee)"
                a={0}
                b={-(scorp.employerPayrollTax + scorp.employeePayrollTax)}
              />
              <Row label="QBI deduction" a={llc.qbiDeduction} b={scorp.qbiDeduction} muted />
              <Row label="Federal income tax" a={-llc.federalTax} b={-scorp.federalTax} />
              <Row label="State income tax" a={-llc.stateTax} b={-scorp.stateTax} />
              <tr className="font-medium">
                <td className="py-3 pr-4">Total tax</td>
                <td className="py-3 px-3 text-right tabular-nums">{money(llc.totalTax)}</td>
                <td className="py-3 pl-3 text-right tabular-nums">{money(scorp.totalTax)}</td>
              </tr>
              <tr className="font-medium">
                <td className="py-1 pr-4 text-[color:var(--muted)]">Effective rate</td>
                <td className="py-1 px-3 text-right tabular-nums text-[color:var(--muted)]">
                  {pct(llc.effectiveTaxRate)}
                </td>
                <td className="py-1 pl-3 text-right tabular-nums text-[color:var(--muted)]">
                  {pct(scorp.effectiveTaxRate)}
                </td>
              </tr>
              <tr className="text-base font-semibold border-t-2 border-[color:var(--line-strong)]">
                <td className="py-3 pr-4">Cash in your pocket</td>
                <td className="py-3 px-3 text-right tabular-nums">{money(llc.takeHome)}</td>
                <td className="py-3 pl-3 text-right tabular-nums">
                  {money(scorp.takeHome)}
                  {scorpAdvantage > 0 && (
                    <span className="block text-xs font-normal text-[color:var(--muted)]">
                      +{money(scorpAdvantage)} vs. LLC
                    </span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {scorp.warning && (
          <p className="mt-4 text-sm border-l-2 border-[color:var(--accent)] pl-3 text-[color:var(--ink-2)]">
            {scorp.warning}
          </p>
        )}

        <div className="mt-6 grid grid-cols-12 gap-4">
          <Field
            className="col-span-12 md:col-span-4"
            label="Your W-2 salary (S-corp)"
            hint="What you'd pay someone else to do your job"
            value={model.business.ownerSalary}
            onChange={(v) => updateModel((m) => ({ ...m, business: { ...m.business, ownerSalary: v } }))}
            prefix="$"
          />
          <Field
            className="col-span-6 md:col-span-4"
            label="Payroll service / yr"
            value={model.business.payrollServiceCost}
            onChange={(v) => updateModel((m) => ({ ...m, business: { ...m.business, payrollServiceCost: v } }))}
            prefix="$"
          />
          <Field
            className="col-span-6 md:col-span-4"
            label="Extra accounting / yr"
            hint="An 1120-S return costs more than a Schedule C"
            value={model.business.extraAccountingCost}
            onChange={(v) => updateModel((m) => ({ ...m, business: { ...m.business, extraAccountingCost: v } }))}
            prefix="$"
          />
        </div>

        <div className="mt-6 pt-6 border-t border-[color:var(--line)] grid grid-cols-12 gap-4 items-end">
          <Field
            className="col-span-12 md:col-span-4"
            label="Reasonable-comp floor"
            hint="Lowest salary you could defend in an audit"
            value={reasonableComp}
            onChange={setReasonableComp}
            prefix="$"
          />
          <p className="col-span-12 md:col-span-8 text-sm text-[color:var(--ink-2)]">
            {bestSalary && bestSalary.gainOverFloor > 1 ? (
              <>
                Best salary at or above that floor is{" "}
                <strong className="text-[color:var(--ink)]">{money(bestSalary.salary)}</strong>, worth{" "}
                <strong className="text-[color:var(--ink)]">{money(bestSalary.gainOverFloor)}</strong> more
                than paying the floor exactly — the QBI wage limit starts rewarding a bigger salary at your
                income.
              </>
            ) : bestSalary ? (
              <>
                At your income, paying the floor of{" "}
                <strong className="text-[color:var(--ink)]">{money(reasonableComp)}</strong> is the best
                move — every dollar above it just adds payroll tax. Take-home would be{" "}
                <strong className="text-[color:var(--ink)]">{money(bestSalary.takeHome)}</strong>.
              </>
            ) : (
              <>The business doesn&apos;t generate enough profit to support that salary yet.</>
            )}
          </p>
        </div>
      </Panel>

      {/* ------------------------------------------------------ packages */}
      <Panel
        title="Packages & shooters"
        note="Contribution margin is what one wedding leaves behind after everything it costs to deliver — that's the money that pays your overhead."
      >
        <div className="space-y-4">
          {model.packages.map((p) => {
            const line = ops.lines.find((l) => l.line.id === p.id)!;
            return (
              <div
                key={p.id}
                className="border border-[color:var(--line)] rounded-lg p-4 bg-[color:var(--bg-elev)]"
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <input
                    value={p.name}
                    onChange={(e) => patchPackage(p.id, { name: e.target.value })}
                    className="flex-1 min-w-[180px] bg-transparent border-b border-[color:var(--line)] focus:border-[color:var(--accent)] outline-none py-1 font-medium"
                    aria-label="Package name"
                  />
                  <div className="flex rounded border border-[color:var(--line)] overflow-hidden text-xs">
                    {(["owner", "associate"] as const).map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => patchPackage(p.id, { shooter: role })}
                        className={`px-3 py-1.5 transition-colors ${
                          p.shooter === role
                            ? "bg-[color:var(--accent)] text-[color:var(--accent-ink)]"
                            : "text-[color:var(--muted)] hover:text-[color:var(--ink)]"
                        }`}
                      >
                        {role === "owner" ? "You shoot" : "Associate"}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateModel((m) => ({ ...m, packages: m.packages.filter((x) => x.id !== p.id) }))
                    }
                    className="text-xs text-[color:var(--muted)] hover:text-[color:var(--ink)] transition-colors"
                    aria-label={`Remove ${p.name}`}
                  >
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-12 gap-3">
                  <Field
                    className="col-span-6 md:col-span-3"
                    label="Avg price"
                    value={p.price}
                    onChange={(v) => patchPackage(p.id, { price: v })}
                    prefix="$"
                  />
                  <Field
                    className="col-span-6 md:col-span-3"
                    label="Weddings / yr"
                    value={p.bookings}
                    onChange={(v) => patchPackage(p.id, { bookings: v })}
                  />
                  {p.shooter === "associate" ? (
                    <div className="col-span-12 md:col-span-3">
                      <label className="block text-xs text-[color:var(--muted)] mb-1">Associate pay</label>
                      <div className="flex gap-2">
                        <NumberInput
                          value={p.associatePay}
                          onChange={(v) => patchPackage(p.id, { associatePay: v })}
                          prefix={p.associatePayMode === "flat" ? "$" : "%"}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            patchPackage(p.id, {
                              associatePayMode: p.associatePayMode === "flat" ? "percent" : "flat",
                            })
                          }
                          className="px-2 text-xs border border-[color:var(--line)] rounded text-[color:var(--muted)] hover:text-[color:var(--ink)] transition-colors shrink-0"
                        >
                          {p.associatePayMode === "flat" ? "flat" : "% of pkg"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="col-span-12 md:col-span-3" />
                  )}
                  <Field
                    className="col-span-6 md:col-span-3"
                    label="2nd shooter"
                    value={p.secondShooterCost}
                    onChange={(v) => patchPackage(p.id, { secondShooterCost: v })}
                    prefix="$"
                  />
                  <Field
                    className="col-span-6 md:col-span-3"
                    label="Editing"
                    value={p.editingCost}
                    onChange={(v) => patchPackage(p.id, { editingCost: v })}
                    prefix="$"
                  />
                  <Field
                    className="col-span-6 md:col-span-3"
                    label="Albums / prints"
                    value={p.albumCogs}
                    onChange={(v) => patchPackage(p.id, { albumCogs: v })}
                    prefix="$"
                  />
                  <Field
                    className="col-span-6 md:col-span-3"
                    label="Travel"
                    value={p.travelCost}
                    onChange={(v) => patchPackage(p.id, { travelCost: v })}
                    prefix="$"
                  />
                  <Field
                    className="col-span-6 md:col-span-3"
                    label="Your hours / wedding"
                    value={p.ownerHours}
                    onChange={(v) => patchPackage(p.id, { ownerHours: v })}
                  />
                </div>

                <div className="mt-4 pt-3 border-t border-[color:var(--line)] flex flex-wrap gap-x-8 gap-y-2 text-sm">
                  <Stat label="Cost to deliver" value={money(line.costPerBooking)} />
                  <Stat
                    label="Contribution / wedding"
                    value={money(line.contributionPerBooking)}
                    tone={line.contributionPerBooking < 0 ? "bad" : "good"}
                  />
                  <Stat label="Margin" value={pct(line.contributionMarginPct)} />
                  <Stat label="Annual contribution" value={money(line.totalContribution)} />
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => updateModel((m) => ({ ...m, packages: [...m.packages, newPackage()] }))}
          className="btn btn-ghost mt-4"
        >
          Add package
        </button>

        <div className="mt-6 grid grid-cols-12 gap-4">
          <Field
            className="col-span-6 md:col-span-3"
            label="Card processing"
            hint="Stripe/Square take a cut of every payment"
            value={model.business.processingRate}
            onChange={(v) => updateModel((m) => ({ ...m, business: { ...m.business, processingRate: v } }))}
            suffix="%"
            step={0.1}
          />
          <div className="col-span-12 md:col-span-9">
            <label className="flex items-start gap-3 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={model.business.associatesAreEmployees}
                onChange={(e) =>
                  updateModel((m) => ({
                    ...m,
                    business: { ...m.business, associatesAreEmployees: e.target.checked },
                  }))
                }
                className="mt-1 accent-[color:var(--accent)]"
              />
              <span>
                <span className="block">Associates are W-2 employees (not 1099 contractors)</span>
                <span className="block text-xs text-[color:var(--muted)] mt-0.5">
                  Adds {(7.65 + model.business.workersCompRate + model.business.unemploymentRate).toFixed(2)}%
                  employer payroll burden on {money(ops.shooterWages)} of shooter pay. If you set their rates,
                  their schedule, and hand them your gear, they are usually employees — misclassification is
                  the most expensive mistake in this business model.
                </span>
              </span>
            </label>
          </div>
        </div>
      </Panel>

      {/* ------------------------------------------------------ overhead */}
      <Panel title="Overhead" note={`Fixed costs you pay whether you book 5 weddings or 50.`}>
        <div className="space-y-2">
          {model.overhead.map((o) => (
            <div key={o.id} className="flex items-center gap-3">
              <input
                value={o.name}
                onChange={(e) =>
                  updateModel((m) => ({
                    ...m,
                    overhead: m.overhead.map((x) => (x.id === o.id ? { ...x, name: e.target.value } : x)),
                  }))
                }
                className="flex-1 bg-transparent border-b border-[color:var(--line)] focus:border-[color:var(--accent)] outline-none py-1.5 text-sm"
                aria-label="Expense name"
              />
              <div className="w-36">
                <NumberInput
                  value={o.annual}
                  onChange={(v) =>
                    updateModel((m) => ({
                      ...m,
                      overhead: m.overhead.map((x) => (x.id === o.id ? { ...x, annual: v } : x)),
                    }))
                  }
                  prefix="$"
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  updateModel((m) => ({ ...m, overhead: m.overhead.filter((x) => x.id !== o.id) }))
                }
                className="text-xs text-[color:var(--muted)] hover:text-[color:var(--ink)] transition-colors"
                aria-label={`Remove ${o.name}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-[color:var(--line)]">
          <button
            type="button"
            onClick={() => updateModel((m) => ({ ...m, overhead: [...m.overhead, newOverhead()] }))}
            className="btn btn-ghost"
          >
            Add expense
          </button>
          <p className="text-sm">
            <span className="text-[color:var(--muted)]">Total overhead </span>
            <span className="font-medium tabular-nums">{money(ops.overhead)}</span>
          </p>
        </div>
      </Panel>

      {/* ------------------------------------------------------ tax settings */}
      <Panel
        title="Tax assumptions"
        note="Defaults are 2026 estimates. They shift every year — overwrite them with whatever your CPA gives you."
      >
        <div className="flex rounded border border-[color:var(--line)] overflow-hidden text-xs w-fit mb-5">
          {(
            [
              ["single", "Single"],
              ["mfj", "Married filing jointly"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilingStatus(value)}
              className={`px-4 py-2 transition-colors ${
                model.tax.filingStatus === value
                  ? "bg-[color:var(--accent)] text-[color:var(--accent-ink)]"
                  : "text-[color:var(--muted)] hover:text-[color:var(--ink)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-4">
          <Field
            className="col-span-6 md:col-span-3"
            label="Other household income"
            hint="Spouse or day-job W-2"
            value={model.tax.otherHouseholdIncome}
            onChange={(v) => updateModel((m) => ({ ...m, tax: { ...m.tax, otherHouseholdIncome: v } }))}
            prefix="$"
          />
          <Field
            className="col-span-6 md:col-span-3"
            label="Standard deduction"
            value={model.tax.standardDeduction}
            onChange={(v) => updateModel((m) => ({ ...m, tax: { ...m.tax, standardDeduction: v } }))}
            prefix="$"
          />
          <Field
            className="col-span-6 md:col-span-3"
            label="State income tax"
            hint="Utah is a flat rate"
            value={model.tax.stateRate}
            onChange={(v) => updateModel((m) => ({ ...m, tax: { ...m.tax, stateRate: v } }))}
            suffix="%"
            step={0.05}
          />
          <Field
            className="col-span-6 md:col-span-3"
            label="Social Security wage base"
            value={model.tax.ssWageBase}
            onChange={(v) => updateModel((m) => ({ ...m, tax: { ...m.tax, ssWageBase: v } }))}
            prefix="$"
          />
          <Field
            className="col-span-6 md:col-span-3"
            label="Retirement contribution"
            hint="Solo 401(k) / SEP — lowers taxable income"
            value={model.tax.retirementContribution}
            onChange={(v) => updateModel((m) => ({ ...m, tax: { ...m.tax, retirementContribution: v } }))}
            prefix="$"
          />
          <Field
            className="col-span-6 md:col-span-3"
            label="QBI deduction"
            value={model.tax.qbiRate}
            onChange={(v) => updateModel((m) => ({ ...m, tax: { ...m.tax, qbiRate: v } }))}
            suffix="%"
          />
          <Field
            className="col-span-6 md:col-span-3"
            label="Workers' comp"
            hint="Only if associates are W-2"
            value={model.business.workersCompRate}
            onChange={(v) => updateModel((m) => ({ ...m, business: { ...m.business, workersCompRate: v } }))}
            suffix="%"
            step={0.1}
          />
          <Field
            className="col-span-6 md:col-span-3"
            label="Unemployment insurance"
            hint="Only if associates are W-2"
            value={model.business.unemploymentRate}
            onChange={(v) => updateModel((m) => ({ ...m, business: { ...m.business, unemploymentRate: v } }))}
            suffix="%"
            step={0.1}
          />
        </div>
      </Panel>

      {/* ------------------------------------------------------ growth */}
      <Panel title="What it takes to hit your number">
        <div className="grid grid-cols-12 gap-4 items-end">
          <Field
            className="col-span-12 md:col-span-4"
            label="Target take-home"
            value={targetTakeHome}
            onChange={setTargetTakeHome}
            prefix="$"
          />
          <p className="col-span-12 md:col-span-8 text-sm text-[color:var(--ink-2)]">
            {!growthPackage ? (
              <>Add a package first.</>
            ) : bookingsNeeded === 0 ? (
              <>
                You&apos;re already there — current take-home is{" "}
                <strong className="text-[color:var(--ink)]">{money(winner.takeHome)}</strong>.
              </>
            ) : bookingsNeeded === null ? (
              <>
                Not reachable by adding {growthPackage.name} bookings alone (capped the search at 200). Raise
                prices or cut costs.
              </>
            ) : (
              <>
                <strong className="text-[color:var(--ink)]">{bookingsNeeded} more</strong>{" "}
                {growthPackage.name} weddings per year gets you to{" "}
                <strong className="text-[color:var(--ink)]">{money(targetTakeHome)}</strong> take-home — a
                total of {growthPackage.bookings + bookingsNeeded} of that package.
              </>
            )}
          </p>
        </div>

        <div className="grid grid-cols-12 gap-4 mt-6 pt-6 border-t border-[color:var(--line)]">
          <Metric
            className="col-span-6 md:col-span-3"
            label="Break-even"
            value={
              Number.isFinite(ops.breakEvenBookings) ? `${ops.breakEvenBookings.toFixed(1)} weddings` : "—"
            }
            sub="to cover overhead"
          />
          <Metric
            className="col-span-6 md:col-span-3"
            label="Your hours"
            value={`${Math.round(ops.ownerHours).toLocaleString("en-US")}`}
            sub="per year, on weddings"
          />
          <Metric
            className="col-span-6 md:col-span-3"
            label="Effective hourly"
            value={money2(ops.ownerHours > 0 ? winner.takeHome / ops.ownerHours : 0)}
            sub="take-home ÷ hours"
          />
          <Metric
            className="col-span-6 md:col-span-3"
            label="Shooter pay out"
            value={money(ops.shooterWages)}
            sub="to associates & seconds"
          />
        </div>
      </Panel>

      {/* ------------------------------------------------------ footer */}
      <div className="flex flex-wrap gap-3 items-center justify-between pt-2">
        <button
          type="button"
          onClick={() => {
            if (confirm("Reset every input back to the starting defaults?")) setEdits(defaultModel());
          }}
          className="btn btn-ghost"
        >
          Reset to defaults
        </button>
        <p className="text-xs text-[color:var(--muted)] max-w-2xl">
          Saved in this browser only. This is a planning model, not tax advice — it approximates federal and
          flat-rate state tax and ignores credits, local tax, multi-state filing, and the deduction limits that
          apply to some businesses. Run the output past a CPA before you file an S-corp election.
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Presentational bits
// ---------------------------------------------------------------------------

function Panel({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border border-[color:var(--line)] rounded-lg bg-[color:var(--bg-panel)] p-5 md:p-6">
      <h2 className="font-display text-xl md:text-2xl tracking-tight">{title}</h2>
      {note && <p className="text-sm text-[color:var(--muted)] mt-1.5 max-w-3xl">{note}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Metric({
  label,
  value,
  sub,
  tone,
  className = "",
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "good" | "bad" | "accent";
  className?: string;
}) {
  // The brand accent is a deep blue meant for white text on light fills; as a
  // text colour on the dark panel it fails contrast. Highlight with the border
  // instead and leave the number itself in full-contrast ink.
  const color = tone === "bad" ? "text-[#ff6b6b]" : "text-[color:var(--ink)]";
  const border = tone === "accent" ? "border-[color:var(--accent)]" : "border-[color:var(--line)]";
  return (
    <div className={`border ${border} rounded-lg bg-[color:var(--bg-panel)] p-4 ${className}`}>
      <p className="eyebrow">{label}</p>
      <p className={`font-display text-2xl md:text-3xl mt-2 tabular-nums ${color}`}>{value}</p>
      {sub && <p className="text-xs text-[color:var(--muted)] mt-1">{sub}</p>}
    </div>
  );
}

function Row({
  label,
  a,
  b,
  muted,
}: {
  label: string;
  a: number;
  b: number;
  muted?: boolean;
}) {
  const cls = muted ? "text-[color:var(--muted)]" : "";
  return (
    <tr className={cls}>
      <td className="py-2 pr-4">{label}</td>
      <td className="py-2 px-3 text-right tabular-nums">{money(a)}</td>
      <td className="py-2 pl-3 text-right tabular-nums">{money(b)}</td>
    </tr>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "good" | "bad" }) {
  return (
    <span>
      <span className="text-[color:var(--muted)]">{label} </span>
      <span className={`tabular-nums font-medium ${tone === "bad" ? "text-[#ff6b6b]" : ""}`}>{value}</span>
    </span>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
  prefix,
  suffix,
  step,
  className = "",
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs text-[color:var(--muted)] mb-1">{label}</label>
      <NumberInput value={value} onChange={onChange} prefix={prefix} suffix={suffix} step={step} />
      {hint && <p className="text-[11px] text-[color:var(--muted)] mt-1 leading-snug">{hint}</p>}
    </div>
  );
}

function NumberInput({
  value,
  onChange,
  prefix,
  suffix,
  step,
}: {
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
}) {
  return (
    <div className="flex items-center border border-[color:var(--line)] rounded bg-[color:var(--bg)] focus-within:border-[color:var(--accent)] transition-colors">
      {prefix && <span className="pl-2 text-xs text-[color:var(--muted)]">{prefix}</span>}
      <input
        type="number"
        inputMode="decimal"
        step={step ?? 1}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => {
          const next = parseFloat(e.target.value);
          onChange(Number.isFinite(next) ? next : 0);
        }}
        onFocus={(e) => e.target.select()}
        className="w-full bg-transparent px-2 py-1.5 text-sm outline-none tabular-nums"
      />
      {suffix && <span className="pr-2 text-xs text-[color:var(--muted)]">{suffix}</span>}
    </div>
  );
}
