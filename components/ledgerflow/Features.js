import { Sparkles, Receipt, Shield, Chart, Sync, Users } from "./Icons";
import Reveal from "./Reveal";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI auto-categorization",
    body: "Every transaction is tagged to the right GL code the moment it lands — learned from your own history, not generic rules.",
  },
  {
    icon: Receipt,
    title: "Receipt matching",
    body: "Forward a receipt or snap a photo. LedgerFlow reads the total, vendor, and date, then matches it to the charge automatically.",
  },
  {
    icon: Shield,
    title: "Policy guardrails",
    body: "Set limits per category, team, or trip. Out-of-policy spend is flagged in real time and routed for approval before it posts.",
  },
  {
    icon: Sync,
    title: "Live accounting sync",
    body: "Two-way sync with QuickBooks, Xero, and NetSuite keeps your ledger current — no CSV exports, no double entry.",
  },
  {
    icon: Chart,
    title: "Spend analytics",
    body: "Break spend down by vendor, team, or project with dashboards your CFO can read at a glance and export in one click.",
  },
  {
    icon: Users,
    title: "Approvals that move",
    body: "Multi-step approval chains with reminders and mobile sign-off, so reimbursements clear in hours instead of weeks.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-surface/40 py-20 sm:py-24">
      <div className="edge">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="label">Everything in one place</p>
          <h2 className="mt-3 font-display text-3xl text-fg sm:text-4xl">
            The busywork of expenses, automated end to end
          </h2>
          <p className="mt-4 text-lg text-fg-muted">
            From the swipe of a card to a reconciled report, LedgerFlow handles the steps your
            team used to do by hand.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal as="li" key={f.title} delay={(i % 3) * 70}>
                <article className="card group h-full p-6 transition-colors duration-200 hover:border-accent/50">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-strong transition-transform duration-200 group-hover:scale-105">
                    <Icon width={24} height={24} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-fg">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{f.body}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
