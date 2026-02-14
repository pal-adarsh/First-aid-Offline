/**
 * Emergency Guidance Page (Server Component)
 *
 * Displays step-by-step first-aid instructions for a specific emergency.
 * 
 * OFFLINE-FIRST: This page uses generateStaticParams to pre-render all
 * known emergency scenarios at build time, ensuring they work offline.
 */

import { EmergencyCategory } from "@/types";
import EmergencyGuidanceClient from "./EmergencyGuidanceClient";

// Prevent runtime SSR for unknown slugs — only pre-rendered routes are valid
export const dynamicParams = false;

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
  // List all emergency scenarios that should be pre-rendered
  const emergencyTypes: EmergencyCategory[] = [
    'snake-bite',
    'burns',
    'heatstroke',
    'fractures',
    'bleeding',
    'heart-attack',
    'choking',
    'stroke',
    'electric-shock',
    'drowning',
    'seizures',
    'fainting',
    'fatigue',
    'dehydration',
  ];

  return emergencyTypes.map((type) => ({
    type: type,
  }));
}

export default async function EmergencyGuidancePage({ params }: EmergencyGuidancePageProps) {
  const { type } = await params;

  return <EmergencyGuidanceClient type={type} />;
}

