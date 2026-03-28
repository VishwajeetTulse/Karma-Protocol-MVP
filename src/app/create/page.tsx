"use client";

import { useState } from "react";

const steps = [
  { id: 1, title: "Asset Configuration", desc: "Define the asset pair for the pool" },
  { id: 2, title: "Oracle Parameters", desc: "Set epoch duration and thresholds" },
  { id: 3, title: "Pool Parameters", desc: "Configure fees and initial liquidity" },
  { id: 4, title: "Review & Deploy", desc: "Confirm settings and deploy" },
];

export default function CreatePoolPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [config, setConfig] = useState({
    assetName: "",
    assetSymbol: "",
    description: "",
    epochDuration: "300",
    submissionThreshold: "10",
    accuracyThreshold: "2.5",
    snapshotDelay: "5",
    feeRate: "0.3",
    minStake: "0.01",
    initialLiquidity: "",
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Create <span className="gradient-text">Pool</span>
        </h1>
        <p className="mt-2 text-karma-text-muted">
          Deploy a new Karma prediction pool with its own oracle and bull/bear tokens.
        </p>
      </div>

      {/* Step indicator */}
      <div className="mb-10">
        <div className="flex items-center justify-between">
          {steps.map((step, i) => (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-bold transition-all ${
                    currentStep >= step.id
                      ? "border-karma-accent bg-karma-accent/20 text-karma-accent-light"
                      : "border-karma-border bg-karma-surface text-karma-text-muted"
                  }`}
                >
                  {currentStep > step.id ? "✓" : step.id}
                </div>
                <div className="hidden sm:block">
                  <p className={`text-sm font-semibold ${currentStep >= step.id ? "text-karma-text" : "text-karma-text-muted"}`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-karma-text-muted">{step.desc}</p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className={`mx-4 h-px flex-1 ${currentStep > step.id ? "bg-karma-accent/40" : "bg-karma-border"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="glass-card p-8">
        {currentStep === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Asset Configuration</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-karma-text-muted mb-1.5">Asset Name</label>
                <input
                  type="text"
                  placeholder="e.g. Ethereum"
                  value={config.assetName}
                  onChange={(e) => setConfig({ ...config, assetName: e.target.value })}
                  className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm text-karma-text placeholder-karma-text-muted/40 outline-none focus:border-karma-accent/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-karma-text-muted mb-1.5">Symbol</label>
                <input
                  type="text"
                  placeholder="e.g. ETH/USD"
                  value={config.assetSymbol}
                  onChange={(e) => setConfig({ ...config, assetSymbol: e.target.value })}
                  className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm text-karma-text placeholder-karma-text-muted/40 outline-none focus:border-karma-accent/50"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-karma-text-muted mb-1.5">Description</label>
              <textarea
                placeholder="Describe your prediction pool..."
                rows={3}
                value={config.description}
                onChange={(e) => setConfig({ ...config, description: e.target.value })}
                className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm text-karma-text placeholder-karma-text-muted/40 outline-none focus:border-karma-accent/50 resize-none"
              />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Oracle Parameters</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-karma-text-muted mb-1.5">
                  Epoch Duration (seconds)
                </label>
                <input
                  type="number"
                  value={config.epochDuration}
                  onChange={(e) => setConfig({ ...config, epochDuration: e.target.value })}
                  className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm text-karma-text outline-none focus:border-karma-accent/50"
                />
                <p className="text-xs text-karma-text-muted mt-1">300s = 5 minutes per epoch</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-karma-text-muted mb-1.5">
                  Submission Threshold
                </label>
                <input
                  type="number"
                  value={config.submissionThreshold}
                  onChange={(e) => setConfig({ ...config, submissionThreshold: e.target.value })}
                  className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm text-karma-text outline-none focus:border-karma-accent/50"
                />
                <p className="text-xs text-karma-text-muted mt-1">Switches from bounded avg to weighted median</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-karma-text-muted mb-1.5">
                  Accuracy Threshold (%)
                </label>
                <input
                  type="text"
                  value={config.accuracyThreshold}
                  onChange={(e) => setConfig({ ...config, accuracyThreshold: e.target.value })}
                  className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm text-karma-text outline-none focus:border-karma-accent/50"
                />
                <p className="text-xs text-karma-text-muted mt-1">Deviation beyond this = slashed</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-karma-text-muted mb-1.5">
                  Snapshot Delay (blocks)
                </label>
                <input
                  type="number"
                  value={config.snapshotDelay}
                  onChange={(e) => setConfig({ ...config, snapshotDelay: e.target.value })}
                  className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm text-karma-text outline-none focus:border-karma-accent/50"
                />
                <p className="text-xs text-karma-text-muted mt-1">Flash loan protection lookback</p>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Pool Parameters</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-karma-text-muted mb-1.5">
                  Fee Rate (%)
                </label>
                <input
                  type="text"
                  value={config.feeRate}
                  onChange={(e) => setConfig({ ...config, feeRate: e.target.value })}
                  className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm text-karma-text outline-none focus:border-karma-accent/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-karma-text-muted mb-1.5">
                  Minimum Stake (ETH)
                </label>
                <input
                  type="text"
                  value={config.minStake}
                  onChange={(e) => setConfig({ ...config, minStake: e.target.value })}
                  className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm text-karma-text outline-none focus:border-karma-accent/50"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-karma-text-muted mb-1.5">
                  Initial Liquidity (ETH)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1.0"
                  value={config.initialLiquidity}
                  onChange={(e) => setConfig({ ...config, initialLiquidity: e.target.value })}
                  className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 text-sm text-karma-text placeholder-karma-text-muted/40 outline-none focus:border-karma-accent/50"
                />
                <p className="text-xs text-karma-text-muted mt-1">Split equally between bull and bear vaults</p>
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Review & Deploy</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Asset", value: config.assetName || "ETH" },
                { label: "Symbol", value: config.assetSymbol || "ETH/USD" },
                { label: "Epoch Duration", value: `${config.epochDuration}s` },
                { label: "Submission Threshold", value: config.submissionThreshold },
                { label: "Accuracy Threshold", value: `${config.accuracyThreshold}%` },
                { label: "Snapshot Delay", value: `${config.snapshotDelay} blocks` },
                { label: "Fee Rate", value: `${config.feeRate}%` },
                { label: "Min Stake", value: `${config.minStake} ETH` },
              ].map((item) => (
                <div key={item.label} className="glass-surface p-3 flex justify-between items-center">
                  <span className="text-sm text-karma-text-muted">{item.label}</span>
                  <span className="text-sm font-bold text-karma-text">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="glass-surface p-4 border-karma-accent/20">
              <p className="text-sm text-karma-text-muted mb-2">Deploying will create:</p>
              <ul className="space-y-1 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-karma-accent" />
                  <span className="font-mono text-karma-accent-light">KarmaOracle.sol</span> — Epoch-based consensus oracle
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-karma-bull" />
                  <span className="font-mono text-karma-bull">KarmaBullToken.sol</span> — ERC20Votes bullCoin
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-karma-bear" />
                  <span className="font-mono text-karma-bear-light">KarmaBearToken.sol</span> — ERC20Votes bearCoin
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-karma-gold" />
                  <span className="font-mono text-karma-gold">KarmaPool.sol</span> — Dual-vault prediction pool
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="mt-8 flex justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            className={`btn-secondary ${currentStep === 1 ? "invisible" : ""}`}
          >
            ← Back
          </button>
          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
              className="btn-primary"
            >
              Next Step →
            </button>
          ) : (
            <button className="btn-primary px-10">
              Connect Wallet to Deploy
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
