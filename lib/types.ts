// ─────────────────────────────────────────────
// Abhishek Verma Portfolio — Type Definitions
// ─────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  thumbnail: string;
  url: string;
  description?: string;
}

export interface Episode {
  id: string;
  title: string;
  episodeNumber: string;
  description?: string;
  thumbnail: string;
  url: string;
  isFeatured?: boolean;
}

export interface ProcessStep {
  number: string;
  name: string;
  description: string;
}

export interface BuildingItem {
  title: string;
  description: string;
}

export interface SocialLink {
  name: string;
  url: string;
}

export interface NavItem {
  label: string;
  href: string;
}
