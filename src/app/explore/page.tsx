"use client";

import { useState } from "react";
import Link from "next/link";

const mockPools = [
  {
    id: "0x1a2b3c",
    name: "ETH / USD",
    asset: "Ethereum",
    status: "live",
    bullReserve: 145200,
    bearReserve: 132800,
    tvl: 278000,
    oracleOps: 24,
    epochsSettled: 1847,
    currentPrice: 3842.5,
    change24h: 2.34,
  },
  {
    id: "0x4d5e6f",
    name: "BTC / USD",
    asset: "Bitcoin",
    status: "live",
    bullReserve: 520000,
    bearReserve: 480000,
    tvl: 1000000,
    oracleOps: 38,
    epochsSettled: 2103,
    currentPrice: 97250.0,
    change24h: -0.87,
  },
  {
    id: "0x7g8h9i",
    name: "SOL / USD",
    asset: "Solana",
    status: "live",
    bullReserve: 89500,
    bearReserve: 110200,
    tvl: 199700,
    oracleOps: 19,
    epochsSettled: 956,
    currentPrice: 186.75,
    change24h: 5.12,
  },
  {
    id: "0xaabbcc",
    name: "LINK / USD",
    asset: "Chainlink",
    status: "settling",
    bullReserve: 34200,
    bearReserve: 28900,
    tvl: 63100,
    oracleOps: 12,
    epochsSettled: 423,
    currentPrice: 18.92,
    change24h: -1.23,
  },
  {
    id: "0xddeeff",
    name: "AVAX / USD",
    asset: "Avalanche",
    status: "live",
    bullReserve: 56700,
    bearReserve: 61300,
    tvl: 118000,
    oracleOps: 15,
    epochsSettled: 678,
    currentPrice: 42.15,
    change24h: 1.56,
  },
  {
    id: "0x112233",
    name: "MATIC / USD",
    asset: "Polygon",
    status: "live",
    bullReserve: 22300,
    bearReserve: 19800,
    tvl: 42100,
    oracleOps: 9,
    epochsSettled: 312,
    currentPrice: 0.89,
    change24h: 3.78,
  },
];

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const filtered = mockPools.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.asset.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Explore <span className="gradient-text">Pools</span>
        </h1>
        <p className="mt-2 text-karma-text-muted">
          Discover prediction pools powered by decentralized oracle consensus.
        </p>
      </div>

      {/* Search & filters */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search pools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-karma-border bg-karma-surface px-4 py-3 pl-11 text-sm text-karma-text placeholder-karma-text-muted outline-none transition-all focus:border-karma-accent/50 focus:ring-1 focus:ring-karma-accent/20"
          />
          <svg
            className="absolute left-3.5 top-3.5 h-4 w-4 text-karma-text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        <div className="flex gap-2">
          <button className="badge-live">All Live</button>
          <button className="badge bg-karma-surface text-karma-text-muted border border-karma-border">
            Top TVL
          </button>
        </div>
      </div>

      {/* Pool Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((pool) => {
          const bullPct = Math.round(
            (pool.bullReserve / (pool.bullReserve + pool.bearReserve)) * 100
          );
          return (
            <Link key={pool.id} href="/trade" className="glass-card-hover group p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-karma-accent/10 text-lg font-bold text-karma-accent-light">
                    {pool.asset[0]}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-karma-text">{pool.name}</h3>
                    <p className="text-xs text-karma-text-muted">{pool.asset}</p>
                  </div>
                </div>
                <span
                  className={
                    pool.status === "live" ? "badge-live" : "badge-settling"
                  }
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      pool.status === "live" ? "bg-karma-bull" : "bg-karma-gold"
                    }`}
                  />
                  {pool.status}
                </span>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="text-2xl font-bold text-karma-text">
                  ${pool.currentPrice.toLocaleString()}
                </div>
                <span
                  className={`text-sm font-semibold ${
                    pool.change24h >= 0 ? "text-karma-bull" : "text-karma-bear"
                  }`}
                >
                  {pool.change24h >= 0 ? "+" : ""}
                  {pool.change24h}%
                </span>
              </div>

              {/* Bull/Bear ratio bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-karma-text-muted mb-1.5">
                  <span className="text-karma-bull font-medium">Bull {bullPct}%</span>
                  <span className="text-karma-bear font-medium">Bear {100 - bullPct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-karma-bear/20">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-karma-bull to-karma-bull-light transition-all duration-500"
                    style={{ width: `${bullPct}%` }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 border-t border-karma-border/50 pt-4">
                <div>
                  <p className="text-xs text-karma-text-muted">TVL</p>
                  <p className="text-sm font-bold text-karma-text">
                    ${(pool.tvl / 1000).toFixed(0)}K
                  </p>
                </div>
                <div>
                  <p className="text-xs text-karma-text-muted">Operators</p>
                  <p className="text-sm font-bold text-karma-text">{pool.oracleOps}</p>
                </div>
                <div>
                  <p className="text-xs text-karma-text-muted">Epochs</p>
                  <p className="text-sm font-bold text-karma-text">
                    {pool.epochsSettled.toLocaleString()}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
