"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.querySelector(item.href));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i] as HTMLElement;
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].href);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
      />
      <header className="fixed top-0 left-0 w-full z-50 py-8 px-8 md:px-16 lg:px-24 transition-all duration-700 bg-transparent mix-blend-difference">
        <div className="max-w-[1200px] mx-auto flex items-center justify-end">

        {/* Desktop Links */}
        <nav className="flex items-center gap-8 md:gap-12 text-sm tracking-wide font-light">
          {navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                className="relative py-2 text-[var(--color-secondary)] hover:text-[var(--color-foreground)] transition-colors duration-500 uppercase text-xs tracking-widest"
              >
                {item.label}
                
                {/* Active indicator: thin beige underline */}
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-0 w-full h-[1px] bg-[var(--color-accent)]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                  )}
                </AnimatePresence>
              </a>
            );
          })}
        </nav>

      </div>
    </header>
    </>
  );
}
