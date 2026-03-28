"use client";

const features = [
  {
    icon: "🔮",
    title: "Self-Oracle Consensus",
    description:
      "Token holders submit prices directly. No Chainlink, no centralized feeds — the market IS the oracle.",
    color: "from-karma-accent/20 to-karma-accent/5",
    borderColor: "border-karma-accent/20 hover:border-karma-accent/40",
  },
  {
    icon: "⚖️",
    title: "Neutrality Weighting",
    description:
      "Submissions are weighted by how balanced a user's bull/bear holdings are. Neutral = trusted.",
    color: "from-karma-bull/20 to-karma-bull/5",
    borderColor: "border-karma-bull/20 hover:border-karma-bull/40",
  },
  {
    icon: "🛡️",
    title: "Flash Loan Protection",
    description:
      "ERC20Votes snapshots prevent same-block manipulation. Balances are checked at block.number - delay.",
    color: "from-karma-bear/20 to-karma-bear/5",
    borderColor: "border-karma-bear/20 hover:border-karma-bear/40",
  },
  {
    icon: "📊",
    title: "Hybrid Consensus",
    description:
      "Bounded average for low-volume phases, weighted median when enough submissions arrive. Best of both worlds.",
    color: "from-karma-gold/20 to-karma-gold/5",
    borderColor: "border-yellow-500/20 hover:border-yellow-500/40",
  },
  {
    icon: "💰",
    title: "Stake-to-Submit",
    description:
      "Oracle operators stake collateral. Accurate submissions earn rewards; inaccurate ones get slashed.",
    color: "from-emerald-500/20 to-emerald-500/5",
    borderColor: "border-emerald-500/20 hover:border-emerald-500/40",
  },
  {
    icon: "🏆",
    title: "Trust Badges",
    description:
      "Gold, Silver, Bronze badges earned through consistent accuracy. Gamified reliability scoring.",
    color: "from-amber-500/20 to-amber-500/5",
    borderColor: "border-amber-500/20 hover:border-amber-500/40",
  },
];

export function FeatureCards() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Why <span className="gradient-text">Karma</span>?
          </h2>
          <p className="mt-4 text-karma-text-muted max-w-2xl mx-auto">
            A prediction market that doesn&apos;t rely on external oracles. 
            Five layers of manipulation resistance protect every epoch.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`glass-card-hover p-8 ${feature.borderColor} group`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color}`}
              >
                <span className="text-2xl">{feature.icon}</span>
              </div>
              <h3 className="text-lg font-bold text-karma-text">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-karma-text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
