export interface Project {
  id: string;
  title: string;
  category: string;
  role: string;
  year: string;
  videoUrl: string; // We'll use this for the maxres default youtube thumb URL
  url: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: "ep02",
    title: "EP02 || Transitioning Series",
    category: "Full Episode",
    role: "Filmmaker",
    year: "2026",
    videoUrl: "https://img.youtube.com/vi/4-qqID5OLzk/maxresdefault.jpg",
    url: "https://youtu.be/4-qqID5OLzk?si=y54vKSkP4A87-2_c", 
    description: "The complete second episode of the Transitioning Series."
  },
  {
    id: "ep01",
    title: "EP01 || Transitioning Series",
    category: "Full Episode",
    role: "Filmmaker",
    year: "2025",
    videoUrl: "https://img.youtube.com/vi/dQ-A0GI90rM/maxresdefault.jpg",
    url: "https://youtu.be/dQ-A0GI90rM?si=YqaYHJgSfNmWcceH", 
    description: "The complete first episode of the Transitioning Series."
  }
];
