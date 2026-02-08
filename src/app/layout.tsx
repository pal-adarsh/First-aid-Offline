import type { Metadata, Viewport } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

/**
 * Orbitron - Used for headings and emergency labels
 * Futuristic, bold, easily readable in panic situations
 */
const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

/**
 * Rajdhani - Used for body text and buttons
 * Clean, modern, readable at all sizes
 */
const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin", "devanagari"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "First Aid Help | Offline Emergency Assistance",
  description:
    "Offline-first first-aid assistance for emergencies. Step-by-step guidance for snake bites, burns, heatstroke, fractures, choking, heart attacks, drowning, and electric shocks. Works without internet.",
  keywords: [
    "first aid",
    "emergency",
    "offline",
    "PWA",
    "snake bite",
    "burns",
    "heatstroke",
    "fractures",
    "choking",
    "heart attack",
    "drowning",
    "electric shock",
  ],
  authors: [{ name: "First Aid Help Team" }],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "First Aid Help",
  },
  formatDetection: {
    telephone: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/favicon-16x16.png" />
      </head>
      <body
        className={`${orbitron.variable} ${rajdhani.variable} antialiased font-body bg-white dark:bg-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
