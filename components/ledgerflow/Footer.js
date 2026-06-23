import { Logo } from "./Icons";

const COLUMNS = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Integrations", "Security", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Customers", "Careers", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Help center", "API docs", "Status", "Guides", "Templates"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "DPA", "Sub-processors", "SOC 2"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="edge py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <a
              href="#top"
              className="focus-ring inline-flex items-center gap-2 rounded-md font-display text-lg text-fg"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-on-primary">
                <Logo width={20} height={20} />
              </span>
              LedgerFlow
            </a>
            <p className="mt-4 max-w-xs text-sm text-fg-muted">
              The expense platform that reconciles itself. Built for finance teams who’d rather
              close fast than chase receipts.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold text-fg">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="focus-ring rounded text-sm text-fg-muted transition-colors duration-200 hover:text-fg"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-fg-muted sm:flex-row">
          <p>© 2026 LedgerFlow, Inc. All rights reserved.</p>
          <p className="font-mono text-xs">Made for finance teams who close fast.</p>
        </div>
      </div>
    </footer>
  );
}
