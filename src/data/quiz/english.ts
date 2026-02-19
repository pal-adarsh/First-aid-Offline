export interface QuizQuestion {
  id: string;
  category: string;
  categoryIcon: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  type: 'mcq' | 'true-false' | 'do-dont';
}

export const englishQuizQuestions: QuizQuestion[] = [
  // Snake Bite
  {
    id: 'sb1',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'What should you do first when someone is bitten by a snake?',
    options: [
      'Suck out the venom',
      'Keep the victim calm and still',
      'Apply a tight tourniquet',
      'Cut the wound',
    ],
    correctAnswer: 1,
    explanation:
      'Keeping calm prevents increased heart rate which would spread venom faster. Never suck venom or cut the wound.',
    type: 'mcq',
  },
  {
    id: 'sb2',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'You should apply ice directly on a snake bite wound.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Ice can cause additional tissue damage. Keep the bite area below heart level instead.',
    type: 'true-false',
  },
  {
    id: 'sb3',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'Where should the bitten area be positioned?',
    options: [
      'Above heart level',
      'At heart level',
      'Below heart level',
      'Position does not matter',
    ],
    correctAnswer: 2,
    explanation:
      'Keeping the bite below heart level slows venom circulation through the body.',
    type: 'mcq',
  },

  // Burns
  {
    id: 'b1',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'For how long should you cool a burn with running water?',
    options: ['1-2 minutes', '5 minutes', '10-20 minutes', '30+ minutes'],
    correctAnswer: 2,
    explanation:
      'Cool running water for 10-20 minutes helps reduce tissue damage. Not too short, not too long.',
    type: 'mcq',
  },
  {
    id: 'b2',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'Applying butter or oil to a burn is an effective first aid treatment.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never apply butter, oil, or toothpaste. These trap heat and increase damage. Use cool water.',
    type: 'true-false',
  },
  {
    id: 'b3',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'What should you NOT do when treating a burn?',
    options: [
      'Run cool water over the burn',
      'Remove jewelry near the burn',
      'Burst any blisters',
      'Cover with cling film',
    ],
    correctAnswer: 2,
    explanation:
      'Never burst blisters as they protect against infection. Let them heal naturally.',
    type: 'mcq',
  },

  // Heatstroke
  {
    id: 'h1',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'Which of these is a symptom of heatstroke?',
    options: [
      'Cold, clammy skin',
      'Hot, dry skin and confusion',
      'Low heart rate',
      'Excessive sweating',
    ],
    correctAnswer: 1,
    explanation:
      'Heatstroke causes hot, dry skin, confusion, rapid heartbeat. Unlike heat exhaustion, sweating often stops.',
    type: 'mcq',
  },
  {
    id: 'h2',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'Heatstroke is a life-threatening medical emergency.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True! Heatstroke can be fatal. Call 112 immediately and cool the person rapidly.',
    type: 'true-false',
  },
  {
    id: 'h3',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'Where should you apply ice packs for rapid cooling?',
    options: [
      'Forehead only',
      'Neck, armpits, and groin',
      'Chest and stomach',
      'Hands and feet',
    ],
    correctAnswer: 1,
    explanation:
      'Apply ice to neck, armpits, and groin where major blood vessels are close to the skin surface.',
    type: 'mcq',
  },

  // Fractures
  {
    id: 'f1',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'What does R.I.C.E. stand for in first aid?',
    options: [
      'Run, Ice, Call, Elevate',
      'Rest, Ice, Compression, Elevation',
      'Rest, Immobilize, Cover, Elevate',
      'Reduce, Inspect, Clean, Evaluate',
    ],
    correctAnswer: 1,
    explanation:
      'R.I.C.E. = Rest, Ice, Compression, Elevation. Standard treatment for sprains and minor injuries.',
    type: 'mcq',
  },
  {
    id: 'f2',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'You should try to straighten a fractured limb before applying a splint.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never try to straighten a fracture. Support it in the position found to prevent further damage.',
    type: 'true-false',
  },
  {
    id: 'f3',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'How long should you apply ice for a suspected fracture?',
    options: ['5 minutes', '15-20 minutes', '1 hour', 'Do not apply ice'],
    correctAnswer: 1,
    explanation:
      'Apply ice wrapped in cloth for 15-20 minutes. Never apply ice directly to skin.',
    type: 'mcq',
  },

  // Bleeding
  {
    id: 'bl1',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'What is the first step to control severe bleeding?',
    options: [
      'Apply a tourniquet',
      'Apply direct pressure with a clean cloth',
      'Wash the wound thoroughly',
      'Remove any debris from the wound',
    ],
    correctAnswer: 1,
    explanation:
      'Direct pressure is the most effective way to stop bleeding. Press firmly and do not lift to check.',
    type: 'mcq',
  },
  {
    id: 'bl2',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'If blood soaks through the bandage, you should remove it and apply a new one.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never remove the first bandage as it disrupts clotting. Add more layers on top instead.',
    type: 'true-false',
  },
  {
    id: 'bl3',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'How should you position a bleeding limb if there is no fracture?',
    options: [
      'Below heart level',
      'At heart level',
      'Above heart level',
      'Position does not matter',
    ],
    correctAnswer: 2,
    explanation:
      'Elevating the wound above heart level helps reduce blood flow to the area and slow bleeding.',
    type: 'mcq',
  },

  // Fainting
  {
    id: 'fa1',
    category: 'Fainting',
    categoryIcon: '😵',
    question: 'When someone faints, you should immediately pour water on their face.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never pour water on face. Lay them on back, raise legs about 12 inches, and loosen tight clothing.',
    type: 'true-false',
  },
  {
    id: 'fa2',
    category: 'Fainting',
    categoryIcon: '😵',
    question: 'How should you position someone who has fainted?',
    options: [
      'Seated upright',
      'On their back with legs elevated',
      'On their stomach',
      'Standing with support',
    ],
    correctAnswer: 1,
    explanation:
      'Laying on back with legs elevated helps blood flow return to the brain.',
    type: 'mcq',
  },

  // Fatigue
  {
    id: 'ft1',
    category: 'Fatigue',
    categoryIcon: '😰',
    question: 'What is the first thing to do for someone experiencing physical exhaustion?',
    options: [
      'Give them energy drinks',
      'Stop all activity and rest in a cool area',
      'Have them walk around slowly',
      'Apply cold water to their face',
    ],
    correctAnswer: 1,
    explanation:
      'Stop activity immediately and move to a cool, shaded area. Hydrate slowly with small sips.',
    type: 'mcq',
  },

  // Dehydration
  {
    id: 'd1',
    category: 'Dehydration',
    categoryIcon: '💧',
    question: 'What is the best treatment for dehydration?',
    options: [
      'Drink a large amount of water quickly',
      'Oral Rehydration Solution (ORS)',
      'Coffee or tea',
      'Alcohol',
    ],
    correctAnswer: 1,
    explanation:
      'ORS is the most effective treatment. If unavailable, use: 1L water + 6 tsp sugar + ½ tsp salt.',
    type: 'mcq',
  },
  {
    id: 'd2',
    category: 'Dehydration',
    categoryIcon: '💧',
    question: 'Dark urine is a sign of good hydration.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Dark urine indicates dehydration. Well-hydrated urine should be pale yellow to clear.',
    type: 'true-false',
  },

  // Choking
  {
    id: 'ch1',
    category: 'Choking',
    categoryIcon: '🫁',
    question: 'What should you do first if someone is choking but can still cough?',
    options: [
      'Immediately perform the Heimlich maneuver',
      'Encourage them to keep coughing',
      'Slap their back hard',
      'Give them water to drink',
    ],
    correctAnswer: 1,
    explanation:
      'If they can cough, their airway is not completely blocked. Encourage coughing - it\'s the most effective way to dislodge the object.',
    type: 'mcq',
  },
  {
    id: 'ch2',
    category: 'Choking',
    categoryIcon: '🫁',
    question: 'Where should you place your fist for the Heimlich maneuver?',
    options: [
      'On the chest',
      'On the throat',
      'Just above the navel (belly button)',
      'Between the shoulder blades',
    ],
    correctAnswer: 2,
    explanation:
      'Place your fist just above the navel and below the ribcage. Give quick upward thrusts.',
    type: 'mcq',
  },
  {
    id: 'ch3',
    category: 'Choking',
    categoryIcon: '🫁',
    question: 'You should give water to a choking person to help them swallow.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never give water to a choking person. It can make the situation worse by forcing the obstruction deeper.',
    type: 'true-false',
  },

  // Heart Attack
  {
    id: 'ha1',
    category: 'Heart Attack',
    categoryIcon: '❤️',
    question: 'What is the first thing you should do if someone is having a heart attack?',
    options: [
      'Give them water',
      'Call emergency services (112 in India)',
      'Make them walk around',
      'Give them food',
    ],
    correctAnswer: 1,
    explanation:
      'Call emergency services immediately! Time is critical in a heart attack. Every minute counts.',
    type: 'mcq',
  },
  {
    id: 'ha2',
    category: 'Heart Attack',
    categoryIcon: '❤️',
    question: 'What position should a conscious heart attack victim be in?',
    options: [
      'Lying flat on their back',
      'Sitting up in a comfortable position',
      'Standing',
      'On their stomach',
    ],
    correctAnswer: 1,
    explanation:
      'Help them sit in a comfortable position, preferably in a W position (knees bent, back supported). This reduces strain on the heart.',
    type: 'mcq',
  },
  {
    id: 'ha3',
    category: 'Heart Attack',
    categoryIcon: '❤️',
    question: 'Aspirin can be helpful during a heart attack if the person is not allergic.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. Aspirin (300mg chewed) can help by preventing blood clots from getting bigger. Always ask about allergies first.',
    type: 'true-false',
  },

  // Drowning
  {
    id: 'dr1',
    category: 'Drowning',
    categoryIcon: '🌊',
    question: 'What is the first priority after rescuing a drowning person?',
    options: [
      'Check for pulse and breathing',
      'Dry them off completely',
      'Give them something to eat',
      'Make them vomit water',
    ],
    correctAnswer: 0,
    explanation:
      'Check for breathing and pulse immediately. If absent, start CPR. Time is critical.',
    type: 'mcq',
  },
  {
    id: 'dr2',
    category: 'Drowning',
    categoryIcon: '🌊',
    question: 'You should try to make a drowning victim vomit the water they swallowed.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never try to force vomiting. Focus on breathing and CPR if needed. The body will naturally expel water if necessary.',
    type: 'true-false',
  },
  {
    id: 'dr3',
    category: 'Drowning',
    categoryIcon: '🌊',
    question: 'What should you do if a drowning person is not breathing?',
    options: [
      'Wait for them to cough up water',
      'Start CPR immediately',
      'Give them water to drink',
      'Put them in recovery position',
    ],
    correctAnswer: 1,
    explanation:
      'Begin CPR immediately if not breathing. Give 5 initial rescue breaths before starting chest compressions for drowning victims.',
    type: 'mcq',
  },

  // Electric Shock
  {
    id: 'es1',
    category: 'Electric Shock',
    categoryIcon: '⚡',
    question: 'What is the FIRST thing you must do before helping an electric shock victim?',
    options: [
      'Touch them to check if they are okay',
      'Switch off the power source',
      'Pour water on them',
      'Start CPR immediately',
    ],
    correctAnswer: 1,
    explanation:
      'Never touch the victim until the power source is OFF! You could become a victim too. Safety first!',
    type: 'mcq',
  },
  {
    id: 'es2',
    category: 'Electric Shock',
    categoryIcon: '⚡',
    question: 'You can use a metal object to move an electric shock victim away from the source.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Never use metal! Use a non-conductive material like dry wood, plastic, or rubber. Or better yet, turn off the power first.',
    type: 'true-false',
  },
  {
    id: 'es3',
    category: 'Electric Shock',
    categoryIcon: '⚡',
    question: 'What should you check after an electric shock victim is safe?',
    options: [
      'Their wallet for ID',
      'Breathing and pulse (ABCs)',
      'Their clothing',
      'The weather',
    ],
    correctAnswer: 1,
    explanation:
      'Check Airway, Breathing, and Circulation (ABCs). Electric shock can cause cardiac arrest. Be ready to perform CPR.',
    type: 'mcq',
  },

  // CPR & Basic Life Support
  {
    id: 'cpr1',
    category: 'CPR',
    categoryIcon: '🫀',
    question: 'What is the correct ratio of chest compressions to rescue breaths in CPR?',
    options: [
      '15:2',
      '30:2',
      '20:1',
      '10:2',
    ],
    correctAnswer: 1,
    explanation:
      '30 compressions followed by 2 rescue breaths is the standard ratio for adult CPR.',
    type: 'mcq',
  },
  {
    id: 'cpr2',
    category: 'CPR',
    categoryIcon: '🫀',
    question: 'How deep should chest compressions be for an adult?',
    options: [
      '1-2 inches',
      '2-3 inches',
      'At least 2 inches (5cm)',
      '4-5 inches',
    ],
    correctAnswer: 2,
    explanation:
      'Compressions should be at least 2 inches (5cm) deep for adults. Push hard and fast at 100-120 compressions per minute.',
    type: 'mcq',
  },
  {
    id: 'cpr3',
    category: 'CPR',
    categoryIcon: '🫀',
    question: 'You should stop CPR once you get tired.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'Continue CPR until: help arrives, the person starts breathing, or you are physically unable to continue. If possible, switch with another rescuer.',
    type: 'true-false',
  },

  // Additional Snake Bite Questions
  {
    id: 'sb4',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'What is the best way to identify a venomous snake for medical treatment?',
    options: [
      'Catch the snake and bring it to the hospital',
      'Take a photo from a safe distance',
      'Describe the snakes color only',
      'It doesnt matter, all snake bites are treated the same',
    ],
    correctAnswer: 1,
    explanation:
      'Take a photo from at least 6 feet away. Never try to catch or kill the snake. Photos help doctors identify the species and choose the right antivenom.',
    type: 'mcq',
  },
  {
    id: 'sb5',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'A person was bitten by a snake 30 minutes ago. What symptom indicates the bite may be venomous?',
    options: [
      'No symptoms at all',
      'Severe swelling and pain at the bite site',
      'Mild redness only',
      'Slight itching',
    ],
    correctAnswer: 1,
    explanation:
      'Severe swelling, pain, numbness, difficulty breathing, or vision changes indicate a venomous bite. Seek emergency care immediately.',
    type: 'mcq',
  },
  {
    id: 'sb6',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'How long after a snake bite should antivenom be administered for maximum effectiveness?',
    options: [
      'Within 1 hour',
      'Within 4 hours',
      'Within 24 hours',
      'Timing doesnt matter',
    ],
    correctAnswer: 1,
    explanation:
      'Antivenom is most effective within 4 hours of the bite. Time is critical - call 108/112 immediately.',
    type: 'mcq',
  },
  {
    id: 'sb7',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'Which of these is a dangerous myth about snake bite treatment?',
    options: [
      'Keep the victim calm',
      'Call emergency services',
      'Apply a tourniquet above the bite',
      'Remove jewelry before swelling',
    ],
    correctAnswer: 2,
    explanation:
      'Tourniquets restrict blood flow and can cause more damage. Never apply tourniquets, cut the wound, or try to suck out venom.',
    type: 'mcq',
  },
  {
    id: 'sb8',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'Even non-venomous snake bites require medical attention.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. All snake bites can cause infection and require proper wound care and tetanus prophylaxis.',
    type: 'true-false',
  },
  {
    id: 'sb9',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'What should you do while waiting for emergency services after a snake bite?',
    options: [
      'Have the victim walk around to stay alert',
      'Keep the victim still and the bitten area below heart level',
      'Elevate the bite above the heart',
      'Apply heat to the bite',
    ],
    correctAnswer: 1,
    explanation:
      'Keep the victim calm and still. Position the bite below heart level to slow venom circulation. Movement increases heart rate and spreads venom faster.',
    type: 'mcq',
  },
  {
    id: 'sb10',
    category: 'Snake Bite',
    categoryIcon: '🐍',
    question: 'Why should you mark the edge of swelling with a pen after a snake bite?',
    options: [
      'To make it look more serious',
      'To track the progression of swelling',
      'To identify the bite location',
      'It is not necessary',
    ],
    correctAnswer: 1,
    explanation:
      'Marking helps medical professionals track how fast the venom is spreading, which indicates severity and guides treatment.',
    type: 'mcq',
  },

  // Additional Burns Questions
  {
    id: 'b4',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'What type of burn involves damage to all layers of skin and appears white or charred?',
    options: [
      'First-degree burn',
      'Second-degree burn',
      'Third-degree burn',
      'Superficial burn',
    ],
    correctAnswer: 2,
    explanation:
      'Third-degree burns destroy all skin layers, may appear white, brown, or charred, and often cause numbness due to nerve damage. Always requires hospital treatment.',
    type: 'mcq',
  },
  {
    id: 'b5',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'A person has a chemical burn. What should you do FIRST?',
    options: [
      'Apply burn cream',
      'Cover with a bandage',
      'Flush with water for 20+ minutes',
      'Apply ice',
    ],
    correctAnswer: 2,
    explanation:
      'Flush chemical burns with large amounts of water for at least 20 minutes while removing contaminated clothing. This dilutes and removes the chemical.',
    type: 'mcq',
  },
  {
    id: 'b6',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'Butter or oil should be applied to burns to soothe the pain.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False! Butter, oil, and toothpaste trap heat and increase damage. Only use cool running water and sterile dressings.',
    type: 'true-false',
  },
  {
    id: 'b7',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'When should you call emergency services for a burn?',
    options: [
      'Only for third-degree burns',
      'Burns larger than 3 inches or on face/hands/feet/genitals',
      'Only if the person is unconscious',
      'Never, all burns can be treated at home',
    ],
    correctAnswer: 1,
    explanation:
      'Call 108/112 for burns larger than 3 inches, third-degree burns, chemical/electrical burns, burns on sensitive areas, or burns in children/elderly.',
    type: 'mcq',
  },
  {
    id: 'b8',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'What is the correct way to treat a blister from a burn?',
    options: [
      'Pop it immediately to drain fluid',
      'Leave it intact - it protects against infection',
      'Cut it open with sterile scissors',
      'Apply alcohol to dry it out',
    ],
    correctAnswer: 1,
    explanation:
      'Never pop blisters! They act as a natural bandage protecting against infection. If a blister breaks on its own, gently clean and cover it.',
    type: 'mcq',
  },
  {
    id: 'b9',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'A person has an electrical burn. What should you do FIRST?',
    options: [
      'Touch them to check if they are okay',
      'Turn off the power source',
      'Pour water on them',
      'Apply a bandage',
    ],
    correctAnswer: 1,
    explanation:
      'Never touch someone being electrocuted! Turn off the power source first. If you cant, use a non- conductive object(dry wood, plastic) to separate them.',
    type: 'mcq',
  },
  {
    id: 'b10',
    category: 'Burns',
    categoryIcon: '🔥',
    question: 'How long does a typical second-degree burn take to heal?',
    options: [
      '3-6 days',
      '1 week',
      '2-3 weeks',
      '2-3 months',
    ],
    correctAnswer: 2,
    explanation:
      'Second-degree burns typically heal in 2-3 weeks with proper care. First-degree burns heal in 3-6 days, while third-degree burns require surgery and months to heal.',
    type: 'mcq',
  },

  // Additional Heatstroke Questions
  {
    id: 'h4',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'What is the key difference between heat exhaustion and heatstroke?',
    options: [
      'Heat exhaustion has hot, dry skin; heatstroke has cool, clammy skin',
      'Heatstroke has hot, dry skin; heat exhaustion has cool, clammy skin',
      'They are the same condition',
      'Only the temperature differs',
    ],
    correctAnswer: 1,
    explanation:
      'Heatstroke = hot, dry skin (sweating stops), confusion, high temp (>103°F). Heat exhaustion = cool, clammy skin, heavy sweating, fatigue. Heatstroke is life-threatening!',
    type: 'mcq',
  },
  {
    id: 'h5',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'Where should you apply ice packs to cool a heatstroke victim most effectively?',
    options: [
      'Forehead only',
      'Chest and stomach',
      'Neck, armpits, and groin',
      'Hands and feet',
    ],
    correctAnswer: 2,
    explanation:
      'Apply ice to neck, armpits, and groin where major blood vessels are close to the skin surface. This cools the blood most efficiently.',
    type: 'mcq',
  },
  {
    id: 'h6',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'You should give aspirin or acetaminophen to reduce fever in heatstroke.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      "False! These medications don't work for heatstroke and may cause complications. Physical cooling (water, ice, fans) is the only effective treatment.",
    type: 'true-false',
  },
  {
    id: 'h7',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'At what body temperature should you stop cooling a heatstroke victim?',
    options: [
      '98.6°F (37°C) - normal temperature',
      '100°F (37.8°C)',
      '102°F (38.9°C)',
      'Continue cooling until help arrives',
    ],
    correctAnswer: 2,
    explanation:
      'Stop cooling at 102°F (38.9°C) to prevent overcooling and hypothermia. Continue monitoring temperature.',
    type: 'mcq',
  },
  {
    id: 'h8',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'Which group is at highest risk for heatstroke?',
    options: [
      'Teenagers',
      'Young adults',
      'Elderly, children, and outdoor workers',
      'Only athletes',
    ],
    correctAnswer: 2,
    explanation:
      'Elderly (poor temperature regulation), children (smaller bodies), athletes, outdoor workers, and people with chronic illnesses are at highest risk.',
    type: 'mcq',
  },
  {
    id: 'h9',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'What should you do if a heatstroke victim becomes unconscious?',
    options: [
      'Give them water to drink',
      'Place in recovery position and continue cooling',
      'Slap their face to wake them up',
      'Stop cooling immediately',
    ],
    correctAnswer: 1,
    explanation:
      'Place in recovery position (on their side), continue cooling, monitor breathing, and be ready to perform CPR. Never give fluids to an unconscious person.',
    type: 'mcq',
  },
  {
    id: 'h10',
    category: 'Heatstroke',
    categoryIcon: '☀️',
    question: 'Heatstroke can cause complications even after the person recovers.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. Heatstroke can cause organ damage, brain injury, and other complications that may appear hours or days later. Medical follow-up is essential.',
    type: 'true-false',
  },

  // Additional Fractures Questions
  {
    id: 'f4',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'What does the "I" in R.I.C.E. stand for?',
    options: [
      'Immobilize',
      'Ice',
      'Inspect',
      'Isolate',
    ],
    correctAnswer: 1,
    explanation:
      'R.I.C.E. = Rest, Ice, Compression, Elevation. This is the standard treatment for sprains and minor injuries.',
    type: 'mcq',
  },
  {
    id: 'f5',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'A person has a suspected spinal fracture. What should you do?',
    options: [
      'Move them to a comfortable position',
      'DO NOT MOVE - support head and neck, call 108',
      'Have them try to walk',
      'Apply ice to the spine',
    ],
    correctAnswer: 1,
    explanation:
      'Never move someone with a suspected spinal injury! Movement can cause permanent paralysis. Support their head and neck, and call 108 immediately.',
    type: 'mcq',
  },
  {
    id: 'f6',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'You should try to straighten a fractured limb before splinting.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False! Never try to straighten a fracture. Immobilize it in the position found to prevent further damage to bones, nerves, and blood vessels.',
    type: 'true-false',
  },
  {
    id: 'f7',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'What is an "open fracture"?',
    options: [
      'A fracture that happened outdoors',
      'A fracture where bone is visible through the skin',
      'A fracture that is easy to treat',
      'A minor crack in the bone',
    ],
    correctAnswer: 1,
    explanation:
      'An open (compound) fracture has bone protruding through the skin. This is a medical emergency due to high infection risk. Cover with sterile dressing and call 108.',
    type: 'mcq',
  },
  {
    id: 'f8',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'How should you check circulation below a fracture?',
    options: [
      'Look for color, warmth, and pulse',
      'Ask if they can feel pain',
      'Check their blood pressure',
      'It is not necessary',
    ],
    correctAnswer: 0,
    explanation:
      'Check for normal color (not blue/pale), warmth, and pulse below the injury every 15 minutes. Loss of circulation is an emergency.',
    type: 'mcq',
  },
  {
    id: 'f9',
    category: 'Fractures',
    categoryIcon: '🦴',
    question: 'What is compartment syndrome?',
    options: [
      'A type of fracture',
      'Severe pain and swelling from pressure buildup',
      'A broken bone in multiple places',
      'A minor complication',
    ],
    correctAnswer: 1,
    explanation:
      'Compartment syndrome is a serious condition where pressure builds up in muscles, cutting off blood flow. Symptoms: severe pain, swelling, numbness. Requires emergency surgery.',
    type: 'mcq',
  },

  // Additional Bleeding Questions
  {
    id: 'bl4',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'A person has severe bleeding. After applying direct pressure, what should you do if blood soaks through the bandage?',
    options: [
      'Remove the bandage and apply a new one',
      'Add more bandages on top without removing the first',
      'Apply a tourniquet immediately',
      'Wash the wound',
    ],
    correctAnswer: 1,
    explanation:
      'Never remove the first bandage as it disrupts clotting. Add more layers on top and continue applying pressure.',
    type: 'mcq',
  },
  {
    id: 'bl5',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'When should a tourniquet be used?',
    options: [
      'For any bleeding',
      'Only for life-threatening limb bleeding when direct pressure fails',
      'Never',
      'As the first step',
    ],
    correctAnswer: 1,
    explanation:
      'Tourniquets are a last resort for life-threatening limb bleeding when direct pressure fails. Apply 2-3 inches above the wound and note the time.',
    type: 'mcq',
  },
  {
    id: 'bl6',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'You should remove embedded objects like glass or knives from a wound.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False! Embedded objects help plug the wound. Removing them can cause massive bleeding. Leave them in place and stabilize them.',
    type: 'true-false',
  },
  {
    id: 'bl7',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'What position should you place a person with severe bleeding to prevent shock?',
    options: [
      'Sitting upright',
      'Lying down flat',
      'Standing',
      'On their stomach',
    ],
    correctAnswer: 1,
    explanation:
      'Lay them down flat to prevent fainting and shock. Elevate the bleeding area above heart level if possible (unless fracture suspected).',
    type: 'mcq',
  },
  {
    id: 'bl8',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'What are signs of shock from blood loss?',
    options: [
      'Warm, flushed skin',
      'Slow, strong pulse',
      'Pale, cold, clammy skin and rapid, weak pulse',
      'High blood pressure',
    ],
    correctAnswer: 2,
    explanation:
      'Shock signs: pale/cold/clammy skin, rapid weak pulse, rapid breathing, confusion, weakness. Treat by laying flat, keeping warm, and calling 108.',
    type: 'mcq',
  },
  {
    id: 'bl9',
    category: 'Bleeding',
    categoryIcon: '🩸',
    question: 'How can you protect yourself from blood-borne pathogens when helping someone with severe bleeding?',
    options: [
      'Do not help them',
      'Wear gloves or use a barrier like plastic bag',
      'Wash your hands after',
      'It is not a concern',
    ],
    correctAnswer: 1,
    explanation:
      'Always wear gloves or use a barrier (plastic bag, cloth) to avoid contact with blood. Wash hands thoroughly after, even if you wore gloves.',
    type: 'mcq',
  },

  // Additional Fainting Questions
  {
    id: 'fa3',
    category: 'Fainting',
    categoryIcon: '😵',
    question: 'What is the medical term for fainting?',
    options: [
      'Cardiac arrest',
      'Syncope',
      'Seizure',
      'Stroke',
    ],
    correctAnswer: 1,
    explanation:
      'Syncope is the medical term for fainting - a temporary loss of consciousness due to reduced blood flow to the brain.',
    type: 'mcq',
  },
  {
    id: 'fa4',
    category: 'Fainting',
    categoryIcon: '😵',
    question: 'A person is about to faint. What should they do immediately?',
    options: [
      'Stand up straight',
      'Sit or lie down and put head between knees',
      'Walk around',
      'Drink cold water',
    ],
    correctAnswer: 1,
    explanation:
      'Sit or lie down immediately. If sitting, put head between knees. This helps blood flow to the brain and prevents injury from falling.',
    type: 'mcq',
  },
  {
    id: 'fa5',
    category: 'Fainting',
    categoryIcon: '😵',
    question: 'How long should you wait before calling emergency services if someone has fainted?',
    options: [
      'Call immediately',
      'Wait 1-2 minutes',
      'Wait 10 minutes',
      'Never call, fainting is harmless',
    ],
    correctAnswer: 1,
    explanation:
      "If they don't wake up within 1-2 minutes, call 108. Also call if they're pregnant, over 50, have chest pain, or injured themselves falling.",
    type: 'mcq',
  },
  {
    id: 'fa6',
    category: 'Fainting',
    categoryIcon: '😵',
    question: 'What are common triggers for fainting?',
    options: [
      'Pain, heat, emotional stress, dehydration',
      'Only heart problems',
      'Only low blood sugar',
      'Fainting has no triggers',
    ],
    correctAnswer: 0,
    explanation:
      'Common triggers: pain, heat, standing too long, emotional stress, dehydration, sudden position changes, sight of blood.',
    type: 'mcq',
  },
  {
    id: 'fa7',
    category: 'Fainting',
    categoryIcon: '😵',
    question: 'You should give food or water to someone who just fainted.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False! Wait until they are fully conscious and alert. Giving food/water too soon can cause choking.',
    type: 'true-false',
  },
  {
    id: 'fa8',
    category: 'Fainting',
    categoryIcon: '😵',
    question: 'After someone wakes up from fainting, how long should they rest before standing?',
    options: [
      'Stand up immediately',
      'Wait at least 10 minutes',
      'Wait 1 hour',
      'They should not stand at all',
    ],
    correctAnswer: 1,
    explanation:
      'Have them sit for at least 10 minutes before standing. Standing too quickly can cause them to faint again.',
    type: 'mcq',
  },

  // Additional Fatigue Questions
  {
    id: 'ft2',
    category: 'Fatigue',
    categoryIcon: '😰',
    question: 'What is the difference between heat exhaustion and heatstroke?',
    options: [
      'They are the same',
      'Heat exhaustion is less severe with cool, clammy skin',
      'Heatstroke is less severe',
      'Only the temperature differs',
    ],
    correctAnswer: 1,
    explanation:
      'Heat exhaustion: cool/clammy skin, heavy sweating, fatigue. Heatstroke: hot/dry skin, confusion, high temp. Heatstroke is life-threatening!',
    type: 'mcq',
  },
  {
    id: 'ft3',
    category: 'Fatigue',
    categoryIcon: '😰',
    question: 'A person shows signs of physical exhaustion. What should you do FIRST?',
    options: [
      'Give them energy drinks',
      'Stop activity and move to cool area',
      'Have them continue but slower',
      'Give them salt tablets',
    ],
    correctAnswer: 1,
    explanation:
      'Stop all activity immediately and move to a cool, shaded area. Rest and rehydrate slowly with water or electrolyte drinks.',
    type: 'mcq',
  },
  {
    id: 'ft4',
    category: 'Fatigue',
    categoryIcon: '😰',
    question: 'Energy drinks are the best way to rehydrate someone with heat exhaustion.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False! Energy drinks and caffeine worsen dehydration. Use water or electrolyte drinks (sports drinks, ORS).',
    type: 'true-false',
  },
  {
    id: 'ft5',
    category: 'Fatigue',
    categoryIcon: '😰',
    question: 'What are warning signs that heat exhaustion is progressing to heatstroke?',
    options: [
      'Increased sweating',
      'Confusion, hot dry skin, high temperature',
      'Feeling better',
      'Mild headache',
    ],
    correctAnswer: 1,
    explanation:
      'Warning signs: confusion, hot/dry skin (sweating stops), temperature above 103°F, rapid pulse. This is a medical emergency - call 108!',
    type: 'mcq',
  },
  {
    id: 'ft6',
    category: 'Fatigue',
    categoryIcon: '😰',
    question: 'How long should someone rest after heat exhaustion before resuming activity?',
    options: [
      '10 minutes',
      '30 minutes',
      'At least 24 hours',
      'They can resume immediately',
    ],
    correctAnswer: 2,
    explanation:
      'Rest for at least 24 hours. Avoid strenuous activity and heat for several days. Gradual return to activity is important.',
    type: 'mcq',
  },
  {
    id: 'ft7',
    category: 'Fatigue',
    categoryIcon: '😰',
    question: 'What is the best prevention for heat exhaustion?',
    options: [
      'Drink water only when thirsty',
      'Drink water before thirsty, take breaks, avoid midday heat',
      'Wear dark clothing',
      'Exercise during hottest part of day',
    ],
    correctAnswer: 1,
    explanation:
      'Prevention: drink before thirsty, take frequent breaks in shade, avoid 10am-4pm sun, wear light-colored loose clothing, acclimatize gradually.',
    type: 'mcq',
  },

  // Additional Dehydration Questions
  {
    id: 'd3',
    category: 'Dehydration',
    categoryIcon: '💧',
    question: 'What is the "skin turgor" test for dehydration?',
    options: [
      'Check skin color',
      'Pinch skin on back of hand - it should snap back instantly',
      'Feel if skin is warm',
      'Check for wrinkles',
    ],
    correctAnswer: 1,
    explanation:
      'Pinch skin on back of hand. If well-hydrated, it snaps back instantly. If dehydrated, it stays tented or returns slowly.',
    type: 'mcq',
  },
  {
    id: 'd4',
    category: 'Dehydration',
    categoryIcon: '💧',
    question: 'A person is severely dehydrated. Should you give them large amounts of water quickly?',
    options: [
      'Yes, as much as possible',
      'No, give small frequent sips',
      'Only give juice',
      'Do not give any fluids',
    ],
    correctAnswer: 1,
    explanation:
      'Give small, frequent sips. Large amounts can cause vomiting. ORS (Oral Rehydration Solution) is better than plain water.',
    type: 'mcq',
  },
  {
    id: 'd5',
    category: 'Dehydration',
    categoryIcon: '💧',
    question: 'What color should urine be when properly hydrated?',
    options: [
      'Dark yellow or amber',
      'Pale yellow to clear',
      'Brown',
      'Color does not matter',
    ],
    correctAnswer: 1,
    explanation:
      'Pale yellow to clear urine indicates good hydration. Dark yellow or amber means dehydration. Drink more water!',
    type: 'mcq',
  },
  {
    id: 'd6',
    category: 'Dehydration',
    categoryIcon: '💧',
    question: 'Coffee and soda are good for rehydration.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False! Caffeine and sugar worsen dehydration. Stick to water, ORS, or diluted fruit juice.',
    type: 'true-false',
  },
  {
    id: 'd7',
    category: 'Dehydration',
    categoryIcon: '💧',
    question: 'How can you make homemade ORS (Oral Rehydration Solution)?',
    options: [
      'Just add salt to water',
      '1 liter water + 6 tsp sugar + 1/2 tsp salt',
      'Mix juice with water',
      'Add sugar only',
    ],
    correctAnswer: 1,
    explanation:
      'Homemade ORS: 1 liter clean water + 6 teaspoons sugar + 1/2 teaspoon salt. This replaces electrolytes lost through dehydration.',
    type: 'mcq',
  },
  {
    id: 'd8',
    category: 'Dehydration',
    categoryIcon: '💧',
    question: 'When should you call emergency services for dehydration?',
    options: [
      'Mild thirst',
      'Extreme confusion, no urination for 8+ hours, rapid heartbeat',
      'Slight headache',
      'Never, it is not serious',
    ],
    correctAnswer: 1,
    explanation:
      'Call 108 for: extreme confusion, no urination 8+ hours, rapid heartbeat/breathing, sunken eyes, inability to keep fluids down.',
    type: 'mcq',
  },

  // Additional CPR Questions
  {
    id: 'cpr4',
    category: 'CPR',
    categoryIcon: '🫀',
    question: 'What is the correct hand position for chest compressions on an adult?',
    options: [
      'On the upper chest',
      'Center of chest, between nipples',
      'On the stomach',
      'On the left side of chest',
    ],
    correctAnswer: 1,
    explanation:
      'Place heel of hand in center of chest, between nipples. Place other hand on top, interlock fingers, and push hard and fast.',
    type: 'mcq',
  },
  {
    id: 'cpr5',
    category: 'CPR',
    categoryIcon: '🫀',
    question: 'How fast should you perform chest compressions?',
    options: [
      '60 per minute',
      '80 per minute',
      '100-120 per minute',
      '150 per minute',
    ],
    correctAnswer: 2,
    explanation:
      "100-120 compressions per minute (about 2 per second). Think of the beat of 'Stayin' Alive' by Bee Gees.",
    type: 'mcq',
  },
  {
    id: 'cpr6',
    category: 'CPR',
    categoryIcon: '🫀',
    question: 'You should check for a pulse before starting CPR.',
    options: ['True', 'False'],
    correctAnswer: 0,
    explanation:
      'True. Check for breathing and pulse for no more than 10 seconds. If no pulse or breathing, start CPR immediately.',
    type: 'true-false',
  },
  {
    id: 'cpr7',
    category: 'CPR',
    categoryIcon: '🫀',
    question: 'What should you do if you are alone and someone needs CPR? ',
    options: [
      'Leave to call for help first',
      'Start CPR immediately for 2 minutes, then call 108',
      'Just call for help and wait',
      'Do nothing',
    ],
    correctAnswer: 1,
    explanation:
      'For adults: call 108 first, then start CPR. For children/infants: do CPR for 2 minutes first, then call. Use speakerphone if possible.',
    type: 'mcq',
  },
  {
    id: 'cpr8',
    category: 'CPR',
    categoryIcon: '🫀',
    question: 'What is the purpose of CPR?',
    options: [
      'To restart the heart',
      'To keep blood flowing to brain and organs until help arrives',
      'To wake the person up',
      'To remove blockages',
    ],
    correctAnswer: 1,
    explanation:
      'CPR keeps oxygenated blood flowing to the brain and vital organs, preventing brain damage until advanced medical help arrives.',
    type: 'mcq',
  },
  {
    id: 'cpr9',
    category: 'CPR',
    categoryIcon: '🫀',
    question: 'Can you perform CPR if you are not certified? ',
    options: [
      "No, it's illegal",
      'Yes, Good Samaritan laws protect you',
      'Only on family members',
      'Only if someone tells you to',
    ],
    correctAnswer: 1,
    explanation:
      'Yes! Good Samaritan laws protect people who help in emergencies. Hands-only CPR (compressions only) is effective and easy to learn.',
    type: 'mcq',
  },
  {
    id: 'cpr10',
    category: 'CPR',
    categoryIcon: '🫀',
    question: 'What is "hands-only" CPR?',
    options: [
      'CPR with only one hand',
      'Chest compressions without rescue breaths',
      'CPR for hand injuries',
      'A type of first aid kit',
    ],
    correctAnswer: 1,
    explanation:
      "Hands-only CPR is continuous chest compressions without rescue breaths. It's effective for adults and easier for untrained rescuers.",
    type: 'mcq',
  },

  // Additional Stroke Questions
  {
    id: 'st5',
    category: 'Stroke',
    categoryIcon: '🧠',
    question: 'What does the "T" in F.A.S.T. stand for?',
    options: [
      'Temperature',
      'Time - time to call 108',
      'Test',
      'Treatment',
    ],
    correctAnswer: 1,
    explanation:
      'F.A.S.T. = Face drooping, Arm weakness, Speech difficulty, Time to call 108. Time is critical - every minute counts!',
    type: 'mcq',
  },
  {
    id: 'st6',
    category: 'Stroke',
    categoryIcon: '🧠',
    question: 'How long do you have to administer clot-busting medication (TPA) for stroke?',
    options: [
      'Within 1 hour',
      'Within 4.5 hours',
      'Within 24 hours',
      'Timing does not matter',
    ],
    correctAnswer: 1,
    explanation:
      'TPA (clot-busting drug) must be given within 4.5 hours of symptom onset. The sooner, the better - call 108 immediately!',
    type: 'mcq',
  },
  {
    id: 'st7',
    category: 'Stroke',
    categoryIcon: '🧠',
    question: 'You should give aspirin to someone having a stroke.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False! Some strokes are caused by bleeding, and aspirin would make it worse. Only give aspirin for heart attacks, not strokes.',
    type: 'true-false',
  },
  {
    id: 'st8',
    category: 'Stroke',
    categoryIcon: '🧠',
    question: 'What is a TIA (Transient Ischemic Attack)?',
    options: [
      'A type of heart attack',
      'A "mini-stroke" that resolves quickly',
      'A seizure',
      'A panic attack',
    ],
    correctAnswer: 1,
    explanation:
      'TIA is a "mini-stroke" where symptoms resolve within 24 hours (usually minutes). It\'s a warning sign - seek medical care immediately to prevent full stroke!',
    type: 'mcq',
  },
  {
    id: 'st9',
    category: 'Stroke',
    categoryIcon: '🧠',
    question: 'Why is it important to note the exact time stroke symptoms started?',
    options: [
      'For medical records',
      'Determines if clot-busting drugs can be used',
      'It\'s not important',
      'For insurance purposes',
    ],
    correctAnswer: 1,
    explanation:
      'The time determines treatment options. TPA can only be given within 4.5 hours. Always note and tell emergency services the exact time symptoms began.',
    type: 'mcq',
  },
  {
    id: 'st10',
    category: 'Stroke',
    categoryIcon: '🧠',
    question: 'What should you do while waiting for emergency services for a stroke victim?',
    options: [
      'Give them food and water',
      'Keep them calm, lying on their side, head slightly raised',
      'Have them walk around',
      'Give them medication',
    ],
    correctAnswer: 1,
    explanation:
      "Keep them calm, lying on their side (recovery position), head slightly raised. Monitor breathing. Don't give food, water, or medication.",
    type: 'mcq',
  },

  // Additional Seizures Questions
  {
    id: 'sz5',
    category: 'Seizures',
    categoryIcon: '😵‍💫',
    question: 'What should you put in a seizing persons mouth to prevent them from swallowing their tongue? ',
    options: [
      'A wallet or spoon',
      'Your fingers',
      'A cloth',
      'Nothing - they cannot swallow their tongue',
    ],
    correctAnswer: 3,
    explanation:
      "NEVER put anything in their mouth! It's a myth that people swallow their tongues. Putting objects in can cause choking, broken teeth, or injury.",
    type: 'mcq',
  },
  {
    id: 'sz6',
    category: 'Seizures',
    categoryIcon: '😵‍💫',
    question: 'How long should a seizure last before you call emergency services?',
    options: [
      'Call immediately',
      'After 5 minutes',
      'After 10 minutes',
      'Never call, seizures are harmless',
    ],
    correctAnswer: 1,
    explanation:
      'Call 108 if seizure lasts longer than 5 minutes, if it is their first seizure, if they are injured, pregnant, or have diabetes.',
    type: 'mcq',
  },
  {
    id: 'sz7',
    category: 'Seizures',
    categoryIcon: '😵‍💫',
    question: 'You should restrain someone having a seizure to stop the movements.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation:
      'False! Never restrain them. Clear the area of hazards, cushion their head, and let the seizure run its course.',
    type: 'true-false',
  },
  {
    id: 'sz8',
    category: 'Seizures',
    categoryIcon: '😵‍💫',
    question: 'What is the "post-ictal state" after a seizure?',
    options: [
      'The seizure itself',
      'Period of confusion and exhaustion after seizure',
      'Before the seizure',
      'A type of seizure',
    ],
    correctAnswer: 1,
    explanation:
      'Post-ictal state is the recovery period after a seizure. Person may be confused, tired, or have memory loss. Stay with them and provide reassurance.',
    type: 'mcq',
  },
  {
    id: 'sz9',
    category: 'Seizures',
    categoryIcon: '😵‍💫',
    question: 'When should you roll a person onto their side after a seizure?',
    options: [
      'During the seizure',
      'After the shaking stops',
      'Never',
      'Before the seizure',
    ],
    correctAnswer: 1,
    explanation:
      'After shaking stops, roll them onto their side (recovery position). This prevents choking on saliva or vomit and keeps airway open.',
    type: 'mcq',
  },
];