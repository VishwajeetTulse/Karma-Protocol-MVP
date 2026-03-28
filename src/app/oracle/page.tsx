"use client";

import { useState } from "react";

const mockSubmissions = [
  { address: "0x1a2B...8f4D", price: 3841.2, weight: 0.92, neutrality: 0.95, status: "accurate", badge: "gold" },
  { address: "0x3c4D...2a1B", price: 3843.8, weight: 0.87, neutrality: 0.89, status: "accurate", badge: "silver" },
  { address: "0x5e6F...0c3E", price: 3840.5, weight: 0.78, neutrality: 0.82, status: "accurate", badge: "bronze" },
  { address: "0x7g8H...4d5F", price: 3844.1, weight: 0.71, neutrality: 0.76, status: "accurate", badge: null },
  { address: "0x9i0J...6e7G", price: 3839.0, weight: 0.65, neutrality: 0.70, status: "accurate", badge: null },
  { address: "0xBk2L...8f9H", price: 3880.0, weight: 0.12, neutrality: 0.15, status: "slashed", badge: null },
  { address: "0xDm4N...0g1J", price: 3842.7, weight: 0.83, neutrality: 0.86, status: "accurate", badge: "silver" },
  { address: "0xFo6P...2h3K", price: 3841.9, weight: 0.69, neutrality: 0.74, status: "accurate", badge: null },
];

const trustStats = {
  gold: { count: 8, minAccuracy: 95, minSubmissions: 50 },
  silver: { count: 23, minAccuracy: 90, minSubmissions: 25 },
  bronze: { count: 45, minAccuracy: 80, minSubmissions: 10 },
};

export default function OraclePage() {
  const [submitPrice, setSubmitPrice] = useState("");
  const [stakeAmount, setStakeAmount] = useState("");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Oracle <span className="gradient-text">Dashboard</span>
        </h1>
        <p className="mt-2 text-karma-text-muted">
          Full transparency into price submissions, neutrality weights, and consensus settlement.
        </p>
      </div>

      {/* Current Epoch Status */}
      <div className="mb-8 grid gap-6 lg:grid-cols-4">
        <div className="glass-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold">Current Epoch</h2>
            <div className="epoch-pulse flex items-center gap-2 rounded-full border border-karma-accent/30 bg-karma-accent/10 px-3 py-1">
              <span className="text-xs font-semibold text-karma-accent-light">Collecting Submissions</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-surface p-4">
              <p className="text-xs text-karma-text-muted">Epoch ID</p>
              <p className="text-2xl font-bold font-mono text-karma-accent-light">#1848</p>
            </div>
            <div className="glass-surface p-4">
              <p className="text-xs text-karma-text-muted">Time Remaining</p>
              <p className="text-2xl font-bold text-karma-text">2:34</p>
            </div>
            <div className="glass-surface p-4">
              <p className="text-xs text-karma-text-muted">Submissions</p>
              <p className="text-2xl font-bold text-karma-text">8 <span className="text-sm text-karma-text-muted">/ 10 threshold</span></p>
            </div>
            <div className="glass-surface p-4">
              <p className="text-xs text-karma-text-muted">Consensus Mode</p>
              <p className="text-lg font-bold text-karma-accent-light">Bounded Avg</p>
              <p className="text-xs text-karma-text-muted mt-0.5">Need 2 more for Weighted Median</p>
            </div>
          </div>
        </div>

        {/* Submit Price */}
        <div className="glass-card p-6 lg:col-span-2">
          <h2 className="text-base font-bold mb-4">Submit Price</h2>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-karma-text-muted mb-1 block">Price (USD)</label>
              <input
                type="text"
                value={submitPrice}
                onChange={(e) => setSubmitPrice(e.target.value)}
                placeholder="3842.50"
                className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm font-bold text-karma-text placeholder-karma-text-muted/40 outline-none focus:border-karma-accent/50"
              />
            </div>
            <div>
              <label className="text-xs text-karma-text-muted mb-1 block">Stake Amount (ETH)</label>
              <input
                type="text"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value)}
                placeholder="0.01"
                className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm font-bold text-karma-text placeholder-karma-text-muted/40 outline-none focus:border-karma-accent/50"
              />
            </div>
            <div className="glass-surface p-3 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-karma-text-muted">Your Neutrality Score</span>
                <span className="text-karma-bull font-bold">0.85</span>
              </div>
              <div className="flex justify-between">
                <span className="text-karma-text-muted">Estimated Weight</span>
                <span className="text-karma-accent-light font-bold">0.78</span>
              </div>
              <div className="flex justify-between">
                <span className="text-karma-text-muted">Accuracy Threshold</span>
                <span className="text-karma-text font-bold">±2.5%</span>
              </div>
            </div>
            <button className="btn-primary w-full">Connect Wallet to Submit</button>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="mb-8 grid gap-6 sm:grid-cols-3">
        <div className="glass-card p-6 border-yellow-500/20">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🥇</span>
            <div>
              <h3 className="text-base font-bold text-yellow-400">Gold Operators</h3>
              <p className="text-xs text-karma-text-muted">≥{trustStats.gold.minAccuracy}% accuracy · ≥{trustStats.gold.minSubmissions} submissions</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-karma-text">{trustStats.gold.count}</p>
        </div>
        <div className="glass-card p-6 border-slate-400/20">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🥈</span>
            <div>
              <h3 className="text-base font-bold text-slate-300">Silver Operators</h3>
              <p className="text-xs text-karma-text-muted">≥{trustStats.silver.minAccuracy}% accuracy · ≥{trustStats.silver.minSubmissions} submissions</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-karma-text">{trustStats.silver.count}</p>
        </div>
        <div className="glass-card p-6 border-orange-500/20">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🥉</span>
            <div>
              <h3 className="text-base font-bold text-orange-400">Bronze Operators</h3>
              <p className="text-xs text-karma-text-muted">≥{trustStats.bronze.minAccuracy}% accuracy · ≥{trustStats.bronze.minSubmissions} submissions</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-karma-text">{trustStats.bronze.count}</p>
        </div>
      </div>

      {/* Neutrality Weight Visualization */}
      <div className="mb-8">
        <div className="glass-card p-6">
          <h2 className="text-lg font-bold mb-2">How Neutrality Weighting Works</h2>
          <p className="text-sm text-karma-text-muted mb-6">
            Your weight is computed as: <code className="font-mono text-karma-accent-light bg-karma-accent/10 px-2 py-0.5 rounded">min(bull, bear) / max(bull, bear)</code>. 
            The more balanced your position, the higher your influence.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { bullPct: 50, bearPct: 50, label: "Perfectly Neutral", weight: "1.00", color: "karma-bull" },
              { bullPct: 70, bearPct: 30, label: "Moderately Biased", weight: "0.43", color: "karma-gold" },
              { bullPct: 95, bearPct: 5, label: "Heavily Biased", weight: "0.05", color: "karma-bear" },
            ].map((example) => (
              <div key={example.label} className="glass-surface p-4">
                <p className="text-xs text-karma-text-muted mb-2">{example.label}</p>
                <div className="flex gap-1 mb-2">
                  <div className="h-3 rounded-l bg-karma-bull/40" style={{ width: `${example.bullPct}%` }} />
                  <div className="h-3 rounded-r bg-karma-bear/40" style={{ width: `${example.bearPct}%` }} />
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-karma-text-muted">Bull {example.bullPct}% / Bear {example.bearPct}%</span>
                  <span className={`font-bold text-${example.color}`}>w = {example.weight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-bold mb-4">Epoch #1847 — Submissions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-karma-border/50 text-karma-text-muted">
                <th className="pb-3 text-left font-medium">Operator</th>
                <th className="pb-3 text-left font-medium">Badge</th>
                <th className="pb-3 text-right font-medium">Submitted Price</th>
                <th className="pb-3 text-right font-medium">Neutrality</th>
                <th className="pb-3 text-right font-medium">Weight</th>
                <th className="pb-3 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockSubmissions.map((sub, i) => (
                <tr
                  key={i}
                  className={`border-b border-karma-border/20 transition-colors ${
                    sub.status === "slashed" ? "bg-karma-bear/5" : "hover:bg-karma-surface/40"
                  }`}
                >
                  <td className="py-3 font-mono text-sm text-karma-text">{sub.address}</td>
                  <td className="py-3">
                    {sub.badge === "gold" && <span className="badge-gold text-[10px]">🥇 Gold</span>}
                    {sub.badge === "silver" && <span className="badge-silver text-[10px]">🥈 Silver</span>}
                    {sub.badge === "bronze" && <span className="badge-bronze text-[10px]">🥉 Bronze</span>}
                    {!sub.badge && <span className="text-xs text-karma-text-muted">—</span>}
                  </td>
                  <td className="py-3 text-right font-mono font-bold">${sub.price.toFixed(2)}</td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-karma-surface">
                        <div
                          className="h-full rounded-full bg-karma-bull"
                          style={{ width: `${sub.neutrality * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-karma-text">{(sub.neutrality * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="py-3 text-right font-mono text-karma-accent-light font-bold">
                    {sub.weight.toFixed(2)}
                  </td>
                  <td className="py-3 text-right">
                    {sub.status === "accurate" ? (
                      <span className="badge bg-karma-bull/15 text-karma-bull text-[10px]">✓ Accurate</span>
                    ) : (
                      <span className="badge bg-karma-bear/15 text-karma-bear text-[10px]">✗ Slashed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Settlement summary */}
        <div className="mt-6 pt-6 border-t border-karma-border/50">
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="glass-surface p-3 text-center">
              <p className="text-xs text-karma-text-muted">Settled Price</p>
              <p className="text-lg font-bold text-karma-accent-light">$3,842.50</p>
            </div>
            <div className="glass-surface p-3 text-center">
              <p className="text-xs text-karma-text-muted">Consensus</p>
              <p className="text-lg font-bold text-karma-text">Weighted Median</p>
            </div>
            <div className="glass-surface p-3 text-center">
              <p className="text-xs text-karma-text-muted">Total Staked</p>
              <p className="text-lg font-bold text-karma-bull">0.42 ETH</p>
            </div>
            <div className="glass-surface p-3 text-center">
              <p className="text-xs text-karma-text-muted">Slashed</p>
              <p className="text-lg font-bold text-karma-bear">0.05 ETH</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
