/**
 * useContacts Hook
 * 
 * Manages emergency contacts stored locally.
 * Provides CRUD operations for contacts used during emergencies.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { EmergencyContact, ContactFormData } from '@/types';
import * as storage from '@/lib/storage';
import analytics from '@/lib/analytics';

interface UseContactsReturn {
  contacts: EmergencyContact[];
  primaryContact: EmergencyContact | null;
  isLoading: boolean;
  addContact: (data: ContactFormData) => EmergencyContact;
  updateContact: (id: string, data: Partial<ContactFormData>) => EmergencyContact | null;
  deleteContact: (id: string) => boolean;
  setPrimaryContact: (id: string) => void;
  refreshContacts: () => void;
}

/**
 * Hook for managing emergency contacts
 */
export function useContacts(): UseContactsReturn {
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Load contacts
  const refreshContacts = useCallback(() => {
    const loadedContacts = storage.getContacts();
    setContacts(loadedContacts);
    setIsLoading(false);
  }, []);
  
  // Load contacts on mount and sync across tabs
  useEffect(() => {
    refreshContacts();
    
    // Support cross-tab synchronization for the PWA
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'firstaid_contacts') {
        refreshContacts();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [refreshContacts]);
  
  const addContact = useCallback((data: ContactFormData): EmergencyContact => {
    const newContact = storage.saveContact(data);
    analytics.trackContactAction('add');
    refreshContacts();
    return newContact;
  }, [refreshContacts]);
  
  const updateContact = useCallback((id: string, data: Partial<ContactFormData>): EmergencyContact | null => {
    const updated = storage.updateContact(id, data);
    if (updated) {
      analytics.trackContactAction('edit');
      refreshContacts();
    }
    return updated;
  }, [refreshContacts]);
  
  const deleteContact = useCallback((id: string): boolean => {
    const result = storage.deleteContact(id);
    if (result) {
      analytics.trackContactAction('delete');
      refreshContacts();
    }
    return result;
  }, [refreshContacts]);
  
  const setPrimaryContact = useCallback((id: string): void => {
    const updated = storage.updateContact(id, { isPrimary: true });
    if (updated) {
      analytics.trackContactAction('edit');
      refreshContacts();
    }
  }, [refreshContacts]);
  
  const primaryContact = contacts.find(c => c.isPrimary) || contacts[0] || null;
  
  return {
    contacts,
    primaryContact,
    isLoading,
    addContact,
    updateContact,
    deleteContact,
    setPrimaryContact,
    refreshContacts,
  };
}
