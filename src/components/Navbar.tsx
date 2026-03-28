"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/trade", label: "Trade" },
  { href: "/oracle", label: "Oracle" },
  { href: "/create", label: "Create Pool" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-karma-border/50 bg-karma-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-karma-accent/20 border border-karma-accent/30">
            <span className="text-lg font-black text-karma-accent-light">K</span>
            <div className="absolute -inset-0.5 rounded-xl bg-karma-accent/10 blur-sm" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            <span className="text-karma-text">Karma</span>
            <span className="text-karma-text-muted"> Protocol</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                pathname === link.href
                  ? "bg-karma-accent/15 text-karma-accent-light"
                  : "text-karma-text-muted hover:bg-karma-surface hover:text-karma-text"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Connect Wallet Button */}
        <div className="hidden md:block">
          <button className="btn-primary text-sm">Connect Wallet</button>
        </div>

        {/* Mobile Menu */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-karma-border text-karma-text-muted md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {mobileOpen ? (
              <path d="M5 5l10 10M15 5L5 15" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="border-t border-karma-border bg-karma-bg/95 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col p-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                  pathname === link.href
                    ? "bg-karma-accent/15 text-karma-accent-light"
                    : "text-karma-text-muted hover:bg-karma-surface"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button className="btn-primary mt-2 text-sm w-full">
              Connect Wallet
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
