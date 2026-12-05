/**
 * Emergency Guidance Page (Server Component)
 *
 * Displays step-by-step first-aid instructions for a specific emergency.
 * 
 * OFFLINE-FIRST: This page uses generateStaticParams to pre-render all
 * known emergency scenarios at build time, ensuring they work offline.
 */

import { notFound } from "next/navigation";
import EmergencyGuidanceClient from "./EmergencyGuidanceClient";
import { emergencyData } from "@/data/emergencies";

// Prevent runtime SSR for unknown slugs — only pre-rendered routes are valid
export const dynamicParams = false;
export const dynamic = "force-static";

interface EmergencyGuidancePageProps {
  params: Promise<{
    type: string;
  }>;
}

/**
 * Generate static params for all known emergency scenarios
 * This ensures Next.js pre-renders these pages at build time
 * making them available offline without needing to visit them first
 */
export async function generateStaticParams() {
  // Use keys from emergencyData to ensure all scenarios are pre-rendered
  return Object.keys(emergencyData).map((type) => ({
    type: type,
  }));
}

export default async function EmergencyGuidancePage({ params }: EmergencyGuidancePageProps) {
  const { type } = await params;
  if (!(type in emergencyData)) {
    notFound();
  }

  return <EmergencyGuidanceClient type={type} />;
}

