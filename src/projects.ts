
import {
  Project,
  ProjectCategory,
} from "./types";

export const projectVideoLinks: Record<string, string> = {
  "transport-app": "https://youtu.be/rjLWn5YTfcc",
};

export const projects: Project[] = [
  // 01 — LUMI
  {
    id: "heart-of-wax",
    name: "Lumi",
    subtitle: "Game Design & Prototyping",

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
      "Narrative Design",
      "Prototyping",
    ],

    media: [],
    featured: true,
  },

  // 02 — SNOWSCAPE CAR SIMULATOR
  {
    id: "car-game",
    name: "Snowscape Car Simulator",
    subtitle: "Game Interface & Level Design",

    description:
      "A car simulation game exploring player experience through interface design, game menus and level design.",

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

  // 03 — PURRFECT EXHIBITS
  {
    id: "vr-museum",
    name: "Purrfect Exhibits",
    subtitle: "Immersive Virtual Museum",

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

  // 04 — SEOUL SHUTTLE APP
  {
    id: "transport-app",
    name: "Seoul Shuttle App",
    subtitle: "Public Transportation — UI/UX Design",

    description:
      "A digital transport experience concept addressing challenges faced by international users navigating public transportation in South Korea.",

    category: ProjectCategory.UIUX,
    kind: "Academic",
    status: "Concept",

    tools: ["Figma"],

    tags: [
      "UI/UX Design",
      "Interface Design",
      "Human-Computer Interaction",
      "User Experience",
      "Prototyping",
    ],

    media: [],
  },

  // 05 — MOODUINO
  {
    id: "mooduino",
    name: "Mooduino",
    subtitle: "Physical Computing & Interaction",

    description:
      "An Arduino-based mood application exploring the relationship between emotional expression and interactive technology.",

    category: ProjectCategory.CreativeCoding,
    kind: "Academic",

    tools: ["Arduino"],

    tags: [
      "Physical Computing",
      "Interaction Design",
      "Arduino",
      "Creative Technology",
    ],

    media: [],
  },

  // 06 — MONNIVERSE
  {
    id: "monniverse",
    name: "Monniverse",
    subtitle: "Creative Coding & Game Design",

    description:
      "A game project developed using p5.js, exploring creative coding and interactive experiences.",

    category: ProjectCategory.CreativeCoding,
    kind: "Academic",

    tools: ["p5.js"],

    tags: [
      "Creative Coding",
      "Game Design",
      "Interactive Media",
      "JavaScript",
    ],

    media: [],
  },

  // 07 — SENSORY
  {
    id: "sensory",
    name: "SENSORy",
    subtitle: "Wearable Technology Concept",

    description:
      "A wearable product concept exploring environmental sensing and personal awareness through a multifunctional wristband or necklace.",

    category: ProjectCategory.UIUX,
    kind: "Academic",
    status: "Concept",

    tools: [],

    tags: [
      "Product Design",
      "Wearable Technology",
      "Interaction Design",
      "Concept Development",
    ],

    media: [],
  },

  // 08 — PROJECT BLOOM
  {
    id: "project-bloom",
    name: "Project Bloom",
    subtitle: "AI & Interactive Communication",

    description:
      "An academic prototype exploring rule-based conversational support, knowledge retrieval and guided reflection for interpersonal communication.",

    category: ProjectCategory.CreativeCoding,
    kind: "Academic",
    status: "Prototype",

    tools: ["Python", "Gradio", "pdfplumber"],

    tags: [
      "Creative Technology",
      "Conversational Interface",
      "Data & AI",
      "Prototyping",
    ],

    media: [],
  },

  // 09 — I HELD THE SUMMER IN MY ARMS
  {
    id: "i-held-the-summer",
    name: "I Held the Summer in My Arms",
    subtitle: "Film & Visual Storytelling",

    description:
      "An academic video project exploring visual storytelling through moving images.",

    category: ProjectCategory.Animation,
    kind: "Academic",

    tools: [],

    tags: [
      "Film",
      "Visual Storytelling",
      "Digital Media",
    ],

    media: [],
  },

  // 10 — ANIMATION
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

  // 11 — CREATIVE CODING ARCHIVE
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
