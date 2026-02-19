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
  {
    id: 1,
    title: 'Move to a Safe Distance',
    description:
      'Immediately move the victim away from the snake to a safe location at least 20 feet away. This prevents the snake from striking again. Do NOT attempt to catch, chase, or kill the snake as this puts you at risk of being bitten as well. Identifying the snake is helpful but not necessary for treatment, and attempting to do so can cause another bite. Remember, even dead snakes can deliver venom through reflex actions. Your priority is getting the victim to safety, not identifying the snake.',
    icon: '🚶‍♀️'
  },
  {
    id: 2,
    title: 'Call Emergency Services (112 / 108)',
    description:
      'Call emergency services immediately at 112 or 108. Time is critical with snake bites. Clearly inform the operator that this is a snake bite emergency and provide your exact location. If you noticed the snake\'s appearance such as color, pattern, size, or shape, mention these details as they can help identify the species and determine the appropriate antivenom. However, do not delay the call to gather this information. The operator will dispatch an ambulance and may provide additional guidance while you wait.',
    icon: '📞'
  },
  {
    id: 3,
    title: 'Keep the Victim Still and Calm',
    description:
      'Keep the victim as still and calm as possible. Physical movement increases heart rate and blood circulation, which can cause venom to spread faster through the body. Help them lie down in a comfortable position on their back or side. Speak to them in a reassuring manner to reduce panic and anxiety, as stress also increases heart rate. Instruct them to breathe slowly and deeply. Keeping the victim calm is crucial to slowing venom absorption and preventing complications.',
    icon: '😌'
  },
  {
    id: 4,
    title: 'Immobilize the Bite Area',
    description:
      'Keep the bitten limb positioned below the level of the heart to slow the spread of venom through the circulatory system. If available, immobilize the limb using a splint made from sticks, cardboard, or rolled newspapers. Secure the splint with cloth strips or bandages, ensuring it is snug but not tight enough to cut off circulation. You can also keep the limb still by supporting it against the body. Do NOT apply a tight tourniquet as this can cause tissue damage and may concentrate venom in one area, leading to severe complications.',
    icon: '🦵',
    warning:
      'Do NOT apply a tight tourniquet, cut the wound, or attempt to suck out the venom.'
  },
  {
    id: 5,
    title: 'Remove Tight Items',
    description:
      'Gently and quickly remove rings, watches, bangles, anklets, bracelets, shoes, or any tight clothing near the bite area. Swelling can occur very rapidly after a snake bite, sometimes within minutes. If jewelry or tight clothing is not removed promptly, the swelling can cause these items to constrict and cut off blood circulation, leading to severe tissue damage, nerve injury, or even loss of the affected limb. Be gentle while removing these items to avoid causing unnecessary movement.',
    icon: '💍'
  },
  {
    id: 6,
    title: 'Clean the Bite Gently',
    description:
      'If clean water and mild soap are available, gently wash the bite area with lukewarm water. This helps reduce the risk of infection. Do NOT scrub or rub the wound vigorously as this can increase venom absorption. Do NOT apply ice, chemicals, ointments, herbs, turmeric, or any home remedies to the wound, as these can worsen tissue damage and complicate treatment. Simply rinse gently, pat dry with a clean cloth, and keep the wound clean and dry until medical help arrives.',
    icon: '💧'
  },
  {
    id: 7,
    title: 'Monitor and Mark Swelling',
    description:
      'Use a pen or marker to draw a circle around the edge of any swelling and write the time next to it. Check every 15 to 20 minutes and mark any new swelling that spreads beyond the original circle, noting the time each time. This helps medical professionals assess how quickly the venom is spreading. Continuously monitor the victim\'s breathing rate, level of alertness, pulse, and pain intensity. Watch for signs of worsening such as difficulty breathing, severe swelling, numbness, confusion, or loss of consciousness. Be prepared to report all these observations to emergency responders when they arrive.',
    icon: '🖊️',
    duration: 120
  }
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
      { id: 1, title: 'Stop the Burning', description: 'Immediately get yourself or the victim away from the source of heat, fire, hot liquid, or steam. If clothing is on fire, remember the three critical steps: STOP moving immediately, DROP to the ground, and ROLL back and forth to smother the flames. Do NOT run as this fans the flames and makes the burn worse. If near water or a blanket, use it to extinguish the fire. Remove the victim from the burning area to prevent smoke inhalation and further injury. Safety first - make sure you are not putting yourself at risk while helping others.', icon: '🛑' },
      { id: 2, title: 'Cool with Water', description: 'Run cool or lukewarm tap water over the burned area for at least 20 minutes. This is the most important step for reducing tissue damage and relieving pain. The water should be cool but NOT ice cold, as extreme cold can cause additional tissue damage. If running water is not available, immerse the burn in a container of cool water or apply cool, wet cloths, changing them frequently to maintain coolness. Continue cooling for the full 20 minutes even if the pain decreases sooner. This step significantly reduces the severity of the burn and speeds healing.', icon: '🚿', duration: 1200, warning: 'Do NOT use ice, butter, or toothpaste.' },
      { id: 3, title: 'Remove Jewelry', description: 'Gently and quickly remove all rings, watches, bracelets, bangles, anklets, belts, and any tight clothing from around the burned area before swelling begins. Burns cause rapid swelling within minutes, and if jewelry or tight items are not removed immediately, they can constrict and cut off blood flow, leading to serious complications including tissue death and possible loss of fingers or limbs. Remove these items as soon as possible but be very gentle to avoid causing additional pain or injury to the burned skin.', icon: '💍' },
      { id: 4, title: 'Protect the Burn', description: 'After cooling, loosely cover the burn with plastic cling film or a clean, non-fluffy cloth to protect it from infection and reduce pain. Lay the cling film lengthwise over the burn rather than wrapping it around a limb, as swelling may continue. If cling film is not available, use a clean plastic bag for hands or feet, or a sterile, non-stick dressing. Do NOT use cotton wool or fluffy materials as fibers can stick to the wound and cause infection. Do NOT apply creams, ointments, butter, oil, or ice directly to the burn.', icon: '🩹' },
      { id: 5, title: 'Elevate if Possible', description: 'If the burn is on an arm or leg, raise the injured limb above the level of the heart. This helps reduce swelling and decreases blood flow to the area, which in turn reduces pain and promotes healing. Keep the limb elevated comfortably using pillows, cushions, or by resting it on furniture. Maintain elevation whenever possible, especially during the first 24 to 48 hours after the injury. Do not elevate if it causes severe pain or if there are other injuries that make elevation unsafe.', icon: '🦵' },
      { id: 6, title: 'Seek Expert Help', description: 'Call 112 immediately or go to the nearest hospital if the burn is larger than the victim\'s palm, if it affects the face, hands, feet, genitals, or major joints, or if the burn is deep with white or charred skin. Also seek medical help for all chemical and electrical burns, burns to babies or elderly people, or if the victim is having difficulty breathing. Even minor-looking burns can be serious - when in doubt, always get professional medical evaluation. Do NOT attempt to treat serious burns at home.', icon: '🏥' },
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
      { id: 1, title: 'Sit & Rest', description: 'Help the person sit down immediately on the floor in a comfortable position, ideally leaning their back against a wall or solid support. This W-position (sitting with knees bent) reduces strain on the heart and makes breathing easier. Sitting on the floor is safer than a chair in case they lose consciousness and fall. Keep them calm and still - any physical exertion can worsen the heart attack by increasing heart workload and oxygen demand. Do NOT let them lie flat as this makes breathing harder.', icon: '🧘‍♂️' },
      { id: 2, title: 'Call 112 / 102', description: 'Call emergency services immediately at 112 or 102. Every second counts during a heart attack. Clearly state to the operator that you suspect a heart attack and provide your exact location. Describe the symptoms the person is experiencing such as chest pain, pressure, shortness of breath, pain radiating to the left arm or jaw, sweating, nausea, or dizziness. The operator will dispatch an ambulance with cardiac equipment and may provide additional life-saving instructions while you wait. Do NOT attempt to drive the person to the hospital yourself.', icon: '📞' },
      { id: 3, title: 'Give Aspirin', description: 'If the person is fully alert, conscious, and NOT allergic to aspirin, have them chew and swallow one full-strength 325mg aspirin tablet. Chewing the aspirin rather than swallowing it whole allows it to be absorbed faster into the bloodstream. Aspirin helps thin the blood and can prevent further clotting in the coronary arteries, potentially reducing heart damage. However, do NOT give aspirin if the person is unconscious, having difficulty swallowing, has a known aspirin allergy, or is already taking blood thinners. When in doubt, wait for paramedics.', icon: '💊', warning: 'Only if they are not allergic to aspirin.' },
      { id: 4, title: 'Loosen Clothing', description: 'Loosen any tight clothing around the person\'s neck, chest, and waist. Unbutton shirt collars, loosen neckties, belts, bras, and any restrictive garments. This helps them breathe more easily and reduces physical restriction that could add stress to the heart. Opening windows or using a fan to provide fresh air circulation can also help. Keep the person comfortable and reassure them continuously. Anxiety and panic can worsen a heart attack, so speak calmly and stay with them.', icon: '👕' },
      { id: 5, title: 'Monitor & Wait', description: 'Stay with the person continuously until emergency services arrive. Monitor their breathing, pulse, and level of consciousness closely. Be prepared to perform CPR (cardiopulmonary resuscitation) if they stop breathing or lose consciousness. If you notice the person becoming unresponsive, not breathing normally, or gasping, immediately call out for help and begin chest compressions at a rate of 100 to 120 compressions per minute. Do NOT leave the person alone except to call for emergency help if no one else is available.', icon: '👁️' },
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
      { id: 1, title: 'Assess Severity', description: 'Quickly ask the person "Are you choking?" to determine the severity. If they can cough forcefully, speak, or breathe, it means some air is getting through - this is a partial airway obstruction. Encourage them to keep coughing vigorously as this is the body\'s natural and most effective way to clear the airway. Do NOT interfere with their coughing. However, if they cannot cough, speak, cry, or breathe, or if their cough becomes silent and weak, this is a complete airway blockage and you must act immediately. Other warning signs include inability to speak, clutching the throat with both hands (universal choking sign), blue skin or lips, and panicked expression.', icon: '❓' },
      { id: 2, title: '5 Back Blows', description: 'Stand to the side and slightly behind the choking person. Support their chest with one hand and lean them forward at the waist so that the object blocking their airway will come out of their mouth rather than moving further down. Using the heel of your other hand, give up to 5 sharp, firm blows between their shoulder blades. Each back blow should be delivered with enough force to attempt to dislodge the obstruction. After each blow, check if the object has been expelled. Stop if the obstruction clears before 5 blows are completed.', icon: '✋' },
      { id: 3, title: '5 Abdominal Thrusts', description: 'If back blows do not work, perform the Heimlich maneuver. Stand directly behind the person and wrap your arms around their waist. Make a fist with one hand and place it just above their navel and below the ribcage. Grasp your fist with your other hand and give quick, upward thrusts into the abdomen. Each thrust should be a separate, distinct movement performed with enough force to create an artificial cough that forces air up through the trachea to expel the object. Repeat up to 5 times, checking between each thrust if the object has been expelled. Use abdominal thrusts only for adults and children over 1 year old.', icon: '💪', warning: 'Perform only if they cannot breathe or speak.' },
      { id: 4, title: 'Repeat Cycle', description: 'If the obstruction has not cleared, continue alternating between 5 back blows and 5 abdominal thrusts. Keep repeating this cycle - 5 back blows, then 5 abdominal thrusts - until either the object is expelled from the mouth, the person can breathe or cough forcefully on their own, or they become unconscious. Throughout this process, someone should call emergency services at 112 if not already called. Monitor the person carefully for any changes. Even if the object is expelled, the person should see a doctor as abdominal thrusts can cause internal injuries.', icon: '🔄' },
      { id: 5, title: 'If Unconscious', description: 'If the person becomes unconscious and collapses, immediately call 112 if not already done and lower them carefully to the ground on their back. Begin CPR immediately starting with chest compressions - 30 compressions followed by 2 rescue breaths. Before giving rescue breaths, open their mouth and look for the object - if you can see it and it is easily accessible, try to remove it with your fingers. However, do NOT perform blind finger sweeps as this can push the object deeper. Continue CPR cycles of 30 compressions and 2 breaths until emergency medical help arrives, the object is expelled, or the person starts breathing on their own.', icon: '📞' },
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
      { id: 1, title: 'Call 112 Immediately', description: 'Heatstroke is a life-threatening medical emergency that requires immediate professional treatment. Call emergency services at 112 without delay. Heatstroke occurs when the body\'s temperature regulation system fails and body temperature rises above 104°F (40°C). Without rapid medical intervention, heatstroke can cause permanent damage to the brain, heart, kidneys, and muscles, and can be fatal. While waiting for emergency services, begin cooling measures immediately. Every minute counts - heatstroke can cause death or permanent disability within hours if left untreated.', icon: '📞' },
      { id: 2, title: 'Move to Shade', description: 'Immediately move the person out of the heat to a cool, shaded, or air-conditioned environment. The ideal location is an air-conditioned room or vehicle. If air conditioning is not available, move them to the shadiest, coolest area you can find, preferably with good air circulation. Remove them from direct sunlight, hot pavement, or any source of heat. If indoors, turn on fans and open windows to create cross-ventilation. Getting the person out of the heat source is critical to prevent their body temperature from rising further.', icon: '🏠' },
      { id: 3, title: 'Rapid Cooling', description: 'Cool the person\'s body temperature as quickly as possible using any available method. Spray or sponge their entire body with cool (not ice-cold) water and use a fan to increase evaporation. Apply ice packs or cold, wet towels to the neck, armpits, and groin - areas where large blood vessels are close to the skin surface. If available, immerse the person in cool (not ice-cold) water or a cool bath. Continue aggressive cooling until their body temperature drops to 101-102°F (38.3-38.9°C) or until emergency services arrive. Monitor their temperature if possible to avoid overcooling.', icon: '❄️', warning: 'Do NOT use an ice bath for elderly or children.' },
      { id: 4, title: 'Remove Clothing', description: 'Remove as much of the person\'s clothing as possible to allow heat to escape from their body and to enable more effective cooling. Remove heavy clothing, shoes, socks, jackets, and any unnecessary layers. If culturally appropriate and private, remove clothing down to underwear. Wet the remaining clothing with cool water to aid in cooling through evaporation. However, maintain the person\'s dignity and privacy as much as possible given the emergency situation. The goal is to expose as much skin surface area as possible to facilitate rapid cooling.', icon: '👕' },
      { id: 5, title: 'No Fluids if Confused', description: 'Only give water or oral rehydration solution if the person is fully conscious, alert, and able to swallow safely. Have them sip slowly - do NOT force them to gulp large amounts quickly. However, if the person is confused, disoriented, semi-conscious, unconscious, having seizures, or vomiting, do NOT give any fluids by mouth as they could choke or aspirate the liquid into their lungs. Position them on their side in the recovery position if they are unconscious but breathing. The primary treatment for heatstroke is rapid cooling, not hydration, which will be provided intravenously by medical professionals.', icon: '💧', warning: 'Choking risk if they are semi-conscious.' },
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
      { id: 1, title: 'Stop Movement', description: 'Keep the injured area completely still and immobilized immediately. Any movement of a fractured bone can cause further damage to surrounding muscles, blood vessels, and nerves, and can turn a simple fracture into a compound fracture where the bone pierces the skin. Instruct the person not to move the injured limb or body part. Do NOT attempt to straighten, realign, or push back any protruding bones - this can cause severe damage and intense pain. Support the injured area in the position you found it. If the injury involves the neck or spine, do not move the person at all unless they are in immediate danger.', icon: '🛑' },
      { id: 2, title: 'Control Bleeding', description: 'If there is a visible wound with bleeding, it may be a compound (open) fracture where the bone has broken through the skin. Apply gentle but firm pressure around the wound using a clean cloth, sterile gauze, or bandage. Do NOT apply direct pressure on any protruding bone. Do NOT try to push the bone back in or clean the wound. Cover the wound lightly with a sterile dressing to prevent infection. If blood soaks through the first bandage, add more layers on top without removing the first one. Keep pressure steady until bleeding stops. Call emergency services immediately for all compound fractures as they require surgery.', icon: '🩸' },
      { id: 3, title: 'Immobilize / Splint', description: 'Create a splint to prevent movement of the fractured bone. Use rigid materials such as wooden boards, sturdy sticks, rolled newspapers, magazines, or pieces of cardboard. The splint should extend beyond the joints above and below the fracture site to provide adequate support - for example, for a forearm fracture, the splint should extend from hand to elbow. Pad the splint with soft cloth, towels, or clothing to cushion the injured area. Secure the splint in place using bandages, cloth strips, belts, or tape, but do NOT tie too tightly as this can cut off circulation. Check that fingers or toes beyond the injury remain pink and warm.', icon: '📏', warning: 'Do NOT try to push a bone back in.' },
      { id: 4, title: 'Cold Compress', description: 'Apply a cold pack or ice wrapped in a thin towel or cloth to the injured area to reduce swelling, numb pain, and reduce inflammation. Never apply ice directly to the skin as this can cause frostbite and further tissue damage. Apply the cold compress for 15 to 20 minutes at a time, then remove it for 20 minutes before reapplying. If commercial ice packs are not available, use a bag of frozen vegetables, ice cubes in a plastic bag, or a cold, wet cloth. Continue this cold therapy for the first 48 hours after injury to minimize swelling and ease pain.', icon: '🧊', duration: 1200 },
      { id: 5, title: 'Elevate', description: 'If possible and if it does not cause additional pain, raise the injured limb above the level of the person\'s heart. Elevation helps reduce swelling by using gravity to drain excess fluid away from the injured area and decreases blood flow to the site, which reduces bleeding and inflammation. Support the elevated limb on pillows, cushions, folded blankets, or another person\'s lap. Maintain elevation whenever possible, especially during the first 24 to 48 hours. However, do NOT elevate if doing so causes severe pain, if you suspect a spinal injury, or if the fracture is in the pelvis, hip, or thigh.', icon: '⬆️' },
      { id: 6, title: 'Prevent Shock', description: 'Keep the person lying down in a comfortable position and keep them warm to prevent shock, which is a life-threatening condition that can occur with serious injuries. Cover them with blankets, jackets, or any available warm clothing, but avoid overheating. Loosen any tight clothing around the neck and waist. Reassure the person calmly and keep them as comfortable as possible. Do NOT give them anything to eat or drink in case surgery is needed. Monitor their breathing, pulse, and skin color continuously. Watch for signs of shock such as pale or bluish skin, rapid weak pulse, rapid shallow breathing, confusion, or loss of consciousness. Call emergency services immediately and stay with the person until help arrives.', icon: '🛌' }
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
      { id: 1, title: 'Apply Direct Pressure', description: 'Immediately apply very firm, direct pressure to the wound using a clean cloth, sterile gauze pad, bandage, or even your bare hands if nothing else is available. Press down hard and continuously on the wound. The pressure must be firm enough to compress blood vessels and stop the bleeding - gentle pressure will not work for severe bleeding. Use your full palm and body weight if needed. If you have disposable gloves or plastic bags, wear them to protect yourself from bloodborne pathogens. Maintain constant, uninterrupted pressure for at least 10 to 15 minutes without lifting to check if bleeding has stopped, as this can disrupt clot formation and restart bleeding.', icon: '✋', warning: 'Do NOT lift the cloth to check if it stopped.' },
      { id: 2, title: 'Call 112 / 102', description: 'Severe bleeding is a life-threatening medical emergency that can lead to shock and death within minutes. Call emergency services at 112 or 102 immediately, or have someone else make the call while you continue applying pressure to the wound. Clearly state the nature of the emergency, mentioning severe bleeding, and provide your exact location. Describe the source of bleeding if known, such as a deep cut, amputation, or traumatic injury. The operator will provide additional instructions and dispatch an ambulance. Do NOT stop applying pressure to the wound while waiting for help to arrive, as maintaining pressure is the single most important action to save the person\'s life.', icon: '📞' },
      { id: 3, title: 'Elevate Wound', description: 'If possible and if it does not cause additional pain, raise the bleeding body part above the level of the person\'s heart while continuing to apply firm pressure. Elevation uses gravity to reduce blood flow to the wounded area, which helps slow bleeding and promotes clot formation. For example, if the bleeding is from an arm or hand, raise it above the head. If it is from a leg or foot, have the person lie down and prop the leg up on pillows, cushions, or folded blankets. However, do NOT elevate if you suspect a fracture or if the bone is broken, and do NOT move the person if there is any possibility of a spinal injury.', icon: '⬆️' },
      { id: 4, title: 'Add More Layers', description: 'If blood soaks completely through the first cloth or bandage, do NOT remove it. Removing a blood-soaked dressing will disrupt any clots that have begun to form and will cause bleeding to restart or worsen. Instead, add additional clean cloths, gauze, or bandages directly on top of the first layer and continue applying firm pressure. Keep adding layers as needed and press harder if bleeding continues. If you run out of clean materials, use any available fabric such as towels, T-shirts, or clothing. The goal is to build up layers that will help the blood clot while maintaining constant pressure on the wound.', icon: '🩹' },
      { id: 5, title: 'Tourniquet (Last Resort)', description: 'Apply a tourniquet ONLY if direct pressure fails to control life-threatening bleeding from an arm or leg, and ONLY if the person will die without it. Place a commercial tourniquet or a makeshift one (made from a belt, necktie, cloth strip at least 2 inches wide) 2 to 3 inches above the wound, between the wound and the heart, but never directly over a joint. Tighten it until bleeding stops completely. Once applied, do NOT loosen or remove the tourniquet - only medical professionals should do this. Write down the time the tourniquet was applied on the person\'s forehead or nearby skin. Be aware that tourniquet use may result in loss of the limb, but it can save the person\'s life when bleeding cannot be controlled any other way.', icon: '🎗️', warning: 'Only for life-threatening limb bleeding.' },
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
      { id: 1, title: 'Think F.A.S.T.', description: 'Use the F.A.S.T. test to quickly identify stroke symptoms. F - Face drooping: Ask the person to smile. Does one side of the face droop or feel numb? A - Arm weakness: Ask them to raise both arms. Does one arm drift downward or feel weak? S - Speech difficulty: Ask them to repeat a simple sentence. Is their speech slurred, strange, or hard to understand? T - Time to call 112: If any of these signs are present, even if they disappear, call emergency services immediately. Other signs include sudden severe headache, trouble seeing in one or both eyes, difficulty walking, dizziness, loss of balance or coordination, confusion, and sudden numbness especially on one side of the body.', icon: '⏱️' },
      { id: 2, title: 'Call 112 Immediately', description: 'Call emergency services at 112 immediately. Stroke is a medical emergency where every single minute matters. Brain cells die rapidly when deprived of oxygen. Treatment must begin within 3 to 4.5 hours of symptom onset for the best outcomes, and the earlier treatment starts, the better the chances of recovery and survival. When calling, clearly state that you suspect a stroke, describe the symptoms you observed, and provide the exact time the symptoms began or were first noticed. This timing information is critical for doctors to determine the appropriate treatment. Do NOT wait to see if symptoms improve - even if symptoms seem to resolve, permanent brain damage may be occurring.', icon: '📞' },
      { id: 3, title: 'Note the Time', description: 'Note and record the exact time when symptoms first began or when the person was last seen well and symptom-free. This information is absolutely critical for medical treatment decisions. Clot-busting drugs can only be given within a specific time window, typically within 3 to 4.5 hours of symptom onset. Write down the time on paper, in your phone, or tell it to emergency dispatchers and remember it. If the person woke up with symptoms, the time they were last known to be normal is used. Share this timing information with paramedics and hospital staff immediately upon their arrival, as it may determine whether life-saving treatments can be administered.', icon: '📝' },
      { id: 4, title: 'Safe Positioning', description: 'Help the person lie down on their side in the recovery position with their head and shoulders slightly elevated using pillows or cushions. This semi-reclined side position helps prevent choking if they vomit and keeps the airway open. If they are conscious, keep them calm and comfortable. Loosen any tight clothing around the neck, chest, or waist. Do NOT allow them to get up and walk around, as they may fall due to weakness or loss of balance. If they become unconscious but are still breathing, maintain the recovery position on their side. If they stop breathing, begin CPR immediately and continue until emergency help arrives.', icon: '🛌' },
      { id: 5, title: 'Do NOT Give Food', description: 'Do NOT give the person anything to eat or drink, including water, medication, or food. Stroke often causes difficulty swallowing (dysphagia), even if the person seems alert and asks for water. Giving food or fluids can cause choking or aspiration, where material enters the lungs instead of the stomach, leading to pneumonia or suffocation. Even small sips of water can be dangerous. Also, do NOT give aspirin or other medications unless specifically instructed by emergency medical personnel, as some strokes are caused by bleeding in the brain, and aspirin could make bleeding worse. Wait for medical professionals to assess the situation before providing any oral intake.', icon: '🚫', warning: 'High choking risk.' },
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
      { id: 1, title: 'Do NOT Touch Victim', description: 'Do NOT touch the person if they are still in contact with the electrical source. Electricity can flow from the source through their body to you, causing you to be electrocuted as well. Even if you want to help immediately, touching them while they are still connected to electricity can result in your death or serious injury. Stop, assess the situation, and ensure the power source is turned off before approaching. Even after power is off, approach cautiously. If you see power lines down, stay at least 20 feet (6 meters) away and call emergency services. Never assume a downed power line is dead - it may still be energized.', icon: '🚫', warning: 'TOUCHING THEM CAN KILL YOU.' },
      { id: 2, title: 'Turn Off Power', description: 'If it is safe to do so, immediately turn off the electrical power source at the main breaker, fuse box, or circuit panel. If the shock came from an appliance, unplug it from the wall outlet. If you can reach the power switch or plug safely without getting near the victim, turn it off. Look for other ways to cut power such as switching off the main electrical supply to the building. Do this quickly but safely - ensure you are not standing in water, touching metal, or creating another hazard for yourself. If the power source cannot be turned off safely or easily, do NOT attempt it yourself. Instead, call emergency services and wait for professionals.', icon: '🔌' },
      { id: 3, title: 'Separate with Wood', description: 'If you cannot turn off the power source and the victim is still in contact with electricity, use a completely dry, non-conductive object to separate them from the electrical source. Good options include a dry wooden broom handle, wooden chair, dry wooden stick, plastic pipe, rubber mat, or thick folded dry cardboard. Stand on a dry, non-conductive surface like a rubber mat, wooden board, or thick pile of dry newspapers to insulate yourself from the ground. Push or pull the victim away from the electrical source without directly touching them or the source. Do this ONLY if the power absolutely cannot be turned off and the victim will die without intervention. Never use anything metal or wet.', icon: '🧹', warning: 'Only if power cannot be turned off.' },
      { id: 4, title: 'Call 112', description: 'Call emergency services at 112 immediately, even if the person appears unharmed or claims to feel fine. Electrical injuries can cause serious internal damage that is not visible externally. Electric current can disrupt the heart\'s rhythm (causing cardiac arrest hours later), damage internal organs, cause internal burns along the current\'s path through the body, and lead to delayed complications. All electrical shock victims should be evaluated by medical professionals. Describe what happened, the voltage if known (household vs high-voltage), how long the contact lasted, and any visible injuries. Paramedics can monitor heart rhythm and provide necessary treatment.', icon: '📞' },
      { id: 5, title: 'Check Breathing', description: 'Once it is safe to approach, check if the person is breathing and has a pulse. Place your ear near their mouth and nose to listen and feel for breath. Look for chest rise and fall. Check for a pulse at the neck (carotid artery) or wrist. If they are not breathing or have no pulse, begin CPR immediately. Start with 30 chest compressions at a rate of 100 to 120 per minute, followed by 2 rescue breaths. Continue CPR until emergency services arrive or the person starts breathing on their own. If they are breathing but unconscious, place them in the recovery position on their side. Check for burns at entry and exit points of electricity and cover with sterile dressings.', icon: '🫁' },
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
      { id: 1, title: 'Safety First', description: 'Get the person out of the water as quickly and safely as possible, but do NOT put yourself in danger in the process. If you are not a trained water rescuer and the person is far from shore or in deep water, do NOT jump in to save them - you could drown as well. Instead, throw them a flotation device, rope, or extend a long pole or branch for them to grab. If you must enter the water, bring a flotation device with you. Once on land or in shallow water, move them to a flat, firm surface immediately. Remove them from the water even if they seem to be breathing, as secondary drowning can occur later. Your safety is paramount - a drowned rescuer helps no one.', icon: '⚓' },
      { id: 2, title: 'Check Breathing', description: 'Immediately check if the person is breathing. Tilt their head back slightly to open the airway, place your ear close to their mouth and nose, and look, listen, and feel for breathing for no more than 10 seconds. Look for chest movement rising and falling. Listen for the sound of air moving. Feel for breath on your cheek. If they are breathing normally, place them in the recovery position on their side. If they are not breathing or only gasping, they need immediate rescue breaths and CPR. Check for a pulse at the neck (carotid artery) for no more than 10 seconds. Even if there is a pulse but no breathing, rescue breaths are critical.', icon: '👃' },
      { id: 3, title: 'Start CPR', description: 'For drowning victims who are not breathing, start CPR immediately with 5 initial rescue breaths before beginning chest compressions. This is different from cardiac arrest CPR, which starts with compressions. Tilt the head back, lift the chin, pinch the nose shut, seal your mouth over theirs, and give 5 full breaths, watching for chest rise with each breath. Then begin cycles of 30 chest compressions (pushing hard and fast in the center of the chest at a rate of 100-120 per minute, allowing full chest recoil) followed by 2 rescue breaths. Continue this 30:2 cycle without stopping until emergency help arrives, an automated external defibrillator (AED) is available, or the person starts breathing on their own.', icon: '🫁', warning: 'Drowning CPR starts with breaths, unlike cardiac CPR.' },
      { id: 4, title: 'Call 112', description: 'Call emergency services at 112 as soon as possible. If you are alone, provide 1 minute of CPR first (about 2 cycles of 30 compressions and 2 breaths), then call for help. If others are present, have someone call immediately while you continue CPR. All drowning victims require hospital evaluation, even if they seem to recover completely. Complications such as secondary drowning (water in lungs causing breathing problems hours later), pneumonia, heart rhythm problems, and brain damage from oxygen deprivation can develop later. Inform emergency responders how long the person was underwater if known, water temperature, and whether the water was fresh or salt water.', icon: '📞' },
      { id: 5, title: 'Prevent Hypothermia', description: 'Remove all wet clothing as soon as it is safe to do so without interrupting CPR or critical care. Wet clothing rapidly lowers body temperature and can lead to dangerous hypothermia, especially in cold water drowning cases. Dry the person gently but quickly with towels. Wrap them in dry blankets, jackets, coats, or any warm, dry materials available. Cover their head and neck as significant heat is lost from these areas. If indoors, move them to a warm room and consider using warm (not hot) heating pads or hot water bottles wrapped in cloth placed on the torso, neck, and groin. Do NOT rub their skin vigorously. Monitor for signs of hypothermia including shivering, confusion, and blue skin.', icon: '🧥' },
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
      { id: 1, title: 'Protect the Head', description: 'Quickly place something soft under the person\'s head to prevent head injury from striking the ground during convulsions. Use a folded jacket, sweater, cushion, pillow, towel, or any available soft material. If nothing is available, you can cradle their head gently in your lap. Be careful not to restrict their movement or hold their head too tightly - the goal is simply to cushion the impact. If they are wearing glasses, carefully remove them to prevent injury. Time the seizure from the moment it starts, as duration is important medical information. Most seizures last 1 to 3 minutes and stop on their own.', icon: '🧥' },
      { id: 2, title: 'Clear the Area', description: 'Immediately move away all hard, sharp, or dangerous objects from around the person to prevent injury during the seizure. Remove furniture, tables, chairs, sharp objects, hot drinks, glass items, and any other hazards from the immediate area. Create a safe zone of at least 3 feet around them in all directions. If they are near stairs, a fireplace, a road, or water, try to move them to a safer location if possible, but only if you can do so without putting yourself or them at greater risk. If moving them is not safe, create a protective barrier around the hazard using cushions, blankets, or your own body to prevent them from hitting it.', icon: '🧹' },
      { id: 3, title: 'Time the Seizure', description: 'Note the exact time the seizure started by checking your watch, phone, or clock. Timing is critical because if a seizure lasts longer than 5 minutes, it becomes a medical emergency requiring immediate professional intervention. Use a stopwatch or count the seconds if possible. Also observe and remember what you see - which part of the body is moving, whether movements are on one side or both sides, if there are eye movements, color changes in the face, or loss of consciousness. This information will be valuable for medical personnel. If the seizure lasts longer than 5 minutes, or if a second seizure starts before the person has fully recovered from the first one, call emergency services at 112 immediately.', icon: '⏲️' },
      { id: 4, title: 'Do NOT Restrain', description: 'Never try to hold the person down, stop their movements, or restrain them during a seizure. You cannot stop a seizure once it has started, and attempting to hold them down can cause injuries to both you and the person seizing, including dislocated joints, broken bones, and muscle tears. Do NOT put anything in their mouth - contrary to popular myth, it is physically impossible to swallow your tongue during a seizure. Putting objects (fingers, spoons, wallets) in the mouth can break teeth, cause choking, or injure the person or your fingers if they bite down. Simply let the seizure run its course while keeping the person safe from external harm.', icon: '🚫' },
      { id: 5, title: 'Recovery Position', description: 'Once the seizure has ended and the shaking has completely stopped, very gently roll the person onto their side into the recovery position. This position keeps the airway open and allows any fluid, saliva, or vomit to drain out of the mouth rather than being inhaled into the lungs. Support their head and ensure it is tilted back slightly. Loosen any tight clothing around the neck, chest, and waist. The person will likely be confused, disoriented, drowsy, or unresponsive for several minutes to an hour after the seizure (called the postictal state). Stay with them, speak calmly and reassuringly, and do NOT give them anything to eat or drink until they are fully alert and can swallow safely. Gently wipe away any saliva.', icon: '🛌' },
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
      { id: 1, title: 'Lower Safely', description: 'If you notice someone is about to faint (they may look pale, feel dizzy, sweaty, or nauseous), help them lie down or sit with their head between their knees immediately before they fall and injure themselves. If they have already fainted, gently lower them to the ground, supporting their head and neck to prevent injury. Lay them flat on their back on the floor or ground. Do NOT try to catch them if they are falling, as you both might get injured. Do NOT attempt to prop them up in a sitting position or hold them upright, as this reduces blood flow to the brain and can prolong unconsciousness or cause seizure-like activity.', icon: '🤲' },
      { id: 2, title: 'Elevate Legs', description: 'Raise the person\'s legs and feet approximately 12 inches (30 centimeters) above the level of their heart. You can prop their legs up on a chair, box, backpack, folded blankets, pillows, or even on your own lap. This position uses gravity to help blood flow from the legs back to the brain, which can restore consciousness more quickly. Keep their legs elevated until they are fully awake and alert. However, do NOT elevate the legs if you suspect a head, neck, back, or leg injury, or if raising the legs causes pain. If the person has vomited or is vomiting, turn them on their side instead to prevent choking.', icon: '🦵' },
      { id: 3, title: 'Loosen Clothing', description: 'Loosen any tight or restrictive clothing that might be affecting circulation or making breathing difficult. Unbutton or loosen shirt collars, neckties, belts, bras, tight waistbands, scarves, and any constricting jewelry around the neck. This helps improve blood circulation and makes breathing easier. Also check for and remove anything that might be restricting the neck, chest, or waist areas. If the person is in a hot environment or overdressed, remove outer layers of clothing such as jackets, sweaters, or heavy shirts to help prevent overheating and promote cooling.', icon: '👕' },
      { id: 4, title: 'Fresh Air', description: 'Ensure the person is getting plenty of fresh air and oxygen. If indoors, open nearby windows and doors to allow fresh air circulation. Turn on fans or air conditioning to improve air flow and cool the environment. If outdoors, move them to a shaded, cooler area if possible. Fan the person\'s face gently with your hand, a piece of paper, a magazine, or a hand fan to increase air circulation around them. However, if the weather is cold, ensure they are warm enough and not exposed to extreme cold. Good ventilation helps increase oxygen levels and can speed recovery from fainting.', icon: '💨' },
      { id: 5, title: 'Monitor Recovery', description: 'The person should regain consciousness within 1 minute after fainting. While waiting, continuously check their breathing and pulse. Once they wake up, have them continue lying down with legs elevated for at least 10 to 15 minutes before attempting to sit up. When they do sit up, have them do so slowly to prevent fainting again. Before standing, have them sit on the edge for a few minutes. If they do not wake up within 1 minute, call emergency services at 112 immediately. Also call 112 if they have injured themselves in the fall, if they are pregnant, diabetic, or have heart problems, if they have repeated fainting episodes, or if they have chest pain, irregular heartbeat, or difficulty breathing.', icon: '⏱️', duration: 60 },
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
      { id: 1, title: 'Stop Activity', description: 'Stop all physical activity and exertion immediately. Continuing to push through extreme fatigue can lead to serious conditions like heatstroke, heart problems, or collapse. If exercising, working, or engaged in any strenuous activity, stop completely right away. Sit down or lie down in a comfortable position. Do NOT try to "push through" or ignore the warning signs your body is giving you. Fatigue is your body\'s way of telling you that it needs rest and recovery. Ignoring severe exhaustion can have serious medical consequences including heat-related illness, dehydration, heart strain, or injury from impaired coordination and judgment.', icon: '🛑' },
      { id: 2, title: 'Rest in Cool Area', description: 'Move to a cool, shaded, or air-conditioned environment away from direct sunlight, heat, and humidity. If outdoors, find shade under a tree, building overhang, umbrella, or any covered area. If indoors, go to an air-conditioned room or the coolest area available. Turn on fans or open windows to improve air circulation. Remove yourself from hot pavement, asphalt, or any heat-radiating surfaces. If possible, lie down in a comfortable position to allow your body to fully rest and recover. Avoid hot, stuffy, or poorly ventilated areas. A cool environment helps your body regulate temperature and recover from exertion more quickly.', icon: '🏠' },
      { id: 3, title: 'Sip Water', description: 'Drink water or an electrolyte replacement drink in small, frequent sips rather than large gulps. Drinking too much too quickly can cause nausea or vomiting. Take small sips every few minutes until you have consumed at least 1 to 2 glasses of fluid over 15 to 30 minutes. Cool (not ice-cold) water is ideal. If available, sports drinks or oral rehydration solutions (ORS) are even better as they replace both fluids and electrolytes (salts) lost through sweat. Avoid alcohol, caffeinated beverages (coffee, tea, energy drinks), and sugary sodas as these can worsen dehydration. Continue drinking fluids regularly even after you start feeling better.', icon: '💧' },
      { id: 4, title: 'Cool Down', description: 'Help lower your body temperature by applying cool, damp cloths or towels to your forehead, back of the neck, wrists, inner elbows, and ankles - areas where blood vessels are close to the skin surface. Wet a cloth or towel with cool (not ice-cold) water, wring it out, and place it on these pulse points. Replace the cloths when they warm up. You can also splash cool water on your face and arms, take a cool (not cold) shower, or use a spray bottle filled with cool water to mist your skin. Run cool water over your wrists for 1 to 2 minutes. Do NOT use ice or extremely cold water as this can cause shivering, which generates more heat.', icon: '❄️' },
      { id: 5, title: 'Rest 15-30 Minutes', description: 'Allow your body at least 15 to 30 minutes of complete rest to recover and for your body temperature and heart rate to return to normal. Lie down or recline comfortably with your legs slightly elevated if possible. Breathe slowly and deeply. Monitor how you feel - you should notice gradual improvement in energy levels, reduction in dizziness or lightheadedness, and normalization of breathing. Do NOT resume physical activity until you feel completely recovered and all symptoms have resolved. If symptoms persist or worsen after 30 minutes of rest, or if you develop severe symptoms like chest pain, severe headache, confusion, or inability to drink, seek medical attention immediately by calling 112.', icon: '⏱️', duration: 900 },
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
      { id: 1, title: 'Recognize Signs', description: 'Learn to identify the warning signs and symptoms of dehydration at various levels of severity. Early signs include increased thirst, dry or sticky mouth, dry lips and tongue, decreased urine output, and dark yellow or amber-colored urine (instead of pale yellow). Moderate dehydration symptoms include headache, dizziness or lightheadedness when standing, fatigue or weakness, dry skin that lacks elasticity, decreased urination (no urine for 8 hours), sunken eyes, and rapid heartbeat. Severe dehydration is a medical emergency with symptoms including extreme thirst, very dark urine or no urination, confusion or irritability, rapid breathing, cold hands and feet, blue lips, and loss of consciousness. If you notice signs of moderate to severe dehydration, seek medical help immediately.', icon: '🔍' },
      { id: 2, title: 'Small Sips', description: 'Begin rehydration by drinking small amounts of fluid frequently rather than large amounts all at once. Take 2 to 3 small sips or swallows of water every 5 to 10 minutes. Drinking too much too quickly can cause nausea, vomiting, and stomach cramps, which can worsen dehydration. Start with cool (not ice-cold) water. If water stays down well for 30 minutes, you can gradually increase the amount. Over the course of several hours, aim to drink at least 1 to 2 liters of fluid. Do NOT gulp down large quantities of water rapidly. If vomiting occurs, wait 15 to 30 minutes, then restart with even smaller sips of fluid. The goal is steady, gradual rehydration.', icon: '💧' },
      { id: 3, title: 'Use ORS', description: 'Oral Rehydration Solution (ORS) is significantly more effective than plain water for treating moderate to severe dehydration because it replaces both lost fluids and essential electrolytes (sodium, potassium, chloride) that are depleted during dehydration. ORS packets are available at pharmacies and should be mixed with clean water according to package directions. If commercial ORS is not available, you can make a homemade version by mixing 1 liter (about 4 cups) of clean water with 6 level teaspoons of sugar and half a level teaspoon of salt. Stir until completely dissolved. Give ORS in small, frequent sips. ORS is especially important for dehydration caused by diarrhea, vomiting, or intense physical exertion.', icon: '📦' },
      { id: 4, title: 'Avoid Heat', description: 'Move to and remain in a cool, shaded, or air-conditioned environment while rehydrating. Heat exposure worsens dehydration by causing continued fluid loss through sweating. If outdoors, find shade immediately under a tree, building, tent, umbrella, or any covered area. If indoors, go to the coolest room, preferably one with air conditioning. Turn on fans to improve air circulation. Remove excess clothing and loosen tight garments. Rest quietly and avoid any physical activity or exertion. If possible, lie down in a cool, comfortable position. Apply cool, damp cloths to the forehead, neck, and wrists to help lower body temperature. Stay in the cool environment until you are fully rehydrated and all symptoms have resolved.', icon: '🏠' },
      { id: 5, title: 'Monitor Urination', description: 'Monitor your urine output and color as key indicators of hydration status and recovery. Normal, well-hydrated urine should be pale yellow or straw-colored and produced regularly every 2 to 4 hours. Dark yellow, amber, or brown urine indicates continued dehydration. If you have not urinated for 8 hours or longer, this is a serious warning sign. As you rehydrate, your urine should gradually become lighter in color and more frequent. Seek immediate medical help by calling 112 or going to the emergency room if you experience no urination for 8 to 12 hours, severe confusion or disorientation, loss of consciousness, seizures, rapid or weak pulse, rapid breathing, extreme dizziness, or inability to keep fluids down due to persistent vomiting.', icon: '🏥' },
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
