module.exports = {
  lang: 'en',
  homeHref: '#home',
  plansHref: '#plans',
  titleKey: 'index.title',
  descriptionKey: 'index.description',
  title: 'N1X VPN — Beyond borders. Beyond limits.',
  description: 'A versatile VPN for everyday life and play, giving you a more private, open, and flexible online experience.',
  canonical: '',
  landing: true,
  nav: [
    { href: '#the-app', label: 'The app', key: 'nav.theApp' },
    { href: '#why-n1x', label: 'Why N1X', key: 'nav.whyN1x' },
    { href: '#downloads', label: 'Download', key: 'downloads.nav' },
    { href: '#support', label: 'Support', key: 'nav.support' }
  ],
  header: {
    cta: 'Get N1X'
  },
  hero: {
    lines: ['Beyond', 'borders.', 'Beyond', 'limits.'],
    description: 'A versatile VPN for everyday life and play, giving you a more private, open, and flexible online experience.',
    button: 'Explore N1X',
    buttonHref: '#plans',
    stripHeadingLines: ['Made for the', 'way you play.'],
    features: [
      {
        title: 'PRIVACY EVERYDAY',
        description: 'Keep your online activity more private and secure.'
      },
      {
        title: 'ACCESS MORE',
        description: 'Enjoy a freer internet with fewer restrictions.'
      },
      {
        title: 'STAY FLEXIBLE',
        description: 'Use it at home, on the go, or wherever you play.'
      }
    ]
  },
  app: {
    lines: ['Your', 'connection.', 'Your way.'],
    description: 'A universal VPN app for gaming and everyday online life. Keep your connection private, access more of the internet and stay in control across your devices.',
    button: 'Get N1X',
    preview: {
      headingLines: ['Ready when', 'you are.'],
      status: 'Not connected',
      connectedStatus: 'Connected',
      connect: 'Connect',
      disconnect: 'Disconnect',
      serverLabel: 'Selected server',
      connectedServerLabel: 'Connected server',
      serverValue: 'Automatic',
      connectedServerValue: 'Netherlands • Amsterdam',
      viewServers: 'View all servers',
      connectedNote: 'Interactive interface preview — download the N1X VPN app to connect your device.',
      demoNotice: 'Download the N1X VPN app or open your account to view live servers.'
    },
    stripHeadingLines: ['Simple VPN', 'for everyday', 'online life.'],
    features: [
      {
        title: 'SIMPLE TO USE',
        description: 'Get started quickly with a clean, straightforward app across your devices.'
      },
      {
        title: 'CHOOSE YOUR LOCATION',
        description: 'Connect through locations across the globe to access more of the internet.'
      },
      {
        title: 'FOR EVERYDAY USE',
        description: 'A flexible VPN for gaming, streaming, browsing and staying private online.'
      }
    ]
  },
  why: {
    lines: ['A little more', 'freedom', 'online.'],
    description: "A universal VPN for a safer, more open and flexible online experience, whether you're gaming, streaming, working or browsing.",
    button: 'Explore N1X',
    buttonHref: '#plans',
    items: [
      {
        titleLines: ['Made for', 'everyday life'],
        description: 'A versatile VPN that fits seamlessly into your daily routine, at home, at work or on the go.'
      },
      {
        titleLines: ['Designed', 'for privacy'],
        description: 'Help keep your online activity more private with a secure, encrypted connection.'
      },
      {
        titleLines: ['Ready', 'when you are'],
        description: 'A reliable, flexible VPN that keeps up with how you play, watch, work and explore online.'
      }
    ]
  },
  pricing: {
    eyebrow: 'N1X VPN plans',
    title: 'Choose your subscription length',
    description: 'One subscription for your phone, computer and Android TV.',
    recommended: 'Recommended',
    plans: [
      {
        id: 'trial',
        monthlyPrice: '€1',
        period: 'for 1st month',
        name: 'Trial',
        note: '€1 for 1 month · once for new users',
        button: 'Try N1X  →',
        features: ['Up to <b>5 devices</b> at once']
      },
      {
        id: 'monthly',
        monthlyPrice: '€7',
        period: 'per month',
        name: '1 month',
        note: '€7 billed for one month',
        button: 'Choose 1 month  →',
        features: ['Up to <b>5 devices</b> at once', 'Fastest server selection']
      },
      {
        id: 'quarterly',
        popular: true,
        saving: 'Save €6',
        monthlyPrice: '€5',
        period: 'per month',
        name: '3 months',
        note: '€15 for 3 months instead of €21',
        button: 'Choose 3 months  →',
        features: [
          'Up to <b>5 devices</b> at once',
          'Fastest server selection',
          '<b>24/7</b> AI support',
          'Automatic connection checks',
          'Extensions for Chrome, Edge, Brave and Firefox',
          'Live chat with a specialist',
          '<b>€1 per device per month</b> with all five connected'
        ]
      },
      {
        id: 'yearly',
        saving: 'Save €29',
        monthlyPrice: '€4.58',
        period: 'per month',
        name: '12 months',
        note: '€55 per year instead of €84',
        button: 'Choose 1 year  →',
        features: [
          'Up to <b>5 devices</b> at once',
          'Fastest server selection',
          '<b>24/7</b> AI support',
          'Automatic connection checks',
          'Extensions for Chrome, Edge, Brave and Firefox',
          'Manage devices in your account',
          '<b>Save €29</b> per year'
        ]
      }
    ]
  },
  support: {
    lines: ['How can we', 'help?'],
    description: 'Find answers, set up N1X, manage your account, and get help when you need it.',
    searchPlaceholder: 'Search support',
    categories: [
      {
        title: 'Getting started',
        description: 'Set up N1X, install the app, and connect for the first time.'
      },
      {
        title: 'Account & subscription',
        description: 'Manage your account, subscription, and billing details.'
      },
      {
        title: 'Troubleshooting',
        description: 'Fix common issues and get back to gaming.'
      }
    ],
    contactButton: 'Contact support',
    contactNote: 'Still need help? Get in touch with the N1X support team.'
  },
  footer: {
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    copyright: 'N1X VPN. All rights reserved.'
  },
  wishlist: {
    title: 'N1X VPN wishlist',
    description: 'Our Telegram wishlist is not available yet. Please check back soon.',
    telegramUrl: (/^https:\/\/t\.me\/[A-Za-z0-9_]+$/.test(process.env.TELEGRAM_BOT_URL || '') ? process.env.TELEGRAM_BOT_URL : ''),
    buttonText: 'Open Telegram',
    close: 'Close'
  }
};
