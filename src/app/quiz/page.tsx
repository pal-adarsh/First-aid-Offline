/**
 * Quiz Page
 *
 * Interactive first-aid quiz module.
 * Features:
 * - MCQ questions based on emergency scenarios
 * - Scenario-based questions
 * - Do/Don't identification
 * - Immediate feedback with explanations
 * - Progress tracking
 * - Clean, educational UI
 */

'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  X,
  RefreshCw,
  Trophy,
  Brain,
  AlertTriangle,
  ChevronRight,
  Home,
  Sparkles,
  Zap,
  Target,
} from 'lucide-react';
import { Button, QuizScenarioCard, QuizFullStartCard } from '@/components/ui';
import { useLanguage, useOffline } from '@/hooks';

interface QuizQuestion {
  id: string;
  category: string;
  categoryIcon: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  type: 'mcq' | 'true-false' | 'do-dont';
}

// Quiz questions based on emergency scenarios
const allQuestions: QuizQuestion[] = [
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

// Shuffle array function
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export default function QuizPage() {
  const { t } = useLanguage();
  const { isOnline } = useOffline();
  const isOffline = !isOnline;
  const [mounted, setMounted] = useState(false);

  const [gameState, setGameState] = useState<'start' | 'playing' | 'result'>('start');
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; correct: boolean }[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Get unique scenarios
  const scenarios = Array.from(new Set(allQuestions.map(q => q.category))).map(category => {
    const question = allQuestions.find(q => q.category === category)!;
    return {
      name: category,
      icon: question.categoryIcon,
      count: allQuestions.filter(q => q.category === category).length,
    };
  });

  // Initialize questions
  const startQuiz = (scenario?: string) => {
    let questionsToUse = scenario
      ? allQuestions.filter(q => q.category === scenario)
      : allQuestions;

    const shuffled = shuffleArray(questionsToUse).slice(0, 10);
    setQuestions(shuffled);
    setSelectedScenario(scenario || null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnswers([]);
    setGameState('playing');
  };

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    setShowExplanation(true);

    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setAnswers((prev) => [
      ...prev,
      { questionId: currentQuestion.id, correct: isCorrect },
    ]);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setGameState('result');
    }
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return { emoji: '🏆', message: 'Excellent! You\'re a first-aid expert!' };
    if (percentage >= 70) return { emoji: '🌟', message: 'Great job! You know your first aid well.' };
    if (percentage >= 50) return { emoji: '👍', message: 'Good effort! Keep learning.' };
    return { emoji: '📚', message: 'Keep practicing! Knowledge saves lives.' };
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-900 to-slate-800 relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.08, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"
        />
      </div>

      {/* Offline Indicator */}


      {/* Navbar */}


      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {/* Start Screen */}
          {gameState === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-7xl mx-auto"
            >
              {/* Header Section */}
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
                  className="relative inline-block mb-10"
                >
                  <div className="absolute inset-0 bg-blue-500 rounded-4xl blur-2xl opacity-20 animate-pulse" />
                  <div className="relative w-32 h-32 bg-linear-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-4xl flex items-center justify-center mx-auto shadow-2xl border-2 border-white/20">
                    <motion.div
                      animate={{
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 0.9, 1],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Brain className="w-16 h-16 text-white" />
                    </motion.div>
                  </div>
                </motion.div>

                <h1
                  className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
                  style={{ fontFamily: 'var(--font-orbitron)' }}
                >
                  <motion.span
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="inline-block"
                  >
                    KNOWLEDGE
                  </motion.span>
                  {' '}
                  <motion.span
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="inline-block bg-linear-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
                  >
                    FORGE
                  </motion.span>
                </h1>

                <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-rajdhani leading-relaxed">
                  Sharpen your life-saving instincts. Practice emergency response with
                  scenario-based challenges designed to prepare you for the unexpected.
                </p>

                {/* Hero Feature Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 px-4">
                  {[
                    { icon: '🎯', label: '15 SCENARIOS', sub: 'Focused Training', color: 'border-blue-500/30' },
                    { icon: '⚡', label: 'TEN STRETCH', sub: 'Rapid Rounds', color: 'border-purple-500/30' },
                    { icon: '📜', label: 'EXPLANATIONS', sub: 'Evidence Based', color: 'border-indigo-500/30' },
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className={`p-6 bg-white/5 backdrop-blur-md rounded-3xl border-2 ${item.color} flex flex-col items-center text-center`}
                    >
                      <span className="text-3xl mb-3">{item.icon}</span>
                      <span className="text-white font-bold font-orbitron text-sm tracking-wider">{item.label}</span>
                      <span className="text-slate-400 text-xs font-rajdhani uppercase tracking-widest mt-1">{item.sub}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Main Selection Area */}
              <div className="space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-white/10 mx-4">
                  <div>
                    <h2 className="text-3xl font-bold text-white font-orbitron">THE CHALLENGES</h2>
                    <p className="text-slate-400 font-rajdhani">Select a specific field of expertise</p>
                  </div>
                  <div className="flex items-center gap-2 text-blue-400 font-rajdhani text-sm uppercase tracking-widest font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>15 Expert Level Scenarios</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
                  {/* Mastery Challenge Card - Spans Multiple Columns on Desktop */}
                  <QuizFullStartCard onClick={() => startQuiz()} />

                  {/* Topic specific cards */}
                  {scenarios.map((scenario, index) => (
                    <QuizScenarioCard
                      key={scenario.name}
                      name={scenario.name}
                      icon={scenario.icon}
                      count={scenario.count}
                      index={index}
                      onClick={() => startQuiz(scenario.name)}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-20 text-center pb-12">
                <Link href="/home" className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-400 hover:text-white transition-all border border-white/10 group">
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span className="font-rajdhani font-bold uppercase tracking-widest">Return to Operational Hub</span>
                </Link>
              </div>
            </motion.div>
          )}

          {/* Quiz Screen */}
          {gameState === 'playing' && currentQuestion && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-6 md:p-8 border border-white/20"
            >
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-white/70 text-sm font-semibold mb-3">
                  <span className="flex items-center gap-2">
                    <Brain className="w-4 h-4" />
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                  <button
                    onClick={() => setGameState('result')}
                    className="text-xs sm:text-sm px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-300 hover:text-red-200 transition-all active:scale-95"
                  >
                    End Quiz
                  </button>
                  <span className="flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Score: {score}
                  </span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                    className="h-full bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 shadow-lg"
                  />
                </div>
              </div>

              {/* Category Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
                className="flex items-center gap-3 mb-6 px-4 py-2 bg-linear-to-r from-purple-500/20 to-blue-500/20 rounded-2xl border border-purple-500/30 w-fit"
              >
                <span className="text-3xl">{currentQuestion.categoryIcon}</span>
                <span className="text-white font-semibold">{currentQuestion.category}</span>
              </motion.div>

              {/* Question */}
              <motion.h2
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-6 sm:mb-8 leading-relaxed"
              >
                {currentQuestion.question}
              </motion.h2>

              {/* Options */}
              <div className="space-y-4 mb-6">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = currentQuestion.correctAnswer === index;
                  const showResult = showExplanation;

                  return (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={!showExplanation ? { scale: 1.02, x: 8 } : {}}
                      whileTap={!showExplanation ? { scale: 0.98 } : {}}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showExplanation}
                      className={`w-full p-4 sm:p-5 rounded-2xl text-left transition-all duration-300 border-2 touch-manipulation ${showResult
                        ? isCorrect
                          ? 'bg-green-500/20 border-green-500 text-white shadow-lg shadow-green-500/20'
                          : isSelected
                            ? 'bg-red-500/20 border-red-500 text-white shadow-lg shadow-red-500/20'
                            : 'bg-white/5 border-white/10 text-white/50'
                        : isSelected
                          ? 'bg-blue-500/30 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                          : 'bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white/30 hover:shadow-xl'
                        }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3 + index * 0.1 + 0.2, type: 'spring', stiffness: 500 }}
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${showResult
                              ? isCorrect
                                ? 'bg-green-500 text-white'
                                : isSelected
                                  ? 'bg-red-500 text-white'
                                  : 'bg-white/10 text-white/40'
                              : 'bg-blue-500/30 text-white'
                              }`}
                          >
                            {String.fromCharCode(65 + index)}
                          </motion.div>
                          <span className="font-medium text-lg">{option}</span>
                        </div>
                        {showResult && isCorrect && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 500 }}
                          >
                            <Check className="w-6 h-6 text-green-400" />
                          </motion.div>
                        )}
                        {showResult && isSelected && !isCorrect && (
                          <motion.div
                            initial={{ scale: 0, rotate: 180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 500 }}
                          >
                            <X className="w-6 h-6 text-red-400" />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`p-6 rounded-2xl mb-6 border-2 shadow-lg ${selectedAnswer === currentQuestion.correctAnswer
                      ? 'bg-green-500/10 border-green-500/50 shadow-green-500/20'
                      : 'bg-amber-500/10 border-amber-500/50 shadow-amber-500/20'
                      }`}
                  >
                    <div className="flex items-start gap-4">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 500, delay: 0.2 }}
                        className={`mt-0.5 p-2 rounded-full ${selectedAnswer === currentQuestion.correctAnswer
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-amber-500/20 text-amber-400'
                          }`}
                      >
                        {selectedAnswer === currentQuestion.correctAnswer ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          <AlertTriangle className="w-5 h-5" />
                        )}
                      </motion.div>
                      <div className="flex-1">
                        <motion.p
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 }}
                          className={`font-bold text-lg mb-2 ${selectedAnswer === currentQuestion.correctAnswer
                            ? 'text-green-400'
                            : 'text-amber-400'
                            }`}
                        >
                          {selectedAnswer === currentQuestion.correctAnswer
                            ? '✨ Correct! Well done!'
                            : '📚 Not quite right'}
                        </motion.p>
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="text-white/90 leading-relaxed"
                        >
                          {currentQuestion.explanation}
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next Button */}
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleNext}
                    rightIcon={<ChevronRight className="w-5 h-5" />}
                    className="bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg"
                  >
                    {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Results Screen */}
          {gameState === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="text-center bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                className="mb-8"
              >
                <motion.span
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="text-8xl md:text-9xl inline-block"
                >
                  {getScoreMessage().emoji}
                </motion.span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                Quiz Complete!
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-white/80 text-lg mb-8"
              >
                {getScoreMessage().message}
              </motion.p>

              {/* Score Display */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.5 }}
                className="inline-flex items-center gap-6 p-8 bg-linear-to-br from-blue-500/20 to-purple-500/20 rounded-3xl mb-8 border-2 border-blue-500/30 shadow-xl"
              >
                <div className="text-center">
                  <motion.p
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, type: 'spring', stiffness: 300 }}
                    className="text-6xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                  >
                    {score}
                  </motion.p>
                  <p className="text-white/70 text-sm font-semibold mt-2">Correct</p>
                </div>
                <div className="w-px h-20 bg-linear-to-b from-transparent via-white/30 to-transparent" />
                <div className="text-center">
                  <motion.p
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7, type: 'spring', stiffness: 300 }}
                    className="text-6xl font-bold text-white"
                  >
                    {questions.length}
                  </motion.p>
                  <p className="text-white/70 text-sm font-semibold mt-2">Total</p>
                </div>
              </motion.div>

              {/* Score Breakdown */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 bg-linear-to-br from-green-500/20 to-emerald-600/20 border-2 border-green-500/40 rounded-2xl shadow-lg"
                >
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Check className="w-8 h-8 text-green-400 mx-auto mb-3" />
                  </motion.div>
                  <p className="text-green-400 font-bold text-lg">{score} Correct</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 bg-linear-to-br from-red-500/20 to-rose-600/20 border-2 border-red-500/40 rounded-2xl shadow-lg"
                >
                  <motion.div
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <X className="w-8 h-8 text-red-400 mx-auto mb-3" />
                  </motion.div>
                  <p className="text-red-400 font-bold text-lg">{questions.length - score} Incorrect</p>
                </motion.div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 }}
                >
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={() => startQuiz()}
                    leftIcon={<RefreshCw className="w-5 h-5" />}
                    className="bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg"
                  >
                    Try Again
                  </Button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                >
                  <Link href="/emergency" className="block">
                    <Button variant="outline" size="lg" fullWidth className="border-white/30 hover:bg-white/10">
                      Practice Emergency Scenarios
                    </Button>
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  <Link href="/home" className="block">
                    <Button variant="ghost" size="lg" fullWidth className="hover:bg-white/5">
                      <Home className="w-5 h-5 mr-2" /> Back to Home
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

