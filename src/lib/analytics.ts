/**
 * Privacy-Safe Analytics Service
 * 
 * Lightweight analytics that respect user privacy:
 * - No personal data collection
 * - No cookies
 * - No IP tracking
 * - Anonymous usage patterns only
 * - Fully GDPR compliant
 * - Works offline (queues events)
 */

import { SupportedLanguage } from '@/types';

interface AnalyticsEvent {
  name: string;
  category: 'navigation' | 'interaction' | 'emergency' | 'feature';
  properties?: Record<string, string | number | boolean>;
  timestamp: number;
}

class AnalyticsService {
  private enabled: boolean = true;
  private queue: AnalyticsEvent[] = [];
  private readonly MAX_QUEUE_SIZE = 50;

  constructor() {
    // Check if analytics is enabled (could be user preference)
    if (typeof window !== 'undefined') {
      const preference = localStorage.getItem('analytics_enabled');
      this.enabled = preference !== 'false'; // Default to enabled
    }
  }

  /**
   * Track a page view (no URL or path stored, just page type)
   */
  trackPageView(pageName: string) {
    this.trackEvent({
      name: 'page_view',
      category: 'navigation',
      properties: {
        page: pageName, // e.g., 'emergency', 'home', 'contacts'
      },
    });
  }

  /**
   * Track emergency scenario selection
   */
  trackEmergencyView(emergencyType: string) {
    this.trackEvent({
      name: 'emergency_viewed',
      category: 'emergency',
      properties: {
        type: emergencyType, // e.g., 'snake-bite', 'burns'
      },
    });
  }

  /**
   * Track feature usage
   */
  trackFeatureUse(feature: string, details?: Record<string, string | number | boolean>) {
    this.trackEvent({
      name: 'feature_used',
      category: 'feature',
      properties: {
        feature,
        ...details,
      },
    });
  }

  /**
   * Track quiz completion
   */
  trackQuizCompletion(score: number, totalQuestions: number) {
    this.trackEvent({
      name: 'quiz_completed',
      category: 'feature',
      properties: {
        score,
        total: totalQuestions,
        percentage: Math.round((score / totalQuestions) * 100),
      },
    });
  }

  /**
   * Track TTS usage
   */
  trackTTSUsage(language: SupportedLanguage) {
    this.trackEvent({
      name: 'tts_used',
      category: 'feature',
      properties: {
        language,
      },
    });
  }

  /**
   * Track offline mode
   */
  trackOfflineMode(went_offline: boolean) {
    this.trackEvent({
      name: 'offline_mode_changed',
      category: 'interaction',
      properties: {
        mode: went_offline ? 'offline' : 'online',
      },
    });
  }

  /**
   * Track contact actions
   */
  trackContactAction(action: 'add' | 'edit' | 'delete' | 'call') {
    this.trackEvent({
      name: 'contact_action',
      category: 'feature',
      properties: {
        action,
      },
    });
  }

  /**
   * Track location sharing
   */
  trackLocationShare(method: 'whatsapp' | 'manual') {
    this.trackEvent({
      name: 'location_shared',
      category: 'emergency',
      properties: {
        method,
      },
    });
  }

  /**
   * Generic event tracking
   */
  private trackEvent(event: Omit<AnalyticsEvent, 'timestamp'>) {
    if (!this.enabled) return;

    const fullEvent: AnalyticsEvent = {
      ...event,
      timestamp: Date.now(),
    };

    // Add to queue
    this.queue.push(fullEvent);

    // Limit queue size
    if (this.queue.length > this.MAX_QUEUE_SIZE) {
      this.queue.shift();
    }

    // Log in development
    if (process.env.NODE_ENV === 'development') {
      console.log('📊 Analytics Event:', fullEvent);
    }

    // In production, you could send to privacy-respecting analytics
    // like Plausible, Umami, or your own endpoint
    this.sendToAnalytics(fullEvent);
  }

  /**
   * Send events to analytics service (placeholder)
   */
  private async sendToAnalytics(event: AnalyticsEvent) {
    // Skip if offline (will retry later if needed)
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return;
    }

    // In production, implement actual analytics sending here
    // Example: POST to privacy-safe analytics endpoint
    /*
    try {
      await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event),
      });
    } catch (error) {
      console.error('Analytics send failed:', error);
    }
    */
  }

  /**
   * Get analytics status
   */
  isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * Enable/disable analytics
   */
  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('analytics_enabled', enabled.toString());
    }
  }

  /**
   * Get queued events (for debugging)
   */
  getQueue(): AnalyticsEvent[] {
    return [...this.queue];
  }

  /**
   * Clear queue
   */
  clearQueue() {
    this.queue = [];
  }
}

// Export singleton instance
export const analytics = new AnalyticsService();

// Helper hooks for React components
export function useAnalytics() {
  return {
    trackPageView: analytics.trackPageView.bind(analytics),
    trackEmergencyView: analytics.trackEmergencyView.bind(analytics),
    trackFeatureUse: analytics.trackFeatureUse.bind(analytics),
    trackQuizCompletion: analytics.trackQuizCompletion.bind(analytics),
    trackTTSUsage: analytics.trackTTSUsage.bind(analytics),
    trackOfflineMode: analytics.trackOfflineMode.bind(analytics),
    trackContactAction: analytics.trackContactAction.bind(analytics),
    trackLocationShare: analytics.trackLocationShare.bind(analytics),
    setEnabled: analytics.setEnabled.bind(analytics),
    isEnabled: analytics.isEnabled.bind(analytics),
  };
}

export default analytics;
