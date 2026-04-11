# First Aid Help - Offline-First PWA

An offline-first Progressive Web Application (PWA) providing step-by-step first aid guidance for emergencies. **First Aid Help** delivers life-saving assistance when you need it most—with or without internet connectivity.

## 🚀 Key Features

- **Offline-First Architecture**: Full functionality without internet; automatic sync when online
- **Multi-Language Support**: Available in English, Hindi, and Marathi
- **Emergency Guidance**: Step-by-step instructions for common medical emergencies
- **Learning Center**: Educational content on first aid practices
- **Interactive Quiz**: Test and improve first aid knowledge
- **Text-to-Speech**: Audio guidance for accessibility during emergencies
- **Location Sharing**: Share location with emergency contacts
- **Contact Management**: Quick access to emergency contacts
- **First Aid Kit Tracker**: Organize and manage emergency supplies
- **PWA Installation**: Install as a native app on iOS and Android
- **Security Headers**: Industry-standard security configurations

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **PWA**: Custom Service Worker (SW) for offline functionality
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Architecture**: Client-side data storage with Service Workers

## 📋 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── emergency/          # Emergency guidance pages
│   ├── home/              # Home/dashboard page
│   ├── learn/             # Learning content
│   ├── quiz/              # Quiz pages
│   ├── contacts/          # Contact management
│   ├── kit/               # First aid kit tracker
│   ├── settings/          # User settings
│   └── share-location/    # Location sharing
├── components/            # React components
│   ├── landing/           # Landing page sections
│   ├── ui/                # Reusable UI components
│   └── ServiceWorker*     # PWA service worker components
├── hooks/                 # Custom React hooks
│   ├── useEmergencyMode   # Emergency mode state
│   ├── useContacts        # Contact management
│   ├── useLanguage        # Multi-language support
│   ├── useLocation        # Geolocation access
│   ├── useOffline         # Offline status detection
│   ├── useTTS             # Text-to-speech
│   └── usePagePreload     # Page preloading
├── lib/                   # Utility functions
│   ├── offline-cache      # Cache management
│   ├── storage            # Local storage utilities
│   ├── location           # Location services
│   ├── tts                # Speech synthesis
│   └── analytics          # Analytics tracking
├── data/                  # Content data
│   ├── emergencies/       # Emergency guidance (multi-language)
│   ├── learn/             # Learning content (multi-language)
│   └── quiz/              # Quiz questions (multi-language)
├── locales/               # i18n translation files
├── contexts/              # React contexts
└── types/                 # TypeScript type definitions
public/
├── sw.js                  # Custom service worker
└── manifest.json          # PWA manifest
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd offline-first-aid

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Production

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Testing

```bash
# Test offline functionality
npm run test:offline
```

## 📱 PWA Installation

1. Open the app in a supported browser (Chrome, Edge, Safari on iOS 16+)
2. Look for the install prompt or use the browser's menu
3. Select "Install" or "Add to Home Screen"
4. Access the app with offline capability

## 🌍 Multi-Language Support

The app supports three languages with complete translations:
- **English** (en)
- **Hindi** (hi)
- **Marathi** (mr)

Language selection is cached and persists across sessions.

## 🔒 Security Features

- HSTS (HTTP Strict Transport Security)
- X-Frame-Options protection
- Content Security Policy headers
- XSS Protection
- Secure referrer policy
- Prefetch DNS for external resources

## 📦 Dependencies

**Core**: Next.js 16, React 19, React DOM 19
**PWA**: Custom service worker (@ducanh2912/next-pwa removed due to Turbopack incompatibility)
**UI**: Tailwind CSS 4, Framer Motion, Lucide React, clsx
**Dev**: TypeScript, ESLint

## 🔧 Available Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Run production server |
| `npm run test:offline` | Test offline functionality |
| `npm run lint` | Run ESLint |

## 📚 Documentation

See the [docs/](docs/) folder for detailed documentation, including RapidAid Healthcare information.

## 🤝 Contributing

Contributions are welcome! Please ensure:
- Code follows ESLint rules
- TypeScript types are properly defined
- Components are well-documented
- Offline functionality is tested

## ⚖️ Medical Disclaimer

**Important**: First Aid Help is an educational tool and does not replace professional medical advice. Always seek immediate professional medical help in life-threatening emergencies by calling your local emergency number (911 in the US, 112 in India, etc.).

The guidance provided in this application should be used as a supplementary aid only.

## 📄 License

[Add your license information here]

## 🙏 Acknowledgments

- Emergency guidance based on standardized first aid protocols
- Built with modern web technologies for optimal offline performance
- Icons from Lucide React
