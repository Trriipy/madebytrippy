
// ANTARA TRIPATHI — PROJECT DATABASE

import {
  Project,
  ProjectCategory,
} from "./types";

// ==========================================
// PORTFOLIO PROJECTS
// ==========================================

export const projects: Project[] = [

  // 01 — HEART OF WAX / LUMI

  {
    id: "heart-of-wax",
    name: "Heart of Wax",
    subtitle: "Lumi — Game Prototype",

    description:
      "A game prototype exploring a melting flame mechanic, maze navigation and the Heart Lantern.",

    category: ProjectCategory.GameDesign,
    kind: "Academic",
    status: "Prototype",

    tools: ["The Sandbox Game Maker"],

    tags: [
      "Game Design",
      "Game Mechanics",
      "Level Design",
      "Prototyping",
    ],

    media: [],

    featured: true,
  },

  // 02 — CAR GAME

  {
    id: "car-game",
    name: "Car Game",
    subtitle: "Game Interface & Level Design",

    description:
      "A game project exploring player experience through interface design, game menus and level design.",

    category: ProjectCategory.GameDesign,
    kind: "Academic",

    tools: ["Unity"],

    tags: [
      "Game UI",
      "Level Design",
      "Player Experience",
      "Game Development",
    ],

    media: [],
  },

  // 03 — VR MUSEUM

  {
    id: "vr-museum",
    name: "VR Museum",
    subtitle: "Immersive Virtual Experience",

    description:
      "A virtual museum project exploring immersive environments, spatial experiences and interaction in virtual reality.",

    category: ProjectCategory.ImmersiveMedia,
    kind: "Academic",

    tools: [],

    tags: [
      "Virtual Reality",
      "Immersive Design",
      "Spatial Interaction",
      "Environment Design",
    ],

    media: [],
  },

  // 04 — TRANSPORT APPLICATION

  {
    id: "transport-app",
    name: "Korea Transport App",
    subtitle: "Public Transportation — UI/UX Concept",

    description:
      "A digital transport experience concept addressing challenges faced by international users navigating public transportation in South Korea.",

    category: ProjectCategory.UIUX,
    kind: "Academic",
    status: "Concept",

    tools: ["Figma"],

    tags: [
      "UI/UX Design",
      "Interface Design",
      "User Experience",
      "Prototyping",
    ],

    media: [],
  },

  // 05 — ANIMATION

  {
    id: "animation",
    name: "Animation & Visual Work",
    subtitle: "Selected Visual Projects",

    description:
      "A collection of academic animation and visual storytelling projects exploring movement, composition and digital art.",

    category: ProjectCategory.Animation,
    kind: "Academic",

    tools: ["Autodesk Maya"],

    tags: [
      "3D Animation",
      "Visual Storytelling",
      "Digital Art",
    ],

    media: [],
  },

  // 06 — CREATIVE CODING

  {
    id: "creative-coding",
    name: "Creative Coding Experiments",
    subtitle: "Interactive Art & Programming",

    description:
      "A collection of creative coding projects exploring interaction, visual experimentation and digital experiences.",

    category: ProjectCategory.CreativeCoding,
    kind: "Academic",

    tools: ["p5.js"],

    tags: [
      "Creative Coding",
      "Interactive Art",
      "Experimentation",
      "Programming",
    ],

    media: [],
  },
];
