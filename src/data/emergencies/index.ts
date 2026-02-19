import { EmergencyData, EmergencyCategory } from '@/types';
import { emergencyData as englishData } from './english';
import { emergencyData as hindiData } from './hindi';
import { emergencyData as marathiData } from './marathi';
import { SupportedLanguage } from '@/types';
import {
  Bug,
  Flame,
  Sun,
  Bone,
  Droplets,
  AlertCircle,
  Battery,
  GlassWater,
  HeartPulse,
  Wind,
  Zap,
  Waves,
  Brain,
  Activity,
  LucideIcon,
} from 'lucide-react';

/**
 * Get emergency data based on language
 */
export function getEmergencyData(language: SupportedLanguage): Record<EmergencyCategory, EmergencyData> {
  switch (language) {
    case 'hi':
      return hindiData;
    case 'mr':
      return marathiData;
    case 'en':
    default:
      return englishData;
  }
}

/**
 * Emergency icon mapping
 */
const emergencyIcons: Record<string, LucideIcon> = {
  'snake-bite': Bug,
  'burns': Flame,
  'heatstroke': Sun,
  'fractures': Bone,
  'bleeding': Droplets,
  'fainting': AlertCircle,
  'fatigue': Battery,
  'dehydration': GlassWater,
  'heart-attack': HeartPulse,
  'choking': Wind,
  'electric-shock': Zap,
  'drowning': Waves,
  'stroke': Brain,
  'seizures': Activity,
};

/**
 * Get the Lucide icon for an emergency category
 */
export function getEmergencyIcon(category: string): LucideIcon {
  return emergencyIcons[category] || AlertCircle;
}

export const emergencyData: Record<EmergencyCategory, EmergencyData> = englishData;
export const emergencies = englishData;

export const emergencyNumbers = {
  general: '112',
  police: '100',
  ambulance: '102',
  fire: '101',
  women: '1091',
  child: '1098',
};

export { englishData, hindiData, marathiData };
