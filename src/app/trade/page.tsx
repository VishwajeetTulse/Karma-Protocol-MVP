"use client";

import { useState } from "react";

const priceHistory = [
  3780, 3795, 3810, 3805, 3820, 3835, 3815, 3840, 3855, 3842, 3830, 3845,
  3860, 3850, 3838, 3842, 3855, 3870, 3862, 3845, 3850, 3842,
];

const epochHistory = [
  { id: 1847, settledPrice: 3842.5, submissions: 18, consensus: "Weighted Median", reward: 0.12 },
  { id: 1846, settledPrice: 3838.2, submissions: 22, consensus: "Weighted Median", reward: 0.15 },
  { id: 1845, settledPrice: 3845.8, submissions: 15, consensus: "Weighted Median", reward: 0.11 },
  { id: 1844, settledPrice: 3830.1, submissions: 8, consensus: "Bounded Average", reward: 0.08 },
  { id: 1843, settledPrice: 3820.4, submissions: 21, consensus: "Weighted Median", reward: 0.14 },
];

export default function TradePage() {
  const [activeTab, setActiveTab] = useState<"bull" | "bear">("bull");
  const [amount, setAmount] = useState("");

  const maxPrice = Math.max(...priceHistory);
  const minPrice = Math.min(...priceHistory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Pool Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-karma-accent/10 text-xl font-bold text-karma-accent-light border border-karma-accent/20">
            E
          </div>
          <div>
            <h1 className="text-2xl font-bold">ETH / USD</h1>
            <p className="text-sm text-karma-text-muted">Ethereum Price Prediction</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="badge-live">
            <span className="h-1.5 w-1.5 rounded-full bg-karma-bull" />
            Live
          </span>
          <div className="epoch-pulse flex items-center gap-2 rounded-full border border-karma-accent/30 bg-karma-accent/10 px-4 py-1.5">
            <span className="text-xs font-semibold text-karma-accent-light">
              Epoch #1848 · 2:34 remaining
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Bull Vault */}
        <div className="lg:col-span-3">
          <div className="glass-card p-6 border-karma-bull/20 hover:border-karma-bull/40 transition-all">
            <div className="flex items-center gap-2 mb-6">
              <svg className="h-5 w-5 text-karma-bull" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17l9.2-9.2M17 17V7H7" />
              </svg>
              <h2 className="text-base font-bold text-karma-bull">Bull Vault</h2>
            </div>

            <div className="space-y-4">
              <div className="glass-surface p-3">
                <p className="text-xs text-karma-text-muted">Reserve</p>
                <p className="text-lg font-bold text-karma-text">$145,200</p>
              </div>
              <div className="glass-surface p-3">
                <p className="text-xs text-karma-text-muted">Supply</p>
                <p className="text-lg font-bold text-karma-text">38.2K tokens</p>
              </div>
              <div className="glass-surface p-3">
                <p className="text-xs text-karma-text-muted">Token Price</p>
                <p className="text-lg font-bold text-karma-bull">$3.80</p>
              </div>
              <div className="glass-surface p-3">
                <p className="text-xs text-karma-text-muted">Your Balance</p>
                <p className="text-lg font-bold text-karma-text">0.00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Chart + Actions */}
        <div className="lg:col-span-6 space-y-6">
          {/* Price display */}
          <div className="glass-card p-6">
            <div className="flex items-baseline justify-between mb-4">
              <div>
                <p className="text-sm text-karma-text-muted">Settled Oracle Price</p>
                <p className="text-4xl font-bold text-karma-text">$3,842.50</p>
                <span className="text-sm font-semibold text-karma-bull">+2.34% (24h)</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-karma-text-muted">Weighted Median</p>
                <p className="text-xs text-karma-text-muted">18 submissions</p>
              </div>
            </div>

            {/* Mini chart */}
            <div className="relative h-40 w-full">
              <svg className="h-full w-full" viewBox="0 0 400 160" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Area */}
                <path
                  d={`M0 ${160 - ((priceHistory[0] - minPrice) / (maxPrice - minPrice)) * 140} ${priceHistory
                    .map(
                      (p, i) =>
                        `L${(i / (priceHistory.length - 1)) * 400} ${160 - ((p - minPrice) / (maxPrice - minPrice)) * 140}`
                    )
                    .join(" ")} L400 160 L0 160 Z`}
                  fill="url(#chartGrad)"
                />
                {/* Line */}
                <path
                  d={`M0 ${160 - ((priceHistory[0] - minPrice) / (maxPrice - minPrice)) * 140} ${priceHistory
                    .map(
                      (p, i) =>
                        `L${(i / (priceHistory.length - 1)) * 400} ${160 - ((p - minPrice) / (maxPrice - minPrice)) * 140}`
                    )
                    .join(" ")}`}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                />
              </svg>
              {/* Labels */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between px-1 text-[10px] text-karma-text-muted">
                <span>22 epochs ago</span>
                <span>Now</span>
              </div>
            </div>
          </div>

          {/* Trade Panel */}
          <div className="glass-card p-6">
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTab("bull")}
                className={`flex-1 rounded-xl py-3 text-sm font-bold transition-all ${
                  activeTab === "bull"
                    ? "bg-karma-bull/20 text-karma-bull border border-karma-bull/30"
                    : "bg-karma-surface text-karma-text-muted border border-karma-border hover:border-karma-border-light"
                }`}
              >
                ▲ Mint Bull
              </button>
              <button
                onClick={() => setActiveTab("bear")}
                className={`flex-1 rounded-xl py-3 text-sm font-bold transition-all ${
                  activeTab === "bear"
                    ? "bg-karma-bear/20 text-karma-bear border border-karma-bear/30"
                    : "bg-karma-surface text-karma-text-muted border border-karma-border hover:border-karma-border-light"
                }`}
              >
                ▼ Mint Bear
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-karma-text-muted mb-1.5 block">
                  Amount (ETH)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3.5 text-lg font-bold text-karma-text placeholder-karma-text-muted/40 outline-none focus:border-karma-accent/50"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-karma-accent/15 px-3 py-1 text-xs font-bold text-karma-accent-light">
                    MAX
                  </button>
                </div>
              </div>

              <div className="glass-surface p-3 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-karma-text-muted">You receive</span>
                  <span className="text-karma-text font-semibold">
                    ~{amount ? (parseFloat(amount) * 263.15).toFixed(2) : "0.00"}{" "}
                    {activeTab === "bull" ? "bullCoins" : "bearCoins"}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-karma-text-muted">Fee (0.3%)</span>
                  <span className="text-karma-text font-semibold">
                    {amount ? (parseFloat(amount) * 0.003).toFixed(4) : "0.00"} ETH
                  </span>
                </div>
              </div>

              <button
                className={`w-full rounded-xl py-4 text-base font-bold transition-all ${
                  activeTab === "bull"
                    ? "bg-karma-bull text-white hover:bg-karma-bull-light shadow-lg shadow-karma-bull/20"
                    : "bg-karma-bear text-white hover:bg-karma-bear-light shadow-lg shadow-karma-bear/20"
                }`}
              >
                Connect Wallet to Trade
              </button>
            </div>
          </div>
        </div>

        {/* Bear Vault */}
        <div className="lg:col-span-3">
          <div className="glass-card p-6 border-karma-bear/20 hover:border-karma-bear/40 transition-all">
            <div className="flex items-center gap-2 mb-6">
              <svg className="h-5 w-5 text-karma-bear" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 7l-9.2 9.2M7 7v10h10" />
              </svg>
              <h2 className="text-base font-bold text-karma-bear">Bear Vault</h2>
            </div>

            <div className="space-y-4">
              <div className="glass-surface p-3">
                <p className="text-xs text-karma-text-muted">Reserve</p>
                <p className="text-lg font-bold text-karma-text">$132,800</p>
              </div>
              <div className="glass-surface p-3">
                <p className="text-xs text-karma-text-muted">Supply</p>
                <p className="text-lg font-bold text-karma-text">42.1K tokens</p>
              </div>
              <div className="glass-surface p-3">
                <p className="text-xs text-karma-text-muted">Token Price</p>
                <p className="text-lg font-bold text-karma-bear">$3.15</p>
              </div>
              <div className="glass-surface p-3">
                <p className="text-xs text-karma-text-muted">Your Balance</p>
                <p className="text-lg font-bold text-karma-text">0.00</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Epoch History */}
      <div className="mt-8">
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4">Recent Epoch Settlements</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-karma-border/50 text-karma-text-muted">
                  <th className="pb-3 text-left font-medium">Epoch</th>
                  <th className="pb-3 text-left font-medium">Settled Price</th>
                  <th className="pb-3 text-left font-medium">Submissions</th>
                  <th className="pb-3 text-left font-medium">Consensus</th>
                  <th className="pb-3 text-right font-medium">Reward Pool</th>
                </tr>
              </thead>
              <tbody>
                {epochHistory.map((epoch) => (
                  <tr
                    key={epoch.id}
                    className="border-b border-karma-border/20 hover:bg-karma-surface/40 transition-colors"
                  >
                    <td className="py-3 font-mono text-karma-accent-light">#{epoch.id}</td>
                    <td className="py-3 font-bold">${epoch.settledPrice.toFixed(2)}</td>
                    <td className="py-3">{epoch.submissions}</td>
                    <td className="py-3">
                      <span
                        className={`badge text-[10px] ${
                          epoch.consensus === "Weighted Median"
                            ? "bg-karma-accent/15 text-karma-accent-light"
                            : "bg-karma-gold/15 text-karma-gold"
                        }`}
                      >
                        {epoch.consensus}
                      </span>
                    </td>
                    <td className="py-3 text-right font-mono text-karma-bull">
                      {epoch.reward} ETH
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
