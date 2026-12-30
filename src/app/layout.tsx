import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteSplashLoader } from "@/components/site-splash-loader";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Vexel UI — Animated Components & Generative Studio",
    template: "%s · Vexel UI",
  },
  description:
    "1,590 distinct GPU-composited animated UI components, full-bleed shaders, product suites, enterprise systems, everyday app flows, portfolio blocks, and large hand-drawn SVG doodles across 74 categories.",
  applicationName: "Vexel UI",
  openGraph: {
    title: "Vexel UI — Animated Components & Generative Studio",
    description:
      "1,590 distinct GPU-composited animated UI components, full-bleed shaders, product suites, enterprise systems, everyday app flows, portfolio blocks, and SVG doodles with live docs preview and copy-ready TSX/CSS.",
    siteName: "Vexel UI",
    type: "website",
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
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-signal/25 selection:text-foreground">
        <a href="#main-content" className="vx-skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <SiteSplashLoader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
