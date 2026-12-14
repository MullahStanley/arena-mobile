import { useState } from "react";
import { estimateSavings, SAVINGS_RATE } from "@/lib/savings";

const fmt = (n: number) => `KES ${n.toLocaleString("en-KE")}`;

export function SavingsCalculator() {
  const [bill, setBill] = useState(15000);
  const s = estimateSavings(bill);
  return (
    <div className="border border-ink bg-card shadow-block">
      <div className="border-b border-ink bg-primary px-6 py-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground">
          Lease-to-own estimator
        </p>
      </div>
      <div className="p-6 sm:p-8">
        <label htmlFor="bill" className="text-sm text-muted-foreground">
          Your baseline monthly KPLC bill
        </label>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono text-sm text-muted-foreground">KES</span>
          <input
            id="bill"
            type="number"
            min={0}
            step={500}
            value={bill}
            onChange={(e) => setBill(Number(e.target.value))}
            className="w-full border-b-2 border-ink bg-transparent font-display text-5xl font-bold outline-none focus:border-accent"
          />
        </div>
        <input
          type="range"
          min={3000}
          max={60000}
          step={500}
          value={Math.min(Math.max(bill, 3000), 60000)}
          onChange={(e) => setBill(Number(e.target.value))}
          className="mt-6 w-full accent-accent"
          aria-label="Monthly bill slider"
        />
        <dl className="mt-8 grid grid-cols-2 gap-px bg-border">
          <div className="col-span-2 bg-card p-4">
            <dt className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Estimated monthly system lease</dt>
            <dd className="mt-1 font-display text-3xl font-bold text-accent">{fmt(s.monthlyLeasePayment)}</dd>
          </div>
          <div className="bg-card p-4">
            <dt className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Lease vs baseline / month</dt>
            <dd className="mt-1 font-display text-3xl font-bold text-accent">{fmt(s.monthly)}</dd>
          </div>
          <div className="bg-card p-4">
            <dt className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Lease vs baseline / year</dt>
            <dd className="mt-1 font-display text-3xl font-bold">{fmt(s.yearly)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-muted-foreground">
          Indicative fixed system lease fee: approximately {Math.round(SAVINGS_RATE * 100)}% below baseline KPLC,
          before host rebates or Vacation Mode discounts. Your separate KPLC charges still apply;
          these figures compare the lease fee with the baseline, not combined household spending.
          Your agreement confirms the lease terms.
        </p>
      </div>
    </div>
  );
}
