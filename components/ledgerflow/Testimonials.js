import { Quote, Star } from "./Icons";
import Reveal from "./Reveal";

const QUOTES = [
  {
    quote:
      "Our month-end close went from four days to half a day. The receipt matching alone gave my team back a full week every quarter.",
    name: "Maya Okafor",
    role: "Controller, Brightline",
  },
  {
    quote:
      "I used to chase receipts over Slack constantly. Now policy breaks just show up flagged and approvals clear from my phone.",
    name: "Daniel Reyes",
    role: "Head of Finance, Outpost",
  },
  {
    quote:
      "The QuickBooks sync is the real thing — two-way, no CSVs. Our books are accurate in real time for the first time ever.",
    name: "Priya Sharma",
    role: "VP Finance, Cedar Health",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-surface/40 py-20 sm:py-24">
      <div className="edge">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="label">Loved by finance teams</p>
          <h2 className="mt-3 font-display text-3xl text-fg sm:text-4xl">
            Closing the books, minus the dread
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {QUOTES.map((q, i) => (
            <Reveal as="li" key={q.name} delay={i * 80}>
              <figure className="card flex h-full flex-col p-6">
                <Quote width={28} height={28} className="text-accent/50" />
                <div className="mt-3 flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} width={16} height={16} className="text-primary" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-fg">
                  “{q.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 font-semibold text-accent-strong"
                  >
                    {q.name.split(" ").map((w) => w[0]).join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-fg">{q.name}</span>
                    <span className="block text-xs text-fg-muted">{q.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
