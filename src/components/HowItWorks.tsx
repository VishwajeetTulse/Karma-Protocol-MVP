"use client";

const steps = [
  {
    step: "01",
    title: "Create or Join a Pool",
    description:
      "Deploy a new Karma Pool for any asset or join an existing one. Each pool has its own bull/bear token pair and oracle.",
    icon: "🏗️",
    accent: "karma-accent",
  },
  {
    step: "02",
    title: "Mint Bull or Bear Tokens",
    description:
      "Think the price will rise? Mint bullCoins. Think it'll drop? Mint bearCoins. Your tokens represent your market position.",
    icon: "🪙",
    accent: "karma-bull",
  },
  {
    step: "03",
    title: "Submit Prices as Oracle",
    description:
      "Token holders submit prices to the KarmaOracle. Your weight is calculated by how neutral (balanced) your position is.",
    icon: "📡",
    accent: "karma-bear",
  },
  {
    step: "04",
    title: "Epoch Settles via Consensus",
    description:
      "At epoch end, the weighted median of all submissions becomes the settled price. Accurate submitters are rewarded; deviators are slashed.",
    icon: "⚡",
    accent: "karma-gold",
  },
  {
    step: "05",
    title: "Reserves Redistribute",
    description:
      "Based on price movement, reserves flow between bull and bear vaults via distributeOutcome. Winners' tokens gain value.",
    icon: "💎",
    accent: "karma-accent-light",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 border-t border-karma-border/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            How <span className="gradient-text">Karma</span> Works
          </h2>
          <p className="mt-4 text-karma-text-muted max-w-2xl mx-auto">
            From pool creation to oracle settlement — a complete cycle in 5 steps.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-karma-accent/40 via-karma-bull/40 to-karma-gold/40 hidden lg:block" />

          <div className="space-y-8 lg:space-y-12">
            {steps.map((s, i) => (
              <div key={s.step} className="relative flex gap-6 lg:gap-12 items-start">
                {/* Step number orb */}
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl border border-${s.accent}/30 bg-${s.accent}/10 text-2xl`}
                  >
                    {s.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="glass-card p-6 sm:p-8 flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-xs font-bold uppercase tracking-widest text-${s.accent}`}>
                      Step {s.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-karma-text">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-karma-text-muted">
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
