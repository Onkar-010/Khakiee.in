import type { Metadata, Viewport } from "next";
import { Anton, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { AudioProvider } from "@/components/AudioContext";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://khakiee.in"),
  title: {
    default: "KHAKIEE — Music Producer, Beatmaker & Mixing/Mastering Engineer",
    template: "%s | KHAKIEE",
  },
  description:
    "Official portfolio of KHAKIEE (Khakiee Funk) — music producer, beatmaker, composer, mixing and mastering engineer rooted in the Pune and Marathi underground hip-hop scene.",
  keywords: [
    "KHAKIEE",
    "Khakiee Funk",
    "Marathi Hip-Hop Producer",
    "Pune Underground Hip-Hop",
    "Desi Hip-Hop Beatmaker",
    "Boom-Bap Producer India",
    "Mixing and Mastering Engineer",
    "SAMBATA Producer",
    "Indian Popping Breakbeats",
  ],
  authors: [{ name: "KHAKIEE" }],
  creator: "KHAKIEE",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://khakiee.in",
    siteName: "KHAKIEE — Official Portfolio",
    title: "KHAKIEE — The Sound Behind The Underground",
    description:
      "Marathi Hip-Hop. Boom-Bap. Raw Frequencies. Explore the production catalogue, collaborations, Khakiee Funk instrumentals, and studio services of KHAKIEE.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KHAKIEE — The Sound Behind The Underground",
    description:
      "Official portfolio of KHAKIEE (Khakiee Funk) — Marathi Hip-Hop, Boom-Bap, Breakbeats, Mixing & Mastering.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#0D0D0D] text-[#F2F0EA] antialiased selection:bg-[#C3B091] selection:text-[#0D0D0D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:border focus:border-[#C3B091] focus:bg-[#0D0D0D] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#C3B091]"
        >
          SKIP TO CONTENT
        </a>
        <AudioProvider>
          {/* Subtle analog film grain overlay */}
          <div
            aria-hidden="true"
            className="film-grain pointer-events-none fixed inset-0 z-[60] opacity-70 mix-blend-overlay"
          />
          {children}
        </AudioProvider>
      </body>
    </html>
  );
}
