import { ReactNode } from "react";

interface AmbientBackgroundProps {
  children?: ReactNode;
  className?: string;
  showGrain?: boolean;
}

/**
 * AmbientBackground
 * 0205 Dark-Luxury atmospheric container.
 * Features deep charcoal-black background (#0F1110), subtle radial gradients
 * in Terracotta (#C87D55) and Sage (#8A9A86), and a tactile micro-grain texture.
 */
export default function AmbientBackground({
  children,
  className = "",
  showGrain = true,
}: AmbientBackgroundProps) {
  return (
    <div
      className={`relative overflow-hidden bg-[#0F1110] text-[#FAF9F6] ${className}`}
    >
      {/* Radial Atmospheric Lighting: Terracotta (Warmth) */}
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-[560px] w-[560px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(200, 125, 85, 0.4) 0%, rgba(200, 125, 85, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Radial Atmospheric Lighting: Sage (Mineral Tranquility) */}
      <div
        className="pointer-events-none absolute top-1/3 -right-28 h-[640px] w-[640px] rounded-full opacity-25 blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(138, 154, 134, 0.35) 0%, rgba(138, 154, 134, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Radial Atmospheric Lighting: Deep Horizon Terracotta */}
      <div
        className="pointer-events-none absolute -bottom-36 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-25 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(200, 125, 85, 0.3) 0%, rgba(15, 17, 16, 0) 75%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle Micro-Grain Texture Overlay */}
      {showGrain && (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.038] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
          }}
          aria-hidden="true"
        />
      )}

      {/* Content Layer */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

