/**
 * Contact Form Component
 * 
 * Form for adding/editing emergency contacts.
 * Stores contacts locally for offline access.
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { User, Phone, Heart, Star, Mail } from 'lucide-react';
import { ContactFormData, ValidationError } from '@/types';
import { Button } from './Button';

interface ContactFormProps {
  initialData?: ContactFormData;
  onSubmit: (data: ContactFormData) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

const relationshipOptions = [
  'Family',
  'Friend',
  'Doctor',
  'Neighbor',
  'Colleague',
  'Other',
];

export function ContactForm({
  initialData,
  onSubmit,
  onCancel,
  isEditing = false,
}: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>(
    initialData || {
      name: '',
      phone: '',
      email: '',
      relationship: 'Family',
      isPrimary: false,
    }
  );
  const [errors, setErrors] = useState<ValidationError[]>([]);
  
  const validate = (): boolean => {
    const newErrors: ValidationError[] = [];
    
    if (!formData.name.trim()) {
      newErrors.push({ field: 'name', message: 'Name is required' });
    }
    
    if (!formData.phone.trim()) {
      newErrors.push({ field: 'phone', message: 'Phone number is required' });
    } else if (!/^[+]?[\d\s-]{10,}$/.test(formData.phone.trim())) {
      newErrors.push({ field: 'phone', message: 'Invalid phone number' });
    }
    
    setErrors(newErrors);
    return newErrors.length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };
  
  const getError = (field: string) => errors.find(e => e.field === field)?.message;
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name Field */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Name
        </label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter contact name"
            className={clsx(
              'w-full pl-12 pr-4 py-3 rounded-xl',
              'bg-slate-100 dark:bg-slate-800',
              'text-slate-900 dark:text-white',
              'placeholder-slate-400',
              'border-2 transition-colors duration-200',
              'focus:outline-none focus:ring-0',
              getError('name')
                ? 'border-red-500'
                : 'border-transparent focus:border-blue-500'
            )}
          />
        </div>
        {getError('name') && (
          <p className="mt-1 text-sm text-red-500">{getError('name')}</p>
        )}
      </div>
      
      {/* Phone Field */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Phone Number
        </label>
        <div className="relative">
          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 XXXXX XXXXX"
            className={clsx(
              'w-full pl-12 pr-4 py-3 rounded-xl',
              'bg-slate-100 dark:bg-slate-800',
              'text-slate-900 dark:text-white',
              'placeholder-slate-400',
              'border-2 transition-colors duration-200',
              'focus:outline-none focus:ring-0',
              getError('phone')
                ? 'border-red-500'
                : 'border-transparent focus:border-blue-500'
            )}
          />
        </div>
        {getError('phone') && (
          <p className="mt-1 text-sm text-red-500">{getError('phone')}</p>
        )}
      </div>
      {/* Email Field (Optional) */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Email Address (Optional)
        </label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="email@example.com"
            className={clsx(
              'w-full pl-12 pr-4 py-3 rounded-xl',
              'bg-slate-100 dark:bg-slate-800',
              'text-slate-900 dark:text-white',
              'placeholder-slate-400',
              'border-2 transition-colors duration-200',
              'focus:outline-none focus:ring-0',
              'border-transparent focus:border-blue-500'
            )}
          />
        </div>
      </div>      
      {/* Relationship Field */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Relationship
        </label>
        <div className="relative">
          <Heart className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <select
            value={formData.relationship}
            onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
            className={clsx(
              'w-full pl-12 pr-4 py-3 rounded-xl appearance-none',
              'bg-slate-100 dark:bg-slate-800',
              'text-slate-900 dark:text-white',
              'border-2 border-transparent focus:border-blue-500',
              'focus:outline-none focus:ring-0',
              'cursor-pointer'
            )}
          >
            {relationshipOptions.map((rel) => (
              <option key={rel} value={rel}>
                {rel}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {/* Primary Contact Toggle */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setFormData({ ...formData, isPrimary: !formData.isPrimary })}
          className={clsx(
            'w-12 h-7 rounded-full relative transition-colors duration-200',
            formData.isPrimary ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'
          )}
        >
          <motion.div
            animate={{ x: formData.isPrimary ? 22 : 2 }}
            className="absolute top-1 w-5 h-5 bg-white rounded-full shadow"
          />
        </button>
        <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
          <Star className={clsx('w-4 h-4', formData.isPrimary && 'text-amber-500 fill-amber-500')} />
          <span className="font-medium">Primary Contact</span>
        </label>
      </div>
      
      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          fullWidth
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          fullWidth
        >
          {isEditing ? 'Update Contact' : 'Add Contact'}
        </Button>
      </div>
    </form>
  );
}
