import Link from "next/link";

const footerLinks = {
  Protocol: [
    { label: "Explore Pools", href: "/explore" },
    { label: "Create Pool", href: "/create" },
    { label: "Oracle Dashboard", href: "/oracle" },
    { label: "Trade", href: "/trade" },
  ],
  Resources: [
    { label: "Documentation", href: "https://docs.stability.nexus/" },
    { label: "GSoC 2026 Proposal", href: "https://github.com/AOSSIE-Org/Info/blob/main/GSoC-Ideas/2026/Karma.md" },
    { label: "Research Paper", href: "https://eprint.iacr.org/2025/1372" },
    { label: "GitHub", href: "https://github.com/StabilityNexus" },
  ],
  Community: [
    { label: "Discord", href: "https://discord.gg/xnmAPS7zqB" },
    { label: "Telegram", href: "https://t.me/StabilityNexus" },
    { label: "Twitter / X", href: "https://x.com/StabilityNexus" },
    { label: "LinkedIn", href: "https://linkedin.com/company/stability-nexus" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-karma-border/50 bg-karma-bg/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-karma-accent/20 border border-karma-accent/30">
                <span className="text-lg font-black text-karma-accent-light">K</span>
              </div>
              <span className="text-lg font-bold">Karma Protocol</span>
            </div>
            <p className="text-sm leading-relaxed text-karma-text-muted">
              A decentralized prediction market with self-oracle consensus. 
              Built for GSoC 2026 under AOSSIE &amp; Stability Nexus.
            </p>
            <div className="flex items-center gap-2">
              <span className="badge-live">
                <span className="h-1.5 w-1.5 rounded-full bg-karma-bull" />
                In Development
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-karma-text-muted">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-karma-text-muted transition-colors hover:text-karma-text"
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-karma-border/50 pt-8 text-center">
          <p className="text-sm text-karma-text-muted">
            © {new Date().getFullYear()} The Stable Order & AOSSIE. Built with ♥ for GSoC 2026.
          </p>
        </div>
      </div>
    </footer>
  );
}
