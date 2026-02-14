/**
 * Learn Page
 *
 * Comprehensive first-aid education for all emergency scenarios.
 * Features:
 * - Detailed step-by-step guides for 8 emergency types
 * - Visual indicators and icons
 * - Mobile-first, responsive design
 * - Offline-accessible educational content
 * - Interactive tabs for easy navigation
 */

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  AlertTriangle,
  Heart,
  Flame,
  Sun,
  Bone,
  Zap,
  Wind,
  Droplets,
  Shield,
  CheckCircle,
  XCircle,
  Info,
  Clock,
  Phone,
  Search,
  ArrowRight,
  ChevronRight,
  LifeBuoy,
  Brain,
  Activity,
} from 'lucide-react';
import { Button } from '@/components/ui';
import { useLanguage, useOffline } from '@/hooks';
import { clsx } from 'clsx';

interface ScenarioContent {
  id: string;
  title: string;
  icon: React.ElementType;
  color: string;
  gradient: string;
  emoji: string;
  description: string;
  symptoms: string[];
  doSteps: string[];
  dontSteps: string[];
  whenToCallEmergency: string[];
  additionalTips: string[];
  quickTip?: string;
}

const scenarios: ScenarioContent[] = [
  {
    id: 'snake-bite',
    title: 'Snake Bite',
    icon: AlertTriangle,
    color: 'from-amber-500 to-orange-600',
    gradient: 'from-amber-500/20 to-orange-600/20',
    emoji: '🐍',
    description: 'Snake bites can be life-threatening. Quick, calm action is essential to prevent venom spread and get proper medical treatment.',
    quickTip: 'Keep the bitten area still and below the heart. Call 108 immediately.',
    symptoms: [
      'Puncture marks on the skin (one or two)',
      'Redness and swelling around the bite',
      'Severe pain at the bite site',
      'Nausea, vomiting, or dizziness',
      'Difficulty breathing or shortness of breath',
      'Blurred vision or drooping eyelids',
      'Numbness or tingling in face or limbs',
      'Rapid pulse or irregular heartbeat',
      'Excessive sweating or salivation',
      'Muscle twitching or weakness',
      'Metallic taste in mouth',
      'Confusion or altered mental state',
    ],
    doSteps: [
      'Keep the victim calm and still - movement increases venom circulation',
      'Position the bitten area below heart level',
      'Remove tight clothing, jewelry, or watches before swelling starts',
      'Call emergency services (108/112) immediately - don\'t delay',
      'Note the snake\'s appearance if safe to do so (color, pattern, size)',
      'Take a photo from a safe distance if possible',
      'Wash the bite gently with soap and water if available',
      'Cover with a clean, dry dressing or cloth',
      'Mark the edge of swelling with a pen to track progression',
      'Keep the victim warm and comfortable',
      'Monitor breathing and consciousness continuously',
      'Reassure the victim - panic increases heart rate',
      'Record the time of the bite',
      'If possible, immobilize the bitten limb with a splint',
      'Stay with the victim until medical help arrives',
    ],
    dontSteps: [
      'DON\'T apply ice or tourniquets - restricts blood flow',
      'DON\'T cut the wound or attempt to suck out venom',
      'DON\'T give alcohol, caffeine, or medications',
      'DON\'T try to catch or kill the snake - risk of second bite',
      'DON\'T let the victim eat or drink anything',
      'DON\'T apply electric shocks - old myth, causes harm',
      'DON\'T wash the bite excessively (venom traces help identify snake)',
      'DON\'T elevate the bite above heart level',
      'DON\'T use traditional remedies or herbs',
      'DON\'T delay medical care to identify the snake',
    ],
    whenToCallEmergency: [
      'Any suspected venomous snake bite',
      'Difficulty breathing or swallowing',
      'Severe swelling or pain that worsens',
      'Changes in consciousness or confusion',
      'Signs of shock (pale skin, rapid pulse, cold sweat)',
      'Bite on face, neck, or torso',
      'Victim is a child, elderly, or pregnant',
      'Multiple bites or bites from large snake',
    ],
    additionalTips: [
      'Remember snake appearance: color, pattern, head shape, size',
      'Take a photo from safe distance if possible (6+ feet away)',
      'Time is critical - antivenom works best within 4 hours',
      'Even non-venomous bites need medical attention (infection risk)',
      'Keep emergency numbers saved in your phone',
      'Learn to identify common venomous snakes in your area',
      'Prevention: wear boots in snake-prone areas, use flashlight at night',
      'Most snake bites occur when trying to handle or kill the snake',
      'Recovery time varies: 24 hours to several weeks depending on severity',
      'Follow-up care essential: watch for infection, allergic reactions',
    ],
  },
  {
    id: 'burns',
    title: 'Burns',
    icon: Flame,
    color: 'from-red-500 to-rose-600',
    gradient: 'from-red-500/20 to-rose-600/20',
    emoji: '🔥',
    description: 'Burns require immediate cooling and proper care to minimize tissue damage and prevent infection.',
    quickTip: 'Cool under running water for at least 10 minutes. Do not use ice.',
    symptoms: [
      'Redness of the skin (1st degree)',
      'Blisters and severe pain (2nd degree)',
      'White, brown, or charred skin (3rd degree)',
      'Swelling around the burn',
      'Peeling skin',
      'Shock (in severe cases)',
      'Moist, weeping wounds (2nd degree)',
      'Dry, leathery skin (3rd degree)',
      'Numbness in severe burns (nerve damage)',
      'Difficulty breathing (if face/airway burned)',
      'Rapid pulse and low blood pressure',
      'Pale, clammy skin (shock symptoms)',
    ],
    doSteps: [
      'Remove the victim from heat source immediately',
      'Stop the burning process - remove hot clothing (if not stuck)',
      'Cool the burn with running water for 10-20 minutes',
      'Remove clothing and jewelry near burn (unless stuck to skin)',
      'Cover burn with clean, non-stick dressing or cling film',
      'Take over-the-counter pain reliever if needed (ibuprofen, acetaminophen)',
      'Keep the person warm with blanket (avoid burned area)',
      'Elevate burned area above heart level if possible',
      'For chemical burns: flush with water for 20+ minutes, remove contaminated clothing',
      'For electrical burns: ensure power source is off first',
      'Monitor for shock: pale skin, rapid pulse, shallow breathing',
      'Give small sips of water if conscious and not vomiting',
      'Do not leave victim alone',
      'Reassure and keep calm',
    ],
    dontSteps: [
      'DON\'T apply ice directly (causes more damage and frostbite)',
      'DON\'T use butter, oil, toothpaste, or home remedies',
      'DON\'T break blisters (infection risk)',
      'DON\'T remove stuck clothing - leave for medical professionals',
      'DON\'T use adhesive bandages on burns',
      'DON\'T apply creams or lotions to severe burns',
      'DON\'T use cotton balls or fluffy materials (fibers stick)',
      'DON\'T overcool - can cause hypothermia',
      'DON\'T give aspirin to children',
      'DON\'T touch the burn with dirty hands',
    ],
    whenToCallEmergency: [
      'Burns larger than 3 inches (7.5 cm) in diameter',
      'Burns on face, hands, feet, genitals, or over joints',
      'Third-degree burns (white/charred skin)',
      'Chemical or electrical burns',
      'Difficulty breathing or burns to airway',
      'Burns in children under 5 or elderly over 60',
      'Burns that encircle a limb or body part',
      'Signs of infection: increased pain, pus, fever, red streaks',
    ],
    additionalTips: [
      'First-degree burns heal in 3-6 days without scarring',
      'Second-degree burns need medical evaluation, heal in 2-3 weeks',
      'Third-degree burns always require hospital treatment',
      'Never pop blisters - they protect against infection',
      'Change dressings daily with clean hands',
      'Watch for infection signs: increased pain, pus, fever, red streaks',
      'Apply aloe vera gel for minor burns (after cooling)',
      'Sunburn is a first-degree burn - same treatment applies',
      'Scarring more likely with second and third-degree burns',
      'Prevention: use oven mitts, keep hot liquids away from edges, test bath water',
    ],
  },
  {
    id: 'heatstroke',
    title: 'Heatstroke',
    icon: Sun,
    color: 'from-orange-500 to-amber-600',
    gradient: 'from-orange-500/20 to-amber-600/20',
    emoji: '☀️',
    description: 'Heatstroke is a life-threatening emergency when body temperature rises above 104°F (40°C). Immediate cooling is critical.',
    quickTip: 'Move to shade, cool rapidly with water/ice packs, and call 108 immediately.',
    symptoms: [
      'Body temperature above 103°F (39.4°C)',
      'Hot, dry skin (sweating often stops)',
      'Rapid, strong pulse',
      'Severe headache or throbbing headache',
      'Dizziness and confusion',
      'Nausea and vomiting',
      'Loss of consciousness or fainting',
      'Seizures',
      'Muscle cramps or weakness',
      'Rapid, shallow breathing',
      'Disorientation or slurred speech',
      'Red, flushed skin',
    ],
    doSteps: [
      'Call emergency services (108/112) IMMEDIATELY - this is life-threatening',
      'Move person to cool, shaded area or air-conditioned room',
      'Remove excess clothing',
      'Cool rapidly using whatever method available:',
      '  - Apply ice packs to neck, armpits, groin (major arteries)',
      '  - Spray with cool water and fan vigorously',
      '  - Immerse in cool (not cold) water if possible',
      '  - Wet towels on skin and fan',
      'Give cool water to drink if conscious and able (small sips)',
      'Monitor temperature - stop cooling at 102°F (38.9°C) to prevent overcooling',
      'Place in recovery position if unconscious',
      'Monitor breathing and pulse continuously',
      'Be prepared to perform CPR if needed',
      'Do not leave victim alone',
    ],
    dontSteps: [
      'DON\'T give medications like aspirin or acetaminophen (ineffective for heatstroke)',
      'DON\'T give alcohol or caffeine - worsens dehydration',
      'DON\'T use ice-cold water (can cause shock or shivering)',
      'DON\'T give fluids to unconscious person - choking risk',
      'DON\'T leave victim alone - condition can worsen rapidly',
      'DON\'T assume they\'ll recover on their own',
      'DON\'T give salt tablets',
      'DON\'T delay calling emergency services',
      'DON\'T cool too rapidly (can cause hypothermia)',
    ],
    whenToCallEmergency: [
      'Any suspected heatstroke - always call immediately',
      'Temperature above 103°F (39.4°C)',
      'Confusion or altered mental state',
      'Loss of consciousness or unresponsiveness',
      'Seizures or convulsions',
      'Rapid breathing or heartbeat',
      'Victim stops sweating despite heat',
      'Symptoms don\'t improve with cooling after 15 minutes',
    ],
    additionalTips: [
      'Heatstroke can be fatal - every minute counts, cool first then transport',
      'Prevention: drink water before thirsty, avoid midday sun (10am-4pm), wear light-colored loose clothing',
      'High-risk groups: elderly, children, athletes, outdoor workers, overweight individuals',
      'Cool first, then transport to hospital - don\'t wait for ambulance to cool',
      'Watch for signs even after recovery - complications can occur hours later',
      'Acclimatization takes 1-2 weeks when moving to hot climate',
      'Heat index above 90°F increases risk significantly',
      'Certain medications increase risk: diuretics, antihistamines, beta-blockers',
      'Difference from heat exhaustion: heatstroke = hot/dry skin, heat exhaustion = cool/clammy',
      'Recovery can take several days to weeks - rest and gradual return to activity',
    ],
  },
  {
    id: 'fractures',
    title: 'Fractures',
    icon: Bone,
    color: 'from-blue-500 to-cyan-600',
    gradient: 'from-blue-500/20 to-cyan-600/20',
    emoji: '🦴',
    description: 'Broken bones require immobilization and medical care. Proper first aid prevents further injury.',
    quickTip: 'Immobilize the area, apply ice (wrapped), and avoid moving the victim.',
    symptoms: [
      'Severe pain at injury site',
      'Swelling and bruising',
      'Deformity or abnormal angle',
      'Inability to move the area',
      'Grinding or popping sound (crepitus)',
      'Bone visible through skin (open fracture)',
      'Numbness or tingling below injury',
      'Limited range of motion',
      'Tenderness when touched',
      'Visible bump or protrusion',
      'Limb appears shorter or rotated',
      'Severe pain that worsens with movement',
    ],
    doSteps: [
      'Call emergency services for serious fractures (108/112)',
      'Don\'t move the person unless in immediate danger',
      'Immobilize the injured area - support in position found',
      'Apply ice wrapped in cloth (20 minutes on, 20 off)',
      'Treat for shock: lay down, elevate legs (if no spinal injury), keep warm',
      'For open fractures: cover wound with sterile dressing, don\'t push bone back',
      'Apply splint if trained (improvise with cardboard, magazines, rolled newspaper)',
      'Splint above and below the fracture site',
      'Check circulation below injury (color, warmth, pulse) every 15 minutes',
      'For spinal injury: DO NOT MOVE, support head and neck, call 108 immediately',
      'Control bleeding if present with gentle pressure',
      'Remove jewelry before swelling occurs',
      'Keep victim calm and reassured',
      'Monitor for shock symptoms',
    ],
    dontSteps: [
      'DON\'T try to realign or straighten the bone - causes more damage',
      'DON\'T move the person if spinal injury suspected',
      'DON\'T apply ice directly to skin - use cloth barrier',
      'DON\'T give food or drink (may need surgery)',
      'DON\'T massage the injured area',
      'DON\'T test if bone is broken by moving it',
      'DON\'T remove impaled objects',
      'DON\'T apply tight bandages that cut off circulation',
      'DON\'T allow victim to walk on fractured leg',
    ],
    whenToCallEmergency: [
      'Suspected spine, neck, or skull fracture',
      'Open fracture (bone visible through skin)',
      'Severe bleeding that won\'t stop',
      'Limb is cold, blue, or numb (circulation cut off)',
      'Person is unconscious',
      'Multiple injuries or fractures',
      'Fracture involves large bones (femur, pelvis, spine)',
      'Severe pain not relieved by immobilization',
    ],
    additionalTips: [
      'R.I.C.E. for minor fractures: Rest, Ice, Compression, Elevation',
      'Splint above and below the fracture site for stability',
      'Watch for compartment syndrome: severe pain, swelling, numbness',
      'X-rays needed to confirm fracture and assess severity',
      'Healing time: 6-8 weeks for most bones, longer for weight-bearing bones',
      'Children\'s bones heal faster than adults',
      'Greenstick fractures (incomplete) common in children',
      'Stress fractures from repetitive activity may not show immediate symptoms',
      'Follow-up care: physical therapy may be needed',
      'Prevention: calcium/vitamin D, weight-bearing exercise, fall-proof home',
    ],
  },
  {
    id: 'heart-attack',
    title: 'Heart Attack',
    icon: Heart,
    color: 'from-red-500 to-pink-600',
    gradient: 'from-red-500/20 to-pink-600/20',
    emoji: '❤️',
    description: 'A heart attack is a medical emergency. Every minute matters - quick action saves lives and reduces heart damage.',
    quickTip: 'Call 108 immediately. Have them sit comfortably and give aspirin if not allergic.',
    symptoms: [
      'Chest pain or pressure (crushing, squeezing sensation)',
      'Pain radiating to arm, neck, jaw, or back',
      'Shortness of breath',
      'Cold sweat',
      'Nausea or vomiting',
      'Lightheadedness or dizziness',
      'Extreme fatigue',
      'Sense of impending doom',
    ],
    doSteps: [
      'Call emergency services (108/112) IMMEDIATELY - don\'t delay!',
      'Help person sit down in comfortable position (W-position)',
      'Loosen tight clothing around neck and chest',
      'Ask if they take heart medication (nitroglycerin)',
      'Give aspirin (300mg chewed) if not allergic',
      'Keep person calm and reassured',
      'Monitor breathing and consciousness',
      'Be ready to perform CPR if needed',
      'Note time symptoms started (important for treatment)',
    ],
    dontSteps: [
      'DON\'T drive to hospital yourself - wait for ambulance',
      'DON\'T give aspirin if allergic or bleeding disorder',
      'DON\'T leave the person alone',
      'DON\'T give food or water',
      'DON\'T delay calling emergency services',
      'DON\'T assume it\'s just indigestion',
    ],
    whenToCallEmergency: [
      'Any suspected heart attack symptoms',
      'Chest pain lasting more than 5 minutes',
      'Difficulty breathing',
      'Loss of consciousness',
      'Symptoms after physical exertion',
    ],
    additionalTips: [
      'Time = muscle: faster treatment saves heart tissue',
      'Women may have different symptoms (fatigue, nausea)',
      'Aspirin prevents clot growth - can save lives',
      'CPR steps: 30 compressions, 2 rescue breaths',
      'Risk factors: smoking, diabetes, high BP, family history',
      'After recovery: lifestyle changes, medication adherence',
    ],
  },
  {
    id: 'choking',
    title: 'Choking',
    icon: Wind,
    color: 'from-purple-500 to-indigo-600',
    gradient: 'from-purple-500/20 to-indigo-600/20',
    emoji: '🫁',
    description: 'Choking blocks the airway and stops breathing. Quick action with proper technique can save a life.',
    quickTip: 'Alternate 5 back blows and 5 abdominal thrusts (Heimlich maneuver).',
    symptoms: [
      'Inability to speak or cry',
      'Difficulty breathing or noisy breathing',
      'Weak or forceful coughing',
      'Hands clutching throat (universal choking sign)',
      'Bluish skin color (cyanosis)',
      'Loss of consciousness',
    ],
    doSteps: [
      'Ask "Are you choking?" - if they can\'t speak, act immediately',
      'FOR CONSCIOUS ADULT/CHILD (over 1 year):',
      '  1. Encourage coughing if they can',
      '  2. Give 5 back blows between shoulder blades',
      '  3. Give 5 abdominal thrusts (Heimlich maneuver):',
      '     - Stand behind person',
      '     - Make fist above navel, below ribs',
      '     - Grasp fist with other hand',
      '     - Give quick upward thrusts',
      '  4. Alternate back blows and abdominal thrusts',
      'FOR INFANTS (under 1 year):',
      '  - 5 back blows while supporting head',
      '  - 5 chest thrusts (like infant CPR)',
      'Continue until object expelled or person unconscious',
      'If unconscious: start CPR, call 112',
    ],
    dontSteps: [
      'DON\'T interfere if person can cough or speak',
      'DON\'T slap back if they can breathe',
      'DON\'T give water to choking person',
      'DON\'T do abdominal thrusts on infants',
      'DON\'T give blind finger sweeps',
      'DON\'T perform Heimlich on yourself against furniture',
    ],
    whenToCallEmergency: [
      'Person cannot breathe, speak, or cough',
      'Choking on sharp object or bone',
      'Person becomes unconscious',
      'Abdominal thrusts don\'t work after several attempts',
      'Breathing difficulty persists after object removed',
    ],
    additionalTips: [
      'Heimlich positioning: fist between navel and ribcage',
      'For pregnant/obese: use chest thrusts instead',
      'After successful Heimlich: see doctor (internal injury risk)',
      'Prevention: cut food small, chew thoroughly, supervise children',
      'Learn CPR - may be needed if person becomes unconscious',
    ],
  },
  {
    id: 'electric-shock',
    title: 'Electric Shock',
    icon: Zap,
    color: 'from-yellow-500 to-amber-600',
    gradient: 'from-yellow-500/20 to-amber-600/20',
    emoji: '⚡',
    description: 'Electrical injuries can cause cardiac arrest, burns, and internal damage. Safety first - never touch the victim until power is off.',
    quickTip: 'Turn off power first. Do not touch victim with bare hands if current is on.',
    symptoms: [
      'Burns at entry and exit points',
      'Muscle pain or contractions',
      'Numbness or tingling',
      'Difficulty breathing',
      'Seizures or loss of consciousness',
      'Irregular heartbeat',
      'Cardiac arrest',
    ],
    doSteps: [
      'FIRST: Turn off power source at breaker/fuse box',
      'If can\'t turn off: use non-conductive material to separate victim',
      '  - Dry wood, plastic, rubber, cardboard',
      '  - NEVER use metal or wet materials',
      'Call emergency services (108/112) immediately',
      'Check for breathing and pulse',
      'Start CPR if no pulse or breathing',
      'Treat burns with cool water (if breathing)',
      'Cover burns with sterile dressing',
      'Keep victim warm and lying down',
      'Monitor for shock symptoms',
    ],
    dontSteps: [
      'DON\'T touch victim until power is OFF',
      'DON\'T use metal objects to move victim',
      'DON\'T approach high-voltage wires (stay 20+ feet away)',
      'DON\'T move victim unless in immediate danger',
      'DON\'T apply ice to burns',
      'DON\'T assume victim is fine (internal damage may not show)',
    ],
    whenToCallEmergency: [
      'Any electric shock from high voltage',
      'Loss of consciousness',
      'Difficulty breathing',
      'Irregular heartbeat',
      'Severe burns',
      'Confusion or seizures',
      'Lightning strike',
    ],
    additionalTips: [
      'Electricity can cause cardiac arrest hours later - always seek medical care',
      'High voltage (power lines): stay 20+ feet away',
      'Low voltage (household): still dangerous, can cause arrhythmia',
      'Electric shock can throw person - check for fractures',
      'Internal injuries may not be visible - hospital evaluation essential',
      'Prevention: cover outlets, maintain electrical equipment, avoid water near electricity',
    ],
  },
  {
    id: 'drowning',
    title: 'Drowning',
    icon: Droplets,
    color: 'from-blue-500 to-teal-600',
    gradient: 'from-blue-500/20 to-teal-600/20',
    emoji: '🌊',
    description: 'Drowning is a leading cause of accidental death. Quick rescue and immediate CPR are critical for survival.',
    quickTip: 'Call 108. Perform CPR if not breathing, starting with 5 rescue breaths.',
    symptoms: [
      'Gasping for air or unable to breathe',
      'Blue or pale skin',
      'Cold skin',
      'Unconsciousness',
      'No pulse or breathing',
      'Foam around nose and mouth',
      'Coughing or vomiting water',
    ],
    doSteps: [
      'RESCUE FIRST (if safe):',
      '  - Reach with pole, rope, or clothing',
      '  - Throw flotation device',
      '  - Wade or swim (only if trained)',
      'Once on land/safe:',
      '  1. Call emergency services (108/112)',
      '  2. Check for breathing and pulse',
      '  3. If NOT breathing: start CPR immediately',
      '     - For drowning: give 5 rescue breaths first',
      '     - Then 30 compressions, 2 breaths',
      '  4. Continue CPR until help arrives or breathing resumes',
      '  5. Place in recovery position if breathing but unconscious',
      '  6. Keep warm with blankets',
      '  7. Monitor continuously',
    ],
    dontSteps: [
      'DON\'T attempt rescue if you\'re not trained swimmer',
      'DON\'T try to drain water from lungs',
      'DON\'T perform Heimlich to remove water',
      'DON\'T give up CPR quickly (can recover after 30+ minutes)',
      'DON\'T assume they\'re fine if they cough up water',
      'DON\'T give food or drink',
    ],
    whenToCallEmergency: [
      'Any drowning incident',
      'Person not breathing or unconscious',
      'Difficulty breathing even after rescue',
      'Coughing up blood or foam',
      'Chest pain',
    ],
    additionalTips: [
      'Secondary drowning: symptoms appear hours later (coughing, breathing difficulty)',
      'Always seek medical care even if victim seems recovered',
      'Cold water drowning: continue CPR longer (cold protects brain)',
      'Drowning CPR difference: 5 initial rescue breaths',
      'Prevention: supervise children, life jackets, swimming lessons, pool barriers',
      'Learn CPR - it saves lives',
    ],
  },
  {
    id: 'bleeding',
    title: 'Severe Bleeding',
    icon: Droplets,
    color: 'from-red-600 to-red-800',
    gradient: 'from-red-600/20 to-red-800/20',
    emoji: '🩸',
    description: 'Severe blood loss can lead to shock and death in minutes. Direct pressure is the fastest way to save a life.',
    quickTip: 'Apply firm, direct pressure with a clean cloth. Do not lift the cloth to check.',
    symptoms: [
      'Blood spurting or flowing continuously',
      'Pooling of blood on the ground',
      'Pale, cold, or clammy skin',
      'Rapid, weak pulse',
      'Dizziness or confusion',
      'Extreme weakness',
      'Loss of consciousness',
    ],
    doSteps: [
      'Apply firm, DIRECT pressure with a clean cloth/gauze',
      'Call emergency services (108/112) immediately',
      'Keep the person lying down (prevent fainting/shock)',
      'Add more bandages on top if blood soaks through',
      'Elevate the wound above the heart level if possible',
      'Treat for shock: cover with blanket, keep calm',
      'Use a tourniquet ONLY for life-threatening limb bleeding if pressure fails',
      'Check circulation below the wound if bandaged',
    ],
    dontSteps: [
      'DON\'T remove any embedded objects (helps plug the hole)',
      'DON\'T lift the bandage to see if it stopped bleeding',
      'DON\'T remove the original dressing - add others on top',
      'DON\'T use dirty cloths if clean ones are available',
      'DON\'T wash a severe wound (causes more bleeding)',
    ],
    whenToCallEmergency: [
      'Bleeding is spurting or won\'t stop with pressure',
      'Large or deep wound (especially to neck, chest, abdomen)',
      'Embedded objects like glass or knives',
      'Signs of shock present',
      'Loss of consciousness',
    ],
    additionalTips: [
      'Protect yourself from blood-borne pathogens with gloves',
      'Pressure stops the flow, elevation slows it',
      'Internal bleeding is equally dangerous - look for bruising/swelling',
      'A tourniquet must be applied 2-3 inches above the wound',
      'Time the tourniquet application (write on their forehead)',
    ],
  },
  {
    id: 'stroke',
    title: 'Stroke',
    icon: Brain,
    color: 'from-purple-600 to-fuchsia-700',
    gradient: 'from-purple-600/20 to-fuchsia-700/20',
    emoji: '🧠',
    description: 'A stroke is a "brain attack" caused by blocked or burst blood vessels. Fast treatment can prevent permanent damage.',
    quickTip: 'Remember F.A.S.T: Face drooping, Arm weakness, Speech difficulty, Time to call 108.',
    symptoms: [
      'Sudden numbness or weakness in face/arm/leg (one side)',
      'Confusion or trouble speaking/understanding',
      'Difficulty seeing in one or both eyes',
      'Sudden trouble walking or dizziness',
      'Severe headache with no known cause',
      'Face drooping (asymmetry when smiling)',
      'Slurred speech',
    ],
    doSteps: [
      'THINK F.A.S.T: Face, Arms, Speech, Time',
      'Call 108/112 IMMEDIATELY - every second counts for the brain',
      'Note the EXACT time symptoms first started',
      'Keep the person calm and lying on their side',
      'Slightly raise their head if possible',
      'Check breathing and be ready for CPR',
      'Stay with the person until medical help arrives',
    ],
    dontSteps: [
      'DON\'T give aspirin (some strokes are bleeding-based)',
      'DON\'T give food or water (swallowing is often impaired)',
      'DON\'T let the person sleep or drive themselves',
      'DON\'T wait to see if symptoms improve',
    ],
    whenToCallEmergency: [
      'ANY sign of the F.A.S.T. checklist',
      'Sudden severe headache',
      'Sudden confusion or loss of balance',
      'Sudden vision loss',
    ],
    additionalTips: [
      'TPA (clot-busting medication) must be given within 4.5 hours',
      'Transient Ischemic Attack (TIA) or "mini-stroke" is a warning sign',
      'Prevention: Manage high blood pressure and cholesterol',
      'Note all medications the person is currently taking',
    ],
  },
  {
    id: 'seizures',
    title: 'Seizures',
    icon: Activity,
    color: 'from-indigo-500 to-blue-700',
    gradient: 'from-indigo-500/20 to-blue-700/20',
    emoji: '😵‍💫',
    description: 'Seizures are sudden bursts of electrical activity in the brain. The goal is to keep the person safe until it ends.',
    quickTip: 'Protect their head, move sharp objects, and time the seizure. Do NOT restrain them.',
    symptoms: [
      'Uncontrolled jerking movements (convulsions)',
      'Loss of consciousness',
      'Staring into space or blankness',
      'Rigidity or stiffening of the body',
      'Inability to speak',
      'Loss of bladder or bowel control',
      'Sudden falling',
    ],
    doSteps: [
      'Keep the person calm and clear the area of hazards',
      'Place something soft (jacket) under their head',
      'Loosen tight clothing around the neck',
      'TIME the seizure (if it lasts > 5 mins, call 108)',
      'Roll them onto their side (recovery position) once shaking stops',
      'Stay with them until they are fully awake and alert',
      'Speak calmly and offer reassurance',
    ],
    dontSteps: [
      'DON\'T put anything in their mouth (they won\'t swallow their tongue)',
      'DON\'T try to restrain their movements',
      'DON\'T give food or water until they are fully alert',
      'DON\'T move them unless they are in immediate danger',
    ],
    whenToCallEmergency: [
      'Seizure lasts longer than 5 minutes',
      'Second seizure follows immediately after first',
      'Person is pregnant or has diabetes',
      'Seizure occurs in water',
      'Person does not wake up or the breathing is difficult',
      'It is the person\'s first known seizure',
    ],
    additionalTips: [
      'Post-ictal state: The period of confusion/exhaustion after a seizure',
      'Most seizures stop on their own within 2 minutes',
      'Note the type of movements to describe to a doctor',
      'Check for a medical alert bracelet for information',
    ],
  },
  {
    id: 'fainting',
    title: 'Fainting',
    icon: AlertTriangle,
    color: 'from-sky-500 to-indigo-600',
    gradient: 'from-sky-500/20 to-indigo-600/20',
    emoji: '🥱',
    description: 'Fainting is a temporary loss of consciousness. Usually, it is brief and followed by full recovery.',
    quickTip: 'Lower them safely, elevate their legs, and ensure fresh air.',
    symptoms: [
      'Sudden loss of consciousness',
      'Pale, cool skin',
      'Sweating (cold sweat)',
      'Blurred vision or "seeing spots"',
      'Dizziness or lightheadedness',
      'Weakness',
    ],
    doSteps: [
      'Help the person to the ground safely',
      'Lay them on their back on a flat surface',
      'ELEVATE their legs about 12 inches (30 cm)',
      'Loosen tight clothing (collars, belts, ties)',
      'Check for breathing and pulse',
      'Ensure plenty of fresh air (open windows/fan)',
      'If not waking within 1 minute, call 108',
      'Once awake, have them sit for 10 minutes before standing',
    ],
    dontSteps: [
      'DON\'T slap or splash water on the person\'s face',
      'DON\'T let them get up too quickly',
      'DON\'T give food or drink until fully conscious',
      'DON\'T put a pillow under their head (it can block airway)',
    ],
    whenToCallEmergency: [
      'Person remains unconscious for more than 1-2 minutes',
      'Person is pregnant or over age 50',
      'Fainting occurred during physical activity',
      'Chest pain or irregular heartbeat accompany fainting',
      'Person fell and has visible head injury',
    ],
    additionalTips: [
      'Fainting (Syncope) happens when blood flow to the brain drops',
      'Feeling it coming? Sit/Lie down immediately and tuck head between knees',
      'Common triggers: Pain, heat, emotional stress, dehydration',
    ],
  },
  {
    id: 'dehydration',
    title: 'Dehydration',
    icon: Droplets,
    color: 'from-blue-400 to-cyan-600',
    gradient: 'from-blue-400/20 to-cyan-600/20',
    emoji: '💧',
    description: 'Dehydration occurs when the body loses more fluid than it takes in, affecting critical functions.',
    quickTip: 'Sip water or ORS slowly. Avoid large gulps. Seek shade.',
    symptoms: [
      'Extreme thirst and dry mouth',
      'Dark-colored urine or infrequent urination',
      'Dizziness or lightheadedness',
      'Confusion or irritability',
      'Fatigue and weakness',
      'Sunken eyes',
      'In children: lack of tears, dry diapers',
    ],
    doSteps: [
      'Drink small, frequent sips of water or ORS (Oral Rehydration Salts)',
      'Move to a cool, shaded environment',
      'Remove excess clothing to help cool down',
      'Rest and avoid physical activity',
      'Monitor urination frequency and color (aim for light yellow)',
      'Use a homemade rehydration solution if needed (1L water, 6 tsp sugar, 0.5 tsp salt)',
    ],
    dontSteps: [
      'DON\'T drink large amounts of plain water quickly (can cause vomiting)',
      'DON\'T drink soda, sugary juice, or coffee (worsens dehydration)',
      'DON\'T take salt tablets without medical advice',
      'DON\'T resume exercise until fully hydrated',
    ],
    whenToCallEmergency: [
      'Extreme confusion or inability to stay awake',
      'No urination for 8+ hours',
      'Rapid heartbeat or rapid breathing',
      'Sunken eyes or skin that doesn\'t bounce back',
      'Vomiting makes it impossible to keep fluids down',
    ],
    additionalTips: [
      'Prevention: Drink before you feel thirsty',
      'Check "Skin Turgor": Pinch skin on back of hand; it should snap back instantly',
      'Watch for dehydration during diarrhea or vomiting illnesses',
    ],
  },
  {
    id: 'fatigue',
    title: 'Fatigue & Exhaustion',
    icon: Heart,
    color: 'from-green-500 to-emerald-600',
    gradient: 'from-green-500/20 to-emerald-600/20',
    emoji: '😰',
    description: 'Physical exhaustion can lead to more serious conditions like heatstroke or injury if ignored.',
    quickTip: 'Stop activity, rest in a cool place, and rehydrate slowly.',
    symptoms: [
      'Dizziness or headache',
      'Muscle weakness or cramps',
      'Nausea or general discomfort',
      'Pale skin and heavy sweating',
      'Fainting or near-fainting',
      'Difficulty focusing',
    ],
    doSteps: [
      'Stop all physical activity immediately',
      'Move to a cool, shaded area or air-conditioning',
      'Rest in a comfortable position',
      'Rehydrate slowly with cool water or electrolyte drinks',
      'Apply cool, damp cloths to the face and neck',
      'Monitor for signs of heatstroke',
      'Stay resting for at least 30-60 minutes',
    ],
    dontSteps: [
      'DON\'T ignore "early warning" signals from the body',
      'DON\'T resume activity too quickly after resting',
      'DON\'T drink energy drinks or high-caffeine beverages',
      'DON\'T drink alcohol',
    ],
    whenToCallEmergency: [
      'Chest pain or severe headache',
      'Inability to stand up or walk',
      'Confusion or slurred speech',
      'Continuous vomiting',
      'Recovery doesn\'t happen after 1 hour of rest',
    ],
    additionalTips: [
      'Heat exhaustion can quickly turn into heatstroke (a true emergency)',
      'Electrolytes are better than plain water for heavy exertion',
      'Know your limits and take frequent breaks in high heat',
    ],
  },
];

export default function LearnPage() {
  const { t } = useLanguage();
  const { isOnline } = useOffline();
  const isOffline = !isOnline;
  const [mounted, setMounted] = useState(false);
  const [activeScenario, setActiveScenario] = useState<string>(scenarios[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredScenarios = scenarios.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentScenario = scenarios.find((s) => s.id === activeScenario) || scenarios[0];

  return (
    <div className="min-h-screen bg-slate-900 relative pb-20">
      {/* Animated Background Orbs */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
              x: [0, 50, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 -left-20 w-125 h-125 bg-blue-600/20 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.1, 0.15, 0.1],
              x: [0, -50, 0],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-0 -right-20 w-125 h-125 bg-red-600/20 rounded-full blur-[120px]"
          />
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header Section */}
        <header className="mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white/5 backdrop-blur-xl p-8 rounded-4xl border border-white/10 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-br from-blue-500/10 to-purple-600/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />

            <div className="flex-1 text-center md:text-left z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-blue-500/30">
                <BookOpen className="w-4 h-4" />
                Education Portal
              </div>
              <h1 className="text-4xl lg:text-6xl font-black text-white mb-4 uppercase tracking-tight font-orbitron">
                Learn First <span className="text-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Aid</span>
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl font-rajdhani leading-relaxed">
                Step-by-step professional guidance for critical emergency situations.
                Knowledge that saves lives, accessible anywhere, even offline.
              </p>
            </div>

            <div className="w-full md:w-80 space-y-4 z-10">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-400 transition-colors" />
                <input
                  type="text"
                  placeholder="Search scenarios..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border-2 border-slate-700/50 rounded-2xl text-white font-rajdhani focus:outline-none focus:border-blue-500/50 transition-all backdrop-blur-md"
                />
              </div>
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  14 Scenarios Loaded
                </span>
                <span className="text-xs font-bold text-green-500 uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  Offline Ready
                </span>
              </div>
            </div>
          </motion.div>
        </header>

        {/* Dynamic Scenario Navigation */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6 px-2">
            <h3 className="font-orbitron font-bold text-slate-400 text-sm uppercase tracking-[0.2em]">Select Category</h3>
            <div className="h-px flex-1 bg-slate-800 ml-6" />
          </div>

          {/* Responsive Grid: 2 cols mobile, 3 cols tablet, 4 cols desktop, 5 cols xl */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {filteredScenarios.map((scenario, index) => (
              <motion.button
                key={scenario.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => setActiveScenario(scenario.id)}
                className={clsx(
                  'group relative flex flex-col items-center justify-center p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 transition-all duration-300 min-h-[120px] sm:min-h-[140px] overflow-hidden',
                  activeScenario === scenario.id
                    ? 'bg-slate-800 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.3)]'
                    : 'bg-slate-800/40 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800/60'
                )}
              >
                {/* Background Glow */}
                {activeScenario === scenario.id && (
                  <div className={clsx('absolute inset-0 opacity-20 bg-linear-to-br', scenario.gradient)} />
                )}

                <div className={clsx(
                  'mb-2 sm:mb-3 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl transition-all duration-300',
                  activeScenario === scenario.id ? 'bg-blue-500 text-white scale-110 shadow-lg' : 'bg-slate-700 text-slate-400 group-hover:bg-slate-600'
                )}>
                  <scenario.icon className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>

                <span className={clsx(
                  'font-rajdhani font-bold text-xs sm:text-sm uppercase tracking-wider text-center transition-colors leading-tight',
                  activeScenario === scenario.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                )}>
                  {scenario.title}
                </span>
              </motion.button>
            ))}
            {filteredScenarios.length === 0 && (
              <div className="col-span-full py-10 text-center">
                <p className="text-slate-500 font-rajdhani">No scenarios found matching your search.</p>
              </div>
            )}
          </div>
        </section>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScenario.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Column: Core Info */}
            <div className="lg:col-span-8 space-y-8">
              {/* Scenario Main Hero */}
              <div className="relative group overflow-hidden bg-slate-800 border border-white/10 rounded-5xl shadow-2xl">
                <div className={clsx('absolute inset-0 opacity-10 bg-linear-to-br', currentScenario.color)} />
                <div className="relative p-8 sm:p-12">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
                    <div className={clsx(
                      'w-24 h-24 sm:w-32 sm:h-32 rounded-4xl flex items-center justify-center text-5xl sm:text-6xl shadow-2xl shrink-0 bg-linear-to-br',
                      currentScenario.color
                    )}>
                      {currentScenario.emoji}
                    </div>
                    <div className="text-center sm:text-left">
                      <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 uppercase tracking-tighter font-orbitron">
                        {currentScenario.title}
                      </h2>
                      <p className="text-lg sm:text-xl text-slate-300 font-rajdhani leading-relaxed max-w-xl">
                        {currentScenario.description}
                      </p>
                    </div>
                  </div>

                  {/* Quick Tip Bar */}
                  {currentScenario.quickTip && (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="mt-10 p-6 bg-blue-500/10 border-l-4 border-blue-500 rounded-xl flex items-center gap-4"
                    >
                      <div className="p-2 bg-blue-500 rounded-lg shrink-0">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <p className="font-rajdhani font-bold text-blue-100 italic">
                        " {currentScenario.quickTip} "
                      </p>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Action Cards Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* DO Section */}
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-slate-800/80 border border-green-500/20 rounded-4xl p-8 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white font-orbitron uppercase tracking-wide">
                      What to DO
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {currentScenario.doSteps.map((step, index) => (
                      <div key={index} className="flex gap-4 group">
                        <div className="w-6 h-6 rounded-full border border-green-500/30 flex items-center justify-center shrink-0 mt-1 group-hover:bg-green-500/10 transition-colors">
                          <span className="text-[10px] font-bold text-green-400">{index + 1}</span>
                        </div>
                        <p className="text-slate-300 font-rajdhani leading-snug">{step}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* DON'T Section */}
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-slate-800/80 border border-red-500/20 rounded-4xl p-8 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center">
                      <XCircle className="w-6 h-6 text-red-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white font-orbitron uppercase tracking-wide">
                      What NOT to DO
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {currentScenario.dontSteps.map((step, index) => (
                      <div key={index} className="flex gap-4 group">
                        <XCircle className="w-5 h-5 text-red-500/40 shrink-0 mt-0.5 group-hover:text-red-500 transition-colors" />
                        <p className="text-slate-300 font-rajdhani leading-snug">{step}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Column: Symptoms & Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              {/* When to Call Emergency - High Priority */}
              <div className="bg-linear-to-br from-amber-500/20 to-red-650/20 border-2 border-amber-500/30 rounded-4xl p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full -mr-16 -mt-16 blur-xl" />

                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center animate-pulse">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-orbitron uppercase tracking-wide">
                    Emergency Call
                  </h3>
                </div>
                <p className="text-amber-200/80 font-rajdhani text-sm mb-6 uppercase tracking-widest font-bold">
                  Call 108/112 IMMEDIATELY IF:
                </p>
                <div className="space-y-4 relative z-10">
                  {currentScenario.whenToCallEmergency.map((reason, index) => (
                    <div key={index} className="flex gap-3 items-start">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 shrink-0" />
                      <p className="text-white font-rajdhani font-bold leading-tight">{reason}</p>
                    </div>
                  ))}
                </div>

                <a href="tel:108" className="mt-8 w-full py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-black uppercase tracking-[0.2em] font-orbitron flex items-center justify-center gap-3 transition-all shadow-xl shadow-amber-500/20 hover:scale-[1.02] active:scale-95">
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>

              {/* Symptoms Card */}
              <div className="bg-slate-800 border border-white/10 rounded-4xl p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-orbitron uppercase tracking-wide">
                    Symptoms
                  </h3>
                </div>
                <div className="space-y-3">
                  {currentScenario.symptoms.map((symptom, index) => (
                    <div key={index} className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                      <p className="text-slate-300 font-rajdhani">{symptom}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pro Tips */}
              <div className="bg-linear-to-br from-blue-600/10 to-indigo-600/10 border border-blue-500/20 rounded-4xl p-8 mb-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-2 bg-blue-500 rounded-lg">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white font-orbitron uppercase">Pro Tips</h3>
                </div>
                <div className="space-y-4">
                  {currentScenario.additionalTips.map((tip, index) => (
                    <div key={index} className="flex gap-3">
                      <CheckCircle className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                      <p className="text-slate-400 font-rajdhani text-sm leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Between Scenarios */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-8 border-t border-slate-800">
                <button
                  onClick={() => {
                    const index = scenarios.findIndex(s => s.id === activeScenario);
                    const prevIndex = (index - 1 + scenarios.length) % scenarios.length;
                    setActiveScenario(scenarios[prevIndex].id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl border border-slate-700 transition-all flex items-center justify-center gap-3 group"
                >
                  <ArrowRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform" />
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block text-left">Previous Lesson</span>
                    <span className="font-bold font-rajdhani">
                      {scenarios[(scenarios.findIndex(s => s.id === activeScenario) - 1 + scenarios.length) % scenarios.length].title}
                    </span>
                  </div>
                </button>

                <div className="hidden md:flex gap-1">
                  {scenarios.map((s, idx) => (
                    <div
                      key={s.id}
                      className={clsx(
                        "w-2 h-2 rounded-full transition-all duration-300",
                        activeScenario === s.id ? "w-8 bg-blue-500" : "bg-slate-700"
                      )}
                    />
                  ))}
                </div>

                <button
                  onClick={() => {
                    const index = scenarios.findIndex(s => s.id === activeScenario);
                    const nextIndex = (index + 1) % scenarios.length;
                    setActiveScenario(scenarios[nextIndex].id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-6 py-4 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl border border-blue-400/20 transition-all flex items-center justify-center gap-3 group"
                >
                  <div className="text-right">
                    <span className="text-[10px] text-blue-200/60 uppercase tracking-widest block">Next Lesson</span>
                    <span className="font-bold font-rajdhani">
                      {scenarios[(scenarios.findIndex(s => s.id === activeScenario) + 1) % scenarios.length].title}
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Knowledge Footer */}
        <section className="mt-20 border-t border-slate-800 pt-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-linear-to-br from-blue-500 to-purple-600 rounded-4xl mb-8 shadow-2xl rotate-12 group hover:rotate-0 transition-transform duration-500">
              <LifeBuoy className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-4xl font-black text-white mb-6 font-orbitron uppercase tracking-tight">
              Test Your <span className="text-blue-400">Survival</span> IQ
            </h2>
            <p className="text-lg text-slate-400 font-rajdhani mb-10 leading-relaxed">
              Don't just read—verify your skills. Complete our scenario-based quizzes to ensure
              you're ready to act when every second counts.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="/quiz"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-3xl shadow-2xl shadow-blue-600/20 transition-all font-orbitron uppercase tracking-[0.2em] flex items-center justify-center gap-4"
              >
                Go to Quiz Portal
                <ChevronRight className="w-6 h-6" />
              </motion.a>

              <motion.a
                href="/emergency"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-3xl border border-white/10 transition-all font-orbitron uppercase tracking-widest flex items-center justify-center gap-4 backdrop-blur-md"
              >
                Emergency Mode
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </motion.a>
            </div>
          </motion.div>
        </section>

        {/* Medical Legal Disclaimer */}
        <footer className="mt-20 p-8 rounded-4xl bg-slate-800/50 border border-slate-700/50 text-center">
          <p className="text-xs text-slate-500 font-rajdhani uppercase tracking-[0.25em] mb-4">
            Medical Legal Disclaimer
          </p>
          <p className="text-slate-400 text-sm font-rajdhani max-w-2xl mx-auto leading-relaxed">
            Content provided in this application is for educational purposes only. It is not intended to be a
            substitute for professional medical advice, diagnosis, or treatment. Always seek the advice
            of your physician or other qualified health provider with any questions you may have
            regarding a medical condition. Never disregard professional medical advice or
            delay in seeking it because of something you have read on this app.
          </p>
        </footer>
      </main>
    </div>
  );
}
