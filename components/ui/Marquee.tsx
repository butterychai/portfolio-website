"use client";

import { motion } from "framer-motion";

export default function Marquee() {
  const words = ["EDIT", "BUILD", "LEARN", "CREATE"];
  
  // We repeat the words enough times to fill a wide screen multiple times.
  const repeatedWords = Array(10).fill(words).flat();

  // The scrolling content block
  const MarqueeContent = () => (
    <div className="flex gap-4 md:gap-8 pr-4 md:pr-8 items-center whitespace-nowrap">
      {repeatedWords.map((word, index) => (
        <div key={index} className="flex items-center gap-4 md:gap-8">
          <span 
            className="text-5xl md:text-[90px] font-bold tracking-tighter text-[var(--color-foreground)] leading-none"
            style={{ fontFamily: "'Geist', sans-serif" }}
          >
            {word}
          </span>
          <span className="text-3xl md:text-5xl text-[var(--color-secondary)] leading-none">
            •
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full overflow-hidden bg-[var(--color-background)] py-12 md:py-16 border-b border-[#151515] border-t">
      {/* 
        We animate the container from 0 to -50%.
        Since the container holds two identical MarqueeContent blocks, 
        shifting it by -50% perfectly aligns the start of the second block 
        with where the first block started, creating a seamless infinite loop.
      */}
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 30, // Adjust this value for speed
        }}
      >
        <MarqueeContent />
        <MarqueeContent />
      </motion.div>
    </div>
  );
}
