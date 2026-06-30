export interface Excerpt {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  youtubeUrl: string;
}

export const excerpts: Excerpt[] = [
  {
    id: "ep02-1",
    title: "Cinematic Rhythm",
    category: "From EP02",
    duration: "0:15",
    thumbnailUrl: "/hero-bg.jpg", // Placeholder
    videoUrl: "/cinematic rhythm.mp4", 
    youtubeUrl: "https://youtu.be/4-qqID5OLzk?si=y54vKSkP4A87-2_c", 
  },
  {
    id: "ep02-2",
    title: "Visual Storytelling",
    category: "From EP02",
    duration: "0:12",
    thumbnailUrl: "/trans-2.jpg", // Placeholder
    videoUrl: "/Visual Storytelling.mp4", 
    youtubeUrl: "https://youtu.be/4-qqID5OLzk?si=y54vKSkP4A87-2_c", 
  },
  {
    id: "ep01-1",
    title: "The Beginning",
    category: "From EP01",
    duration: "0:18",
    thumbnailUrl: "/brand.jpg", // Placeholder
    videoUrl: "/the begin.mp4", 
    youtubeUrl: "https://youtu.be/dQ-A0GI90rM?si=YqaYHJgSfNmWcceH", 
  }
];
