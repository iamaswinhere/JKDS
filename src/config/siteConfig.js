export const SITE_CONFIG = {
  brandName: 'JK Digital Solutions',
  shortName: 'JKDS',
  domain: 'https://www.jkdigitalsolution.com',
  email: 'hello@jkdigitalsolution.com',
  whatsappNumber: '918921809791',
  phoneDisplay: '+91 8921809791',
  phoneHref: 'tel:+918921809791',
  location: {
    city: 'Alathur',
    district: 'Palakkad',
    state: 'Kerala',
    country: 'India',
    label: 'Alathur, Palakkad, Kerala',
    serviceAreaShort: 'Palakkad • Coimbatore • GCC',
    serviceAreas: [
      'Alathur',
      'Palakkad',
      'Thrissur',
      'Kochi',
      'Coimbatore',
      'Kerala',
      'Tamil Nadu',
      'India',
      'GCC',
    ],
  },
  socialLinks: {
    instagram: 'https://www.instagram.com/digitalsolution.jk/',
    facebook: 'https://www.facebook.com/share/14iUykxWBQx/?mibextid=wwXIfr',
    founderSite: 'https://aswinraj.co.in',
  },
  defaultWhatsAppMessage:
    'Hi JK Digital Solutions, I want to discuss a website/digital growth project for my business.',
};

export function buildWhatsAppUrl(message = SITE_CONFIG.defaultWhatsAppMessage) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const ESTIMATOR_SERVICES = [
  {
    id: 'business-website',
    label: 'Business / Corporate Website',
    description: 'High-speed responsive website built to convert visitors into inquiries',
    icon: 'Globe',
  },
  {
    id: 'ecommerce-shopify',
    label: 'E-Commerce / Shopify Store',
    description: 'High-converting online store with Razorpay, UPI & WhatsApp checkout',
    icon: 'ShoppingBag',
  },
  {
    id: 'custom-webapp-saas',
    label: 'Custom Web App / SaaS (MERN / AI)',
    description: 'Full-stack React, Next.js, Node.js & AI workflow applications',
    icon: 'Cpu',
  },
  {
    id: 'local-seo',
    label: 'Local SEO & Google Ranking',
    description: 'Rank #1 in Palakkad, Kochi, Coimbatore & Kerala search results',
    icon: 'Search',
  },
  {
    id: 'ai-video-social',
    label: 'AI Video Ads & Social Media',
    description: 'Scroll-stopping AI video creatives, Meta/Google ads & lead funnels',
    icon: 'Sparkles',
  },
];

export const ESTIMATOR_TIMELINES = [
  { id: 'urgent', label: 'Urgent: Within 2 Weeks', sublabel: 'Fast-track sprint delivery' },
  { id: 'one-month', label: '1 Month', sublabel: 'Standard custom build timeline' },
  { id: 'flexible', label: 'Flexible / Exploring', sublabel: 'Planning & budget discovery' },
];

export const SERVICES_CATALOG = [
  {
    id: 'web-development',
    title: 'Custom Website & Web App Development',
    shortTitle: 'Web Development',
    description:
      'As a performance-focused web development agency in Palakkad & Kerala, we engineer sub-second React, Next.js, and MERN websites built to capture mobile leads.',
    highlights: ['< 0.8s Mobile Load Speed', 'WhatsApp & CRM Lead Funnels', 'SEO-First Semantic Architecture'],
    estimatorServiceId: 'business-website',
    icon: 'Monitor',
    accent: '#06B6D4',
  },
  {
    id: 'shopify-ecommerce',
    title: 'Shopify & E-Commerce Stores',
    shortTitle: 'Shopify & E-Commerce',
    description:
      'Custom website & Shopify developers in Coimbatore and Kerala crafting conversion-optimized storefronts with Razorpay, UPI, and automated catalog flows.',
    highlights: ['Mobile-First Product Pages', 'Razorpay / UPI Checkout', 'Abandoned Cart Recovery'],
    estimatorServiceId: 'ecommerce-shopify',
    icon: 'ShoppingBag',
    accent: '#3B82F6',
  },
  {
    id: 'local-seo',
    title: 'Local SEO & Google Ranking',
    shortTitle: 'Local SEO',
    description:
      'Data-backed digital marketing & SEO services in Kerala designed to rank your business on Google Maps and capture high-intent commercial searches across Palakkad, Thrissur, Kochi, and Coimbatore.',
    highlights: ['Google Business Profile Optimization', 'Technical SEO & JSON-LD Schema', 'Commercial Keyword Targeting'],
    estimatorServiceId: 'local-seo',
    icon: 'Search',
    accent: '#10B981',
  },
  {
    id: 'custom-saas',
    title: 'Full-Stack SaaS & Custom Software',
    shortTitle: 'Custom Software',
    description:
      'Tailored MERN stack platforms, internal business dashboards, booking portals, and automated billing systems like GymOS engineered for reliability.',
    highlights: ['React, Node.js & MongoDB', 'Role-Based Dashboards', 'Cloud Sync & Payment APIs'],
    estimatorServiceId: 'custom-webapp-saas',
    icon: 'Code2',
    accent: '#8B5CF6',
  },
  {
    id: 'ai-ads-content',
    title: 'AI Video Ads & Performance Marketing',
    shortTitle: 'AI Ads & Social',
    description:
      'High-ROI Meta Ads, Google Search campaigns, and AI-powered promotional video creatives built to generate predictable daily WhatsApp inquiries.',
    highlights: ['AI Commercial Reels & Ads', 'Meta & Google Ads Management', 'Conversion Tracking & Reporting'],
    estimatorServiceId: 'ai-video-social',
    icon: 'Sparkles',
    accent: '#F59E0B',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile App Development & Maintenance',
    shortTitle: 'Mobile Apps',
    description:
      'Cross-platform iOS and Android apps plus ongoing security monitoring, speed optimization, and dedicated technical support for growing brands.',
    highlights: ['iOS & Android Cross-Platform', 'Proactive Speed & Security Care', 'Direct Developer Support'],
    estimatorServiceId: 'custom-webapp-saas',
    icon: 'Smartphone',
    accent: '#EC4899',
  },
];

export const CASE_STUDIES = [
  {
    id: 1,
    slug: 'plystory-interiors',
    name: 'PLYSTORY Interiors',
    title: 'PLYSTORY Interiors — Luxury Jewellery Showroom Design & Turnkey Execution',
    category: 'Web Development',
    featured: true,
    image: '/plystoryinteriorshero.jpg',
    problem:
      'High-ticket jewellery showroom clients needed a trustworthy digital showcase to evaluate turnkey architectural capability before booking consultations—previously relying only on static PDFs and word-of-mouth.',
    solution:
      'Engineered a dark-luxury 7-page React & Vite web platform with a filterable showroom portfolio, interactive full-screen lightbox, technical SEO metadata, and direct WhatsApp consultation funnels.',
    result:
      'Established a premium digital showroom presence with sub-second mobile load speed and frictionless direct showroom inquiries from jewellery brands across India.',
    outcomeBadges: [
      'Sub-second mobile load speed',
      'Direct WhatsApp showroom inquiry funnel',
      '7-page SEO-ready architecture',
    ],
    techStack: ['React', 'Tailwind CSS', 'Vite', 'Vercel'],
    liveUrl: 'https://plystoryinteriors.in',
    isInternalRoute: false,
  },
  {
    id: 2,
    slug: 'flytowin',
    name: 'FlyToWin',
    title: 'FlyToWin — Global Recruitment & Employment Platform',
    category: 'Web Development',
    featured: true,
    image: '/flytowin.jpg',
    problem:
      'Candidates and international employers across the GCC and Europe struggled to navigate fragmented job listings and verify recruitment credibility on slow mobile networks.',
    solution:
      'Built a fast, mobile-first recruitment portal featuring structured multi-sector job discovery, regional network highlights, and instant WhatsApp & form lead capture.',
    result:
      'Streamlined international candidate applications and employer inquiries with clear multi-region positioning and faster mobile conversion flow.',
    outcomeBadges: [
      'Multi-region GCC & Europe funnel',
      '100% mobile-first candidate UX',
      'Instant WhatsApp lead capture',
    ],
    techStack: ['React', 'Tailwind CSS', 'SEO', 'Vercel'],
    liveUrl: 'https://www.flytowin.world/',
    isInternalRoute: false,
  },
  {
    id: 3,
    slug: 'gymos',
    name: 'GymOS',
    title: 'GymOS — Fitness Management SaaS Platform',
    category: 'SaaS & Software',
    featured: true,
    image: '/gymos.jpg',
    problem:
      'Gym owners across Kerala lost recurring revenue every month due to manual attendance registers, missed renewal reminders, and unorganized fee tracking.',
    solution:
      'Architected a full-stack cloud SaaS platform with automated member check-ins, recurring Razorpay/UPI billing workflows, access control readiness, and live revenue analytics.',
    result:
      'Eliminated manual spreadsheet overhead and gave fitness owners automated member lifecycle tracking, timely renewal alerts, and real-time cashflow visibility.',
    outcomeBadges: [
      'Automated member & payment management',
      'Real-time MRR & retention analytics',
      'Multi-branch cloud sync',
    ],
    techStack: ['React', 'Node.js', 'MongoDB', 'Razorpay'],
    liveUrl: '/product',
    isInternalRoute: true,
  },
];

export const PRICING_TIERS = [
  {
    id: 'starter-launch',
    name: 'Starter Business Launch',
    badge: 'Best for Local Businesses',
    priceNote: 'Transparent Starting Package',
    startingPrice: '₹12,000',
    priceSuffix: 'onwards',
    description:
      'Everything a local service business needs to look credible, load fast on mobile, and start capturing WhatsApp & Google leads.',
    features: [
      'High-speed 5-page responsive business website',
      'Direct WhatsApp lead & quote integration',
      'Basic on-page SEO & clean URL structure',
      'Google Business Profile setup & local optimization',
      'SSL security, mobile optimization & launch support',
    ],
    recommendedServices: ['business-website', 'local-seo'],
    popular: false,
    ctaLabel: 'Request Custom Quote',
  },
  {
    id: 'growth-ecommerce',
    name: 'Growth E-Commerce / Custom Web',
    badge: 'Most Popular',
    priceNote: 'Built for High-Intent Lead & Sales Conversion',
    startingPrice: '₹28,000',
    priceSuffix: 'onwards',
    description:
      'Custom React/Next.js web platform or high-converting Shopify store engineered for sub-second speed, technical SEO, and measurable ROI.',
    features: [
      'Custom React / Next.js site or Shopify store',
      'Interactive multi-step lead estimator & quote forms',
      'Technical SEO, XML Sitemap & JSON-LD Schema markup',
      'Speed optimization (< 1s mobile load time)',
      'GA4, Search Console & Meta Pixel analytics setup',
    ],
    recommendedServices: ['ecommerce-shopify', 'local-seo'],
    popular: true,
    ctaLabel: 'Request Custom Quote',
  },
  {
    id: 'fullstack-ai-partner',
    name: 'Full-Stack App & AI Growth Partner',
    badge: 'Scale & Automate',
    priceNote: 'Custom Software or Monthly Growth Retainer',
    startingPrice: 'Custom',
    priceSuffix: 'project / monthly',
    description:
      'Dedicated engineering and performance marketing partner for custom MERN/SaaS applications, ongoing SEO, paid ads, and AI video creatives.',
    features: [
      'Custom MERN / SaaS web app & API integrations',
      'Ongoing monthly Local & Regional SEO campaigns',
      'Google Search & Meta Ads funnel management',
      'AI video ad creatives & conversion landing pages',
      'Priority developer support & monthly ROI reviews',
    ],
    recommendedServices: ['custom-webapp-saas', 'ai-video-social'],
    popular: false,
    ctaLabel: 'Request Custom Quote',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How long does it take to build and launch a business website or Shopify store?',
    answer:
      'A Starter 5-page business website typically launches within 7 to 14 days once content is finalized. Custom React/Next.js websites and Shopify e-commerce stores take 2 to 4 weeks, while custom MERN/SaaS web applications are scoped in clear 2-week sprint milestones.',
  },
  {
    question: 'How much does a website or digital marketing package cost in Kerala?',
    answer:
      'Our Starter Business Launch package starts at ₹12,000, and Growth E-Commerce / Custom Web builds start at ₹28,000 depending on page count, payment gateways, and integrations. Every project starts with a free audit and a fixed, transparent quote with zero hidden charges.',
  },
  {
    question: 'Why does mobile load speed matter so much for my business website?',
    answer:
      'Over 80% of local buyers in Kerala, Coimbatore, and the GCC browse on mobile data. Slow WordPress templates lose more than half of visitors before the page even renders. We build lightweight, modern React/Next.js and optimized Shopify storefronts targeting sub-second load speeds so more ad clicks turn into WhatsApp inquiries.',
  },
  {
    question: 'Can you help my business rank on Google in Palakkad, Thrissur, Kochi, and Coimbatore?',
    answer:
      'Yes. Every website we build includes technical SEO foundations—semantic HTML, unique meta tags, XML sitemaps, canonical URLs, and LocalBusiness/FAQ JSON-LD schema—paired with Google Business Profile optimization and commercial keyword targeting across Kerala and Tamil Nadu.',
  },
  {
    question: 'Do you provide post-launch support, updates, and maintenance?',
    answer:
      'Absolutely. All websites include post-launch bug support and onboarding, plus optional monthly maintenance plans covering speed checks, security updates, content edits, SEO monitoring, and new landing pages as your business grows.',
  },
];

export const ROUTE_META = {
  '/': {
    title:
      'JK Digital Solutions | Web Development Agency in Palakkad, Kerala & Coimbatore',
    description:
      'JK Digital Solutions builds fast, lead-generating MERN/Next.js websites, Shopify stores, local SEO funnels, and AI video ads for businesses across Palakkad, Thrissur, Kochi, Coimbatore, India & the GCC.',
    canonical: `${SITE_CONFIG.domain}/`,
  },
  '/services': {
    title:
      'Web Development, Shopify & Local SEO Services in Kerala & Coimbatore | JK Digital Solutions',
    description:
      'Custom website development, Shopify e-commerce, MERN/SaaS web apps, local SEO, and AI video ad services for businesses in Palakkad, Thrissur, Kochi, Coimbatore & GCC.',
    canonical: `${SITE_CONFIG.domain}/services`,
  },
  '/portfolio': {
    title:
      'Case Studies & Portfolio | Web Apps, SaaS & Showroom Sites — JK Digital Solutions',
    description:
      'See real business results from PLYSTORY Interiors, FlyToWin, and GymOS—engineered by JK Digital Solutions for sub-second speed and daily WhatsApp inquiries.',
    canonical: `${SITE_CONFIG.domain}/portfolio`,
  },
  '/pricing': {
    title:
      'Website Design, Shopify & SEO Pricing Packages Kerala | JK Digital Solutions',
    description:
      'Transparent starting packages for high-converting business websites, Shopify stores, custom MERN web apps, and monthly SEO & AI growth partnerships in Kerala and Coimbatore.',
    canonical: `${SITE_CONFIG.domain}/pricing`,
  },
  '/contact': {
    title:
      'Free 5-Minute Website Audit & Project Estimate | JK Digital Solutions',
    description:
      'Get a free website speed & SEO audit or instant project estimate from JK Digital Solutions in Alathur, Palakkad. Connect via WhatsApp or email hello@jkdigitalsolution.com.',
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
  '/blog': {
    title:
      'Digital Marketing, SEO & Web Development Blog | JK Digital Solutions Kerala',
    description:
      'Practical English & Malayalam guides on web design, local SEO, Instagram growth, and AI content for businesses across Palakkad, Kerala, and the GCC.',
    canonical: `${SITE_CONFIG.domain}/blog`,
  },
  '/product': {
    title:
      'GymOS — Cloud Gym Management SaaS Software | JK Digital Solutions',
    description:
      'Explore GymOS by JK Digital Solutions: automated member tracking, recurring Razorpay/UPI billing, access control, and real-time revenue analytics for modern gyms.',
    canonical: `${SITE_CONFIG.domain}/product`,
  },
};
