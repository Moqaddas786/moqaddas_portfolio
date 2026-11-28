import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { personalInfo } from "@/data/personal";
import { buildMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/utils";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { BackgroundGrid } from "@/components/effects/BackgroundGrid";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080d" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("ak-theme");
    if (saved === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const siteUrl = getSiteUrl();

  const personStructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    jobTitle: "Computer Science & Engineering | Software Development",
    url: siteUrl,
    email: personalInfo.email,
    sameAs: ["https://github.com/Moqaddas786"],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Galgotias University",
    },
    knowsAbout: [
      "C Programming",
      "Python",
      "Computational Thinking",
      "Software Development",
      "Machine Learning",
      "Generative AI",
      "Cybersecurity",
      "Cloud Computing",
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script id="ak-theme-init">{themeInitScript}</script>
        <script type="application/ld+json">
          {JSON.stringify(personStructuredData)}
        </script>
      </head>
      <body id="top" className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <BackgroundGrid />
        <CustomCursor />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
