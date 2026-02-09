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
  HeartPulse,
  Wind,
  Zap,
  Waves,
  Brain,
  Activity,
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
      { id: 1, title: 'Safe Distance', description: 'Move the victim away from the snake. Do not try to catch it.', icon: '🚶‍♀️', audioText: 'Step 1: Move away from the snake for safety.' },
      { id: 2, title: 'Call 112 / 108', description: 'Contact emergency services immediately. Mention the snake\'s appearance if known.', icon: '📞', audioText: 'Step 2: Call emergency services immediately.' },
      { id: 3, title: 'Keep Victim Still', description: 'Movement increases heart rate and spreads venom faster. Lay them down.', icon: '😌', audioText: 'Step 3: Keep the victim completely still. Lay them down if possible.' },
      { id: 4, title: 'Immobilize Below Heart', description: 'Keep the bitten area below the level of the heart to slow venom spread.', icon: '🦵', warning: 'Do NOT apply a tight tourniquet.', audioText: 'Step 4: Keep the bitten limb below heart level. Do not use a tight tourniquet.' },
      { id: 5, title: 'Remove Constrictions', description: 'Remove rings, watches, or tight clothing before swelling starts.', icon: '💍', audioText: 'Step 5: Remove any jewelry or tight clothing near the bite.' },
      { id: 6, title: 'Clean Gently', description: 'Wash the bite with soap and water if available. Do not scrub.', icon: '💧', audioText: 'Step 6: Gently wash the bite area. Do not scrub it.' },
      { id: 7, title: 'Monitor & Mark', description: 'Mark the edge of the swelling with a pen and monitor breathing.', icon: '🖊️', duration: 120, audioText: 'Step 7: Mark the swelling edge and monitor their breathing.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Keep the victim calm and still', icon: '✓' },
      { type: 'do', text: 'Call emergency services immediately', icon: '✓' },
      { type: 'do', text: 'Keep bite area below heart level', icon: '✓' },
      { type: 'do', text: 'Mark the time and the bite location', icon: '✓' },
      { type: 'dont', text: 'Do NOT cut the wound', icon: '✗' },
      { type: 'dont', text: 'Do NOT suck out the venom', icon: '✗' },
      { type: 'dont', text: 'Do NOT apply ice or tight tourniquets', icon: '✗' },
      { type: 'dont', text: 'Do NOT give caffeine or alcohol', icon: '✗' },
    ],
    kitItems: [
      { name: 'Clean Water', icon: '💧', required: true, alternatives: ['Bottled water'] },
      { name: 'Pen/Marker', icon: '🖊️', required: true, alternatives: ['Any writing tool'] },
      { name: 'Pressure Bandage', icon: '🎋', required: false, alternatives: ['Elastic bandage', 'Strips of cloth'] },
    ],
    quickTip: 'Try to remember the snake\'s color and shape to help doctors identify the right antivenom.',
  },

  'burns': {
    id: 'burns',
    title: 'Burns',
    description: 'First-aid for fire, liquid, and chemical burns',
    icon: '🔥',
    severity: 'high',
    color: '#EA580C',
    steps: [
      { id: 1, title: 'Stop the Burning', description: 'Move away from the heat. If on fire: Stop, Drop, and Roll.', icon: '🛑', audioText: 'Step 1: Get away from the heat source immediately.' },
      { id: 2, title: 'Cool with Water', description: 'Run COOL (not cold) tap water over the burn for at least 20 minutes.', icon: '🚿', duration: 1200, warning: 'Do NOT use ice, butter, or toothpaste.', audioText: 'Step 2: Cool the burn with running tap water for 20 minutes. No ice.' },
      { id: 3, title: 'Remove Jewelry', description: 'Gently remove jewelry or watches near the burn before it swells.', icon: '💍', audioText: 'Step 3: Remove any jewelry or watches before swelling begins.' },
      { id: 4, title: 'Protect the Burn', description: 'Cover loosely with cling film or a clean, non-fluffy cloth.', icon: '🩹', audioText: 'Step 4: Loosely cover the burn with clean material.' },
      { id: 5, title: 'Elevant if Possible', description: 'If the burn is on a limb, raise it to reduce swelling.', icon: '🦵', audioText: 'Step 5: Elevate the burned area to reduce swelling.' },
      { id: 6, title: 'Seek Expert Help', description: 'Call 112 if the burn is larger than the victim\'s palm or on the face.', icon: '🏥', audioText: 'Step 6: Seek medical help for serious burns.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Cool with running tap water', icon: '✓' },
      { type: 'do', text: 'Remove jewelry near burn', icon: '✓' },
      { type: 'do', text: 'Cover with cling film or clean cloth', icon: '✓' },
      { type: 'dont', text: 'Do NOT apply ice directly', icon: '✗' },
      { type: 'dont', text: 'Do NOT use butter, oil, or toothpaste', icon: '✗' },
      { type: 'dont', text: 'Do NOT burst blisters', icon: '✗' },
      { type: 'dont', text: 'Do NOT remove clothing stuck to skin', icon: '✗' },
    ],
    kitItems: [
      { name: 'Cool Running Water', icon: '💧', required: true, alternatives: ['Clean bottled water'] },
      { name: 'Cling Film', icon: '📦', required: true, alternatives: ['Clean plastic bag (for hands/feet)'] },
      { name: 'Sterile Dressing', icon: '🩹', required: false, alternatives: ['Clean non-linting cloth'] },
    ],
    quickTip: 'Cooling the burn for 20 minutes can significantly reduce tissue damage.',
  },

  'heart-attack': {
    id: 'heart-attack',
    title: 'Heart Attack',
    description: 'Critical response for suspected cardiac arrest or heart attack',
    icon: '🫀',
    severity: 'critical',
    color: '#BE123C',
    steps: [
      { id: 1, title: 'Sit & Rest', description: 'Make them sit on the floor, leaning back against a wall.', icon: '🧘‍♂️', audioText: 'Step 1: Have the person sit on the floor and lean back.' },
      { id: 2, title: 'Call 112 / 102', description: 'Alert emergency services immediately. State "Heart Attack".', icon: '📞', audioText: 'Step 2: Call 112 immediately. Say it is a potential heart attack.' },
      { id: 3, title: 'Give Aspirin', description: 'If alert and NOT allergic, have them CHEW one 325mg Aspirin.', icon: '💊', warning: 'Only if they are not allergic to aspirin.', audioText: 'Step 3: Have them chew one full adult aspirin if they aren\'t allergic.' },
      { id: 4, title: 'Loosen Clothing', description: 'Unbutton collar and loosen belts to help them breathe.', icon: '👕', audioText: 'Step 4: Loosen their clothing to help them breathe.' },
      { id: 5, title: 'Monitor & Wait', description: 'Stay with them. Be ready to perform CPR if they stop breathing.', icon: '👁️', audioText: 'Step 5: Stay with them. Be ready for CPR if they stop breathing.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Keep them calm and sitting', icon: '✓' },
      { type: 'do', text: 'Call emergency services immediately', icon: '✓' },
      { type: 'do', text: 'Chew aspirin if not allergic', icon: '✓' },
      { type: 'dont', text: 'Do NOT let them walk around', icon: '✗' },
      { type: 'dont', text: 'Do NOT ignore chest pain/pressure', icon: '✗' },
      { type: 'dont', text: 'Do NOT give water if they are collapsing', icon: '✗' },
    ],
    kitItems: [
      { name: 'Aspirin (325mg)', icon: '💊', required: true, alternatives: ['Low-dose aspirin (take 4)'] },
      { name: 'Mobile Phone', icon: '📱', required: true, alternatives: ['Loud shouting for help'] },
    ],
    quickTip: 'Symptoms: Chest pressure, pain in left arm, jaw pain, or shortness of breath.',
  },

  'choking': {
    id: 'choking',
    title: 'Choking',
    description: 'Heimlich maneuver and assistance for airway obstruction',
    icon: '💨',
    severity: 'critical',
    color: '#D97706',
    steps: [
      { id: 1, title: 'Assess Severity', description: 'Ask "Are you choking?". If they can cough, encourage it.', icon: '❓', audioText: 'Step 1: Ask if they are choking. If they can cough, tell them to keep coughing.' },
      { id: 2, title: '5 Back Blows', description: 'Lean them forward. Give 5 sharp blows between shoulder blades with palm.', icon: '✋', audioText: 'Step 2: Give five sharp blows between their shoulder blades.' },
      { id: 3, title: '5 Abdominal Thrusts', description: 'Stand behind. Wrap arms around. Make a fist. Pull in and up (Heimlich).', icon: '💪', warning: 'Perform only if they cannot breathe or speak.', audioText: 'Step 3: Perform five abdominal thrusts—the Heimlich maneuver.' },
      { id: 4, title: 'Repeat Cycle', description: 'Alternate 5 back blows and 5 thrusts until object is out.', icon: '🔄', audioText: 'Step 4: Keep repeating back blows and thrusts until the object is cleared.' },
      { id: 5, title: 'If Unconscious', description: 'If they collapse, call 112 and begin chest compressions (CPR).', icon: '📞', audioText: 'Step 5: If they collapse, call 112 and start CPR.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Encourage coughing if possible', icon: '✓' },
      { type: 'do', text: 'Call 112 if thrusts fail', icon: '✓' },
      { type: 'do', text: 'Stand behind for Heimlich', icon: '✓' },
      { type: 'dont', text: 'Do NOT try to pull object out with fingers blindly', icon: '✗' },
      { type: 'dont', text: 'Do NOT give water or food', icon: '✗' },
      { type: 'dont', text: 'Do NOT slap their back if they are coughing', icon: '✗' },
    ],
    kitItems: [
      { name: 'Your Hands', icon: '✋', required: true },
      { name: 'Chair/Solid Back', icon: '🪑', required: false, alternatives: ['Wall'] },
    ],
    quickTip: 'The "Universal Sign of Choking" is clutching the throat with both hands.',
  },

  'heatstroke': {
    id: 'heatstroke',
    title: 'Heatstroke',
    description: 'Emergency cooling for severe heat-related illness',
    icon: '☀️',
    severity: 'critical',
    color: '#DC2626',
    steps: [
      { id: 1, title: 'Call 112 Immediately', description: 'Heatstroke is a life-threatening emergency. Call now.', icon: '📞', audioText: 'Step 1: Call 112 immediately. Heatstroke is fatal if untreated.' },
      { id: 2, title: 'Move to Shade', description: 'Move the person to a cool, air-conditioned or shaded area.', icon: '🏠', audioText: 'Step 2: Move them into the shade or a cool room.' },
      { id: 3, title: 'Rapid Cooling', description: 'Spray with water and fan. Apply ice to neck, armpits, and groin.', icon: '❄️', warning: 'Do NOT use an ice bath for elderly or children.', audioText: 'Step 3: Cool them rapidly with water, fans, and ice packs on neck and armpits.' },
      { id: 4, title: 'Remove Clothing', description: 'Remove as much outer clothing as possible.', icon: '👕', audioText: 'Step 4: Remove any heavy or unnecessary clothing.' },
      { id: 5, title: 'No Fluids if Confused', description: 'Only give water if they are fully conscious and alert.', icon: '💧', warning: 'Choking risk if তারা are semi-conscious.', audioText: 'Step 5: Only give water if they are fully awake. Do not force fluids.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Cool the body as fast as possible', icon: '✓' },
      { type: 'do', text: 'Use fans and wet cloths', icon: '✓' },
      { type: 'do', text: 'Monitor their temperature', icon: '✓' },
      { type: 'dont', text: 'Do NOT use alcohol rubs', icon: '✗' },
      { type: 'dont', text: 'Do NOT give medication for fever', icon: '✗' },
      { type: 'dont', text: 'Do NOT leave the person alone', icon: '✗' },
    ],
    kitItems: [
      { name: 'Cool Water/Ice', icon: '🧊', required: true, alternatives: ['Frozen veggies in cloth'] },
      { name: 'Hand Fan', icon: '🌀', required: false, alternatives: ['Newspaper'] },
      { name: 'Wet Sheets', icon: '🛏️', required: false, alternatives: ['Wet t-shirt'] },
    ],
    quickTip: 'Signs: Body temp above 104°F (40°C), confusion, rapid pulse, and dry skin.',
  },

  'fractures': {
    id: 'fractures',
    title: 'Fractures & Sprains',
    description: 'Stabilizing broken bones and managing joint injuries',
    icon: '🦴',
    severity: 'high',
    color: '#0891B2',
    steps: [
      { id: 1, title: 'Stop Movement', description: 'Keep the injured area completely still. Do not try to realign.', icon: '🛑', audioText: 'Step 1: Keep the injured area completely still.' },
      { id: 2, title: 'Control Bleeding', description: 'If there is a wound, apply pressure with a clean cloth.', icon: '🩸', audioText: 'Step 2: Apply pressure to any bleeding wounds.' },
      { id: 3, title: 'Immobilize / Splint', description: 'Use a splint (stick/cardboard) to support above and below the break.', icon: '📏', warning: 'Do NOT try to push a bone back in.', audioText: 'Step 3: Immobilize the area with a splint or padding.' },
      { id: 4, title: 'Cold Compress', description: 'Apply ice wrapped in a cloth to reduce swelling.', icon: '🧊', duration: 1200, audioText: 'Step 4: Use a cold pack wrapped in cloth for 20 minutes.' },
      { id: 5, title: 'Elevate', description: 'Raise the injured area above heart level if possible.', icon: '⬆️', audioText: 'Step 5: Elevate the injury to reduce pain and swelling.' },
      { id: 6, title: 'Prevent Shock', description: 'Keep the person warm and lying down until help arrives.', icon: '🛏️', audioText: 'Step 6: Keep the person lying down and warm to prevent shock.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Keep the injury immobilized', icon: '✓' },
      { type: 'do', text: 'Apply ice to reduce swelling', icon: '✓' },
      { type: 'do', text: 'Check for circulation (pulse)', icon: '✓' },
      { type: 'dont', text: 'Do NOT move the person if back/neck injury is suspected', icon: '✗' },
      { type: 'dont', text: 'Do NOT test the break by moving it', icon: '✗' },
      { type: 'dont', text: 'Do NOT apply ice directly to skin', icon: '✗' },
    ],
    kitItems: [
      { name: 'Rigid Splint', icon: '📏', required: true, alternatives: ['Sturdy stick', 'Folded newspaper', 'Cardboard'] },
      { name: 'Bandages', icon: '🩹', required: true, alternatives: ['Strips of cloth', 'Necktie'] },
      { name: 'Ice Pack', icon: '🧊', required: true, alternatives: ['Frozen peas'] },
    ],
    quickTip: 'Remember R.I.C.E: Rest, Ice, Compression, and Elevation.',
  },

  'bleeding': {
    id: 'bleeding',
    title: 'Severe Bleeding',
    description: 'Critical steps to stop major blood loss',
    icon: '🩸',
    severity: 'critical',
    color: '#B91C1C',
    steps: [
      { id: 1, title: 'Apply Direct Pressure', description: 'Press HARD on the wound with a clean cloth or your hands.', icon: '✋', warning: 'Do NOT lift the cloth to check if it stopped.', audioText: 'Step 1: Apply very firm, direct pressure to the wound.' },
      { id: 2, title: 'Call 112 / 102', description: 'Severe bleeding is a life-threatening emergency.', icon: '📞', audioText: 'Step 2: Call for emergency help immediately.' },
      { id: 3, title: 'Elevate Wound', description: 'Keep the wound above the level of the heart if possible.', icon: '⬆️', audioText: 'Step 3: Elevate the wounded area above the heart level.' },
      { id: 4, title: 'Add More Layers', description: 'If blood soaks through, add another cloth on top. Do not remove the first.', icon: '🩹', audioText: 'Step 4: Add more bandages on top. Never remove the first one.' },
      { id: 5, title: 'Tourniquet (Last Resort)', description: 'If bleeding doesn\'t stop on limbs, use a tight band 2 inches above wound.', icon: '🎗️', warning: 'Only for life-threatening limb bleeding.', audioText: 'Step 5: Apply a tourniquet only if direct pressure fails to stop limb bleeding.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Apply firm, continuous pressure', icon: '✓' },
      { type: 'do', text: 'Keep the victim lying down', icon: '✓' },
      { type: 'do', text: 'Use a clean cloth or gauze', icon: '✓' },
      { type: 'dont', text: 'Do NOT remove embedded objects', icon: '✗' },
      { type: 'dont', text: 'Do NOT use dirty cloths if possible', icon: '✗' },
      { type: 'dont', text: 'Do NOT release pressure to check the wound', icon: '✗' },
    ],
    kitItems: [
      { name: 'Sterile Gauze', icon: '🩹', required: true, alternatives: ['Clean T-shirt', 'Towel'] },
      { name: 'Gloves', icon: '🧤', required: true, alternatives: ['Plastic bags'] },
      { name: 'Pressure Bandage', icon: '🎗️', required: false, alternatives: ['Belt', 'Scarf'] },
    ],
    quickTip: 'Stopping the blood is the first priority. Press hard.',
  },

  'stroke': {
    id: 'stroke',
    title: 'Stroke (Brain Attack)',
    description: 'Rapid recognition and response for suspected stroke',
    icon: '🧠',
    severity: 'critical',
    color: '#71277a',
    steps: [
      { id: 1, title: 'Think F.A.S.T.', description: 'Face drooping. Arm weakness. Speech difficulty. Time to call 112.', icon: '⏱️', audioText: 'Step 1: Remember FAST: Face drooping, Arm weakness, Speech difficulty, Time to call 112.' },
      { id: 2, title: 'Call 112 Immediately', description: 'Every minute matters. State "Stroke" to the operator.', icon: '📞', audioText: 'Step 2: Call emergency services immediately.' },
      { id: 3, title: 'Note the Time', description: 'Try to remember when symbols first started. This is vital for treatment.', icon: '📝', audioText: 'Step 3: Note the exact time symptoms began.' },
      { id: 4, title: 'Safe Positioning', description: 'Keep the person lying on their side with head slightly raised.', icon: '🛏️', audioText: 'Step 4: Lay them on their side with their head slightly raised.' },
      { id: 5, title: 'Do NOT Give Food', description: 'The person may have difficulty swallowing. No food or water.', icon: '🚫', warning: 'High choking risk.', audioText: 'Step 5: Do not give them any food or water.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Note the time symptoms started', icon: '✓' },
      { type: 'do', text: 'Keep them on their side', icon: '✓' },
      { type: 'do', text: 'Reassure them continuously', icon: '✓' },
      { type: 'dont', text: 'Do NOT give aspirin', icon: '✗' },
      { type: 'dont', text: 'Do NOT wait to see if symptoms improve', icon: '✗' },
      { type: 'dont', text: 'Do NOT let them sleep', icon: '✗' },
    ],
    kitItems: [
      { name: 'Note Paper/Pen', icon: '📝', required: true },
      { name: 'Watch/Clock', icon: '⌚', required: true },
    ],
    quickTip: 'Think F.A.S.T: Face drooping, Arm weakness, Speech slurred, Time to call.',
  },

  'electric-shock': {
    id: 'electric-shock',
    title: 'Electric Shock',
    description: 'Safety-first response for electrical accidents',
    icon: '⚡',
    severity: 'critical',
    color: '#CA8A04',
    steps: [
      { id: 1, title: 'Do NOT Touch Victim', description: 'If they are still in contact with the source, you will be shocked too.', icon: '🚫', warning: 'TOUCHING THEM CAN KILL YOU.', audioText: 'Step 1: Do not touch the person if they are still in contact with electricity.' },
      { id: 2, title: 'Turn Off Power', description: 'Switch off the main breaker or pull the plug if safe.', icon: '🔌', audioText: 'Step 2: Turn off the main power source or unplug the device.' },
      { id: 3, title: 'Separate with Wood', description: 'Use a dry wooden stick or broom handle to push them away from source.', icon: '🧹', warning: 'Only if power cannot be turned off.', audioText: 'Step 3: Use a non-metal object like a wooden broom to separate them from the source.' },
      { id: 4, title: 'Call 112', description: 'Electrical injuries can cause internal damage not visible to the eye.', icon: '📞', audioText: 'Step 4: Call 112 immediately.' },
      { id: 5, title: 'Check Breathing', description: 'Check for pulse and breath. Start CPR if needed.', icon: '🫁', audioText: 'Step 5: Check breathing and start CPR if they have stopped.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Turn off power before touching', icon: '✓' },
      { type: 'do', text: 'Use non-conductive tools (wood/plastic)', icon: '✓' },
      { type: 'do', text: 'Cover burns with sterile gauze', icon: '✓' },
      { type: 'dont', text: 'Do NOT go near high-voltage wires', icon: '✗' },
      { type: 'dont', text: 'Do NOT move the person unless necessary', icon: '✗' },
      { type: 'dont', text: 'Do NOT use metal or wet objects', icon: '✗' },
    ],
    kitItems: [
      { name: 'Dry Wooden Stick', icon: '🧹', required: true, alternatives: ['Plastic pipe', 'Cardboard'] },
      { name: 'Main Power Switch', icon: '🔌', required: true },
    ],
    quickTip: 'Even if the person feels fine, electrical current can cause internal rhythm issues.',
  },

  'drowning': {
    id: 'drowning',
    title: 'Drowning',
    description: 'Water rescue and resuscitation assistance',
    icon: '🌊',
    severity: 'critical',
    color: '#2563EB',
    steps: [
      { id: 1, title: 'Safety First', description: 'Get them out of the water if safe. Do not put yourself in danger.', icon: '⚓', audioText: 'Step 1: Get the person out of the water safely. Do not drown yourself.' },
      { id: 2, title: 'Check Breathing', description: 'Check if they are breathing. Place your ear near their mouth.', icon: '👃', audioText: 'Step 2: Check for breathing and a pulse.' },
      { id: 3, title: 'Start CPR', description: 'Give 5 initial rescue breaths, then 30 compressions and 2 breaths.', icon: '🫁', warning: 'Drowning CPR starts with breaths, unlike cardiac CPR.', audioText: 'Step 3: Star CPR with five rescue breaths, then thirty compressions.' },
      { id: 4, title: 'Call 112', description: 'All drowning victims require hospital evaluation.', icon: '📞', audioText: 'Step 4: Call 112 as soon as possible.' },
      { id: 5, title: 'Prevent Hypothermia', description: 'Remove wet clothes and wrap in warm blankets.', icon: '🧥', audioText: 'Step 5: Remove wet clothes and wrap them in warm blankets.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Start rescue breaths as soon as possible', icon: '✓' },
      { type: 'do', text: 'Keep their head and neck aligned', icon: '✓' },
      { type: 'do', text: 'Clean water from their mouth', icon: '✓' },
      { type: 'dont', text: 'Do NOT perform Heimlich on water', icon: '✗' },
      { type: 'dont', text: 'Do NOT enter water if you are not an expert', icon: '✗' },
      { type: 'dont', text: 'Do NOT stop CPR until help arrives', icon: '✗' },
    ],
    kitItems: [
      { name: 'Blankets', icon: '🧣', required: true, alternatives: ['Dry towels', 'Jackets'] },
      { name: 'Mobile Phone', icon: '📱', required: true },
    ],
    quickTip: 'Secondary drowning can happen hours later. Always see a doctor.',
  },

  'seizures': {
    id: 'seizures',
    title: 'Seizures',
    description: 'Protecting and assisting someone during a fit',
    icon: '🧠',
    severity: 'medium',
    color: '#8B5CF6',
    steps: [
      { id: 1, title: 'Protect the Head', description: 'Place something soft (jacket/cushion) under their head.', icon: '🧥', audioText: 'Step 1: Place something soft under their head.' },
      { id: 2, title: 'Clear the Area', description: 'Move away hard or sharp objects that could cause injury.', icon: '🧹', audioText: 'Step 2: Move any sharp or hard objects away from them.' },
      { id: 3, title: 'Time the Seizure', description: 'Note when it started. If it lasts > 5 mins, call 112.', icon: '⏲️', audioText: 'Step 3: Note the time. Call 112 if it lasts more than five minutes.' },
      { id: 4, title: 'Do NOT Restrain', description: 'Do not hold them down or try to stop their movements.', icon: '🚫', audioText: 'Step 4: Do not hold them down or try to stop the movements.' },
      { id: 5, title: 'Recovery Position', description: 'Once shaking stops, gently roll them onto their side.', icon: '🛌', audioText: 'Step 5: Roll them onto their side once the shaking stops.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Cushion their head', icon: '✓' },
      { type: 'do', text: 'Loosen tight clothing around neck', icon: '✓' },
      { type: 'do', text: 'Stay until they are fully awake', icon: '✓' },
      { type: 'dont', text: 'Do NOT put anything in their mouth', icon: '✗' },
      { type: 'dont', text: 'Do NOT hold them down', icon: '✗' },
      { type: 'dont', text: 'Do NOT give water until fully alert', icon: '✗' },
    ],
    kitItems: [
      { name: 'Cushion/Jacket', icon: '🧥', required: true, alternatives: ['Folded cloth'] },
      { name: 'Watch', icon: '⌚', required: true },
    ],
    quickTip: 'Most seizures end on their own in 1-2 minutes.',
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
      { id: 2, title: 'Elevate Legs', description: 'Raise legs about 12 inches to help blood flow to brain.', icon: '🦵', audioText: 'Step 3: Raise legs about 12 inches.' },
      { id: 3, title: 'Loosen Clothing', description: 'Loosen belts, collars, or anything tight.', icon: '👕', audioText: 'Step 4: Loosen any tight clothing.' },
      { id: 4, title: 'Fresh Air', description: 'Open windows or fan the person.', icon: '💨', audioText: 'Step 5: Ensure they have plenty of fresh air.' },
      { id: 5, title: 'Monitor Recovery', description: 'They should wake within 1 minute. If not, call 112.', icon: '⏱️', duration: 60, audioText: 'Step 6: They should wake within a minute. Call help if not.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Lower safely to ground', icon: '✓' },
      { type: 'do', text: 'Lay on back and elevate legs', icon: '✓' },
      { type: 'dont', text: 'Do NOT slap or shake the person', icon: '✗' },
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
      { id: 2, title: 'Rest in Cool Area', description: 'Move to shade. Avoid direct sun.', icon: '🏠', audioText: 'Step 2: Move to a cool, shaded area.' },
      { id: 3, title: 'Sip Water', description: 'Drink water in small, frequent sips.', icon: '💧', audioText: 'Step 3: Drink water slowly.' },
      { id: 4, title: 'Cool Down', description: 'Apply cool cloth to forehead, neck, and wrists.', icon: '❄️', audioText: 'Step 4: Use cool cloths on the body.' },
      { id: 5, title: 'Rest 15-30 Minutes', description: 'Allow body temperature to regulate.', icon: '⏱️', duration: 900, audioText: 'Step 5: Rest for at least 30 minutes.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Stop and rest immediately', icon: '✓' },
      { type: 'do', text: 'Move to cool area', icon: '✓' },
      { type: 'do', text: 'Hydrate slowly', icon: '✓' },
      { type: 'dont', text: 'Do NOT ignore warning signs like chest pain', icon: '✗' },
      { type: 'dont', text: 'Do NOT resume activity quickly', icon: '✗' },
      { type: 'dont', text: 'Do NOT drink energy drinks/caffeine', icon: '✗' },
    ],
    kitItems: [
      { name: 'Water', icon: '💧', required: true, alternatives: ['Any water'] },
      { name: 'Electrolytes', icon: '🥤', required: false, alternatives: ['ORS', 'Coconut water'] },
    ],
    quickTip: 'Fatigue is a signal. Ignoring it leads to heatstroke.',
  },

  'dehydration': {
    id: 'dehydration',
    title: 'Dehydration',
    description: 'Signs, symptoms, and rehydration guidance',
    icon: '💧',
    severity: 'medium',
    color: '#0EA5E9',
    steps: [
      { id: 1, title: 'Recognize Signs', description: 'Thirst, dry mouth, dark urine, and lightheadedness.', icon: '🔍', audioText: 'Step 1: Check for dry mouth, dark urine, and dizziness.' },
      { id: 2, title: 'Small Sips', description: 'Sip water or ORS every few minutes. Do not gulp.', icon: '💧', audioText: 'Step 2: Sip water slowly. Do not gulp it down.' },
      { id: 3, title: 'Use ORS', description: 'Oral Rehydration Salts are better than plain water for severe cases.', icon: '📦', audioText: 'Step 3: Use ORS if available.' },
      { id: 4, title: 'Avoid Heat', description: 'Stay in a cool place while rehydrating.', icon: '🏠', audioText: 'Step 4: Stay in the shade.' },
      { id: 5, title: 'Monitor Urination', description: 'Seek help if no urination for 8 hours or confusion occurs.', icon: '🏥', audioText: 'Step 5: Seek medical help if conscious state changes.' },
    ],
    dosDonts: [
      { type: 'do', text: 'Drink small frequent sips', icon: '✓' },
      { type: 'do', text: 'Use ORS specifically', icon: '✓' },
      { type: 'do', text: 'Rest in cool environment', icon: '✓' },
      { type: 'dont', text: 'Do NOT drink soda or coffee', icon: '✗' },
      { type: 'dont', text: 'Do NOT ignore extreme thirst', icon: '✗' },
    ],
    kitItems: [
      { name: 'Water', icon: '💧', required: true },
      { name: 'ORS Packets', icon: '📦', required: true, alternatives: ['Homemade: 1L water, 6 tsp sugar, 0.5 tsp salt'] },
    ],
    quickTip: 'Urine should be light straw color. If it\'s dark, you are dehydrated.',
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
  'heart-attack': HeartPulse,
  'choking': Wind,
  'electric-shock': Zap,
  'drowning': Waves,
  'stroke': Brain,
  'seizures': Activity,
};

export function getEmergencyIcon(category: EmergencyCategory): LucideIcon {
  return emergencyIcons[category] || AlertCircle;
}
