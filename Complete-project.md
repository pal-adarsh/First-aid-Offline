
 You are a senior full-stack web developer, UI/UX designer, and system architect.
 Design and implement a **complete Offline-First First-Aid Assistance Platform** as a **Progressive Web App (PWA)**, strictly aligned with a healthcare emergency problem statement.

 The goal is to build a **panic-proof, highly reliable, offline-first first-aid application** that provides **visual, audio, and multilingual step-by-step first-aid guidance** for non-medical users during emergencies when internet connectivity is unavailable.

 ---

 ## 1. Core Objectives

 * The application must work **completely offline** after initial installation.
 * The platform should prioritize **speed, clarity, simplicity, and usability under panic conditions**.
 * The UI must be **human-centered**, intuitive, and suitable for non-medical users.
 * The solution should help users take **correct first-aid actions until professional help arrives**.

 ---

 ## 2. Technology Stack (Strict Requirements)

 * **Frontend:** HTML5, CSS3, Vanilla JavaScript (no heavy frameworks unless absolutely required)
 * **PWA Features:**
 * Web App Manifest
 * Service Workers
 * Offline caching strategy (Cache API)
 * **Storage:**
 * IndexedDB / LocalStorage for emergency contacts, language preferences, cached data
 * **APIs:**
 * Web Speech API (Text-to-Speech) for offline audio instructions
 * Geolocation API (for live location sharing)
 * **Communication:**
 * WhatsApp deep links for sharing live location and emergency messages

 ---

 ## 3. Font & Design Requirements (MANDATORY)

 * **Orbitron**

 * Usage: Headings, section titles, highlights, emergency labels

 * **Rajdhani**

 * Usage: Body text, UI labels, instructions, buttons

 * Apply fonts consistently using CSS variables.

 * Design should feel **modern, calm, trustworthy, and emergency-ready**.

 * High contrast, large buttons, readable typography.

 ---

## 3A. Animated Landing Page (MANDATORY)

Design and implement a **premium, modern, animated landing page** as the entry point of the application.

### Landing Page Goals
- Instantly communicate **safety, urgency, and trust**
- Educate users about the importance of **offline first-aid access**
- Encourage users to activate **Emergency Mode**

### Landing Page Sections
1. **Hero Section**
   - Bold headline using Orbitron font
   - Short supporting text using Rajdhani
   - Primary CTA: “Start Emergency Help”
   - Secondary CTA: “Explore Features”
   - Subtle animated background or gradient

2. **Why Offline First-Aid Matters**
   - Short problem explanation
   - Visual icons with animated entrance
   - Emphasis on no-internet emergencies

3. **Core Features Preview**
   - Grid of feature cards
   - Hover animations and micro-interactions
   - Icons representing key functionalities

4. **Emergency Call-to-Action Section**
   - High-contrast section
   - Large button to activate Emergency Mode
   - Designed to feel urgent but calm

5. **Trust & Disclaimer Section**
   - Medical disclaimer
   - Reassuring design
   - Clean typography

### Animation Requirements
- Use **Framer Motion** for:
  - Section reveal animations
  - Button hover interactions
  - Smooth transitions
- Animations must be:
  - Lightweight
  - Accessible
  - Non-distracting during emergencies

### Performance Requirements
- Landing page must load fast
- Animations must not affect Emergency Mode performance

 ---


 ## 4. UI / UX Design Guidelines

 * Design for **panic situations**:
 * Minimal text
 * One action per screen
 * Clear visual hierarchy
 * Provide:
 * Icon-based navigation
 * Step progress indicators
 * Emergency-friendly color palette
 * Include a dedicated **Emergency Mode (Panic UI)** with:
 * Extra-large buttons
 * High contrast UI
 * Only critical actions visible

 ---

 ## 5. Functional Modules to Implement

 ### 5.1 Emergency Selection Module

 * Home screen with icon-based emergency categories
 * Simple tap-to-select interaction

 ### 5.2 Step-by-Step First-Aid Guidance Module

 * Sequential steps for each emergency
 * Visual illustrations/icons for every step
 * Minimal, easy-to-understand text

 ### 5.3 Offline Audio Instructions Module

 * Implement **Text-to-Speech (TTS)** for each instruction
 * Provide Play / Pause controls
 * Ensure audio works even without internet

 ### 5.4 Multi-Language Support Module

 * Languages:
 * English
 * Hindi
 * Marathi
 * Store language files locally (JSON)
 * Allow instant switching without internet

 ### 5.5 Do / Don’t Quick Cards Module

 * Display:
 * ✅ What to do
 * ❌ What not to do
 * Presented as visual cards for fast scanning

 ### 5.6 Time-Based Alerts Module

 * Offline timers for:
 * Checking breathing
 * Hydration reminders
 * Alerts should be subtle and non-alarming

 ### 5.7 First-Aid Kit Checklist Module

 * Show required items per emergency
 * Suggest household alternatives if medical tools are unavailable

 ### 5.8 Emergency Contacts Module

 * Allow users to:
 * Save emergency contacts locally
 * Edit / delete contacts
 * Provide one-tap calling during emergencies

 ### 5.9 Live Location Sharing Module

 * Allow users to share their **live location via WhatsApp**
 * Pre-fill emergency message like:

  “I am in danger. Please reach me at this location.”

 * Trigger location sharing directly from Emergency Mode

 ### 5.10 Medical Disclaimer Module

 * Display a clear, user-friendly disclaimer:

  “This application provides first-aid guidance only and does not replace professional medical care.”

 * Show during first use or Emergency Mode activation

 ---

 ## 6. Offline-First Architecture (CRITICAL)

 * Implement Service Worker to:
 * Cache HTML, CSS, JS
 * Cache images, icons, illustrations
 * Cache language files
 * Cache audio/TTS resources
 * Ensure **100% functionality without internet**.
 * Handle graceful updates when internet becomes available.

 ---

 ## 7. Performance & Reliability

 * App must:
 * Load instantly
 * Never crash during emergencies
 * Be lightweight and optimized for low-end devices
 * Use SVG/vector graphics wherever possible.

 ---

 ## 8. Security & Privacy

 * Store all personal data locally.
 * Do not send user data to servers.
 * Use permissions responsibly (location only when required).

 ---

 ## 9. Code Quality & Structure

 * Clean, modular, well-commented code
 * Separate:
 * UI logic
 * Data logic
 * Service Worker logic
 * Use meaningful variable and function names

 ---

 ## 10. Documentation & Explanation

 * Provide:
 * Folder structure explanation
 * How offline caching works
 * How TTS works offline
 * How WhatsApp location sharing is implemented
 * Add comments suitable for academic evaluation.

 ---

 ## 11. FEATURES SECTION

# Complete Feature List


## A. Core Features (As Required in the Problem Statement)

### 1. Offline-First Progressive Web App (PWA)

* The application is developed as a **Progressive Web App**.
* It works **completely without internet connectivity** after first load.
* Users can install it on their device like a native app.
* Ensures availability during emergencies in remote or disaster-hit areas.

---

### 2. Service Worker–Based Offline Caching

* Service Workers cache:

  * First-aid guides
  * Icons and illustrations
  * Language files
  * Audio instructions
* Ensures **instant access** even in zero-network situations.

---

### 3. Step-by-Step First-Aid Guidance

* Each emergency is broken into **clear sequential steps**.
* One action per screen to reduce confusion.
* Helps users take correct action until professional help arrives.

---

### 4. Visual & Icon-Based Instructions

* Use of:

  * Icons
  * Illustrations
  * Visual indicators
* Reduces dependency on text during panic situations.
* Improves understanding for non-medical users.

---

### 5. Coverage of Common Emergencies

The platform provides guidance for:

* Snake bites
* Burns
* Heatstroke
* Fractures

(Designed to be extensible for future emergencies.)

---

### 6. Simple UI for Non-Medical Users

* No medical terminology.
* Large buttons and clean layout.
* Designed for common people with **no medical background**.

---

## B. Newly Added Advanced & Value-Added Features

### 7. Emergency Mode (Panic UI)

* One-tap **Emergency Mode** activation.
* UI changes to:

  * High contrast colors
  * Extra-large buttons
  * Only critical instructions visible
* Reduces cognitive load and supports quick decision-making.

---

### 8. Audio-Based First-Aid Instructions (Text-to-Speech)

* Text instructions can be converted to **audio using Text-to-Speech (TTS)**.
* Works **offline** after initial caching.
* Useful when:

  * User is injured
  * Reading is difficult
  * User is panicking or illiterate

---

### 9. Offline Multi-Language Support

* Supports:

  * English
  * Hindi
  * Marathi
* Language packs are stored locally.
* Users can switch language anytime, even without internet.
* Improves accessibility for diverse users in India.

---

### 10. “Do / Don’t” Quick Cards

* Each emergency includes:

  * ✅ Things to do
  * ❌ Things to avoid
* Helps prevent common mistakes and myths.
* Presented as quick visual cards for fast understanding.

---

### 11. Time-Based Alerts & Reminders

* Offline timers trigger reminders such as:

  * “Check breathing every 2 minutes”
  * “Keep the patient hydrated”
* Provides continuous guidance until help arrives.

---

### 12. First-Aid Kit Checklist

* Displays:

  * Required first-aid items for each emergency
  * Possible household alternatives (e.g., cloth instead of bandage)
* Helps users act even if a medical kit is unavailable.

---

### 13. Medical Disclaimer (Smart & User-Friendly)

* Clear and simple disclaimer:

  > “This application provides first-aid guidance only and does not replace professional medical care.”
* Shown once or during Emergency Mode.
* Ensures ethical and responsible usage.

---

### 14. Emergency Contact Saving

* Users can:

  * Save trusted emergency contacts (family, friends, doctor)
* One-tap calling during emergencies.
* Contacts are stored locally and work offline.

---

### 15. Live Location Sharing via WhatsApp

* User can share **live location** with selected contacts.
* Triggered during Emergency Mode.
* Uses WhatsApp to send:

  * Location link
  * Danger/emergency message
* Helps others reach the user quickly.

 ---

 ## 12. Final Output Expectations

 * Complete working PWA
 * Fully offline-functional
 * Responsive on mobile and desktop
 * Ready for:
 * College submission
 * Hackathon demo
 * Real-world usage