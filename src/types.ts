
// ANTARA TRIPATHI — PORTFOLIO DATA STRUCTURE

import { iconPaths } from "./iconPaths";

// ==========================================
// ICONS
// ==========================================

export type IconName = keyof typeof iconPaths;

// ==========================================
// PLATFORMS
// ==========================================

export enum Platform {
  Windows = "Windows",
  Mac = "Mac",
  Linux = "Linux",
  iOS = "iOS",
  Android = "Android",
  Web = "Web",
  Console = "Console",
  VR = "VR",
}

// ==========================================
// ENGINES
// ==========================================

export enum GameEngine {
  Unity = "Unity",
  Unreal = "Unreal",
  Godot = "Godot",
  GameMaker = "GameMaker",
  Custom = "Custom engine",
}

// ==========================================
// MEDIA
// ==========================================

export enum MediaType {
  Image = "image",
  YouTube = "youtube",
}

export interface MediaItem {
  source: string;
  type: MediaType;
  caption?: string;
  alt?: string;
}

// ==========================================
// LINKS
// ==========================================

export interface Link {
  icon: IconName;
  label: string;
  url: string;
}

// ==========================================
// ORIGINAL GAME STRUCTURE
// Retained for compatibility with the template
// ==========================================

export type GameKind = "original" | "jam" | "course";

export interface Game {
  name: string;
  description: string;
  genres: string[];
  kind: GameKind;
  platforms: Platform[];
  engine: GameEngine;
  links: Link[];
  media: MediaItem[];
  cover?: string;
  source?: {
    name: string;
    url: string;
  };
}

// ==========================================
// PORTFOLIO PROJECT CATEGORIES
// ==========================================

export enum ProjectCategory {
  GameDesign = "Game Design & Development",
  ImmersiveMedia = "VR / XR & Immersive Media",
  UIUX = "UI/UX & Experience Design",
  Animation = "Animation & Visual Design",
  CreativeCoding = "Creative Coding & Experiments",
}

// ==========================================
// PROJECT TYPES AND STATUS
// ==========================================

export type ProjectKind =
  | "Academic"
  | "Personal"
  | "Collaborative"
  | "Game Jam"
  | "Professional";

export type ProjectStatus =
  | "Completed"
  | "Prototype"
  | "In Development"
  | "Concept";

// ==========================================
// PROJECT DOCUMENTATION
// ==========================================

export interface ProjectDocument {
  title: string;
  url: string;
  description?: string;
}

// ==========================================
// CASE STUDY SECTIONS
// ==========================================

export interface CaseStudySection {
  title: string;
  content: string[];
  media?: MediaItem[];
}

// ==========================================
// INDIVIDUAL PORTFOLIO PROJECT
// ==========================================

export interface Project {
  id: string;

  name: string;
  subtitle?: string;
  description: string;

  category: ProjectCategory;
  kind: ProjectKind;
  status?: ProjectStatus;

  year?: string;
  duration?: string;
  teamSize?: string;

  role?: string;
  responsibilities?: string[];

  tools: string[];
  tags: string[];
  platforms?: Platform[];

  cover?: string;
  media: MediaItem[];

  overview?: string;
  objective?: string;
  concept?: string;

  mechanics?: string[];
  designProcess?: CaseStudySection[];

  challenges?: string[];
  outcomes?: string[];
  reflections?: string[];

  documents?: ProjectDocument[];
  links?: Link[];

  featured?: boolean;
}

// ==========================================
// FEATURED GAME
// Original template compatibility
// ==========================================

export interface Featured {
  game: string;
  poster?: string;
  logo?: string;
}

// ==========================================
// PERSONAL INFORMATION
// ==========================================

export interface AboutMeData {
  name: string;
  role: string;

  logo?: string;

  headline: string;
  headlineHighlight: string;
  introduction: string;

  image: string;
  aboutImage?: string;

  cvUrl?: string;

  aboutTitle: string;
  bio: string[];

  skills: {
    title: string;
    items: string[];
  }[];

  stats: {
    value: string;
    label: string;
  }[];

  contactText: string;
}
