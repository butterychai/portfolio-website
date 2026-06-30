"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { excerpts, type Excerpt } from "@/data/excerpts";
import ExcerptCard from "@/components/ui/ExcerptCard";

export default function FeaturedExcerpts() {
  const [selectedExcerpt, setSelectedExcerpt] = useState<Excerpt | null>(null);

  const closeModal = () => setSelectedExcerpt(null);

  return (
    <section id="work" className="w-full bg-[var(--color-background)] py-32 px-4 md:px-16 lg:px-24 overflow-hidden">
      <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col gap-4 px-4 md:px-0">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-[80px] font-bold tracking-tight text-[var(--color-foreground)] leading-none"
            style={{ fontFamily: "'Geist', sans-serif" }}
          >
            FEATURED<br />EXCERPTS
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="text-[16px] md:text-[20px] text-[var(--color-secondary)] font-light max-w-[600px] leading-relaxed"
          >
            Short moments from projects that represent how I think, edit and tell stories.
          </motion.p>
        </div>

        {/* 
          Grid for Desktop (3 columns)
          Swipeable Carousel for Mobile (overflow-x-auto)
        */}
        <div className="w-full flex md:grid lg:grid-cols-3 gap-6 md:gap-10 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-8 md:pb-0 px-4 md:px-0 hide-scrollbar">
          {excerpts.map((excerpt, index) => (
            <ExcerptCard key={excerpt.id} excerpt={excerpt} index={index} onClick={() => setSelectedExcerpt(excerpt)} />
          ))}
        </div>

      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedExcerpt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
            onClick={closeModal}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white/70 hover:text-white z-50 p-2"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8 md:w-10 md:h-10">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative w-full max-w-[1200px] aspect-video bg-black rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={selectedExcerpt.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
