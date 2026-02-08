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
  
  // Load contacts on mount
  const refreshContacts = useCallback(() => {
    const loadedContacts = storage.getContacts();
    setContacts(loadedContacts);
    setIsLoading(false);
  }, []);
  
  useEffect(() => {
    refreshContacts();
  }, [refreshContacts]);
  
  const addContact = useCallback((data: ContactFormData): EmergencyContact => {
    const newContact = storage.saveContact(data);
    refreshContacts();
    return newContact;
  }, [refreshContacts]);
  
  const updateContact = useCallback((id: string, data: Partial<ContactFormData>): EmergencyContact | null => {
    const updated = storage.updateContact(id, data);
    refreshContacts();
    return updated;
  }, [refreshContacts]);
  
  const deleteContact = useCallback((id: string): boolean => {
    const result = storage.deleteContact(id);
    refreshContacts();
    return result;
  }, [refreshContacts]);
  
  const setPrimaryContact = useCallback((id: string): void => {
    storage.updateContact(id, { isPrimary: true });
    refreshContacts();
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
