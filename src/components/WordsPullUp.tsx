import React from "react";
import { motion } from "motion/react"; // or "framer-motion"

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
}

export function WordsPullUp({ text, className = "", showAsterisk = false }: WordsPullUpProps) {
  // Split words into characters to achieve the cinematic letters layout
  const letters = Array.from(text);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.1,
      },
    },
  };

  const childVariants = {
    hidden: { 
      opacity: 0, 
      y: "100%" 
    },
    visible: {
      opacity: 1,
      y: "0%",
      transition: {
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1], // Custom cinema-grade deceleration curve
      },
    },
  };

  return (
    <motion.h1
      className={`inline-flex flex-wrap overflow-hidden select-none leading-none ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {letters.map((char, index) => (
        <span key={index} className="inline-block overflow-hidden relative">
          <motion.span
            variants={childVariants}
            className="inline-block"
            style={{ display: "inline-block" }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
      
      {showAsterisk && (
        <motion.span
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
          className="text-primary font-serif font-light align-super text-[0.6em] ml-1 select-none"
          style={{ color: "#DEDBC8" }}
        >
          *
        </motion.span>
      )}
    </motion.h1>
  );
}
