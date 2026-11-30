import type { Metadata } from "next";
import Hero from "@/components/0205/Hero";

/**
 * Temporary 0205 preview route — Phase 2.
 * Displays the Hero section in isolation so it can be inspected
 * without touching the existing ATELIER homepage at "/".
 *
 * This route will be extended in later phases as new 0205 sections
 * are built. It does not replace src/app/page.tsx.
 */
export const metadata: Metadata = {
  title: "0205 Café — Preview",
  description: "Development preview of the 0205 Café & Architectural Roastery website.",
  robots: { index: false, follow: false },
};

export default function Preview0205Page() {
  return (
    <main>
      <Hero />
    </main>
  );
}

