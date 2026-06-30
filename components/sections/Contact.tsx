"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-[var(--color-background)] pt-32 md:pt-48 border-t border-[#151515]">
      <div className="w-full px-8 md:px-16 lg:px-24 mx-auto flex flex-col min-h-[60vh] justify-between max-w-[1400px]">
        
        <div className="flex flex-col gap-16 md:gap-24 w-full">
          <motion.h2 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-[100px] font-bold tracking-tighter text-[var(--color-foreground)] leading-none"
            style={{ fontFamily: "'Geist', sans-serif" }}
          >
            Let's Build<br />Something.
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col md:flex-row justify-between items-start gap-16"
          >
            <div className="flex flex-col gap-2">
              <span className="text-sm font-mono tracking-widest text-[var(--color-secondary)] uppercase">Email</span>
              <a 
                href="mailto:workwithbutterychai@gmail.com" 
                className="text-2xl md:text-4xl font-light tracking-tight text-[var(--color-foreground)] hover:text-[var(--color-accent)] transition-colors duration-500"
              >
                workwithbutterychai@gmail.com
              </a>
            </div>

            <div className="flex flex-col gap-6 w-full md:w-auto">
              {[
                { name: "YouTube", href: "https://www.youtube.com/@butterychai" },
                { name: "Instagram", href: "https://www.instagram.com/buttery.chai/" },
                { name: "Twitter", href: "https://x.com/butterychai" },
                { name: "Fiverr", href: "https://www.fiverr.com/s/dDZDo46" }
              ].map((social) => (
                <a 
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-12 group text-xl md:text-2xl font-light text-[var(--color-secondary)] hover:text-[var(--color-foreground)] transition-colors duration-500 tracking-wide"
                >
                  <span>{social.name}</span>
                  <span className="transform transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="w-full py-8 mt-32 border-t border-[#151515] flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[var(--color-secondary)]">
          <p>© {new Date().getFullYear()} ABHISHEK. All rights reserved.</p>
          <p className="font-mono tracking-[0.2em]">STAY INTENTIONAL.</p>
        </div>

      </div>
    </section>
  );
}
