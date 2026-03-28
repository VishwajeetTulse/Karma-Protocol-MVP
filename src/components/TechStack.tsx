"use client";

const techItems = [
  { category: "Smart Contracts", items: ["Solidity", "Foundry", "OpenZeppelin", "ERC20Votes"] },
  { category: "Frontend", items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"] },
  { category: "Web3", items: ["wagmi v2", "viem", "RainbowKit", "ethers.js"] },
  { category: "Infrastructure", items: ["Multi-Chain EVM", "GitHub Actions", "Vercel", "Anvil"] },
];

export function TechStack() {
  return (
    <section className="py-24 border-t border-karma-border/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="mt-4 text-karma-text-muted max-w-2xl mx-auto">
            Built with battle-tested Web3 technologies for performance and security.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {techItems.map((tech) => (
            <div key={tech.category} className="glass-card p-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-karma-accent-light mb-4">
                {tech.category}
              </h3>
              <div className="space-y-2.5">
                {tech.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-lg bg-karma-surface/60 px-3 py-2"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-karma-accent" />
                    <span className="text-sm font-medium text-karma-text">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
