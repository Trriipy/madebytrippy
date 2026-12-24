
// ANTARA TRIPATHI — PORTFOLIO CONTENT

import {
  AboutMeData,
  Featured,
  Game,
  Link,
} from "./types";

// ==========================================
// PERSONAL INFORMATION
// ==========================================

export const PersonalInfo: AboutMeData = {
  name: "Antara Tripathi",
  role: "Game Designer | Creative Technologist",

  logo: undefined,

  headline: "Hi, I'm Antara.",
  headlineHighlight: "Or Trippy!",

  introduction:
"I'm an Art & Technology graduate interested in games, narrative design, illustration, interactive experiences and the little details that make them memorable.",
  image: "/images/Me.jpg",
  aboutImage: "/images/AboutMe.jpg",

  cvUrl: "/files/Antara_Tripathi_CV.pdf",

  aboutTitle: "Behind the design",

  bio: [
    "I am a 2026 graduate in Art & Technology from Sogang University, Seoul, South Korea, with a multidisciplinary background spanning game design, interactive media, animation and digital experiences.",

    "My interests lie in designing game mechanics, developing concepts, building worlds and exploring how narrative, environments and player interactions can come together to create meaningful experiences.",

    "Through my university projects, I have explored game prototyping, immersive VR experiences, UI/UX design, visual storytelling, 3D animation and creative coding.",

    "I am currently seeking internships and entry-level opportunities in game design, interactive media and creative development, where I can contribute, collaborate and continue developing my skills.",
  ],

  skills: [
    {
      title: "Game Design",
      items: [
        "Game Concept Development",
        "Game Design Documents (GDD)",
        "Game Mechanics",
        "Level Design",
        "Game Prototyping",
        "World-Building",
        "Narrative Design",
      ],
    },

    {
      title: "Visual & Experience Design",
      items: [
        "UI/UX Design",
        "Storyboarding",
        "Visual Storytelling",
        "Environment Design",
        "3D Animation",
        "Interactive Experiences",
      ],
    },

    {
      title: "Tools & Technology",
      items: [
        "Unity",
        "Figma",
        "Autodesk Maya",
        "The Sandbox Game Maker",
        "p5.js",
        "VR/XR",
        "Basic Programming",
      ],
    },
  ],

  stats: [
    {
      value: "2026",
      label: "Graduation Year",
    },
    {
      value: "B.A.",
      label: "Art & Technology",
    },
    {
      value: "Sogang",
      label: "University · Seoul",
    },
  ],

  contactText:
"I'm a recent graduate looking to get started in game design and interactive media. Open to internships, junior roles, creative collaborations and opportunities to learn from people in the industry.",
};

// ==========================================
// SOCIAL LINKS
// ==========================================

export const socials: Link[] = [
  {
    icon: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/antara-t-696320181",
  },
  {
    icon: "github",
    label: "GitHub",
    url: "https://github.com/Trriipy",
  },
  {
    icon: "discord",
    label: "Discord",
    url: "https://discord.com/users/321572272563421185",
  },
  {
    icon: "twitch",
    label: "Twitch",
    url: "https://www.twitch.tv/trriipyx",
  },
  {
  icon: "email",
  label: "Email",
  url: "mailto: anttrips@gmail.com",
},
];

// ==========================================
// FEATURED PROJECT
// ==========================================

// Temporarily disabled until we add your projects.

export const featured: Featured | undefined = undefined;

// ==========================================
// PROJECTS
// ==========================================

// Your actual projects will be added here.

export const games: Game[] = [];
