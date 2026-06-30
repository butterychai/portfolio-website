"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { rackFocus, fadeIn } from "@/lib/motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in seconds before the reveal starts */
  delay?: number;
  /** Use reduced-motion-safe variant (opacity only) */
  reducedMotion?: boolean;
  /** How much of the element must be visible to trigger (0–1) */
  amount?: number;
  /** Enable once triggers on first view only */
  once?: boolean;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  reducedMotion = false,
  amount = 0.3,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={reducedMotion ? fadeIn : rackFocus}
      transition={{
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
