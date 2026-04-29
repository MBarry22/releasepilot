import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ReleasePilotProvider } from "@/components/releasepilot/ReleasePilotProvider";
import { SiteHeader } from "@/components/releasepilot/SiteHeader";
import { buildRootMetadata } from "@/lib/siteMetadata";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = buildRootMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070a0f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden">
        <ReleasePilotProvider>
          <SiteHeader />
          <main className="mx-auto min-w-0 w-full max-w-7xl flex-1 px-4 py-6 sm:px-5 sm:py-8 md:px-6 md:py-10">
            {children}
          </main>
          <footer className="border-t border-rp-border bg-rp-bg-subtle/80 py-6 text-center text-[11px] leading-relaxed text-rp-muted sm:py-8">
            <p>ReleasePilot — portfolio demo · synthetic data · deterministic</p>
            <p className="mt-1">simulator · no live infrastructure deployments</p>
          </footer>
        </ReleasePilotProvider>
      </body>
    </html>
  );
}
