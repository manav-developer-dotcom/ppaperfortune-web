"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import AmbientBackground from "@/components/AmbientBackground";
import Reveal from "@/components/Reveal";
import { BRAND_0205 } from "@/data/0205-data";

/** ─────────────────────────────────────────────────────────────────
 *  0205 Café — Cinematic Hero Section
 *  Phase 2 deliverable.
 *
 *  Design language: dark-luxury, architectural restraint.
 *  Brand values consumed from BRAND_0205 — no hardcoded duplication.
 *
 *  Image path:  public/images/0205/hero.jpg  (place approved photo here)
 *  Fallback:    public/images/0205/hero-placeholder.svg
 * ─────────────────────────────────────────────────────────────────*/

const HERO_IMAGE = "/images/0205/hero.jpg";
const HERO_FALLBACK = "/images/0205/hero-placeholder.svg";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  /* When the user prefers reduced motion we pass delay=0 and
     direction="none" to Reveal so it fades without translating. */
  const reveal = (delay: number, direction: "up" | "left" | "none" = "up") => ({
    delay: shouldReduceMotion ? 0 : delay,
    direction: shouldReduceMotion ? ("none" as const) : direction,
    duration: shouldReduceMotion ? 0.3 : 0.9,
  });

  return (
    <AmbientBackground className="min-h-screen" showGrain>
      {/* ── Layout grid ───────────────────────────────────────────── */}
      <div className="relative grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* ── Left column: Editorial content ────────────────────── */}
        <div className="flex flex-col justify-between px-6 pb-16 pt-32 sm:px-10 lg:px-16 lg:pt-40 xl:px-24">
          {/* Brand mark */}
          <Reveal {...reveal(0.1, "up")} className="mb-auto">
            <div className="mb-16 flex items-center gap-4 lg:mb-0">
              <span
                className="font-display text-xs font-light uppercase tracking-[0.35em]"
                style={{ color: BRAND_0205.palette.terracotta }}
              >
                {BRAND_0205.name}
              </span>
              <div
                className="h-px flex-1 max-w-[40px]"
                style={{ backgroundColor: BRAND_0205.palette.terracotta, opacity: 0.4 }}
                aria-hidden="true"
              />
              <span
                className="font-body text-[10px] uppercase tracking-[0.25em]"
                style={{ color: BRAND_0205.palette.sage, opacity: 0.7 }}
              >
                {BRAND_0205.descriptor}
              </span>
            </div>
          </Reveal>

          {/* ── Core editorial text ───────────────────────────────── */}
          <div className="flex flex-col gap-8 lg:mt-auto lg:pb-6">
            {/* Pre-headline accent */}
            <Reveal {...reveal(0.2, "up")}>
              <div className="flex items-center gap-3">
                <div
                  className="h-px w-10"
                  style={{ backgroundColor: BRAND_0205.palette.sage, opacity: 0.5 }}
                  aria-hidden="true"
                />
                <span
                  className="font-body text-[10px] uppercase tracking-[0.3em]"
                  style={{ color: BRAND_0205.palette.sage }}
                >
                  Café &amp; Architectural Roastery
                </span>
              </div>
            </Reveal>

            {/* Primary headline */}
            <Reveal {...reveal(0.35, "up")}>
              <h1
                className="font-display text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
                style={{ color: BRAND_0205.palette.ivory }}
              >
                Where{" "}
                <em
                  className="not-italic"
                  style={{ color: BRAND_0205.palette.terracotta }}
                >
                  Craft
                </em>
                <br />
                Meets{" "}
                <em className="font-light italic" style={{ color: BRAND_0205.palette.ivory }}>
                  Silence
                </em>
                .
              </h1>
            </Reveal>

            {/* Supporting copy */}
            <Reveal {...reveal(0.5, "up")}>
              <p
                className="font-body max-w-[38ch] text-base font-light leading-relaxed sm:text-lg"
                style={{ color: BRAND_0205.palette.sage }}
              >
                {BRAND_0205.manifesto[0]}
              </p>
            </Reveal>

            {/* CTA row */}
            <Reveal {...reveal(0.65, "up")}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                {/* Primary CTA */}
                <a
                  href="#concept"
                  className="group inline-flex items-center gap-3 border px-7 py-3.5 text-sm uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{
                    borderColor: BRAND_0205.palette.terracotta,
                    color: BRAND_0205.palette.ivory,
                    backgroundColor: "transparent",
                    // ring color handled inline:
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                      BRAND_0205.palette.terracotta;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "transparent";
                  }}
                  aria-label="Experience the 0205 concept"
                >
                  <span>Experience the Space</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M1 7h12M8 2l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

                {/* Secondary CTA */}
                <a
                  href="#story"
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] underline-offset-4 transition-opacity duration-300 hover:opacity-70 focus-visible:outline-none focus-visible:underline"
                  style={{ color: BRAND_0205.palette.sage }}
                  aria-label="Discover the 0205 story"
                >
                  Discover Our Story
                </a>
              </div>
            </Reveal>
          </div>

          {/* ── Bottom left: Scroll indicator ─────────────────────── */}
          <Reveal {...reveal(0.9, "up")} className="mt-12 hidden lg:block">
            <div className="flex items-center gap-3" aria-hidden="true">
              <div
                className="h-10 w-px"
                style={{ backgroundColor: BRAND_0205.palette.terracotta, opacity: 0.35 }}
              />
              <span
                className="font-body text-[9px] uppercase tracking-[0.35em]"
                style={{ color: BRAND_0205.palette.sage, opacity: 0.6 }}
              >
                Scroll to Explore
              </span>
            </div>
          </Reveal>
        </div>

        {/* ── Right column: Cinematic image ─────────────────────── */}
        <Reveal
          {...reveal(0.25, "left")}
          className="relative hidden overflow-hidden lg:flex"
        >
          {/* Image with elegant reveal overlay */}
          <div className="relative h-full w-full">
            <Image
              src={HERO_IMAGE}
              alt="0205 Café interior — an architectural sanctuary of restrained luxury"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
              style={{ opacity: 0.82 }}
              onError={(e) => {
                /* Gracefully fall back to SVG placeholder if hero.jpg is absent */
                const img = e.currentTarget as HTMLImageElement;
                if (img.src !== window.location.origin + HERO_FALLBACK) {
                  img.src = HERO_FALLBACK;
                }
              }}
            />

            {/* Atmospheric gradient overlay — bleeds image into bg */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, #0F1110 0%, transparent 18%), " +
                  "linear-gradient(to top, #0F1110 0%, transparent 25%)",
              }}
              aria-hidden="true"
            />

            {/* Subtle terracotta vignette at bottom-right corner */}
            <div
              className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 opacity-25 blur-[80px]"
              style={{
                background: `radial-gradient(circle at bottom right, ${BRAND_0205.palette.terracotta}, transparent 70%)`,
              }}
              aria-hidden="true"
            />
          </div>

          {/* Floating pillar caption */}
          <Reveal
            {...reveal(0.75, "up")}
            className="absolute bottom-10 right-8 text-right"
          >
            <p
              className="font-body text-[9px] uppercase tracking-[0.3em]"
              style={{ color: BRAND_0205.palette.sage, opacity: 0.55 }}
            >
              {BRAND_0205.pillars[0].subtitle}
            </p>
          </Reveal>
        </Reveal>

        {/* ── Mobile full-width image (below fold) ──────────────── */}
        <div className="relative h-[55vw] min-h-[280px] overflow-hidden lg:hidden">
          <Image
            src={HERO_IMAGE}
            alt="0205 Café interior"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
            style={{ opacity: 0.78 }}
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement;
              if (img.src !== window.location.origin + HERO_FALLBACK) {
                img.src = HERO_FALLBACK;
              }
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, #0F1110 0%, transparent 20%, transparent 70%, #0F1110 100%)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* ── Thin full-width rule at section bottom ─────────────── */}
      <div
        className="pointer-events-none h-px w-full"
        style={{ backgroundColor: BRAND_0205.palette.terracotta, opacity: 0.12 }}
        aria-hidden="true"
      />
    </AmbientBackground>
  );
}

