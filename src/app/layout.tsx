import type { Metadata, Viewport } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ClientProviders } from "@/components/ClientProviders";
import { ServiceWorkerMonitor } from "@/components/ServiceWorkerMonitor";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";
import {
  Navbar,
  PWAUpdateNotification,
  EmergencyAssistance,
  InstallBanner,
  OfflineIndicator
} from "@/components/ui";

/**
 * Orbitron - Used for headings and emergency labels
 * Futuristic, bold, easily readable in panic situations
 */
const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  preload: true,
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
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://first-aid-help.app'),
  title: {
    default: "First Aid Help | Offline Emergency Assistance",
    template: "%s | First Aid Help"
  },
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
    "emergency contacts",
    "medical emergency",
    "offline first aid",
    "emergency guidance",
  ],
  authors: [{ name: "First Aid Help Team" }],
  creator: "First Aid Help Team",
  publisher: "First Aid Help",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "First Aid Help",
    startupImage: [
      {
        url: "/icons/apple-touch-icon.png",
        media: "(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3)",
      },
    ],
  },
  formatDetection: {
    telephone: true,
    email: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://first-aid-help.app',
    title: 'First Aid Help - Offline Emergency Assistance',
    description: 'Life-saving first-aid guidance that works offline. Get step-by-step instructions for medical emergencies.',
    siteName: 'First Aid Help',
    images: [
      {
        url: '/icons/icon.svg',
        width: 512,
        height: 512,
        alt: 'First Aid Help Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'First Aid Help - Offline Emergency Assistance',
    description: 'Life-saving first-aid guidance that works offline.',
    images: ['/icons/icon.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'health',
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
  colorScheme: 'dark light',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/ambulance.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-192.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-192.png" />
        <link rel="shortcut icon" href="/ambulance.svg" />
        <link rel="canonical" href="https://first-aid-help.app" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="application-name" content="First Aid Help" />
        <meta name="apple-mobile-web-app-title" content="First Aid Help" />
        <meta name="msapplication-TileColor" content="#dc2626" />
        <meta name="msapplication-tap-highlight" content="no" />
        {/* Security Headers */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        {/* Fonts are loaded at build time via next/font/google — no preconnect needed */}
      </head>
      <body
        className={`${orbitron.variable} ${rajdhani.variable} antialiased font-body bg-white dark:bg-slate-900`}
      >
        <ServiceWorkerRegistration />
        <ClientProviders>
          <ErrorBoundary>
            <Navbar />
            {children}
          </ErrorBoundary>
          <PWAUpdateNotification />
          <EmergencyAssistance />
          <InstallBanner />
          <OfflineIndicator showWhenOnline={false} />
          <ServiceWorkerMonitor />
        </ClientProviders>
      </body>
    </html>
  );
}
