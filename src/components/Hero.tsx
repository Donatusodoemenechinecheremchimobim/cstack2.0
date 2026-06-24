import React from "react";
import { motion } from "motion/react"; // or "framer-motion"
import { ArrowRight } from "lucide-react";
import { WordsPullUp } from "./WordsPullUp";

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section className="relative h-[calc(100vh-80px)] w-full p-4 md:p-6 bg-black" id="hero">
      <div className="relative h-full w-full rounded-2xl md:rounded-[2rem] overflow-hidden bg-black border border-white/10">
        
        {/* Ambient Loop Video Background */}
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none z-0 opacity-85 transition-opacity duration-1000"
        />

        {/* Ambient Overlay Layer (Noise & Radial Glows) */}
        <div className="absolute inset-0 noise-overlay opacity-[0.15] pointer-events-none z-10" />
        <div className="absolute inset-0 z-10 hero-gradient pointer-events-none" />
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-[#DEDBC8] opacity-[0.03] rounded-full blur-[120px] pointer-events-none z-0" />

        {/* Content Container */}
        <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 sm:p-10 md:p-16 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end w-full max-w-7xl mx-auto">
            
            {/* Left Column: Heading, Description & Call to Action */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="relative inline-block select-none leading-none">
                <WordsPullUp
                  text="CStack"
                  showAsterisk={true}
                  className="font-medium text-[#E1E0CC] tracking-[-0.07em] text-[18vw] sm:text-[16vw] md:text-[14vw] lg:text-[11vw] xl:text-[10vw] 2xl:text-[9.5vw]"
                />
              </div>

              <motion.p 
                className="text-xs sm:text-sm md:text-base text-gray-400 max-w-xl leading-relaxed tracking-wide font-light mt-4"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                Cstack is a Nigerian-based company that handles web solutions like web apps, fintech app, websites, automation, ensuring a high-performance, mobile-first design for all their digital products.
              </motion.p>

              {/* Action Button */}
              <motion.div 
                className="pt-6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <button 
                  onClick={() => onScrollToSection("contact")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#DEDBC8] hover:bg-white text-black text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-xl cursor-pointer"
                >
                  Build custom system <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Right Column: Footnotes */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end pb-2">
              <div className="pt-6 border-t border-[#212121] w-full max-w-xs">
                <p className="text-[10px] text-gray-500 leading-relaxed font-mono">
                  CSTACK SOLUTIONS NIGERIA.<br />
                  high performance automation & visual design.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
