/**
 * Emergency Data - Complete First-Aid Information (Phase 2)
 * 
 * Phase 2 Scenarios:
 * Primary: Snake Bite, Burns, Heatstroke, Fractures, Bleeding
 * Secondary: Fainting, Fatigue, Dehydration
 */

import { EmergencyData, EmergencyCategory } from '@/types';
import {
  Bug,
  Flame,
  Sun,
  Bone,
  Droplets,
  AlertCircle,
  Battery,
  GlassWater,
  LucideIcon,
} from 'lucide-react';

export const emergencyData: Record<EmergencyCategory, EmergencyData> = {
  'snake-bite': {
    id: 'snake-bite',
    title: 'Snake Bite',
    description: 'Immediate care for snake bites to prevent venom spread',
    icon: '🐍',
    severity: 'critical',
    color: '#7C3AED',
    steps: [
      { id: 1, title: 'Stay Calm', description: 'Keep the victim calm and still. Panic increases heart rate and spreads venom faster.', icon: '😌', audioText: 'Step 1: Keep the victim calm and still. Panic spreads venom faster.' },
      { id: 2, title: 'Call Emergency Services', description: 'Call 112 or local emergency number immediately.', icon: '📞', audioText: 'Step 2: Call 112 immediately. Tell them it is a snake bite.' },
      { id: 3, title: 'Immobilize the Limb', description: 'Keep bitten area below heart level. Do not move the limb.', icon: '🦵', audioText: 'Step 3: Keep the bitten area below heart level. Immobilize the limb.' },
      { id: 4, title: 'Remove Jewelry', description: 'Remove rings, watches before swelling starts.', icon: '💍', audioText: 'Step 4: Remove any jewelry near the bite before swelling begins.' },
      { id: 5, title: 'Clean the Wound', description: 'Gently clean with water. Do not scrub.', icon: '💧', audioText: 'Step 5: Gently clean the wound with water. Do not scrub.' },
      { id: 6, title: 'Monitor Vital Signs', description: 'Watch breathing and consciousness while waiting for help.', icon: '❤️', duration: 120, audioText: 'Step 6: Monitor breathing and consciousness until help arrives.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Keep the victim calm and still', icon: '✓' },
      { type: 'do', text: 'Call emergency services immediately', icon: '✓' },
      { type: 'do', text: 'Keep bite area below heart level', icon: '✓' },
      { type: 'do', text: 'Remove tight clothing and jewelry', icon: '✓' },
      { type: 'dont', text: 'Do NOT cut the wound', icon: '✗' },
      { type: 'dont', text: 'Do NOT suck out the venom', icon: '✗' },
      { type: 'dont', text: 'Do NOT apply ice or tourniquet', icon: '✗' },
      { type: 'dont', text: 'Do NOT give alcohol', icon: '✗' },
    ],
    kitItems: [
      { name: 'Clean Water', icon: '💧', required: true, alternatives: ['Bottled water'] },
      { name: 'Clean Cloth', icon: '🧻', required: true, alternatives: ['Cotton cloth', 'Towel'] },
      { name: 'Splint', icon: '🦴', required: false, alternatives: ['Wooden stick', 'Rolled newspaper'] },
    ],
    quickTip: 'Most snake bites are non-venomous. Stay calm and get medical help.',
  },

  'burns': {
    id: 'burns',
    title: 'Burns',
    description: 'First-aid for fire burns, hot liquid burns, and chemical burns',
    icon: '🔥',
    severity: 'high',
    color: '#EA580C',
    steps: [
      { id: 1, title: 'Stop the Burning', description: 'Remove from heat source. Stop, drop, roll if on fire.', icon: '🛑', audioText: 'Step 1: Remove from the heat source immediately.' },
      { id: 2, title: 'Cool the Burn', description: 'Run cool water for 10-20 minutes. Not ice.', icon: '🚿', duration: 600, audioText: 'Step 2: Cool the burn with running water for 10 to 20 minutes.' },
      { id: 3, title: 'Remove Clothing', description: 'Remove clothing near burn unless stuck to skin.', icon: '👕', audioText: 'Step 3: Remove clothing near the burn. Do not pull stuck items.' },
      { id: 4, title: 'Cover the Burn', description: 'Cover with cling film or clean non-fluffy cloth.', icon: '🩹', audioText: 'Step 4: Cover with cling film or clean cloth. No butter or toothpaste.' },
      { id: 5, title: 'Prevent Shock', description: 'Keep warm with a blanket. Elevate burned limbs.', icon: '🛏️', audioText: 'Step 5: Keep the person warm to prevent shock.' },
      { id: 6, title: 'Seek Medical Help', description: 'Get help for large burns or burns on face/hands.', icon: '🏥', audioText: 'Step 6: Seek medical help for serious burns.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Cool with running water', icon: '✓' },
      { type: 'do', text: 'Cover with clean material', icon: '✓' },
      { type: 'do', text: 'Remove jewelry', icon: '✓' },
      { type: 'dont', text: 'Do NOT use ice', icon: '✗' },
      { type: 'dont', text: 'Do NOT apply butter or oil', icon: '✗' },
      { type: 'dont', text: 'Do NOT burst blisters', icon: '✗' },
    ],
    kitItems: [
      { name: 'Clean Water', icon: '💧', required: true, alternatives: ['Tap water'] },
      { name: 'Cling Film', icon: '📦', required: true, alternatives: ['Clean plastic bag'] },
      { name: 'Bandage', icon: '🩹', required: false, alternatives: ['Clean cloth'] },
    ],
    quickTip: 'Cool the burn immediately. The faster you cool it, the less damage occurs.',
  },

  'heatstroke': {
    id: 'heatstroke',
    title: 'Heatstroke',
    description: 'Emergency treatment for heat exhaustion and heatstroke',
    icon: '☀️',
    severity: 'critical',
    color: '#DC2626',
    steps: [
      { id: 1, title: 'Recognize Symptoms', description: 'Hot/dry skin, confusion, rapid heartbeat, headache.', icon: '🔍', audioText: 'Step 1: Look for hot dry skin, confusion, rapid heartbeat.' },
      { id: 2, title: 'Move to Cool Area', description: 'Move to shade or air-conditioned area.', icon: '🏠', audioText: 'Step 2: Move the person to a cool, shaded area.' },
      { id: 3, title: 'Call 112', description: 'Heatstroke is a medical emergency.', icon: '📞', audioText: 'Step 3: Call 112 immediately. Heatstroke is life-threatening.' },
      { id: 4, title: 'Remove Clothing', description: 'Remove excess clothing.', icon: '👕', audioText: 'Step 4: Remove excess clothing to help cool down.' },
      { id: 5, title: 'Cool Rapidly', description: 'Apply ice to neck, armpits, groin. Fan continuously.', icon: '❄️', audioText: 'Step 5: Apply ice to neck, armpits, and groin. Fan the person.' },
      { id: 6, title: 'Hydrate if Conscious', description: 'Small sips of cool water if alert.', icon: '💧', audioText: 'Step 6: Give small sips of water if conscious. No fluids if unconscious.' },
      { id: 7, title: 'Monitor Continuously', description: 'Watch for seizures or breathing problems.', icon: '👁️', duration: 60, audioText: 'Step 7: Monitor continuously until help arrives.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Move to cool area immediately', icon: '✓' },
      { type: 'do', text: 'Apply ice to key areas', icon: '✓' },
      { type: 'do', text: 'Fan continuously', icon: '✓' },
      { type: 'dont', text: 'Do NOT give fluids if unconscious', icon: '✗' },
      { type: 'dont', text: 'Do NOT use alcohol rubs', icon: '✗' },
      { type: 'dont', text: 'Do NOT delay calling 112', icon: '✗' },
    ],
    kitItems: [
      { name: 'Water', icon: '💧', required: true, alternatives: ['Any water'] },
      { name: 'Ice Packs', icon: '🧊', required: true, alternatives: ['Frozen items in cloth'] },
      { name: 'Fan', icon: '🌀', required: false, alternatives: ['Newspaper'] },
    ],
    quickTip: 'Heatstroke can be fatal. Cool the person rapidly and call 112.',
  },

  'fractures': {
    id: 'fractures',
    title: 'Fractures & Sprains',
    description: 'Immobilization and care for broken bones and sprains',
    icon: '🦴',
    severity: 'high',
    color: '#0891B2',
    steps: [
      { id: 1, title: 'Stop Movement', description: 'Keep injured area completely still.', icon: '🛑', audioText: 'Step 1: Tell the person not to move. Keep the area still.' },
      { id: 2, title: 'Call for Help', description: 'Call 112 for severe injuries.', icon: '📞', audioText: 'Step 2: Call 112 for severe injuries or visible bone.' },
      { id: 3, title: 'Immobilize', description: 'Support in position found. Do not straighten.', icon: '🦵', audioText: 'Step 3: Support the limb in the position found. Do not straighten.' },
      { id: 4, title: 'Apply Splint', description: 'Use splint or rolled newspaper to prevent movement.', icon: '📏', audioText: 'Step 4: Apply a splint to prevent movement.' },
      { id: 5, title: 'Apply Ice', description: 'Ice wrapped in cloth for 15-20 minutes.', icon: '🧊', duration: 1200, audioText: 'Step 5: Apply ice wrapped in cloth for 15 to 20 minutes.' },
      { id: 6, title: 'Elevate', description: 'Elevate limb above heart if safe.', icon: '⬆️', audioText: 'Step 6: Elevate the injured limb above heart level if safe.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Keep injured area still', icon: '✓' },
      { type: 'do', text: 'Support in position found', icon: '✓' },
      { type: 'do', text: 'Apply ice wrapped in cloth', icon: '✓' },
      { type: 'dont', text: 'Do NOT straighten the limb', icon: '✗' },
      { type: 'dont', text: 'Do NOT apply ice directly', icon: '✗' },
      { type: 'dont', text: 'Do NOT massage the area', icon: '✗' },
    ],
    kitItems: [
      { name: 'Splint', icon: '📏', required: true, alternatives: ['Rolled newspaper', 'Cardboard'] },
      { name: 'Bandage', icon: '🩹', required: true, alternatives: ['Cloth strips'] },
      { name: 'Ice Pack', icon: '🧊', required: false, alternatives: ['Frozen vegetables'] },
    ],
    quickTip: 'R.I.C.E: Rest, Ice, Compression, Elevation.',
  },

  'bleeding': {
    id: 'bleeding',
    title: 'Severe Bleeding',
    description: 'Controlling bleeding from cuts and wounds',
    icon: '🩸',
    severity: 'critical',
    color: '#B91C1C',
    steps: [
      { id: 1, title: 'Ensure Safety', description: 'Wear gloves if available.', icon: '🧤', audioText: 'Step 1: Put on gloves to protect yourself.' },
      { id: 2, title: 'Apply Direct Pressure', description: 'Press firmly with clean cloth. Do not lift.', icon: '✋', audioText: 'Step 2: Apply firm, direct pressure. Do not lift to check.' },
      { id: 3, title: 'Call 112', description: 'For severe bleeding, call emergency services.', icon: '📞', audioText: 'Step 3: Call 112 while maintaining pressure.' },
      { id: 4, title: 'Elevate the Wound', description: 'Raise wounded area above heart level.', icon: '⬆️', audioText: 'Step 4: Elevate the wound above heart level.' },
      { id: 5, title: 'Add More Bandages', description: 'Add on top if blood soaks through.', icon: '🩹', audioText: 'Step 5: Add more bandages on top if needed. Do not remove first.' },
      { id: 6, title: 'Monitor for Shock', description: 'Watch for pale skin, rapid breathing.', icon: '👁️', audioText: 'Step 6: Monitor for signs of shock. Keep person warm.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Apply firm direct pressure', icon: '✓' },
      { type: 'do', text: 'Use clean material', icon: '✓' },
      { type: 'do', text: 'Elevate if possible', icon: '✓' },
      { type: 'dont', text: 'Do NOT remove first bandage', icon: '✗' },
      { type: 'dont', text: 'Do NOT use tourniquet unless trained', icon: '✗' },
      { type: 'dont', text: 'Do NOT probe the wound', icon: '✗' },
    ],
    kitItems: [
      { name: 'Sterile Bandages', icon: '🩹', required: true, alternatives: ['Clean cloth'] },
      { name: 'Gloves', icon: '🧤', required: true, alternatives: ['Plastic bags'] },
      { name: 'Gauze Pads', icon: '📦', required: false, alternatives: ['Clean cotton'] },
    ],
    quickTip: 'Pressure stops bleeding. Press firmly and continuously.',
  },

  'fainting': {
    id: 'fainting',
    title: 'Fainting',
    description: 'Safe positioning and care when someone faints',
    icon: '😵',
    severity: 'medium',
    color: '#6366F1',
    steps: [
      { id: 1, title: 'Lower Safely', description: 'Help them to the ground safely.', icon: '🤲', audioText: 'Step 1: Lower the person to the ground safely.' },
      { id: 2, title: 'Position on Back', description: 'Lay on back on flat surface.', icon: '🛏️', audioText: 'Step 2: Lay the person on their back.' },
      { id: 3, title: 'Elevate Legs', description: 'Raise legs about 12 inches.', icon: '🦵', audioText: 'Step 3: Raise legs about 12 inches to help blood flow to brain.' },
      { id: 4, title: 'Loosen Clothing', description: 'Loosen belts, collars.', icon: '👕', audioText: 'Step 4: Loosen any tight clothing.' },
      { id: 5, title: 'Check Breathing', description: 'Look, listen, feel for breath.', icon: '💨', audioText: 'Step 5: Check if the person is breathing.' },
      { id: 6, title: 'Wait for Recovery', description: 'Should wake within 1 minute. If not, call 112.', icon: '⏱️', duration: 60, audioText: 'Step 6: Person should wake within 1 minute. Call 112 if not.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Lower safely to ground', icon: '✓' },
      { type: 'do', text: 'Lay on back', icon: '✓' },
      { type: 'do', text: 'Elevate legs', icon: '✓' },
      { type: 'dont', text: 'Do NOT slap or shake', icon: '✗' },
      { type: 'dont', text: 'Do NOT pour water on face', icon: '✗' },
      { type: 'dont', text: 'Do NOT let them get up quickly', icon: '✗' },
    ],
    kitItems: [
      { name: 'Cushion', icon: '🛏️', required: false, alternatives: ['Folded jacket'] },
      { name: 'Cool Water', icon: '💧', required: false, alternatives: ['Cool damp cloth'] },
    ],
    quickTip: 'Elevating legs helps blood flow back to the brain.',
  },

  'fatigue': {
    id: 'fatigue',
    title: 'Fatigue & Exhaustion',
    description: 'Recovery steps for physical exhaustion',
    icon: '😰',
    severity: 'low',
    color: '#84CC16',
    steps: [
      { id: 1, title: 'Stop Activity', description: 'Stop all physical activity immediately.', icon: '🛑', audioText: 'Step 1: Stop all physical activity and rest.' },
      { id: 2, title: 'Rest in Cool Area', description: 'Move to shade. Avoid sun.', icon: '🏠', audioText: 'Step 2: Move to a cool, shaded area.' },
      { id: 3, title: 'Hydrate', description: 'Drink water in small sips.', icon: '💧', audioText: 'Step 3: Drink water or electrolyte drinks in small sips.' },
      { id: 4, title: 'Cool Down', description: 'Cool cloth on forehead, neck, wrists.', icon: '❄️', audioText: 'Step 4: Apply cool cloth to forehead, neck, and wrists.' },
      { id: 5, title: 'Rest 15-30 Minutes', description: 'Allow body to recover.', icon: '⏱️', duration: 900, audioText: 'Step 5: Rest for at least 15 to 30 minutes.' },
      { id: 6, title: 'Watch for Warning Signs', description: 'Seek help for chest pain or difficulty breathing.', icon: '⚠️', audioText: 'Step 6: Seek help if you have chest pain or breathing difficulty.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Stop and rest immediately', icon: '✓' },
      { type: 'do', text: 'Move to cool area', icon: '✓' },
      { type: 'do', text: 'Hydrate slowly', icon: '✓' },
      { type: 'dont', text: 'Do NOT ignore warning signs', icon: '✗' },
      { type: 'dont', text: 'Do NOT resume activity quickly', icon: '✗' },
      { type: 'dont', text: 'Do NOT drink alcohol', icon: '✗' },
    ],
    kitItems: [
      { name: 'Water', icon: '💧', required: true, alternatives: ['Any water'] },
      { name: 'Electrolyte Drink', icon: '🥤', required: false, alternatives: ['ORS', 'Coconut water'] },
      { name: 'Cool Cloth', icon: '🧊', required: false, alternatives: ['Wet towel'] },
    ],
    quickTip: 'Listen to your body. Seek help if symptoms are severe.',
  },

  'dehydration': {
    id: 'dehydration',
    title: 'Dehydration',
    description: 'Signs, symptoms, and rehydration guidance',
    icon: '💧',
    severity: 'medium',
    color: '#0EA5E9',
    steps: [
      { id: 1, title: 'Recognize Symptoms', description: 'Thirst, dry mouth, dark urine, dizziness.', icon: '🔍', audioText: 'Step 1: Look for thirst, dry mouth, dark urine, dizziness.' },
      { id: 2, title: 'Move to Cool Area', description: 'Get out of sun into cool environment.', icon: '🏠', audioText: 'Step 2: Move to a cool, shaded area.' },
      { id: 3, title: 'Start Rehydration', description: 'Small sips of water or ORS every few minutes.', icon: '💧', audioText: 'Step 3: Give small sips of water or ORS every few minutes.' },
      { id: 4, title: 'Continue Fluids', description: 'Keep drinking slowly over 2-4 hours.', icon: '🥤', duration: 7200, audioText: 'Step 4: Continue drinking slowly for 2 to 4 hours.' },
      { id: 5, title: 'Rest', description: 'Avoid physical activity.', icon: '🛏️', audioText: 'Step 5: Rest and avoid physical activity.' },
      { id: 6, title: 'Seek Help if Severe', description: 'Call for help if confused or no urination for 8+ hours.', icon: '🏥', audioText: 'Step 6: Seek help if symptoms are severe.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Drink small frequent sips', icon: '✓' },
      { type: 'do', text: 'Use ORS or electrolytes', icon: '✓' },
      { type: 'do', text: 'Rest in cool environment', icon: '✓' },
      { type: 'dont', text: 'Do NOT drink alcohol', icon: '✗' },
      { type: 'dont', text: 'Do NOT drink caffeine', icon: '✗' },
      { type: 'dont', text: 'Do NOT ignore severe symptoms', icon: '✗' },
    ],
    kitItems: [
      { name: 'Water', icon: '💧', required: true, alternatives: ['Safe drinking water'] },
      { name: 'ORS Packets', icon: '📦', required: true, alternatives: ['1L water + 6 tsp sugar + ½ tsp salt'] },
      { name: 'Electrolyte Drink', icon: '🥤', required: false, alternatives: ['Coconut water'] },
    ],
    quickTip: 'ORS is the best treatment for dehydration.',
  },
};

export function getEmergencyCategories(): EmergencyData[] {
  return Object.values(emergencyData);
}

export function getEmergencyById(id: EmergencyCategory): EmergencyData | undefined {
  return emergencyData[id];
}

export const emergencyNumbers = {
  general: '112',
  police: '100',
  ambulance: '102',
  fire: '101',
  women: '1091',
  child: '1098',
};

export const emergencies = emergencyData;

const emergencyIcons: Record<EmergencyCategory, LucideIcon> = {
  'snake-bite': Bug,
  'burns': Flame,
  'heatstroke': Sun,
  'fractures': Bone,
  'bleeding': Droplets,
  'fainting': AlertCircle,
  'fatigue': Battery,
  'dehydration': GlassWater,
};

export function getEmergencyIcon(category: EmergencyCategory): LucideIcon {
  return emergencyIcons[category] || AlertCircle;
}
