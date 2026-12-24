import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE } from "@/lib/pages";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Select VFX Studio",
  applicationName: "Select VFX Studio",
  icons: { icon: "/img/select-logo.png" },
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Select VFX Studio",
  url: SITE,
  logo: `${SITE}/img/select-logo.png`,
  description: "Chennai post-production and VFX studio for feature films and series.",
  founder: {
    "@type": "Person",
    name: "Charles Jeyakumar",
    sameAs: ["https://www.imdb.com/name/nm16017239/"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style>{`html.lenis { scroll-behavior: auto !important; }`}</style>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@500..900&family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@1&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
