import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { pageMetadata, SITE } from "./lib/metadata";
import "./globals.css";

// One engineered family for everything: Plex Sans for headings and text,
// Plex Mono only where text is raw input (RFQ lines as they arrive).
// Self-hosted (app/fonts, SIL OFL, see OFL.txt) so production builds never
// depend on downloading from Google Fonts, which failed several Vercel builds.
const plex = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-plex",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  ...pageMetadata({
    title: "NordNeuron | Freight tender software for forwarders",
    description:
      "One platform for freight forwarders to take every tender from the customer's file to the award: intake, pricing desks, contracts, rates and analytics.",
    path: "/",
  }),
  // Each page sets its own canonical; a default here would point every page at the home page.
  alternates: undefined,
  icons: { icon: "/nordneuron-favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plex.variable} ${plexMono.variable}`}>

      <head>

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MF276Y5NRC"
          strategy="afterInteractive"
        />

        {/* Analytics Config */}
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];

            function gtag(){
              dataLayer.push(arguments);
            }

            gtag('js', new Date());

            gtag('config', 'G-MF276Y5NRC');
          `}
        </Script>

      </head>

      <body>
        {children}
      </body>

    </html>
  );
}