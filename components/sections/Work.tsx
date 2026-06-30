"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";

export default function Work() {
  return (
    <section id="work" className="w-full bg-[var(--color-background)] py-32 px-8 md:px-16 lg:px-24">
      <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-12">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-[var(--color-foreground)]"
        >
          Work
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full mt-12">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
              className="group relative flex flex-col gap-6 cursor-pointer"
            >
              {/* Cinematic Glow Effect (hidden by default, fades in on hover) */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-secondary)] opacity-0 blur-xl group-hover:opacity-20 transition-opacity duration-700 pointer-events-none rounded-2xl" />
              
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="block w-full relative z-10">
                <div className="relative w-full aspect-video overflow-hidden border border-[#222] rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                  <div className="absolute inset-0 bg-black transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
                  <img 
                    src={project.videoUrl} 
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/20">
                      <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6 ml-1">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </a>

              <div className="flex flex-col gap-2 relative z-10">
                <span className="text-[12px] tracking-[0.2em] uppercase text-[var(--color-secondary)] font-mono">
                  {String(index + 1).padStart(2, '0')} / {project.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-foreground)] transition-colors duration-500 group-hover:text-[var(--color-accent)]">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--color-secondary)] font-light leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
