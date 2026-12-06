/**
 * Emergency Contacts Page
 *
 * Manage emergency contacts that are stored locally.
 * Quick access during emergencies.
 */

"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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
  Users,
  Heart,
  Shield,
} from "lucide-react";
import {
  Button,
  Card,
  ContactForm,
  Modal,
} from "@/components/ui";
import { useLanguage, useContacts, useOffline, useLocation } from "@/hooks";
import { EmergencyContact, ContactFormData } from "@/types";

export default function ContactsPage() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const { contacts, addContact, updateContact, deleteContact } = useContacts();
  const { shareLocation, isSharing } = useLocation();

  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);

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

  // Handle location sharing - Direct WhatsApp integration with specific contact
  const handleShareLocation = async (contact: EmergencyContact) => {
    setShareError(null);
    try {
      await shareLocation(contact.phone);
    } catch (error) {
      console.error('Failed to share location:', error);
      setShareError(
        `Could not open WhatsApp automatically. Share your location manually with ${contact.name} (${contact.phone}).`
      );
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#060D17] relative pb-16">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(13,148,136,0.18),_transparent_70%)] pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10">
      {/* Page Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-teal-600 rounded-2xl flex items-center justify-center shadow-lg shrink-0">
              <Users className="w-6 h-6 sm:w-7 sm:h-7 text-white" aria-hidden="true" />
            </div>
            <div>
              <h1
                className="text-2xl md:text-3xl font-bold text-white"
                style={{ fontFamily: "var(--font-orbitron)" }}
              >
                {t.contacts.title}
              </h1>
              <p className="text-slate-300 text-sm mt-1">{t.contacts.subtitle}</p>
            </div>
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setShowForm(true)}
            className="bg-teal-600 hover:bg-teal-700 min-h-11 touch-manipulation"
          >
            <Plus className="w-5 h-5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.contacts.addNew}</span>
          </Button>
        </div>
      </motion.div>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {shareError && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-sm flex items-center justify-between gap-3"
          >
            <span>{shareError}</span>
            <button
              type="button"
              onClick={() => setShareError(null)}
              className="text-xs font-semibold underline shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Info banner */}
        <div className="mb-8 p-5 sm:p-6 bg-slate-900/90 border border-teal-500/30 rounded-2xl">
          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-teal-500/15 rounded-xl shrink-0">
              <Shield className="w-6 h-6 text-teal-400" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-white mb-1">{t.contacts.safetyNetwork}</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                {t.contacts.description}
              </p>
            </div>
          </div>
        </div>

        {/* Quick emergency contacts */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2.5">
            <Phone className="w-5 h-5 text-red-400" aria-hidden="true" />
            <span>{t.contacts.quickContacts}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { name: t.common.emergency, number: "112", style: "bg-red-950/50 border-red-500/40 hover:border-red-400 text-red-300", icon: Phone },
              { name: t.common.ambulance, number: "102", style: "bg-slate-900 border-teal-500/30 hover:border-teal-400 text-teal-300", icon: Heart },
              { name: t.common.police, number: "100", style: "bg-slate-900 border-slate-700 hover:border-slate-500 text-slate-200", icon: Shield },
            ].map((contact) => (
              <a
                key={contact.number}
                href={`tel:${contact.number}`}
                className={`border rounded-2xl p-5 text-center transition-colors touch-manipulation ${contact.style}`}
              >
                <contact.icon className="w-7 h-7 mx-auto mb-2" aria-hidden="true" />
                <p className="font-bold text-2xl sm:text-3xl text-white mb-1">{contact.number}</p>
                <p className="text-sm font-semibold opacity-90">{contact.name}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Saved contacts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <Users className="w-6 h-6 text-blue-400" />
            {t.contacts.savedContacts}
            <span className="ml-auto text-sm font-normal text-white/60">
              {contacts.length} {contacts.length === 1 ? 'contact' : 'contacts'}
            </span>
          </h2>

          {contacts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center py-16 bg-white/5 backdrop-blur-sm rounded-3xl border-2 border-dashed border-white/20"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mb-6"
              >
                <div className="w-24 h-24 mx-auto bg-linear-to-br from-blue-500/20 to-emerald-500/20 rounded-full flex items-center justify-center border-2 border-white/20">
                  <User className="w-12 h-12 text-white/40" />
                </div>
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-3">{t.contacts.noContactsTitle}</h3>
              <p className="text-white/60 mb-8 max-w-sm mx-auto">
                {t.contacts.noContacts}
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={() => setShowForm(true)}
                className="bg-linear-to-r from-blue-500 to-emerald-600 hover:from-blue-600 hover:to-emerald-700"
              >
                <Plus className="w-5 h-5" />
                {t.contacts.addFirst}
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {contacts.map((contact, index) => (
                  <motion.div
                    key={contact.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100, scale: 0.9 }}
                    transition={{ delay: index * 0.05, type: 'spring', stiffness: 300, damping: 30 }}
                    whileHover={{ scale: 1.02, y: -4 }}
                    className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20 overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1 w-full sm:w-auto">
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                            className="w-16 h-16 sm:w-14 sm:h-14 rounded-2xl bg-linear-to-br from-blue-500/30 to-emerald-600/30 flex items-center justify-center border-2 border-blue-500/40 shadow-lg shrink-0"
                          >
                            <User className="w-8 h-8 sm:w-7 sm:h-7 text-blue-300" />
                          </motion.div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-xl sm:text-lg text-white mb-1 truncate">
                              {contact.name}
                              {contact.isPrimary && (
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="ml-2 inline-flex items-center px-2 py-1 text-xs font-semibold bg-amber-500/20 text-amber-300 rounded-lg border border-amber-500/40"
                                >
                                  ⭐ Primary
                                </motion.span>
                              )}
                            </h3>
                            <p className="text-blue-200 font-medium text-base sm:text-sm">
                              {contact.phone}
                            </p>
                            {contact.email && (
                              <p className="text-white/60 text-sm truncate max-w-[200px]">
                                {contact.email}
                              </p>
                            )}
                            {contact.relationship && (
                              <p className="text-sm text-white/50 mt-1">
                                {contact.relationship}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Action Buttons - Mobile-First Grid */}
                        <div className="grid grid-cols-4 sm:flex gap-2 w-full sm:w-auto">
                          <motion.a
                            href={`tel:${contact.phone}`}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="flex items-center justify-center"
                            title="Call this contact"
                          >
                            <Button variant="ghost" size="lg" className="text-green-400 hover:bg-green-500/20 border-2 border-green-500/40 w-full sm:w-auto h-12 sm:h-auto">
                              <Phone className="w-6 h-6 sm:w-5 sm:h-5" />
                            </Button>
                          </motion.a>
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="flex items-center justify-center"
                          >
                            <Button
                              variant="ghost"
                              size="lg"
                              onClick={() => handleShareLocation(contact)}
                              disabled={isSharing}
                              className="text-blue-400 hover:bg-blue-500/20 border-2 border-blue-500/40 disabled:opacity-50 w-full sm:w-auto h-12 sm:h-auto"
                              title="Share location via WhatsApp"
                            >
                              <MapPin className="w-6 h-6 sm:w-5 sm:h-5" />
                            </Button>
                          </motion.div>
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="flex items-center justify-center"
                          >
                            <Button
                              variant="ghost"
                              size="lg"
                              onClick={() => setEditingContact(contact)}
                              className="text-amber-400 hover:bg-amber-500/20 border-2 border-amber-500/40 w-full sm:w-auto h-12 sm:h-auto"
                              title="Edit contact"
                            >
                              <Edit className="w-6 h-6 sm:w-5 sm:h-5" />
                            </Button>
                          </motion.div>
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="flex items-center justify-center"
                          >
                            <Button
                              variant="ghost"
                              size="lg"
                              onClick={() => setDeleteConfirm(contact.id)}
                              className="text-red-400 hover:bg-red-500/20 border-2 border-red-500/40 w-full sm:w-auto h-12 sm:h-auto"
                              title="Delete contact"
                            >
                              <Trash2 className="w-6 h-6 sm:w-5 sm:h-5" />
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </main>
      </div>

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
            email: editingContact.email,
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
