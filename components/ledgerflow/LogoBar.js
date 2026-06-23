import Reveal from "./Reveal";

// Wordmark "logos" rendered as text (no guessed brand asset paths — ui-ux-pro-max
// rule: use official brand assets; never guess logo files). Placeholder customer set.
const CUSTOMERS = ["Northwind", "Lumen", "Cedar Health", "Outpost", "Brightline", "Vantage"];

export default function LogoBar() {
  return (
    <section aria-label="Customers" className="border-y border-border bg-surface/50">
      <div className="edge py-10">
        <Reveal>
          <p className="text-center text-sm font-medium text-fg-muted">
            Trusted by finance teams at 3,000+ growing companies
          </p>
        </Reveal>
        <Reveal delay={80}>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {CUSTOMERS.map((c) => (
              <li
                key={c}
                className="font-display text-xl text-fg-muted/70 transition-colors duration-200 hover:text-fg"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
