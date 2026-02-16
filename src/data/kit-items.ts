import { KitProduct } from '@/types';

export const kitProducts: KitProduct[] = [
  // --- BASICS & WOUND CARE ---
  {
    id: 'adhesive-bandages',
    name: 'Adhesive Bandages (Band-Aids)',
    description: 'Assorted sizes for small cuts, blisters, and scrapes. Breathable and sterile.',
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1579722820308-d74e5719bc94?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=adhesive+bandages+assorted+waterproof',
    isEssential: true,
    tags: ['Cuts', 'Scrapes', 'Bleeding']
  },
  {
    id: 'antiseptic-liquid',
    name: 'Antiseptic Liquid (Dettol/Savlon)',
    description: 'Essential for cleaning wounds, disinfecting skin, and preventing infections.',
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=antiseptic+liquid+dettol+savlon',
    isEssential: true,
    tags: ['Infection', 'Cleaning', 'Sanitation']
  },
  {
    id: 'sterile-gauze',
    name: 'Sterile Gauze Swabs',
    description: 'Absorbent pads for cleaning wounds and covering larger scrapes or cuts.',
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1603398938378-e54eab446f91?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=sterile+gauze+swabs+10cm',
    isEssential: true,
    tags: ['Bleeding', 'Trauma', 'Deep Cuts']
  },
  {
    id: 'medical-tape',
    name: 'Micropore Surgical Tape',
    description: 'Breathable, hypoallergenic tape to secure gauze and bandages firmly.',
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1628593452434-29778736d4f9?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=micropore+surgical+tape+1+inch',
    isEssential: true,
    tags: ['Dressings', 'Support', 'Fixation']
  },
  {
    id: 'crepe-bandage',
    name: 'Elastic Crepe Bandage',
    description: 'Provides compression and support for sprains, strains, and fractures.',
    category: 'Trauma',
    image: 'https://images.unsplash.com/photo-1628594246132-8419616ac870?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=crepe+bandage+6cm',
    isEssential: true,
    tags: ['Sprains', 'Fractures', 'Support']
  },
  
  // --- MEDICATIONS & OINTMENTS ---
  {
    id: 'burn-gel',
    name: 'Burn Cooling Gel/Cream',
    description: 'Immediate relief for minor burns and scalds. Cools and soothes skin.',
    category: 'Essentials',
    image: 'https://placehold.co/600x400/e2e8f0/475569?text=Burn+Cream', // Placeholder
    amazonUrl: 'https://www.amazon.in/s?k=burnol+cream+for+burns',
    isEssential: true,
    tags: ['Burns', 'Scalds', 'Pain Relief']
  },
  {
    id: 'antibiotic-ointment',
    name: 'Antibiotic Ointment',
    description: 'Topical cream (like Betadine/Neosporin) to prevent infection in open wounds.',
    category: 'Essentials',
    image: 'https://placehold.co/600x400/e2e8f0/475569?text=Antibiotic+Ointment', // Placeholder
    amazonUrl: 'https://www.amazon.in/s?k=povidone+iodine+ointment',
    isEssential: true,
    tags: ['Infection', 'Cuts', 'Safety']
  },
  {
    id: 'ors-packets',
    name: 'Oral Rehydration Salts (ORS)',
    description: 'Vital for treating dehydration caused by heat exhaustion or diarrhea.',
    category: 'Essentials',
    image: 'https://placehold.co/600x400/e2e8f0/475569?text=ORS+Packets', // Placeholder
    amazonUrl: 'https://www.amazon.in/s?k=ors+powder+packets+electral',
    isEssential: true,
    tags: ['Dehydration', 'Heat Stroke', 'Electrolytes']
  },

  // --- TOOLS & EQUIPMENT ---
  {
    id: 'trauma-shears',
    name: 'Medical Trauma Shears',
    description: 'Blunt-tip scissors to safely cut clothing or bandages without injuring skin.',
    category: 'Tools',
    image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=trauma+shears+medical',
    isEssential: true,
    tags: ['Access', 'Clothing', 'Safety']
  },
  {
    id: 'medical-tweezers',
    name: 'Stainless Steel Tweezers',
    description: 'Precision tool for removing splinters, glass, or debris from wounds.',
    category: 'Tools',
    image: 'https://placehold.co/600x400/e2e8f0/475569?text=Tweezers', // Placeholder
    amazonUrl: 'https://www.amazon.in/s?k=surgical+tweezers+first+aid',
    isEssential: true,
    tags: ['Splinters', 'Debris', 'Precision']
  },
  {
    id: 'digital-thermometer',
    name: 'Digital Thermometer',
    description: 'Fast and accurate body temperature measurement for detecting fever.',
    category: 'Diagnostic',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=digital+thermometer+flexible+tip',
    isEssential: true,
    tags: ['Fever', 'Monitoring', 'Diagnosis']
  },
  {
    id: 'pulse-oximeter',
    name: 'Pulse Oximeter',
    description: 'Monitors oxygen saturation (SpO2) and pulse rate. Crucial for respiratory issues.',
    category: 'Diagnostic',
    image: 'https://images.unsplash.com/photo-1598331668826-20cecc596b86?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=pulse+oximeter',
    isEssential: false,
    tags: ['Oxygen', 'Respiratory', 'COVID-19']
  },

  // --- PROTECTION & MISC ---
  {
    id: 'nitrile-gloves',
    name: 'Nitrile Disposable Gloves',
    description: 'Latex-free gloves to protect against bloodborne pathogens and cross-contamination.',
    category: 'Sanitation',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=nitrile+examination+gloves+powder+free',
    isEssential: true,
    tags: ['Safety', 'Hygiene', 'PPE']
  },
  {
    id: 'cpr-mask',
    name: 'CPR Face Shield/Mask',
    description: 'One-way valve barrier for performing mouth-to-mouth resuscitation safely.',
    category: 'Tools',
    image: 'https://images.unsplash.com/photo-1603398930839-847e685f02bc?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=cpr+mask+keychain',
    isEssential: false,
    tags: ['Resuscitation', 'CPR', 'Emergency']
  },
  {
    id: 'safety-pins',
    name: 'Safety Pins (Assorted)',
    description: 'Used to secure bandages, slings, or repair clothing in emergencies.',
    category: 'Tools',
    image: 'https://placehold.co/600x400/e2e8f0/475569?text=Safety+Pins', // Placeholder
    amazonUrl: 'https://www.amazon.in/s?k=safety+pins+assorted+sizes',
    isEssential: false,
    tags: ['Fixation', 'Slings', 'Utility']
  }
];