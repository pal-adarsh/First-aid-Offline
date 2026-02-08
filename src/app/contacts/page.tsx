/**
 * Emergency Contacts Page
 *
 * Manage emergency contacts that are stored locally.
 * Quick access during emergencies.
 */

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Phone,
  Trash2,
  Edit,
  User,
  MessageSquare,
  MapPin,
} from "lucide-react";
import {
  Button,
  Card,
  ContactForm,
  Modal,
  OfflineIndicator,
} from "@/components/ui";
import { useLanguage, useContacts, useOffline, useLocation } from "@/hooks";
import { EmergencyContact, ContactFormData } from "@/types";

export default function ContactsPage() {
  const { t } = useLanguage();
  const isOffline = useOffline();
  const { contacts, addContact, updateContact, deleteContact } = useContacts();
  const { shareLocation, isSharing } = useLocation();

  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Handle adding new contact
  const handleAddContact = (formData: ContactFormData) => {
    addContact(formData);
    setShowForm(false);
  };

  // Handle updating contact
  const handleUpdateContact = (formData: ContactFormData) => {
    if (editingContact) {
      updateContact(editingContact.id, formData);
      setEditingContact(null);
    }
  };

  // Handle delete confirmation
  const handleDelete = (id: string) => {
    deleteContact(id);
    setDeleteConfirm(null);
  };

  // Handle location sharing
  const handleShareLocation = async (contact: EmergencyContact) => {
    const message = `Emergency! I need help. Please contact me or send help immediately.`;
    await shareLocation(message);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Offline indicator */}
      <AnimatePresence>
        {isOffline && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-0 left-0 right-0 z-50"
          >
            <OfflineIndicator />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">{t.common.back}</span>
            </motion.button>
          </Link>

          <h1
            className="text-xl font-bold text-slate-900 dark:text-white"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            {t.contacts.title}
          </h1>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowForm(true)}
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">{t.contacts.addNew}</span>
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Info banner */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl"
        >
          <p className="text-blue-800 dark:text-blue-200 text-sm">
            {t.contacts.description}
          </p>
        </motion.div>

        {/* Quick emergency contacts */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            {t.contacts.quickContacts}
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: t.common.emergency, number: "112", color: "bg-red-500" },
              { name: t.common.ambulance, number: "102", color: "bg-blue-500" },
              { name: t.common.police, number: "100", color: "bg-green-500" },
            ].map((contact) => (
              <a
                key={contact.number}
                href={`tel:${contact.number}`}
                className={`${contact.color} text-white rounded-xl p-4 text-center hover:opacity-90 transition-opacity`}
              >
                <Phone className="w-6 h-6 mx-auto mb-2" />
                <p className="font-bold text-lg">{contact.number}</p>
                <p className="text-sm opacity-90">{contact.name}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Saved contacts */}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            {t.contacts.savedContacts}
          </h2>

          {contacts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <User className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
              <p className="text-slate-500 dark:text-slate-400 mb-4">
                {t.contacts.noContacts}
              </p>
              <Button variant="primary" onClick={() => setShowForm(true)}>
                <Plus className="w-5 h-5" />
                {t.contacts.addFirst}
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence>
                {contacts.map((contact, index) => (
                  <motion.div
                    key={contact.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                            <User className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900 dark:text-white">
                              {contact.name}
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                              {contact.phone}
                            </p>
                            {contact.relationship && (
                              <p className="text-xs text-slate-400 dark:text-slate-500">
                                {contact.relationship}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <a href={`tel:${contact.phone}`}>
                            <Button variant="ghost" size="sm" className="text-green-600">
                              <Phone className="w-4 h-4" />
                            </Button>
                          </a>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleShareLocation(contact)}
                            disabled={isSharing}
                            className="text-blue-600"
                          >
                            <MapPin className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingContact(contact)}
                            className="text-slate-600"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteConfirm(contact.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>

      {/* Add/Edit Contact Modal */}
      <Modal
        isOpen={showForm || editingContact !== null}
        onClose={() => {
          setShowForm(false);
          setEditingContact(null);
        }}
        title={editingContact ? t.contacts.editContact : t.contacts.addNew}
      >
        <ContactForm
          onSubmit={editingContact ? handleUpdateContact : handleAddContact}
          onCancel={() => {
            setShowForm(false);
            setEditingContact(null);
          }}
          initialData={editingContact ? {
            name: editingContact.name,
            phone: editingContact.phone,
            relationship: editingContact.relationship || '',
            isPrimary: editingContact.isPrimary,
          } : undefined}
          isEditing={!!editingContact}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title={t.contacts.deleteConfirm}
      >
        <div className="text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {t.contacts.deleteWarning}
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="ghost" onClick={() => setDeleteConfirm(null)}>
              {t.common.cancel}
            </Button>
            <Button
              variant="emergency"
              onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            >
              {t.common.delete}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
