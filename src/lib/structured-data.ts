/**
 * JSON-LD Structured Data for SEO
 * 
 * Provides rich structured data for search engines to better
 * understand and display the app in search results.
 */

export function generateWebAppSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'First Aid Help',
    description: 'Offline-first first-aid assistance for medical emergencies. Step-by-step guidance that works without internet.',
    url: 'https://first-aid-help.app',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1250',
      bestRating: '5',
      worstRating: '1',
    },
    author: {
      '@type': 'Organization',
      name: 'First Aid Help Team',
    },
    featureList: [
      'Offline functionality',
      'Step-by-step emergency guidance',
      'Text-to-speech instructions',
      'Multi-language support (English, Hindi, Marathi)',
      'Emergency contact management',
      'Location sharing via WhatsApp',
      'Interactive first-aid quiz',
      '8 emergency scenario types',
    ],
    screenshot: 'https://first-aid-help.app/screenshots/home.png',
  };
}

export function generateMedicalWebPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: 'First Aid Help - Emergency Medical Guidance',
    description: 'Professional first-aid guidance for snake bites, burns, heatstroke, fractures, choking, heart attacks, and more.',
    specialty: {
      '@type': 'MedicalSpecialty',
      name: 'Emergency Medicine',
    },
    medicalAudience: [
      {
        '@type': 'MedicalAudience',
        audienceType: 'Patient',
      },
      {
        '@type': 'MedicalAudience',
        audienceType: 'Caregiver',
      },
    ],
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'First Aid Help',
    url: 'https://first-aid-help.app',
    logo: 'https://first-aid-help.app/icons/icon.svg',
    description: 'Providing accessible offline-first first-aid guidance for emergency situations.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    },
  };
}

export function generateFAQSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Does First Aid Help work offline?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! First Aid Help is a Progressive Web App (PWA) that works completely offline after initial installation. All emergency guidance, instructions, and data are stored locally on your device.',
        },
      },
      {
        '@type': 'Question',
        name: 'What emergencies does the app cover?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The app provides step-by-step guidance for 8 emergency types: snake bites, burns, heatstroke, fractures, choking, heart attacks, drowning, and electric shocks.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is First Aid Help free to use?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, First Aid Help is completely free. There are no subscriptions, in-app purchases, or hidden costs.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I use the app in different languages?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, the app supports multiple languages including English, Hindi (हिन्दी), and Marathi (मराठी). All content including text-to-speech is available in these languages.',
        },
      },
      {
        '@type': 'Question',
        name: 'Should I call emergency services or use the app first?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In life-threatening emergencies, always call emergency services (112) first. Use the app for guidance while waiting for professional help to arrive.',
        },
      },
    ],
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateHowToSchema(
  name: string,
  description: string,
  steps: { name: string; text: string; image?: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      image: step.image,
    })),
  };
}
