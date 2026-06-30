// ─────────────────────────────────────────────
// Shared Framer Motion Variants & Easing
// V3: Rack-focus & Cinematic Motion
// ─────────────────────────────────────────────

import type { Variants, Transition } from "framer-motion";

type BezierCurve = [number, number, number, number];

export const CINEMATIC_EASE: BezierCurve = [0.16, 1, 0.3, 1];

export const CINEMATIC_TRANSITION: Transition = {
  duration: 1.2, // Slightly slower for cinematic feel
  ease: CINEMATIC_EASE,
};

// ─── Rack Focus (The new default reveal) ─────
// Mimics a camera pulling focus: elements fade in and blur out

export const rackFocus: Variants = {
  hidden: {
    opacity: 0,
    filter: "blur(12px)",
    scale: 1.05,
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    scale: 1,
    transition: CINEMATIC_TRANSITION,
  },
};

// ─── Subtitle Rack Focus ──────────────────────

export const rackFocusSubtitle: Variants = {
  hidden: {
    opacity: 0,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      ...CINEMATIC_TRANSITION,
      duration: 1.5,
    },
  },
};

// ─── Fade In (Fallback for reduced motion) ───

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: CINEMATIC_EASE },
  },
};

// ─── Stagger Container ──────────────────────

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

// ─── Nav Entrance ───────────────────────────

export const navReveal: Variants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: CINEMATIC_EASE,
    },
  },
  exit: {
    y: -10,
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: CINEMATIC_EASE,
    },
  },
};

// ─── Mobile Nav Overlay ─────────────────────

export const mobileNavOverlay: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

export const mobileNavLink: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: CINEMATIC_EASE,
    },
  },
  exit: {
    y: 10,
    opacity: 0,
    transition: { duration: 0.15 },
  },
};

