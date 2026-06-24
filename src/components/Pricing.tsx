import { useState } from "react";
import { Check, Info, TrendingDown, HelpCircle, Flame, Calendar, Briefcase, Zap, ArrowRight } from "lucide-react";

export default function Pricing() {
  // Toggle between Subscriptions and One-Time Projects
  const [pricingMode, setPricingMode] = useState<"subscriptions" | "projects">("subscriptions");

  // Project estimator state
  const [projectType, setProjectType] = useState<"landing" | "website" | "webapp" | "fintech">("webapp");
  const [includeAutomation, setIncludeAutomation] = useState(true);
  const [includeAdmin, setIncludeAdmin] = useState(true);

  // Simple formula to show clear price calculations
  const calculateEstimate = () => {
    let price = 0;
    let deliveryDays = 10;

    switch (projectType) {
      case "landing":
        price = 450000;
        deliveryDays = 7;
        break;
      case "website":
        price = 680000;
        deliveryDays = 12;
        break;
      case "webapp":
        price = 1650000;
        deliveryDays = 25;
        break;
      case "fintech":
        price = 3100000;
        deliveryDays = 45;
        break;
    }

    if (includeAutomation) {
      price += 250000;
      deliveryDays += 3;
    }

    if (includeAdmin) {
      price += 400000;
      deliveryDays += 5;
    }

    const typicalAgencyPrice = price * 2.7;

    return {
      cstack: price.toLocaleString("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }),
      agency: typicalAgencyPrice.toLocaleString("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }),
      savings: (typicalAgencyPrice - price).toLocaleString("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }),
      days: deliveryDays
    };
  };

  const currentEstimate = calculateEstimate();

  const subscriptionPlans = [
    {
      id: "sub-starter",
      name: "Starter Support",
      price: "₦85,000",
      period: "month",
      idealFor: "Best for growing businesses wanting simple web maintenance, backups, and minor ongoing tweaks.",
      features: [
        "10 hours of active developer tasks",
        "Weekly backups & security checks",
        "Minor content & image changes",
        "Server & hosting configuration help",
        "WhatsApp active support (24hr response)"
      ]
    },
    {
      id: "sub-growth",
      name: "Professional Growth",
      price: "₦290,000",
      period: "month",
      isPopular: true,
      idealFor: "Ideal for active brands requiring continuous feature rollout, automated tools, and swift updates.",
      features: [
        "40 hours of active developer building",
        "Dedicated frontend/backend enhancements",
        "WhatsApp & payment gateway API adjustments",
        "Performance optimization reports",
        "Priority live call support (4hr response)"
      ]
    },
    {
      id: "sub-team",
      name: "Dedicated Agile Team",
      price: "₦850,000",
      period: "month",
      idealFor: "Best for high-volume startups and fintech apps needing an active, reliable engineering team daily.",
      features: [
        "120 hours of premium software engineering",
        "Dedicated Full-Stack developer support",
        "QA (quality testing) & database tuning",
        "Weekly features production release cycle",
        "Direct Slack channel support (Instant response)"
      ]
    }
  ];

  const projectPlans = [
    {
      id: "proj-startup",
      name: "Startup Core",
      price: "₦550,000",
      typicalAgencyRate: "₦1,500,000",
      savingPercent: "63%",
      idealFor: "Perfect for early MVPs, business websites, and standard automation triggers.",
      delivery: "10-14 Days",
      features: [
        "Custom UI design & modern mobile layout",
        "Monnify/Paystack payments gateway setup",
        "Basic business automation (WhatsApp alerts)",
        "Fully optimized high-speed performance",
        "30 days of free post-launch support"
      ]
    },
    {
      id: "proj-growth",
      name: "Fintech & Web Scale",
      price: "₦1,650,000",
      typicalAgencyRate: "₦4,500,000",
      savingPercent: "63%",
      isPopular: true,
      idealFor: "Perfect for fully functional ledger systems, complex dashboards, and SaaS applications.",
      delivery: "21-30 Days",
      features: [
        "Everything in Startup Core included",
        "Secure wallet ledger & transaction pipeline",
        "Fully custom multi-user admin dashboard",
        "Optimized PWA for low network coverage speeds",
        "90 days of robust technical maintenance"
      ]
    },
    {
      id: "proj-enterprise",
      name: "Enterprise Automation",
      price: "₦3,800,000",
      typicalAgencyRate: "₦10,000,000+",
      savingPercent: "62%",
      idealFor: "For high-intensity corporate systems requiring deep AI tools, custom bots, or ERP modules.",
      delivery: "Custom Schedule",
      features: [
        "Everything in Fintech & Web Scale",
        "Deep AI tool integrations (e.g. Gemini bots)",
        "Ultra-secure database layout (audit ready)",
        "Multi-system syncing (ERP & CRM networks)",
        "1-Year dedicated premium SLA guarantee"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-20 px-4 md:px-8 bg-black text-white relative">
      
      {/* Soft Ambient Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-[#DEDBC8]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header section written in simple, human terms */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-950 rounded-full border border-neutral-900">
            <TrendingDown className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[10px] font-mono text-gray-400 tracking-wider uppercase">Direct-to-Developer Costs</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold text-[#E1E0CC] tracking-tight">
            Clear & <span className="font-serif italic font-normal text-[#DEDBC8]">Simple Pricing</span>
          </h2>
          
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            No complicated metrics. Choose an ongoing monthly developer subscription for continuous updates, or a flat-rate one-time project cost. Clear, honest prices with absolute transparency.
          </p>

          {/* Pricing Model Switcher */}
          <div className="pt-6 flex justify-center">
            <div className="bg-neutral-950 p-1.5 rounded-2xl border border-neutral-900/80 inline-flex gap-2">
              <button
                onClick={() => setPricingMode("subscriptions")}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  pricingMode === "subscriptions"
                    ? "bg-[#DEDBC8] text-black shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Calendar className="w-4 h-4" />
                Monthly Subscriptions
              </button>
              <button
                onClick={() => setPricingMode("projects")}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  pricingMode === "projects"
                    ? "bg-[#DEDBC8] text-black shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Briefcase className="w-4 h-4" />
                One-Time Projects
              </button>
            </div>
          </div>
        </div>

        {/* ================= CONDITIONALLY RENDER SUBSCRIPTIONS OR PROJECTS ================= */}
        {pricingMode === "subscriptions" ? (
          /* SUBSCRIPTION PLANS */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            {subscriptionPlans.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-2xl bg-[#101010] border p-6 md:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                  plan.isPopular 
                    ? "border-[#DEDBC8] shadow-lg shadow-[#DEDBC8]/5" 
                    : "border-neutral-900/80 hover:border-neutral-800"
                }`}
              >
                {/* Popular Pill badge */}
                {plan.isPopular && (
                  <div className="absolute top-4 right-4 bg-[#DEDBC8] text-black font-sans font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Flame className="w-3 h-3 text-red-700" fill="currentColor" />
                    Recommended Choice
                  </div>
                )}

                {/* Plan Header */}
                <div className="space-y-3">
                  <h4 className="text-base font-mono text-[#DEDBC8] uppercase tracking-wider">{plan.name}</h4>
                  <p className="text-xs text-gray-500 min-h-[40px] leading-relaxed">{plan.idealFor}</p>
                  
                  {/* Subscription Price Tag */}
                  <div className="pt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white tracking-tight">{plan.price}</span>
                    <span className="text-xs text-gray-500">/{plan.period}</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-neutral-900/60 pt-4 space-y-3">
                  <span className="text-[10px] font-mono text-[#DEDBC8] uppercase tracking-widest block">What is included:</span>
                  <div className="space-y-2.5">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-gray-400">
                        <Check className="w-4 h-4 text-[#DEDBC8] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action button */}
                <button
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`w-full py-3.5 rounded-xl text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                    plan.isPopular
                      ? "bg-[#DEDBC8] hover:bg-[#E1E0CC] text-black"
                      : "bg-neutral-900 hover:bg-neutral-800 text-[#E1E0CC] border border-neutral-800"
                  }`}
                >
                  Start Subscription Flow
                </button>
              </div>
            ))}
          </div>
        ) : (
          /* ONE-TIME FLAT PROJECT PLANS */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            {projectPlans.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-2xl bg-[#101010] border p-6 md:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                  plan.isPopular 
                    ? "border-[#DEDBC8] shadow-lg shadow-[#DEDBC8]/5" 
                    : "border-neutral-900/80 hover:border-neutral-800"
                }`}
              >
                {/* Popular Pill badge */}
                {plan.isPopular && (
                  <div className="absolute top-4 right-4 bg-[#DEDBC8] text-black font-sans font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Flame className="w-3 h-3 text-red-700" fill="currentColor" />
                    Best Value
                  </div>
                )}

                {/* Plan Header */}
                <div className="space-y-3">
                  <h4 className="text-base font-mono text-[#DEDBC8] uppercase tracking-wider">{plan.name}</h4>
                  <p className="text-xs text-gray-500 min-h-[40px] leading-relaxed">{plan.idealFor}</p>
                  
                  {/* Project Rate tags */}
                  <div className="pt-4 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 line-through">
                      <span>Typical Agency: {plan.typicalAgencyRate}</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold text-white tracking-tight">{plan.price}</span>
                      <span className="text-xs text-emerald-500 font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/30">
                        Save {plan.savingPercent}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Duration banner */}
                <div className="py-2.5 border-y border-neutral-900/60 flex justify-between items-center text-xs font-mono text-gray-400">
                  <span>Estimated Delivery:</span>
                  <span className="text-[#DEDBC8] font-bold">{plan.delivery}</span>
                </div>

                {/* Deliverables list */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Core Deliverables:</span>
                  <div className="space-y-2.5">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-gray-400">
                        <Check className="w-4 h-4 text-[#DEDBC8] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action button */}
                <button
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`w-full py-3.5 rounded-xl text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                    plan.isPopular
                      ? "bg-[#DEDBC8] hover:bg-[#E1E0CC] text-black"
                      : "bg-neutral-900 hover:bg-neutral-800 text-[#E1E0CC] border border-neutral-800"
                  }`}
                >
                  Request Project Delivery
                </button>
              </div>
            ))}
          </div>
        )}

        {/* ================= EASY ESTIMATOR COMPONENT (Simplified) ================= */}
        <div className="bg-[#101010] rounded-3xl border border-neutral-900 p-6 md:p-10 lg:p-12 space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-[#DEDBC8]/5 blur-[80px] pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-900 pb-6">
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-[#DEDBC8] uppercase tracking-widest flex items-center gap-1.5">
                <Zap className="w-4 h-4" />
                Quick Estimate Calculator
              </span>
              <h3 className="text-xl sm:text-2xl font-sans font-bold text-[#E1E0CC]">
                Design Your Project Budget Instantly
              </h3>
            </div>
            <p className="text-gray-500 text-xs max-w-sm">
              Use this simple tool to select what you want and see how much Cstack will save you compared to typical developer agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left selector col */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Scope Selection */}
              <div className="space-y-3">
                <label className="block text-xs font-mono text-[#DEDBC8] uppercase tracking-wider">
                  1. What kind of project are you building?
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: "landing", label: "Single Brand Page", desc: "Optimized landing page" },
                    { id: "website", label: "Multi-page Website", desc: "For companies or portals" },
                    { id: "webapp", label: "SaaS Application", desc: "Custom tools & database" },
                    { id: "fintech", label: "Fintech Platform", desc: "With bulletproof wallets" },
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setProjectType(type.id as any)}
                      className={`text-left p-3.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                        projectType === type.id
                          ? "bg-neutral-900 border-[#DEDBC8] text-white shadow-md shadow-black"
                          : "bg-black/40 border-neutral-900 hover:border-neutral-800 text-gray-400"
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-bold block">{type.label}</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">{type.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Addons Checklist */}
              <div className="space-y-3">
                <label className="block text-xs font-mono text-[#DEDBC8] uppercase tracking-wider">
                  2. Do you need any of these features?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div 
                    onClick={() => setIncludeAutomation(!includeAutomation)}
                    className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      includeAutomation 
                        ? "bg-neutral-900/60 border-[#DEDBC8]/50 text-white" 
                        : "bg-black/30 border-neutral-900 text-gray-400"
                    }`}
                  >
                    <input 
                      type="checkbox" 
                      checked={includeAutomation} 
                      onChange={() => {}}
                      className="mt-1 h-3.5 w-3.5 accent-[#DEDBC8] pointer-events-none"
                    />
                    <div>
                      <h5 className="text-xs font-bold text-[#E1E0CC]">Automation Features</h5>
                      <p className="text-[10px] text-gray-500 mt-0.5">Auto-WhatsApp reports, notification triggers, system scripts.</p>
                    </div>
                  </div>

                  <div 
                    onClick={() => setIncludeAdmin(!includeAdmin)}
                    className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      includeAdmin 
                        ? "bg-neutral-900/60 border-[#DEDBC8]/50 text-white" 
                        : "bg-black/30 border-neutral-900 text-gray-400"
                    }`}
                  >
                    <input 
                      type="checkbox" 
                      checked={includeAdmin} 
                      onChange={() => {}}
                      className="mt-1 h-3.5 w-3.5 accent-[#DEDBC8] pointer-events-none"
                    />
                    <div>
                      <h5 className="text-xs font-bold text-[#E1E0CC]">Admin Dashboard</h5>
                      <p className="text-[10px] text-gray-500 mt-0.5">A secure backend panel for staff to manage data and logs.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right pricing report col */}
            <div className="lg:col-span-5 bg-black border border-neutral-900 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <div className="text-center pb-4 border-b border-neutral-900">
                  <span className="text-[10px] font-mono text-[#DEDBC8] uppercase tracking-widest block mb-1">Cstack Estimate</span>
                  <div className="text-4xl font-extrabold text-white tracking-tight mt-1">{currentEstimate.cstack}</div>
                  <span className="text-xs text-gray-500 block mt-1">Delivery time: ~{currentEstimate.days} days</span>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex justify-between items-center text-xs text-gray-400">
                    <span>Typical Agency Cost:</span>
                    <span className="font-mono text-gray-500 line-through">{currentEstimate.agency}</span>
                  </div>

                  <div className="flex justify-between items-center text-xs text-[#DEDBC8]">
                    <span>Cstack Cost:</span>
                    <span className="font-mono font-bold text-white">{currentEstimate.cstack}</span>
                  </div>

                  <div className="bg-[#DEDBC8]/5 border border-[#DEDBC8]/10 rounded-xl p-3 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 block uppercase">Net Savings</span>
                      <span className="text-xs font-extrabold text-[#DEDBC8] font-mono">{currentEstimate.savings}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-gray-500 block uppercase">Difference</span>
                      <span className="text-xs font-extrabold text-emerald-500 font-mono">~63% Cheaper</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full bg-[#DEDBC8] hover:bg-[#E1E0CC] text-black text-xs font-bold py-3.5 rounded-xl transition-all duration-300 text-center cursor-pointer flex items-center justify-center gap-2 group shadow-lg"
                >
                  Request This Package At This Price
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
                <p className="text-[10px] text-gray-500 text-center leading-relaxed">
                  Prices are transparent estimates. Exact features can be modified during your consultation.
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* Pricing FAQs with very friendly explanation terms */}
        <div className="bg-[#101010] rounded-2xl border border-neutral-900/80 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-[#E1E0CC] flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-[#DEDBC8]" />
              How is Cstack so affordable?
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Large development agencies have high executive offices and expensive corporate setups in other countries. We hire expert developers directly in Nigeria, cutting out expensive middle-men. You get the same world-class standard, but pay direct-to-developer costs.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-[#E1E0CC] flex items-center gap-1.5">
              <Info className="w-4 h-4 text-[#DEDBC8]" />
              Are there hidden charges or contract traps?
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              None at all! Our agreements are clear. For subscriptions, you can pause or cancel anytime you like. For flat-rate projects, you pay only what we agree on initially. We even give you 30 to 90 days of free ongoing support to check for any issues.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
