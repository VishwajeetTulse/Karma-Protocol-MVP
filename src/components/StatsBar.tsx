"use client";

const stats = [
  { label: "Prediction Pools", value: "12", suffix: "" },
  { label: "Total Value Locked", value: "2.4", suffix: "M" },
  { label: "Oracle Operators", value: "156", suffix: "" },
  { label: "Epochs Settled", value: "8.2", suffix: "K" },
  { label: "Supported Chains", value: "5", suffix: "" },
];

export function StatsBar() {
  return (
    <section className="border-y border-karma-border/50 bg-karma-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="stat-value">
                {stat.value}
                <span className="text-xl text-karma-accent-light">{stat.suffix}</span>
              </div>
              <div className="stat-label mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
