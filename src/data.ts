import { Project, Solution, PricingPlan } from "./types";

export const SOLUTIONS: Solution[] = [
  {
    id: "fintech",
    title: "Custom Web & Fintech Apps",
    subtitle: "Digital Wallets, Payment Gates, and Custom Portals",
    description: "We build secure web applications and payment systems. If you want to accept customer payments, run a digital wallet system, launch a credit platform, or build a custom portal in Nigeria, we code it from scratch with bank-grade security and super-fast speed.",
    benefits: [
      "Accept payments securely via Paystack, Monnify, or Flutterwave",
      "Automatic bank transfers and custom customer wallet ledgers",
      "Robust management dashboards for your staff to view transaction reports",
      "Smart security algorithms to block fraud and verify identities instantly"
    ],
    techStack: ["React", "NodeJS", "PostgreSQL", "Redis"]
  },
  {
    id: "automation",
    title: "Automated Business Tools",
    subtitle: "Save Hours, Stop Mistakes, and Automate Customer Chatbots",
    description: "We connect your spreadsheets, business websites, and chat channels together. Instead of doing boring repetitive tasks manually, we build automated digital robots that send invoices, sync inventory, and reply to customers instantly.",
    benefits: [
      "WhatsApp and Telegram customer support bots that answer clients 24/7",
      "Automatic PDF invoices and receipts sent to customers immediately they pay",
      "Instant SMS and Email alerts when critical events or sales occur",
      "Live inventory synchronization across all your spreadsheets and portals"
    ],
    techStack: ["Python", "Cloud Tasks", "Zapier APIs", "NodeJS"]
  },
  {
    id: "websites",
    title: "Ultra-Fast Websites",
    subtitle: "High-Speed Corporate Websites & Digital Brand Pages",
    description: "We design stunning business websites that load in under 1.5 seconds, even on slow 3G/4G networks in Nigeria. A slow website loses customers—our lightweight custom code keeps your brand looking premium and converting visitors fast.",
    benefits: [
      "Extremely fast page load times to save your clients' mobile data bundles",
      "Flawless display on mobile smartphones, tablets, and computers",
      "Tailored premium layouts with interactive, engaging animations",
      "Google Search Optimization (SEO) built directly into the layout code"
    ],
    techStack: ["React/Vite", "TailwindCSS", "Motion", "Framer"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "nairaflow",
    title: "NairaFlow Wallet",
    category: "Fintech Application",
    description: "A fast, lightweight agent banking and ledger platform with sub-second payment confirmation cycles, optimized for Nigerian merchants.",
    year: "2026",
    tags: ["Wallet System", "Fintech", "Monnify API", "Automation"],
    features: ["Instant Bank Transfers", "Merchant Ledger", "Low-bandwidth UI Mode", "Automated Receipts"],
    savings: "Saved ₦2.4M in development costs",
    imageColor: "from-amber-900/40 via-yellow-950/20 to-black",
    highlight: true,
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=800&q=80",
    projectUrl: "https://nairaflow.cstack.design"
  },
  {
    id: "aerosuite",
    title: "AeroSuite Logistics",
    category: "Web Application & CRM",
    description: "Automated package tracking, route calculation, and courier dispatcher console operating across 12 states with real-time updates.",
    year: "2025",
    tags: ["Logistics", "Web App", "Custom Map Integration", "SMS Gateways"],
    features: ["Live Tracking Hub", "Automated Invoicing", "Courier App Interface", "WhatsApp Status Alerts"],
    savings: "Built for 55% less than typical agency rate",
    imageColor: "from-neutral-800/60 via-zinc-900 to-black",
    highlight: false,
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    projectUrl: "https://aerosuite.cstack.design"
  },
  {
    id: "sabimarket",
    title: "SabiMarket B2B",
    category: "E-Commerce & Portal",
    description: "A high-performance marketplace enabling direct supply chains between wholesale grain distributors and retail stalls in Lagos markets.",
    year: "2026",
    tags: ["B2B Marketplace", "Payments", "Inventory Automation"],
    features: ["Bulk Order Logic", "Escrow Escorting", "Real-time Stock Checker", "Offline Data Sync"],
    savings: "Completed in 3 weeks (₦1.8M budget vs ₦4.5M market)",
    imageColor: "from-stone-800/40 via-neutral-900 to-black",
    highlight: true,
    imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
    projectUrl: "https://sabimarket.cstack.design"
  },
  {
    id: "zennahealth",
    title: "Zenna Health",
    category: "Interactive Platform",
    description: "Telemedicine platform designed for community doctors in remote areas. Fully responsive UI that works offline and syncs automatically when signal is restored.",
    year: "2025",
    tags: ["HealthTech", "Web App", "PWA", "Offline-first"],
    features: ["Encrypted Video consultations", "Prescription dispatch", "Offline patient charts", "SMS-fallback portal"],
    savings: "Saved ₦3.5M compared to international contractors",
    imageColor: "from-emerald-950/30 via-zinc-900 to-black",
    highlight: false,
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    projectUrl: "https://zenna.cstack.design"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "startup",
    name: "Startup Core",
    typicalMarketRate: "₦1,500,000",
    cstackRate: "₦550,000",
    savingPercent: "63%",
    idealFor: "Perfect for early MVPs, custom business websites, and standard automation triggers.",
    delivery: "10-14 Days",
    features: [
      "Custom UI Design & Architecture",
      "Mobile-First performance optimization",
      "Basic business automation (WhatsApp/SMS triggers)",
      "Integration with Monnify/Paystack APIs",
      "30-day technical support",
      "Secure hosting & domain setup support"
    ]
  },
  {
    id: "growth",
    name: "Fintech & Web Scale",
    typicalMarketRate: "₦4,500,000",
    cstackRate: "₦1,650,000",
    savingPercent: "63%",
    idealFor: "Ideal for fully-functional fintech applications, custom SaaS, and advanced databases.",
    delivery: "21-30 Days",
    features: [
      "Everything in Startup Core",
      "Bank-grade security & audit-ready database layout",
      "Advanced custom wallet or ledger modules",
      "Automated web-hooks & automated payouts",
      "Optimized PWA for low network coverage speeds",
      "Interactive analytics & custom admin console",
      "90-day maintenance & support"
    ],
    isPopular: true
  },
  {
    id: "enterprise",
    name: "Enterprise Automation",
    typicalMarketRate: "₦10,000,000+",
    cstackRate: "₦3,800,000",
    savingPercent: "62%",
    idealFor: "For high-volume business systems requiring deep custom AI bots, complex ERP modules or high-end portals.",
    delivery: "Custom schedule",
    features: [
      "Everything in Growth Stack",
      "Deep custom AI integrations (Gemini, voice-bots)",
      "High-concurrency systems (10k+ active users)",
      "Multi-system synchronization (ERP, CRM, Legacy apps)",
      "Automated load testing & penetration reports",
      "Dedicated developer liaison",
      "1-year premium SLA guarantee"
    ]
  }
];
