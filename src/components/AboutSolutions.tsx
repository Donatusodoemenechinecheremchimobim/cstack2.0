import { useState } from "react";
import { motion } from "motion/react";
import { SOLUTIONS } from "../data";
import { 
  ArrowRight, Code, Cpu, Smartphone, Sparkles, CheckCircle2, 
  Atom, Server, Database, Layers, MessageSquare, Zap, Cloud, Shield 
} from "lucide-react";

const TECH_STACK = [
  { 
    name: "React / Vite", 
    category: "Frontend", 
    description: "Lightning-fast, highly interactive user interfaces for web apps.", 
    icon: Atom, 
    color: "text-[#DEDBC8]" 
  },
  { 
    name: "Node.js / Express", 
    category: "Backend Services", 
    description: "Robust and secure API servers supporting heavy concurrent traffic.", 
    icon: Server, 
    color: "text-amber-500" 
  },
  { 
    name: "PostgreSQL", 
    category: "Database", 
    description: "Relational ledgers with bulletproof safety and transaction logs.", 
    icon: Database, 
    color: "text-emerald-500" 
  },
  { 
    name: "Python Automation", 
    category: "Intelligence", 
    description: "Automated scraping, text processors, and scheduling engines.", 
    icon: Cpu, 
    color: "text-blue-500" 
  },
  { 
    name: "Tailwind CSS", 
    category: "Design System", 
    description: "Lightweight, beautiful, responsive custom mobile styling.", 
    icon: Layers, 
    color: "text-sky-500" 
  },
  { 
    name: "WhatsApp APIs", 
    category: "Automation", 
    description: "Automated instant transactional messages and responsive bots.", 
    icon: MessageSquare, 
    color: "text-green-500" 
  },
  { 
    name: "Redis", 
    category: "Performance", 
    description: "In-memory caching for ultra-fast session speed and ledger balance verification.", 
    icon: Zap, 
    color: "text-red-500" 
  },
  { 
    name: "Cloud Integration", 
    category: "Infrastructure", 
    description: "Managed services, persistent queues, and secure server hosting.", 
    icon: Cloud, 
    color: "text-[#DEDBC8]" 
  }
];

export default function AboutSolutions() {
  const [activeSolution, setActiveSolution] = useState<string>("fintech");

  // Map icon names to Lucide icons
  const getIcon = (id: string) => {
    switch (id) {
      case "fintech":
        return <Cpu className="w-6 h-6 text-[#DEDBC8]" />;
      case "automation":
        return <Code className="w-6 h-6 text-[#DEDBC8]" />;
      case "websites":
        return <Smartphone className="w-6 h-6 text-[#DEDBC8]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#DEDBC8]" />;
    }
  };

  return (
    <section id="solutions" className="py-20 px-4 md:px-8 bg-black text-white">
      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* ================= ABOUT SECTION ================= */}
        {/* About card with #101010 background */}
        <div id="about" className="relative rounded-3xl bg-[#101010] p-8 md:p-12 lg:p-16 border border-neutral-900 overflow-hidden shadow-2xl">
          
          {/* Decorative background light */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-amber-950/10 blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left side: Intro Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black border border-neutral-900 text-xs text-[#DEDBC8] font-mono">
                <Sparkles className="w-3.5 h-3.5 text-[#DEDBC8]" />
                <span>Our Digital Philosophy</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-[#E1E0CC] leading-tight tracking-tight">
                High performance doesn't have to carry a <span className="font-serif italic font-normal text-[#DEDBC8] tracking-wide">prohibitive price tag</span>.
              </h2>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                At Cstack, we believe Sub-Saharan enterprises, startups, and merchants deserve cutting-edge software architecture without paying international consultancy premiums. By stripping out the administrative bloat, utilizing hyper-efficient frameworks, and streamlining our delivery cycle, we provide engineering at a <strong className="text-[#DEDBC8]">fraction of typical agency rates</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="space-y-2">
                  <h4 className="font-mono text-xs text-[#DEDBC8] uppercase tracking-wider">Sub-1.5 Second Loading</h4>
                  <p className="text-xs text-gray-500">Engineered to excel even on low-coverage 3G/4G local networks in Nigeria.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-mono text-xs text-[#DEDBC8] uppercase tracking-wider">Mobile-First Priority</h4>
                  <p className="text-xs text-gray-500">Over 85% of African traffic is mobile. Our designs prioritize touch and thumb-navigation instantly.</p>
                </div>
              </div>
            </div>

            {/* Right side: Interactive Value Stats Card */}
            <div className="lg:col-span-5 bg-black/60 rounded-2xl p-6 md:p-8 border border-neutral-900 space-y-6">
              <h3 className="text-lg font-sans font-semibold text-[#E1E0CC] border-b border-neutral-900 pb-4">
                Why Partners Choose Cstack
              </h3>

              <div className="space-y-4">
                {[
                  { title: "Affordable Engineering", desc: "Nigerian pricing model built with global standard stack practices.", value: "Save 60%+" },
                  { title: "Direct Architect Contact", desc: "No middle-man project managers. Talk directly to your software engineer.", value: "Direct Link" },
                  { title: "High-Performance Speed", desc: "Zero-bloat modern frameworks ensure rapid load times, low memory.", value: "Lighthouse 95+" },
                ].map((stat, i) => (
                  <div key={i} className="flex justify-between items-start gap-4 p-3 rounded-lg hover:bg-neutral-950/80 transition-colors">
                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-[#E1E0CC]">{stat.title}</h4>
                      <p className="text-[11px] text-gray-500 mt-1">{stat.desc}</p>
                    </div>
                    <span className="shrink-0 text-xs font-mono font-bold bg-[#DEDBC8]/10 text-[#DEDBC8] px-2 py-1 rounded border border-[#DEDBC8]/20">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* ================= NEW TECH STACK SECTION (With Animated Icons & Stagger) ================= */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="font-mono text-xs text-[#DEDBC8] uppercase tracking-widest">Our Engineering Engine</span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-[#E1E0CC]">
              Core <span className="font-serif italic font-normal text-[#DEDBC8]">Tech Stack</span>
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm">
              We skip unoptimized, heavy website builders. We code custom platforms using industry-standard, lightweight technologies designed for maximum performance, security, and low-latency.
            </p>
          </div>

          {/* Tech Stack Grid with Motion Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {TECH_STACK.map((tech, idx) => {
              const TechIcon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  id={`tech-card-${idx}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  whileHover={{ 
                    scale: 1.03, 
                    backgroundColor: "rgba(33, 33, 33, 0.9)",
                    borderColor: "rgba(222, 219, 200, 0.3)"
                  }}
                  className="rounded-xl bg-[#101010] border border-neutral-900/80 p-5 flex flex-col justify-between gap-4 transition-colors duration-300 relative overflow-hidden"
                >
                  {/* Subtle ambient blur behind icon */}
                  <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full bg-[#DEDBC8]/5 blur-md pointer-events-none" />

                  {/* Icon & Category */}
                  <div className="flex items-start justify-between">
                    <motion.div 
                      whileHover={{ rotate: 15, scale: 1.1 }}
                      className="p-3 bg-black rounded-lg border border-neutral-900/80 flex items-center justify-center shrink-0"
                    >
                      <TechIcon className={`w-5 h-5 ${tech.color} transition-transform duration-300`} />
                    </motion.div>
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest bg-neutral-950 px-1.5 py-0.5 rounded">
                      {tech.category}
                    </span>
                  </div>

                  {/* Name & Description */}
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-sans font-extrabold text-white">{tech.name}</h4>
                    <p className="text-[11px] text-gray-500 leading-normal line-clamp-2">{tech.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ================= FEATURES / SOLUTIONS SECTION ================= */}
        {/* Features cards with #212121 background & .bg-noise overlay at opacity-[0.15] */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="font-mono text-xs text-[#DEDBC8] uppercase tracking-widest">Our Capabilities</span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-[#E1E0CC]">
              Our Digital <span className="font-serif italic font-normal text-[#DEDBC8]">Solutions</span>
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm">
              We focus on building resilient, functional systems that scale perfectly on any device.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOLUTIONS.map((sol) => {
              const isActive = activeSolution === sol.id;
              return (
                <div
                  key={sol.id}
                  onClick={() => setActiveSolution(sol.id)}
                  className={`group relative rounded-2xl bg-[#212121] p-6 md:p-8 border transition-all duration-500 cursor-pointer overflow-hidden ${
                    isActive 
                      ? "border-[#DEDBC8] shadow-lg shadow-[#DEDBC8]/5 -translate-y-1" 
                      : "border-neutral-900/80 hover:border-neutral-800"
                  }`}
                >
                  {/* Background Noise overlay at opacity-[0.15] as requested */}
                  <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none" />

                  {/* Icon & Title */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="p-3 bg-black/40 rounded-xl border border-neutral-900/50">
                      {getIcon(sol.id)}
                    </div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest bg-black/30 px-2 py-1 rounded">
                      {sol.techStack[0]}
                    </span>
                  </div>

                  <div className="relative z-10 mt-6 space-y-3">
                    <h4 className="text-lg font-sans font-bold text-[#E1E0CC] group-hover:text-white transition-colors">
                      {sol.title}
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed min-h-[48px]">
                      {sol.description}
                    </p>
                  </div>

                  {/* List of Benefits inside the card */}
                  <div className="relative z-10 mt-6 pt-6 border-t border-neutral-900/60 space-y-2.5">
                    {sol.benefits.slice(0, 3).map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[11px] text-gray-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#DEDBC8] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Learn More Indicators / Tech Chips */}
                  <div className="relative z-10 mt-6 flex flex-wrap gap-1.5 items-center justify-between">
                    <div className="flex gap-1">
                      {sol.techStack.slice(0, 3).map((tech, i) => (
                        <span key={i} className="text-[9px] font-mono bg-black/60 text-gray-400 px-2 py-0.5 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-[#DEDBC8] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Solution Expansion Pane (Interactive detail view) */}
          <div className="bg-[#101010] border border-neutral-900 rounded-2xl p-6 md:p-8 mt-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {SOLUTIONS.filter(s => s.id === activeSolution).map((sol) => (
              <div key={sol.id} className="space-y-4">
                <span className="text-xs font-mono text-[#DEDBC8] tracking-widest uppercase bg-[#DEDBC8]/5 px-2.5 py-1 rounded">
                  Deep Dive: {sol.title}
                </span>
                <h4 className="text-xl sm:text-2xl font-sans font-bold text-[#E1E0CC]">
                  {sol.subtitle}
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  We formulate custom implementations designed entirely around your operational model. No generic WordPress templates or heavy, unoptimized code.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {sol.techStack.map((tech, index) => (
                    <span key={index} className="text-xs font-mono bg-neutral-900 border border-neutral-800 text-[#DEDBC8] px-3 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            
            <div className="bg-neutral-950 p-6 rounded-xl border border-neutral-900 space-y-4">
              <h5 className="text-sm font-semibold text-[#E1E0CC]">What's Included in {SOLUTIONS.find(s => s.id === activeSolution)?.title} Delivery</h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-400">
                {SOLUTIONS.find(s => s.id === activeSolution)?.benefits.map((benefit, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <CheckCircle2 className="w-4 h-4 text-[#DEDBC8] shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
