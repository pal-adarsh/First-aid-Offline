/**
 * Landing Page
 *
 * Animated landing page for the First Aid Help PWA.
 * Sections:
 * 1. Hero - Main headline and CTAs
 * 2. Why Offline - Benefits of offline-first approach
 * 3. Features - Core features overview
 * 4. Emergency CTA - High-contrast call-to-action
 * 5. Trust - Medical disclaimer and trust indicators
 */

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeroSection,
  WhyOfflineSection,
  FeaturesSection,
  EmergencyCTASection,
  TrustSection,
  Footer,
} from "@/components/landing";
import { DisclaimerModal, OfflineIndicator, PWAUpdateNotification } from "@/components/ui";
import { useLanguage, useOffline } from "@/hooks";
import { storageService } from "@/lib/storage";
import { analytics } from "@/lib/analytics";
import { 
  generateWebAppSchema, 
  generateMedicalWebPageSchema, 
  generateOrganizationSchema,
  generateFAQSchema 
} from "@/lib/structured-data";
import { SupportedLanguage, LanguageOption } from "@/types";

// Language options for selector
const languageOptions: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", flag: "🇮🇳" },
];

export default function Home() {
  const { language, setLanguage, t } = useLanguage();
  const isOffline = useOffline();
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Check if disclaimer has been seen
  useEffect(() => {
    const hasSeenDisclaimer = storageService.hasSeenDisclaimer();
    if (!hasSeenDisclaimer) {
      // Small delay for better UX
      const timer = setTimeout(() => setShowDisclaimer(true), 1000);
      return () => clearTimeout(timer);
    }
    setIsLoaded(true);
    
    // Track page view
    analytics.trackPageView('landing');
  }, []);

  // Handle disclaimer acceptance
  const handleDisclaimerAccept = () => {
    storageService.markDisclaimerSeen();
    setShowDisclaimer(false);
    setIsLoaded(true);
  };

  // Handle language change
  const handleLanguageChange = (lang: SupportedLanguage) => {
    setLanguage(lang);
    analytics.trackFeatureUse('language_change', { language: lang });
  };

  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebAppSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateMedicalWebPageSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOrganizationSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema()) }}
      />

      {/* Offline indicator */}
      <AnimatePresence>
        {isOffline && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-0 left-0 right-0 z-50"
          >
            <OfflineIndicator />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Hero Section */}
        <HeroSection t={t} />

        {/* Why Offline Section */}
        <WhyOfflineSection t={t} />

        {/* Features Section */}
        <FeaturesSection t={t} />

        {/* Emergency CTA Section */}
        <EmergencyCTASection t={t} />

        {/* Trust & Disclaimer Section */}
        <TrustSection t={t} />

        {/* Footer */}
        <Footer
          currentLanguage={language}
          languageOptions={languageOptions}
          onLanguageChange={handleLanguageChange}
        />
      </motion.main>

      {/* Disclaimer Modal */}
      <DisclaimerModal
        isOpen={showDisclaimer}
        onAccept={handleDisclaimerAccept}
      />
      
      {/* PWA Update Notification */}
      <PWAUpdateNotification />
    </>
  );
}
