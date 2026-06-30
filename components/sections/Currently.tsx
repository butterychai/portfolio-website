"use client";

import { motion } from "framer-motion";

const focusItems = [
  "Editing videos for clients",
  "Creating Content on YouTube",
  "Building Products with AI",
  "CS Major",
];

export default function Currently() {
  return (
    <section className="w-full bg-[var(--color-background)] py-24 md:py-40 px-8 md:px-16 lg:px-24">
      <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-[var(--color-foreground)]"
          style={{ fontFamily: "'Geist', sans-serif" }}
        >
          Currently
        </motion.h2>

        <ul className="flex flex-col">
          {focusItems.map((item, index) => (
            <motion.li 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
              className="flex items-center gap-6 md:gap-10 py-6 md:py-10 border-b border-[#222] group"
            >
              <span className="text-3xl md:text-5xl text-[var(--color-secondary)] font-light group-hover:text-[var(--color-foreground)] transition-colors duration-500 group-hover:translate-x-2 transform ease-out">
                →
              </span>
              <span 
                className="text-2xl md:text-4xl lg:text-5xl text-[var(--color-foreground)] font-light tracking-tight group-hover:translate-x-2 transition-transform duration-500 ease-out"
                style={{ fontFamily: "'Geist', sans-serif" }}
              >
                {item}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
