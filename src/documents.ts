
export interface DesignDocument {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  context?: string;
  year: string;
  pages?: number;
  cover?: string;
  pdf: string;
  tags: string[];
  featured?: boolean;
}

export const documents: DesignDocument[] = [
  {
    id: "sheepy-narrative-review",

    title: "Sheepy: A Short Adventure",

    subtitle: "A Narrative & Game Design Analysis",

    category: "GDC Narrative Review",

    description:
      "An in-depth deconstruction of environmental storytelling, gameplay progression, character symbolism, emotional pacing and audio-driven narrative design in an indie platformer.",

    context:
      "Submitted to the GDC Game Narrative Review competition, San Francisco.",

    year: "2024",

    pages: 13,

    cover: "/images/documents/sheepy-cover.jpg",

    pdf: "/files/documents/Sheepy_GDC_Narrative_Review.pdf",

    tags: [
      "Narrative Design",
      "Game Analysis",
      "Gameplay Mechanics",
      "Environmental Storytelling",
      "Player Experience",
      "Critical Analysis",
      "Audio Design",
    ],

    featured: true,
  },
];
