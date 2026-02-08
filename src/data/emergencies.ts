/**
 * Emergency Data - Complete First-Aid Information
 * 
 * This file contains all emergency data including:
 * - Step-by-step first-aid instructions
 * - Do's and Don'ts for each emergency
 * - Required first-aid kit items with alternatives
 * - Timer configurations for monitoring
 * 
 * Data is structured for offline access and multi-language support.
 * The content follows WHO/Red Cross first-aid guidelines.
 */

import { EmergencyData, EmergencyCategory } from '@/types';

/**
 * Complete emergency data for all supported emergency types
 */
export const emergencyData: Record<EmergencyCategory, EmergencyData> = {
  'snake-bite': {
    id: 'snake-bite',
    title: 'Snake Bite',
    description: 'Immediate care for snake bites to prevent venom spread',
    icon: '🐍',
    severity: 'critical',
    color: '#7C3AED',
    steps: [
      {
        id: 1,
        title: 'Stay Calm',
        description: 'Keep the victim calm and still. Panic increases heart rate and spreads venom faster.',
        icon: '😌',
        audioText: 'Step 1: Keep the victim calm and still. Do not let them panic. Panic increases heart rate and spreads venom faster through the body.',
      },
      {
        id: 2,
        title: 'Call Emergency Services',
        description: 'Call 112 or local emergency number immediately. Mention snake bite.',
        icon: '📞',
        audioText: 'Step 2: Call emergency services immediately. Dial 112 or your local emergency number. Tell them it is a snake bite emergency.',
      },
      {
        id: 3,
        title: 'Immobilize the Limb',
        description: 'Keep the bitten area below heart level. Do not move the affected limb.',
        icon: '🦵',
        audioText: 'Step 3: Keep the bitten area below heart level. Immobilize the affected limb. Do not let the victim walk if bitten on the leg.',
      },
      {
        id: 4,
        title: 'Remove Jewelry',
        description: 'Remove rings, watches, or tight clothing near the bite before swelling starts.',
        icon: '💍',
        audioText: 'Step 4: Quickly remove any jewelry, watches, or tight clothing near the bite area before swelling begins.',
      },
      {
        id: 5,
        title: 'Clean the Wound',
        description: 'Gently clean the bite with water. Do not scrub or apply pressure.',
        icon: '💧',
        audioText: 'Step 5: Gently clean the snake bite wound with clean water. Do not scrub the wound or apply pressure.',
      },
      {
        id: 6,
        title: 'Monitor Vital Signs',
        description: 'Watch for breathing, consciousness, and signs of shock while waiting for help.',
        icon: '❤️',
        duration: 120,
        audioText: 'Step 6: Continuously monitor the victim for breathing, consciousness, and signs of shock. Keep them warm and comfortable while waiting for medical help.',
      },
    ],
    dosDonts: [
      { type: 'do', text: 'Keep the victim calm and still', icon: '✓' },
      { type: 'do', text: 'Call emergency services immediately', icon: '✓' },
      { type: 'do', text: 'Keep bite area below heart level', icon: '✓' },
      { type: 'do', text: 'Remove tight clothing and jewelry', icon: '✓' },
      { type: 'do', text: 'Note snake appearance if safely possible', icon: '✓' },
      { type: 'dont', text: 'Do NOT cut the wound', icon: '✗' },
      { type: 'dont', text: 'Do NOT suck out the venom', icon: '✗' },
      { type: 'dont', text: 'Do NOT apply ice or cold compress', icon: '✗' },
      { type: 'dont', text: 'Do NOT use a tourniquet', icon: '✗' },
      { type: 'dont', text: 'Do NOT give alcohol or medications', icon: '✗' },
    ],
    kitItems: [
      { name: 'Clean Water', icon: '💧', required: true, alternatives: ['Bottled water', 'Mineral water'] },
      { name: 'Clean Cloth', icon: '🧻', required: true, alternatives: ['Cotton cloth', 'Clean towel'] },
      { name: 'Splint', icon: '🦴', required: false, alternatives: ['Wooden stick', 'Rolled newspaper'] },
      { name: 'Bandage', icon: '🩹', required: false, alternatives: ['Clean cloth strips', 'Dupatta/scarf'] },
    ],
    timers: [
      {
        id: 'breathing-check',
        label: 'Check Breathing',
        intervalMinutes: 2,
        message: 'Check victim\'s breathing now',
        icon: '🫁',
        sound: true,
      },
      {
        id: 'consciousness',
        label: 'Check Consciousness',
        intervalMinutes: 3,
        message: 'Check if victim is conscious and responsive',
        icon: '👁️',
        sound: true,
      },
    ],
    quickTip: 'Remember: Most snake bites are from non-venomous snakes. Stay calm and get medical help.',
  },

  'burns': {
    id: 'burns',
    title: 'Burns',
    description: 'First-aid treatment for thermal, chemical, and electrical burns',
    icon: '🔥',
    severity: 'high',
    color: '#EA580C',
    steps: [
      {
        id: 1,
        title: 'Stop the Burning',
        description: 'Remove the person from the heat source. Put out flames if present.',
        icon: '🛑',
        audioText: 'Step 1: Immediately remove the person from the source of the burn. If clothes are on fire, tell them to stop, drop, and roll.',
      },
      {
        id: 2,
        title: 'Cool the Burn',
        description: 'Run cool (not cold) water over the burn for at least 10-20 minutes.',
        icon: '🚿',
        duration: 600,
        audioText: 'Step 2: Run cool water over the burned area for 10 to 20 minutes. Do not use ice or very cold water as it can damage tissue.',
      },
      {
        id: 3,
        title: 'Remove Clothing',
        description: 'Carefully remove clothing and jewelry near the burn unless stuck to skin.',
        icon: '👕',
        audioText: 'Step 3: Carefully remove any clothing and jewelry near the burned area. Do not pull anything that is stuck to the skin.',
      },
      {
        id: 4,
        title: 'Cover the Burn',
        description: 'Cover with a clean, non-fluffy material like cling film or a clean cloth.',
        icon: '🩹',
        audioText: 'Step 4: Cover the burn with a clean, non-fluffy material. Cling film works well, or use a clean cloth. Do not apply butter or toothpaste.',
      },
      {
        id: 5,
        title: 'Prevent Shock',
        description: 'Keep the victim warm with a blanket. Elevate burned limbs if possible.',
        icon: '🛏️',
        audioText: 'Step 5: Keep the person warm with a clean blanket to prevent shock. If possible, elevate the burned limbs above heart level.',
      },
      {
        id: 6,
        title: 'Seek Medical Help',
        description: 'Get medical help for large burns, burns on face/hands/joints, or chemical burns.',
        icon: '🏥',
        audioText: 'Step 6: Seek immediate medical help for burns larger than the victim\'s palm, burns on face, hands, or joints, or any chemical or electrical burns.',
      },
    ],
    dosDonts: [
      { type: 'do', text: 'Cool the burn with running water', icon: '✓' },
      { type: 'do', text: 'Cover with clean, non-stick material', icon: '✓' },
      { type: 'do', text: 'Remove jewelry before swelling', icon: '✓' },
      { type: 'do', text: 'Keep the person warm', icon: '✓' },
      { type: 'dont', text: 'Do NOT use ice or very cold water', icon: '✗' },
      { type: 'dont', text: 'Do NOT apply butter, oil, or toothpaste', icon: '✗' },
      { type: 'dont', text: 'Do NOT burst blisters', icon: '✗' },
      { type: 'dont', text: 'Do NOT remove stuck clothing', icon: '✗' },
      { type: 'dont', text: 'Do NOT use fluffy materials on burns', icon: '✗' },
    ],
    kitItems: [
      { name: 'Clean Water', icon: '💧', required: true, alternatives: ['Tap water', 'Bottled water'] },
      { name: 'Cling Film', icon: '📦', required: true, alternatives: ['Clean plastic bag', 'Non-fluffy cloth'] },
      { name: 'Clean Bandage', icon: '🩹', required: false, alternatives: ['Clean cloth', 'Cotton sheet'] },
      { name: 'Burn Gel', icon: '🧴', required: false, alternatives: ['Aloe vera gel', 'Cool water'] },
    ],
    timers: [
      {
        id: 'cooling-timer',
        label: 'Cooling Duration',
        intervalMinutes: 10,
        message: 'Continue cooling for at least 10 more minutes if burn is severe',
        icon: '❄️',
        sound: true,
      },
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
      {
        id: 1,
        title: 'Move to Cool Area',
        description: 'Move the person to a shaded or air-conditioned area immediately.',
        icon: '🏠',
        audioText: 'Step 1: Move the person to a cool, shaded area immediately. If indoors, move them to an air-conditioned room.',
      },
      {
        id: 2,
        title: 'Call Emergency Services',
        description: 'Call 112 immediately. Heatstroke is a medical emergency.',
        icon: '📞',
        audioText: 'Step 2: Call emergency services immediately. Dial 112. Heatstroke is a life-threatening emergency that requires immediate medical attention.',
      },
      {
        id: 3,
        title: 'Remove Excess Clothing',
        description: 'Remove unnecessary clothing to help cool the body.',
        icon: '👕',
        audioText: 'Step 3: Remove any excess clothing from the person to help their body cool down faster.',
      },
      {
        id: 4,
        title: 'Cool the Body Rapidly',
        description: 'Apply cold water or ice packs to neck, armpits, and groin. Fan the person.',
        icon: '❄️',
        audioText: 'Step 4: Cool the body rapidly. Apply cold water or ice packs to the neck, armpits, and groin area. Fan the person continuously.',
      },
      {
        id: 5,
        title: 'Hydrate if Conscious',
        description: 'If the person is conscious and alert, give small sips of cool water.',
        icon: '💧',
        audioText: 'Step 5: If the person is conscious and able to swallow, give them small sips of cool water. Do not give fluids if they are unconscious.',
      },
      {
        id: 6,
        title: 'Monitor Continuously',
        description: 'Watch for breathing problems, seizures, or loss of consciousness.',
        icon: '👁️',
        duration: 60,
        audioText: 'Step 6: Continuously monitor the person for any changes. Watch for breathing problems, seizures, or loss of consciousness. Be ready to perform CPR if needed.',
      },
    ],
    dosDonts: [
      { type: 'do', text: 'Move to cool/shaded area immediately', icon: '✓' },
      { type: 'do', text: 'Remove excess clothing', icon: '✓' },
      { type: 'do', text: 'Apply cold water/ice to key areas', icon: '✓' },
      { type: 'do', text: 'Fan the person continuously', icon: '✓' },
      { type: 'do', text: 'Give water if conscious', icon: '✓' },
      { type: 'dont', text: 'Do NOT give fluids to unconscious person', icon: '✗' },
      { type: 'dont', text: 'Do NOT leave the person alone', icon: '✗' },
      { type: 'dont', text: 'Do NOT delay calling for help', icon: '✗' },
      { type: 'dont', text: 'Do NOT put person in cold bath alone', icon: '✗' },
    ],
    kitItems: [
      { name: 'Cold Water', icon: '💧', required: true, alternatives: ['Any cool liquid', 'Water bottles'] },
      { name: 'Ice Packs', icon: '🧊', required: true, alternatives: ['Frozen vegetables', 'Ice cubes in cloth'] },
      { name: 'Fan', icon: '🌀', required: true, alternatives: ['Newspaper', 'Any flat object'] },
      { name: 'Wet Towels', icon: '🧻', required: false, alternatives: ['Wet cloth', 'Wet dupatta'] },
    ],
    timers: [
      {
        id: 'hydration',
        label: 'Hydration Reminder',
        intervalMinutes: 5,
        message: 'Offer small sips of water if conscious',
        icon: '💧',
        sound: true,
      },
      {
        id: 'consciousness-check',
        label: 'Check Consciousness',
        intervalMinutes: 2,
        message: 'Check if person is responsive',
        icon: '👁️',
        sound: true,
      },
    ],
    quickTip: 'Cool the body as quickly as possible. Every minute counts in heatstroke.',
  },

  'fractures': {
    id: 'fractures',
    title: 'Fractures',
    description: 'First-aid for broken bones and suspected fractures',
    icon: '🦴',
    severity: 'high',
    color: '#0891B2',
    steps: [
      {
        id: 1,
        title: 'Keep the Person Still',
        description: 'Do not move the person unless absolutely necessary. Movement can worsen the injury.',
        icon: '🛑',
        audioText: 'Step 1: Keep the person still and calm. Do not move them unless there is immediate danger. Movement can worsen a fracture.',
      },
      {
        id: 2,
        title: 'Call Emergency Services',
        description: 'Call 112 for severe fractures, especially if spine, pelvis, or skull is affected.',
        icon: '📞',
        audioText: 'Step 2: Call emergency services if the fracture is severe, involves the spine, pelvis, or skull, or if bone is visible.',
      },
      {
        id: 3,
        title: 'Immobilize the Area',
        description: 'Support the injured limb in the position found. Do not try to straighten it.',
        icon: '✋',
        audioText: 'Step 3: Support the injured area in the position you found it. Do not try to straighten or realign the bone.',
      },
      {
        id: 4,
        title: 'Apply a Splint',
        description: 'If trained, apply a splint above and below the fracture site using available materials.',
        icon: '🦵',
        audioText: 'Step 4: If you know how, apply a splint above and below the fracture site. You can use sticks, cardboard, or rolled newspapers.',
      },
      {
        id: 5,
        title: 'Apply Cold Pack',
        description: 'Apply ice wrapped in cloth to reduce swelling. Never apply ice directly to skin.',
        icon: '🧊',
        duration: 900,
        audioText: 'Step 5: Apply an ice pack wrapped in cloth to reduce swelling. Apply for 15 to 20 minutes at a time. Never apply ice directly to skin.',
      },
      {
        id: 6,
        title: 'Treat for Shock',
        description: 'Keep the person warm and comfortable. Lay them down if no spine injury is suspected.',
        icon: '🛏️',
        audioText: 'Step 6: Keep the person warm and comfortable to prevent shock. If there is no spine injury, lay them down with legs slightly elevated.',
      },
    ],
    dosDonts: [
      { type: 'do', text: 'Keep the person still and calm', icon: '✓' },
      { type: 'do', text: 'Support the limb in position found', icon: '✓' },
      { type: 'do', text: 'Apply ice wrapped in cloth', icon: '✓' },
      { type: 'do', text: 'Immobilize joints above and below', icon: '✓' },
      { type: 'dont', text: 'Do NOT move the person unnecessarily', icon: '✗' },
      { type: 'dont', text: 'Do NOT try to straighten the bone', icon: '✗' },
      { type: 'dont', text: 'Do NOT apply ice directly to skin', icon: '✗' },
      { type: 'dont', text: 'Do NOT let them eat or drink (surgery may be needed)', icon: '✗' },
    ],
    kitItems: [
      { name: 'Splint Material', icon: '🦴', required: true, alternatives: ['Wooden sticks', 'Cardboard', 'Rolled newspaper'] },
      { name: 'Bandages', icon: '🩹', required: true, alternatives: ['Cloth strips', 'Scarf', 'Belt'] },
      { name: 'Ice Pack', icon: '🧊', required: true, alternatives: ['Frozen vegetables', 'Ice in plastic bag'] },
      { name: 'Blanket', icon: '🛏️', required: false, alternatives: ['Jacket', 'Large cloth'] },
    ],
    timers: [
      {
        id: 'ice-timing',
        label: 'Ice Pack Timing',
        intervalMinutes: 20,
        message: 'Remove ice pack. Rest for 20 minutes before reapplying.',
        icon: '🧊',
        sound: true,
      },
    ],
    quickTip: 'Never try to push a bone back in place. Stabilize and wait for medical help.',
  },

  'choking': {
    id: 'choking',
    title: 'Choking',
    description: 'Emergency response for choking in adults and children',
    icon: '😰',
    severity: 'critical',
    color: '#9333EA',
    steps: [
      {
        id: 1,
        title: 'Assess the Situation',
        description: 'Ask "Are you choking?" If person cannot speak, cough, or breathe, begin first aid.',
        icon: '❓',
        audioText: 'Step 1: Ask the person if they are choking. If they cannot speak, cough, or breathe, or are making high-pitched sounds, begin choking first aid immediately.',
      },
      {
        id: 2,
        title: 'Call for Help',
        description: 'Have someone call 112 while you begin the Heimlich maneuver.',
        icon: '📞',
        audioText: 'Step 2: Have someone call emergency services at 112 while you begin helping the choking victim.',
      },
      {
        id: 3,
        title: 'Give Back Blows',
        description: 'Stand behind, give 5 sharp blows between shoulder blades with heel of hand.',
        icon: '✋',
        audioText: 'Step 3: Stand behind the person, lean them forward, and give 5 sharp blows between their shoulder blades using the heel of your hand.',
      },
      {
        id: 4,
        title: 'Perform Abdominal Thrusts',
        description: 'Place fist above navel, grasp with other hand, give 5 quick upward thrusts.',
        icon: '🤜',
        audioText: 'Step 4: Stand behind the person, place your fist just above their navel, grasp it with your other hand, and give 5 quick upward thrusts.',
      },
      {
        id: 5,
        title: 'Repeat Until Clear',
        description: 'Alternate between 5 back blows and 5 abdominal thrusts until object is expelled.',
        icon: '🔄',
        audioText: 'Step 5: Continue alternating between 5 back blows and 5 abdominal thrusts until the object is expelled or the person becomes unconscious.',
      },
      {
        id: 6,
        title: 'If Unconscious, Begin CPR',
        description: 'If person becomes unconscious, lower to ground and begin CPR. Check mouth for object.',
        icon: '❤️',
        audioText: 'Step 6: If the person becomes unconscious, carefully lower them to the ground and begin CPR. Before giving breaths, look in the mouth and remove any visible object.',
      },
    ],
    dosDonts: [
      { type: 'do', text: 'Act quickly - choking is life-threatening', icon: '✓' },
      { type: 'do', text: 'Give 5 back blows then 5 abdominal thrusts', icon: '✓' },
      { type: 'do', text: 'Call emergency services', icon: '✓' },
      { type: 'do', text: 'Begin CPR if person goes unconscious', icon: '✓' },
      { type: 'dont', text: 'Do NOT perform Heimlich on infants', icon: '✗' },
      { type: 'dont', text: 'Do NOT do blind finger sweeps', icon: '✗' },
      { type: 'dont', text: 'Do NOT give water during choking', icon: '✗' },
      { type: 'dont', text: 'Do NOT slap the back if person is coughing effectively', icon: '✗' },
    ],
    kitItems: [
      { name: 'Phone', icon: '📱', required: true, alternatives: ['Landline', 'Neighbor\'s phone'] },
    ],
    quickTip: 'If someone is coughing forcefully, encourage them to keep coughing. Only intervene if they cannot cough, speak, or breathe.',
  },

  'heart-attack': {
    id: 'heart-attack',
    title: 'Heart Attack',
    description: 'Emergency response for suspected heart attack',
    icon: '❤️',
    severity: 'critical',
    color: '#DC2626',
    steps: [
      {
        id: 1,
        title: 'Call Emergency Services',
        description: 'Call 112 immediately. Say "suspected heart attack" clearly.',
        icon: '📞',
        audioText: 'Step 1: Call emergency services immediately. Dial 112 and clearly say suspected heart attack. Do not wait to see if symptoms improve.',
      },
      {
        id: 2,
        title: 'Help Them Sit',
        description: 'Help the person sit in a comfortable position. Semi-reclined with knees bent is ideal.',
        icon: '🪑',
        audioText: 'Step 2: Help the person sit in a comfortable position. A semi-reclined position with knees bent puts less strain on the heart.',
      },
      {
        id: 3,
        title: 'Loosen Clothing',
        description: 'Loosen any tight clothing, especially around the neck and chest.',
        icon: '👔',
        audioText: 'Step 3: Loosen any tight clothing around the neck and chest to help them breathe more easily.',
      },
      {
        id: 4,
        title: 'Give Aspirin if Available',
        description: 'If not allergic and can swallow, give one adult aspirin (300mg) to chew slowly.',
        icon: '💊',
        warning: 'Only if not allergic to aspirin and can swallow safely',
        audioText: 'Step 4: If the person is not allergic to aspirin and can swallow safely, give them one adult aspirin to chew slowly. This is usually 300 milligrams.',
      },
      {
        id: 5,
        title: 'Stay Calm and Reassure',
        description: 'Keep the person calm. Reassure them that help is on the way.',
        icon: '😌',
        audioText: 'Step 5: Keep the person calm and reassure them that help is on the way. Panic can worsen the heart attack.',
      },
      {
        id: 6,
        title: 'Be Ready for CPR',
        description: 'If person becomes unconscious and stops breathing, begin CPR immediately.',
        icon: '🫁',
        audioText: 'Step 6: Monitor the person continuously. If they become unconscious and stop breathing normally, begin CPR immediately. Push hard and fast on the center of the chest.',
      },
    ],
    dosDonts: [
      { type: 'do', text: 'Call emergency services immediately', icon: '✓' },
      { type: 'do', text: 'Keep the person calm and still', icon: '✓' },
      { type: 'do', text: 'Give aspirin if not allergic', icon: '✓' },
      { type: 'do', text: 'Be prepared to perform CPR', icon: '✓' },
      { type: 'dont', text: 'Do NOT let them walk or exert', icon: '✗' },
      { type: 'dont', text: 'Do NOT give food or water', icon: '✗' },
      { type: 'dont', text: 'Do NOT wait for symptoms to pass', icon: '✗' },
      { type: 'dont', text: 'Do NOT give aspirin if allergic', icon: '✗' },
    ],
    kitItems: [
      { name: 'Aspirin (300mg)', icon: '💊', required: true, alternatives: ['Disprin'] },
      { name: 'Phone', icon: '📱', required: true, alternatives: [] },
      { name: 'Blanket', icon: '🛏️', required: false, alternatives: ['Jacket', 'Warm cloth'] },
    ],
    timers: [
      {
        id: 'consciousness-check',
        label: 'Check Consciousness',
        intervalMinutes: 1,
        message: 'Check if person is conscious and breathing',
        icon: '👁️',
        sound: true,
      },
    ],
    quickTip: 'Time is critical. The faster treatment begins, the better the outcome. Do not wait!',
  },

  'drowning': {
    id: 'drowning',
    title: 'Drowning',
    description: 'Emergency rescue and first-aid for drowning victims',
    icon: '🌊',
    severity: 'critical',
    color: '#0EA5E9',
    steps: [
      {
        id: 1,
        title: 'Ensure Your Safety',
        description: 'Do not enter water unless trained. Reach or throw something to them first.',
        icon: '⚠️',
        audioText: 'Step 1: Ensure your own safety first. Do not jump into the water unless you are a trained swimmer. Try to reach the person with a pole, rope, or throw a flotation device.',
      },
      {
        id: 2,
        title: 'Call Emergency Services',
        description: 'Call 112 immediately for emergency rescue and medical help.',
        icon: '📞',
        audioText: 'Step 2: Call emergency services immediately. Dial 112 for rescue and medical assistance.',
      },
      {
        id: 3,
        title: 'Get Them Out of Water',
        description: 'Once safe, remove from water keeping their head lower than chest if possible.',
        icon: '🏊',
        audioText: 'Step 3: Once it is safe, remove the person from the water. If possible, keep their head lower than their chest to help water drain.',
      },
      {
        id: 4,
        title: 'Check Responsiveness',
        description: 'Tap shoulders and shout. Check for breathing for no more than 10 seconds.',
        icon: '👋',
        audioText: 'Step 4: Tap the person\'s shoulders and shout to check if they respond. Look, listen, and feel for normal breathing for no more than 10 seconds.',
      },
      {
        id: 5,
        title: 'Begin CPR if Needed',
        description: 'If not breathing normally, give 5 rescue breaths then start CPR (30 compressions, 2 breaths).',
        icon: '❤️',
        audioText: 'Step 5: If the person is not breathing normally, give 5 rescue breaths first, then begin CPR. Do 30 chest compressions followed by 2 rescue breaths. Continue until help arrives.',
      },
      {
        id: 6,
        title: 'Recovery Position',
        description: 'If breathing but unconscious, place in recovery position. Keep them warm.',
        icon: '🛏️',
        audioText: 'Step 6: If the person starts breathing but is unconscious, place them in the recovery position on their side. Keep them warm with blankets and monitor until help arrives.',
      },
    ],
    dosDonts: [
      { type: 'do', text: 'Prioritize your own safety first', icon: '✓' },
      { type: 'do', text: 'Call for emergency help immediately', icon: '✓' },
      { type: 'do', text: 'Start rescue breaths before CPR', icon: '✓' },
      { type: 'do', text: 'Keep the victim warm after rescue', icon: '✓' },
      { type: 'dont', text: 'Do NOT jump in if you cannot swim', icon: '✗' },
      { type: 'dont', text: 'Do NOT try to drain water from lungs', icon: '✗' },
      { type: 'dont', text: 'Do NOT give up CPR too early', icon: '✗' },
      { type: 'dont', text: 'Do NOT leave victim alone after rescue', icon: '✗' },
    ],
    kitItems: [
      { name: 'Flotation Device', icon: '🛟', required: true, alternatives: ['Empty bottles', 'Cooler', 'Ball'] },
      { name: 'Rope', icon: '🪢', required: true, alternatives: ['Extension cord', 'Cloth tied together'] },
      { name: 'Blanket', icon: '🛏️', required: true, alternatives: ['Towels', 'Jackets'] },
      { name: 'Phone', icon: '📱', required: true, alternatives: [] },
    ],
    quickTip: 'Remember: Reach, Throw, Row, then Go. Only enter water as last resort.',
  },

  'electric-shock': {
    id: 'electric-shock',
    title: 'Electric Shock',
    description: 'First-aid for electrical injuries and electrocution',
    icon: '⚡',
    severity: 'critical',
    color: '#FBBF24',
    steps: [
      {
        id: 1,
        title: 'Disconnect Power Source',
        description: 'Turn off the power at the main switch. Do NOT touch the victim if still in contact.',
        icon: '🔌',
        warning: 'Do NOT touch the victim if still connected to power source',
        audioText: 'Step 1: Turn off the power at the main switch or fuse box. Do NOT touch the victim if they are still in contact with the electrical source.',
      },
      {
        id: 2,
        title: 'Call Emergency Services',
        description: 'Call 112 immediately. Electrical injuries can have hidden internal damage.',
        icon: '📞',
        audioText: 'Step 2: Call emergency services immediately at 112. Electrical injuries can cause serious internal damage that is not visible.',
      },
      {
        id: 3,
        title: 'Separate if Safe',
        description: 'If power cannot be turned off, use a dry wooden object to push person away from source.',
        icon: '🪵',
        audioText: 'Step 3: If you cannot turn off the power, use a dry non-conducting object like a wooden chair, broom handle, or dry rope to push the person away from the source.',
      },
      {
        id: 4,
        title: 'Check Responsiveness',
        description: 'Once safe, check if person is conscious and breathing normally.',
        icon: '👋',
        audioText: 'Step 4: Once the person is away from the power source, check if they are conscious and breathing normally.',
      },
      {
        id: 5,
        title: 'Begin CPR if Needed',
        description: 'If not breathing or no pulse, begin CPR immediately.',
        icon: '❤️',
        audioText: 'Step 5: If the person is not breathing or has no pulse, begin CPR immediately. Push hard and fast on the center of the chest.',
      },
      {
        id: 6,
        title: 'Treat Burns',
        description: 'Cover any burns with clean, dry cloth. Do not apply water to electrical burns.',
        icon: '🩹',
        audioText: 'Step 6: Cover any visible burns with a clean, dry cloth. Do not apply water or any creams to electrical burns. Wait for medical professionals.',
      },
    ],
    dosDonts: [
      { type: 'do', text: 'Turn off power before approaching', icon: '✓' },
      { type: 'do', text: 'Use dry non-conducting materials', icon: '✓' },
      { type: 'do', text: 'Call emergency services immediately', icon: '✓' },
      { type: 'do', text: 'Be prepared to perform CPR', icon: '✓' },
      { type: 'dont', text: 'Do NOT touch victim if still connected', icon: '✗' },
      { type: 'dont', text: 'Do NOT use wet or metal objects', icon: '✗' },
      { type: 'dont', text: 'Do NOT apply water to electrical burns', icon: '✗' },
      { type: 'dont', text: 'Do NOT move them if spinal injury suspected', icon: '✗' },
    ],
    kitItems: [
      { name: 'Dry Wooden Object', icon: '🪵', required: true, alternatives: ['Dry plastic chair', 'Rubber mat'] },
      { name: 'Dry Cloth', icon: '🧻', required: true, alternatives: ['Dry bandage', 'Clean dry sheet'] },
      { name: 'Phone', icon: '📱', required: true, alternatives: [] },
    ],
    timers: [
      {
        id: 'consciousness-check',
        label: 'Check Consciousness',
        intervalMinutes: 1,
        message: 'Check if person is conscious and breathing',
        icon: '👁️',
        sound: true,
      },
    ],
    quickTip: 'Your safety first! Never touch someone who is still in contact with electricity.',
  },
};

/**
 * Get all emergency categories for the selection screen
 */
export function getEmergencyCategories(): EmergencyData[] {
  return Object.values(emergencyData);
}

/**
 * Get emergency data by category ID
 */
export function getEmergencyById(id: EmergencyCategory): EmergencyData | undefined {
  return emergencyData[id];
}

/**
 * Get emergency numbers (India-specific)
 */
export const emergencyNumbers = {
  general: '112',
  police: '100',
  ambulance: '102',
  fire: '101',
  women: '1091',
  child: '1098',
};

/**
 * Alias for backward compatibility
 */
export const emergencies = emergencyData;

/**
 * Get emergency icon component by category
 */
import {
  Bug,
  Flame,
  Sun,
  Bone,
  AlertCircle,
  Heart,
  Waves,
  Zap,
  LucideIcon,
} from 'lucide-react';

const emergencyIcons: Record<EmergencyCategory, LucideIcon> = {
  'snake-bite': Bug,
  'burns': Flame,
  'heatstroke': Sun,
  'fractures': Bone,
  'choking': AlertCircle,
  'heart-attack': Heart,
  'drowning': Waves,
  'electric-shock': Zap,
};

export function getEmergencyIcon(category: EmergencyCategory): LucideIcon {
  return emergencyIcons[category] || AlertCircle;
}
