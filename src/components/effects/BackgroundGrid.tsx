export function BackgroundGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle drifting architectural grid */}
      <div className="bg-cyber-grid animate-grid-drift absolute -inset-12 opacity-90" />

      {/* Top electric violet & neon cyan ambient washes */}
      <div className="absolute -top-40 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/14 blur-[110px]" />
      <div className="absolute top-1/4 right-0 h-80 w-80 rounded-full bg-cyan-500/12 blur-[110px]" />

      {/* Vignette fade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, transparent 0%, var(--bg-canvas) 82%)",
        }}
      />

      {/* Subtle noise grain */}
      <div className="bg-noise-overlay absolute inset-0" />
    </div>
  );
}
