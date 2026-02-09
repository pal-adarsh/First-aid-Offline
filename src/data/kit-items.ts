import { KitProduct } from '@/types';

export const kitProducts: KitProduct[] = [
  {
    id: 'adhesive-bandages',
    name: 'Adhesive Bandages (Band-Aids)',
    description: 'Assorted sizes for small cuts and scrapes. Breathable and sterile.',
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1579722820308-d74e5719bc94?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=adhesive+bandages+assorted',
    isEssential: true,
    tags: ['Cuts', 'Scrapes', 'Bleeding']
  },
  {
    id: 'antiseptic-liquid',
    name: 'Antiseptic Liquid (Dettol/Savlon)',
    description: 'Essential for cleaning wounds and preventing infections.',
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=antiseptic+liquid',
    isEssential: true,
    tags: ['Infection', 'Cleaning', 'Sanitation']
  },
  {
    id: 'sterile-gauze',
    name: 'Sterile Gauze Pads',
    description: 'Used for larger wounds and to apply pressure to stop bleeding.',
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1603398938378-e54eab446f91?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=sterile+gauze+pads',
    isEssential: true,
    tags: ['Bleeding', 'Trauma', 'Deep Cuts']
  },
  {
    id: 'medical-tape',
    name: 'Micropore Medical Tape',
    description: 'Hypoallergenic tape to secure gauze and bandages.',
    category: 'Essentials',
    image: 'https://images.unsplash.com/photo-1628593452434-29778736d4f9?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=medical+tape+micropore',
    isEssential: true,
    tags: ['Dressings', 'Support']
  },
  {
    id: 'trauma-shears',
    name: 'Trauma Shears',
    description: 'Heavy-duty scissors to cut through clothing safely in emergencies.',
    category: 'Tools',
    image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=trauma+shears+for+medical',
    isEssential: true,
    tags: ['Access', 'Clothing', 'Safety']
  },
  {
    id: 'nitrile-gloves',
    name: 'Nitrile Disposable Gloves',
    description: 'Provides a barrier against bloodborne pathogens and infection.',
    category: 'Sanitation',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=nitrile+gloves+blue+powder+free',
    isEssential: true,
    tags: ['Safety', 'Hygiene']
  },
  {
    id: 'crepe-bandage',
    name: 'Elastic Crepe Bandage',
    description: 'Provides support to joints and maintains pressure on sprains.',
    category: 'Trauma',
    image: 'https://images.unsplash.com/photo-1628594246132-8419616ac870?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=crepe+bandage',
    isEssential: true,
    tags: ['Sprains', 'Fractures', 'Support']
  },
  {
    id: 'thermometer',
    name: 'Digital Thermometer',
    description: 'Fast and accurate measurement of body temperature.',
    category: 'Diagnostic',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=digital+thermometer',
    isEssential: true,
    tags: ['Fever', 'Monitoring']
  },
  {
    id: 'pulse-oximeter',
    name: 'Pulse Oximeter',
    description: 'Measures heart rate and oxygen saturation (SpO2) in seconds.',
    category: 'Diagnostic',
    image: 'https://images.unsplash.com/photo-1598331668826-20cecc596b86?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=pulse+oximeter',
    isEssential: false,
    tags: ['Oxygen', 'Respiratory', 'COVID-19']
  },
  {
    id: 'cpr-mask',
    name: 'CPR Face Shield',
    description: 'Protective barrier for performing mouth-to-mouth resuscitation.',
    category: 'Tools',
    image: 'https://images.unsplash.com/photo-1603398930839-847e685f02bc?q=80&w=600&auto=format&fit=crop',
    amazonUrl: 'https://www.amazon.in/s?k=cpr+face+shield+keychain',
    isEssential: false,
    tags: ['Resuscitation', 'CPR', 'Safety']
  }
];
