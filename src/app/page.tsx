"use client";

import Link from "next/link";
import { HeroOrbit } from "@/components/HeroOrbit";
import { StatsBar } from "@/components/StatsBar";
import { FeatureCards } from "@/components/FeatureCards";
import { HowItWorks } from "@/components/HowItWorks";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { TechStack } from "@/components/TechStack";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-20 pt-16 sm:pt-24">
        {/* Background orbit animation */}
        <HeroOrbit />

        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-karma-accent/20 bg-karma-accent/10 px-4 py-1.5 text-sm font-medium text-karma-accent-light animate-fade-in">
            <span className="h-2 w-2 rounded-full bg-karma-accent animate-pulse" />
            GSoC 2026 · AOSSIE × Stability Nexus
          </div>

          {/* Main heading */}
          <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-7xl animate-slide-up">
            <span className="gradient-text">Karma Protocol</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-xl font-medium text-karma-text sm:text-2xl animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Predict. Stake. Oracle.
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-karma-text-muted animate-slide-up sm:text-lg" style={{ animationDelay: "0.2s" }}>
            A decentralized perpetual prediction market with
            <span className="text-karma-accent-light font-medium"> self-oracle consensus</span>.
            Token holders submit prices weighted by their
            <span className="text-karma-bull font-medium"> neutrality</span>
            , eliminating dependency on external oracles.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Link href="/explore" className="btn-primary text-base px-8 py-3.5">
              Explore Pools
            </Link>
            <Link href="/oracle" className="btn-secondary text-base px-8 py-3.5">
              Oracle Dashboard →
            </Link>
          </div>

          {/* Protocol lineage */}
          <div className="mt-16 animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <p className="text-xs font-semibold uppercase tracking-widest text-karma-text-muted mb-6">
              Built on the shoulders of
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
              {[
                { name: "Fate Protocol", desc: "Prediction Markets", color: "text-karma-accent-light" },
                { name: "Orb Oracle", desc: "Decentralized Oracle", color: "text-karma-bull" },
                { name: "Gluon", desc: "Two-Token Weighting", color: "text-karma-bear-light" },
              ].map((proto, i) => (
                <div key={proto.name} className="flex items-center gap-3">
                  {i > 0 && (
                    <span className="hidden text-karma-border sm:block text-2xl">+</span>
                  )}
                  <div className="text-left">
                    <div className={`text-sm font-bold ${proto.color}`}>{proto.name}</div>
                    <div className="text-xs text-karma-text-muted">{proto.desc}</div>
                  </div>
                </div>
              ))}
              <span className="hidden text-karma-border sm:block text-2xl">=</span>
              <div className="text-left">
                <div className="text-sm font-bold gradient-text">Karma Protocol</div>
                <div className="text-xs text-karma-text-muted">Self-Oracle Prediction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <StatsBar />

      {/* Features */}
      <FeatureCards />

      {/* How It Works */}
      <HowItWorks />

      {/* Architecture */}
      <ArchitectureDiagram />

      {/* Tech Stack */}
      <TechStack />

      {/* CTA Section */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="glass-card p-12 sm:p-16">
            <div className="absolute inset-0 bg-karma-glow opacity-50" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold sm:text-4xl">
                Ready to explore <span className="gradient-text">Karma</span>?
              </h2>
              <p className="mt-4 text-karma-text-muted">
                Dive into the decentralized oracle-powered prediction market of the future.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/explore" className="btn-primary text-base px-8 py-3.5">
                  Launch App
                </Link>
                <a
                  href="https://github.com/AOSSIE-Org/Info/blob/main/GSoC-Ideas/2026/Karma.md"
                  target="_blank"
                  className="btn-secondary text-base px-8 py-3.5"
                >
                  Read the Proposal →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
