"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Excerpt } from "@/data/excerpts";

interface ExcerptCardProps {
  excerpt: Excerpt;
  index: number;
  onClick?: () => void;
}

export default function ExcerptCard({ excerpt, index, onClick }: ExcerptCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Intersection Observer for mobile autoplay when in view
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    // Check if it's a touch device / mobile
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              videoElement.play().then(() => setIsPlaying(true)).catch(() => {});
            } else {
              videoElement.pause();
              setIsPlaying(false);
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(videoElement);
      return () => observer.unobserve(videoElement);
    }
  }, []);

  const handleMouseEnter = () => {
    // Only trigger hover play on non-touch devices to prevent conflicts with observer
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (!isTouchDevice && videoRef.current) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (!isTouchDevice && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      setProgress((current / total) * 100);
    }
  };

  return (
    <motion.div 
      onClick={onClick}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      className="group relative flex flex-col gap-4 w-full cursor-pointer flex-shrink-0 w-[85vw] md:w-full snap-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Cinematic Glow Effect (hidden by default, fades in on hover) */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-secondary)] opacity-0 blur-xl group-hover:opacity-20 transition-opacity duration-700 pointer-events-none rounded-2xl" />

      {/* Video Container */}
      <div className="relative z-10 w-full aspect-video rounded-2xl overflow-hidden bg-[#111] shadow-none group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-500 transform group-hover:scale-[1.02]">
        
        {/* Thumbnail fallback / pre-load image */}
        <img 
          src={excerpt.thumbnailUrl} 
          alt={excerpt.title}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />

        <video
          ref={videoRef}
          src={excerpt.videoUrl}
          loop
          playsInline
          preload="metadata"
          onTimeUpdate={handleTimeUpdate}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Play Icon (Fades out when playing) */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 pointer-events-none ${isPlaying ? 'opacity-0' : 'opacity-100'}`}>
          <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/20">
            <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6 ml-1">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Orange Progress Indicator */}
        <div className="absolute bottom-0 left-0 h-1 bg-white/20 w-full z-10">
          <div 
            className="h-full bg-[var(--color-accent)] transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Metadata */}
      <div className="flex flex-col gap-1 px-1 relative z-10">
        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-[var(--color-foreground)] transition-colors duration-500 group-hover:text-[var(--color-accent)]">
          {excerpt.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-sm font-light text-[var(--color-secondary)] uppercase tracking-widest">
            {excerpt.category}
          </span>
          <span className="text-sm font-mono text-[var(--color-secondary)]">
            {excerpt.duration}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
