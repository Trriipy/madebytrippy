export type CreativeStatus =
  | "Freshly made"
  | "Still cooking"
  | "It lives!"
  | "The graveyard";

export interface CreativePiece {
  id: string;
  title: string;
  description: string;
  medium: string;
  status: CreativeStatus;
  date?: string;
  image?: string;
  link?: string;
}

export const creativeArchive: CreativePiece[] = [
  {
    id: "trinkets-development",
    title: "The Making of Mr. Trinkets",
    description:
      "An ongoing experiment in character design, personality, animation and interactive storytelling. Our resident raccoon is still evolving.",
    medium: "Character Design / Interactive Media",
    status: "Still cooking",
    date: "2026",
  },
];

export const classifiedDocuments = [
  {
    id: "001",
    title: "Incident Report: The Missing Moon",
    classification: "HIGHLY SUSPICIOUS",
    content:
      "The moon was reported missing. Mr. Trinkets denies involvement despite possessing a suspiciously moon-shaped object. Investigation ongoing.",
  },
  {
    id: "002",
    title: "Property Ownership Agreement",
    classification: "LEGALLY QUESTIONABLE",
    content:
      "Article 1: Everything shiny belongs to Mr. Trinkets. Article 2: All disputes regarding Article 1 will be ignored.",
  },
  {
    id: "003",
    title: "Employment Record",
    classification: "CONFIDENTIAL",
    content:
      "Position: Creative Director. Qualifications: None documented. Salary: Snacks. Attendance: Whenever convenient.",
  },
  {
    id: "004",
    title: "Note from Antara",
    classification: "PERSONAL",
    content:
      "This was supposed to be a professional portfolio. Somehow, I ended up building a house for a raccoon.",
  },
];

export const recoveredTreasures = [
  {
    name: "The Stolen Key",
    symbol: "⚿",
    rarity: "UNCOMMON",
    color: "#B7FF45",
    description:
      "Its original owner would probably like it back.",
  },
  {
    name: "Glitched Crystal",
    symbol: "◇",
    rarity: "RARE",
    color: "#9747FF",
    description:
      "A fragment of an unfinished world. Occasionally defies the laws of physics.",
  },
  {
    name: "Questionable Potion",
    symbol: "⚗",
    rarity: "UNCOMMON",
    color: "#FF2E93",
    description:
      "Do not drink. Do not sniff. Do not ask.",
  },
  {
    name: "Heart Fragment",
    symbol: "♡",
    rarity: "RARE",
    color: "#FF2E93",
    description:
      "Evidence that even a trash goblin has feelings. He denies everything.",
  },
  {
    name: "Pocket Moon",
    symbol: "☾",
    rarity: "LEGENDARY",
    color: "#B7FF45",
    description:
      "An entire celestial body, conveniently pocket-sized. Acquisition method classified.",
  },
];