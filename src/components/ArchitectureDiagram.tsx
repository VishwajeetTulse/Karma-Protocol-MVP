"use client";

export function ArchitectureDiagram() {
  return (
    <section className="py-24 border-t border-karma-border/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="gradient-text">Architecture</span>
          </h2>
          <p className="mt-4 text-karma-text-muted max-w-2xl mx-auto">
            Smart contracts, frontend, and off-chain infrastructure working together.
          </p>
        </div>

        {/* Architecture visual */}
        <div className="glass-card p-8 sm:p-12 max-w-5xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Smart Contracts */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-3 w-3 rounded-full bg-karma-accent" />
                <h3 className="text-sm font-bold uppercase tracking-widest text-karma-accent-light">
                  Smart Contracts
                </h3>
              </div>

              {[
                { name: "KarmaOracle.sol", desc: "Epoch-based consensus oracle", tag: "Core" },
                { name: "KarmaPool.sol", desc: "Dual-vault prediction pool", tag: "Core" },
                { name: "KarmaPoolFactory.sol", desc: "Pool deployment factory", tag: "Factory" },
                { name: "KarmaBullToken.sol", desc: "ERC20Votes bull token", tag: "Token" },
                { name: "KarmaBearToken.sol", desc: "ERC20Votes bear token", tag: "Token" },
              ].map((contract) => (
                <div
                  key={contract.name}
                  className="glass-surface p-4 group hover:border-karma-accent/30 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold font-mono text-karma-text">
                        {contract.name}
                      </p>
                      <p className="text-xs text-karma-text-muted mt-0.5">{contract.desc}</p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-karma-accent-light bg-karma-accent/10 px-2 py-0.5 rounded">
                      {contract.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Frontend */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-3 w-3 rounded-full bg-karma-bull" />
                <h3 className="text-sm font-bold uppercase tracking-widest text-karma-bull">
                  Frontend
                </h3>
              </div>

              {[
                { name: "Landing Page", desc: "Protocol overview & stats", tag: "Page" },
                { name: "Explore Pools", desc: "Discover & filter pools", tag: "Page" },
                { name: "Trade", desc: "Mint/burn bull & bear tokens", tag: "Page" },
                { name: "Oracle Dashboard", desc: "Submissions & trust badges", tag: "Page" },
                { name: "Create Pool", desc: "Deploy new Karma pools", tag: "Page" },
              ].map((page) => (
                <div
                  key={page.name}
                  className="glass-surface p-4 group hover:border-karma-bull/30 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold text-karma-text">{page.name}</p>
                      <p className="text-xs text-karma-text-muted mt-0.5">{page.desc}</p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-karma-bull bg-karma-bull/10 px-2 py-0.5 rounded">
                      {page.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Infrastructure */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-3 w-3 rounded-full bg-karma-bear" />
                <h3 className="text-sm font-bold uppercase tracking-widest text-karma-bear-light">
                  Infrastructure
                </h3>
              </div>

              {[
                { name: "Off-Chain Poster", desc: "Automated price submission", tag: "Script" },
                { name: "Price Aggregator", desc: "Binance + Coinbase feeds", tag: "API" },
                { name: "Epoch Monitor", desc: "Settlement trigger", tag: "Cron" },
                { name: "Multi-Chain Deploy", desc: "5+ EVM testnets", tag: "Deploy" },
                { name: "Foundry Tests", desc: "Comprehensive test suite", tag: "Test" },
              ].map((infra) => (
                <div
                  key={infra.name}
                  className="glass-surface p-4 group hover:border-karma-bear/30 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold text-karma-text">{infra.name}</p>
                      <p className="text-xs text-karma-text-muted mt-0.5">{infra.desc}</p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-karma-bear-light bg-karma-bear/10 px-2 py-0.5 rounded">
                      {infra.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Connection lines description */}
          <div className="mt-10 pt-8 border-t border-karma-border/50">
            <div className="grid gap-4 sm:grid-cols-3 text-center">
              <div>
                <p className="text-xs text-karma-text-muted">
                  <span className="text-karma-accent-light font-semibold">Factory</span> deploys <span className="text-karma-accent-light font-semibold">Pool + Oracle</span> pairs
                </p>
              </div>
              <div>
                <p className="text-xs text-karma-text-muted">
                  <span className="text-karma-bull font-semibold">Frontend</span> reads from <span className="text-karma-accent-light font-semibold">Contracts</span> via wagmi
                </p>
              </div>
              <div>
                <p className="text-xs text-karma-text-muted">
                  <span className="text-karma-bear-light font-semibold">Poster</span> submits prices to <span className="text-karma-accent-light font-semibold">Oracle</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
