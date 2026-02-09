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
} from 'lucide-react';
import { Navbar, OfflineIndicator } from '@/components/ui';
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
    symptoms: [
      'Puncture marks on the skin',
      'Redness and swelling around the bite',
      'Severe pain at the bite site',
      'Nausea, vomiting, or dizziness',
      'Difficulty breathing',
      'Blurred vision or drooping eyelids',
      'Numbness or tingling',
      'Rapid pulse or irregular heartbeat',
    ],
    doSteps: [
      'Keep the victim calm and still - movement increases venom circulation',
      'Position the bitten area below heart level',
      'Remove tight clothing, jewelry, or watches before swelling starts',
      'Call emergency services (108/112) immediately',
      'Note the snake\'s appearance if safe to do so (helps identify antivenom)',
      'Wash the bite gently with soap and water if possible',
      'Cover with a clean, dry dressing',
      'Mark the edge of swelling with a pen to track progression',
      'Keep the victim warm and comfortable',
      'Monitor breathing and consciousness until help arrives',
    ],
    dontSteps: [
      'DON\'T apply ice or tourniquets',
      'DON\'T cut the wound or attempt to suck out venom',
      'DON\'T give alcohol, caffeine, or medications',
      'DON\'T try to catch or kill the snake',
      'DON\'T let the victim eat or drink anything',
      'DON\'T apply electric shocks',
      'DON\'T wash the bite excessively (venom traces help identify snake)',
    ],
    whenToCallEmergency: [
      'Any suspected venomous snake bite',
      'Difficulty breathing or swallowing',
      'Severe swelling or pain',
      'Changes in consciousness',
      'Signs of shock (pale skin, rapid pulse)',
    ],
    additionalTips: [
      'Remember snake appearance: color, pattern, head shape',
      'Take a photo from safe distance if possible',
      'Time is critical - antivenom works best within 4 hours',
      'Even non-venomous bites need medical attention (infection risk)',
      'Keep emergency numbers saved in your phone',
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
    symptoms: [
      'Redness of the skin (1st degree)',
      'Blisters and severe pain (2nd degree)',
      'White, brown, or charred skin (3rd degree)',
      'Swelling around the burn',
      'Peeling skin',
      'Shock (in severe cases)',
    ],
    doSteps: [
      'Remove the victim from heat source immediately',
      'Cool the burn with running water for 10-20 minutes',
      'Remove clothing and jewelry near burn (unless stuck to skin)',
      'Cover burn with clean, non-stick dressing or cling film',
      'Take over-the-counter pain reliever if needed',
      'Keep the person warm with blanket (avoid burned area)',
      'Elevate burned area above heart level if possible',
      'For chemical burns: flush with water for 20+ minutes',
      'For electrical burns: ensure power source is off first',
    ],
    dontSteps: [
      'DON\'T apply ice directly (causes more damage)',
      'DON\'T use butter, oil, toothpaste, or home remedies',
      'DON\'T break blisters (infection risk)',
      'DON\'T remove stuck clothing',
      'DON\'T use adhesive bandages on burns',
      'DON\'T apply creams or lotions to severe burns',
    ],
    whenToCallEmergency: [
      'Burns larger than 3 inches (7.5 cm)',
      'Burns on face, hands, feet, genitals, or over joints',
      'Third-degree burns (white/charred skin)',
      'Chemical or electrical burns',
      'Difficulty breathing',
      'Burns in children or elderly',
    ],
    additionalTips: [
      'First-degree burns heal in 3-6 days',
      'Second-degree burns need medical evaluation',
      'Never pop blisters - they protect against infection',
      'Change dressings daily with clean hands',
      'Watch for infection signs: increased pain, pus, fever',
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
    symptoms: [
      'Body temperature above 103°F (39.4°C)',
      'Hot, dry skin (sweating often stops)',
      'Rapid, strong pulse',
      'Severe headache',
      'Dizziness and confusion',
      'Nausea and vomiting',
      'Loss of consciousness',
      'Seizures',
    ],
    doSteps: [
      'Call emergency services (108/112) IMMEDIATELY',
      'Move person to cool, shaded area',
      'Remove excess clothing',
      'Cool rapidly using whatever method available:',
      '  - Apply ice packs to neck, armpits, groin',
      '  - Spray with cool water and fan',
      '  - Immerse in cool (not cold) water if possible',
      'Give cool water to drink if conscious and able',
      'Monitor temperature - stop cooling at 102°F (38.9°C)',
      'Place in recovery position if unconscious',
    ],
    dontSteps: [
      'DON\'T give medications like aspirin or acetaminophen',
      'DON\'T give alcohol or caffeine',
      'DON\'T use ice-cold water (can cause shock)',
      'DON\'T give fluids to unconscious person',
      'DON\'T leave victim alone',
    ],
    whenToCallEmergency: [
      'Any suspected heatstroke',
      'Temperature above 103°F (39.4°C)',
      'Confusion or altered mental state',
      'Loss of consciousness',
      'Seizures',
      'Rapid breathing or heartbeat',
    ],
    additionalTips: [
      'Heatstroke can be fatal - every minute counts',
      'Prevention: drink water, avoid midday sun, wear light clothing',
      'High-risk: elderly, children, athletes, outdoor workers',
      'Cool first, then transport to hospital',
      'Watch for signs even after recovery - complications can occur',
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
    symptoms: [
      'Severe pain at injury site',
      'Swelling and bruising',
      'Deformity or abnormal angle',
      'Inability to move the area',
      'Grinding or popping sound',
      'Bone visible through skin (open fracture)',
      'Numbness or tingling below injury',
    ],
    doSteps: [
      'Call emergency services for serious fractures',
      'Don\'t move the person unless necessary',
      'Immobilize the injured area - support in position found',
      'Apply ice wrapped in cloth (20 minutes on, 20 off)',
      'Treat for shock: lay down, elevate legs, keep warm',
      'For open fractures: cover wound with sterile dressing',
      'Apply splint if trained (improvise with cardboard, magazines)',
      'Check circulation below injury (color, warmth, pulse)',
      'For spinal injury: DO NOT MOVE, support head and neck',
    ],
    dontSteps: [
      'DON\'T try to realign or straighten the bone',
      'DON\'T move the person if spinal injury suspected',
      'DON\'T apply ice directly to skin',
      'DON\'T give food or drink (may need surgery)',
      'DON\'T massage the injured area',
    ],
    whenToCallEmergency: [
      'Suspected spine, neck, or skull fracture',
      'Open fracture (bone visible)',
      'Severe bleeding',
      'Limb is cold, blue, or numb',
      'Person is unconscious',
      'Multiple injuries',
    ],
    additionalTips: [
      'R.I.C.E. for minor fractures: Rest, Ice, Compression, Elevation',
      'Splint above and below the fracture site',
      'Watch for compartment syndrome: severe pain, swelling',
      'X-rays needed to confirm fracture',
      'Healing time: 6-8 weeks for most bones',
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
];

export default function LearnPage() {
  const { t } = useLanguage();
  const { isOnline } = useOffline();
  const isOffline = !isOnline;
  const [mounted, setMounted] = useState(false);
  const [activeScenario, setActiveScenario] = useState<string>(scenarios[0].id);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentScenario = scenarios.find((s) => s.id === activeScenario) || scenarios[0];

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      {mounted && (
        <>
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.1, 0.15, 0.1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"
          />
        </>
      )}

      <Navbar />
      <OfflineIndicator />

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-blue-500 to-purple-600 rounded-3xl mb-4 shadow-2xl"
          >
            <BookOpen className="w-10 h-10 text-white" />
          </motion.div>
          <h1
            className="text-4xl sm:text-5xl font-black text-white mb-4 uppercase tracking-tight"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            Learn First Aid
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto font-rajdhani">
            Master life-saving skills with comprehensive guides for emergency situations
          </p>
        </motion.div>

        {/* Scenario Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex gap-3 min-w-max sm:min-w-0 sm:grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4">
              {scenarios.map((scenario, index) => (
                <motion.button
                  key={scenario.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setActiveScenario(scenario.id)}
                  className={clsx(
                    'flex flex-col items-center p-4 rounded-2xl border-2 transition-all min-w-35 sm:min-w-0',
                    activeScenario === scenario.id
                      ? `bg-linear-to-br ${scenario.gradient} border-white/30 shadow-xl scale-95`
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                  )}
                >
                  <div
                    className={clsx(
                      'w-12 h-12 rounded-xl flex items-center justify-center mb-2',
                      activeScenario === scenario.id
                        ? `bg-linear-to-br ${scenario.color}`
                        : 'bg-white/10'
                    )}
                  >
                    <scenario.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-3xl mb-1">{scenario.emoji}</span>
                  <span className="font-rajdhani font-bold text-white text-sm text-center">
                    {scenario.title}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scenario Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScenario.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden"
          >
            {/* Scenario Header */}
            <div className={`bg-linear-to-br ${currentScenario.color} p-6 sm:p-8`}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <span className="text-4xl">{currentScenario.emoji}</span>
                </div>
                <div>
                  <h2
                    className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight"
                    style={{ fontFamily: 'var(--font-orbitron)' }}
                  >
                    {currentScenario.title}
                  </h2>
                  <p className="text-white/90 font-rajdhani text-lg mt-1">
                    {currentScenario.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Symptoms */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-orbitron uppercase">
                    Symptoms to Watch For
                  </h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {currentScenario.symptoms.map((symptom, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl"
                    >
                      <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      <span className="text-white/90 font-rajdhani">{symptom}</span>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* DO Steps */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-orbitron uppercase">
                    What to DO
                  </h3>
                </div>
                <div className="space-y-3">
                  {currentScenario.doSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="flex items-start gap-4 p-4 bg-green-500/10 border border-green-500/30 rounded-xl"
                    >
                      <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-green-400 font-bold text-sm">{index + 1}</span>
                      </div>
                      <span className="text-white/90 font-rajdhani text-base leading-relaxed">
                        {step}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* DON'T Steps */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-orbitron uppercase">
                    What NOT to DO
                  </h3>
                </div>
                <div className="space-y-3">
                  {currentScenario.dontSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="flex items-start gap-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl"
                    >
                      <XCircle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
                      <span className="text-white/90 font-rajdhani text-base leading-relaxed">
                        {step}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* When to Call Emergency */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
                    <Phone className="w-5 h-5 text-amber-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-orbitron uppercase">
                    When to Call 108/112
                  </h3>
                </div>
                <div className="space-y-3">
                  {currentScenario.whenToCallEmergency.map((reason, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="flex items-start gap-4 p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl"
                    >
                      <Phone className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                      <span className="text-white/90 font-rajdhani text-base leading-relaxed">
                        {reason}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Additional Tips */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <Info className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-orbitron uppercase">
                    Additional Tips
                  </h3>
                </div>
                <div className="space-y-3">
                  {currentScenario.additionalTips.map((tip, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="flex items-start gap-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl"
                    >
                      <Info className="w-6 h-6 text-blue-400 shrink-0 mt-0.5" />
                      <span className="text-white/90 font-rajdhani text-base leading-relaxed">
                        {tip}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Emergency Notice */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 bg-red-500/10 border-2 border-red-500/30 rounded-2xl"
              >
                <div className="flex gap-4 items-start">
                  <Shield className="w-8 h-8 text-red-400 shrink-0" />
                  <div>
                    <h4 className="font-orbitron font-bold text-red-400 text-lg mb-2 uppercase">
                      Important Reminder
                    </h4>
                    <p className="text-white/90 font-rajdhani text-base leading-relaxed">
                      This information is for educational purposes and basic first aid. In serious
                      emergencies, always call 108 or 112 immediately. Professional medical care is
                      essential for proper treatment and recovery.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-white/70 font-rajdhani text-lg mb-4">
            Ready to test your knowledge?
          </p>
          <motion.a
            href="/quiz"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold rounded-2xl shadow-xl transition-all font-rajdhani text-lg uppercase tracking-wide"
          >
            Take the Quiz
            <CheckCircle className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </main>
    </div>
  );
}
