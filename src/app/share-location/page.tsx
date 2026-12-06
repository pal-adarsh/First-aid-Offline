/**
 * Location Sharing Page
 * 
 * Dedicated emergency location sharing interface for critical situations.
 * 
 * Design Philosophy:
 * - SOS button is the primary action - large, visible, immediate
 * - One-tap emergency communication
 * - Clear status indicators and message customization
 * - Respects user privacy and device permissions
 * - Works reliably on mobile devices
 */

'use client';

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  MapPin,
  Send,
  Copy,
  Check,
  RefreshCw,
  MessageSquare,
  Shield,
  Phone,
  Share2,
  Clock,
  Navigation,
  Info,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui';
import { useLocation, useLanguage } from '@/hooks';
import { clsx } from 'clsx';
import analytics from '@/lib/analytics';

type ShareMethod = 'whatsapp' | 'sms' | 'copy';
type EmergencyStatus = 'injury' | 'medical' | 'accident' | 'danger';

interface MessageTemplate {
  id: string;
  label: string;
  message: string;
  status: EmergencyStatus;
}

const messageTemplates: MessageTemplate[] = [
  {
    id: 'injury',
    label: 'Injury',
    message: 'I am injured and need immediate help.',
    status: 'injury',
  },
  {
    id: 'medical',
    label: 'Medical Emergency',
    message: 'Medical emergency – please reach me.',
    status: 'medical',
  },
  {
    id: 'accident',
    label: 'Accident',
    message: 'I have been in an accident. Please contact emergency services.',
    status: 'accident',
  },
  {
    id: 'danger',
    label: 'Personal Danger',
    message: 'I am in danger. Please contact emergency services.',
    status: 'danger',
  },
];

const statusStyles: Record<EmergencyStatus, { bg: string; text: string; border: string }> = {
  injury: {
    bg: 'bg-orange-100 dark:bg-orange-900/20',
    text: 'text-orange-700 dark:text-orange-400',
    border: 'border-orange-300 dark:border-orange-700',
  },
  medical: {
    bg: 'bg-red-100 dark:bg-red-900/20',
    text: 'text-red-700 dark:text-red-400',
    border: 'border-red-300 dark:border-red-700',
  },
  accident: {
    bg: 'bg-amber-100 dark:bg-amber-900/20',
    text: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-300 dark:border-amber-700',
  },
  danger: {
    bg: 'bg-rose-100 dark:bg-rose-900/20',
    text: 'text-rose-700 dark:text-rose-400',
    border: 'border-rose-300 dark:border-rose-700',
  },
};

export default function ShareLocationPage() {
  const { t } = useLanguage();
  const { location, getLocation, isSharing, error, lastShared } = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const [selectedTemplate, setSelectedTemplate] = useState<MessageTemplate>(messageTemplates[0]);
  const [customMessage, setCustomMessage] = useState(messageTemplates[0].message);
  const [shareMethod, setShareMethod] = useState<ShareMethod>('whatsapp');
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    setMounted(true);
    // Prefetch location on mount for faster SOS response
    getLocation();
  }, [getLocation]);

  // SOS Button Handler - Primary Emergency Action
  const handleSOS = async () => {
    setFeedback(null);
    setSharing(true);
    analytics.trackFeatureUse('sos_location_share', {
      method: shareMethod,
      status: selectedTemplate.status,
    });

    try {
      const currentLocation = await getLocation();

      if (!currentLocation) {
        setFeedback({
          type: 'error',
          text: 'Unable to get your location. Please allow location permissions and try again.',
        });
        setSharing(false);
        return;
      }

      const message = customMessage.trim() || selectedTemplate.message;
      const locationUrl = `https://www.google.com/maps?q=${currentLocation.latitude},${currentLocation.longitude}`;
      const fullMessage = `🆘 EMERGENCY\n\nStatus: ${selectedTemplate.label.toUpperCase()}\n\n${message}\n\nMy Location:\n${locationUrl}\n\nCoordinates: ${currentLocation.latitude.toFixed(6)}, ${currentLocation.longitude.toFixed(6)}`;

      await shareLocation(fullMessage, locationUrl);
    } catch (err) {
      console.error('SOS share failed:', err);
      setFeedback({ type: 'error', text: 'Failed to share location. Please try again.' });
    } finally {
      setSharing(false);
    }
  };

  // Share location using selected method
  const shareLocation = async (message: string, locationUrl: string) => {
    switch (shareMethod) {
      case 'whatsapp': {
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        const whatsappWin = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        if (!whatsappWin) {
          setFeedback({
            type: 'error',
            text: 'Popup blocked. Allow popups or switch to SMS / Copy below.',
          });
        }
        break;
      }

      case 'sms': {
        const smsUrl = `sms:?&body=${encodeURIComponent(message)}`;
        window.location.href = smsUrl;
        break;
      }

      case 'copy':
        await navigator.clipboard.writeText(message);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
        setFeedback({
          type: 'success',
          text: 'Emergency message and location copied. Paste anywhere to share.',
        });
        break;
    }
  };

  // Update and re-share location
  const handleUpdateLocation = async () => {
    await handleSOS(); // Use same SOS flow
  };

  // Pulse animation for SOS button
  const sosVariants = {
    pulse: {
      scale: [1, 1.05, 1],
      boxShadow: [
        '0 0 0 0 rgba(220, 38, 38, 0.5)',
        '0 0 0 20px rgba(220, 38, 38, 0)',
        '0 0 0 0 rgba(220, 38, 38, 0)',
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: [0.42, 0, 0.58, 1] as const,
      },
    },
  };

  if (!mounted) {
    return null; // Prevent hydration issues
  }

  return (
    <div className="min-h-[100dvh] bg-[#060D17] relative pb-16">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(220,38,38,0.20),_transparent_70%)] pointer-events-none"
      />

      <main className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        {/* Page Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-500/15 border border-red-500/30 rounded-full mb-4">
            <AlertCircle className="w-4 h-4 text-red-400" aria-hidden="true" />
            <span className="font-rajdhani font-bold text-red-300 text-xs sm:text-sm uppercase tracking-wider">
              {t.shareLocation.badge}
            </span>
          </div>
          <h1 className="font-orbitron text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight text-balance">
            {t.shareLocation.title}
          </h1>
          <p className="font-rajdhani text-base sm:text-lg text-slate-300 max-w-[60ch] mx-auto">
            {t.shareLocation.subtitle}
          </p>
        </motion.div>

        {feedback && (
          <div
            role="alert"
            className={clsx(
              'mb-6 p-4 rounded-xl border text-sm flex items-center justify-between gap-3',
              feedback.type === 'error'
                ? 'bg-red-950/50 border-red-500/40 text-red-200'
                : 'bg-teal-950/50 border-teal-500/40 text-teal-200'
            )}
          >
            <span>{feedback.text}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs font-semibold underline shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* SOS Button - Primary Action - Enhanced Visibility */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <motion.button
            onClick={handleSOS}
            disabled={sharing || isSharing}
            animate={!shouldReduceMotion && !sharing ? 'pulse' : undefined}
            variants={sosVariants}
            whileTap={{ scale: 0.95 }}
            className={clsx(
              'w-full py-10 sm:py-12 rounded-3xl font-orbitron text-3xl sm:text-4xl font-black uppercase tracking-tight',
              'bg-red-600 hover:bg-red-700 active:bg-red-800 text-white',
              'shadow-2xl border-4 border-red-400 dark:border-red-900',
              'transition-all duration-300',
              'focus:outline-none focus:ring-4 focus:ring-red-400/70',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'flex items-center justify-center gap-4'
            )}
          >
            {sharing || isSharing ? (
              <>
                <RefreshCw className="w-10 h-10 animate-spin" />
                {t.shareLocation.sending}
              </>
            ) : (
              <>
                <Send className="w-10 h-10" />
                {t.shareLocation.sosButton}
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Last Shared Indicator */}
        {lastShared && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl flex items-center gap-2 justify-center"
          >
            <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
            <span className="font-rajdhani text-sm text-green-700 dark:text-green-300">
              Last shared {new Date(lastShared).toLocaleTimeString()}
            </span>
          </motion.div>
        )}

        {/* Location Display */}
        {location && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-5 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-xl shrink-0">
                <Navigation className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-rajdhani font-bold text-lg mb-1 text-slate-800 dark:text-slate-200 uppercase tracking-wide">
                  {t.shareLocation.yourLocation}
                </h3>
                <p className="font-orbitron text-sm font-bold text-blue-700 dark:text-blue-300 break-all">
                  {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                </p>
                {location.accuracy && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-rajdhani">
                    Accuracy: ±{Math.round(location.accuracy)}m
                  </p>
                )}
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="p-2.5 bg-white dark:bg-slate-700 rounded-lg shadow-sm hover:shadow-md transition-all active:scale-90"
                title="Copy coordinates"
              >
                {copied ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <Copy className="w-5 h-5 text-slate-500 dark:text-slate-300" />
                )}
              </button>
            </div>
          </motion.div>
        )}

        {/* Emergency Status Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <label className="block font-rajdhani font-bold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wide">
            {t.shareLocation.emergencyStatus}
          </label>
          <div className="grid grid-cols-2 gap-3">
            {messageTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => {
                  setSelectedTemplate(template);
                  setCustomMessage(template.message);
                }}
                className={clsx(
                  'p-4 rounded-xl border-2 font-rajdhani font-bold uppercase tracking-wide transition-all',
                  selectedTemplate.id === template.id
                    ? `${statusStyles[template.status].bg} ${statusStyles[template.status].border} ${statusStyles[template.status].text} scale-95`
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'
                )}
              >
                {t.shareLocation[template.status as keyof typeof t.shareLocation] as string || template.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Message Customization - Direct Edit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <label className="font-rajdhani font-bold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wide flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            {t.shareLocation.emergencyMessage}
          </label>
          
          {/* Direct Editable Message */}
          <textarea
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            placeholder={t.shareLocation.customMessage}
            rows={4}
            className="w-full p-4 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 rounded-xl font-rajdhani text-base sm:text-lg text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none transition-all"
          />
          
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 font-rajdhani">
            💡 Tip: Edit the message above or select a template to auto-fill
          </p>
        </motion.div>

        {/* Share Method Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <label className="font-rajdhani font-bold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wide flex items-center gap-2">
            <Share2 className="w-5 h-5" />
            {t.shareLocation.shareVia}
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setShareMethod('whatsapp')}
              className={clsx(
                'p-4 rounded-xl border-2 font-rajdhani font-bold transition-all flex flex-col items-center gap-2',
                shareMethod === 'whatsapp'
                  ? 'bg-green-50 dark:bg-green-900/20 border-green-500 text-green-700 dark:text-green-400 scale-95'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              )}
            >
              <MessageSquare className="w-6 h-6" />
              <span className="text-xs uppercase">{t.shareLocation.whatsapp}</span>
            </button>
            <button
              onClick={() => setShareMethod('sms')}
              className={clsx(
                'p-4 rounded-xl border-2 font-rajdhani font-bold transition-all flex flex-col items-center gap-2',
                shareMethod === 'sms'
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-700 dark:text-blue-400 scale-95'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              )}
            >
              <Phone className="w-6 h-6" />
              <span className="text-xs uppercase">{t.shareLocation.sms}</span>
            </button>
            <button
              onClick={() => setShareMethod('copy')}
              className={clsx(
                'p-4 rounded-xl border-2 font-rajdhani font-bold transition-all flex flex-col items-center gap-2',
                shareMethod === 'copy'
                  ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-500 text-purple-700 dark:text-purple-400 scale-95'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              )}
            >
              <Copy className="w-6 h-6" />
              <span className="text-xs uppercase">{t.shareLocation.copy}</span>
            </button>
          </div>
        </motion.div>

        {/* Update Location Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <button
            onClick={handleUpdateLocation}
            disabled={sharing || isSharing}
            className={clsx(
              'w-full py-4 rounded-xl font-rajdhani font-bold uppercase tracking-wide',
              'bg-slate-100 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600',
              'text-slate-700 dark:text-slate-300',
              'hover:border-blue-500 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400',
              'transition-all active:scale-95',
              'flex items-center justify-center gap-3',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            <RefreshCw className="w-5 h-5" />
            {t.shareLocation.updateLocation}
          </button>
        </motion.div>

        {/* Privacy Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="p-5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl"
        >
          <div className="flex gap-3">
            <Shield className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
            <div>
              <h3 className="font-rajdhani font-bold text-slate-800 dark:text-slate-200 mb-2 uppercase tracking-wide">
                {t.shareLocation.privacySafety}
              </h3>
              <ul className="space-y-2 text-sm font-rajdhani text-slate-600 dark:text-slate-400">
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Your location is shared only with selected contacts</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>No location data is stored or tracked by this app</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Location permission is requested only when needed</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>You have full control over when and how to share</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Error Display */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl"
          >
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
              <p className="font-rajdhani text-red-700 dark:text-red-300">
                {error}
              </p>
            </div>
          </motion.div>
        )}

        {/* Emergency Instructions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 p-6 bg-amber-50 dark:bg-amber-900/10 border-l-4 border-amber-500 rounded-r-xl"
        >
          <div className="flex gap-3">
            <Info className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0" />
            <div>
              <h4 className="font-orbitron font-bold text-amber-900 dark:text-amber-300 mb-2 uppercase tracking-wide">
                {t.shareLocation.important}
              </h4>
              <p className="font-rajdhani text-amber-800 dark:text-amber-200 leading-relaxed">
                For immediate life-threatening emergencies, always call your local emergency number (108 in India) first. 
                This location sharing feature is meant to supplement emergency calls, not replace them.
              </p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
