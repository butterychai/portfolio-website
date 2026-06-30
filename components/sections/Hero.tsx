"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function Hero() {
  const name = "ABHISHEK";
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      // Force play for browsers that sometimes block autoplay
      videoRef.current.play().catch(error => {
        console.error("Video autoplay failed:", error);
      });
    }
  }, []);

  return (
    <section 
      id="hero" 
      className="relative w-full h-screen overflow-hidden flex flex-col justify-center px-8 md:px-16 lg:px-24"
    >
      {/* 
        Background Image 
        Replace /hero-bg.jpg with your second photo (the one with the scooter at night).
      */}
      <div className="absolute inset-0 w-full h-full z-0 bg-black">
        {/* Replace /hero-bg.mp4 with your 10-second video clip */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-80"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Dark gradient overlay to ensure text pops exactly like the reference */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-start gap-6">
        
        {/* Animated Typewriter Name */}
        <h1 
          className="text-[12vw] md:text-[140px] font-bold tracking-tighter text-[var(--color-foreground)] leading-none"
          style={{ fontFamily: "'Geist', sans-serif" }}
        >
          {name.split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.05, delay: 0.5 + index * 0.1 }}
            >
              {char}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            className="text-[var(--color-accent)] font-light ml-1"
          >
            |
          </motion.span>
        </h1>

        {/* Roles */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5, ease: "easeOut" }}
          className="text-2xl md:text-4xl font-semibold text-[var(--color-foreground)] flex flex-wrap gap-x-4 gap-y-2 mt-2"
        >
          <span>Video Editor.</span>
          <span>Content Creator.</span>
          <span>Builder.</span>
        </motion.div>

        {/* Bio Paragraph */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.7, ease: "easeOut" }}
          className="text-[18px] md:text-[22px] text-[var(--color-secondary)] font-light max-w-[600px] mt-4 leading-relaxed"
        >
          Currently editing cinematic stories for creators and brands while documenting my journey on YouTube.
        </motion.p>

        {/* Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.9, ease: "easeOut" }}
          className="flex items-center gap-6 mt-8"
        >
          {/* Solid White Button */}
          <Link 
            href="#work"
            className="px-8 py-4 bg-white text-black text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-gray-200 transition-colors duration-300"
          >
            Watch My Work
          </Link>
          
          {/* Outline Transparent Button */}
          <Link 
            href="#contact"
            className="px-8 py-4 bg-transparent border border-[#333] text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:border-white transition-colors duration-300"
          >
            Contact &rarr;
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
