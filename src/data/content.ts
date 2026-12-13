export type Language = 'en' | 'hi';

export type PageRoute = 'home' | 'services' | 'signin';

export type ServiceCategory = 'astrology' | 'relationships' | 'practices';

export const WHATSAPP_NUMBER = '918918364117';
export const WHATSAPP_DISPLAY = '+91 89183 64117';
export const WHATSAPP_BASE_URL = 'https://wa.me/+918918364117';
export const CONTACT_EMAIL = 'contact@vashikaran-domain.in';

export const DEFAULT_WHATSAPP_URL =
  'https://wa.me/918918364117?text=Hello%2C%20I%20am%20interested%20in%20your%20spiritual%20services.%20Please%20share%20more%20details%20about%20your%20services%20and%20pricing.';

export function buildWhatsAppEnquiryUrl(serviceName: string, price: string): string {
  const message = `Hello, I am interested in ${serviceName} (${price}). Please share more details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const STITCH_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCBGOHqMM1Yu-JiDiL2HTxSjWmOms40KFjY9pIlFWd-kAuwDTTVuYWRmfZi1pWPqRLrjeiJE8qwu-0kQV7XXfdiO-IyY-a0xuEo6EVfag6DXdaYo0KhyrEJpK_6079O1WG2zL6ejQTqDGkJYHoXBZfCt5XkeZ027dwmbMLGwQCUITJHLndsjWbH3R-NYP6ToyG3OgempZSeJD3dOmN7DFgI4v3OcQjnhT1DUscW6fSwhM2tfDNsMQso7Vl9KNoJ2Ng',
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrAe3T-Vyo9xmeX8UrN7Yix76RoZ-99MGxCODO6v9RCkfNiCVlGq7pFU0J1NO9bJ7rGGM7TVmIyMcxPyloyRfn1HmG_tniM_QSBey5WfTHpoWhT1MDqCeabex6xCyvLVaHp2AMhcQwu8b6_GpLb2R228S0iM1OjZs8A2TdFd2KfgP59PD65STRNlEk-WZXYy-FgAQWZxEe-bVdZkD9oQwThAIHH3_4H8wfJYABNw8RtzNUkZPHYLUY82wXxX2tgK',
  astrology: 'https://lh3.googleusercontent.com/aida/ALJJyrBBVNzPAysyKq5iftFTlJeAYimONna49hLQuF0UtaXypwfjlsAhshiU9yhxHz3xtmwsAgeT6oD271aEf7DhdBaVHRXfV8MlC6Be7fz1A7v1qjEhyk38Y3iF6D3lBevee3F-WKqnE5baqpovjjHETdGK7JJS25xEh7USP5lCZwtsN49KsV-daD5JO9dewsKQMGftYZ5PFymio8TAWt9gFk2fQCLWeRz9sr_BsZAP9sWpIRcYpn0voQdZsNE',
  kundli: 'https://lh3.googleusercontent.com/aida/ALJJyrDn2RApu72eJgf2IPkmPL2EphAGva7LmBF2BLVpwMJLbxAZvAVZOWxv9LjLU0GpMEZH2npmuwuKkiRAfcpZct5eORRtcoaglKuGO-Xn_vyAa75fjkUgkSopu1Sgf296bixoJfHSWJMcamdU9M64-PeVoZcsx1XVgZJAbz5tyxYH5WnY9C0JXpQ_Zu3dRV8rTDlbLtiIpa8SVsCg5B_gXleX7mD-mCwdnC2tv9tDrI9yFcNGAMP7pQ',
  marriage: 'https://lh3.googleusercontent.com/aida/ALJJyrBfDGBHHP5w52hnVh4A0vVqdDoU4E1rMZ6RbabKiAMfyO_cPkGNNXplcTFbvPrNky2wMXQQR-9Dhw7EL_P7C0dtZx5WH5fNi2DAG_tIsiIbN-xY2pJtxLyn0xPhL6qHzJoXAPloCODUPOvDo1bccVlEYLj_uramHDC9pXt9Q-1wyl618Q7BhVZGamR45yyNA_zoqufrMfHj66_AGDW6Un5yz9xtAyX3kWxxN9DFxB2uriC7fbMUYQD96g',
  relationship: 'https://lh3.googleusercontent.com/aida/ALJJyrDyFrtVZrFwbyaOwfEl_bymhFjtdESP7yqDNWZWD4w8dCKBSI3DVQyC6-JaPglRK1CbwzNKq_r00Hr4afF9Es5qlXsdXB18OZLynIRnlsDYBvyJ_BOIkfTqs58fGbYAloVgt1NgTf2A288jjVdcxIBi2krqLozL5xvOGzQ1GDIR-HSdwe4Xg6Ao_lQHH5v4KvW9JI5yfldD-Bq-TBSZ0qFijL9_ZGjwz-6yLCw8SGjL--JNVhbHb30i44H9Jw',
  family: 'https://lh3.googleusercontent.com/aida/ALJJyrDJikcu3yj7dEWxK9zfMV7gl3LEsy-rFrDXEXtPz2IMOgfGLDs93PjWa8OhlqkY9hzmkfURy-j8XGforXb_OmolULQuk9SW5h0QX_MooH82lK8iAR3qdNXs5SGmycNES8jbsSvPAOJSuym2gYeDTAtA3hTAgbg6J2oOyxJZ8ZABAGXEyMrglr_PI3iEqS9ywzqcd7Jzn1ScrPdh8zp-a_xLPljfMmutzIYVhMOiK-V9rbzWX5mQ4g',
  meditation: 'https://lh3.googleusercontent.com/aida/ALJJyrAf0yr4z1shHdQxv9JHFzK509VrAEpZOduNarCYfzWVN1j7JiGCdnR0KfaesX-TqAyj5B1-206KVxtyMndnMFnzghG42ehsuvB2sgI-vEju92lPrMaKaDEKO3wlhV4696_sJkq5U6pSNCAGZyfmYwL1CTFVxQ4ruSqL9kNvOVH73wajB-YweNwgsXJLG1PTYQkd9W_r5QmCqEIreqGLodjYAx_tn44mTJCNMnnk4NCkJUxAUK3fW8MXxfWN',
  puja: 'https://lh3.googleusercontent.com/aida/ALJJyrCD5gilGB2QVYMh3FSurxgxuUgbNnkJlaRM2bHJeIhFb1rRhY6vvLEvlS7EOB99FUUuE89chl1WdQuy_sulTgIVvaGsCY7H3r2TWGVJuGlrlxTKgeXI-8xHsLrVos310IZheZR5tn4gdxw0zKRrWRKFs4ymy44xsJhGAPKheUTzzWIHnuq-lZKOTH1zE_ALceyMdMRF4XA0Tx3vZxSD0SXtOsDk4w6HovtsEukC4_SIjXEmn04',
  personal: 'https://lh3.googleusercontent.com/aida/ALJJyrBE2Fzv8hD4m4vwLqooaQ9f4Ceqse5_Bj4r1xhMkgfIDEBSc221qTrcrEW5_fI8mK8WLDG1Io7-4CmeOdiS4UXIRYj9ARdf0tDwKv5GIpjYr_ulCxvn9JqwQdQsq-rWWyTudghSHZgZvsQ1XafRW-hr1WJYyWduoj1pawykHzPkj8WH5nJuG4VHgUxkHcw__cK0XuotihjFqEhsS5NfS6M7eeYxq1LkG0G8mYBhiuut1OtM-9e-5aLotQ',
} as const;

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  image: string;
  imageAlt: string;
  price: string;
  showOnHome: boolean;
  en: {
    homeTitle?: string;
    title: string;
    homeDescription?: string;
    description: string;
    homeDuration: string;
    durationLabel: string;
    highlights: [string, string];
  };
  hi: {
    homeTitle?: string;
    title: string;
    homeDescription?: string;
    description: string;
    homeDuration: string;
    durationLabel: string;
    highlights: [string, string];
  };
}

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'astrology',
    category: 'astrology',
    image: STITCH_IMAGES.astrology,
    imageAlt: 'Traditional Indian brass astrolabe and glowing diya',
    price: '₹899',
    showOnHome: true,
    en: {
      title: 'Astrology Consultation',
      homeDescription: 'Planetary and birth-chart guidance for personal clarity and life transitions.',
      description: 'Planetary and birth-chart guidance for personal clarity, career choices, and life transitions.',
      homeDuration: '30 Minutes',
      durationLabel: 'Duration: 30 min',
      highlights: ['Review of current planetary transits', '1-on-1 discussion in Hindi or English'],
    },
    hi: {
      title: 'ज्योतिष परामर्श',
      homeDescription: 'व्यक्तिगत स्पष्टता और जीवन के निर्णयों के लिए ग्रह और जन्म-पत्रिका मार्गदर्शन।',
      description: 'व्यक्तिगत स्पष्टता, करियर के विकल्पों और जीवन के महत्वपूर्ण मोड़ों के लिए ग्रह व जन्म-पत्रिका मार्गदर्शन।',
      homeDuration: '30 मिनट',
      durationLabel: 'अवधि: 30 मिनट',
      highlights: ['वर्तमान ग्रह गोचर की समीक्षा', 'हिंदी या अंग्रेज़ी में व्यक्तिगत चर्चा'],
    },
  },
  {
    id: 'kundli',
    category: 'astrology',
    image: STITCH_IMAGES.kundli,
    imageAlt: 'Handwritten Vedic Kundli chart with rudraksha beads',
    price: '₹1,099',
    showOnHome: true,
    en: {
      homeTitle: 'Detailed Kundli Analysis',
      title: 'Kundli Analysis',
      homeDescription: 'In-depth review of natal houses, dasha cycles, and traditional perspectives.',
      description: 'In-depth review of your natal chart houses, dasha cycles, and traditional Vedic insights.',
      homeDuration: '45 Minutes',
      durationLabel: 'Duration: 45 min',
      highlights: ['Lagna, Nakshatra & Dasha walkthrough', 'Detailed Q&A for personal reflection'],
    },
    hi: {
      homeTitle: 'विस्तृत कुंडली विश्लेषण',
      title: 'कुंडली विश्लेषण',
      homeDescription: 'जन्म भावों, दशा चक्रों और पारंपरिक वैदिक दृष्टिकोण की गहन समीक्षा।',
      description: 'आपकी जन्म कुंडली के भावों, दशा चक्रों और पारंपरिक वैदिक अंतर्दृष्टि की गहन समीक्षा।',
      homeDuration: '45 मिनट',
      durationLabel: 'अवधि: 45 मिनट',
      highlights: ['लग्न, नक्षत्र और दशा का विवरण', 'व्यक्तिगत चिंतन हेतु विस्तृत प्रश्नोत्तर'],
    },
  },
  {
    id: 'marriage',
    category: 'relationships',
    image: STITCH_IMAGES.marriage,
    imageAlt: 'Two glowing brass diyas with marigold flowers and sacred thread',
    price: '₹799',
    showOnHome: false,
    en: {
      title: 'Marriage Compatibility Guidance',
      description: 'Traditional chart matching and thoughtful perspective for couples considering marriage.',
      homeDuration: '30 Minutes',
      durationLabel: 'Duration: 30 min',
      highlights: ['Guna Milan & temperament overview', 'Balanced communication insights'],
    },
    hi: {
      title: 'विवाह अनुकूलता मार्गदर्शन',
      description: 'विवाह पर विचार कर रहे जोड़ों के लिए पारंपरिक पत्रिका मिलान और संतुलित दृष्टिकोण।',
      homeDuration: '30 मिनट',
      durationLabel: 'अवधि: 30 मिनट',
      highlights: ['गुण मिलान और स्वभाव अवलोकन', 'संतुलित संवाद की समझ'],
    },
  },
  {
    id: 'relationship',
    category: 'relationships',
    image: STITCH_IMAGES.marriage, // Home uses marriage diya image for Relationship Problems; Services uses service_relationship
    imageAlt: 'Two warm glowing brass oil diyas beside rose petals and sandalwood',
    price: '₹2,000',
    showOnHome: true,
    en: {
      title: 'Relationship Problems',
      homeDescription: 'Reflective spiritual and compatibility guidance for couples and family harmony.',
      description: 'Calm, confidential spiritual reflection for navigating emotional clarity and mutual understanding.',
      homeDuration: '30 Minutes',
      durationLabel: 'Duration: 30 min',
      highlights: ['Personal reflection & patience practices', 'Non-judgmental, private conversation'],
    },
    hi: {
      title: 'रिश्तों की समस्याएँ व सामंजस्य',
      homeDescription: 'जोड़ों और पारिवारिक सद्भाव के लिए शांत आध्यात्मिक और अनुकूलता मार्गदर्शन।',
      description: 'भावनात्मक स्पष्टता और आपसी समझ बढ़ाने के लिए शांत, गोपनीय आध्यात्मिक चिंतन।',
      homeDuration: '30 मिनट',
      durationLabel: 'अवधि: 30 मिनट',
      highlights: ['व्यक्तिगत चिंतन और धैर्य अभ्यास', 'गोपनीय और संवेदनशील संवाद'],
    },
  },
  {
    id: 'family',
    category: 'relationships',
    image: STITCH_IMAGES.family,
    imageAlt: 'Traditional Indian home prayer altar with brass lamp and marigold garland',
    price: '₹799',
    showOnHome: false,
    en: {
      title: 'Family Harmony Consultation',
      description: 'Traditional spiritual practices and peaceful household routines to nurture warmth at home.',
      homeDuration: '30 Minutes',
      durationLabel: 'Duration: 30 min',
      highlights: ['Simple daily home prayer & calm habits', 'Supportive perspective for family dialogue'],
    },
    hi: {
      title: 'पारिवारिक शांति परामर्श',
      description: 'घर में सौहार्द और शांति बनाए रखने के लिए पारंपरिक आध्यात्मिक अभ्यास व दैनिक नियम।',
      homeDuration: '30 मिनट',
      durationLabel: 'अवधि: 30 मिनट',
      highlights: ['सरल दैनिक गृह प्रार्थना व शांत आदतें', 'पारिवारिक संवाद हेतु सकारात्मक दृष्टिकोण'],
    },
  },
  {
    id: 'meditation',
    category: 'practices',
    image: STITCH_IMAGES.meditation,
    imageAlt: 'Peaceful Indian meditation corner with singing bowl and rudraksha mala',
    price: '₹1,000',
    showOnHome: true,
    en: {
      title: 'Mantra & Meditation Guidance',
      homeDescription: 'Personalized daily mantra chanting, breathwork, and mindful meditation routines.',
      description: 'Personalized daily mantra chanting, breathwork, and mindful meditation routines for inner calm.',
      homeDuration: '30 Minutes',
      durationLabel: 'Duration: 30 min',
      highlights: ['Beginner-friendly japa & breathing cadence', 'Practical 15-minute daily schedule'],
    },
    hi: {
      title: 'मंत्र और ध्यान मार्गदर्शन',
      homeDescription: 'मानसिक शांति के लिए व्यक्तिगत दैनिक मंत्र जप, प्राणायाम और ध्यान दिनचर्या।',
      description: 'आंतरिक शांति के लिए व्यक्तिगत दैनिक मंत्र जप, प्राणायाम और सचेतन ध्यान अभ्यास।',
      homeDuration: '30 मिनट',
      durationLabel: 'अवधि: 30 मिनट',
      highlights: ['सहज जप और श्वास लय मार्गदर्शन', 'व्यावहारिक 15-मिनट दैनिक समय-सारिणी'],
    },
  },
  {
    id: 'puja',
    category: 'practices',
    image: STITCH_IMAGES.puja,
    imageAlt: 'Traditional Indian brass puja thali with lit diya and marigold flowers',
    price: '₹3,000',
    showOnHome: true,
    en: {
      title: 'Traditional Puja Consultation',
      homeDescription: 'Guidance on auspicious timings, home puja vidhi, and meaningful spiritual rituals.',
      description: 'Step-by-step guidance on auspicious timings, home puja vidhi, and meaningful spiritual rituals.',
      homeDuration: '30 Minutes',
      durationLabel: 'Duration: 30 min',
      highlights: ['Samagri checklist & clear vidhi steps', 'Muhurat & festival preparation advice'],
    },
    hi: {
      title: 'पारंपरिक पूजा परामर्श',
      homeDescription: 'शुभ मुहूर्त, गृह पूजा विधि और सार्थक आध्यात्मिक अनुष्ठानों पर मार्गदर्शन।',
      description: 'शुभ मुहूर्त, गृह पूजा विधि और पारंपरिक आध्यात्मिक अनुष्ठानों पर चरण-दर-चरण मार्गदर्शन।',
      homeDuration: '30 मिनट',
      durationLabel: 'अवधि: 30 मिनट',
      highlights: ['सामग्री सूची व स्पष्ट पूजा विधि', 'मुहूर्त और पर्व तैयारी परामर्श'],
    },
  },
  {
    id: 'personal',
    category: 'practices',
    image: STITCH_IMAGES.personal,
    imageAlt: 'Sacred rudraksha mala beads on a traditional spiritual book beside a lit diya',
    price: '₹649',
    showOnHome: false,
    en: {
      title: 'Personal Spiritual Guidance',
      description: 'Focused 15-minute introductory consultation for personal reflection, clarity, and next steps.',
      homeDuration: '15 Minutes',
      durationLabel: 'Duration: 15 min',
      highlights: ['Ideal first session for focused questions', 'Actionable spiritual & mindfulness habits'],
    },
    hi: {
      title: 'व्यक्तिगत आध्यात्मिक मार्गदर्शन',
      description: 'व्यक्तिगत चिंतन, स्पष्टता और अगले कदमों के लिए 15 मिनट का केंद्रित प्रारंभिक परामर्श।',
      homeDuration: '15 मिनट',
      durationLabel: 'अवधि: 15 मिनट',
      highlights: ['केंद्रित प्रश्नों के लिए उपयुक्त प्रथम सत्र', 'व्यावहारिक आध्यात्मिक व मनन अभ्यास'],
    },
  },
];

export const PRICING_ROWS = {
  en: [
    { label: 'Basic Spiritual Consultation (15 min)', price: '₹649' },
    { label: 'Relationship Problems (30 min)', price: '₹2,000' },
    { label: 'Mantra & Meditation (30 min)', price: '₹1,000' },
    { label: 'Astrology Consultation (30 min)', price: '₹899' },
    { label: 'Traditional Puja Consultation (30 min)', price: '₹3,000' },
    { label: 'Detailed Kundli Analysis (45 min)', price: '₹1,099' },
  ],
  hi: [
    { label: 'प्रारंभिक आध्यात्मिक परामर्श (15 मिनट)', price: '₹649' },
    { label: 'रिश्तों की समस्याएँ (30 मिनट)', price: '₹2,000' },
    { label: 'मंत्र और ध्यान मार्गदर्शन (30 मिनट)', price: '₹1,000' },
    { label: 'ज्योतिष परामर्श (30 मिनट)', price: '₹899' },
    { label: 'पारंपरिक पूजा परामर्श (30 मिनट)', price: '₹3,000' },
    { label: 'विस्तृत कुंडली विश्लेषण (45 मिनट)', price: '₹1,099' },
  ],
};

export const UI_COPY = {
  en: {
    brandName: 'Vashikaran',
    brandSubtitle: 'Jyotish & Spiritual Guidance',
    nav: {
      home: 'Home',
      services: 'Services',
      pricing: 'Pricing',
      clients: 'Clients',
      faq: 'FAQ',
      contact: 'Contact',
      signIn: 'Sign In',
      signedIn: 'My Notes',
      whatsappEnquiry: 'WhatsApp Enquiry',
    },
    home: {
      heroKicker: 'Ancient Spiritual Wisdom, Modern Guidance',
      heroTitle: 'Ancient Jyotish Wisdom for Life’s Crossroads.',
      heroSubtitle:
        'Confidential online consultations in Vedic astrology, Kundli analysis, relationship harmony, and traditional mantra practices—available in Hindi and English across India.',
      exploreServices: 'Explore Our Services',
      enquireWhatsapp: 'Enquire on WhatsApp',
      servicesHeading: 'Consultation Services',
      servicesSubheading: 'Clear durations, transparent INR pricing, and direct WhatsApp coordination.',
      packageBadge: 'Complete Package',
      packageTitle: 'Spiritual Guidance Package',
      packageDescription:
        'Includes one detailed primary consultation plus one dedicated follow-up session in Hindi or English.',
      packageSessions: '2 Sessions',
      packagePrice: '₹7,000',
      pricingHeading: 'Transparent INR Pricing',
      pricingSubtitle:
        'Accepted via UPI, Google Pay, PhonePe, Paytm, and Razorpay after WhatsApp confirmation.',
      clientsHeading: 'Client Reflections & FAQ',
      testimonialQuote:
        '“Arranging the consultation on WhatsApp was effortless. The mantra routine gave me a peaceful daily anchor.”',
      testimonialAuthor: '— Ananya D., Pune',
      faqItems: [
        {
          question: 'How do I start a consultation?',
          answer:
            'Click any WhatsApp button to send a pre-filled message and coordinate timing directly without booking calendars.',
        },
        {
          question: 'Are sessions available in both Hindi and English?',
          answer:
            'Yes. Every consultation, Kundli review, and follow-up note can be conducted in Hindi or English according to your comfort.',
        },
        {
          question: 'How are payments handled?',
          answer:
            'Once we confirm your session slot on WhatsApp, you can pay securely via UPI, Google Pay, PhonePe, Paytm, or Razorpay.',
        },
      ],
      footerTagline: 'Vashikaran — Ancient Spiritual Wisdom, Modern Guidance',
    },
    servicesPage: {
      kicker: 'Online Spiritual Consultation & Astrology',
      title: 'Our Spiritual Services',
      subtitle:
        'Eight thoughtfully structured consultation areas in Hindi and English, with clear durations, transparent INR pricing, and direct WhatsApp enquiry.',
      promiseHeading: 'Ethical Practice Promise',
      promiseBody:
        "We offer reflective spiritual and traditional guidance. We never promise guaranteed outcomes or claim control over another person's decisions.",
      filters: [
        { id: 'all', label: 'All Services (8)' },
        { id: 'astrology', label: 'Astrology & Kundli' },
        { id: 'relationships', label: 'Relationships & Family' },
        { id: 'practices', label: 'Mantra, Puja & Personal' },
      ] as const,
      paymentsNote: 'Payments via UPI, GPay, PhonePe, Paytm & Razorpay',
      packageDescription:
        'Includes one detailed primary consultation plus one dedicated follow-up session to support your ongoing spiritual practice.',
      packageHighlights: [
        '1 Detailed Consultation',
        '1 Follow-up Session',
        'Hindi or English Support',
      ],
      quickLinks: 'Quick Links',
      contact: 'Contact',
      copyright: '© 2026 Vashikaran. All rights reserved.',
    },
    signIn: {
      backToHome: 'Back to Vashikaran',
      title: 'Welcome Back',
      subtitle: 'Sign in with your mobile number to view your Kundli notes and past consultations.',
      mobileLabel: 'Mobile Number (India)',
      phoneError: 'Please enter a valid 10-digit Indian mobile number.',
      sendOtp: 'Send One-Time Code',
      codeSentTo: 'Code sent to',
      changePhone: 'Change',
      otpLabel: '6-Digit One-Time Code',
      resendCode: 'Resend Code',
      otpError: 'Enter the 6-digit code sent to your mobile number.',
      otpResent: 'A new one-time code has been sent.',
      verifyButton: 'Verify & Sign In',
      signedInTitle: 'You’re Signed In',
      signedInSubtitle: 'Your Kundli notes and past consultations are ready.',
      goHome: 'Go to Sanctuary Home',
      browseConsultations: 'Browse Consultations',
      orContinue: 'or continue with',
      helpWhatsapp: 'Sign In Help via WhatsApp (+91 89183 64117)',
      newUserPrompt: 'New to Vashikaran?',
      exploreLink: 'Explore Consultations',
      footerCopyright: '© 2026 Vashikaran • Ancient Spiritual Wisdom, Modern Guidance.',
      shortDisclaimer:
        'Disclaimer: Our services provide spiritual guidance, traditional practices and astrology-related consultations for personal reflection and educational purposes. Results are not guaranteed.',
      sanctuaryHeading: 'Your Kundli & Session Notes',
      sanctuaryEmpty: 'No personal reflection notes yet. Add your birth details or questions below.',
      addNotePlaceholder: 'Write a reflection, birth time detail, or question for your next session...',
      saveNote: 'Save Note',
      signOut: 'Sign Out',
    },
    common: {
      clickBelowChat: 'Click the link below to chat',
      chatOnWhatsapp: 'Chat on WhatsApp',
      enquireOnWhatsapp: 'Enquire on WhatsApp',
      disclaimer:
        "Disclaimer: Our services provide spiritual guidance, traditional practices and astrology-related consultations for personal reflection and educational purposes. Results are not guaranteed. We do not claim to control another person's thoughts, feelings or decisions, or replace professional medical, legal or psychological advice.",
    },
  },
  hi: {
    brandName: 'वशीकरण',
    brandSubtitle: 'ज्योतिष एवं आध्यात्मिक मार्गदर्शन',
    nav: {
      home: 'मुख्य पृष्ठ',
      services: 'सेवाएँ',
      pricing: 'शुल्क',
      clients: 'ग्राहक अनुभव',
      faq: 'सामान्य प्रश्न',
      contact: 'संपर्क',
      signIn: 'साइन इन',
      signedIn: 'मेरे नोट्स',
      whatsappEnquiry: 'व्हाट्सएप पूछताछ',
    },
    home: {
      heroKicker: 'प्राचीन आध्यात्मिक ज्ञान, आधुनिक मार्गदर्शन',
      heroTitle: 'जीवन के महत्वपूर्ण मोड़ों के लिए प्राचीन ज्योतिष ज्ञान।',
      heroSubtitle:
        'वैदिक ज्योतिष, कुंडली विश्लेषण, रिश्तों में सद्भाव और पारंपरिक मंत्र अभ्यास में गोपनीय ऑनलाइन परामर्श—संपूर्ण भारत में हिंदी और अंग्रेज़ी में उपलब्ध।',
      exploreServices: 'हमारी सेवाएँ देखें',
      enquireWhatsapp: 'व्हाट्सएप पर पूछें',
      servicesHeading: 'परामर्श सेवाएँ',
      servicesSubheading: 'स्पष्ट अवधि, पारदर्शी रुपये शुल्क और सीधा व्हाट्सएप समन्वय।',
      packageBadge: 'संपूर्ण पैकेज',
      packageTitle: 'आध्यात्मिक मार्गदर्शन पैकेज',
      packageDescription:
        'इसमें हिंदी या अंग्रेज़ी में एक विस्तृत मुख्य परामर्श और एक समर्पित फ़ॉलो-अप सत्र शामिल है।',
      packageSessions: '2 सत्र',
      packagePrice: '₹7,000',
      pricingHeading: 'पारदर्शी रुपये शुल्क',
      pricingSubtitle:
        'व्हाट्सएप पुष्टि के बाद UPI, Google Pay, PhonePe, Paytm और Razorpay द्वारा भुगतान स्वीकार।',
      clientsHeading: 'ग्राहक अनुभव एवं सामान्य प्रश्न',
      testimonialQuote:
        '“व्हाट्सएप पर परामर्श तय करना बहुत सरल था। मंत्र दिनचर्या ने मुझे दैनिक शांति का सुंदर आधार दिया।”',
      testimonialAuthor: '— अनन्या डी., पुणे',
      faqItems: [
        {
          question: 'मैं परामर्श कैसे शुरू करूँ?',
          answer:
            'किसी भी व्हाट्सएप बटन पर क्लिक करें, पहले से तैयार संदेश भेजें और बिना जटिल कैलेंडर के सीधे समय तय करें।',
        },
        {
          question: 'क्या सत्र हिंदी और अंग्रेज़ी दोनों में उपलब्ध हैं?',
          answer:
            'हाँ। प्रत्येक परामर्श, कुंडली समीक्षा और फ़ॉलो-अप आपकी सुविधा के अनुसार हिंदी या अंग्रेज़ी में किया जाता है।',
        },
        {
          question: 'भुगतान कैसे किया जाता है?',
          answer:
            'व्हाट्सएप पर समय निश्चित होने के बाद आप UPI, Google Pay, PhonePe, Paytm या Razorpay से सुरक्षित भुगतान कर सकते हैं।',
        },
      ],
      footerTagline: 'वशीकरण — प्राचीन आध्यात्मिक ज्ञान, आधुनिक मार्गदर्शन',
    },
    servicesPage: {
      kicker: 'ऑनलाइन आध्यात्मिक परामर्श एवं ज्योतिष',
      title: 'हमारी आध्यात्मिक सेवाएँ',
      subtitle:
        'हिंदी और अंग्रेज़ी में आठ सुव्यवस्थित परामर्श क्षेत्र—स्पष्ट अवधि, पारदर्शी शुल्क और सीधी व्हाट्सएप पूछताछ के साथ।',
      promiseHeading: 'नैतिक अभ्यास प्रतिज्ञा',
      promiseBody:
        'हम चिंतनशील आध्यात्मिक और पारंपरिक मार्गदर्शन प्रदान करते हैं। हम कभी भी निश्चित परिणामों का वादा नहीं करते और न ही किसी अन्य व्यक्ति के विचारों या निर्णयों पर नियंत्रण का दावा करते हैं।',
      filters: [
        { id: 'all', label: 'सभी सेवाएँ (8)' },
        { id: 'astrology', label: 'ज्योतिष और कुंडली' },
        { id: 'relationships', label: 'रिश्ते और परिवार' },
        { id: 'practices', label: 'मंत्र, पूजा और व्यक्तिगत' },
      ] as const,
      paymentsNote: 'UPI, GPay, PhonePe, Paytm और Razorpay द्वारा भुगतान',
      packageDescription:
        'आपके निरंतर आध्यात्मिक अभ्यास को सहयोग देने हेतु एक विस्तृत मुख्य परामर्श और एक समर्पित फ़ॉलो-अप सत्र शामिल है।',
      packageHighlights: [
        '1 विस्तृत परामर्श सत्र',
        '1 फ़ॉलो-अप सत्र',
        'हिंदी या अंग्रेज़ी सहायता',
      ],
      quickLinks: 'त्वरित लिंक',
      contact: 'संपर्क',
      copyright: '© 2026 वशीकरण। सर्वाधिकार सुरक्षित।',
    },
    signIn: {
      backToHome: 'वशीकरण पर वापस जाएँ',
      title: 'पुनः स्वागत है',
      subtitle: 'अपने कुंडली नोट्स और पिछले परामर्श देखने के लिए अपने मोबाइल नंबर से साइन इन करें।',
      mobileLabel: 'मोबाइल नंबर (भारत)',
      phoneError: 'कृपया एक मान्य 10-अंकीय भारतीय मोबाइल नंबर दर्ज करें।',
      sendOtp: 'ओटीपी कोड भेजें',
      codeSentTo: 'कोड भेजा गया:',
      changePhone: 'बदलें',
      otpLabel: '6-अंकीय ओटीपी कोड',
      resendCode: 'कोड पुनः भेजें',
      otpError: 'अपने मोबाइल नंबर पर भेजा गया 6-अंकीय कोड दर्ज करें।',
      otpResent: 'एक नया ओटीपी कोड भेज दिया गया है।',
      verifyButton: 'सत्यापित करें और साइन इन करें',
      signedInTitle: 'आप साइन इन हो चुके हैं',
      signedInSubtitle: 'आपके कुंडली नोट्स और पिछले परामर्श तैयार हैं।',
      goHome: 'मुख्य पृष्ठ पर जाएँ',
      browseConsultations: 'परामर्श सेवाएँ देखें',
      orContinue: 'या इसके साथ जारी रखें',
      helpWhatsapp: 'व्हाट्सएप सहायता (+91 89183 64117)',
      newUserPrompt: 'वशीकरण पर नए हैं?',
      exploreLink: 'परामर्श सेवाएँ देखें',
      footerCopyright: '© 2026 वशीकरण • प्राचीन आध्यात्मिक ज्ञान, आधुनिक मार्गदर्शन।',
      shortDisclaimer:
        'अस्वीकरण: हमारी सेवाएँ व्यक्तिगत चिंतन और शैक्षिक उद्देश्यों के लिए आध्यात्मिक मार्गदर्शन, पारंपरिक अभ्यास और ज्योतिष संबंधी परामर्श प्रदान करती हैं। परिणामों की गारंटी नहीं है।',
      sanctuaryHeading: 'आपके कुंडली एवं सत्र नोट्स',
      sanctuaryEmpty: 'अभी कोई व्यक्तिगत नोट नहीं है। नीचे अपना जन्म विवरण या प्रश्न सहेजें।',
      addNotePlaceholder: 'अगले सत्र के लिए कोई चिंतन, जन्म समय या प्रश्न लिखें...',
      saveNote: 'नोट सहेजें',
      signOut: 'साइन आउट',
    },
    common: {
      clickBelowChat: 'चैट करने के लिए नीचे दिए लिंक पर क्लिक करें',
      chatOnWhatsapp: 'व्हाट्सएप पर चैट करें',
      enquireOnWhatsapp: 'व्हाट्सएप पर पूछें',
      disclaimer:
        'अस्वीकरण: हमारी सेवाएँ व्यक्तिगत चिंतन और शैक्षिक उद्देश्यों के लिए आध्यात्मिक मार्गदर्शन, पारंपरिक अभ्यास और ज्योतिष संबंधी परामर्श प्रदान करती हैं। परिणामों की गारंटी नहीं है। हम किसी अन्य व्यक्ति के विचारों, भावनाओं या निर्णयों को नियंत्रित करने का दावा नहीं करते, और न ही यह पेशेवर चिकित्सा, कानूनी या मनोवैज्ञानिक सलाह का स्थान लेता है।',
    },
  },
} as const;
