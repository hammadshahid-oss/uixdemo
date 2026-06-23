import { ArrowRight, Check, Sparkles, Receipt, Shield } from "./Icons";
import Reveal from "./Reveal";

// Static class strings (no dynamic Tailwind names — those get purged by JIT).
const TXNS = [
  { name: "Figma", cat: "Software", amount: "$144.00", tone: "text-accent-strong" },
  { name: "Delta Air Lines", cat: "Travel", amount: "$612.40", tone: "text-primary-strong" },
  { name: "Blue Bottle Coffee", cat: "Meals", amount: "$38.20", tone: "text-success" },
];

const BARS = [38, 52, 44, 66, 58, 80, 72];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* soft brand glow, decorative only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-32 h-96 bg-[radial-gradient(60%_60%_at_50%_0%,rgb(var(--accent)/0.14),transparent_70%)]"
      />
      <div className="edge grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        {/* Copy */}
        <div>
          <Reveal>
            <span className="label inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1">
              <Sparkles width={14} height={14} />
              New · AI auto-categorization
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] text-fg sm:text-5xl lg:text-[3.4rem]">
              Expense tracking that{" "}
              <span className="text-primary-strong">closes the books</span> for you.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
              LedgerFlow connects your cards, auto-categorizes every transaction, matches
              receipts, and flags policy breaks — so month-end reconciliation takes minutes,
              not days.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#start" className="btn-primary px-6 py-3.5 text-base">
                Start free — no card needed
                <ArrowRight width={18} height={18} />
              </a>
              <a href="#how" className="btn-secondary px-6 py-3.5 text-base">
                See how it works
              </a>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-muted">
              {["14-day free trial", "SOC 2 Type II", "Cancel anytime"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Check width={16} height={16} className="text-success" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Product preview mock */}
        <Reveal delay={140} className="relative">
          <div className="card overflow-hidden shadow-sm">
            {/* window chrome */}
            <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-danger/70" />
              <span className="h-3 w-3 rounded-full bg-primary/70" />
              <span className="h-3 w-3 rounded-full bg-success/70" />
              <span className="ml-3 font-mono text-xs text-fg-muted">app.ledgerflow.com</span>
            </div>

            <div className="space-y-5 p-5">
              {/* summary row */}
              <div className="flex items-end justify-between">
                <div>
                  <p className="label">Spend · June</p>
                  <p className="tnum mt-1 font-display text-3xl text-fg">$28,640</p>
                </div>
                <p className="tnum inline-flex items-center gap-1 rounded-md bg-success/10 px-2 py-1 text-sm font-semibold text-success">
                  <Check width={14} height={14} /> 98% reconciled
                </p>
              </div>

              {/* mini chart */}
              <div
                className="flex h-24 items-end gap-2"
                role="img"
                aria-label="Weekly spend trend, rising toward the end of the month"
              >
                {BARS.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-accent/80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>

              {/* categorized transactions */}
              <ul className="space-y-2">
                {TXNS.map((t) => (
                  <li
                    key={t.name}
                    className="flex items-center justify-between rounded-lg border border-border bg-bg px-3 py-2.5"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-fg-muted">
                        <Receipt width={16} height={16} />
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-fg">{t.name}</span>
                        <span className={`block text-xs ${t.tone}`}>
                          {t.cat} · auto-tagged
                        </span>
                      </span>
                    </span>
                    <span className="tnum text-sm font-semibold text-fg">{t.amount}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-2 rounded-lg bg-accent/10 px-3 py-2.5 text-sm text-accent-strong">
                <Shield width={16} height={16} />
                1 transaction over policy limit — flagged for review
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
