"use client";

export function HeroOrbit() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      {/* Outer ring */}
      <div className="orbit-ring absolute h-[700px] w-[700px] rounded-full border border-karma-border/20 sm:h-[800px] sm:w-[800px]">
        <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-karma-accent/40 shadow-lg shadow-karma-accent/20" />
        <div className="absolute bottom-10 right-10 h-3 w-3 rounded-full bg-karma-bull/40 shadow-lg shadow-karma-bull/20" />
      </div>

      {/* Middle ring */}
      <div className="orbit-ring-reverse absolute h-[500px] w-[500px] rounded-full border border-karma-border/15 sm:h-[580px] sm:w-[580px]">
        <div className="absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-karma-bear/40 shadow-lg shadow-karma-bear/20" />
        <div className="absolute right-8 top-8 h-2.5 w-2.5 rounded-full bg-karma-accent-light/30" />
      </div>

      {/* Inner ring */}
      <div className="orbit-ring absolute h-[300px] w-[300px] rounded-full border border-karma-border/10 sm:h-[360px] sm:w-[360px]">
        <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-karma-gold/40" />
      </div>

      {/* Center glow */}
      <div className="absolute h-32 w-32 rounded-full bg-karma-accent/5 blur-3xl" />
    </div>
  );
}
