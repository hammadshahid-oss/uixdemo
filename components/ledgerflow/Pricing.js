"use client";

import { useState } from "react";
import { Check, ArrowRight } from "./Icons";
import Reveal from "./Reveal";

const TIERS = [
  {
    name: "Starter",
    blurb: "For small teams getting expenses under control.",
    monthly: 0,
    annual: 0,
    priceNote: "Free forever",
    cta: "Start free",
    featured: false,
    features: [
      "Up to 5 users",
      "Card & bank connections",
      "AI categorization",
      "Receipt matching",
      "CSV export",
    ],
  },
  {
    name: "Growth",
    blurb: "For finance teams closing the books every month.",
    monthly: 12,
    annual: 9,
    priceNote: "per user / month",
    cta: "Start 14-day trial",
    featured: true,
    features: [
      "Unlimited users",
      "Policy guardrails & approvals",
      "Two-way QuickBooks / Xero sync",
      "Spend analytics dashboards",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    blurb: "For multi-entity orgs with advanced controls.",
    monthly: null,
    annual: null,
    priceNote: "Custom pricing",
    cta: "Contact sales",
    featured: false,
    features: [
      "NetSuite & SSO/SAML",
      "Multi-entity consolidation",
      "Custom approval workflows",
      "Dedicated success manager",
      "SOC 2 report & DPA",
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="edge scroll-mt-20 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="label">Pricing</p>
        <h2 className="mt-3 font-display text-3xl text-fg sm:text-4xl">
          Simple pricing that scales with your team
        </h2>
        <p className="mt-4 text-lg text-fg-muted">
          Start free. Upgrade when you’re ready. No setup fees, ever.
        </p>
      </Reveal>

      {/* billing toggle */}
      <Reveal className="mt-8 flex items-center justify-center gap-3">
        <span className={`text-sm font-medium ${annual ? "text-fg-muted" : "text-fg"}`}>
          Monthly
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label="Toggle annual billing"
          onClick={() => setAnnual((v) => !v)}
          className={`focus-ring inline-flex h-6 w-11 shrink-0 items-center rounded-full px-0.5 transition-colors duration-200 ${
            annual ? "bg-accent" : "bg-border"
          }`}
        >
          <span
            className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
              annual ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
        <span className={`text-sm font-medium ${annual ? "text-fg" : "text-fg-muted"}`}>
          Annual
          <span className="ml-1 rounded-full bg-success/15 px-2 py-0.5 text-xs font-semibold text-success">
            Save 25%
          </span>
        </span>
      </Reveal>

      <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
        {TIERS.map((t, i) => {
          const price = annual ? t.annual : t.monthly;
          return (
            <Reveal as="div" key={t.name} delay={i * 70} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-xl2 border p-7 ${
                  t.featured
                    ? "border-accent bg-surface shadow-md"
                    : "border-border bg-surface"
                }`}
              >
                {t.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-on-accent">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-2xl text-fg">{t.name}</h3>
                <p className="mt-2 text-sm text-fg-muted">{t.blurb}</p>

                <div className="mt-6 flex items-end gap-1.5">
                  {price === null ? (
                    <span className="font-display text-4xl text-fg">Let’s talk</span>
                  ) : (
                    <>
                      <span className="tnum font-display text-5xl text-fg">${price}</span>
                      <span className="mb-1.5 text-sm text-fg-muted">{t.priceNote}</span>
                    </>
                  )}
                </div>
                {price !== null && (
                  <p className="mt-1 h-4 text-xs text-success">
                    {annual && price > 0 ? "Billed annually" : " "}
                  </p>
                )}

                <a
                  href="#start"
                  className={`mt-6 ${t.featured ? "btn-primary" : "btn-secondary"} w-full`}
                >
                  {t.cta}
                  <ArrowRight width={16} height={16} />
                </a>

                <ul className="mt-7 space-y-3 border-t border-border pt-6">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-fg">
                      <Check
                        width={18}
                        height={18}
                        className="mt-0.5 shrink-0 text-success"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
