import { useState, useEffect } from "react";
import Hero from "./components/Hero";
import AboutSolutions from "./components/AboutSolutions";
import Projects from "./components/Projects";
import Pricing from "./components/Pricing";
import ContactForm from "./components/ContactForm";
import { ArrowUp, Github, Sparkles, Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [isLight, setIsLight] = useState<boolean>(false);

  // Monitor scrolling to toggle scroll-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Solutions", id: "solutions" },
    { label: "Recent Projects", id: "projects" },
    { label: "Pricing", id: "pricing" },
    { label: "Consultation", id: "contact" },
  ];

  const handlePageChange = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    // Smoothly scroll to the top of the container when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`min-h-screen selection:bg-[#DEDBC8] selection:text-black antialiased relative flex flex-col justify-between transition-colors duration-500 ${isLight ? "light-theme bg-[#FAF9F5] text-[#1C1B17]" : "bg-black text-[#E1E0CC]"}`}>
      
      {/* 1. Global SPACED & CLEAN Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-black/90 backdrop-blur-md border-b border-neutral-900/60 py-4 md:py-5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo & Region */}
          <div 
            onClick={() => handlePageChange("home")}
            className="flex items-center gap-2.5 cursor-pointer group text-[#E1E0CC]"
          >
            <div className="w-7 h-7 rounded bg-[#DEDBC8] flex items-center justify-center text-black font-extrabold text-sm transition-transform duration-300 group-hover:rotate-12">
              C
            </div>
            <span className="font-sans font-bold tracking-tight text-white text-xl">
              cstack
            </span>
            <span className="font-mono text-[9px] bg-neutral-900 text-[#DEDBC8] px-1.5 py-0.5 rounded border border-neutral-800">
              NG
            </span>
          </div>

          {/* Spaced Desktop Links (rgba(225, 224, 204, 0.8), hover: #E1E0CC) */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handlePageChange(item.id)}
                style={{ color: activeTab === item.id ? (isLight ? "#1C1B17" : "#E1E0CC") : (isLight ? "rgba(28, 27, 23, 0.7)" : "rgba(225, 224, 204, 0.8)") }}
                className={`text-xs uppercase font-sans tracking-widest transition-all duration-300 hover:text-[#E1E0CC] cursor-pointer relative py-2 ${
                  activeTab === item.id ? "font-bold" : ""
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="navTabIndicator" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#DEDBC8]" 
                  />
                )}
              </button>
            ))}
          </div>

          {/* Quote Button on Right */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setIsLight(!isLight)}
              className="p-2.5 rounded-xl border border-neutral-900/60 bg-[#101010]/30 hover:bg-[#101010]/80 text-[#E1E0CC] hover:text-[#DEDBC8] transition-colors flex items-center justify-center cursor-pointer"
              title={isLight ? "Midnight Dark Mode" : "Sand Light Mode"}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button
              onClick={() => handlePageChange("contact")}
              className="bg-[#DEDBC8] hover:bg-[#E1E0CC] text-black text-xs font-semibold px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center gap-1.5 cursor-pointer group"
            >
              Get Custom Quote
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center gap-2.5">
            <button
              onClick={() => setIsLight(!isLight)}
              className="p-2 rounded-lg border border-neutral-900/60 bg-[#101010]/30 text-[#E1E0CC] flex items-center justify-center cursor-pointer"
              title={isLight ? "Midnight Dark Mode" : "Sand Light Mode"}
            >
              {isLight ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5" />}
            </button>
            <button
              onClick={() => handlePageChange("contact")}
              className="bg-[#DEDBC8] text-black text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-neutral-400 hover:text-white p-1 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="absolute left-4 right-4 top-20 bg-black/95 backdrop-blur-md border border-neutral-900 rounded-2xl p-5 flex flex-col gap-4 z-50"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handlePageChange(item.id)}
                  className={`text-left text-sm py-2 font-sans tracking-wide border-b border-neutral-900/60 ${
                    activeTab === item.id ? "text-white font-bold" : "text-gray-400"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handlePageChange("contact")}
                className="w-full bg-[#DEDBC8] text-black text-xs font-semibold py-3 rounded-xl text-center mt-2"
              >
                Get Custom Quote
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Individual Animated Page Sections */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {activeTab === "home" && (
              <Hero 
                onScrollToSection={handlePageChange} 
                activeSection={activeTab} 
              />
            )}
            {activeTab === "solutions" && (
              <AboutSolutions />
            )}
            {activeTab === "projects" && (
              <Projects />
            )}
            {activeTab === "pricing" && (
              <Pricing />
            )}
            {activeTab === "contact" && (
              <ContactForm />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Global Elegant Footer */}
      <footer className="bg-black border-t border-neutral-900/80 py-12 px-6 md:px-12 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 rounded bg-[#DEDBC8] flex items-center justify-center text-black font-extrabold text-[11px]">
              C
            </div>
            <span className="font-sans font-bold tracking-tight text-white text-base">
              cstack
            </span>
            <span className="text-xs text-gray-500 font-mono">
              © {new Date().getFullYear()} CSTACK WEB SOLUTIONS. ALL RIGHTS RESERVED.
            </span>
          </div>

          {/* Footer Socials */}
          <div className="flex flex-wrap gap-6 items-center text-xs text-gray-500 font-mono">
            <span className="text-[#DEDBC8] font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#DEDBC8]" />
              LAGOS, NIGERIA
            </span>
            <a href="mailto:cstackng@gmail.com" className="hover:text-[#E1E0CC] transition-colors">
              SUPPORT
            </a>
            <button onClick={() => handlePageChange("solutions")} className="hover:text-[#E1E0CC] transition-colors cursor-pointer">
              PHILOSOPHY
            </button>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#E1E0CC] transition-colors flex items-center gap-1">
              CSTACK GITHUB
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 p-3 bg-[#DEDBC8] hover:bg-[#E1E0CC] text-black rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer border border-white/10 animate-bounce"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

    </div>
  );
}
