// =============================================================================
// HERO BACKGROUND EFFECT COMPONENT (Static Molten Bloom)
// =============================================================================
// Renders a high-end static radial bloom gradient that is luminous and warm
// in the center, progressively darkening toward deep ember tones at the periphery.
//
// 100% static: No CPU/GPU animation cycles, crisp contrast, and tactile depth.
// =============================================================================

export function HeroBackgroundEffect() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* 1. Dynamic Radial Core Gradient (Reads active theme stops) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, var(--hero-glow-core) 0%, var(--hero-glow-mid) 30%, var(--hero-glow-deep) 65%, var(--hero-glow-edge) 100%)",
        }}
      />

      {/* 2. Soft Dynamic Hearth Bloom Highlight */}
      <div
        className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[750px] rounded-full blur-[110px]"
        style={{
          backgroundColor: "var(--hero-bloom-color)",
        }}
      />

      {/* 3. Technical Blueprint Micro-Grid Matrix (Crisp Engineering Depth) */}
      <div
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* 4. Peripheral Cinematic Vignette (Subtle edge depth to focus center content) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, var(--hero-vignette) 100%)",
        }}
      />

      {/* 5. Seamless Bottom Fade into Background */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent via-background/60 to-background" />
    </div>
  );
}
