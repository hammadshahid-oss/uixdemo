"use client";

import { useState } from "react";
import { ChevronDown } from "./Icons";
import Reveal from "./Reveal";

const ITEMS = [
  {
    q: "How does the AI categorization actually work?",
    a: "LedgerFlow learns from your historical coding and your chart of accounts. The first weeks it suggests categories; as you confirm them it reaches 98%+ accuracy and starts posting automatically, with every decision auditable.",
  },
  {
    q: "Which accounting tools do you sync with?",
    a: "Two-way sync is live for QuickBooks Online, Xero, and NetSuite. Sage and a public API are on the roadmap. Connections are read/write and update in real time — no CSV exports.",
  },
  {
    q: "Is my financial data secure?",
    a: "Yes. We’re SOC 2 Type II certified, encrypt data in transit and at rest, and use read-only, token-based bank connections. We never store full card numbers and offer a signed DPA on Enterprise.",
  },
  {
    q: "Do you support corporate cards and reimbursements?",
    a: "Both. Connect existing corporate cards for live feeds, and let employees submit out-of-pocket expenses for approval and reimbursement in the same flow.",
  },
  {
    q: "What happens when my trial ends?",
    a: "Nothing breaks. You’ll keep read access to your data, and we’ll prompt you to pick a plan. No card is required to start, and you can export everything at any time.",
  },
];

function Item({ item, open, onToggle, id }) {
  return (
    <div className="border-b border-border">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`faq-panel-${id}`}
          id={`faq-trigger-${id}`}
          onClick={onToggle}
          className="focus-ring flex w-full items-center justify-between gap-4 py-5 text-left"
        >
          <span className="text-base font-semibold text-fg">{item.q}</span>
          <ChevronDown
            width={20}
            height={20}
            className={`shrink-0 text-fg-muted transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>
      <div
        id={`faq-panel-${id}`}
        role="region"
        aria-labelledby={`faq-trigger-${id}`}
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl text-sm leading-relaxed text-fg-muted">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="edge scroll-mt-20 py-20 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="label">FAQ</p>
          <h2 className="mt-3 font-display text-3xl text-fg sm:text-4xl">
            Questions, answered
          </h2>
          <p className="mt-4 text-fg-muted">
            Still curious?{" "}
            <a
              href="#contact"
              className="focus-ring rounded font-medium text-accent-strong underline-offset-4 hover:underline"
            >
              Talk to our team
            </a>
            .
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="card px-6">
            {ITEMS.map((item, i) => (
              <Item
                key={i}
                id={i}
                item={item}
                open={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
