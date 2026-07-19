"use client";

import { motion, Variants } from "framer-motion";

interface AnimatedNameProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function AnimatedName({ text, className = "", delay = 0.2 }: AnimatedNameProps) {
  // Split text string into an array of individual letters
  const letters = Array.from(text);

  // Parent container variant to trigger staggered child animations
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.08, // Time delay between each letter
        delayChildren: delay   // Initial entrance delay
      },
    },
  };

  // Individual letter entrance transition properties
  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: 80, 
        damping: 10 
      },
    },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`inline-flex flex-wrap ${className}`}
    >
      {letters.map((char, index) => (
        <motion.span
          key={index}
          variants={letterVariants}
          className="inline-block hover:text-royal-goldLight transition-colors duration-300 cursor-default"
          style={{ marginRight: char === " " ? "0.25em" : "0" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}