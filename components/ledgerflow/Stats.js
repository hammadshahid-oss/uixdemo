import Reveal from "./Reveal";

const STATS = [
  { value: "9.5 hrs", label: "saved per close, on average" },
  { value: "98.4%", label: "of receipts matched automatically" },
  { value: "$2.1B+", label: "in expenses reconciled" },
  { value: "4.8/5", label: "average rating across 1,200 reviews" },
];

export default function Stats() {
  return (
    <section className="edge py-16 sm:py-20">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal as="div" key={s.label} delay={i * 60} className="text-center">
            <dt className="tnum font-display text-4xl text-primary-strong sm:text-5xl">
              {s.value}
            </dt>
            <dd className="mt-2 text-sm text-fg-muted">{s.label}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
