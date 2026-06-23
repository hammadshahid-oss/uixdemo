import Reveal from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Connect your cards & accounts",
    body: "Link corporate cards, bank feeds, and your accounting software in minutes with read-only, bank-grade connections.",
  },
  {
    n: "02",
    title: "Let LedgerFlow do the sorting",
    body: "Transactions stream in pre-categorized and matched to receipts. Policy breaks surface instantly for review.",
  },
  {
    n: "03",
    title: "Close the books in one click",
    body: "Approve the exceptions, then export a fully reconciled report — or sync straight to your ledger.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="edge scroll-mt-20 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="label">How it works</p>
        <h2 className="mt-3 font-display text-3xl text-fg sm:text-4xl">
          Three steps from swipe to reconciled
        </h2>
      </Reveal>

      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.n} delay={i * 90}>
            <div className="relative h-full">
              {/* connector line on desktop */}
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute right-[-1.5rem] top-7 hidden h-px w-12 bg-border md:block"
                />
              )}
              <span className="tnum inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 font-display text-xl text-primary-strong">
                {s.n}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-fg">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
