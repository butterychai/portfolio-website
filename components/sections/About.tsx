"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="w-full bg-[var(--color-background)] py-32 md:py-48 px-8 md:px-16 lg:px-24 flex items-center justify-center min-h-[60vh]">
      <div className="max-w-[1000px] mx-auto text-center">
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl md:text-5xl lg:text-[64px] leading-tight font-light text-[var(--color-secondary)] tracking-tight"
          style={{ fontFamily: "'Geist', sans-serif" }}
        >
          I'm <span className="text-[var(--color-foreground)] font-semibold">Abhishek</span>. A CS Major obsessed with cinematic storytelling, video editing, and technology.
          <br />
          <br />
          <span className="text-[var(--color-foreground)]">and In Love With Chai ☕️.</span>
        </motion.p>
      </div>
    </section>
  );
}
