"use client";

import { useState } from "react";
import { ArrowRight, Check } from "./Icons";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CTA() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done

  function validate(value) {
    if (!value.trim()) return "Enter your work email to continue.";
    if (!EMAIL_RE.test(value)) return "That doesn’t look like a valid email.";
    return "";
  }

  async function onSubmit(e) {
    e.preventDefault();
    const msg = validate(email);
    setError(msg);
    if (msg) {
      document.getElementById("cta-email")?.focus();
      return;
    }
    setStatus("loading");
    // Simulate async signup; real impl would POST here.
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("done");
  }

  return (
    <section id="start" className="scroll-mt-20 py-20 sm:py-24">
      <div className="edge">
        <div className="relative overflow-hidden rounded-xl2 border border-border bg-surface px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,rgb(var(--accent)/0.12),transparent_70%)]"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl text-fg sm:text-4xl">
              Close your next month-end in an afternoon
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-fg-muted">
              Start free in two minutes. Connect a card, watch LedgerFlow categorize it live —
              no credit card required.
            </p>

            {status === "done" ? (
              <div
                role="status"
                aria-live="polite"
                className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-lg border border-success/40 bg-success/10 px-5 py-4 text-success"
              >
                <Check width={20} height={20} />
                <span className="text-sm font-medium">
                  You’re in! Check <strong>{email}</strong> for your setup link.
                </span>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="mx-auto mt-8 max-w-md text-left"
              >
                <label
                  htmlFor="cta-email"
                  className="mb-1.5 block text-sm font-medium text-fg"
                >
                  Work email
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="cta-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={(e) => setError(validate(e.target.value))}
                    aria-invalid={!!error}
                    aria-describedby={error ? "cta-email-error" : undefined}
                    disabled={status === "loading"}
                    className={`focus-ring h-12 flex-1 rounded-lg border bg-bg px-4 text-fg placeholder:text-fg-muted/60 disabled:opacity-60 ${
                      error ? "border-danger" : "border-border"
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary h-12 px-6"
                  >
                    {status === "loading" ? (
                      <>
                        <span
                          className="h-4 w-4 animate-spin rounded-full border-2 border-on-primary/30 border-t-on-primary"
                          aria-hidden
                        />
                        Creating…
                      </>
                    ) : (
                      <>
                        Start free
                        <ArrowRight width={18} height={18} />
                      </>
                    )}
                  </button>
                </div>
                {/* aria-live so screen readers announce the error (WCAG) */}
                <p
                  id="cta-email-error"
                  role="alert"
                  aria-live="polite"
                  className="mt-2 h-5 text-sm text-danger"
                >
                  {error}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
