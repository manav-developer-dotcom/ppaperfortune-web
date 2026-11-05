import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATELIER | Café, Roastery & Culinary Salon",
  description: "An international luxury editorial café, roastery and culinary salon. Pure craft, quiet elegance, and restrained perfection.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#FDFBF7] text-[#141413] selection:bg-[#2A2724] selection:text-[#F7F4EE]">
        {children}
      </body>
    </html>
  );
}

